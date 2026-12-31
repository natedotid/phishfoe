<script lang="ts">
	import { trackEvent } from '$lib/analytics';
	import { onMount } from 'svelte';
	import type { CategoryID } from '$lib/scamopedia/categories';
	import ShareButton from './ShareButton.svelte';

	interface Props {
		correctInSession: number;
		totalInSession: number;
		/** The one topic practiced, or null for the full quiz */
		topic?: CategoryID | null;
		onContinue: () => void;
	}

	let { correctInSession, totalInSession, topic = null, onContinue }: Props = $props();

	let heading = $state<HTMLElement | null>(null);

	// Track session completion when this component mounts
	onMount(() => {
		// The Finish Quiz button is gone, so continue from the result
		heading?.focus({ preventScroll: true });
		const acc = Math.round((correctInSession / totalInSession) * 100);
		const bucket = acc === 100 ? 'perfect' : acc >= 80 ? 'great' : acc >= 60 ? 'good' : 'practice';
		trackEvent(topic ? `topic_complete: ${topic}` : `quiz_session_complete: ${bucket}`);
	});

	let accuracy = $derived(Math.round((correctInSession / totalInSession) * 100));
	let motivation = $derived(
		accuracy === 100
			? 'A perfect round.'
			: accuracy >= 80
				? 'You caught almost everything.'
				: accuracy >= 60
					? 'Getting better every round.'
					: 'Keep practicing. You\'re learning the patterns.'
	);
</script>

<div class="session-summary">
	<h1 class="summary-title" bind:this={heading} tabindex="-1">Round complete</h1>
	<p class="summary-motivation">{motivation}</p>

	<div class="summary-stats">
		<div class="summary-stat">
			<span class="summary-stat-value">{correctInSession}/{totalInSession}</span>
			<span class="summary-stat-label">Correct</span>
		</div>
		<div class="summary-stat">
			<span class="summary-stat-value">{accuracy}%</span>
			<span class="summary-stat-label">Accuracy</span>
		</div>
	</div>

	<div class="summary-actions">
		<button class="btn-continue" onclick={onContinue}>
			Keep Going: {totalInSession} More
		</button>
		{#if topic}
			<a href="/quiz" class="btn-stats">Take the Full Quiz</a>
		{/if}
		<ShareButton
			place="round"
			label="Send the Quiz"
			title="Real or a scam?"
			text="Can you tell a real message from a scam? This quiz is free, with no sign-up."
			path="/quiz"
		/>
		<a href="/stats" class="btn-stats" onclick={() => trackEvent('nav: stats from summary')}>View Stats</a>
		<a href="/" class="btn-home" onclick={() => trackEvent('nav: home from summary')}>Back Home</a>
	</div>
</div>

<style>
	.session-summary {
		text-align: center;
		padding: var(--space-xl);
		background: var(--color-surface);
		border-radius: var(--radius-xl);
		box-shadow: var(--shadow-md);
	}

	@media (prefers-reduced-motion: no-preference) {
		.session-summary {
			animation: fadeIn 0.4s ease-out;
		}
	}

	@keyframes fadeIn {
		from { opacity: 0; transform: translateY(12px); }
		to { opacity: 1; transform: translateY(0); }
	}


	.summary-title {
		font-size: var(--font-xl);
		margin: 0 0 var(--space-xs) 0;
		color: var(--color-primary);
	}

	.summary-title:focus {
		outline: none;
	}

	.summary-motivation {
		font-size: var(--font-base);
		color: var(--color-text-muted);
		margin: 0 0 var(--space-lg) 0;
	}

	.summary-stats {
		display: flex;
		justify-content: center;
		gap: var(--space-xl);
		margin-bottom: var(--space-xl);
	}

	.summary-stat {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-xs);
	}

	.summary-stat-value {
		font-size: var(--font-2xl);
		font-weight: 700;
		color: var(--color-primary);
	}

	.summary-stat-label {
		font-size: var(--font-sm);
		color: var(--color-text-muted);
	}

	.summary-actions {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.btn-continue {
		display: block;
		background: var(--color-primary);
		color: #fff;
		font-size: var(--font-lg);
		font-weight: 600;
		padding: var(--space-lg) var(--space-xl);
		border-radius: var(--radius-md);
		text-align: center;
		box-shadow: var(--shadow-md);
		transition: background-color 0.2s, transform 0.15s;
		width: 100%;
	}

	.btn-continue:hover {
		background: var(--color-primary-deep);
		transform: translateY(-1px);
	}

	/* Dark mode: the sky-blue primary fill needs near-black text (white fails at 2.1:1). */
	:global([data-theme='dark']) .btn-continue {
		color: #111827;
	}

	:global([data-theme='dark']) .btn-continue:hover {
		background: var(--color-primary-light);
	}

	.btn-stats {
		display: block;
		background: none;
		color: var(--color-primary);
		font-size: var(--font-base);
		font-weight: 600;
		padding: var(--space-sm);
		text-decoration: none;
		text-align: center;
		transition: color 0.2s;
	}

	.btn-stats:hover {
		color: var(--color-primary-deep);
	}

	/* Dark mode: the deep navy is too dim on dark surfaces, so keep the bright cyan. */
	:global([data-theme='dark']) .btn-stats:hover {
		color: var(--color-primary-light);
	}

	.btn-home {
		display: block;
		background: none;
		color: var(--color-text-muted);
		font-size: var(--font-sm);
		padding: var(--space-sm);
		text-decoration: none;
		text-align: center;
		transition: color 0.2s;
	}

	.btn-home:hover {
		color: var(--color-text);
	}

	/* ── Mobile-Specific Overrides ── */

	@media (max-width: 480px) {
		.session-summary {
			padding: var(--space-lg);
		}


		.summary-stats {
			gap: var(--space-lg);
			margin-bottom: var(--space-lg);
		}

		.summary-stat-value {
			font-size: 32px;
		}
	}
</style>
