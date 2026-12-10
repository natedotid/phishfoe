<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { onMount } from 'svelte';
	import { categories, getEntriesByCategory, type CategoryID } from '$lib/scamopedia/entries';
	import { trackEvent } from '$lib/analytics';
	import { siteUrl, OG_IMAGE, SITE_NAME } from '$lib/site';

	// ?category= param: read from URL after hydration for client-side navigations
	let sel: CategoryID | null = $state(null);

	onMount(() => {
		const params = new URLSearchParams(window.location.search);
		const catParam = params.get('category');
		sel = catParam && categories.find(c => c.id === catParam) ? catParam as CategoryID : null;
	});

	$effect(() => {
		// Guard: only run in browser after $page is populated
		if (!$page.url) return;
		const params = new URLSearchParams($page.url.search);
		const catParam = params.get('category');
		sel = catParam && categories.find(c => c.id === catParam) ? catParam as CategoryID : null;
	});
	let filteredCategories = $derived(sel ? categories.filter(c => c.id === sel) : categories);
	let contextualCategory = $derived(sel ? categories.find(c => c.id === sel) : null);

	// Scroll to category when ?category= is present
	$effect(() => {
		if (sel) {
			setTimeout(() => {
				const el = document.getElementById(`category-${sel}`);
				if (el) {
					const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
					el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
				}
			}, 100);
		}
	});
</script>

<svelte:head>
	<title>Scamopedia | PhishFoe</title>
	<meta name="description" content="Your reference guide to the scams you'll actually encounter, and how to spot them. Browse by category, learn the red flags, and know what to do." />
	<link rel="canonical" href={siteUrl('/scamopedia')} />
	<meta property="og:title" content="Scamopedia | PhishFoe" />
	<meta property="og:description" content="Your reference guide to the scams you'll actually encounter, and how to spot them. Browse by category, learn the red flags, and know what to do." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={siteUrl('/scamopedia')} />
	<meta property="og:image" content={OG_IMAGE} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Scamopedia | PhishFoe" />
	<meta name="twitter:description" content="Your reference guide to the scams you'll actually encounter, and how to spot them. Browse by category, learn the red flags, and know what to do." />
	<meta name="twitter:image" content={OG_IMAGE} />
</svelte:head>

<div>
	<header>
		{#if sel && contextualCategory}
			<button type="button" class="contextual-back contextual-back-top" onclick={() => goto('/scamopedia')}>← Browse all categories</button>
			<h1><span class="h1-icon" aria-hidden="true">{contextualCategory.icon}</span>{contextualCategory.title}</h1>
			<p class="text-muted">{contextualCategory.description}</p>
		{:else}
			<h1>Scamopedia</h1>
			<p class="text-muted">Your reference guide to the scams you'll actually encounter, and how to spot them.</p>
		{/if}
	</header>

	<div class="mt-lg">
		{#each filteredCategories as category}
			<section class="category-section" id={`category-${category.id}`}>
				{#if !sel}
					<h2 class="category-heading">
						<span class="category-icon">{category.icon}</span>
						{category.title}
					</h2>
					<p class="category-description">{category.description}</p>
				{/if}

				<div class="entry-list">
					{#each getEntriesByCategory(category.id) as entry}
						<a href="/scamopedia/{entry.id}" class="entry-link-card" onclick={(e) => { e.preventDefault(); trackEvent(`scamopedia_entry: ${entry.id}`); goto(`/scamopedia/${entry.id}`); }}>
							<div class="entry-title">{entry.title}</div>
							<div class="entry-subtitle">{entry.subtitle}</div>
						</a>
					{/each}
				</div>
			</section>
		{/each}
	</div>
</div>

<style>
	.text-muted { color: var(--color-text-muted); }

	header {
		margin-bottom: var(--space-md);
	}

	header h1 {
		font-size: var(--font-2xl);
		font-weight: 800;
		margin: 0 0 var(--space-sm) 0;
	}

	.h1-icon {
		margin-right: var(--space-xs);
	}

	/* ── Back link (filtered view) ── */

	.contextual-back {
		background: none;
		border: none;
		color: var(--color-primary);
		font-size: var(--font-sm);
		font-weight: 600;
		cursor: pointer;
		padding: var(--space-xs) var(--space-sm);
		border-radius: var(--radius-sm);
		transition: background-color 0.2s;
	}

	.contextual-back:hover {
		background: var(--color-info-bg);
	}

	.contextual-back-top {
		display: block;
		margin: 0 0 var(--space-md) 0;
	}

	/* ── Category Sections ── */

	.category-section {
		margin-bottom: var(--space-xl);
	}

	.category-heading {
		font-size: var(--font-lg);
		font-weight: 700;
		margin: 0 0 var(--space-xs) 0;
		display: flex;
		align-items: center;
		gap: var(--space-sm);
	}

	.category-icon {
		font-size: 24px;
	}

	.category-description {
		font-size: var(--font-sm);
		color: var(--color-text-muted);
		margin: 0 0 var(--space-md) 0;
		line-height: 1.4;
	}

	/* ── Entry Link Cards ── */

	.entry-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.entry-link-card {
		background: var(--color-surface);
		padding: var(--space-md);
		border-radius: var(--radius-md);
		border: 1px solid var(--color-border);
		text-decoration: none;
		transition: transform 0.2s ease, border-color 0.2s ease;
		display: block;
	}

	.entry-link-card:hover {
		transform: translateX(4px);
		border-color: var(--color-primary);
	}

	.entry-title {
		font-weight: 700;
		font-size: var(--font-base);
		color: var(--color-text);
		margin-bottom: 2px;
	}

	.entry-subtitle {
		font-size: var(--font-sm);
		color: var(--color-text-muted);
		font-style: italic;
	}

	/* ── Mobile-Specific Overrides ── */

	@media (max-width: 480px) {
		.entry-link-card {
			padding: var(--space-sm) var(--space-md);
		}

		.mt-lg {
			margin-top: var(--space-md);
		}

		.category-section {
			margin-bottom: var(--space-lg);
		}
	}

	/* ── Desktop (≥1024px) ── */

	@media (min-width: 1024px) {
		.entry-list {
			display: grid;
			grid-template-columns: repeat(2, 1fr);
		}
	}
</style>
