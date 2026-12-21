import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const html = readFileSync(new URL('../app.html', import.meta.url), 'utf8');
const match = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/);
const policy = match?.[1] ?? '';

function directive(name: string): string[] {
	const part = policy
		.split(';')
		.map((p) => p.trim())
		.find((p) => p.startsWith(name + ' '));
	return part ? part.split(/\s+/).slice(1) : [];
}

describe('Content-Security-Policy', () => {
	it('is set before any script in app.html', () => {
		expect(match).not.toBeNull();
		expect(html.indexOf('Content-Security-Policy')).toBeLessThan(html.indexOf('<script'));
	});

	it('allows the Fathom script and its beacon', () => {
		expect(directive('script-src')).toContain('https://cdn.usefathom.com');
		expect(directive('connect-src')).toContain('https://cdn.usefathom.com');
	});

	it('allows the contact form to reach Formspree', () => {
		expect(directive('connect-src')).toContain('https://formspree.io');
	});

	it('keeps everything else to the site itself', () => {
		expect(directive('default-src')).toEqual(["'self'"]);
		expect(directive('object-src')).toEqual(["'none'"]);
		expect(directive('base-uri')).toEqual(["'self'"]);
	});
});
