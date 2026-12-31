<script lang="ts">
	import BookOpen from '@lucide/svelte/icons/book-open';
	import ListChecks from '@lucide/svelte/icons/list-checks';
	import Newspaper from '@lucide/svelte/icons/newspaper';
	import { onMount } from 'svelte';
	import { loadProgress } from '$lib/db/store';
	import type { UserProgress } from '$lib/db/store';
	import { trackEvent } from '$lib/analytics';
	import { starters } from '$lib/scenarios/starters';
	import type { Scenario } from '$lib/scenarios';
	import PracticeQuestion from '$lib/ui/PracticeQuestion.svelte';
	import { siteUrl, OG_IMAGE, SITE_NAME } from '$lib/site';

	let progress = $state<UserProgress | null>(null);
	let accuracy = $derived('—');

	// Text messages only, so the buttons stay on the first screen of a phone
	async function pickText(shown: string[], seen: string[]): Promise<Scenario | null> {
		const starter = starters.find((s) => !shown.includes(s.id) && !seen.includes(s.id));
		if (starter) return starter;
		const { scenarios } = await import('$lib/scenarios');
		const texts = scenarios.filter((s) => s.type === 'sms' && !shown.includes(s.id));
		const unseen = texts.filter((s) => !seen.includes(s.id));
		const pool = unseen.length > 0 ? unseen : texts;
		return pool[Math.floor(Math.random() * pool.length)] ?? null;
	}

	onMount(async () => {
		try {
			progress = await loadProgress();
		} catch {
			return; // storage unavailable: leave the progress preview out
		}
		if (progress && progress.totalAttempted > 0) {
			accuracy = Math.round((progress.totalCompleted / progress.totalAttempted) * 100) + '%';
		}
	});
</script>

<svelte:head>
	<title>PhishFoe | Practice Spotting Phishing Scams</title>
	<meta name="description" content="Free, private practice spotting scam emails, texts, calls, and more, with a plain-English explanation of every red flag. No account needed." />
	<link rel="canonical" href={siteUrl('/')} />
	<meta property="og:title" content="PhishFoe | Practice Spotting Phishing Scams" />
	<meta property="og:description" content="Free, private practice spotting scam emails, texts, calls, and more, with a plain-English explanation of every red flag. No account needed." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={siteUrl('/')} />
	<meta property="og:image" content={OG_IMAGE} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="PhishFoe | Practice Spotting Phishing Scams" />
	<meta name="twitter:description" content="Free, private practice spotting scam emails, texts, calls, and more, with a plain-English explanation of every red flag. No account needed." />
	<meta name="twitter:image" content={OG_IMAGE} />
</svelte:head>

