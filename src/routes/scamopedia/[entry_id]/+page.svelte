<script lang="ts">
	import Link from '@lucide/svelte/icons/link';
	import CategoryIcon from '$lib/ui/CategoryIcon.svelte';
	import { goto } from '$app/navigation';
	import { trackEvent } from '$lib/analytics';
	import { siteUrl, SITE_URL, SITE_NAME, OG_IMAGE } from '$lib/site';
	import Toast from '$lib/ui/Toast.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const entry = $derived(data.entry ?? null);
	const category = $derived(data.category ?? null);
	const related = $derived(data.related ?? []);
	let toast = $state<{ message: string; type: 'success' | 'error' } | null>(null);

	// Fires on initial load and again on client-side navigation between entries.
	$effect(() => {
		if (entry) trackEvent(`scamopedia_entry_view: ${entry.id}`);
	});

	function navigateToEntry(id: string) {
		trackEvent(`scamopedia_entry: ${id}`);
		goto(`/scamopedia/${id}`);
	}

	function navigateToCategory(id: string) {
		goto(`/scamopedia?category=${id}`);
	}

	async function copyLink() {
		try {
			await navigator.clipboard.writeText(canonicalUrl);
			toast = { message: 'Link copied to clipboard', type: 'success' };
			trackEvent('scamopedia_share: copy_link');
		} catch {
			// Clipboard API can fail (permission denied, insecure context,
			// mobile browsers). Tell the user instead of failing silently.
			toast = { message: "Couldn't copy the link. Please copy it from the address bar.", type: 'error' };
		}
	}

	function dismissToast() {
		toast = null;
	}

	// Build canonical URL
	const canonicalUrl = $derived(entry ? siteUrl(`/scamopedia/${entry.id}`) : '');

	// Meta description: use full entry description
	const metaDescription = $derived(entry?.description || '');

	// JSON-LD structured data
	const structuredData = $derived(entry ? ({
		"@context": "https://schema.org",
		"@type": "Article",
		"headline": entry.title,
		"description": entry.description,
		"articleSection": category?.title || 'Scam Education',
		"publisher": {
			"@type": "Organization",
			"name": SITE_NAME,
			"url": SITE_URL
		},
		"url": canonicalUrl
	}) : null);

	// BreadcrumbList structured data
	const breadcrumbData = $derived(entry ? ({
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		"itemListElement": [
			{
				"@type": "ListItem",
				"position": 1,
				"name": SITE_NAME,
				"item": siteUrl('/')
			},
			{
				"@type": "ListItem",
				"position": 2,
				"name": "Scamopedia",
				"item": siteUrl('/scamopedia')
			},
			{
				"@type": "ListItem",
				"position": 3,
				"name": entry.title
			}
		]
	}) : null);

	// JSON-LD script tags as strings. Built here (not inline in the template)
	// because a literal closing-script-tag sequence in a template literal
	// breaks svelte-eslint-parser, and the split below also keeps Svelte's
	// parser from treating it as the end of this script block.
	const closeScriptTag = `</scr` + `ipt>`;
	const jsonLdScript = $derived(structuredData ? `<script type="application/ld+json">${JSON.stringify(structuredData)}${closeScriptTag}` : '');
	const breadcrumbScript = $derived(breadcrumbData ? `<script type="application/ld+json">${JSON.stringify(breadcrumbData)}${closeScriptTag}` : '');
</script>

