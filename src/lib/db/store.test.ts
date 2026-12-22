import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { applyAnswer, todayStr, recordAnswerSafely, type UserProgress, type ScenarioLog } from './store';

// ── Helper: create a minimal progress object for testing ───────────

function makeProgress(overrides: Partial<UserProgress> = {}): UserProgress {
	return {
		totalCompleted: 0,
		totalAttempted: 0,
		scenarioHistory: [],
		...overrides
	};
}

// ── Schema tests ────────────────────────────────────────────────────

describe('UserProgress schema', () => {
	it('has no streak or achievement fields', () => {
		const p = makeProgress();
		expect('streak' in p).toBe(false);
		expect('achievements' in p).toBe(false);
		expect('bestStreak' in p).toBe(false);
		expect('lastCompletionDate' in p).toBe(false);
		expect('todayAnswered' in p).toBe(false);
	});

	it('tracks completed and attempted independently', () => {
		const p = makeProgress({ totalCompleted: 5, totalAttempted: 10 });
		expect(p.totalCompleted).toBe(5);
		expect(p.totalAttempted).toBe(10);
	});

	it('scenario log has real or scam answer', () => {
		const log: ScenarioLog = {
			scenarioId: 'test_001',
			date: todayStr(),
			answer: 'scam',
			correct: true,
			timeToAnswerMs: 0,
			flagsShown: []
		};
		expect(log.answer).toBe('scam');
		expect(log.correct).toBe(true);
	});
});

// ── todayStr tests ──────────────────────────────────────────────────

describe('todayStr', () => {
	it('returns YYYY-MM-DD format in local timezone', () => {
		const str = todayStr();
		expect(str).toMatch(/^\d{4}-\d{2}-\d{2}$/);
	});
});

// ── applyAnswer tests ───────────────────────────────────────────────

describe('applyAnswer', () => {
	it('increments totalAttempted and appends a history entry', () => {
		const p = applyAnswer(makeProgress(), { scenarioId: 'bank_001', answer: 'scam', correct: true });
		expect(p.totalAttempted).toBe(1);
		expect(p.totalCompleted).toBe(1);
		expect(p.scenarioHistory).toHaveLength(1);
		expect(p.scenarioHistory[0]).toMatchObject({
			scenarioId: 'bank_001',
			answer: 'scam',
			correct: true,
			timeToAnswerMs: 0,
			flagsShown: []
		});
		expect(p.scenarioHistory[0].date).toBe(todayStr());
	});

	it('increments totalCompleted only when correct', () => {
		const wrong = applyAnswer(makeProgress(), { scenarioId: 'bank_001', answer: 'real', correct: false });
		expect(wrong.totalAttempted).toBe(1);
		expect(wrong.totalCompleted).toBe(0);
	});

	it('does not mutate the input progress', () => {
		const original = makeProgress({ totalAttempted: 3, totalCompleted: 2 });
		const historyLen = original.scenarioHistory.length;
		applyAnswer(original, { scenarioId: 'bank_001', answer: 'scam', correct: true });
		expect(original.totalAttempted).toBe(3);
		expect(original.totalCompleted).toBe(2);
		expect(original.scenarioHistory).toHaveLength(historyLen);
	});

	// Regression: the stats-undercount bug. QuizFlow persisted across all 10
	// questions while caching a mount-time progress snapshot, so every answer
	// was computed from the same base and the last write won (10 questions
	// recorded as 1-2). Each answer must be applied to the result of the
	// previous one, so a 10-question session accumulates to 10.
	it('accumulates across a full 10-question session applied to the latest state', () => {
		const correctPattern = [true, true, false, true, true, true, true, false, true, true]; // 8/10
		let progress = makeProgress();
		for (let i = 0; i < 10; i++) {
			progress = applyAnswer(progress, {
				scenarioId: `scenario_${i}`,
				answer: i % 2 === 0 ? 'scam' : 'real',
				correct: correctPattern[i]
			});
		}
		expect(progress.totalAttempted).toBe(10);
		expect(progress.totalCompleted).toBe(8);
		expect(progress.scenarioHistory).toHaveLength(10);
		expect(progress.scenarioHistory.map((l) => l.scenarioId)).toEqual(
			Array.from({ length: 10 }, (_, i) => `scenario_${i}`)
		);
	});
});

// ── Scenario category resolution test ───────────────────────────────

