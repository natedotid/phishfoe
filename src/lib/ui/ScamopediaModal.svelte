<script lang="ts">
	import X from '@lucide/svelte/icons/x';
	import CategoryIcon from '$lib/ui/CategoryIcon.svelte';
	import { onMount } from 'svelte';
	import type { CategoryID } from '$lib/scamopedia/entries';
	import { categories, getEntriesByCategory, entries as allEntries } from '$lib/scamopedia/entries';

	interface Props {
		categoryId: CategoryID;
		entryId?: string;
		onclose: () => void;
	}

	let { categoryId, entryId, onclose }: Props = $props();

	let isOpen = $state(true);
	let backdrop = $state<HTMLElement | null>(null);
	// Element that had focus when the modal opened, so we can return focus to it
	let previouslyFocused: HTMLElement | null = null;

	let category = $derived(categories.find(c => c.id === categoryId));
	let entries = $derived(
		entryId
			? allEntries.filter(e => e.id === entryId)
			: getEntriesByCategory(categoryId)
	);

	// Land keyboard focus inside the dialog on open
	onMount(() => {
		previouslyFocused = (document.activeElement as HTMLElement | null) ?? null;
		backdrop?.focus();
	});

	function getFocusable(): HTMLElement[] {
		if (!backdrop) return [];
		return Array.from(
			backdrop.querySelectorAll<HTMLElement>(
				'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
			)
		).filter(el => el.getClientRects().length > 0);
	}

	// Keep Tab/Shift+Tab cycling inside the modal; Escape closes
	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') {
			e.stopPropagation();
			closeModal();
			return;
		}
		if (e.key !== 'Tab') return;
		const focusable = getFocusable();
		if (focusable.length === 0) return;
		const first = focusable[0];
		const last = focusable[focusable.length - 1];
		const active = document.activeElement;
		if (e.shiftKey && (active === first || active === backdrop)) {
			e.preventDefault();
			last.focus();
		} else if (!e.shiftKey && active === last) {
			e.preventDefault();
			first.focus();
		}
	}

	function closeModal() {
		isOpen = false;
		previouslyFocused?.focus();
		onclose();
	}
</script>

