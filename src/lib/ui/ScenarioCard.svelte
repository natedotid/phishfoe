<script lang="ts">
	import Mail from '@lucide/svelte/icons/mail';
	import type { Scenario } from '$lib/scenarios';

	interface Props {
		scenario: Scenario;
		highlighted?: boolean;
		answerRevealed?: 'real' | 'scam' | null;
	}

	let {
		scenario,
		highlighted = false,
		answerRevealed = null
	}: Props = $props();

	function renderBodyText(text: string): string {
		const urlRegex = /\{\{URL:(.*?)\}\}/g;
		return text.replace(urlRegex, '<span class="email-link">$1</span>');
	}

	// Split body into paragraphs for proper rendering
	let bodyParagraphs = $derived(
		scenario.renderData.bodyText
			.split(/\n\n+/)
			.map(p => p.trim())
			.filter(p => p.length > 0)
	);

	let senderInitials = $derived(
		(() => {
			const parts = scenario.renderData.senderName.split(/\s+/).filter((p) => /^[A-Za-z]/.test(p));
			if (parts.length === 0) return '•';
			if (parts.length === 1) return parts[0][0].toUpperCase();
			return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
		})()
	);
</script>

<div class={['card scenario-card', { highlighted }]}>
	{#if scenario.type === 'email'}
		<!-- ── Email Mockup ── -->
		<div class="email-card">
			<!-- Toolbar -->
			<div class="email-toolbar">
				<span class="email-icon"><Mail size={18} /></span>
				<span class="email-time">{scenario.renderData.date || 'Today'}</span>
			</div>

			<!-- Sender + Header Fields -->
			<div class="email-header">
				<div class="email-sender-row">
					<div class="email-avatar">{senderInitials}</div>
					<div class="email-sender-details">
						<span class="email-sender-name">{scenario.renderData.senderName}</span>
						<span class="email-sender-address">&lt;{scenario.renderData.senderAddress}&gt;</span>
					</div>
				</div>
				<div class="email-field-row">
					<span class="email-field-label">To:</span>
					<span>{scenario.renderData.toAddress || 'you'}</span>
				</div>
				{#if scenario.renderData.subject}
					<div class="email-field-row">
						<span class="email-field-label">Subject:</span>
						<span class="email-subject-text">{scenario.renderData.subject}</span>
					</div>
				{/if}
			</div>

			<!-- Body -->
			<div class="email-body">
				{#each bodyParagraphs as paragraph}
					<p>{@html renderBodyText(paragraph)}</p>
				{/each}
			</div>
		</div>

	{:else if scenario.type === 'sms'}
		<!-- ── SMS Mockup ── -->
		<div class="scenario-sms-container">
			<div class="scenario-sender-address">{scenario.renderData.senderAddress}</div>
			<div class="scenario-message-bubble">
				{#each bodyParagraphs as paragraph}
					<p>{@html renderBodyText(paragraph)}</p>
				{/each}
			</div>
		</div>

	{:else if scenario.type === 'call'}
		<!-- ── Call/Voicemail Mockup ── -->
		<div class="scenario-call-container">
			<div class="call-label">Voicemail</div>
			<div class="scenario-caller-info">
				<span class="scenario-sender-name">{scenario.renderData.senderName}</span>
				<span class="text-muted">{scenario.renderData.senderAddress}</span>
			</div>
			<div class="scenario-voicemail-box">
				<span class="transcript-label">Transcript</span>
				<div class="scenario-voicemail-text">
					{@html renderBodyText(scenario.renderData.callMessage || scenario.renderData.bodyText)}
				</div>
			</div>
		</div>

	{:else if scenario.type === 'social'}
		<!-- ── Social Media Message Mockup ── -->
		<div class="scenario-social-container">
			<div class="social-platform">{scenario.renderData.platform}</div>
			<div class="social-sender-row">
				<div class="email-avatar">{senderInitials}</div>
				<div class="social-sender-details">
					<span class="social-sender-name">{scenario.renderData.senderName}</span>
					<span class="social-sender-meta">{scenario.renderData.senderAddress}</span>
				</div>
			</div>
			<div class="scenario-message-bubble social-bubble">
				{#each bodyParagraphs as paragraph}
					<p>{@html renderBodyText(paragraph)}</p>
				{/each}
			</div>
		</div>

	{:else if scenario.type === 'web'}
		<!-- ── Web Page / Search Result Mockup ── -->
		<div class="scenario-web-container">
			<div class="web-toolbar">
				<span class="web-label">{scenario.renderData.platform}</span>
				<span class="web-address">{scenario.renderData.senderAddress}</span>
			</div>
			{#if scenario.renderData.platform === 'Search results'}
				<div class="web-result">
					{#if scenario.renderData.sponsored}
						<span class="web-sponsored">Sponsored</span>
					{/if}
					<div class="web-result-site">{scenario.renderData.senderName} · {scenario.renderData.senderAddress}</div>
					<div class="web-result-title">{scenario.renderData.subject}</div>
					{#each bodyParagraphs as paragraph}
						<p class="web-result-text">{@html renderBodyText(paragraph)}</p>
					{/each}
				</div>
			{:else}
				<div class="web-page">
					<div class="web-page-heading">{scenario.renderData.senderName}</div>
					<div class="web-page-subheading">{scenario.renderData.subject}</div>
					{#each bodyParagraphs as paragraph}
						<p>{@html renderBodyText(paragraph)}</p>
					{/each}
				</div>
			{/if}
		</div>
	{/if}

	<!-- Answer overlay for quiz feedback -->
	{#if answerRevealed}
		<div class={['answer-overlay', { correct: answerRevealed === (scenario.isScam ? 'scam' : 'real'), wrong: answerRevealed === (scenario.isScam ? 'real' : 'scam') }]}>
			<div class="badge-container">
				{#if scenario.isScam}
					<span class="badge-pill badge-scam">SCAM</span>
				{:else}
					<span class="badge-pill badge-real">REAL</span>
				{/if}
			</div>
		</div>
	{/if}
</div>

<style>
	.scenario-card {
		position: relative;
		overflow: hidden;
		transition: transform 0.2s ease, box-shadow 0.2s ease;
	}

	.scenario-card.highlighted {
		border: 3px solid var(--color-warning);
	}

	/* ── Email Mockup ── */

	.email-card {
		display: flex;
		flex-direction: column;
	}

	.email-toolbar {
		display: flex;
		align-items: center;
		padding: var(--space-sm) var(--space-lg);
		background: #f8fafc;
		border-bottom: 1px solid var(--color-border);
		gap: var(--space-xs);
	}

	/* The email mockup is always light (like a real inbox), so its text is
	   pinned to fixed dark values instead of the app's themed colors. */

	.email-icon {
		display: inline-flex;
		opacity: 0.6;
		color: #475569;
	}

	.email-time {
		font-size: 0.889rem;
		color: #64748b;
		margin-left: auto;
	}

	.email-header {
		padding: var(--space-md) var(--space-lg);
		background: #fafbfc;
		border-bottom: 1px solid var(--color-border);
	}

	.email-sender-row {
		display: flex;
		align-items: center;
		gap: var(--space-md);
		margin-bottom: var(--space-sm);
	}

	.email-avatar {
		width: 40px;
		height: 40px;
		border-radius: 50%;
		background: var(--color-primary);
		color: white;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1rem;
		font-weight: 700;
		text-transform: uppercase;
		flex-shrink: 0;
	}

	/* Dark mode: the sky-blue fill needs near-black text (white fails at 2.1:1). */
	:global([data-theme='dark']) .email-avatar {
		color: #111827;
	}

	.email-sender-details {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.email-sender-name {
		font-weight: 700;
		font-size: var(--font-base);
		line-height: 1.3;
		color: #111827;
	}

	.email-sender-address {
		font-size: var(--font-sm);
		color: #4b5563;
		line-height: 1.3;
		word-break: break-all;
	}

	.email-field-row {
		display: flex;
		align-items: baseline;
		padding: var(--space-xs) 0;
		gap: var(--space-sm);
		font-size: var(--font-sm);
		color: #111827;
	}

	.email-field-label {
		color: #4b5563;
		min-width: 70px;
		flex-shrink: 0;
	}

	.email-subject-text {
		font-weight: 700;
		font-size: var(--font-base);
		color: #111827;
	}

	.email-body {
		padding: var(--space-lg);
		line-height: 1.7;
	}

	.email-body p {
		margin: 0 0 var(--space-md) 0;
	}

	.email-body p:last-child {
		margin-bottom: 0;
	}

	:global(.email-link) {
		color: #1a0dab;
		text-decoration: underline;
	}

	/* The email body and voicemail box sit on the app's themed surface, so
	   dark mode needs a lighter link. SMS bubbles are always light, so the
	   dark-blue link stays there. */
	:global([data-theme='dark']) :global(.email-link) {
		color: #93c5fd;
	}

	:global([data-theme='dark']) .scenario-message-bubble :global(.email-link) {
		color: #1a0dab;
	}

	/* ── SMS Mockup ── */

	.scenario-sms-container {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.scenario-sender-address {
		font-size: var(--font-sm);
		text-align: center;
		color: var(--color-text-muted);
		padding: 0 var(--space-md);
	}

	.scenario-message-bubble {
		background: #e9e9eb;
		color: #000;
		padding: var(--space-md) var(--space-lg);
		border-radius: var(--radius-lg);
		margin: 0 var(--space-md);
		max-width: 85%;
		align-self: flex-start;
		line-height: 1.6;
	}

	.scenario-message-bubble p {
		margin: 0 0 var(--space-sm) 0;
	}

	.scenario-message-bubble p:last-child {
		margin-bottom: 0;
	}

	/* ── Call/Voicemail Mockup ── */

	.scenario-call-container {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		text-align: center;
	}

	.call-label {
		font-size: var(--font-sm);
		color: var(--color-text-muted);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		font-weight: 600;
	}

	.scenario-caller-info {
		display: flex;
		flex-direction: column;
	}

	.scenario-voicemail-box {
		background: var(--color-bg);
		border: 2px solid var(--color-border);
		padding: var(--space-lg);
		border-radius: var(--radius-md);
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
		text-align: left;
	}

	.transcript-label {
		font-size: var(--font-sm);
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--color-text-muted);
	}

	.scenario-voicemail-text {
		font-style: italic;
		line-height: 1.5;
	}

	/* ── Social Media Message Mockup ── */

	.scenario-social-container {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		padding: var(--space-md) 0;
	}

	.social-platform {
		font-size: var(--font-sm);
		text-align: center;
		color: var(--color-text-muted);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.social-sender-row {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		padding: 0 var(--space-md);
	}

	.social-sender-details {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.social-sender-name {
		font-weight: 700;
	}

	.social-sender-meta {
		font-size: var(--font-sm);
		color: var(--color-text-muted);
	}

	.social-bubble {
		background: #e4e6eb;
	}

	/* ── Web Page / Search Result Mockup ── */

	.scenario-web-container {
		display: flex;
		flex-direction: column;
		background: #ffffff;
		color: #1f2937;
		border-radius: var(--radius-md);
		overflow: hidden;
	}

	.web-toolbar {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		padding: var(--space-sm) var(--space-lg);
		background: #f1f3f4;
		border-bottom: 1px solid #dadce0;
		font-size: var(--font-sm);
		min-width: 0;
	}

	.web-label {
		font-weight: 600;
		color: #5f6368;
		flex-shrink: 0;
	}

	.web-address {
		background: #ffffff;
		border: 1px solid #dadce0;
		border-radius: var(--radius-full);
		padding: 2px var(--space-sm);
		color: #3c4043;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		min-width: 0;
	}

	.web-result,
	.web-page {
		padding: var(--space-lg);
		line-height: 1.6;
	}

	.web-sponsored {
		display: inline-block;
		font-size: var(--font-sm);
		font-weight: 700;
		color: #202124;
		margin-bottom: var(--space-xs);
	}

	.web-result-site {
		font-size: var(--font-sm);
		color: #3c4043;
		overflow-wrap: anywhere;
	}

	.web-result-title {
		color: #1a0dab;
		font-size: 1.15em;
		margin: var(--space-xs) 0;
	}

	.web-result-text {
		margin: 0;
		color: #4d5156;
	}

	.web-page-heading {
		font-weight: 800;
		font-size: 1.2em;
	}

	.web-page-subheading {
		color: #4d5156;
		margin-bottom: var(--space-md);
	}

	.web-page p {
		margin: 0 0 var(--space-sm) 0;
		white-space: pre-line;
	}

	:global([data-theme='dark']) .scenario-web-container :global(.email-link),
	:global([data-theme='dark']) .social-bubble :global(.email-link) {
		color: #1a0dab;
	}

	/* ── Answer Overlay ── */

	.answer-overlay {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(255, 255, 255, 0.8);
		backdrop-filter: blur(2px);
		pointer-events: none;
	}

	.answer-overlay.correct { background: rgba(13, 148, 136, 0.1); }
	.answer-overlay.wrong   { background: rgba(220, 38, 38, 0.1); }

	.badge-container { transform: scale(1.5); }

	.badge-pill {
		padding: var(--space-xs) var(--space-md);
		border-radius: var(--radius-full);
		font-weight: 800;
		color: white;
		box-shadow: var(--shadow-sm);
	}

	.badge-scam { background: var(--color-danger); }
	.badge-real { background: var(--color-success); }

	/* Dark fills are bright: near-black text (white fails at 1.9-2.8:1). */
	:global([data-theme='dark']) .badge-scam,
	:global([data-theme='dark']) .badge-real {
		color: #111827;
	}

	/* ── Mobile-Specific Overrides ── */

	@media (max-width: 480px) {
		/* Card grows to fill space: min-height for short SMS/call, max-height caps long emails */
		.scenario-card {
			min-height: 120px;
			max-height: 44vh;
			flex: 1;
			overflow-y: auto;
		}

		/* Email card uses flex so body can scroll internally */
		.email-card {
			display: flex;
			flex-direction: column;
			min-height: 0;
		}

		/* Email body scrolls when card hits max-height */
		.email-body {
			flex: 1;
			overflow-y: auto;
			min-height: 0;
		}

		.email-toolbar {
			padding: var(--space-xs) var(--space-sm);
			flex-shrink: 0;
		}

		.email-header {
			padding: var(--space-xs) var(--space-sm);
			flex-shrink: 0;
		}

		.email-sender-row {
			gap: var(--space-sm);
			margin-bottom: var(--space-xs);
		}

		.email-avatar {
			width: 32px;
			height: 32px;
			font-size: 0.813rem;
		}

		.email-sender-name {
			font-size: var(--font-sm);
			line-height: 1.25;
		}

		.email-sender-address {
			font-size: 0.813rem;
			line-height: 1.25;
			max-width: 200px;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}

		.email-field-row {
			padding: 3px 0;
			font-size: 0.875rem;
		}

		.email-field-label {
			min-width: 56px;
		}

		.email-subject-text {
			font-size: 0.875rem;
			line-height: 1.3;
		}

		/* SMS mockup tighter */
		.scenario-message-bubble {
			padding: var(--space-sm) var(--space-md);
		}

		/* Call mockup tighter */
		.scenario-voicemail-box {
			padding: var(--space-md);
		}
	}
</style>
