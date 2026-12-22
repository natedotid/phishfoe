<script lang="ts">
	import { page } from '$app/stores';

	let notFound = $derived($page.status === 404);
</script>

<svelte:head>
	<title>{notFound ? 'Page Not Found' : 'Something Went Wrong'} | PhishFoe</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="error-page">
	{#if notFound}
		<h1>Page not found</h1>
		<p>This address doesn't match a page on PhishFoe. The link may be out of date or mistyped.</p>
	{:else}
		<h1>Something went wrong</h1>
		<p>This page couldn't be loaded. Check your connection, then reload the page.</p>
	{/if}
	<ul class="error-links">
		<li><a href="/">Go to the home page</a></li>
		<li><a href="/scamopedia">Browse the Scamopedia</a></li>
		<li><a href="/help">Get help if you've been scammed</a></li>
	</ul>
</div>

<style>
	.error-page {
		text-align: center;
		padding: var(--space-xl) 0;
	}

	.error-page p {
		font-size: var(--font-base);
		color: var(--color-text-muted);
		margin: 0 0 var(--space-lg) 0;
	}

	.error-links {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.error-links a {
		display: inline-block;
		padding: var(--space-sm);
		font-size: var(--font-base);
		font-weight: 600;
		color: var(--color-primary);
	}
</style>
