<script lang="ts">
	import { siteUrl, OG_IMAGE, SITE_NAME } from '$lib/site';
	import { validateContact, sendContact, MAX_MESSAGE_LENGTH, type ContactFields } from '$lib/contact';
	import { CONTACT_FORM_ENDPOINT } from '$lib/config';
	import { trackEvent } from '$lib/analytics';

	let { data } = $props();

	let darkMode = $state(false);
	let fontSize: 'normal' | 'large' | 'xl' = $state('normal');

	// Contact form
	let name = $state('');
	let email = $state('');
	let message = $state('');
	let gotcha = $state('');
	let sending = $state(false);
	let status = $state<{ kind: 'success' | 'error'; text: string } | null>(null);

	async function submitContact(e: SubmitEvent) {
		e.preventDefault();
		const fields: ContactFields = { name, email, message, gotcha };
		const problem = validateContact(fields);
		if (problem) {
			status = { kind: 'error', text: problem };
			return;
		}
		sending = true;
		const result = await sendContact(fields);
		sending = false;
		if (result === 'sent') {
			status = { kind: 'success', text: "Thanks, your message is on its way. I'll get back to you soon." };
			name = '';
			email = '';
			message = '';
			trackEvent('contact_sent');
		} else {
			status = { kind: 'error', text: "Sorry, your message couldn't be sent. Please check your connection and try again." };
		}
	}

	// Load saved preferences
	$effect(() => {
		const savedTheme = localStorage.getItem('pflearn_theme');
		if (savedTheme === 'dark') {
			darkMode = true;
			document.documentElement.setAttribute('data-theme', 'dark');
			setThemeColor(true);
		}

		const savedSize = localStorage.getItem('pflearn_fontSize');
		if (savedSize && ['normal', 'large', 'xl'].includes(savedSize)) {
			fontSize = savedSize as 'normal' | 'large' | 'xl';
		}
	});

	// Keep the browser chrome color (address/status bar) in sync with the
	// app's theme, which follows the saved choice, not the OS setting.
	function setThemeColor(dark: boolean) {
		document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#111111' : '#fafaf7');
	}

	function toggleDarkMode() {
		darkMode = !darkMode;
		if (darkMode) {
			localStorage.setItem('pflearn_theme', 'dark');
			document.documentElement.setAttribute('data-theme', 'dark');
			setThemeColor(true);
		} else {
			localStorage.setItem('pflearn_theme', 'light');
			document.documentElement.removeAttribute('data-theme');
			setThemeColor(false);
		}
	}

	function updateFontSize(size: 'normal' | 'large' | 'xl') {
		fontSize = size;
		localStorage.setItem('pflearn_fontSize', size);
		const scale = size === 'normal' ? '18px' : size === 'large' ? '24px' : '32px';
		document.documentElement.style.setProperty('--font-base', scale);
	}
</script>

<svelte:head>
	<title>Info &amp; Settings | PhishFoe</title>
	<meta name="description" content="Customize PhishFoe with dark mode and font size, and learn about its privacy-first approach." />
	<link rel="canonical" href={siteUrl('/settings')} />
	<meta property="og:title" content="Info & Settings | PhishFoe" />
	<meta property="og:description" content="Customize PhishFoe with dark mode and font size, and learn about its privacy-first approach." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={siteUrl('/settings')} />
	<meta property="og:image" content={OG_IMAGE} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Info & Settings | PhishFoe" />
	<meta name="twitter:description" content="Customize PhishFoe with dark mode and font size, and learn about its privacy-first approach." />
	<meta name="twitter:image" content={OG_IMAGE} />
</svelte:head>

