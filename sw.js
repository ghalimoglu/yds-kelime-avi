const CACHE = 'yds-avi-v3';
const FILES = ['./', './index.html', './style.css', './words.js', './manifest.webmanifest',
  ...['logic', 'app', 'bank', 'train', 'exam', 'lab', 'main'].map(f => `./${f}.js`),
  ...['words-tr', 'types0', 'grammar1', 'grammar2', 'vocab', 'types1', 'types2', 'reading', 'lab'].map(f => `./data/${f}.js`),
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('yds-avi') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Önce ağ, olmazsa (ya da 4 sn'de gelmezse) önbellek. Diğer sayfalara (fizik-yarisma) karışmaz.
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/fizik-yarisma/')) return;
  const net = fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  });
  const cached = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(Promise.race([net, new Promise((_, no) => setTimeout(no, 4000))])
    .catch(() => cached().then(r => r || net)));
});
