<script lang="ts">
	import { formatDate, type BulletinEntry } from '$lib/bulletins/index.js';
	import VectorBadge from './VectorBadge.svelte';
	import TargetTag from './TargetTag.svelte';

	const { entry }: { entry: BulletinEntry } = $props();
</script>

<article class="bulletin-card">
	<div class="bulletin-card-header">
		<h3 class="bulletin-card-title">{entry.title}</h3>
	</div>

	<VectorBadge vector={entry.vector} />

	<p class="bulletin-card-blurb">{entry.blurb}</p>

	<div class="bulletin-card-meta">
		<div class="bulletin-card-meta-row">
			<span class="bulletin-card-date">{formatDate(entry.published)}</span>
			<div class="bulletin-card-targets">
				{#each entry.targets as target}
					{#if target !== 'everyone'}
						<TargetTag {target} />
					{/if}
				{/each}
			</div>
		</div>
		<a href="/scams/{entry.id}" class="bulletin-card-link">Read more →</a>
	</div>
</article>
