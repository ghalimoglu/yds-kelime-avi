#!/usr/bin/env node
// index.html'den dosya listesini ve içerik özetini çıkarıp sw.js yazar. Her değişiklikten sonra: node tools/build-sw.js   (--check: güncel mi?)
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto'), ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const files = ['index.html', ...new Set([...html.matchAll(/(?:src|href)="([^":]+)"/g)].map(m => m[1])), 'icons/icon-512.png'].filter((f, i, a) => a.indexOf(f) === i);
const h = crypto.createHash('sha256'); files.forEach(f => h.update(f).update(fs.readFileSync(path.join(ROOT, f))));
const out = `// tools/build-sw.js üretir; elle değiştirme
const CACHE = 'yds-avi-${h.digest('hex').slice(0, 10)}';
const FILES = ${JSON.stringify(['./', ...files.map(f => './' + f)])};
const PATHS = new Set(FILES.map(f => new URL(f, location).pathname));
// Sürüm ya tümüyle iner ya hiç: eski ve yeni dosyalar karışmaz
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('yds-avi') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Uygulama dosyaları önbellekten (hızlı ve çevrimdışı); diğer sayfalara karışmaz
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !PATHS.has(u.pathname)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(u.pathname)).then(r => r || fetch(e.request)));
});
`;
const sw = path.join(ROOT, 'sw.js');
if (process.argv.includes('--check')) { const ok = fs.readFileSync(sw, 'utf8') === out; console.log(ok ? 'sw.js güncel' : 'sw.js eski: node tools/build-sw.js'); process.exit(ok ? 0 : 1); }
fs.writeFileSync(sw, out); console.log(files.length, 'dosya');
