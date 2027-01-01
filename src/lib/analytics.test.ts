import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('analytics', () => {
	let analytics: typeof import('./analytics');
	let calls: string[];

	const fathom = {
		trackEvent: (name: string) => void calls.push(name)
	};
	const scriptArrives = () => vi.stubGlobal('window', { fathom });

	beforeEach(async () => {
		calls = [];
		vi.useFakeTimers();
		vi.stubGlobal('window', {});
		vi.resetModules(); // each test starts with an empty queue
		analytics = await import('./analytics');
	});

	afterEach(() => {
		vi.useRealTimers();
		vi.unstubAllGlobals();
	});

	it('sends straight away once the script is there', () => {
		scriptArrives();
		analytics.trackEvent('help_view');
		analytics.trackEvent('scamopedia: search');
		expect(calls).toEqual(['help_view', 'scamopedia: search']);
	});

	// Regression: events sent before the script loaded were lost, so landing straight
	// on an article never counted as reading it.
	it('holds early calls until the script loads, in order', () => {
		analytics.trackEvent('help_view');
		analytics.trackEvent('scamopedia: search');
		vi.advanceTimersByTime(3000);
		expect(calls).toEqual([]);

		scriptArrives();
		vi.advanceTimersByTime(200);
		expect(calls).toEqual(['help_view', 'scamopedia: search']);
	});

	it('sends waiting calls before a newer one', () => {
		analytics.trackEvent('first');
		scriptArrives();
		analytics.trackEvent('second');
		vi.advanceTimersByTime(1000);
		expect(calls).toEqual(['first', 'second']);
	});

	it('stops checking when the script never loads', () => {
		analytics.trackEvent('help_view');
		vi.advanceTimersByTime(20_000);
		expect(vi.getTimerCount()).toBe(0);
		analytics.trackEvent('another');
		expect(vi.getTimerCount()).toBe(0);
	});

	it('does nothing while pages are prerendered', () => {
		vi.stubGlobal('window', undefined);
		expect(() => analytics.trackEvent('help_view')).not.toThrow();
		expect(vi.getTimerCount()).toBe(0);
	});
});

describe('the Fathom script tag', () => {
	const layout = readFileSync(new URL('../routes/+layout.svelte', import.meta.url), 'utf8');
	const tag = layout.match(/<script src="https:\/\/cdn\.usefathom\.com[^>]*>/)?.[0] ?? '';

	// Regression: with page views sent by hand, Fathom never got the time spent on a page
	// that was left by following a link inside the app.
	it('lets Fathom follow page changes, and nothing else counts them', () => {
		expect(tag).toContain('data-spa="auto"');
		expect(tag).not.toContain('data-auto');
		expect(layout).not.toContain('trackPageview');
	});

	// Regression: views were counted for the page being left.
	it('uses the address bar, not the canonical link', () => {
		expect(tag).toContain('data-canonical="false"');
	});
});
