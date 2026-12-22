// Quiz session persistence: keeps an in-progress quiz alive across page
// reloads. The session records the question on screen so a reload resumes
// exactly where the user was (same question, unanswered), not one question
// ahead.

export interface QuizSession {
	/** Number of the question currently on screen (1-based) */
	questionCount: number;
	correctInSession: number;
	/** IDs of scenarios already shown this session (for dedup) */
	shownIds: string[];
	/** The scenario currently on screen */
	currentScenarioId: string;
	/** Whether the user has already answered the current question */
	currentAnswered: boolean;
}

const STORAGE_KEY = 'pflearn_quiz_session';

export function saveSession(session: QuizSession): void {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
	} catch {
		// Storage unavailable/full: the quiz keeps working, it just won't survive a reload
	}
}

export function loadSession(): QuizSession | null {
	let raw: string | null = null;
	try {
		raw = localStorage.getItem(STORAGE_KEY);
	} catch {
		return null;
	}
	if (!raw) return null;
	try {
		const parsed: unknown = JSON.parse(raw);
		return isQuizSession(parsed) ? parsed : null;
	} catch {
		return null;
	}
}

export function clearSession(): void {
	try {
		localStorage.removeItem(STORAGE_KEY);
	} catch {
		// ignore
	}
}

/**
 * The score of a round whose last question was answered but never closed with
 * "Finish Quiz", or null if there isn't one. The session is cleared as it's read:
 * the summary shows once, and the next visit starts a new round.
 */
export function takeFinishedRound(questionsPerRound: number): number | null {
	const session = loadSession();
	if (!session || !session.currentAnswered || session.questionCount !== questionsPerRound) return null;
	clearSession();
	return session.correctInSession;
}

// Sessions saved by older app versions (or a corrupted write) are treated
// as absent. The user starts a fresh quiz rather than hitting a runtime error.
function isQuizSession(value: unknown): value is QuizSession {
	if (typeof value !== 'object' || value === null) return false;
	const v = value as Record<string, unknown>;
	return (
		typeof v.questionCount === 'number' &&
		Number.isInteger(v.questionCount) &&
		v.questionCount >= 1 &&
		typeof v.correctInSession === 'number' &&
		Array.isArray(v.shownIds) &&
		v.shownIds.every((id) => typeof id === 'string') &&
		typeof v.currentScenarioId === 'string' &&
		typeof v.currentAnswered === 'boolean'
	);
}
