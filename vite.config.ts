import { mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'fs';
import { join } from 'path';
import { sveltekit } from '@sveltejs/kit/vite';
import type { UserConfig } from 'vite';
import { defineConfig } from 'vitest/config';

// Rewrite relative asset paths (./_app/…) to absolute (/_app/…) in all prerendered HTML.
// A page can be served at a URL with a trailing slash, where relative paths resolve
// incorrectly (e.g. /scamopedia/foo/ resolves ../_app/ to /scamopedia/_app/, which
// doesn't exist).
const BASE_URL_PATTERN = /base: new URL\("\.\.", location\)\.pathname\.slice\(0, -1\)/g;

const absoluteAssetPathsPlugin = {
	name: 'absolute-asset-paths',
	closeBundle() {
		const buildDir = 'build';
		let baseUrlPatternCount = 0;
		// Counts relative `./_app/` path rewrites, which only happen on fresh
		// build output (an already-processed pass over a stale build/ dir finds
		// none). closeBundle can fire more than once per build, so this is what
		// tells us a pass actually saw the new prerendered HTML.
		let relativePathFixes = 0;

		function walk(dir: string) {
			for (const entry of readdirSync(dir, { withFileTypes: true })) {
				const full = join(dir, entry.name);
				if (entry.isDirectory()) {
					walk(full);
				} else if (entry.name.endsWith('.html')) {
					let content = readFileSync(full, 'utf8');
					const relMatches = content.match(/"(?:\.\.?\/)+_app\//g);
					relativePathFixes += relMatches ? relMatches.length : 0;
					content = content.replace(/"(?:\.\.?\/)+_app\//g, '"/_app/');
					// Pin the dehydrated base URL on nested prerendered pages.
					// SvelteKit (adapter-static relative paths) emits
					// `new URL("..", location).pathname.slice(0, -1)` on two-segment
					// pages (e.g. scamopedia/irs_threat, scams/<slug>). That
					// expression is URL-dependent: on the no-trailing-slash URLs we
					// deploy it resolves to "" (correct), but on a trailing-slash
					// URL it resolves to the parent directory (/scamopedia), which
					// breaks client-side route matching on refresh/direct visits.
					// This site is served from the domain root, so pin the base to
					// the literal "": deterministic for every URL form.
					const baseMatches = content.match(BASE_URL_PATTERN);
					baseUrlPatternCount += baseMatches ? baseMatches.length : 0;
					content = content.replace(BASE_URL_PATTERN, 'base: ""');
					writeFileSync(full, content);
				}
			}
		}

		try {
			walk(buildDir);
			if (relativePathFixes > 0 && baseUrlPatternCount === 0) {
				console.warn(
					'[absolute-asset-paths] Warning: this build produced fresh HTML with relative asset paths, but the nested-page `new URL("..", location)` base pattern was not found. ' +
					'If SvelteKit changed its output, nested pages (e.g. /scamopedia/<entry>, /scams/<slug>) keep the runtime base expression, which breaks client-side route matching on trailing-slash URLs. Verify direct visits and refreshes still work.'
				);
			}
		} catch {
			// Silently skip during dev mode (no build/ dir yet)
		}
	},
};

/** Inject a timestamped service worker cache name after the static build.
 *  This ensures every deploy produces a new SW file (browser detects the change)
 *  and a new cache name (forces fresh cache rebuild for all users). */
const swVersionPlugin = {
	name: 'sw-version',
	closeBundle() {
		const swPath = 'build/sw.js';
		try {
			const version = Date.now().toString(36);
			let sw = readFileSync(swPath, 'utf8');
			sw = sw.replace(
				/const CACHE_NAME = 'pflearn-v[^']*';/,
				`const CACHE_NAME = 'pflearn-v${version}'; /* built ${new Date().toISOString()} */`
			);
			writeFileSync(swPath, sw);
			// Also update version.js so the page can read it if needed
			writeFileSync('build/version.js', `self.__PF_VERSION = '${version}';\n`);
		} catch {
			// Silently skip during dev mode (no build/ dir yet)
		}
	},
};

/** Restructure flat HTML files into subdirectory format for CloudFront routing.
 *  Converts: quiz.html → quiz/index.html
 *            scamopedia/irs_threat.html → scamopedia/irs_threat/index.html
 *  404.html stays where it is: hosts look for the not-found page at that name.
 *  This allows CloudFront to serve route-specific HTML for extensionless URLs
 *  when combined with a CloudFront Function that rewrites requests.
 */
const restructureForCloudFrontPlugin = {
	name: 'restructure-for-cloudfront',
	closeBundle() {
		const buildDir = 'build';
		try {
			function processDir(dir: string) {
				for (const entry of readdirSync(dir, { withFileTypes: true })) {
					// Skip known non-route directories
					if (entry.isDirectory() && ['_app', '.vite'].includes(entry.name)) continue;

					const full = join(dir, entry.name);

					if (entry.isDirectory()) {
						processDir(full);
					} else if (entry.name.endsWith('.html') && !['index.html', '404.html'].includes(entry.name)) {
						// Convert flat.html to flat/index.html
						const subDir = full.replace(/\.html$/, '');
						const newIndex = join(subDir, 'index.html');
						mkdirSync(subDir, { recursive: true });
						renameSync(full, newIndex);
					}
				}
			}
			processDir(buildDir);
		} catch {
			// Silently skip during dev mode (no build/ dir yet)
		}
	},
};

export default defineConfig({
		plugins: [sveltekit(), swVersionPlugin, absoluteAssetPathsPlugin, restructureForCloudFrontPlugin],
	test: {
		include: ['src/**/*.{test,spec}.{js,ts}']
	},
	server: {
		port: 5173,
		strictPort: true
	}
}) as unknown as UserConfig;
