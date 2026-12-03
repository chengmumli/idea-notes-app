// offline app shell: serve from cache, refresh in the background
const C = 'idea-notes-v3';
const FILES = ['./', './index.html', './manifest.webmanifest', './jszip.min.js', './icon-180.png', './icon-192.png', './icon-512.png',
  './meyy/', './meyy/index.html', './meyy/manifest.webmanifest', './meyy/icon-180.png', './meyy/icon-192.png', './meyy/icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).pathname.endsWith('/version.json')) return; // always ask the network
  e.respondWith(caches.open(C).then(async (c) => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then((r) => { if (r.ok && new URL(e.request.url).origin === location.origin) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
