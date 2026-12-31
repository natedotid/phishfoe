<script lang="ts">
	import CategoryIcon from '$lib/ui/CategoryIcon.svelte';
	import { onMount } from 'svelte';
	import { loadProgress, resetProgress, type UserProgress } from '$lib/db/store';
	import { categories, type CategoryID } from '$lib/scamopedia/entries';
	import { siteUrl, OG_IMAGE, SITE_NAME } from '$lib/site';
	import { clearSession } from '$lib/quiz-session';
	import Toast from '$lib/ui/Toast.svelte';

	let progress = $state<UserProgress | null>(null);
	let storageBlocked = $state(false);
	let accuracy = $state('—');
	let categoryBreakdown = $state<CategoryStat[]>([]);
	let showConfirmReset = $state(false);
	let toast = $state<{ message: string; type: 'success' | 'warning' | 'error' } | null>(null);

	interface CategoryStat {
		categoryId: CategoryID;
		categoryName: string;
		correct: number;
		total: number;
		accuracy: number;
	}

	async function refresh() {
		try {
			progress = await loadProgress();
		} catch {
			storageBlocked = true;
			return;
		}
		if (progress && progress.totalAttempted > 0) {
			accuracy = Math.round((progress.totalCompleted / progress.totalAttempted) * 100) + '%';
		} else {
			accuracy = '—';
		}

		// Load scenarios to map IDs to categories
		const { scenarios } = await import('$lib/scenarios');
		const scenarioMap = new Map(scenarios.map(s => [s.id, s]));

		// Group answers by category
		const catStats = new Map<string, { correct: number; total: number }>();

		for (const log of progress?.scenarioHistory || []) {
			const scenario = scenarioMap.get(log.scenarioId);
			if (!scenario) continue;

			const cat = scenario.category;
			if (!catStats.has(cat)) {
				catStats.set(cat, { correct: 0, total: 0 });
			}
			const entry = catStats.get(cat)!;
			entry.total++;
			if (log.correct) entry.correct++;
		}

		// Build breakdown: only categories with at least one incorrect answer
		categoryBreakdown = [];
		for (const [catId, stats] of catStats.entries()) {
			if (stats.correct === stats.total) continue; // skip perfect categories

			const catInfo = categories.find(c => c.id === catId);
			if (!catInfo) continue;

			categoryBreakdown.push({
				categoryId: catInfo.id,
				categoryName: catInfo.title,
				correct: stats.correct,
				total: stats.total,
				accuracy: Math.round((stats.correct / stats.total) * 100)
			});
		}

		// Sort by worst accuracy first
		categoryBreakdown.sort((a, b) => a.accuracy - b.accuracy);
	}

	onMount(async () => {
		await refresh();
	});

	async function handleReset() {
		showConfirmReset = false;
		try {
			progress = await resetProgress();
		} catch {
			toast = { message: "Your progress couldn't be cleared. Please try again.", type: 'error' };
			return;
		}
		clearSession();
		accuracy = '—';
		categoryBreakdown = [];
		toast = { message: 'Progress cleared. Starting fresh!', type: 'success' };
		setTimeout(() => (toast = null), 3000);
	}
</script>

<svelte:head>
	<title>Your Progress | PhishFoe</title>
	<meta name="description" content="View your scam-spotting progress. See your accuracy, questions answered, and areas to review." />
	<link rel="canonical" href={siteUrl('/stats')} />
	<meta property="og:title" content="Your Progress | PhishFoe" />
	<meta property="og:description" content="View your scam-spotting progress. See your accuracy, questions answered, and areas to review." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={siteUrl('/stats')} />
	<meta property="og:image" content={OG_IMAGE} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Your Progress | PhishFoe" />
	<meta name="twitter:description" content="View your scam-spotting progress. See your accuracy, questions answered, and areas to review." />
	<meta name="twitter:image" content={OG_IMAGE} />
</svelte:head>

