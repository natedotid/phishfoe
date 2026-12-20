<script lang="ts">
	import X from '@lucide/svelte/icons/x';
	import { onMount } from 'svelte';

	interface Props {
		message: string;
		type?: 'success' | 'warning' | 'error';
		duration?: number;
		onclose?: () => void;
	}

	let { message, type = 'success', duration = 3000, onclose }: Props = $props();

	onMount(() => {
		const timer = setTimeout(() => {
			onclose?.();
		}, duration);
		return () => clearTimeout(timer);
	});
</script>

<div class="toast toast-{type}" role="alert">
	<span class="message">{message}</span>
	<button type="button" class="toast-dismiss" onclick={() => onclose?.()} aria-label="Dismiss"><X size={20} /></button>
</div>

<style>
	.toast {
		position: fixed;
		bottom: calc(var(--nav-height) + var(--space-md));
		left: 50%;
		transform: translateX(-50%);
		min-width: 280px;
		max-width: 90vw;
		padding: var(--space-md) var(--space-lg);
		border-radius: var(--radius-full);
		box-shadow: var(--shadow-lg);
		z-index: 1000;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	@media (prefers-reduced-motion: no-preference) {
		.toast {
			animation: slideUp 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
		}
	}

	.toast-success {
		background: var(--color-success);
		color: white;
	}

	/* Dark success fill is bright teal: near-black text (white fails at 1.9:1). */
	:global([data-theme='dark']) .toast-success {
		color: #111827;
	}

	.toast-warning {
		/* Soft style: deep amber on pale amber passes AA in both themes (4.51:1 / 8.97:1). */
		background: var(--color-warning-bg);
		border: 2px solid var(--color-warning);
		color: var(--color-warning);
	}

	.toast-error {
		background: var(--color-danger);
		color: white;
	}

	/* Dark error fill is bright red: near-black text (white fails at 2.8:1). */
	:global([data-theme='dark']) .toast-error {
		color: #111827;
	}

	.message {
		font-weight: 600;
		font-size: var(--font-base);
	}

	.toast-dismiss {
		background: none;
		border: none;
		color: inherit;
		display: inline-flex;
		align-items: center;
		cursor: pointer;
		padding: 0 0 0 var(--space-sm);
		opacity: 0.7;
	}

	.toast-dismiss:hover {
		opacity: 1;
	}

	@keyframes slideUp {
		from { transform: translate(-50%, 100%); opacity: 0; }
		to { transform: translate(-50%, 0); opacity: 1; }
	}
</style>
