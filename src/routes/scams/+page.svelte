<script lang="ts">
	import { getAllBulletins, isCurrent } from '$lib/bulletins/index.js';
	import BulletinCard from '$lib/ui/BulletinCard.svelte';
	import { trackEvent } from '$lib/analytics';
	import { siteUrl, OG_IMAGE, SITE_NAME } from '$lib/site';

	const allBulletins = getAllBulletins();

	// Archive visibility toggle
	let showArchive = $state(false);

	const currentBulletins = $derived(allBulletins.filter(e => isCurrent(e.published)));
	const archiveBulletins = $derived(allBulletins.filter(e => !isCurrent(e.published)));
</script>

<svelte:head>
	<title>Bulletins | PhishFoe</title>
	<meta name="description" content="A curated look at what scammers are doing right now, and what you can do about it." />
	<link rel="canonical" href={siteUrl('/scams')} />
	<meta property="og:title" content="Bulletins | PhishFoe" />
	<meta property="og:description" content="A curated look at what scammers are doing right now, and what you can do about it." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={siteUrl('/scams')} />
	<meta property="og:image" content={OG_IMAGE} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Bulletins | PhishFoe" />
	<meta name="twitter:description" content="A curated look at what scammers are doing right now, and what you can do about it." />
	<meta name="twitter:image" content={OG_IMAGE} />
</svelte:head>

<p class="intro-tagline">Curated scam bulletins: what's happening right now, what to look for, and what to do about it.</p>

{#if allBulletins.length === 0}
	<div class="no-results">
		<div class="no-results-icon">📭</div>
		<p>No bulletins yet. Check back soon!</p>
	</div>
{:else}
	{#if currentBulletins.length > 0}
		<div class="feed-section">
			<h2 class="feed-section-title">Recent</h2>
			{#each currentBulletins as entry}
				<BulletinCard {entry} />
			{/each}
		</div>
	{/if}

	{#if archiveBulletins.length > 0}
		<div class="archive-section">
			<button class="archive-toggle" aria-expanded={showArchive} onclick={() => { showArchive = !showArchive; trackEvent('archive: toggled'); }}>
				{showArchive ? 'Hide' : 'Show'} Past Scams ({archiveBulletins.length})
			</button>
			{#if showArchive}
				{#each archiveBulletins as entry}
					<BulletinCard {entry} />
				{/each}
			{/if}
		</div>
	{/if}
{/if}

<aside class="report-prompt card">
	<h2>Seen a scam I should know about?</h2>
	<p>Tell me about it. It may help someone else spot it. Please leave out account numbers, passwords, and codes.</p>
	<a href="/settings#contact" class="btn-secondary" onclick={() => trackEvent('bulletins: report_prompt')}>Send a message</a>
	<p class="report-help">Just been scammed? <a href="/help">Here's what to do right now</a>.</p>
</aside>

<style>
	.report-prompt {
		margin-top: var(--space-xl);
		padding: var(--space-lg);
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		align-items: flex-start;
	}

	.report-prompt h2 {
		margin: 0;
		font-size: var(--font-lg);
	}

	.report-prompt p {
		margin: 0;
		line-height: 1.6;
	}

	.report-prompt .btn-secondary {
		padding: var(--space-sm) var(--space-lg);
		border-radius: var(--radius-md);
	}

	.report-help {
		font-size: var(--font-sm);
		color: var(--color-text-muted);
	}

	.report-help a {
		color: var(--color-primary);
		text-decoration: underline;
	}
</style>
