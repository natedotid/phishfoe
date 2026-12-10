<script lang="ts">
	import { onMount } from 'svelte';
	import type { PageData } from './$types';
	import BulletinDetail from '$lib/ui/BulletinDetail.svelte';
	import { trackEvent } from '$lib/analytics';
	import { siteUrl, SITE_NAME, OG_IMAGE } from '$lib/site';

	let { data }: { data: PageData } = $props();

	// Track bulletin view
	onMount(() => {
		if (data.entry) {
			trackEvent(`scam_entry_view: ${data.entry.id}`);
		}
	});
</script>

<svelte:head>
	{#if data.entry}
		<title>{data.entry.title} | PhishFoe</title>
		<meta name="description" content={data.entry.blurb} />

		<!-- Open Graph -->
		<meta property="og:title" content={data.entry.title + ' | PhishFoe'} />
		<meta property="og:description" content={data.entry.blurb} />
		<meta property="og:type" content="article" />
		<meta property="og:url" content={siteUrl(`/scams/${data.entry.id}`)} />
		<meta property="og:image" content={OG_IMAGE} />
		<meta property="og:site_name" content={SITE_NAME} />
		<meta property="article:published_time" content={data.entry.published} />

		<!-- Twitter Card -->
		<meta name="twitter:card" content="summary_large_image" />
		<meta name="twitter:title" content={data.entry.title + ' | PhishFoe'} />
		<meta name="twitter:description" content={data.entry.blurb} />
		<meta name="twitter:image" content={OG_IMAGE} />

		<!-- Canonical -->
		<link rel="canonical" href={siteUrl(`/scams/${data.entry.id}`)} />

		<!-- Structured Data: NewsArticle -->
		<script type="application/ld+json">{JSON.stringify({
			"@context": "https://schema.org",
			"@type": "NewsArticle",
			"headline": data.entry.title,
			"description": data.entry.blurb,
			"datePublished": data.entry.published,
			"dateModified": data.entry.published,
			"publisher": {
				"@type": "Organization",
				"name": "PhishFoe",
				"url": "https://phishfoe.com"
			},
			"mainEntityOfPage": {
				"@type": "WebPage",
				"@id": siteUrl(`/scams/${data.entry.id}`)
			}
		})}</script>
	{/if}
</svelte:head>

{#if data.entry}
	<BulletinDetail entry={data.entry} />
{:else}
	<div class="no-results">
		<div class="no-results-icon">🔍</div>
		<p>Bulletin not found. <a href="/scams">Back to feed</a></p>
	</div>
{/if}
