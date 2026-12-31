import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('analytics', () => {
	let analytics: typeof import('./analytics');
	let calls: string[];

	const fathom = {
		trackEvent: (name: string) => void calls.push(name),
		trackPageview: ({ url }: { url: string }) => void calls.push(url)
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
		analytics.trackPageview('/help');
		expect(calls).toEqual(['help_view', 'https://phishfoe.com/help']);
	});

	// Regression: events sent before the script loaded were lost, so landing straight
	// on an article never counted as reading it.
	it('holds early calls until the script loads, in order', () => {
		analytics.trackEvent('help_view');
		analytics.trackPageview('/help');
		vi.advanceTimersByTime(3000);
		expect(calls).toEqual([]);

		scriptArrives();
		vi.advanceTimersByTime(200);
		expect(calls).toEqual(['help_view', 'https://phishfoe.com/help']);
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
