/**
 * Fathom analytics helpers.
 * +layout.svelte adds the Fathom script only when VITE_FATHOM_SITE_ID is set at build time.
 * The script counts page views and time on page by itself; this file is only for named actions.
 *
 * The script loads separately from the app, often after the first page is ready. Events sent
 * before then wait in a queue. If the script never arrives (blocked, offline, or not part of
 * the build), the queue is dropped.
 */

interface Fathom {
	trackEvent: (eventName: string) => void;
}

declare global {
	interface Window {
		fathom?: Fathom;
	}
}

const CHECK_EVERY_MS = 100;
const GIVE_UP_AFTER_MS = 15_000;

let waiting: ((fathom: Fathom) => void)[] = [];
let checking = false;
let gaveUp = false;

function whenReady(call: (fathom: Fathom) => void): void {
	if (typeof window === 'undefined') return; // prerendering
	if (window.fathom) {
		flush(window.fathom); // keeps the order if earlier calls are still waiting
		call(window.fathom);
		return;
	}
	if (gaveUp) return;
	waiting.push(call);
	if (checking) return;

	checking = true;
	const started = Date.now();
	const timer = setInterval(() => {
		if (window.fathom) {
			flush(window.fathom);
		} else if (Date.now() - started >= GIVE_UP_AFTER_MS) {
			gaveUp = true;
			waiting = [];
		} else {
			return;
		}
		checking = false;
		clearInterval(timer);
	}, CHECK_EVERY_MS);
}

function flush(fathom: Fathom): void {
	const calls = waiting;
	waiting = [];
	for (const call of calls) call(fathom);
}

/** Count a named action. Names are fixed strings and IDs from the code, never typed text. */
export function trackEvent(eventName: string): void {
	whenReady((fathom) => fathom.trackEvent(eventName));
}
