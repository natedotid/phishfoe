<script lang="ts">
	import CategoryIcon from '$lib/ui/CategoryIcon.svelte';
	import { afterNavigate, goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { onMount } from 'svelte';
	import { categories, entries, getEntriesByCategory, searchEntries, type CategoryID } from '$lib/scamopedia/entries';
	import { trackEvent } from '$lib/analytics';
	import { siteUrl, OG_IMAGE, SITE_NAME } from '$lib/site';
	import type { Snapshot } from './$types';

	// ?category= param: read from URL after hydration for client-side navigations
	let sel: CategoryID | null = $state(null);

	// Search: the words typed stay out of the URL, because analytics and server logs
	// can record URLs. The snapshot (kept in this tab's session storage) brings them
	// back on Back and on reload.
	let query = $state('');
	let searchTracked = false;
	let trimmedQuery = $derived(query.trim());
	let results = $derived(searchEntries(query));

	export const snapshot: Snapshot<string> = {
		capture: () => query,
		restore: (value) => (query = value)
	};

	// Following a link here, including the Scamopedia link in the menu, starts a new search.
	afterNavigate(({ type }) => {
		if (type === 'link') query = '';
	});

	const categoryTitle = (id: CategoryID) => categories.find(c => c.id === id)?.title ?? '';

	function onSearchInput() {
		if (!searchTracked && trimmedQuery) {
			// Counts that search was used; the words typed are never sent.
			searchTracked = true;
			trackEvent('scamopedia: search');
		}
	}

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
</script>

<svelte:head>
	<title>Scamopedia | PhishFoe</title>
	<meta name="description" content="How common scams work, the warning signs, and what to do if one reaches you. Browse by category or search." />
	<link rel="canonical" href={siteUrl('/scamopedia')} />
	<meta property="og:title" content="Scamopedia | PhishFoe" />
	<meta property="og:description" content="How common scams work, the warning signs, and what to do if one reaches you. Browse by category or search." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={siteUrl('/scamopedia')} />
	<meta property="og:image" content={OG_IMAGE} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Scamopedia | PhishFoe" />
	<meta name="twitter:description" content="How common scams work, the warning signs, and what to do if one reaches you. Browse by category or search." />
	<meta name="twitter:image" content={OG_IMAGE} />
</svelte:head>

<div>
	<header>
		{#if sel && contextualCategory}
			<button type="button" class="contextual-back contextual-back-top" onclick={() => goto('/scamopedia')}>← Browse all categories</button>
			<h1><span class="h1-icon"><CategoryIcon id={contextualCategory.id} size={32} /></span>{contextualCategory.title}</h1>
			<p class="text-muted">{contextualCategory.description}</p>
		{:else}
			<h1>Scamopedia</h1>
			<p class="text-muted">{entries.length} articles on how common scams work, the warning signs, and what to do if one reaches you.</p>
			<form class="search" role="search" onsubmit={(e) => e.preventDefault()}>
				<label for="scamopedia-search" class="search-label">Search the Scamopedia</label>
				<input
					id="scamopedia-search"
					class="search-input"
					type="search"
					bind:value={query}
					oninput={onSearchInput}
					placeholder="For example: gift card, toll, Medicare"
					autocomplete="off"
					spellcheck="false"
				/>
			</form>
		{/if}
	</header>

	{#if !sel && trimmedQuery}
		<section class="search-results" aria-labelledby="search-results-heading">
			<h2 id="search-results-heading" class="results-heading" role="status">
				{#if results.length > 0}
					{results.length} {results.length === 1 ? 'article matches' : 'articles match'} "{trimmedQuery}"
				{:else}
					Nothing matches "{trimmedQuery}"
				{/if}
			</h2>
			{#if results.length > 0}
				<div class="entry-list">
					{#each results as entry}
						<a href="/scamopedia/{entry.id}" class="entry-link-card" onclick={(e) => { e.preventDefault(); trackEvent(`scamopedia_entry: ${entry.id}`); goto(`/scamopedia/${entry.id}`); }}>
							<div class="entry-title">{entry.title}</div>
							<div class="entry-subtitle">{entry.subtitle}</div>
							<div class="entry-category">{categoryTitle(entry.categoryId)}</div>
						</a>
					{/each}
				</div>
			{:else}
				<p class="no-results">Try a different word, or browse the categories below.</p>
			{/if}
		</section>
	{/if}

	<div class="mt-lg" hidden={!sel && !!trimmedQuery && results.length > 0}>
		{#each filteredCategories as category}
			<section class="category-section" id={`category-${category.id}`}>
				{#if !sel}
					<h2 class="category-heading">
						<span class="category-icon"><CategoryIcon id={category.id} size={26} /></span>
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
				{#if sel}
					<a href="/quiz?topic={category.id}" class="practice-link" onclick={() => trackEvent('nav: quiz from scamopedia')}>Practice 5 Messages on This Topic</a>
				{/if}
			</section>
		{/each}
	</div>
</div>

<style>
	.text-muted { color: var(--color-text-muted); }

	.practice-link {
		display: block;
		margin-top: var(--space-lg);
		padding: var(--space-md) var(--space-lg);
		background: var(--color-primary);
		color: #fff;
		border-radius: var(--radius-md);
		font-weight: 600;
		text-align: center;
		text-decoration: none;
	}

	.practice-link:hover {
		background: var(--color-primary-deep);
	}

	/* Dark mode: the sky-blue primary fill needs near-black text (white fails at 2.1:1). */
	:global([data-theme='dark']) .practice-link {
		color: #111827;
	}

	:global([data-theme='dark']) .practice-link:hover {
		background: var(--color-primary-light);
	}

	header {
		margin-bottom: var(--space-md);
	}

	header h1 {
		font-size: var(--font-2xl);
		font-weight: 800;
		margin: 0 0 var(--space-sm) 0;
	}

	.h1-icon {
		display: inline-flex;
		vertical-align: -2px;
		margin-right: var(--space-sm);
		color: var(--color-primary);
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

	.category-description {
		font-size: var(--font-sm);
		color: var(--color-text-muted);
		margin: 0 0 var(--space-md) 0;
		line-height: 1.4;
	}

	/* ── Search ── */

	.search {
		margin-top: var(--space-md);
	}

	.search-label {
		display: block;
		font-weight: 700;
		margin-bottom: var(--space-xs);
	}

	.search-input {
		width: 100%;
		font-size: var(--font-base);
		padding: var(--space-sm) var(--space-md);
		border: 2px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-surface);
		color: var(--color-text);
	}

	.search-input:focus {
		outline: 3px solid var(--color-primary);
		outline-offset: 2px;
		border-color: var(--color-primary);
	}

	.search-results {
		margin-top: var(--space-lg);
	}

	.results-heading {
		font-size: var(--font-base);
		font-weight: 700;
		margin: 0 0 var(--space-sm) 0;
	}

	.no-results {
		color: var(--color-text-muted);
		margin: 0;
	}

	.entry-category {
		font-size: var(--font-sm);
		color: var(--color-primary);
		margin-top: var(--space-xs);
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
