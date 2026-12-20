// Served at /sw.js on learn.phishfoe.com and www.phishfoe.com, which redirect to phishfoe.com.
// Replaces the service worker installed on that hostname, clears its caches,
// unregisters itself, and sends open tabs to the same page on phishfoe.com.
// Tabs from the old learn.phishfoe.com address also get the "PhishFoe has moved" notice.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
	event.waitUntil(
		(async () => {
			const names = await caches.keys();
			await Promise.all(names.map((n) => caches.delete(n)));
			await self.registration.unregister();
			const fromOldName = self.location.hostname === 'learn.phishfoe.com';
			const windows = await self.clients.matchAll({ type: 'window' });
			for (const client of windows) {
				const path = new URL(client.url).pathname;
				client.navigate('https://phishfoe.com' + path + (fromOldName ? '?moved=1' : ''));
			}
		})()
	);
});
// No fetch handler: every request goes straight to the network (and the redirect).