<svelte:head>
	<title>{entry ? entry.title + ' | PhishFoe' : 'Scamopedia Entry | PhishFoe'}</title>
	<meta name="description" content="{metaDescription}" />
	{#if canonicalUrl}<link rel="canonical" href="{canonicalUrl}" />{/if}
	{#if entry}
		<meta property="og:title" content={entry.title + ' | ' + SITE_NAME} />
		<meta property="og:description" content={metaDescription} />
		<meta property="og:type" content="article" />
		<meta property="og:url" content={canonicalUrl} />
		<meta property="og:image" content={OG_IMAGE} />
		<meta property="og:site_name" content={SITE_NAME} />
		<meta name="twitter:card" content="summary_large_image" />
		<meta name="twitter:title" content={entry.title + ' | ' + SITE_NAME} />
		<meta name="twitter:description" content={metaDescription} />
		<meta name="twitter:image" content={OG_IMAGE} />
	{/if}
	{#if jsonLdScript}{@html jsonLdScript}{/if}
	{#if breadcrumbScript}{@html breadcrumbScript}{/if}
</svelte:head>

{#if entry}
	<nav aria-label="Breadcrumb" class="breadcrumbs">
		<a href="/">Home</a>
		<span class="breadcrumb-sep" aria-hidden="true">›</span>
		<a href="/scamopedia">Scamopedia</a>
		<span class="breadcrumb-sep" aria-hidden="true">›</span>
		{#if category}
			<a href="/scamopedia?category={category.id}" onclick={(e) => { e.preventDefault(); navigateToCategory(category.id); }}>{category.title}</a>
			<span class="breadcrumb-sep" aria-hidden="true">›</span>
		{/if}
		<span class="breadcrumb-current" aria-current="page">{entry.title}</span>
	</nav>

	<article class="entry-article">
		<header class="entry-header">
			{#if category}
				<span class="entry-category-badge">
					<span class="category-icon"><CategoryIcon id={category.id} size={20} /></span>
					<a href="/scamopedia?category={category.id}" class="category-link" onclick={(e) => { e.preventDefault(); navigateToCategory(category.id); }}>{category.title}</a>
				</span>
			{/if}
			<h1>{entry.title}</h1>
			<p class="entry-subtitle">{entry.subtitle}</p>
		</header>

		<section class="entry-section">
			<p class="entry-description">{entry.description}</p>
		</section>

		<section class="entry-section entry-red-flags">
			<h2>What to Watch For</h2>
			<ul>
				{#each entry.redFlags as flag}
					<li>{flag}</li>
				{/each}
			</ul>
		</section>

		{#if entry.examples.length > 0}
			<section class="entry-section entry-examples">
				<h2>Examples</h2>
				{#each entry.examples as example}
					<div class="example-block">
						<blockquote>{example.text}</blockquote>
						<p class="why-it-works"><strong>Why it works:</strong> {example.whyItWorks}</p>
					</div>
				{/each}
			</section>
		{/if}

		<section class="entry-section entry-action">
			<h2>What to Do</h2>
			<p>{entry.whatToDo}</p>
		</section>
	</article>

	{#if related.length > 0}
		<aside class="related-entries">
			<h2>More in {category?.title || 'this category'}</h2>
			<ul>
				{#each related as relatedEntry}
					<li>
						<a href="/scamopedia/{relatedEntry.id}" onclick={(e) => { e.preventDefault(); navigateToEntry(relatedEntry.id); }}>
							<strong>{relatedEntry.title}</strong>
							<span class="related-subtitle">{relatedEntry.subtitle}</span>
						</a>
					</li>
				{/each}
			</ul>
		</aside>
	{/if}

	<div class="entry-footer">
		<button type="button" class="btn-share" onclick={copyLink} aria-label="Copy link to this entry">
			<span class="share-icon"><Link size={18} /></span>
			Copy Link
		</button>
		<a href="/scamopedia" class="btn-secondary">← Browse all Scamopedia</a>
		<a href="/quiz" class="btn-primary" onclick={() => trackEvent('nav: quiz from scamopedia')}>Practice in the Quiz</a>
	</div>

	{#if toast}
		<Toast message={toast.message} type={toast.type} duration={2500} onclose={dismissToast} />
	{/if}
{:else}
	<div class="entry-missing">
		<h1>Entry not found</h1>
		<p>This Scamopedia entry doesn't exist or may have been moved.</p>
		<a href="/scamopedia" class="btn-secondary" onclick={(e) => { e.preventDefault(); goto('/scamopedia'); }}>← Browse all Scamopedia</a>
	</div>
{/if}

<style>
	/* ── Breadcrumbs ── */

	.breadcrumbs {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-xs);
		font-size: var(--font-sm);
		margin-bottom: var(--space-lg);
	}

	.breadcrumbs a {
		color: var(--color-text-muted);
		text-decoration: none;
		transition: color 0.2s;
	}

	.breadcrumbs a:hover {
		color: var(--color-primary);
	}

	.breadcrumb-sep {
		color: var(--color-text-muted);
		user-select: none;
	}

	.breadcrumb-current {
		color: var(--color-text);
		font-weight: 600;
	}

	/* ── Article Header ── */

	.entry-header {
		margin-bottom: var(--space-xl);
	}

	.entry-category-badge {
		display: inline-flex;
		align-items: center;
		gap: var(--space-xs);
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-full);
		padding: var(--space-xs) var(--space-md);
		font-size: var(--font-sm);
		margin-bottom: var(--space-md);
	}

	.category-link {
		color: var(--color-primary);
		text-decoration: none;
		font-weight: 600;
	}

	.category-link:hover {
		text-decoration: underline;
	}

	.entry-article h1 {
		font-size: var(--font-2xl);
		font-weight: 800;
		margin: 0 0 var(--space-sm) 0;
		line-height: 1.2;
		color: var(--color-text);
	}

	.entry-subtitle {
		font-size: var(--font-lg);
		color: var(--color-text-muted);
		font-style: italic;
		margin: 0;
		line-height: 1.4;
	}

	/* ── Sections ── */

	.entry-section {
		margin-bottom: var(--space-xl);
		line-height: 1.7;
	}

	.entry-description {
		font-size: var(--font-base);
		color: var(--color-text);
		margin: 0;
	}

	.entry-section h2 {
		font-size: var(--font-lg);
		font-weight: 700;
		margin: 0 0 var(--space-md) 0;
		color: var(--color-text);
	}

	/* ── Red Flags ── */

	.entry-red-flags {
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-left: 4px solid var(--color-danger);
		border-radius: var(--radius-md);
		padding: var(--space-lg);
	}

	.entry-red-flags ul {
		padding-left: var(--space-xl);
		margin: 0;
	}

	.entry-red-flags li {
		font-size: var(--font-base);
		line-height: 1.6;
		margin-bottom: var(--space-sm);
		color: var(--color-text);
	}

	/* ── Examples ── */

	.entry-examples {
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-left: 4px solid var(--color-primary);
		border-radius: var(--radius-md);
		padding: var(--space-lg);
	}

	.entry-examples .example-block + .example-block {
		margin-top: var(--space-lg);
		padding-top: var(--space-lg);
		border-top: 1px solid var(--color-border);
	}

	.entry-examples blockquote {
		margin: 0 0 var(--space-sm) 0;
		padding: var(--space-md) var(--space-lg);
		background: var(--color-bg);
		border-radius: var(--radius-sm);
		font-style: italic;
		line-height: 1.6;
		font-size: var(--font-sm);
	}

	.why-it-works {
		font-size: var(--font-sm);
		margin: 0;
		line-height: 1.5;
	}

	/* ── Action (What to Do) ── */

	.entry-action {
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-left: 4px solid var(--color-success);
		border-radius: var(--radius-md);
		padding: var(--space-lg);
	}

	.entry-action p {
		margin: 0;
		font-size: var(--font-base);
		line-height: 1.7;
		color: var(--color-text);
	}

	/* ── Related Entries ── */

	.related-entries {
		margin-bottom: var(--space-xl);
		padding: var(--space-lg);
		background: var(--color-bg);
		border-radius: var(--radius-lg);
		border: 1px solid var(--color-border);
	}

	.related-entries h2 {
		font-size: var(--font-lg);
		font-weight: 700;
		margin: 0 0 var(--space-md) 0;
		color: var(--color-text);
	}

	.related-entries ul {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.related-entries li {
		margin: 0;
	}

	.related-entries a {
		display: flex;
		flex-direction: column;
		gap: 2px;
		padding: var(--space-md);
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		text-decoration: none;
		transition: transform 0.2s ease, border-color 0.2s ease;
	}

	.related-entries a:hover {
		transform: translateX(4px);
		border-color: var(--color-primary);
	}

	.related-entries a strong {
		font-size: var(--font-base);
		color: var(--color-text);
		font-weight: 700;
	}

	.related-subtitle {
		font-size: var(--font-sm);
		color: var(--color-text-muted);
		font-style: italic;
	}

	/* ── Footer CTAs ── */

	.entry-footer {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-md);
		padding-top: var(--space-lg);
		border-top: 1px solid var(--color-border);
	}

	.btn-primary,
	.btn-secondary,
	.btn-share {
		padding: var(--space-md) var(--space-xl);
		border-radius: var(--radius-md);
		font-size: var(--font-lg);
		font-weight: 600;
		text-decoration: none;
		transition: background-color 0.2s, transform 0.1s;
		cursor: pointer;
	}

	.btn-primary {
		background: var(--color-primary);
		color: white;
	}

	.btn-primary:hover {
		background: var(--color-primary-deep);
	}

	/* Dark mode: --color-primary is a light blue (#38bdf8). White text on it
	   fails contrast (~2.2:1), so use near-black instead. */
	:global([data-theme='dark']) .btn-primary {
		color: #111827;
	}

	:global([data-theme='dark']) .btn-primary:hover {
		background: var(--color-primary-light);
	}

	/* ── Missing entry ── */

	.entry-missing {
		text-align: center;
		padding: var(--space-2xl) 0;
	}

	.entry-missing h1 {
		font-size: var(--font-xl);
		margin: 0 0 var(--space-sm) 0;
	}

	.entry-missing p {
		color: var(--color-text-muted);
		margin: 0 0 var(--space-lg) 0;
	}

	.btn-secondary {
		background: var(--color-surface);
		color: var(--color-primary);
		border: 1px solid var(--color-primary);
	}

	.btn-secondary:hover {
		background: var(--color-info-bg);
	}

	.btn-share {
		display: inline-flex;
		align-items: center;
		gap: var(--space-xs);
		background: var(--color-surface);
		color: var(--color-text-muted);
		border: 1px solid var(--color-border);
		padding: var(--space-sm) var(--space-md);
		font-size: var(--font-base);
		text-decoration: none;
	}

	.btn-share:hover {
		border-color: var(--color-primary);
		color: var(--color-primary);
	}

	.btn-share:active {
		transform: scale(0.97);
	}

	.share-icon {
		font-size: 18px;
	}

	/* ── Mobile Overrides ── */

	@media (max-width: 480px) {
		.entry-article h1 {
			font-size: var(--font-xl);
		}

		.entry-subtitle {
			font-size: var(--font-base);
		}

		.entry-red-flags,
		.entry-examples,
		.entry-action {
			padding: var(--space-md);
		}

		.entry-footer {
			flex-direction: column;
		}

		.btn-primary,
		.btn-secondary,
		.btn-share {
			text-align: center;
			width: 100%;
			justify-content: center;
		}

		.related-entries {
			padding: var(--space-md);
		}

		.breadcrumbs {
			margin-bottom: var(--space-md);
		}
	}

	/* ── Desktop (≥1024px) ── */

	@media (min-width: 1024px) {
		.related-entries ul {
			display: grid;
			grid-template-columns: repeat(2, 1fr);
		}

		/* Match the article's reading measure (capped globally) */
		.entry-footer {
			max-width: 72ch;
			margin-left: auto;
			margin-right: auto;
		}
	}
</style>
