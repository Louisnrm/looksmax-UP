const CACHE = 'looksmaxup-v1';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(clients.claim()); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => { if (res.ok && e.request.url.startsWith(self.location.origin)) c.put(e.request, copy); });
      return res;
    }).catch(() => caches.match(e.request).then((r) => r || caches.match('/')))
  );
});
