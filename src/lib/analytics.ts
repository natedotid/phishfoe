/**
 * Fathom analytics helpers.
 * +layout.svelte adds the Fathom script (with data-spa="auto") only when VITE_FATHOM_SITE_ID is set at build time,
 * so `fathom` is available on `window` in those builds.
 * Pageviews are tracked automatically by the Fathom script: no manual tracking needed.
 * We wrap event tracking here so calls are safe (no build-time errors, no crashes if the script hasn't loaded yet).
 */

declare global {
  interface Window {
    fathom?: {
      trackEvent: (eventName: string) => void;
    };
  }
}

/** Send a Fathom event. No-op if Fathom isn't loaded yet (e.g. during prerendering, or before the script initializes). */
export function trackEvent(eventName: string): void {
  if (typeof window === 'undefined' || !window.fathom) return;
  window.fathom.trackEvent(eventName);
}
