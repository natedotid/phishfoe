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

	it('searchEntries returns nothing for an empty query', () => {
		expect(searchEntries('')).toEqual([]);
		expect(searchEntries('   ')).toEqual([]);
	});

	it('searchEntries matches the start of words, not the middle', () => {
		const irs = searchEntries('irs').map((e) => e.id);
		expect(irs).toContain('irs_threat');
		// These articles contain "first" but never "IRS"
		expect(irs).not.toContain('grandparent_scam');
		expect(irs).not.toContain('fake_trading_platform');
		// "pop-ups" is one word, so "ups" doesn't match it
		expect(searchEntries('ups').map((e) => e.id)).not.toContain('virus_warning');
	});

	it('searchEntries requires every word and ranks title matches first', () => {
		const results = searchEntries('gift card');
		expect(results.length).toBeGreaterThan(0);
		expect(searchEntries('gift zzzzz')).toEqual([]);
		const tech = searchEntries('tech support');
		expect(tech[0].title.toLowerCase()).toContain('tech support');
	});

	it('searchEntries understands a few everyday words', () => {
		expect(searchEntries('grandson').map((e) => e.id)).toContain('grandparent_scam');
		expect(searchEntries('bitcoin').map((e) => e.id)).toContain('crypto_scam');
		expect(searchEntries('ezpass').map((e) => e.id)).toContain('unpaid_toll_text');
		expect(searchEntries('cashapp').map((e) => e.id)).toContain('payment_app_scam');
		expect(searchEntries('donation').map((e) => e.id)).toContain('fake_charity');
	});

	it('searchEntries finds the toll, payment app and charity articles by name', () => {
		expect(searchEntries('toll')[0].id).toBe('unpaid_toll_text');
		for (const app of ['zelle', 'venmo', 'cash app', 'paypal']) {
			expect(searchEntries(app)[0].id, app).toBe('payment_app_scam');
		}
		expect(searchEntries('charity')[0].id).toBe('fake_charity');
	});

	it('searchEntries also searches examples and category names', () => {
		expect(searchEntries('romance').length).toBeGreaterThanOrEqual(3);
		expect(searchEntries('anydesk').map((e) => e.id)).toContain('spoofed_call');
	});
});
