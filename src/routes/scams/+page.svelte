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
	<meta name="description" content="Scams going around right now, summarized from public alerts by the FTC, the FBI, and other consumer protection sources, with what to look for and what to do." />
	<link rel="canonical" href={siteUrl('/scams')} />
	<meta property="og:title" content="Bulletins | PhishFoe" />
	<meta property="og:description" content="Scams going around right now, summarized from public alerts by the FTC, the FBI, and other consumer protection sources, with what to look for and what to do." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={siteUrl('/scams')} />
	<meta property="og:image" content={OG_IMAGE} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Bulletins | PhishFoe" />
	<meta name="twitter:description" content="Scams going around right now, summarized from public alerts by the FTC, the FBI, and other consumer protection sources, with what to look for and what to do." />
	<meta name="twitter:image" content={OG_IMAGE} />
</svelte:head>

<header class="bulletins-header">
	<h1>Bulletins</h1>
	<p class="text-muted">Scams going around right now, summarized from public alerts by the FTC, the FBI, and other consumer protection sources. Each one covers what to look for and what to do.</p>
</header>

{#if allBulletins.length === 0}
	<div class="no-results">
		<p>No bulletins yet.</p>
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
				{showArchive ? 'Hide' : 'Show'} Past Bulletins ({archiveBulletins.length})
			</button>
			{#if showArchive}
				{#each archiveBulletins as entry}
					<BulletinCard {entry} />
				{/each}
			{/if}
		</div>
	{/if}
{/if}

<p class="report-help">Just been scammed? <a href="/help">Here's what to do right now</a>.</p>

<style>
	.bulletins-header {
		margin-bottom: var(--space-lg);
	}

	.bulletins-header h1 {
		font-size: var(--font-2xl);
		font-weight: 800;
		margin: 0 0 var(--space-sm) 0;
	}

	.report-help {
		margin-top: var(--space-xl);
		color: var(--color-text-muted);
	}

	.report-help a {
		color: var(--color-primary);
		text-decoration: underline;
	}
</style>
