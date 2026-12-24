const CACHE = 'pdf-toolkit-v17';
const CORE = ['./', './index.html', './manifest.json', './icon17-192.png', './icon17-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const save = res => {
    if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  };
  // Own files: always ask the server first, so an old version is not shown. Cache is the offline fallback.
  if (new URL(req.url).origin === location.origin) {
    e.respondWith(fetch(req.url, {cache: 'no-store'}).then(res => res.ok ? save(res) : res)
      .catch(() => caches.match(req).then(h => h || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
    return;
  }
  // Libraries and language data: cache first
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(save)));
});
