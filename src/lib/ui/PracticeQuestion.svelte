<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { trackEvent } from '$lib/analytics';
	import { loadProgress, recordAnswerSafely } from '$lib/db/store';
	import { resultHeading } from '$lib/result-heading';
	import type { Scenario } from '$lib/scenarios';
	import ScenarioCard from './ScenarioCard.svelte';

	interface Props {
		/** Where the question is, for counting */
		place: 'home' | 'article';
		heading: string;
		/** Shown straight away, before the full list of messages has loaded */
		first?: Scenario;
		/** Picks a message, given the ones already shown here and the ones answered before */
		pick: (shown: string[], seen: string[]) => Promise<Scenario | null>;
		moreHref: string;
		moreLabel: string;
	}

	let { place, heading, first, pick, moreHref, moreLabel }: Props = $props();

	// svelte-ignore state_referenced_locally
	let scenario = $state<Scenario | null>(first ?? null);
	let answer = $state<'real' | 'scam' | null>(null);
	let upcoming = $state<Scenario | null>(null);
	let resultElement = $state<HTMLElement | null>(null);
	let headingElement = $state<HTMLElement | null>(null);

	let shown: string[] = [];
	let seen: string[] = [];
	let counted = false;

	const isCorrect = $derived(scenario !== null && answer === (scenario.isScam ? 'scam' : 'real'));

	onMount(async () => {
		try {
			const progress = await loadProgress();
			seen = progress.scenarioHistory.map((h) => h.scenarioId);
		} catch {
			// storage unavailable: nothing counts as answered before
		}
		if (answer !== null) return; // answered while progress was loading
		if (!scenario || seen.includes(scenario.id)) {
			scenario = (await pick(scenario ? [scenario.id] : [], seen)) ?? scenario;
		}
	});

	async function choose(choice: 'real' | 'scam') {
		if (!scenario || answer !== null) return; // guard against double taps
		answer = choice;
		// Once per visit to the page, and never which answer was given
		if (!counted) trackEvent(`practice_answered: ${place}`);
		counted = true;
		shown.push(scenario.id);
		await tick();
		// The buttons are gone, so keyboard and screen reader users continue from the result
		resultElement?.focus({ preventScroll: true });
		resultElement?.parentElement?.scrollIntoView({ block: 'nearest' });
		await recordAnswerSafely(scenario.id, choice, isCorrect);
		upcoming = await pick(shown, seen);
	}

	async function tryAnother() {
		scenario = upcoming;
		answer = null;
		upcoming = null;
		await tick();
		headingElement?.focus({ preventScroll: true });
		headingElement?.scrollIntoView({ block: 'nearest' });
	}
</script>

<section class="practice" aria-labelledby="practice-heading">
	<h2 id="practice-heading" class="practice-heading" bind:this={headingElement} tabindex="-1">{heading}</h2>

	{#if scenario}
		<!-- Kept out of search results: it's an example, not what the page says -->
		<div data-nosnippet>
			<ScenarioCard {scenario} answerRevealed={null} />
		</div>

		{#if answer === null}
			<div class="practice-buttons">
				<button type="button" class="quiz-btn quiz-btn-real" onclick={() => choose('real')}>REAL</button>
				<button type="button" class="quiz-btn quiz-btn-scam" onclick={() => choose('scam')}>SCAM</button>
			</div>
		{:else}
			<div class={['practice-result', { correct: isCorrect, wrong: !isCorrect }]}>
				<h3 class="result-title" bind:this={resultElement} tabindex="-1">{resultHeading(scenario.isScam, isCorrect)}</h3>
				<p>{scenario.feedback.explanation}</p>
				<p class="result-takeaway">{scenario.feedback.takeaway}</p>
			</div>
			<div class="practice-next">
				<a href={moreHref} class="practice-more" onclick={() => trackEvent(`nav: quiz from ${place} question`)}>{moreLabel}</a>
				{#if upcoming}
					<button type="button" class="practice-another" onclick={tryAnother}>Try Another</button>
				{/if}
			</div>
		{/if}
	{:else}
		<p class="practice-loading">Loading a message...</p>
	{/if}
</section>

<style>
	.practice {
		padding: var(--space-lg);
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-sm);
	}

	.practice-heading {
		margin: 0 0 var(--space-md);
		font-size: var(--font-lg);
		line-height: 1.3;
		text-align: center;
		text-wrap: balance;
	}

	/* Focused by script so reading continues here; these aren't controls */
	.practice-heading:focus,
	.result-title:focus {
		outline: none;
	}

	/* The message sits inside this card, so it doesn't need a card of its own */
	.practice :global(.scenario-card) {
		max-height: none;
		overflow: visible;
		padding: 0;
		border: none;
		border-radius: 0;
		box-shadow: none;
	}

	.practice-loading {
		min-height: 240px;
		margin: 0;
		color: var(--color-text-muted);
		text-align: center;
	}

	.practice-buttons {
		display: flex;
		justify-content: center;
		gap: var(--space-sm);
		margin-top: var(--space-md);
	}

	.practice-buttons .quiz-btn {
		flex: 1 1 0;
		min-width: 0;
		padding: var(--space-md) var(--space-sm);
		border-radius: var(--radius-lg);
		font-size: var(--font-lg);
	}

	.practice-result {
		margin-top: var(--space-md);
		/* Clear of the fixed menu when scrolled into view */
		scroll-margin: calc(var(--brand-height) + var(--space-md)) 0 calc(var(--nav-height) + var(--space-lg));
		padding: var(--space-md) var(--space-lg);
		border-radius: var(--radius-lg);
		line-height: 1.6;
	}

	.practice-result.correct {
		background: var(--color-success-bg);
		color: var(--color-success);
	}

	.practice-result.wrong {
		background: var(--color-danger-bg);
		color: var(--color-danger-text);
	}

	.result-title {
		margin: 0 0 var(--space-xs);
		font-size: var(--font-lg);
	}

	.practice-result p {
		margin: 0;
	}

	.practice-result .result-takeaway {
		margin-top: var(--space-sm);
		font-weight: 700;
	}

	.practice-next {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-sm);
		margin-top: var(--space-md);
	}

	.practice-more {
		display: block;
		width: 100%;
		max-width: 420px;
		padding: var(--space-md) var(--space-lg);
		background: var(--color-primary);
		color: #fff;
		border-radius: var(--radius-md);
		font-weight: 600;
		text-align: center;
		text-decoration: none;
	}

	.practice-more:hover {
		background: var(--color-primary-deep);
	}

	/* Dark mode: the sky-blue primary fill needs near-black text (white fails at 2.1:1). */
	:global([data-theme='dark']) .practice-more {
		color: #111827;
	}

	:global([data-theme='dark']) .practice-more:hover {
		background: var(--color-primary-light);
	}

	.practice-another {
		min-height: 48px;
		padding: var(--space-xs) var(--space-lg);
		background: none;
		border: none;
		color: var(--color-primary);
		font-size: var(--font-base);
		font-weight: 600;
		text-decoration: underline;
		cursor: pointer;
	}

	@media (max-width: 480px) {
		.practice {
			padding: var(--space-md);
		}

		.practice-heading {
			margin-bottom: var(--space-sm);
		}

		.practice-result {
			padding: var(--space-md);
		}
	}
</style>
