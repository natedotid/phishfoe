<script lang="ts">
	import Send from '@lucide/svelte/icons/send';
	import { trackEvent } from '$lib/analytics';
	import { sharePage } from '$lib/share';
	import Toast from './Toast.svelte';

	interface Props {
		title: string;
		text: string;
		path: string;
		/** Where the button is, for counting: 'article', 'bulletin', 'round' or 'checklist' */
		place: string;
		label?: string;
	}

	let { title, text, path, place, label = 'Send to Someone' }: Props = $props();

	let toast = $state<{ message: string; type: 'success' | 'error' } | null>(null);

	async function handleShare() {
		const result = await sharePage({ title, text, path });
		if (result === 'dismissed') return;
		if (result === 'failed') {
			toast = { message: "Couldn't copy the link. Please copy it from the address bar.", type: 'error' };
			return;
		}
		trackEvent(`share: ${place}`);
		if (result === 'copied') toast = { message: 'Link copied. Paste it into a text or email.', type: 'success' };
	}
</script>

<button type="button" class="share-button" onclick={handleShare}>
	<Send size={20} />
	{label}
</button>

{#if toast}
	<Toast message={toast.message} type={toast.type} duration={3500} onclose={() => (toast = null)} />
{/if}

<style>
	.share-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-xs);
		min-height: 48px;
		padding: var(--space-md) var(--space-xl);
		background: var(--color-surface);
		color: var(--color-primary);
		border: 1px solid var(--color-primary);
		border-radius: var(--radius-md);
		font-size: var(--font-base);
		font-weight: 600;
		text-align: center;
		cursor: pointer;
		transition: background-color 0.2s;
	}

	.share-button:hover {
		background: var(--color-info-bg);
	}

	@media (max-width: 480px) {
		.share-button {
			width: 100%;
		}
	}
</style>
