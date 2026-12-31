<script lang="ts">
	import Printer from '@lucide/svelte/icons/printer';
	import { trackEvent } from '$lib/analytics';
	import { BEFORE_YOU_ACT, HELPLINE, IF_IT_HAPPENED, WARNING_SIGNS } from '$lib/checklist';
	import { siteUrl, OG_IMAGE, SITE_NAME } from '$lib/site';
	import ShareButton from '$lib/ui/ShareButton.svelte';

	const title = 'Scam Checklist to Print | PhishFoe';
	const description = 'A one-page checklist to print: the warning signs of a scam, what to do first, and who to call.';

	function handlePrint() {
		trackEvent('checklist_print');
		window.print();
	}
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={siteUrl('/checklist')} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={siteUrl('/checklist')} />
	<meta property="og:image" content={OG_IMAGE} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={OG_IMAGE} />
</svelte:head>

<article class="sheet">
	<h1>Is it a scam?</h1>

	<section>
		<h2>Warning signs</h2>
		<ul class="signs">
			{#each WARNING_SIGNS as sign}
				<li>{sign}</li>
			{/each}
		</ul>
		<p class="rule">If even one of these fits, stop and check.</p>
	</section>

	<section>
		<h2>Before you do anything</h2>
		<ol>
			{#each BEFORE_YOU_ACT as step}
				<li>{step}</li>
			{/each}
		</ol>
	</section>

	<section>
		<h2>If you already paid or shared something</h2>
		<ul>
			{#each IF_IT_HAPPENED as item}
				<li>{item}</li>
			{/each}
			{#if HELPLINE}
				<li><strong>{HELPLINE.label}</strong>. {HELPLINE.note}.</li>
			{/if}
		</ul>
	</section>

	<section class="numbers">
		<h2>Numbers to keep here</h2>
		<p><span>Bank or card company:</span><span class="line"></span></p>
		<p><span>Someone to call first:</span><span class="line"></span></p>
	</section>

	<p class="source">Made by PhishFoe. Practice spotting scams at <strong>phishfoe.com</strong></p>
</article>

<div class="checklist-actions no-print">
	<p>
		The <a href="/scamopedia">Scamopedia</a> explains common scams one by one. If you've already lost
		money, <a href="/help">start here</a>.
	</p>
	<p>This prints on one page.</p>
	<div class="action-row">
		<button type="button" class="btn-print" onclick={handlePrint}><Printer size={20} /> Print This Page</button>
		<ShareButton
			place="checklist"
			title="Scam checklist"
			text="A one-page scam checklist"
			path="/checklist"
		/>
	</div>
</div>

<style>
	.checklist-actions {
		margin-top: var(--space-lg);
		text-align: center;
	}

	.checklist-actions p {
		margin: 0 0 var(--space-md);
	}

	.checklist-actions a {
		color: var(--color-primary);
	}

	.action-row {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-sm);
	}

	.btn-print {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-xs);
		min-height: 48px;
		padding: var(--space-md) var(--space-xl);
		background: var(--color-primary);
		color: #fff;
		border-radius: var(--radius-md);
		font-size: var(--font-base);
		font-weight: 600;
	}

	.btn-print:hover {
		background: var(--color-primary-deep);
	}

	/* Dark mode: the sky-blue primary fill needs near-black text (white fails at 2.1:1). */
	:global([data-theme='dark']) .btn-print {
		color: #111827;
	}

	:global([data-theme='dark']) .btn-print:hover {
		background: var(--color-primary-light);
	}

	.sheet {
		padding: var(--space-xl);
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		line-height: 1.5;
	}

	.sheet h1 {
		margin: 0 0 var(--space-md);
	}

	.sheet h2 {
		margin: var(--space-lg) 0 var(--space-xs);
		font-size: var(--font-lg);
	}

	.sheet ul,
	.sheet ol {
		margin: 0;
		padding-left: 1.4em;
	}

	.sheet li {
		margin-bottom: var(--space-xs);
	}

	.signs {
		list-style: '☐  ';
	}

	.rule {
		margin: var(--space-sm) 0 0;
		font-weight: 700;
	}

	.numbers p {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		gap: var(--space-xs);
		margin: var(--space-md) 0 0;
	}

	.line {
		flex: 1 1 10em;
		height: 1.6em;
		border-bottom: 2px solid currentColor;
	}

	.source {
		margin: var(--space-lg) 0 0;
	}

	@media (max-width: 480px) {
		.action-row {
			flex-direction: column;
		}

		.sheet {
			padding: var(--space-md);
		}
	}

	/* One sheet of Letter or A4, black on white whatever the theme or text size */
	@media print {
		.sheet {
			padding: 0;
			border: none;
			background: none;
			color: #000;
			font-size: 13pt;
			line-height: 1.32;
		}

		.sheet h1 {
			margin-bottom: 4pt;
			font-size: 25pt;
			color: #000;
		}

		.sheet h2 {
			margin: 11pt 0 3pt;
			font-size: 15pt;
			color: #000;
		}

		.sheet li {
			margin-bottom: 3pt;
		}

		.rule {
			margin-top: 6pt;
		}

		.numbers p {
			margin-top: 10pt;
		}

		.source {
			margin-top: 12pt;
			font-size: 11pt;
		}
	}
</style>
