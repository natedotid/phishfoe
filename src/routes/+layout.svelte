<script lang="ts">
	import Logo from '$lib/ui/Logo.svelte';
	import BookOpen from '@lucide/svelte/icons/book-open';
	import ChartColumn from '@lucide/svelte/icons/chart-column';
	import ListChecks from '@lucide/svelte/icons/list-checks';
	import Newspaper from '@lucide/svelte/icons/newspaper';
	import X from '@lucide/svelte/icons/x';
	import '../styles/globals.css';
	import { page } from '$app/stores';
	import { onMount } from 'svelte';
	import { afterNavigate, goto } from '$app/navigation';
	import { trackPageview } from '$lib/analytics';
	import { hasMovedFlag, withoutMovedFlag } from '$lib/moved';
	import { FATHOM_SITE_ID } from '$lib/config';

	let { children } = $props();

	// Count each page once it's on screen, including the first. Changes that stay on
	// the same page, like picking a Scamopedia category, aren't new views.
	let countedPath = '';
	afterNavigate(({ to }) => {
		const path = to?.url.pathname;
		if (!path || path === countedPath) return;
		countedPath = path;
		trackPageview(path);
	});

	// One-time notice for visitors redirected from learn.phishfoe.com (the old
	// address appends ?moved=1). Shown once, then the flag is stripped from the URL.
	let showMovedNotice = $state(false);

	onMount(() => {
		const url = new URL(window.location.href);
		if (hasMovedFlag(url)) {
			showMovedNotice = true;
			goto(withoutMovedFlag(url), { replaceState: true, noScroll: true, keepFocus: true });
		}
	});
</script>