<div>
	<header class="text-center">
		<h1>Your Progress</h1>
		<p class="text-muted">How your answers add up so far.</p>
	</header>

	{#if progress}
		<div class="stats-grid mt-lg">
			<div class="stat-card">
				<span class="stat-value">{accuracy}</span>
				<span class="stat-label">Accuracy</span>
			</div>
			<div class="stat-card">
				<span class="stat-value">{progress.totalAttempted}</span>
				<span class="stat-label">Questions</span>
			</div>
		</div>

		{#if categoryBreakdown.length > 0}
			<section class="mt-xl">
				<h2 class="text-md">Areas to Review</h2>
				<p class="text-muted text-sm mb-md">Scam types you've missed at least once. Read about one, or practice just that type.</p>
				<div class="category-list">
					{#each categoryBreakdown as cat}
						<div class="category-review-card">
							<div class="category-review-header">
								<span class="category-review-icon"><CategoryIcon id={cat.categoryId} size={28} /></span>
								<div class="category-review-info">
									<span class="category-review-name">{cat.categoryName}</span>
									<span class="category-review-accuracy">{cat.accuracy}% accuracy ({cat.correct}/{cat.total})</span>
								</div>
							</div>
							<div class="category-review-links">
								<a href="/quiz?topic={cat.categoryId}" class="category-review-link" aria-label="Practice 5 on {cat.categoryName}">Practice 5 →</a>
								<a href="/scamopedia?category={cat.categoryId}" class="category-review-link" aria-label="Read about {cat.categoryName} in the Scamopedia">Read about it →</a>
							</div>
						</div>
					{/each}
				</div>
			</section>
		{:else}
			{#if progress.totalAttempted > 0}
				<section class="mt-xl text-center">
					<div class="empty-state">
						<h2 class="text-md">No Areas to Review</h2>
						<p class="text-muted">You've answered correctly in every category you've tried so far. Keep going to cover more scam types.</p>
					</div>
				</section>
			{:else}
				<section class="mt-xl text-center">
					<div class="empty-state">
						<h2 class="text-md">Ready to Start?</h2>
						<p class="text-muted">Take your first quiz to see your progress here.</p>
						<a href="/quiz" class="btn-start-quiz">Start Quiz</a>
					</div>
				</section>
			{/if}
		{/if}

		<!-- Reset Progress Section -->
		<section class="mt-xl text-center">
			<div class="reset-section">
				{#if showConfirmReset}
					<p class="reset-confirm-text">Are you sure you want to reset all your progress? This cannot be undone.</p>
					<div class="reset-actions">
						<button class="btn-reset-confirm" onclick={handleReset}>Yes, Reset Everything</button>
						<button class="btn-reset-cancel" onclick={() => showConfirmReset = false}>Cancel</button>
					</div>
				{:else}
					<button class="btn-reset" onclick={() => showConfirmReset = true}>
						Reset All Progress
					</button>
				{/if}
			</div>
		</section>
	{:else if storageBlocked}
		<section class="mt-xl text-center">
			<div class="empty-state">
				<h2 class="text-md">Stats Aren't Available</h2>
				<p class="text-muted">This browser isn't letting PhishFoe save anything on this device, so there's no progress to show. The quiz still works.</p>
				<a href="/quiz" class="btn-start-quiz">Start Quiz</a>
			</div>
		</section>
	{:else}
		<div class="flex-center" style="height: 200px;">
			<p>Loading your stats...</p>
		</div>
	{/if}

	{#if toast}
		<Toast message={toast.message} type={toast.type} duration={3000} onclose={() => (toast = null)} />
	{/if}
</div>

<style>
	.text-center { text-align: center; }
	.text-md { font-size: var(--font-base); font-weight: 700; }
	.text-muted { color: var(--color-text-muted); }
	.text-sm { font-size: var(--font-sm); }
	.mt-lg { margin-top: var(--space-lg); }
	.mt-xl { margin-top: var(--space-xl); }
	.mb-md { margin-bottom: var(--space-md); }

	.flex-center {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.category-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	.category-review-card {
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		padding: var(--space-lg);
		box-shadow: var(--shadow-sm);
	}

	.category-review-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0 var(--space-lg);
	}

	.category-review-header {
		display: flex;
		align-items: center;
		gap: var(--space-md);
		margin-bottom: var(--space-sm);
	}

	.category-review-icon {
		display: flex;
		justify-content: center;
		min-width: 40px;
		color: var(--color-primary);
	}

	.category-review-info {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.category-review-name {
		font-weight: 700;
		font-size: var(--font-base);
		color: var(--color-text);
	}

	.category-review-accuracy {
		font-size: var(--font-sm);
		color: var(--color-text-muted);
	}

	.category-review-link {
		font-size: var(--font-sm);
		color: var(--color-primary);
		font-weight: 600;
		display: inline-flex;
		align-items: center;
		min-height: 48px;
	}

	.btn-start-quiz {
		display: inline-block;
		margin-top: var(--space-md);
		background: var(--color-primary);
		color: #fff;
		font-size: var(--font-base);
		font-weight: 600;
		padding: var(--space-sm) var(--space-lg);
		border-radius: var(--radius-full);
		text-decoration: none;
		transition: background-color 0.2s, transform 0.15s;
	}

	.btn-start-quiz:hover {
		background: var(--color-primary-deep);
		transform: translateY(-1px);
	}

	/* Dark mode: the sky-blue primary fill needs near-black text (white fails at 2.1:1). */
	:global([data-theme='dark']) .btn-start-quiz {
		color: #111827;
	}

	:global([data-theme='dark']) .btn-start-quiz:hover {
		background: var(--color-primary-light);
	}

	.empty-state {
		padding: var(--space-xl);
	}


	/* ── Reset Section ── */

	.reset-section {
		padding-top: var(--space-lg);
		border-top: 1px solid var(--color-border);
	}

	.btn-reset {
		background: none;
		border: 2px solid var(--color-danger);
		color: var(--color-danger-text);
		font-size: var(--font-sm);
		font-weight: 600;
		padding: var(--space-sm) var(--space-lg);
		border-radius: var(--radius-md);
		transition: background-color 0.2s;
	}

	.btn-reset:hover {
		background: var(--color-danger-bg);
	}

	.reset-confirm-text {
		color: var(--color-danger);
		font-weight: 600;
		margin-bottom: var(--space-md);
	}

	.reset-actions {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		align-items: center;
	}

	.btn-reset-confirm {
		background: var(--color-danger);
		color: white;
		font-weight: 700;
		font-size: var(--font-base);
		padding: var(--space-md) var(--space-xl);
		border-radius: var(--radius-md);
		width: 100%;
		max-width: 300px;
	}

	.btn-reset-confirm:hover {
		background: var(--color-danger-text);
	}

	/* Dark error fill is bright red: near-black text (white fails at 2.8:1). */
	:global([data-theme='dark']) .btn-reset-confirm,
	:global([data-theme='dark']) .btn-reset-confirm:hover {
		color: #111827;
	}

	.btn-reset-cancel {
		background: none;
		border: none;
		color: var(--color-text-muted);
		font-size: var(--font-sm);
		padding: var(--space-sm) var(--space-md);
	}

	.btn-reset-cancel:hover {
		color: var(--color-text);
	}

	/* ── Mobile-Specific Overrides ── */

	@media (max-width: 480px) {
		.mt-lg {
			margin-top: var(--space-md);
		}

		.mt-xl {
			margin-top: var(--space-lg);
		}

		.empty-state {
			padding: var(--space-md);
		}


		.category-review-card {
			padding: var(--space-md);
		}

		.category-review-icon {
			min-width: 34px;
		}

		.stats-grid {
			gap: var(--space-sm);
		}

		.stat-card {
			padding: var(--space-md);
		}
	}

	/* ── Desktop (≥1024px) ── */

	@media (min-width: 1024px) {
		.category-list {
			display: grid;
			grid-template-columns: repeat(2, 1fr);
			align-items: start;
		}
	}
</style>
