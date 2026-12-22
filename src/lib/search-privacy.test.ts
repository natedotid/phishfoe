import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
const searchPage = read('../routes/scamopedia/+page.svelte');
const appHtml = read('../app.html');

// Fathom records a "q" parameter with every page view and event, so search words
// in the address would leave the device.
describe('Scamopedia search privacy', () => {
	it('never writes to the page address', () => {
		expect(searchPage).not.toMatch(/replaceState|pushState|searchParams\.(set|append)/);
	});

	it('keeps the search in a snapshot, so Back still returns to the results', () => {
		expect(searchPage).toContain('export const snapshot');
	});

	it('drops ?q= from older links before any other script can load', () => {
		const strip = appHtml.indexOf("searchParams.delete('q')");
		expect(strip).toBeGreaterThan(-1);
		expect(strip).toBeLessThan(appHtml.indexOf('%sveltekit.head%'));
	});
});
