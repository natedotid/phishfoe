<script lang="ts">
	import QuizFlow from '$lib/ui/QuizFlow.svelte';
	import SessionSummary from '$lib/ui/SessionSummary.svelte';
	import type { Scenario } from '$lib/scenarios';
	import { onMount, tick } from 'svelte';
	import { trackEvent } from '$lib/analytics';
	import { saveSession, loadSession, clearSession, takeFinishedRound } from '$lib/quiz-session';
	import { loadProgress } from '$lib/db/store';
	import { siteUrl, OG_IMAGE, SITE_NAME } from '$lib/site';

	const QUESTIONS_PER_SESSION = 10;
	const HALFWAY = QUESTIONS_PER_SESSION / 2;

	let currentScenario: Scenario | null = $state(null);
	let questionCount = $state(0);
	let correctInSession = $state(0);
	let sessionComplete = $state(false);
	let shownIds = $state<string[]>([]);
	let currentAnswered = $state(false);
	let questionHeading = $state<HTMLElement | null>(null);

	// IDs answered in earlier sessions, from progress history. Used to prefer new scenarios.
	let seenIds: string[] = [];

	// Persist the session on every state change so a reload mid-quiz (or
	// mid-feedback) resumes exactly where the user was.
	function persist() {
		if (!currentScenario) return;
		saveSession({
			questionCount,
			correctInSession,
			shownIds,
			currentScenarioId: currentScenario.id,
			currentAnswered
		});
	}

	async function loadSeenIds() {
		try {
			const progress = await loadProgress();
			seenIds = [...new Set(progress.scenarioHistory.map((h) => h.scenarioId))];
		} catch {
			seenIds = []; // storage unavailable: fall back to plain weighted selection
		}
	}

	async function loadScenario(exclude: string[] = []): Promise<Scenario> {
		const { getWeightedScenario } = await import('$lib/scenarios');
		return getWeightedScenario(exclude.length > 0 ? exclude : undefined, seenIds);
	}

	async function startNewSession() {
		questionCount = 1;
		correctInSession = 0;
		shownIds = [];
		sessionComplete = false;
		currentAnswered = false;
		clearSession();
		trackEvent('quiz_started');
		currentScenario = await loadScenario();
		shownIds = [currentScenario.id];
		persist();
	}

	// The button that led here is gone, so keyboard and screen reader users
	// continue from the new question instead of the top of the page.
	async function focusQuestion() {
		await tick();
		questionHeading?.focus({ preventScroll: true });
	}

	async function handleContinue() {
		await startNewSession();
		await focusQuestion();
	}

	async function handleNext() {
		window.scrollTo(0, 0);
		currentScenario = await loadScenario(shownIds);
		questionCount++;
		currentAnswered = false;
		persist();
		await focusQuestion();
	}

	function handleFinish() {
		sessionComplete = true;
		currentScenario = null;
		clearSession();
	}

	function handleAnswered(correct: boolean) {
		if (currentScenario) shownIds.push(currentScenario.id);
		if (currentScenario && !seenIds.includes(currentScenario.id)) seenIds.push(currentScenario.id);
		if (correct) correctInSession++;
		// How far rounds get, counted at two points. The answer itself is never sent.
		if (questionCount === 1) trackEvent('quiz_answered: question 1');
		if (questionCount === HALFWAY) trackEvent(`quiz_answered: question ${HALFWAY}`);
		currentAnswered = true;
		persist();
	}

	onMount(async () => {
		await loadSeenIds();
		const finishedScore = takeFinishedRound(QUESTIONS_PER_SESSION);
		if (finishedScore !== null) {
			correctInSession = finishedScore;
			sessionComplete = true;
			return;
		}
		const saved = loadSession();
		if (saved && saved.questionCount <= QUESTIONS_PER_SESSION) {
			correctInSession = saved.correctInSession;
			shownIds = [...saved.shownIds];
			if (saved.currentAnswered) {
				// Reloaded while viewing feedback: move on to the next question.
				questionCount = saved.questionCount + 1;
				currentScenario = await loadScenario(shownIds);
			} else {
				// Reloaded mid-question: restore the exact scenario on screen.
				questionCount = saved.questionCount;
				const { scenarios } = await import('$lib/scenarios');
				const found = scenarios.find((s) => s.id === saved.currentScenarioId);
				currentScenario = found ?? (await loadScenario(shownIds));
			}
			currentAnswered = false;
			persist();
			return;
		}
		await startNewSession();
	});
