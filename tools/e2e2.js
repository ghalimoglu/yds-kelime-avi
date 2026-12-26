// Hazır denemeler, seviye testi, takvim, ek kelimeler ve sürüm güncellemesi: node tools/e2e2.js [ekran görüntüsü klasörü]
const { chromium, devices } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), OUT = process.argv[2];
const MIME = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.png': 'image/png', '.webmanifest': 'application/json' };
let patch = null; // sunulan dosyayı değiştirerek yeni sürümü taklit eder
const srv = http.createServer((q, r) => {
  let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(path.join(ROOT, f), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(patch && !e ? patch(f, b) : b); });
});
const ok = m => { ok.n = (ok.n || 0) + 1; console.log('✓', m); };
(async () => {
  await new Promise(r => srv.listen(0, r)); const url = `http://localhost:${srv.address().port}/`;
  const br = await chromium.launch(), ctx = await br.newContext({ ...devices['iPhone 13'], defaultBrowserType: undefined });
  const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  const S = (f, a) => p.evaluate(f, a), txt = () => p.textContent('#app');
  const shot = async n => { if (OUT) { await p.waitForTimeout(400); await p.screenshot({ path: path.join(OUT, n + '.png') }); } };
  const fit = async n => { const w = await S(() => document.documentElement.scrollWidth - innerWidth); assert(w <= 0, n + ' taşma ' + w); };
  const t0 = Date.now(); await p.goto(url); console.log('  açılış', Date.now() - t0, 'ms');
  assert.equal(await S(() => REJECTED.length), 0); assert.equal(await S(() => FIXED.length), 10);
  const bad = await S(() => FIXED.filter(x => { const r = fixedRefs(x.id), c = {}; r.forEach(i => { c[QBY[i].type] = (c[QBY[i].type] || 0) + 1; }); return r.length !== 80 || Logic.YDS.some(([t, k]) => c[t] !== k); }).map(x => x.id)); assert.deepStrictEqual(bad, []);
  assert.equal(await S(() => new Set(FIXED.flatMap(x => fixedRefs(x.id))).size), 800); ok('10 hazır deneme, 800 ayrı soru, dağılım doğru');
  // Kilitli sorular hiçbir yoldan çıkmaz
  const leak = await S(() => { const L = new Set(); const see = r => { const q = getQ(r); if (q && q.exam) L.add(q.id); };
    for (let i = 0; i < 60; i++) { buildTraining(30).forEach(s => s.ref && see(s.ref)); mixRefs(80).forEach(see); levelRefs().forEach(see); Object.keys(TYPE).forEach(t => refsForType(t, 10).forEach(see)); }
    QALL.filter(q => !q.exam).forEach(q => { const r = siblingOf(q.id); if (r) see(r); });
    readingList(); document.querySelectorAll('[data-p]').forEach(b => PASS[b.dataset.p].exam && L.add(b.dataset.p)); home(); return [...L]; }); assert.deepStrictEqual(leak, []); ok('deneme soruları çözülmeden başka yerde görünmüyor');
  // Seviye testi
  await p.click('#plan'); await fit('plan'); await p.click('#lvl'); assert.equal(await S(() => EX.refs.length), 30); assert.equal(await S(() => new Set(EX.refs.map(qid)).size), 30); assert(!(await p.$('.explain')));
  await S(() => { EX.refs.forEach((r, i) => { EX.ans[i] = i % 2 ? viewQ(r, EX.seed).ans : (viewQ(r, EX.seed).ans + 1) % 5; }); examEnd(); });
  assert(/Seviye: Orta/.test(await txt()) && /tahmin/.test(await txt()) && /gerçek YDS puanı değildir/.test(await txt())); await shot('21-seviye'); await p.click('#toplan'); ok('seviye testi: 30 soru, sonuç tahmin olarak sunuluyor');
  // Takvim
  const iso = n => S(k => new Date((today() + k) * 864e5).toISOString().slice(0, 10), n);
  for (const n of [1, 6, 13, 20, 45, 90, 200, 500]) {
    await p.fill('#gdate', await iso(n)); await S(() => document.querySelector('#gdate').dispatchEvent(new Event('change'))); await fit('takvim' + n);
    const pl = await S(() => { const x = buildPlan(); return { left: x.left, w: x.weeks.length, ex: x.weeks.map(w => w.exams.length), sk: x.skipped, tp: x.weeks.flatMap(w => w.topics).length, pd: x.perDay, todo: PLAN_TOPICS().filter(i => !lessonDone(i)).length }; });
    assert.equal(pl.left, n); assert.equal(pl.ex.reduce((a, b) => a + b, 0) + pl.sk, 10); assert(Math.max(...pl.ex) <= 2); assert.equal(pl.tp, pl.todo); if (n >= 45) assert.equal(pl.sk, 0); if (n <= 14) assert.equal(pl.pd, 0); if (n === 90) { await shot('22-takvim'); console.log('  90 gün:', JSON.stringify(pl)); }
  }
  await p.fill('#gdate', await iso(90)); await S(() => document.querySelector('#gdate').dispatchEvent(new Event('change'))); await p.click('#apply'); assert(await S(() => S.set.minutes === 45 && S.newPerDay >= 3)); await p.reload(); assert(/Sınava 90 gün/.test(await txt())); await shot('23-ana'); ok('takvim: 1–500 gün, 10 deneme ve bütün konular dağıtılıyor, tempo uygulanıyor');
  // Hazır deneme akışı
  await S('examHome()'); await fit('denemeler'); await shot('24-denemeler'); await p.click('[data-fx="ex01"]'); await p.click('.modal [data-a="1"]'); assert.equal(await S(() => EX.refs.length), 80); await shot('25-ex01');
  for (let i = 0; i < 80; i += 9) { await S(k => { exLeave(); EX.i = k; examScreen(); }, i); await fit('soru ' + i); }
  await p.reload(); await S('examHome()'); await p.click('[data-fx="ex01"]'); assert(await p.$('#cont')); await p.click('#cont'); assert.equal(await S(() => EX.i), 72);
  await S(() => { EX.refs.forEach((r, i) => { EX.ans[i] = i < 71 ? viewQ(r, EX.seed).ans : (viewQ(r, EX.seed).ans + 1) % 5; }); examEnd(); }); assert(/88,75 puan/.test(await txt()) && /Hedef bölgesindesin/.test(await txt()));
  assert(await S(() => usable(QBY['ex01-rd-1-1']) && !usable(QBY['ex02-rd-1-1']))); await S('examHome()'); assert(/71\/80 doğru/.test(await txt())); ok('hazır deneme: yarım kalınca sürüyor, 71 doğru = 88,75; çözülünce sorular antrenmana açılıyor');
  await p.click('[data-fx="ex01"]'); assert(/daha önce çözdün/.test(await p.textContent('.modal'))); await p.click('.modal [data-a="0"]');
  // Ek kelimeler
  const w = await S(() => { const n = WORDS.filter(x => x.dis); const bad = n.filter(x => { const q = wordQ(makeWordRef(x)); return !q || new Set(q.options).size !== 5 || !q.tr; }).map(x => x.en); return { all: WORDS.length, u: new Set(WORDS.map(x => x.en)).size, bad, old: WORDS.filter(x => !x.dis).some(x => distractors(x, 4).some(y => y.dis)) }; });
  assert.deepStrictEqual([w.bad, w.old, w.all === w.u], [[], false, true]); assert(w.all >= 1500); ok(w.all + ' kelime, ek kelimelerin seçenekleri sağlam');
  const L = await S(() => Object.keys(LESSONS).map(i => { lessonScreen(i); return [i, document.documentElement.scrollWidth - innerWidth, LESSONS[i].sections.length]; })); assert.deepStrictEqual(L.filter(x => x[1] > 0), []); ok('derinleştirilmiş 31 ders taşmadan açılıyor');
  await S(() => { S = normalize(JSON.parse(JSON.stringify(Object.assign({}, S, { goal: { date: 'x' }, doneEx: [1], custom: [{ en: 'increase', tr: 'x' }] })))); home(); }); assert(await S(() => S.goal === null && !S.custom.length)); ok('hasarlı takvim kaydı açılışı bozmuyor');
  // Konfeti: ekran yüksekliği animasyon sırasında kısalsa da iz bırakmaz
  await p.setViewportSize({ width: 390, height: 844 }); await S(() => confetti()); await p.waitForTimeout(150); await p.setViewportSize({ width: 390, height: 760 });
  const inked = () => S(() => { const c = $('#confetti'); if (!c.width) return 0; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; });
  const ink = await inked(); assert(ink > 0 && ink < 140 * 11 * 6 * 9 * 1.2, 'iz ' + ink); await p.waitForFunction(() => getComputedStyle($('#confetti')).display === 'none', null, { timeout: 15000 }); assert.equal(await inked(), 0); ok('konfeti bitince tamamen siliniyor');
  // Sürüm güncellemesi: sayfa yeni sürüme tek seferde geçer
  await p.goto(url); await S(() => navigator.serviceWorker.ready.then(() => 1)); await p.waitForFunction(() => navigator.serviceWorker.controller);
  const xp = await S(() => S.xp); patch = (f, b) => f === '/sw.js' ? b.toString().replace(/yds-avi-\w+/, 'yds-avi-test2') : f === '/app.js' ? b + '\nwindow.VTEST = 2;' : b;
  await p.reload(); await p.waitForFunction(() => window.VTEST === 2 && document.querySelector('#go'), null, { timeout: 15000 }); assert.equal(await S(() => S.xp), xp); await ctx.setOffline(true); await p.reload(); assert.equal(await S(() => window.VTEST), 2); ok('yeni sürüm kendiliğinden geliyor, ilerleme duruyor, çevrimdışı açılıyor');
  assert.deepStrictEqual(errs, []); console.log(`\n${ok.n} kontrol geçti`); await br.close(); srv.close();
})().catch(e => { console.error('✗', e); process.exit(1); });
