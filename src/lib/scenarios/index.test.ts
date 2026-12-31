import { describe, it, expect } from 'vitest';
import { scenarios, getWeightedScenario, getArticleScenario, buildWeightedPool, CATEGORY_WEIGHTS } from './index';
import { starters } from './starters';
import { roundLength } from '../quiz-session';
import { categories, entries } from '../scamopedia/entries';

// ── Fixtures ────────────────────────────────────────────────────────

const validCategories = new Set(categories.map((c) => c.id));
const entryIds = new Set(entries.map((e) => e.id));
const allIds = scenarios.map((s) => s.id);
const EM_DASH = '—';
const FIRST_PERSON_PLURAL = /\b(we|we've|we're|we'll|us|our)\b/i;

// ── Data integrity ──────────────────────────────────────────────────

describe('scenario data integrity', () => {
	it('has 186 scenarios with unique IDs', () => {
		expect(scenarios.length).toBe(186);
		expect(new Set(allIds).size).toBe(allIds.length);
	});

	it('uses only valid categories, and every category has scenarios', () => {
		for (const s of scenarios) {
			expect(validCategories.has(s.category), `category of ${s.id}`).toBe(true);
		}
		for (const c of categories) {
			expect(scenarios.some((s) => s.category === c.id), `scenarios for ${c.id}`).toBe(true);
		}
	});

	it('uses difficulty 1-3', () => {
		for (const s of scenarios) {
			expect([1, 2, 3], `difficulty of ${s.id}`).toContain(s.difficulty);
		}
	});

	it('keeps isScam and tags in sync', () => {
		for (const s of scenarios) {
			expect(s.tags, `tags of ${s.id}`).toEqual(s.isScam ? ['scam'] : ['legit']);
		}
	});

	it('links every scenario to an existing Scamopedia entry', () => {
		for (const s of scenarios) {
			expect(s.scamopediaEntryId, `scamopediaEntryId of ${s.id}`).toBeDefined();
			expect(entryIds.has(s.scamopediaEntryId ?? ''), `Scamopedia entry for ${s.id}`).toBe(true);
		}
	});

	it('has complete renderData for its message type', () => {
		for (const s of scenarios) {
			const rd = s.renderData;
			expect(rd.senderName, `senderName of ${s.id}`).toBeTruthy();
			expect(rd.senderAddress, `senderAddress of ${s.id}`).toBeTruthy();
			if (s.type === 'call') {
				// Calls carry their content in callMessage, not bodyText
				expect(rd.callMessage, `callMessage of ${s.id}`).toBeTruthy();
			} else {
				expect(rd.bodyText, `bodyText of ${s.id}`).toBeTruthy();
			}
			if (s.type === 'email') {
				expect(rd.subject, `subject of ${s.id}`).toBeTruthy();
				expect(rd.toAddress, `toAddress of ${s.id}`).toBeTruthy();
				expect(rd.date, `date of ${s.id}`).toBeTruthy();
			}
			if (s.type === 'social' || s.type === 'web') {
				expect(rd.platform, `platform of ${s.id}`).toBeTruthy();
			}
			if (s.type === 'web') {
				expect(rd.subject, `headline (subject) of ${s.id}`).toBeTruthy();
			}
			if (rd.sponsored !== undefined) {
				expect(s.type, `sponsored is only for web results (${s.id})`).toBe('web');
			}
		}
	});

	it('has complete feedback', () => {
		for (const s of scenarios) {
			expect(s.feedback.explanation, `explanation of ${s.id}`).toBeTruthy();
			expect(s.feedback.takeaway, `takeaway of ${s.id}`).toBeTruthy();
			expect(Array.isArray(s.feedback.redFlags), `redFlags of ${s.id}`).toBe(true);
		}
	});

	it('gives scams 2-4 red flags and real messages none', () => {
		for (const s of scenarios) {
			if (s.isScam) {
				expect(s.feedback.redFlags.length, `redFlags of ${s.id}`).toBeGreaterThan(1);
				expect(s.feedback.redFlags.length, `redFlags of ${s.id}`).toBeLessThan(5);
			} else {
				expect(s.feedback.redFlags, `redFlags of real ${s.id}`).toEqual([]);
			}
		}
	});

	it('follows the copy conventions in feedback (no em dashes, no we/us)', () => {
		for (const s of scenarios) {
			const text = [s.feedback.explanation, s.feedback.takeaway, ...s.feedback.redFlags].join(' ');
			expect(text.includes(EM_DASH), `em dash in feedback of ${s.id}`).toBe(false);
			expect(FIRST_PERSON_PLURAL.test(text), `we/us in feedback of ${s.id}`).toBe(false);
		}
	});

	it('never shows a USPS text with a link as real', () => {
		// USPS tracking texts don't contain links, so a real one here would teach the wrong lesson
		for (const s of scenarios) {
			if (s.isScam || s.type !== 'sms' || !/usps/i.test(s.renderData.senderName)) continue;
			expect(s.renderData.bodyText, `link in ${s.id}`).not.toMatch(/URL:|https?:|\.com/);
		}
	});

	it('keeps a meaningful share of real messages (at least 35%)', () => {
		const real = scenarios.filter((s) => !s.isScam).length;
		expect(real / scenarios.length).toBeGreaterThanOrEqual(0.35);
	});
});

// ── getWeightedScenario ─────────────────────────────────────────────

describe('getWeightedScenario', () => {
	it('returns a scenario from the dataset', () => {
		expect(allIds).toContain(getWeightedScenario().id);
	});

	it('never returns an excluded scenario', () => {
		const allowed = new Set(allIds.slice(0, 10));
		const exclude = allIds.filter((id) => !allowed.has(id));
		for (let i = 0; i < 100; i++) {
			expect(allowed.has(getWeightedScenario(exclude).id)).toBe(true);
		}
	});

	it('returns the only unexcluded scenario when all others are excluded', () => {
		const keep = allIds[0];
		const exclude = allIds.filter((id) => id !== keep);
		expect(getWeightedScenario(exclude).id).toBe(keep);
	});

	it('falls back to the full pool when every scenario is excluded', () => {
		expect(allIds).toContain(getWeightedScenario([...allIds]).id);
	});

	it('applies category weights to the pool', () => {
		const pool = buildWeightedPool();
		const banking = scenarios.find((s) => s.category === 'banking')!;
		const recovery = scenarios.find((s) => s.category === 'recovery')!;
		expect(pool.filter((s) => s.id === banking.id)).toHaveLength(CATEGORY_WEIGHTS.banking);
		expect(pool.filter((s) => s.id === recovery.id)).toHaveLength(CATEGORY_WEIGHTS.recovery);
	});

	it('falls back to the full pool when everything is excluded', () => {
		expect(buildWeightedPool(scenarios.map((s) => s.id)).length).toBe(buildWeightedPool().length);
	});
});

// ── Unseen-first selection ──────────────────────────────────────────

describe('unseen-first selection', () => {
	it('prefers scenarios the user has not seen', () => {
		const unseen = new Set(allIds.slice(0, 5));
		const seen = allIds.filter((id) => !unseen.has(id));
		for (let i = 0; i < 100; i++) {
			expect(unseen.has(getWeightedScenario(undefined, seen).id)).toBe(true);
		}
	});

	it('falls back to seen scenarios once every unseen one is excluded', () => {
		const seen = allIds.slice(0, 20);
		const exclude = allIds.slice(20); // everything unseen is already in this session
		for (let i = 0; i < 50; i++) {
			expect(seen).toContain(getWeightedScenario(exclude, seen).id);
		}
	});

	it('still never returns a scenario excluded for this session', () => {
		const seen = allIds.slice(0, 100);
		const exclude = allIds.slice(100, 170);
		const pool = buildWeightedPool(exclude, seen);
		expect(pool.every((s) => !exclude.includes(s.id))).toBe(true);
		expect(pool.every((s) => !seen.includes(s.id))).toBe(true);
	});

	it('uses the whole pool when the user has seen everything', () => {
		expect(buildWeightedPool(undefined, allIds).length).toBe(buildWeightedPool().length);
	});
});

// ── One topic ───────────────────────────────────────────────────────

describe('practicing one topic', () => {
	it('has enough for a round without repeats, with both kinds of message, in every category', () => {
		for (const c of categories) {
			const own = scenarios.filter((s) => s.category === c.id);
			expect(own.length, c.id).toBeGreaterThanOrEqual(roundLength(c.id) + 3);
			expect(own.filter((s) => s.isScam).length, `scams in ${c.id}`).toBeGreaterThanOrEqual(2);
			expect(own.filter((s) => !s.isScam).length, `real in ${c.id}`).toBeGreaterThanOrEqual(2);
		}
	});

	it('stays on the topic for the whole round, without repeats', () => {
		for (const c of categories) {
			const shown: string[] = [];
			for (let i = 0; i < roundLength(c.id); i++) {
				const s = getWeightedScenario(shown, allIds, c.id);
				expect(s.category).toBe(c.id);
				expect(shown).not.toContain(s.id);
				shown.push(s.id);
			}
		}
	});
});

// ── After an article ────────────────────────────────────────────────

describe('getArticleScenario', () => {
	it('finds a scam and a real message for every article', () => {
		for (const e of entries) {
			expect(getArticleScenario(e.id, e.categoryId, [], [], true)?.isScam, e.id).toBe(true);
			expect(getArticleScenario(e.id, e.categoryId, [], [], false)?.isScam, e.id).toBe(false);
		}
	});

	it("prefers the article's own scam", () => {
		for (let i = 0; i < 20; i++) {
			expect(getArticleScenario('unpaid_toll_text', 'government', [], [], true)?.id).toBe('gov_017');
		}
	});

	it('prefers messages not answered before, then runs out cleanly', () => {
		expect(getArticleScenario('unpaid_toll_text', 'government', [], ['gov_017'], true)?.id).not.toBe('gov_017');
		const all = scenarios.filter((s) => s.category === 'charity').map((s) => s.id);
		expect(getArticleScenario('fake_charity', 'charity', all.slice(1), all)?.id).toBe(all[0]);
		expect(getArticleScenario('fake_charity', 'charity', all, [])).toBeNull();
	});
});

// ── Home page ───────────────────────────────────────────────────────

describe('home page starters', () => {
	it('are short text messages, some real and some scams', () => {
		for (const s of starters) {
			expect(s.type, s.id).toBe('sms');
			expect(s.renderData.bodyText.length, s.id).toBeLessThan(230);
			expect(scenarios).toContain(s);
		}
		expect(new Set(starters.map((s) => s.isScam)).size).toBe(2);
	});

	it('opens with one that has no link, because it is part of the page itself', () => {
		expect(starters[0].renderData.bodyText).not.toMatch(/URL:|https?:|\.com/);
	});
});