</script>

<svelte:head>
	<title>Quiz | PhishFoe</title>
	<meta name="description" content="Practice with realistic emails, texts, calls, and more. Decide whether each one is real or a scam, then see what gave it away." />
	<link rel="canonical" href={siteUrl('/quiz')} />
	<meta property="og:title" content="Quiz | PhishFoe" />
	<meta property="og:description" content="Practice with realistic emails, texts, calls, and more. Decide whether each one is real or a scam, then see what gave it away." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={siteUrl('/quiz')} />
	<meta property="og:image" content={OG_IMAGE} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Quiz | PhishFoe" />
	<meta name="twitter:description" content="Practice with realistic emails, texts, calls, and more. Decide whether each one is real or a scam, then see what gave it away." />
	<meta name="twitter:image" content={OG_IMAGE} />
</svelte:head>

<div class="quiz-layout">
	{#if !sessionComplete}
		<h1 class="visually-hidden" bind:this={questionHeading} tabindex="-1">
			{questionCount >= 1 ? `Question ${questionCount} of ${QUESTIONS_PER_SESSION}: real or scam?` : 'Quiz'}
		</h1>
	{/if}
	{#if !sessionComplete && questionCount >= 1}
		<div
			class="progress-bar"
			role="progressbar"
			aria-label="Question {questionCount} of {QUESTIONS_PER_SESSION}"
			aria-valuemin="1"
			aria-valuemax={QUESTIONS_PER_SESSION}
			aria-valuenow={questionCount}
			aria-valuetext="Question {questionCount} of {QUESTIONS_PER_SESSION}"
		>
			<div class="progress-fill" style="width: {((questionCount - 1) / QUESTIONS_PER_SESSION) * 100}%"></div>
			<span class="progress-counter" aria-hidden="true">{questionCount} / {QUESTIONS_PER_SESSION}</span>
		</div>
	{/if}

	{#if sessionComplete}
		<SessionSummary
			correctInSession={correctInSession}
			totalInSession={QUESTIONS_PER_SESSION}
			onContinue={handleContinue}
		/>
	{:else if currentScenario}
		<QuizFlow
			scenario={currentScenario}
			onnext={handleNext}
			onanswered={handleAnswered}
			onfinish={questionCount >= QUESTIONS_PER_SESSION ? handleFinish : undefined}
		/>
	{:else}
		<div class="flex-center" style="height: 200px;">
			<p>Loading challenge...</p>
		</div>
	{/if}
</div>

<style>
	.flex-center {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	/* ── Integrated Progress Bar ── */

	.progress-bar {
		position: relative;
		height: 32px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-border);
		border-radius: var(--radius-full);
		overflow: hidden;
		margin-bottom: var(--space-md);
	}

	.progress-fill {
		position: absolute;
		top: 0;
		left: 0;
		height: 100%;
		background: var(--color-primary);
		border-radius: var(--radius-full);
		transition: width 0.5s ease;
	}

	.progress-counter {
		position: relative;
		z-index: 1;
		font-size: var(--font-sm);
		font-weight: 700;
		color: var(--color-text);
		background: var(--color-surface);
		padding: 2px 10px;
		border-radius: var(--radius-full);
		box-shadow: var(--shadow-sm);
	}

	/* ── Mobile-Specific Overrides ── */

	@media (max-width: 480px) {
		.progress-bar {
			margin: 0 var(--space-lg) var(--space-sm);
		}
	}

	/* ── Desktop (≥1024px) ── */

	@media (min-width: 1024px) {
		/* Focused single column: the scenario mockups stay readable */
		.quiz-layout {
			max-width: 640px;
			margin: 0 auto;
		}
	}
</style>
