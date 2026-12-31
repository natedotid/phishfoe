import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
	saveSession,
	loadSession,
	loadSessionFor,
	clearSession,
	takeFinishedRound,
	roundLength,
	topicFromUrl,
	type QuizSession
} from './quiz-session';

const STORAGE_KEY = 'pflearn_quiz_session';

// ── Helpers ─────────────────────────────────────────────────────────

function makeStorage(): Storage {
	const map = new Map<string, string>();
	return {
		getItem: (key: string) => {
			const value = map.get(key);
			return value === undefined ? null : value;
		},
		setItem: (key: string, value: string) => {
			map.set(key, String(value));
		},
		removeItem: (key: string) => {
			map.delete(key);
		},
		clear: () => {
			map.clear();
		},
		key: (index: number) => [...map.keys()][index] ?? null,
		get length() {
			return map.size;
		}
	};
}

function makeSession(overrides: Partial<QuizSession> = {}): QuizSession {
	return {
		questionCount: 3,
		correctInSession: 1,
		shownIds: ['bank_001', 'gov_002'],
		currentScenarioId: 'bank_003',
		currentAnswered: false,
		...overrides
	};
}

// ── Tests ───────────────────────────────────────────────────────────

describe('quiz-session', () => {
	beforeEach(() => {
		vi.stubGlobal('localStorage', makeStorage());
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it('round-trips a saved session', () => {
		const session = makeSession();
		saveSession(session);
		expect(loadSession()).toEqual(session);
	});

	it('returns null when nothing is saved', () => {
		expect(loadSession()).toBeNull();
	});

	it('returns null for corrupt JSON', () => {
		localStorage.setItem(STORAGE_KEY, '{not json');
		expect(loadSession()).toBeNull();
	});

	it('returns null when required fields are missing or wrong-typed', () => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify({ questionCount: '3' }));
		expect(loadSession()).toBeNull();

		localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...makeSession(), currentAnswered: 'no' }));
		expect(loadSession()).toBeNull();

		localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...makeSession(), shownIds: 'bank_001' }));
		expect(loadSession()).toBeNull();
	});

	it('clears a saved session', () => {
		saveSession(makeSession());
		clearSession();
		expect(loadSession()).toBeNull();
	});

	// Regression: a round left on its last answer showed the same summary on every
	// later visit to the quiz.
	it('hands back a finished round once, then starts fresh', () => {
		saveSession(makeSession({ questionCount: 10, correctInSession: 8, currentAnswered: true }));
		expect(takeFinishedRound(null)).toBe(8);
		expect(takeFinishedRound(null)).toBeNull();
		expect(loadSession()).toBeNull();
	});

	it('leaves a round that is still going alone', () => {
		const midRound = makeSession({ questionCount: 4, currentAnswered: true });
		saveSession(midRound);
		expect(takeFinishedRound(null)).toBeNull();
		expect(loadSession()).toEqual(midRound);

		const lastUnanswered = makeSession({ questionCount: 10, currentAnswered: false });
		saveSession(lastUnanswered);
		expect(takeFinishedRound(null)).toBeNull();
		expect(loadSession()).toEqual(lastUnanswered);
	});

	it('keeps working when storage is unavailable', () => {
		vi.stubGlobal('localStorage', {
			getItem: () => {
				throw new Error('denied');
			},
			setItem: () => {
				throw new Error('denied');
			},
			removeItem: () => {
				throw new Error('denied');
			}
		});
		expect(() => saveSession(makeSession())).not.toThrow();
		expect(loadSession()).toBeNull();
		expect(() => clearSession()).not.toThrow();
	});

	// ── Topic rounds ────────────────────────────────────────────────

	it('reads the topic from the address, and ignores anything unknown', () => {
		expect(topicFromUrl(new URL('https://phishfoe.com/quiz?topic=romance'))).toBe('romance');
		expect(topicFromUrl(new URL('https://phishfoe.com/quiz?topic=nope'))).toBeNull();
		expect(topicFromUrl(new URL('https://phishfoe.com/quiz'))).toBeNull();
	});

	it('only resumes a round for the same topic', () => {
		saveSession(makeSession({ topic: 'romance' }));
		expect(loadSessionFor('romance')?.questionCount).toBe(3);
		expect(loadSessionFor('banking')).toBeNull();
		expect(loadSessionFor(null)).toBeNull();

		saveSession(makeSession());
		expect(loadSessionFor(null)?.questionCount).toBe(3);
		expect(loadSessionFor('romance')).toBeNull();
	});

	it('finishes a topic round after its own number of questions', () => {
		const last = roundLength('romance');
		expect(last).toBeLessThan(roundLength(null));
		saveSession(makeSession({ topic: 'romance', questionCount: last, correctInSession: 4, currentAnswered: true }));
		expect(takeFinishedRound(null)).toBeNull();
		expect(takeFinishedRound('romance')).toBe(4);
		expect(loadSession()).toBeNull();
	});

	it('rejects a saved round with an unknown topic', () => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...makeSession(), topic: 'nope' }));
		expect(loadSession()).toBeNull();
	});
});
