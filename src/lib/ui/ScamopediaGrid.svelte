<script lang="ts">
	import type { CategoryID } from '$lib/scamopedia/entries';

	interface Props {
		categories: { id: CategoryID; title: string; icon: string; description: string }[];
		onCategoryClick: (id: CategoryID) => void;
	}

	let { categories, onCategoryClick }: Props = $props();
</script>

<div class="category-grid">
	{#each categories as category}
		<button
			class="category-card"
			onclick={() => onCategoryClick(category.id)}
		>
			<span class="category-icon">{category.icon}</span>
			<div class="category-info">
				<h3>{category.title}</h3>
				<p>{category.description}</p>
			</div>
		</button>
	{/each}
</div>

<style>
	.category-grid {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	.category-card {
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		padding: var(--space-lg);
		display: flex;
		align-items: center;
		gap: var(--space-md);
		text-align: left;
		width: 100%;
		cursor: pointer;
		transition: background-color 0.2s ease, transform 0.2s ease;
	}

	.category-card:hover {
		background-color: var(--color-bg);
		transform: translateY(-2px);
	}

	.category-icon {
		font-size: 32px;
		min-width: 48px;
		text-align: center;
	}

	.category-info h3 {
		margin: 0;
		font-size: var(--font-base);
		font-weight: 700;
		color: var(--color-text);
	}

	.category-info p {
		margin: 4px 0 0 0;
		font-size: var(--font-sm);
		color: var(--color-text-muted);
		line-height: 1.4;
	}

	/* ── Mobile-Specific Overrides ── */

	@media (max-width: 480px) {
		.category-card {
			padding: var(--space-md);
			gap: var(--space-sm);
		}

		.category-icon {
			font-size: 26px;
			min-width: 38px;
		}
	}
</style>
