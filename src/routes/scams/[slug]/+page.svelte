<script lang="ts">
	import { onMount } from 'svelte';
	import type { PageData } from './$types';
	import BulletinDetail from '$lib/ui/BulletinDetail.svelte';
	import { trackEvent } from '$lib/analytics';
	import { siteUrl, SITE_URL, SITE_NAME, OG_IMAGE } from '$lib/site';

	let { data }: { data: PageData } = $props();

	// Track bulletin view
	onMount(() => {
		if (data.entry) {
			trackEvent(`scam_entry_view: ${data.entry.id}`);
		}
	});

	// Built as a string because Svelte doesn't fill in values inside a script tag.
	// The closing tag is split so it doesn't end this script block.
	const closeScriptTag = `</scr` + `ipt>`;
	const structuredData = $derived(data.entry ? {
		"@context": "https://schema.org",
		"@type": "NewsArticle",
		"headline": data.entry.title,
		"description": data.entry.blurb,
		"datePublished": data.entry.published,
		"dateModified": data.entry.published,
		"publisher": {
			"@type": "Organization",
			"name": SITE_NAME,
			"url": SITE_URL
		},
		"mainEntityOfPage": {
			"@type": "WebPage",
			"@id": siteUrl(`/scams/${data.entry.id}`)
		}
	} : null);
	const jsonLdScript = $derived(structuredData ? `<script type="application/ld+json">${JSON.stringify(structuredData)}${closeScriptTag}` : '');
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
		{@html jsonLdScript}
	{:else}
		<title>Bulletin Not Found | PhishFoe</title>
	{/if}
</svelte:head>

{#if data.entry}
	<BulletinDetail entry={data.entry} />
{:else}
	<div class="no-results">
		<h1>Bulletin not found</h1>
		<p>This bulletin doesn't exist or may have been moved. <a href="/scams">Browse all bulletins</a></p>
	</div>
{/if}
