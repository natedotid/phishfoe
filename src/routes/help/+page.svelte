<script lang="ts">
	import { onMount } from 'svelte';
	import { HELP_INTRO, HELP_STEPS, type HelpLink } from '$lib/help';
	import { siteUrl, OG_IMAGE, SITE_NAME } from '$lib/site';
	import { trackEvent } from '$lib/analytics';

	onMount(() => {
		trackEvent('help_view');
	});

	function onLinkClick(link: HelpLink) {
		if (link.trackId) trackEvent(`help_call: ${link.trackId}`);
	}

	function isExternal(href: string): boolean {
		return href.startsWith('https://');
	}
</script>

<svelte:head>
	<title>Think You've Been Scammed? What to Do Now | PhishFoe</title>
	<meta
		name="description"
		content="Step-by-step help if you've been scammed: stop contact, call your bank, secure your accounts, protect your identity, and report it."
	/>
	<link rel="canonical" href={siteUrl('/help')} />
	<meta property="og:title" content="Think You've Been Scammed? What to Do Now | PhishFoe" />
	<meta property="og:description" content="Step-by-step help if you've been scammed: stop contact, call your bank, secure your accounts, protect your identity, and report it." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={siteUrl('/help')} />
	<meta property="og:image" content={OG_IMAGE} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Think You've Been Scammed? What to Do Now | PhishFoe" />
	<meta name="twitter:description" content="Step-by-step help if you've been scammed: stop contact, call your bank, secure your accounts, protect your identity, and report it." />
	<meta name="twitter:image" content={OG_IMAGE} />
</svelte:head>

<article class="help-article">
	<header>
		<h1>Think you've been scammed?</h1>
		<p class="help-intro">{HELP_INTRO}</p>
	</header>

	<ol class="help-steps">
		{#each HELP_STEPS as step, i}
			<li>
				<div class="card help-step">
					<h2>{i + 1}. {step.title}</h2>
					{#each step.body as para}
						<p>{para}</p>
					{/each}
					{#if step.links && step.links.length > 0}
						<ul class="help-links">
							{#each step.links as link}
								{@const ext = isExternal(link.href)}
								<li>
									<a
										href={link.href}
										class={['help-link', { 'tel-link': link.href.startsWith('tel:') }]}
										{...(ext ? { target: '_blank', rel: 'noopener' } : {})}
										onclick={() => onLinkClick(link)}
									>
										{link.label}
									</a>
									{#if link.note}
										<span class="help-link-note">{link.note}</span>
									{/if}
								</li>
							{/each}
						</ul>
					{/if}
				</div>
			</li>
		{/each}
	</ol>

	<p class="help-contact">
		Want something for the fridge or next to the phone?
		<a href="/checklist" class="help-inline-link">Print the one-page scam checklist</a>.
	</p>

	<p class="help-contact">
		Want to reach out? <a href="/settings#contact" class="help-inline-link">Send a message</a>. For
		anything urgent, call your bank or one of the helplines above first.
	</p>
</article>

<style>
	.help-article {
		line-height: 1.6;
	}

	.help-intro {
		font-size: var(--font-lg);
		color: var(--color-text);
		line-height: 1.6;
		margin: 0 0 var(--space-lg) 0;
	}

	.help-steps {
		list-style: none;
		padding: 0;
		margin: 0 0 var(--space-lg) 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	.help-step {
		padding: var(--space-lg);
	}

	.help-step h2 {
		margin: 0 0 var(--space-sm) 0;
		font-size: var(--font-lg);
	}

	.help-step p {
		margin: 0 0 var(--space-sm) 0;
		line-height: 1.6;
	}

	.help-step p:last-child {
		margin-bottom: 0;
	}

	.help-links {
		list-style: none;
		padding: 0;
		margin: var(--space-md) 0 0 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	.help-link {
		color: var(--color-primary);
		text-decoration: underline;
		font-size: var(--font-base);
		line-height: 1.5;
	}

	.help-link-note {
		display: block;
		font-size: var(--font-sm);
		color: var(--color-text-muted);
		margin-top: 2px;
	}

	/* Tap-to-call links: large, obvious, one tap for a stressed user. */
	.tel-link {
		display: block;
		text-align: center;
		min-height: 48px;
		padding: var(--space-md);
		border: 2px solid var(--color-primary);
		border-radius: var(--radius-md);
		background: var(--color-surface);
		color: var(--color-primary);
		font-weight: 600;
		font-size: var(--font-base);
		text-decoration: none;
	}

	.tel-link:active {
		background: var(--color-info-bg);
	}

	.help-contact {
		font-size: var(--font-base);
		color: var(--color-text);
		line-height: 1.6;
		margin: 0;
	}

	.help-inline-link {
		color: var(--color-primary);
		text-decoration: underline;
	}

	@media (max-width: 480px) {
		.help-step {
			padding: var(--space-md);
		}
	}
</style>
