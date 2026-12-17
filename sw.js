// オフラインでも開けるように、アプリのファイルを端末に保存しておく
const CACHE = 'kantan-timecard-v1.0.2';
const FILES = ['./', 'index.html', 'help.html', 'app.js', 'manifest.json', 'icon.svg', 'icon-192.png', 'icon-512.png', 'vendor/xlsx.full.min.js', 'fonts/dotgothic16-latin.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// ネットにつながるときは最新版を使い、つながらないときは保存したファイルを使う
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