{#if isOpen}
	<div class="modal-backdrop" bind:this={backdrop} onclick={closeModal} onkeydown={handleKeydown} role="dialog" aria-modal="true" aria-labelledby="scamopedia-modal-title" tabindex="-1">
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<div class="modal-content" onclick={(e) => e.stopPropagation()} role="document">
			<div class="modal-header">
				<h2 class="modal-title" id="scamopedia-modal-title">
					{#if category}<CategoryIcon id={category.id} size={28} />{/if}
					{category?.title}
				</h2>
				<button class="modal-close" onclick={closeModal} aria-label="Close"><X size={24} /></button>
			</div>

			<p class="modal-description">{category?.description}</p>

			<div class="modal-entries">
				{#each entries as entry}
					<div class="entry-card">
						<h3 class="entry-title">
							<a href="/scamopedia/{entry.id}" class="entry-title-link">{entry.title}</a>
						</h3>
						<p class="entry-subtitle">{entry.subtitle}</p>
						<p class="entry-description">{entry.description}</p>

						<div class="entry-red-flags">
							<h4 class="red-flags-heading">What to Watch For</h4>
							<ul>
								{#each entry.redFlags as flag}
									<li>{flag}</li>
								{/each}
							</ul>
						</div>

						{#if entry.examples.length > 0}
							<div class="entry-example">
								<h4 class="example-heading">Example</h4>
								{#each entry.examples as example}
									<blockquote>{example.text}</blockquote>
									<p class="why-it-works">Why it works: {example.whyItWorks}</p>
								{/each}
							</div>
						{/if}

						<div class="entry-action">
							<strong>What to do:</strong> {entry.whatToDo}
						</div>
					</div>
				{/each}
			</div>

			<div class="modal-footer">
				<button class="btn-close-modal" onclick={closeModal}>Got it. Back to Quiz</button>
			</div>
		</div>
	</div>
{/if}

<style>
	.modal-backdrop {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.5);
		z-index: 200;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: var(--space-md);
		cursor: pointer;
	}

	@media (prefers-reduced-motion: no-preference) {
		.modal-backdrop {
			animation: fadeIn 0.2s ease-out;
		}
	}

	@keyframes fadeIn {
		from { opacity: 0; }
		to { opacity: 1; }
	}

	.modal-content {
		background: var(--color-surface);
		border-radius: var(--radius-xl);
		max-width: 640px;
		width: 100%;
		max-height: 85vh;
		overflow-y: auto;
		padding: var(--space-xl);
		box-shadow: var(--shadow-lg);
	}

	@media (prefers-reduced-motion: no-preference) {
		.modal-content {
			animation: slideUp 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
		}
	}

	@keyframes slideUp {
		from { transform: translateY(20px); opacity: 0; }
		to { transform: translateY(0); opacity: 1; }
	}

	.modal-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: var(--space-sm);
	}

	.modal-title {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		font-size: var(--font-xl);
		margin: 0;
	}

	.modal-title :global(svg) {
		color: var(--color-primary);
		flex-shrink: 0;
	}

	.modal-close {
		background: none;
		border: none;
		font-size: 28px;
		color: var(--color-text-muted);
		cursor: pointer;
		padding: var(--space-xs) var(--space-sm);
		line-height: 1;
		border-radius: var(--radius-sm);
		transition: background-color 0.2s;
	}

	.modal-close:hover {
		background: var(--color-bg);
		color: var(--color-text);
	}

	.modal-description {
		color: var(--color-text-muted);
		font-size: var(--font-base);
		line-height: 1.5;
		margin: 0 0 var(--space-lg) 0;
		padding-bottom: var(--space-lg);
		border-bottom: 1px solid var(--color-border);
	}

	.modal-entries {
		display: flex;
		flex-direction: column;
		gap: var(--space-xl);
	}

	.entry-card {
		padding: var(--space-lg);
		background: var(--color-bg);
		border-radius: var(--radius-lg);
		border: 1px solid var(--color-border);
	}

	.entry-title {
		font-size: var(--font-lg);
		margin: 0 0 var(--space-xs) 0;
	}

	.entry-title-link {
		color: var(--color-primary);
		text-decoration: none;
	}

	.entry-title-link:hover {
		text-decoration: underline;
	}

	.entry-subtitle {
		font-style: italic;
		color: var(--color-text-muted);
		margin: 0 0 var(--space-sm) 0;
		font-size: var(--font-sm);
	}

	.entry-description {
		font-size: var(--font-base);
		line-height: 1.6;
		margin: 0 0 var(--space-md) 0;
	}

	.entry-red-flags {
		margin-bottom: var(--space-md);
	}

	.red-flags-heading {
		font-size: var(--font-sm);
		margin: 0 0 var(--space-sm) 0;
	}

	.entry-red-flags ul {
		padding-left: var(--space-lg);
		margin: 0;
	}

	.entry-red-flags li {
		font-size: var(--font-sm);
		line-height: 1.5;
		margin-bottom: var(--space-xs);
	}

	.entry-example {
		margin-bottom: var(--space-md);
	}

	.example-heading {
		font-size: var(--font-sm);
		margin: 0 0 var(--space-sm) 0;
	}

	.entry-example blockquote {
		margin: 0 0 var(--space-xs) 0;
		padding: var(--space-sm) var(--space-md);
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
		font-size: var(--font-sm);
		font-style: italic;
		line-height: 1.5;
	}

	.why-it-works {
		font-size: var(--font-sm);
		color: var(--color-text-muted);
		margin: 0 0 var(--space-sm) 0;
		line-height: 1.5;
	}

	.entry-action {
		font-size: var(--font-sm);
		line-height: 1.5;
		padding: var(--space-sm) var(--space-md);
		background: var(--color-surface);
		border-radius: var(--radius-sm);
	}

	.entry-action strong {
		color: var(--color-success);
	}

	.modal-footer {
		margin-top: var(--space-xl);
		padding-top: var(--space-lg);
		border-top: 1px solid var(--color-border);
		text-align: center;
	}

	.btn-close-modal {
		background: var(--color-primary);
		color: white;
		font-size: var(--font-lg);
		font-weight: 600;
		padding: var(--space-md) var(--space-xl);
		border-radius: var(--radius-md);
		width: 100%;
		transition: background-color 0.2s;
	}

	.btn-close-modal:hover {
		background: var(--color-primary-deep);
	}

	/* Dark mode: --color-primary is a light blue (#38bdf8). White text on it
	   fails contrast (~2.2:1), so use near-black instead. */
	:global([data-theme='dark']) .btn-close-modal {
		color: #111827;
	}

	:global([data-theme='dark']) .btn-close-modal:hover {
		background: var(--color-primary-light);
	}

	/* ── Mobile-Specific Overrides ── */

	@media (max-width: 480px) {
		.modal-backdrop {
			padding: var(--space-sm);
		}

		.modal-content {
			padding: var(--space-md);
			max-height: 90vh;
		}

		.modal-title {
			font-size: var(--font-lg);
		}

		.modal-description {
			margin-bottom: var(--space-md);
			padding-bottom: var(--space-md);
		}

		.modal-entries {
			gap: var(--space-lg);
		}

		.entry-card {
			padding: var(--space-md);
		}

		.modal-footer {
			margin-top: var(--space-lg);
			padding-top: var(--space-md);
		}
	}
</style>
