<script lang="ts">
	import { onMount } from 'svelte';
	import { loadProgress } from '$lib/db/store';
	import type { UserProgress } from '$lib/db/store';
	import { trackEvent } from '$lib/analytics';
	import { starters } from '$lib/scenarios/starters';
	import type { Scenario } from '$lib/scenarios';
	import PracticeQuestion from '$lib/ui/PracticeQuestion.svelte';
	import { siteUrl, OG_IMAGE, SITE_NAME } from '$lib/site';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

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
		<p class="intro-body">It's free, and there's nothing to sign up for.</p>
	</section>

	<PracticeQuestion
		place="home"
		heading="You get this text. Real or a scam?"
		first={starters[0]}
		pick={pickText}
		moreHref="/quiz"
		moreLabel="Keep Going in the Quiz"
	/>

	<ul class="help-links">
		<li><a href="/checklist" onclick={() => trackEvent('nav: checklist')}>Check a message you're not sure about</a></li>
		<li><a href="/help" onclick={() => trackEvent('nav: help')}>What to do if you've been scammed</a></li>
	</ul>

	<nav class="sections" aria-label="Sections">
		<a href="/quiz" class="action-quiz" onclick={() => trackEvent('nav: quiz')}>
			<h2>Quiz</h2>
			<p>Ten messages a round: emails, texts, calls, posts, and web pages.</p>
		</a>
		<a href="/scamopedia" class="action-scamopedia" onclick={() => trackEvent('nav: scamopedia')}>
			<h2>Scamopedia</h2>
			<p>Look up a scam to see how it works, the warning signs, and what to do.</p>
		</a>
		<a href="/scams" class="action-scams" onclick={() => trackEvent('nav: current-scams')}>
			<h2>Bulletins</h2>
			{#if data.latestBulletin}
				<p>Latest: {data.latestBulletin}</p>
			{:else}
				<p>Scams going around now, summarized from public alerts.</p>
			{/if}
		</a>
	</nav>

	{#if progress && progress.totalAttempted > 0}
		<p class="progress-line">
			{progress.totalAttempted} {progress.totalAttempted === 1 ? 'question' : 'questions'} answered so far, {accuracy} right.
			<a href="/stats">See your stats</a>
		</p>
	{/if}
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

	/* ── For someone with a message in hand ── */

	.help-links {
		margin: 0;
		padding: 0;
		list-style: none;
		text-align: center;
	}

	.help-links a {
		display: inline-flex;
		align-items: center;
		min-height: 48px;
		color: var(--color-primary);
		font-weight: 600;
	}

	/* ── Sections ── */

	.sections {
		border-top: 1px solid var(--color-border);
	}

	.sections a {
		display: block;
		padding: var(--space-md) 0;
		border-bottom: 1px solid var(--color-border);
		color: var(--color-text);
		text-decoration: none;
	}

	.sections h2 {
		margin: 0;
		font-size: var(--font-lg);
		color: var(--color-primary);
	}

	.sections a:hover h2 {
		text-decoration: underline;
	}

	.sections p {
		margin: 4px 0 0;
		line-height: 1.5;
	}

	.progress-line {
		margin: 0;
		line-height: 1.5;
	}

	.progress-line a {
		color: var(--color-primary);
	}

	@media (max-width: 480px) {
		.landing {
			gap: var(--space-sm);
		}
	}

	/* ── Desktop (≥1024px) ── */

	@media (min-width: 1024px) {
		.landing {
			width: 100%;
			max-width: 640px;
			margin: 0 auto;
		}
	}
</style>