<svelte:head>
	{#if FATHOM_SITE_ID}
		<script src="https://cdn.usefathom.com/script.js" data-site={FATHOM_SITE_ID} data-auto="false" defer></script>
	{/if}
</svelte:head>

<div class="app-container">
	<!-- Safe area bar for standalone/PWA mode on iOS: fills the notch area with solid background. -->
	<!-- Hidden in regular browser mode via @media (display-mode: standalone). -->
	<!-- All styling is in globals.css: CSS vars don't work in inline style attributes. -->
	<div class="safe-area-bar" aria-hidden="true"></div>

	<!-- Sticky Brand Header -->
	<header class="brand-header">
		<a href="/" class="brand-link">
			<Logo class="brand-logo" />
			<span class="brand-text"><span class="brand-name">PhishFoe</span></span>
		</a>
		<!-- Top navigation: desktop only (hidden below 1024px via CSS).
		     Active states mirror the bottom nav below. -->
		<nav class="top-nav" aria-label="Primary">
			<a href="/quiz" class={{ active: $page.route.id === '/quiz' }}>Quiz</a>
			<a href="/scamopedia" class={{ active: $page.route.id?.startsWith('/scamopedia') }}>Scamopedia</a>
			<a href="/scams" class={{ active: $page.route.id?.startsWith('/scams') }}>Bulletins</a>
			<a href="/stats" class={{ active: $page.route.id === '/stats' }}>Stats</a>
		</nav>
		<a href="/settings" class="info-icon" aria-label="Info, settings, and privacy">
			<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<circle cx="12" cy="12" r="10"></circle>
				<line x1="12" y1="16" x2="12" y2="12"></line>
				<line x1="12" y1="8" x2="12" y2="8"></line>
			</svg>
		</a>
	</header>

	<!-- Main content area -->
	{#if showMovedNotice}
		<div class="moved-notice" role="status">
			<p>
				<strong>PhishFoe Learn is now just PhishFoe, at phishfoe.com.</strong>
				Because the address changed, your earlier stats and settings couldn't come along. Sorry about that!
				If you added the old app to your home screen, remove it and add this one instead.
			</p>
			<button type="button" class="moved-dismiss" onclick={() => (showMovedNotice = false)} aria-label="Dismiss notice"><X size={20} /></button>
		</div>
	{/if}

	<main class="page">
		{@render children()}
	</main>

	<!-- Persistent Bottom Navigation (hidden on homepage) -->
	{#if $page.route.id && ($page.route.id as string) !== '/'}
		<nav class="bottom-nav">
		<a href="/quiz" class={['nav-item', { active: $page.route.id === '/quiz' }]}>
			<span class="nav-icon"><ListChecks size={28} strokeWidth={1.75} /></span>
			<span class="nav-label">Quiz</span>
		</a>
		<a href="/scamopedia" class={['nav-item', { active: $page.route.id?.startsWith('/scamopedia') }]}>
			<span class="nav-icon"><BookOpen size={28} strokeWidth={1.75} /></span>
			<span class="nav-label">Scamopedia</span>
		</a>
		<a href="/scams" class={['nav-item', { active: $page.route.id?.startsWith('/scams') }]}>
			<span class="nav-icon"><Newspaper size={28} strokeWidth={1.75} /></span>
			<span class="nav-label">Bulletins</span>
		</a>
		<a href="/stats" class={['nav-item', { active: $page.route.id === '/stats' }]}>
			<span class="nav-icon"><ChartColumn size={28} strokeWidth={1.75} /></span>
			<span class="nav-label">Stats</span>
		</a>
	</nav>
	{/if}
</div>

<style>
	/* -- Sticky Brand Header -- */

	.brand-header {
		position: sticky;
		top: 0;
		z-index: 50;
		height: var(--brand-height);
		background: var(--color-surface);
		border-bottom: 1px solid var(--color-border);
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 var(--space-lg);
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
		transition: background-color 0.2s, border-color 0.2s;
	}

	.info-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 48px;
		height: 48px;
		color: var(--color-text-muted);
		text-decoration: none;
		border-radius: var(--radius-sm);
		transition: color 0.2s, background-color 0.2s;
	}

	.info-icon:hover {
		color: var(--color-primary);
		background: var(--color-info-bg);
	}

	.brand-link {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		text-decoration: none;
	}

	.brand-link :global(.brand-logo) {
		width: 52px;
		height: auto;
		flex-shrink: 0;
	}

	.brand-text {
		display: flex;
		align-items: baseline;
		gap: var(--space-sm);
		font-size: 44px;
		line-height: 1;
	}

	.brand-name {
		font-weight: 800;
		background: linear-gradient(180deg, var(--color-primary-light) 30%, var(--color-primary) 80%);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	/* -- Top Navigation (desktop only) -- */

	.top-nav {
		display: none;
	}

	/* -- Layout -- */

	/* Ensure the page content doesn't get hidden behind fixed nav */
	.page {
		padding-bottom: var(--nav-height);
	}

	/* -- "We've moved" notice (redirected from learn.phishfoe.com) -- */

	.moved-notice {
		display: flex;
		gap: var(--space-md);
		align-items: flex-start;
		background: var(--color-info-bg);
		color: var(--color-text);
		padding: var(--space-md);
		border-radius: var(--radius-md);
		margin: var(--space-md) var(--space-lg) 0;
		line-height: 1.5;
	}

	.moved-notice p {
		margin: 0;
	}

	.moved-dismiss {
		min-width: 44px;
		min-height: 44px;
		flex-shrink: 0;
		background: transparent;
		border: none;
		color: inherit;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		border-radius: var(--radius-sm);
	}

	/* -- Mobile-Specific Overrides -- */

	@media (max-width: 480px) {
		.brand-header {
			height: auto;
			min-height: 50px;
			padding: 0 var(--space-md);
		}

		.brand-link :global(.brand-logo) {
			width: 36px;
		}

		.brand-text {
			font-size: 28px;
		}

		/* Larger info icon touch target + SVG */
		.info-icon {
			width: 48px;
			height: 48px;
		}

		.info-icon :global(svg) {
			width: 30px;
			height: 30px;
		}
	}

	/* -- Desktop (≥1024px) -- */

	@media (min-width: 1024px) {
		/* Match the desktop page padding so the notice aligns with content */
		.moved-notice {
			margin: var(--space-md) var(--space-xl) 0;
		}

		/* Brand shrinks to leave room for the nav links in the bar */
		.brand-text {
			font-size: 24px;
		}

		.brand-link :global(.brand-logo) {
			width: 32px;
		}

		.top-nav {
			display: flex;
			align-items: center;
			gap: var(--space-md);
			margin-right: var(--space-md);
		}

		.top-nav a {
			font-size: var(--font-base);
			color: var(--color-text-muted);
			text-decoration: none;
			padding: var(--space-xs) var(--space-sm);
			border-radius: var(--radius-sm);
			transition: color 0.2s, background-color 0.2s;
		}

		.top-nav a:hover {
			color: var(--color-primary);
			background: var(--color-info-bg);
		}

		.top-nav a.active {
			color: var(--color-primary);
			font-weight: 700;
		}
	}
</style>