<div class="page info-page">
	<!-- Page Title -->
	<header class="page-title">
		<h1>Info &amp; Settings</h1>
	</header>

	<!-- ─── Settings Section ─── -->
	<section class="info-section">
		<h2 class="section-title">
			<span class="section-icon" aria-hidden="true">&#9881;</span> Settings
		</h2>

		<div class="settings-card card">
			<!-- Dark Mode Toggle -->
			<div class="setting-row">
				<div class="setting-info">
					<label class="setting-label" for="dark-mode-toggle">Dark Mode</label>
					<p class="setting-description">Easier on the eyes in low-light settings.</p>
				</div>
				<button
					id="dark-mode-toggle"
					class="toggle"
					class:toggle-active={darkMode}
					onclick={toggleDarkMode}
					aria-checked={darkMode}
					aria-label="Toggle dark mode"
					role="switch"
				>
					<span class="toggle-thumb"></span>
				</button>
			</div>

			<div class="setting-divider"></div>

			<!-- Font Size -->
			<div class="setting-row">
				<div class="setting-info">
					<label class="setting-label" for="font-size">Font Size</label>
					<p class="setting-description">Choose the text size that's most comfortable for you.</p>
				</div>
				<select
					id="font-size"
					class="font-select"
					bind:value={fontSize}
					oninput={(e) => updateFontSize((e.target as HTMLSelectElement).value as 'normal' | 'large' | 'xl')}
				>
					<option value="normal">Normal</option>
					<option value="large">Large</option>
					<option value="xl">Extra Large</option>
				</select>
			</div>
		</div>
	</section>

	<!-- ─── Privacy Section ─── -->
	<section class="info-section">
		<h2 class="section-title">
			<span class="section-icon" aria-hidden="true">&#128274;</span> Your Privacy
		</h2>

		<div class="info-card card">
			<ul class="privacy-facts" aria-label="About PhishFoe">
				<li>Free</li>
				<li>No account or sign-up</li>
				<li>Your progress stays on your device</li>
			</ul>
			<p class="info-text">
				Except for the contact form below, no personal information is collected.
			</p>
			<p class="info-text">
				The site uses <a href="https://usefathom.com/privacy" target="_blank" rel="noopener noreferrer" class="inline-link">Fathom Analytics</a> for anonymous,
				aggregate pageview counts, with no cookies, no personal data, and full GDPR compliance.
				It tracks only basic usage like page views and device types.
			</p>
			<p class="info-text">
				If you use the contact form, your name, email, and message are sent to Formspree, the service
				that delivers them to me. Nothing else you do here leaves your device, apart from those
				anonymous page-view counts.
			</p>
		</div>
	</section>

	<!-- ─── Contact Section ─── -->
	<section class="info-section" id="contact">
		<h2 class="section-title">
			<span class="section-icon" aria-hidden="true">&#9993;</span> Get in touch
		</h2>

		<div class="info-card card contact-card">
			<p class="info-text">
				Have feedback, a suggestion, or a scam you'd like covered? I'd love to hear from you.
			</p>

			<div class="help-callout" role="note">
				<strong>Just been scammed?</strong> This form isn't monitored around the clock. Contact your bank
				first, then see <a href="/help" class="inline-link">what to do right now</a>.
			</div>

			<p class="privacy-note">
				Please don't include account numbers, passwords, or security codes, even if they appear in
				the message.
			</p>

			{#if CONTACT_FORM_ENDPOINT}
				<form class="contact-form" onsubmit={submitContact} novalidate>
					<div class="form-field">
						<label class="form-label" for="contact-name">Name</label>
						<input
							id="contact-name"
							type="text"
							autocomplete="name"
							class="contact-input"
							bind:value={name}
						/>
					</div>

					<div class="form-field">
						<label class="form-label" for="contact-email">Email</label>
						<input
							id="contact-email"
							type="email"
							autocomplete="email"
							class="contact-input"
							bind:value={email}
						/>
					</div>

					<div class="form-field">
						<label class="form-label" for="contact-message">Message</label>
						<textarea
							id="contact-message"
							class="contact-input contact-textarea"
							rows="5"
							maxlength={MAX_MESSAGE_LENGTH}
							bind:value={message}
						></textarea>
					</div>

					<!-- Honeypot: kept off-screen but not display:none so bots still see it. -->
					<div class="hp" aria-hidden="true">
						<label>Leave this empty <input type="text" tabindex="-1" autocomplete="off" bind:value={gotcha} /></label>
					</div>

					<button type="submit" class="btn-primary contact-submit" disabled={sending}>
						{sending ? 'Sending…' : 'Send message'}
					</button>

					{#if status}
						<p
							role="status"
							aria-live="polite"
							class="form-status"
							class:form-status-success={status.kind === 'success'}
							class:form-status-error={status.kind === 'error'}
						>
							{status.text}
						</p>
					{/if}
				</form>
			{:else}
				<p class="info-text">The contact form isn't set up in this copy of PhishFoe.</p>
			{/if}
		</div>
	</section>

	<!-- ─── About Section ─── -->
	<section class="info-section">
		<h2 class="section-title">
			<span class="section-icon" aria-hidden="true">&#10024;</span> About PhishFoe
		</h2>

		<div class="info-card card">
			<p class="info-text">
				PhishFoe helps you gain confidence in recognizing modern scams.
				Practice with {data.scenarioCount} realistic examples of suspicious emails, texts, and calls,
				all at your own pace. No timers, no pressure.
			</p>
			<p class="info-text">
				The Scamopedia is your reference guide to understanding and avoiding
				today's most common scams.
			</p>
			<p class="info-text">
				When you want to stay informed about what's happening right now, check out
				<a href="/scams" class="inline-link">the Bulletins</a>,
				curated updates on active scam campaigns and what to do about them.
			</p>
			<p class="info-text">
				PhishFoe is a passion project built by a solo developer.
				The goal is to give everyday people the awareness, education, and defensive tools
				they need to spot and avoid phishing scams. It is free, easy-to-use, and privacy-respecting.
			</p>

			<p class="copyright">&copy; 2026 PhishFoe</p>
			<p class="credit"><a href="https://github.com/natedotid/phishfoe" target="_blank" rel="noopener noreferrer">Source code</a><span aria-hidden="true"> · </span><a href="https://nate.id" target="_blank" rel="noopener noreferrer">Built by Nate</a></p>
		</div>
	</section>
</div>

<style>
	/* ─── Page Title ─── */
	.page-title {
		text-align: center;
		margin-bottom: var(--space-lg);
	}

	.page-title h1 {
		margin: 0;
		font-size: var(--font-xl);
	}

	/* ─── Sections ─── */
	.info-section {
		margin-bottom: var(--space-xl);
	}

	.section-title {
		font-size: var(--font-lg);
		font-weight: 700;
		margin: 0 0 var(--space-md) 0;
		display: flex;
		align-items: center;
		gap: var(--space-sm);
	}

	.section-icon {
		font-size: 24px;
	}

	/* ─── Settings Card ─── */
	.settings-card {
		display: flex;
		flex-direction: column;
	}

	.setting-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-md);
		padding: var(--space-md) 0;
	}

	.setting-row:first-child {
		padding-top: 0;
	}

	.setting-row:last-child {
		padding-bottom: 0;
	}

	.setting-info {
		flex: 1;
		min-width: 0;
	}

	.setting-label {
		display: block;
		font-size: var(--font-base);
		font-weight: 600;
		margin: 0;
	}

	.setting-description {
		font-size: var(--font-sm);
		color: var(--color-text-muted);
		margin: var(--space-xs) 0 0 0;
		line-height: 1.4;
	}

	.setting-divider {
		height: 1px;
		background: var(--color-border);
		margin: 0 var(--space-lg);
	}

	/* ─── Toggle Switch ─── */
	.toggle {
		position: relative;
		width: 56px;
		height: 32px;
		flex-shrink: 0;
		background: var(--color-border);
		border-radius: var(--radius-full);
		transition: background-color 0.2s;
		padding: 0;
		border: none;
		cursor: pointer;
	}

	.toggle[aria-checked="true"] {
		background: var(--color-primary);
	}

	.toggle-thumb {
		position: absolute;
		top: 3px;
		left: 3px;
		width: 26px;
		height: 26px;
		background: #ffffff;
		border-radius: 50%;
		transition: transform 0.2s;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
	}

	.toggle[aria-checked="true"] .toggle-thumb {
		transform: translateX(24px);
	}

	/* ─── Font Select ─── */
	.font-select {
		padding: var(--space-xs) var(--space-sm);
		border-radius: var(--radius-sm);
		border: 1px solid var(--color-border);
		font-size: var(--font-base);
		font-family: inherit;
		background: var(--color-surface);
		color: var(--color-text);
		cursor: pointer;
		flex-shrink: 0;
		min-width: 120px;
	}

	/* ─── Info Card ─── */
	.info-card {
		line-height: 1.7;
	}

	.privacy-facts {
		list-style: none;
		display: flex;
		flex-wrap: wrap;
		gap: 0.4em 1.1em;
		padding: 0;
		margin: 0 0 var(--space-md) 0;
		font-size: var(--font-sm);
		color: var(--color-text-muted);
	}

	.privacy-facts li {
		display: flex;
		align-items: center;
		gap: 0.45em;
	}

	.privacy-facts li::before {
		content: "✓";
		color: var(--color-success);
		font-weight: 700;
	}

	.info-text {
		font-size: var(--font-base);
		color: var(--color-text);
		margin: 0 0 var(--space-md) 0;
	}

	.inline-link {
		color: var(--color-primary);
		text-decoration: underline;
	}

	.info-text:last-child {
		margin-bottom: 0;
	}

	/* ─── Copyright ─── */
	.copyright {
		font-size: var(--font-sm);
		color: var(--color-text-muted);
		margin: var(--space-xl) 0 0 0;
		text-align: center;
	}

	/* ─── Developer Credit ─── */
	.credit {
		font-size: var(--font-sm);
		color: var(--color-text-muted);
		margin: var(--space-xs) 0 0 0;
		text-align: center;
		display: flex;
		justify-content: center;
		align-items: center;
		gap: var(--space-xs);
	}

	.credit a {
		color: var(--color-primary);
		text-decoration: none;
	}

	.credit a:hover {
		text-decoration: underline;
	}

	/* ─── Contact Form ─── */
	.contact-card {
		display: flex;
		flex-direction: column;
	}

	.help-callout {
		background: var(--color-info-bg);
		color: var(--color-text);
		border-radius: var(--radius-md);
		padding: var(--space-md);
		font-size: var(--font-base);
		line-height: 1.6;
		margin-bottom: var(--space-md);
	}

	.privacy-note {
		font-size: var(--font-sm);
		color: var(--color-text-muted);
		margin: 0 0 var(--space-md) 0;
		line-height: 1.5;
	}

	.contact-form {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		margin-top: var(--space-sm);
	}

	.form-field {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
	}

	.form-label {
		font-size: var(--font-base);
		font-weight: 600;
		color: var(--color-text);
	}

	.contact-input {
		min-height: 48px;
		padding: var(--space-sm) var(--space-md);
		font-size: var(--font-base);
		font-family: inherit;
		color: var(--color-text);
		background: var(--color-bg);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
	}

	.contact-input:focus {
		outline: 2px solid var(--color-primary);
		outline-offset: 1px;
	}

	.contact-textarea {
		resize: vertical;
		min-height: 120px;
		line-height: 1.5;
	}

	.contact-submit {
		margin-top: var(--space-xs);
	}

	.form-status {
		margin: 0;
		font-size: var(--font-base);
		line-height: 1.5;
	}

	.form-status-success {
		color: var(--color-success);
		font-weight: 600;
	}

	.form-status-error {
		color: var(--color-danger-text);
		font-weight: 600;
	}

	/* Honeypot: off-screen but rendered, so form-filling bots still see it. */
	.hp {
		position: absolute;
		left: -9999px;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}

	/* ── Mobile-Specific Overrides ── */

	@media (max-width: 480px) {
		.info-page {
			padding: 0;
		}

		.page-title {
			margin-bottom: var(--space-md);
		}

		.info-section {
			margin-bottom: var(--space-lg);
		}

		.section-title {
			margin-bottom: var(--space-sm);
		}

		.info-text {
			margin-bottom: var(--space-sm);
		}

		.copyright {
			margin-top: var(--space-lg);
		}
	}

	/* ── Desktop (≥1024px) ── */

	@media (min-width: 1024px) {
		/* Long single-column text shouldn't run the full 880px frame */
		.info-page {
			max-width: 720px;
			margin: 0 auto;
		}
	}
</style>