<div class="landing">
	<section class="intro">
		<h1 class="intro-tagline">Practice spotting scams before a real one reaches you.</h1>
		<p class="intro-body">Free, with no sign-up. Try one now.</p>
	</section>

	<PracticeQuestion
		place="home"
		heading="You get this text. Real or a scam?"
		first={starters[0]}
		pick={pickText}
		moreHref="/quiz"
		moreLabel="Keep Going in the Quiz"
	/>

	<nav class="actions">
		<a href="/quiz" class="action-card action-quiz" onclick={() => trackEvent('nav: quiz')}>
			<span class="action-icon"><ListChecks size={36} strokeWidth={1.75} /></span>
			<div class="action-content">
				<h2>Quiz</h2>
				<p>Ten emails, texts, calls, and web pages. Some are real, some are scams.</p>
			</div>
		</a>

		{#if progress && progress.totalAttempted > 0}
			<section class="stats-preview text-center">
				<p class="stats-label">Your Progress</p>
				<div class="stats-row">
					<span>{progress.totalAttempted} questions answered</span>
					<span>·</span>
					<span>{accuracy} accuracy</span>
				</div>
				<a href="/stats" class="view-stats">View full stats →</a>
			</section>
		{/if}

		<a href="/scamopedia" class="action-card action-scamopedia" onclick={() => trackEvent('nav: scamopedia')}>
			<span class="action-icon"><BookOpen size={36} strokeWidth={1.75} /></span>
			<div class="action-content">
				<h2>Scamopedia</h2>
				<p>How common scams work, the warning signs, and what to do if one reaches you.</p>
			</div>
		</a>

		<a href="/scams" class="action-card action-scams" onclick={() => trackEvent('nav: current-scams')}>
			<span class="action-icon"><Newspaper size={36} strokeWidth={1.75} /></span>
			<div class="action-content">
				<h2>Bulletins</h2>
				<p>Scams going around right now, summarized from public alerts.</p>
			</div>
		</a>

		<a href="/help" class="help-link" onclick={() => trackEvent('nav: help')}>
			Think you've been scammed? <strong>Here's what to do right now →</strong>
		</a>

		<a href="/checklist" class="help-link" onclick={() => trackEvent('nav: checklist')}>
			For the fridge or a friend: <strong>a one-page scam checklist to print →</strong>
		</a>
	</nav>
</div>

<style>
.landing {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	/* ── Intro Section ── */

	.intro {
		padding: 0;
	}

	.intro-tagline {
		font-size: var(--font-xl);
		font-weight: 400;
		line-height: 1.3;
		color: var(--color-text-muted);
		margin: 0 0 var(--space-sm) 0;
		text-align: center;
		text-wrap: balance;
	}

	.intro-body {
		font-size: var(--font-base);
		color: var(--color-text);
		text-align: center;
		max-width: 34em;
		line-height: 1.6;
		margin: 0 auto var(--space-sm);
	}

	/* ── Feature Cards ── */

	.actions {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	.action-card {
		display: flex;
		align-items: center;
		gap: var(--space-lg);
		padding: var(--space-lg);
		background: var(--color-surface);
		border: 2px solid var(--color-border);
		border-radius: var(--radius-xl);
		text-decoration: none;
		color: var(--color-text);
		transition: border-color 0.2s, transform 0.15s, box-shadow 0.2s;
		box-shadow: var(--shadow-sm);
	}

	.action-card:hover {
		transform: translateY(-2px);
		box-shadow: var(--shadow-md);
	}

	.action-quiz:hover {
		border-color: var(--color-primary);
	}

	.action-scamopedia:hover {
		border-color: var(--color-primary);
	}

	.action-scams:hover {
		border-color: var(--color-primary);
	}

	.action-icon {
		display: flex;
		justify-content: center;
		color: var(--color-primary);
		min-width: 56px;
		text-align: center;
	}

	.action-content h2 {
		margin: 0;
		font-size: var(--font-lg);
	}

	.action-content p {
		margin: var(--space-xs) 0 0 0;
		font-size: var(--font-sm);
		color: var(--color-text-muted);
		line-height: 1.4;
	}

	/* ── Help Link (quieter than the feature cards) ── */

	.help-link {
		display: block;
		text-align: center;
		padding: var(--space-md);
		min-height: 48px;
		color: var(--color-primary);
		font-size: var(--font-base);
		line-height: 1.4;
		text-decoration: none;
	}

	.help-link:hover {
		text-decoration: underline;
	}

	/* ── Stats Preview ── */

	.stats-preview {
		padding: var(--space-md);
		background: var(--color-surface);
		border-radius: var(--radius-lg);
		border: 1px solid var(--color-border);
	}

	.stats-label {
		font-size: var(--font-sm);
		color: var(--color-text-muted);
		margin: 0 0 var(--space-xs) 0;
	}

	.stats-row {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		font-size: var(--font-base);
		font-weight: 600;
	}

	.view-stats {
		display: inline-block;
		margin-top: var(--space-sm);
		color: var(--color-primary);
		font-size: var(--font-sm);
		font-weight: 600;
	}

	.text-center { text-align: center; }

	/* ── Mobile-Specific Overrides ── */

	@media (max-width: 480px) {
		.landing {
			gap: var(--space-sm);
		}

		.action-icon {
			min-width: 44px;
		}

		.action-icon :global(svg) {
			width: 30px;
			height: 30px;
		}

		.action-card {
			padding: var(--space-md);
			gap: var(--space-md);
		}

		.stats-preview {
			padding: var(--space-sm) var(--space-md);
		}
	}

	/* ── Desktop (≥1024px) ── */

	@media (min-width: 1024px) {
		.actions {
			display: grid;
			grid-template-columns: repeat(3, 1fr);
		}

		.action-card {
			flex-direction: column;
			text-align: center;
		}

		/* Progress preview spans the full row below all three cards */
		.stats-preview {
			grid-column: 1 / -1;
			order: 1;
		}

		/* Help link spans the full row below the three cards */
		.help-link {
			grid-column: 1 / -1;
			order: 2;
		}
	}
</style>
