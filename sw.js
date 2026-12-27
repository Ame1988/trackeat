// Bei jeder Änderung an der App die Nummer erhöhen, sonst bleibt auf dem iPhone die alte Version
const CACHE = 'trackeat-3';
const FILES = ['./', 'app.js', 'logic.js', 'basics.js', 'style.css', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('trackeat-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const scanner = e.request.url.startsWith('https://cdn.jsdelivr.net/');
  if (e.request.method !== 'GET' || (!scanner && !e.request.url.startsWith(self.registration.scope))) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    const r = await fetch(e.request);
    if (scanner && r.ok) e.waitUntil(c.put(e.request, r.clone()));
    return r;
  }));
});
