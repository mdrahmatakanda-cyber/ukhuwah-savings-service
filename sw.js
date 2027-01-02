const CACHE = 'ukhuwah-v23';
const ASSETS = ['./', 'index.html', 'style.css', 'app.js', 'config.js',
  'manifest.webmanifest','solaiman-lipi.woff2','solaiman-lipi-bold.woff2', 'icon-192.png', 'icon-512.png', 'icon-maskable.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // API সবসময় নেটওয়ার্কে
  e.respondWith(
    caches.match(e.request).then(async hit => {
      if(!hit&&e.request.mode==='navigate')hit=await caches.match('index.html');
      const net = fetch(e.request).then(res => {
        if (res.ok) caches.open(CACHE).then(c => c.put(e.request, res.clone()));
        return res;
      }).catch(() => hit);
      return hit || net;
    }));
});
