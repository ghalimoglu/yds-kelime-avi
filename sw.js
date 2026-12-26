// tools/build-sw.js üretir; elle değiştirme
const CACHE = 'yds-avi-dc08ae37d9';
const FILES = ["./","./index.html","./icons/apple-touch-icon.png","./icons/icon-192.png","./manifest.webmanifest","./style.css","./words.js","./data/words-tr.js","./data/types0.js","./data/grammar1.js","./data/grammar2.js","./data/vocab.js","./data/types1.js","./data/types2.js","./data/reading.js","./data/lab.js","./data/w2-a-b.js","./data/w2-c.js","./data/w2-d-e.js","./data/w2-f-i.js","./data/w2-j-o.js","./data/w2-p-q.js","./data/w2-s.js","./data/w2-r-z.js","./data/more-g1.js","./data/more-g2.js","./data/more-t.js","./data/pr1.js","./data/pr2.js","./data/pr3.js","./data/pr4.js","./data/ex01.js","./data/ex02.js","./data/ex03.js","./data/ex04.js","./data/ex05.js","./data/ex06.js","./data/ex07.js","./data/ex08.js","./data/ex09.js","./data/ex10.js","./logic.js","./app.js","./bank.js","./train.js","./exam.js","./plan.js","./lab.js","./main.js","./icons/icon-512.png"];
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
