// IndexedDB store layer for PhishFoe: all data stored locally
// Storage names keep the app's original "pflearn" prefix so existing progress and settings carry over.
const DB_NAME = 'pflearn';
const DB_VERSION = 2; // bumped from 1: removed streak/achievement fields
const STORE_NAME = 'progress';

function openDB(): Promise<IDBDatabase> {
	return new Promise((resolve, reject) => {
		const request = indexedDB.open(DB_NAME, DB_VERSION);
		request.onupgradeneeded = () => {
			const db = request.result;
			if (!db.objectStoreNames.contains(STORE_NAME)) {
				db.createObjectStore(STORE_NAME);
			}
			// No data migration needed: loadProgress() validates the stored shape and
			// falls back to fresh progress. Never call db.transaction() inside this
			// handler: use request.transaction if a future migration needs data access.
		};
		request.onsuccess = () => {
			const db = request.result;
			// The browser can close the connection on its own, for example while the
			// app is in the background. Forget it, so the next operation reopens it.
			db.onclose = () => { dbPromise = null; };
			resolve(db);
		};
		request.onerror = () => reject(request.error);
	});
}

// Singleton connection cache: avoids creating new IDBDatabase connections per operation
let dbPromise: Promise<IDBDatabase> | null = null;

function getDB(): Promise<IDBDatabase> {
	if (!dbPromise) {
		dbPromise = openDB().catch(() => { dbPromise = null; throw new Error('DB open failed'); });
	}
	return dbPromise;
}

// A dropped connection isn't always announced: sometimes the first sign is an
// operation that fails. Retry once on a new connection before giving up. Both
// operations below are safe to repeat, since a write stores the whole value.
async function withDB<T>(operation: (db: IDBDatabase) => Promise<T>): Promise<T> {
	try {
		return await operation(await getDB());
	} catch {
		dbPromise = null;
		return operation(await getDB());
	}
}

function get<T>(key: string): Promise<T | null> {
	return withDB((db) => new Promise((resolve, reject) => {
		const tx = db.transaction(STORE_NAME, 'readonly');
		const store = tx.objectStore(STORE_NAME);
		const req = store.get(key);
		req.onsuccess = () => resolve(req.result || null);
		req.onerror = () => reject(req.error);
		tx.onabort = () => reject(tx.error);
	}));
}

function set<T>(key: string, value: T): Promise<void> {
	return withDB((db) => new Promise((resolve, reject) => {
		const tx = db.transaction(STORE_NAME, 'readwrite');
		const store = tx.objectStore(STORE_NAME);
		store.put(value, key);
		tx.oncomplete = () => resolve();
		tx.onerror = () => reject(tx.error);
		// Running out of space aborts the write without an error event
		tx.onabort = () => reject(tx.error);
	}));
}

// Date helper: YYYY-MM-DD in local timezone
export function todayStr(): string {
	const d = new Date();
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// ── UserProgress schema ──────────────────────────────────────────────

export interface UserProgress {
	totalCompleted: number;       // correct answers in quiz mode
	totalAttempted: number;       // total quiz attempts
	scenarioHistory: ScenarioLog[];
}

export interface ScenarioLog {
	scenarioId: string;
	date: string;
	answer: 'real' | 'scam' | null; // null for learn mode
	correct: boolean;
	timeToAnswerMs: number;
	flagsShown: string[];
}

const INITIAL_PROGRESS: UserProgress = {
	totalCompleted: 0,
	totalAttempted: 0,
	scenarioHistory: []
};

// Minimal shape check. IndexedDB can hold data from an old schema or corrupted
// writes. Return fresh progress rather than crashing on malformed fields.
function isValidProgress(raw: unknown): raw is UserProgress {
	if (!raw || typeof raw !== 'object') return false;
	const p = raw as Partial<UserProgress>;
	if (typeof p.totalCompleted !== 'number' || typeof p.totalAttempted !== 'number') return false;
	return Array.isArray(p.scenarioHistory);
}

export async function loadProgress(): Promise<UserProgress> {
	const raw = await get<unknown>('progress');
	return isValidProgress(raw)
		? { ...raw, scenarioHistory: [...raw.scenarioHistory] }
		: { ...INITIAL_PROGRESS };
}

export async function saveProgress(progress: UserProgress): Promise<void> {
	await set('progress', progress);
}

// Pure accumulation for a quiz answer, split out so it can be unit tested.
// Each call must be applied to the LATEST progress state: applying a run of
// answers to a stale snapshot makes every write overwrite the previous one
// instead of building on it (the stats-undercount bug).
export function applyAnswer(
	progress: UserProgress,
	entry: { scenarioId: string; answer: 'real' | 'scam'; correct: boolean }
): UserProgress {
	return {
		totalCompleted: progress.totalCompleted + (entry.correct ? 1 : 0),
		totalAttempted: progress.totalAttempted + 1,
		scenarioHistory: [
			...progress.scenarioHistory,
			{
				scenarioId: entry.scenarioId,
				date: todayStr(),
				answer: entry.answer,
				correct: entry.correct,
				timeToAnswerMs: 0,
				flagsShown: []
			}
		]
	};
}

// Record a quiz answer: load the latest progress, apply the answer, save.
// A fresh load per call is what lets consecutive answers in a session
// accumulate correctly (QuizFlow persists across all 10 questions).
export async function recordAnswer(
	scenarioId: string,
	answer: 'real' | 'scam',
	correct: boolean
): Promise<UserProgress> {
	const updated = applyAnswer(await loadProgress(), { scenarioId, answer, correct });
	await saveProgress(updated);
	return updated;
}

// Never-throwing wrapper for the quiz: a storage failure must not block
// feedback. Resolves with the updated progress, or null if it couldn't be saved.
export async function recordAnswerSafely(
	scenarioId: string,
	answer: 'real' | 'scam',
	correct: boolean
): Promise<UserProgress | null> {
	try {
		return await recordAnswer(scenarioId, answer, correct);
	} catch (err) {
		console.warn('[phishfoe] Could not save answer:', err);
		return null;
	}
}

export async function resetProgress(): Promise<UserProgress> {
	const fresh = { ...INITIAL_PROGRESS };
	await set('progress', fresh);
	return fresh;
}
