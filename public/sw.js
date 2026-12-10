/**
 * PhishFoe Service Worker
 * - Cache-first for static assets (images, CSS, JS, fonts)
 * - Network-first for same-origin navigation requests (every route),
 *   with an offline fallback to the cached route or the cached home page
 * - Only caches 200 OK responses
 * - Bounds cache growth by deleting oversized caches on activation
 */

// __SW_VERSION_INJECT__: replaced by build with timestamped cache name
const CACHE_NAME = 'pflearn-v1';

// Install: skip waiting so new SW activates immediately
self.addEventListener('install', (_event) => {
  self.skipWaiting();
});

// Activate: clean up old caches and bound cache size
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      // Delete caches from older SW versions
      const deletions = cacheNames
        .filter((name) => name !== CACHE_NAME)
        .map((name) => caches.delete(name));

      return Promise.all(deletions).then(() => {
        // Guard: if our cache ballooned, delete it so it rebuilds fresh
        if (cacheNames.includes(CACHE_NAME)) {
          return caches.open(CACHE_NAME).then((cache) => {
            return cache.keys().then((urls) => {
              if (urls.length > 200) {
                console.log('[SW] Cache exceeded entry limit, clearing');
                return caches.delete(CACHE_NAME);
              }
              return Promise.resolve();
            });
          });
        }
        return Promise.resolve();
      }).then(() => self.clients.claim());
    })
  );
});

// Fetch: route requests to appropriate strategy
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Never intercept analytics / CDN requests. Let them go straight to network
  if (url.hostname === 'cdn.usefathom.com' || url.hostname === 'usefathom.com') return;

  // ── Static assets (images, CSS, JS, fonts): Cache-first ──
  if (
    event.request.destination === 'image' ||
    event.request.destination === 'style' ||
    event.request.destination === 'script' ||
    event.request.destination === 'font'
  ) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          if (!response.ok) return response;
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        });
      })
    );
    return;
  }

  // ── Same-origin navigations: Network-first, fallback to cache ──
  // Matches every route (/, /quiz, /scamopedia, entry pages, /stats,
  // /settings) so each page is cached as it is visited and works offline.
  if (url.origin === self.location.origin && event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() =>
          // Offline: the cached copy of this route, else the cached home page
          caches.match(event.request).then((cached) => cached || caches.match('/'))
        )
    );
    return;
  }

  // ── Everything else: network only, no caching ──
});
