import { describe, it, expect } from 'vitest';
import { HELP_STEPS } from './help';
import { entries } from './scamopedia/entries';

const links = HELP_STEPS.flatMap((s) => s.links ?? []);

describe('help page content', () => {
	it('has unique step ids', () => {
		const ids = HELP_STEPS.map((s) => s.id);
		expect(new Set(ids).size).toBe(ids.length);
	});
	it('uses only https, tel, or internal links', () => {
		for (const l of links) expect(l.href).toMatch(/^(https:\/\/|tel:\+1\d{10}$|\/)/);
	});
	it('shows the same phone number it dials', () => {
		for (const l of links.filter((l) => l.href.startsWith('tel:'))) {
			const digits = l.href.replace('tel:+1', '');
			expect(l.label.replace(/\D/g, '')).toContain(digits);
		}
	});
	it('links to Scamopedia entries that exist', () => {
		const ids = new Set(entries.map((e) => e.id));
		for (const l of links.filter((l) => l.href.startsWith('/scamopedia/'))) {
			expect(ids.has(l.href.split('/').pop()!)).toBe(true);
		}
	});
});
