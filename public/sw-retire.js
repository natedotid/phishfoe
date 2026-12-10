// Served at learn.phishfoe.com/sw.js after the move to phishfoe.com.
// Replaces the old PhishFoe Learn service worker, clears its caches,
// unregisters itself, and sends open tabs to the same page on phishfoe.com.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
	event.waitUntil(
		(async () => {
			const names = await caches.keys();
			await Promise.all(names.map((n) => caches.delete(n)));
			await self.registration.unregister();
			const windows = await self.clients.matchAll({ type: 'window' });
			for (const client of windows) {
				const path = new URL(client.url).pathname;
				client.navigate('https://phishfoe.com' + path + '?moved=1');
			}
		})()
	);
});
// No fetch handler: every request goes straight to the network (and the redirect).
