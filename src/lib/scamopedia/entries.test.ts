import { describe, it, expect } from 'vitest';
import {
	categories,
	entries,
	allCategoryIds,
	getEntriesByCategory,
	searchEntries
} from './entries';

// ── Data integrity ──────────────────────────────────────────────────

const EM_DASH = '—';

describe('Scamopedia data integrity', () => {
	it('has unique entry IDs', () => {
		const ids = entries.map((e) => e.id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it('references only existing categories', () => {
		const ids = new Set(categories.map((c) => c.id));
		for (const e of entries) {
			expect(ids.has(e.categoryId), `categoryId of ${e.id}`).toBe(true);
		}
	});

	it('keeps each category entryCount in sync with its entries', () => {
		for (const c of categories) {
			const actual = entries.filter((e) => e.categoryId === c.id).length;
			expect(actual, `entryCount for ${c.id} (declared ${c.entryCount})`).toBe(c.entryCount);
		}
	});

	it('gives every entry required content', () => {
		for (const e of entries) {
			expect(e.title, `title of ${e.id}`).toBeTruthy();
			expect(e.subtitle, `subtitle of ${e.id}`).toBeTruthy();
			expect(e.description, `description of ${e.id}`).toBeTruthy();
			expect(e.redFlags.length, `redFlags of ${e.id}`).toBeGreaterThan(0);
			expect(e.whatToDo, `whatToDo of ${e.id}`).toBeTruthy();
			for (const ex of e.examples) {
				expect(ex.text, `example text of ${e.id}`).toBeTruthy();
				expect(ex.whyItWorks, `example whyItWorks of ${e.id}`).toBeTruthy();
			}
		}
	});

	it('keeps em dashes out of the visible text (entry fields and category titles/descriptions)', () => {
		for (const e of entries) {
			const text = [e.title, e.description, e.whatToDo, ...e.redFlags, ...e.examples.map((ex) => ex.whyItWorks)].join(' ');
			expect(text.includes(EM_DASH), `em dash in ${e.id}`).toBe(false);
		}
		for (const c of categories) {
			const text = `${c.title} ${c.description}`;
			expect(text.includes(EM_DASH), `em dash in category ${c.id}`).toBe(false);
		}
	});

	it('writes each example as a quoted message or a plain description', () => {
		// The page shows example text as-is, so a message carries its own quote
		// marks and a description of a situation carries none.
		for (const e of entries) {
			for (const ex of e.examples) {
				if (ex.text.startsWith('"')) {
					expect(ex.text.endsWith('"'), `unclosed quote in an example of ${e.id}`).toBe(true);
				}
				expect(ex.text.startsWith('""'), `doubled quotes in an example of ${e.id}`).toBe(false);
			}
		}
	});
});

// ── Helpers ─────────────────────────────────────────────────────────

describe('Scamopedia helpers', () => {
	it('getEntriesByCategory returns only that category, and every category has entries', () => {
		for (const c of categories) {
			const list = getEntriesByCategory(c.id);
			expect(list.length, `entries for ${c.id}`).toBeGreaterThan(0);
			for (const e of list) {
				expect(e.categoryId).toBe(c.id);
			}
		}
	});

	it('allCategoryIds matches the category list', () => {
		expect(allCategoryIds).toEqual(categories.map((c) => c.id));
	});

	it('searchEntries matches on title, subtitle, description, or red flags', () => {
		expect(searchEntries('')).toEqual([]);
		const results = searchEntries('bank');
		expect(results.length).toBeGreaterThan(0);
		for (const e of results) {
			const haystack = [e.title, e.subtitle, e.description, ...e.redFlags]
				.join(' ')
				.toLowerCase();
			expect(haystack).toContain('bank');
		}
	});
});
