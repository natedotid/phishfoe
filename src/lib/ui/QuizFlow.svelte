<script lang="ts">
	import TriangleAlert from '@lucide/svelte/icons/triangle-exclamation-point';
	import { tick } from 'svelte';
	import type { Scenario } from '$lib/scenarios';
	import { recordAnswerSafely } from '$lib/db/store';
	import ScenarioCard from './ScenarioCard.svelte';
	import ScamopediaModal from './ScamopediaModal.svelte';
	import { trackEvent } from '$lib/analytics';
	import { resultHeading } from '$lib/result-heading';

	interface Props {
		scenario: Scenario;
		onnext: () => void;
		onanswered?: (correct: boolean) => void;
		onfinish?: () => void;
	}

	let { scenario, onnext, onanswered, onfinish }: Props = $props();

	// Quiz state machine
	type Phase = 'answer' | 'feedback';
	let phase = $state<Phase>('answer');
	let userAnswer: 'real' | 'scam' | null = $state(null);
	let isCorrect: boolean | null = $state(null);
	let showModal = $state(false);
	let saveFailed = $state(false);
	let feedbackHeading = $state<HTMLElement | null>(null);

	async function handleAnswer(choice: 'real' | 'scam') {
		if (userAnswer !== null) return; // guard against double taps
		userAnswer = choice;
		const correctChoice = choice === (scenario.isScam ? 'scam' : 'real');
		isCorrect = correctChoice;

		// recordAnswerSafely loads fresh progress each call. This component
		// persists across all 10 questions, so caching a snapshot would make
		// every answer overwrite the previous one instead of building on it.
		// It never throws: a storage failure just leaves `saved` null so we can
		// warn the user instead of freezing the quiz.
		const saved = await recordAnswerSafely(scenario.id, choice, correctChoice);
		saveFailed = saved === null;

		// Notify parent with correctness so session tracking works for all questions
		onanswered?.(correctChoice);

		// Transition to feedback phase
		phase = 'feedback';
		window.scrollTo(0, 0);

		// The answer buttons are gone, so move focus to the result. Keyboard and
		// screen reader users continue from there instead of the top of the page.
		await tick();
		feedbackHeading?.focus({ preventScroll: true });
	}

	function handleNext() {
		phase = 'answer';
		userAnswer = null;
		isCorrect = null;
		onnext();
	}
</script>