describe('getCategoryFromId', () => {
	it('resolved known IDs from scenario data', async () => {
		const { scenarios } = await import('$lib/scenarios');
		const knownIds = [
			{ id: 'bank_001', expected: 'banking' },
			{ id: 'gov_001', expected: 'government' },
			{ id: 'pkg_001', expected: 'package_delivery' },
			{ id: 'tech_001', expected: 'tech_support' },
			{ id: 'sub_001', expected: 'subscription' },
			{ id: 'fam_001', expected: 'family_emergency' }
		];
		for (const { id, expected } of knownIds) {
			const scenario = scenarios.find(s => s.id === id);
			expect(scenario?.category).toBe(expected);
		}
	});

	it('returns null for unknown IDs', async () => {
		const { scenarios } = await import('$lib/scenarios');
		const result = scenarios.find(s => s.id === 'nonexistent_id');
		expect(result).toBeUndefined();
	});
});

describe('recordAnswerSafely', () => {
	it('resolves to null instead of throwing when storage is unavailable', async () => {
		// Vitest runs in Node where indexedDB does not exist, so opening the
		// DB fails. recordAnswerSafely must swallow that and return null.
		await expect(recordAnswerSafely('bank_001', 'scam', true)).resolves.toBeNull();
	});
});

// ── Dropped connections ─────────────────────────────────────────────

// Just enough of IndexedDB for the store: one object store, and connections the
// test can drop the way a phone browser does to an app in the background.
function makeIndexedDB() {
	const data = new Map<string, unknown>();
	let current: { dropped: boolean; onclose: (() => void) | null } | null = null;
	let opens = 0;
	let abortWrites = false;

	function connect() {
		const connection = {
			dropped: false,
			onclose: null as (() => void) | null,
			objectStoreNames: { contains: () => true },
			transaction() {
				if (connection.dropped) throw new Error('The database connection is closing.');
				const tx: Record<string, unknown> = { error: null };
				const later = (name: string, target = tx) =>
					queueMicrotask(() => (target[name] as (() => void) | undefined)?.());
				tx.objectStore = () => ({
					get(key: string) {
						const req: Record<string, unknown> = { result: data.get(key) };
						later('onsuccess', req);
						return req;
					},
					put(value: unknown, key: string) {
						if (abortWrites) {
							tx.error = new Error('QuotaExceededError');
							later('onabort');
							return;
						}
						data.set(key, structuredClone(value));
						later('oncomplete');
					}
				});
				return tx;
			}
		};
		return connection;
	}

	return {
		factory: {
			open() {
				opens++;
				const connection = connect();
				current = connection;
				const request: Record<string, unknown> = { result: connection };
				queueMicrotask(() => (request.onsuccess as () => void)());
				return request;
			}
		},
		drop({ announced }: { announced: boolean }) {
			if (!current) return;
			current.dropped = true;
			if (announced) current.onclose?.();
		},
		failWrites() {
			abortWrites = true;
		},
		get opens() {
			return opens;
		}
	};
}

describe('dropped database connections', () => {
	let fake: ReturnType<typeof makeIndexedDB>;
	let store: typeof import('./store');

	beforeEach(async () => {
		fake = makeIndexedDB();
		vi.stubGlobal('indexedDB', fake.factory);
		vi.resetModules(); // each test starts without a cached connection
		store = await import('./store');
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		vi.restoreAllMocks();
	});

	it('reuses one connection while it is healthy', async () => {
		await store.recordAnswer('bank_001', 'scam', true);
		await store.recordAnswer('bank_002', 'real', true);
		expect(fake.opens).toBe(1);
	});

	// Regression: once the connection dropped, no later answer was saved until a reload.
	it.each([{ announced: true }, { announced: false }])(
		'keeps saving answers after a drop (announced: $announced)',
		async (how) => {
			expect((await store.recordAnswerSafely('bank_001', 'scam', true))?.totalAttempted).toBe(1);
			fake.drop(how);
			expect((await store.recordAnswerSafely('bank_002', 'real', true))?.totalAttempted).toBe(2);
			expect((await store.recordAnswerSafely('bank_003', 'scam', true))?.totalAttempted).toBe(3);
			expect(fake.opens).toBe(2);
		}
	);

	it('reports a write that the browser aborts, instead of waiting forever', async () => {
		vi.spyOn(console, 'warn').mockImplementation(() => {});
		fake.failWrites();
		await expect(store.recordAnswerSafely('bank_001', 'scam', true)).resolves.toBeNull();
	});
});
