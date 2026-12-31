<script lang="ts">
	import TriangleAlert from '@lucide/svelte/icons/triangle-exclamation-point';
	import CategoryIcon from '$lib/ui/CategoryIcon.svelte';
	import { formatDate, type BulletinEntry } from '$lib/bulletins/index.js';
	import { categories } from '$lib/scamopedia/categories';
	import { trackEvent } from '$lib/analytics';
	import ShareButton from './ShareButton.svelte';
	import VectorBadge from './VectorBadge.svelte';
	import TargetTag from './TargetTag.svelte';

	const { entry }: { entry: BulletinEntry } = $props();

	const paragraphs = $derived(entry.body.split('\n\n'));
	const category = $derived(entry.scamopediaCategory ? categories.find((c) => c.id === entry.scamopediaCategory) ?? null : null);
</script>

<a href="/scams" class="back-btn" aria-label="Back to feed">&#x2190; Back</a>

<article class="bulletin-detail">
	<div class="bulletin-detail-header">
		<div class="bulletin-detail-meta">
			<VectorBadge vector={entry.vector} />
			<span class="bulletin-card-date">{formatDate(entry.published)}</span>
		</div>
		<h1 class="bulletin-detail-title">{entry.title}</h1>
		<div class="bulletin-card-meta">
			{#each entry.targets as target}
				{#if target !== 'everyone'}
					<TargetTag {target} />
				{/if}
			{/each}
		</div>
	</div>

	<div class="bulletin-detail-body">
		{#each paragraphs as paragraph}
			<p>{paragraph}</p>
		{/each}
	</div>

	<div class="bulletin-detail-section">
		<h2>What to look for</h2>
		<ul>
			{#each entry.whatToLookFor as item}
				<li><span class="look-for-icon"><TriangleAlert size={20} /></span><span>{item}</span></li>
			{/each}
		</ul>
	</div>

	<div class="bulletin-detail-section">
		<h2>What to do</h2>
		<div class="what-to-do-box">{entry.whatToDo}</div>
	</div>

	<div class="bulletin-detail-section">
		<ShareButton
			place="bulletin"
			title={entry.title}
			text="Scam alert: {entry.title}"
			path="/scams/{entry.id}"
		/>
	</div>

	{#if category}
		<div class="bulletin-detail-section">
			<a
				href="/scamopedia?category={category.id}"
				class="btn-secondary scamopedia-link"
				onclick={() => trackEvent(`bulletin_scamopedia: ${category.id}`)}
			>
				<CategoryIcon id={category.id} size={20} /> Learn more about {category.title} in the Scamopedia →
			</a>
		</div>
	{/if}

	<div class="bulletin-detail-section">
		<a href={entry.sourceUrl} target="_blank" rel="noopener" class="bulletin-source">
			Source: {entry.sourceName} →
		</a>
	</div>
</article>

<style>
	.scamopedia-link {
		display: inline-flex;
		align-items: center;
		gap: var(--space-sm);
		min-height: 48px;
		padding: var(--space-sm) var(--space-md);
		border-radius: var(--radius-md);
		text-decoration: none;
		line-height: 1.4;
	}

	.scamopedia-link:hover {
		border-color: var(--color-primary);
	}

	.scamopedia-link :global(svg) {
		flex-shrink: 0;
		color: var(--color-primary);
	}
</style>