<div class="quiz-container">
	{#if phase === 'answer'}
		<ScenarioCard
			{scenario}
			answerRevealed={userAnswer}
		/>
	{/if}

	{#if phase === 'answer'}
		<div class="quiz-buttons">
			<button
				type="button"
				class="quiz-btn quiz-btn-real"
				disabled={userAnswer !== null}
				onclick={() => handleAnswer('real')}
			>
				REAL
			</button>
			<button
				type="button"
				class="quiz-btn quiz-btn-scam"
				disabled={userAnswer !== null}
				onclick={() => handleAnswer('scam')}
			>
				SCAM
			</button>
		</div>
	{/if}

	{#if phase === 'feedback'}
		<div class={['feedback-container', { correct: isCorrect, wrong: !isCorrect }]}>
			<h2 class="feedback-result" bind:this={feedbackHeading} tabindex="-1">
				{resultHeading(scenario.isScam, isCorrect === true)}
			</h2>

			{#if saveFailed}
				<p class="save-warning">This answer couldn't be saved on your device, so it won't show up in your Stats. You can keep practicing.</p>
			{/if}

			<div class="feedback-content">
				<p class="explanation">{scenario.feedback.explanation}</p>
				{#if scenario.feedback.redFlags.length > 0}
					<ul class="red-flag-list">
						{#each scenario.feedback.redFlags as flag}
							<li class="red-flag-item">
								<span class="red-flag-icon"><TriangleAlert size={20} strokeWidth={2} /></span>
								{flag}
							</li>
						{/each}
					</ul>
				{/if}
				<p class="takeaway">{scenario.feedback.takeaway}</p>
			</div>

			<div class="scamopedia-link">
				<p class="link-text">{scenario.isScam ? 'Want to learn more about this type of scam?' : 'Want to learn about scams that copy messages like this one?'}</p>
				<button class="link-btn" onclick={() => { trackEvent('scamopedia_opened_from_quiz'); showModal = true; }}>
					Read more in the Scamopedia
				</button>
			</div>

			<button class="feedback-cta" onclick={() => onfinish ? onfinish() : handleNext()}>
				{onfinish ? 'Finish Quiz' : 'Next Challenge'}
			</button>
		</div>

		<!-- The message stays on screen so the feedback can be checked against it. -->
		<section class="message-again" aria-labelledby="message-again-heading">
			<h3 id="message-again-heading" class="message-again-heading">The message</h3>
			<ScenarioCard {scenario} answerRevealed={null} />
		</section>
	{/if}

	{#if showModal}
		<ScamopediaModal
			categoryId={scenario.category}
			entryId={scenario.scamopediaEntryId}
			onclose={() => showModal = false}
		/>
	{/if}
</div>

<style>
	.message-again {
		margin-top: var(--space-lg);
	}

	.message-again-heading {
		font-size: var(--font-base);
		font-weight: 700;
		color: var(--color-text-muted);
		margin: 0 0 var(--space-sm);
	}

	.quiz-container {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		width: 100%;
	}

	/* ── Quiz Mode ── */

	.quiz-buttons {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		align-items: center;
		flex-shrink: 0;
	}

	.feedback-container {
		padding: var(--space-lg);
		border-radius: var(--radius-lg);
		text-align: center;
	}

	@media (prefers-reduced-motion: no-preference) {
		.feedback-container {
			animation: slideUp 0.3s ease-out;
		}
	}

	.feedback-container.correct {
		background: var(--color-success-bg);
		color: var(--color-success);
	}

	.feedback-container.wrong {
		background: var(--color-danger-bg);
		color: var(--color-danger-text);
	}

	.feedback-result {
		margin: 0;
		font-size: var(--font-xl);
	}

	/* Focused by script so reading continues here; it isn't a control */
	.feedback-result:focus {
		outline: none;
	}

	.save-warning {
		font-size: var(--font-sm);
		margin: 0 0 var(--space-md);
		line-height: 1.5;
	}

	.feedback-content {
		text-align: left;
		margin-top: var(--space-md);
	}

	.red-flag-list {
		padding: 0;
		list-style: none;
		margin: var(--space-md) 0;
	}

	.red-flag-item {
		display: flex;
		gap: var(--space-sm);
		font-size: var(--font-base);
		align-items: center;
	}

	.takeaway {
		font-weight: 700;
		margin-top: var(--space-md);
	}

	.scamopedia-link {
		margin-top: var(--space-lg);
		padding-top: var(--space-md);
		border-top: 1px solid currentColor;
		text-align: center;
	}

	.link-text {
		margin: 0 0 var(--space-sm) 0;
		font-size: var(--font-sm);
	}

	.link-btn {
		display: inline-block;
		padding: var(--space-sm) var(--space-lg);
		border-radius: var(--radius-full);
		background: rgba(255, 255, 255, 0.8);
		cursor: pointer;
		color: #111827;
		font-weight: 600;
		font-size: var(--font-sm);
		transition: background-color 0.2s, transform 0.15s;
	}

	.link-btn:hover {
		background: rgba(255, 255, 255, 0.8);
		transform: translateY(-1px);
	}

	/* In dark mode the feedback container is dark, so the near-white button
	   background (and its light inherited text) would fail contrast. */
	:global([data-theme='dark']) .link-btn,
	:global([data-theme='dark']) .link-btn:hover {
		background: rgba(0, 0, 0, 0.35);
		color: #e5e7eb;
	}

	@keyframes slideUp {
		from { transform: translateY(20px); opacity: 0; }
		to { transform: translateY(0); opacity: 1; }
	}

	/* ── Feedback CTA Button ── */

	.feedback-cta {
		display: block;
		margin-top: var(--space-md);
		background: var(--color-primary);
		color: #fff;
		font-size: var(--font-lg);
		font-weight: 600;
		padding: var(--space-lg) var(--space-xl);
		width: 100%;
		text-align: center;
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-md);
		cursor: pointer;
		border: none;
		transition: background-color 0.2s, transform 0.15s;
	}

	.feedback-cta:hover {
		background: var(--color-primary-deep);
		transform: translateY(-1px);
	}

	/* Dark mode: the sky-blue primary fill needs near-black text (white fails at 2.1:1). */
	:global([data-theme='dark']) .feedback-cta {
		color: #111827;
	}

	:global([data-theme='dark']) .feedback-cta:hover {
		background: var(--color-primary-light);
	}

	/* ── Desktop (≥1024px) ── */
	/* Side-by-side answer buttons, capped so the pair sits slightly narrower
	   than the scenario card. Lives in scoped styles on purpose: a global
	   .quiz-buttons/.quiz-btn override in globals.css lost the specificity
	   fight against the scoped selectors below, leaving the buttons stacked
	   at full column width. */
	@media (min-width: 1024px) {
		.quiz-buttons {
			flex-direction: row;
			gap: var(--space-md);
			justify-content: center;
		}

		.quiz-btn {
			flex: 0 1 270px;
			max-width: 270px;
		}
	}

	/* ── Mobile-Specific Overrides ── */

	@media (max-width: 480px) {
		.quiz-container {
			display: flex;
			flex-direction: column;
			gap: var(--space-sm);
		}

		.feedback-container {
			padding: var(--space-md);
		}

		.feedback-result {
			font-size: var(--font-lg);
		}

		.scamopedia-link {
			margin-top: var(--space-md);
		}
	}
</style>
