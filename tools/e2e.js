// Uçtan uca test: node tools/e2e.js [ekran görüntüsü klasörü]  (Playwright gerekir)
const { chromium, devices } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), OUT = process.argv[2];
const MIME = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => {
  let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(b); });
});
const results = []; const ok = m => { results.push(m); console.log('✓', m); };
(async () => {
  await new Promise(r => srv.listen(0, r)); const URL_ = `http://localhost:${srv.address().port}/`;
  const br = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
  const ctx = await br.newContext({ ...devices['iPhone 13'], defaultBrowserType: undefined, permissions: ['microphone'] });
  const p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text() + ' ' + (m.location().url || '')));
  const T0 = new Date('2027-01-04T19:00:00'); await p.clock.install({ time: T0 });
  const shot = async n => { if (OUT) { await p.clock.runFor(700); await p.screenshot({ path: path.join(OUT, n + '.png') }); } };
  const S = (f, a) => p.evaluate(f, a);
  const noOverflow = async n => { const w = await S(() => document.documentElement.scrollWidth - innerWidth); assert(w <= 0, `${n}: yatay taşma ${w}px`); };
  const small = async n => { const b = await S(() => [...document.querySelectorAll('#app button')].filter(x => x.offsetParent && x.getBoundingClientRect().height < 34).map(x => x.textContent.slice(0, 20))); assert(!b.length, `${n}: küçük düğmeler ${b}`); };

  // 1) eski kayıt geçişi
  const day = Math.floor((T0.getTime() - T0.getTimezoneOffset() * 60000) / 864e5);
  const old = { words: { increase: { b: 4, due: day - 1, c: 6, w: 1, seen: true, lt: day - 8 }, reduce: { b: 1, due: day, c: 1, w: 2, seen: true, lt: day - 1 }, mitigate: { b: 2, due: day + 2, c: 2, w: 0, seen: true, lt: day } }, xp: 512, streak: 9, lastDay: day - 1, best: 17, newPerDay: 8, sound: false, totalSessions: 11 };
  await p.goto(URL_ + 'icons/icon-192.png'); await S(o => localStorage.setItem('yds_avi_v1', o)).catch(() => {});
  await p.evaluate(o => localStorage.setItem('yds_avi_v1', JSON.stringify(o)), old);
  await p.goto(URL_);
  let s = await S(() => JSON.parse(localStorage.yds_avi_v1));
  assert.deepStrictEqual(s.words, old.words); for (const k of ['xp', 'streak', 'best', 'newPerDay', 'totalSessions', 'sound']) assert.equal(s[k], old[k]);
  assert.deepStrictEqual(JSON.parse(await S(() => localStorage.yds_avi_v1_yedek_v1)), old); ok('eski ilerleme aynen korundu, yedek alındı');
  assert.equal(await S(() => WORDS.length), 1545); assert.equal(await S(() => REJECTED.length), 0); ok('1545 kelime, reddedilen soru yok');
  await shot('01-ana');

  // 2) bütün ekranlar
  for (const w of [390, 320]) {
    await p.setViewportSize({ width: w, height: 700 });
    for (const f of ['home', 'wordHome', 'grammarHome', 'typeHome', 'labHome', 'examHome', 'progressHome', 'settings', 'readingList', 'savedScreen']) { await S(`${f}()`); await noOverflow(f + w); await small(f); }
    for (const l of await S(() => Object.keys(LESSONS))) { await S(`lessonScreen('${l}')`); await noOverflow(l + w); assert(await S(() => app.querySelectorAll('.card').length) > 2); }
  }
  await p.setViewportSize({ width: 390, height: 664 });
  assert.equal(await S(() => Object.keys(TOPIC).filter(t => !LESSONS[t] || QALL.filter(q => q.topic === t).length < 5).length + Object.keys(TYPE).filter(t => !LESSONS[t]).length), 0);
  ok('20 konu + 11 soru tipi dolu; 390 ve 320 px’te taşma yok');
  await S('home()'); for (const g of ['w', 'g', 'y', 'l', 'e', 'p']) { await p.click(`[data-go="${g}"]`); assert(!(await p.$('[data-go]'))); await S('home()'); }
  await S("lessonScreen('conditionals')"); await shot('02-ders'); await S('home()');

  // Bir oturum adımını oyna
  const step = async (right) => {
    const st = await S(() => { const x = RUN.steps[RUN.i]; return { t: x.t, kind: x.kind, picked: x.pick !== undefined }; });
    if (st.t === 'q') {
      const a = await S(() => viewQ(RUN.steps[RUN.i].ref, RUN.seed).ans);
      if (!st.picked) await p.click(`.opt[data-k="${right ? a : (a + 1) % 5}"]`);
      const x = await p.textContent('.explain'); assert(/Neden/.test(x) && /Diğer seçenekler/.test(x) && /Türkçesi/.test(x), 'açıklama eksik: ' + x.slice(0, 200));
      assert.equal(await S(() => app.querySelectorAll('.ex-b li').length), 4);
    } else if (st.t === 'word') {
      if (await p.$('#open')) { await p.click('#open'); await p.click(right ? '#yes' : '#no'); return st; }
      const id = await S(() => RUN.steps[RUN.i].id);
      if (!st.picked) await S(([id, r]) => [...app.querySelectorAll('.opt[data-id]')].find(b => (b.dataset.id === id) === r).click(), [id, right]);
    } else if (st.t === 'new') { await p.click(right ? '#knew' : '#new'); return st; }
    if (await p.$('#next')) await p.click('#next'); return st;
  };

  // 3) günlük antrenman, yarım bırakma
  await S("home()"); await p.click('#go');
  const plan = await S(() => RUN.steps.map(x => x.t + '|' + x.seg)); console.log('  plan:', plan.join(', '));
  assert(plan[0].includes('Tekrar') && plan.some(x => x.includes('Yeni')) && plan.some(x => x.includes('Mini')));
  assert.equal(plan.filter(x => x.startsWith('new')).length, 8, 'ayarlı yeni kelime sayısı');
  await shot('03-antrenman'); for (let i = 0; i < 4; i++) await step(true);
  const at = await S(() => RUN.i); await p.reload(); assert.equal(await S(() => S.resume.i), at); await p.click('#go'); assert.equal(await S(() => RUN.i), at); ok('yarım kalan antrenman aynı adımdan sürdü');
  let q = 0; const wrongIds = [];
  while (await S(() => !!RUN)) {
    const isQ = await S(() => RUN.steps[RUN.i].t === 'q');
    if (isQ && q === 0) { // cevap verip çıkınca ikinci kez puanlanmaz
      wrongIds.push(await S(() => qid(RUN.steps[RUN.i].ref))); const a = await S(() => viewQ(RUN.steps[RUN.i].ref, RUN.seed).ans); await p.click(`.opt[data-k="${(a + 1) % 5}"]`); await shot('04-aciklama');
      const n = await S(() => RUN.res.length); await p.click('#sv'); await p.reload(); await p.click('#go'); assert.equal(await S(() => RUN.res.length), n); assert(await p.$('.explain')); await p.click('#next'); q++; continue;
    }
    await step(true); if (isQ) q++;
  }
  s = await S(() => JSON.parse(localStorage.yds_avi_v1)); assert.equal(s.streak, 10); assert.equal(s.saved.length, 1); assert(s.xp > 512); await shot('05-sonuc'); ok(`günlük antrenman bitti (${q} test sorusu), seri 9 → 10, soru kaydedildi`);

  // 4) ertesi gün: yanlışın kuralı başka örnekle gelir
  await p.clock.setSystemTime(new Date(T0.getTime() + 864e5)); await p.reload();
  if (!wrongIds[0].startsWith('w:')) {
    assert((await S(() => dueErrors())).includes(wrongIds[0]));
    const r = await S(() => buildTraining().find(x => x.f)); assert(r && r.ref !== r.f); ok(`ertesi gün ${r.f} yerine benzeri ${r.ref} soruldu`);
  } else ok('yanlış kelime sorusu kelime tekrarına girdi');
  assert(await S(() => buildTraining().some(x => x.t === 'lesson'))); ok('ikinci gün konu anlatımı geldi (dönüşüm)');
  // zayıf konu ağırlığı
  const ratio = await S(() => { const b = JSON.stringify(S); for (const t of Object.keys(TYPE)) S.types[t] = { n: 20, c: 18, last: today(), r: Array(20).fill(1) }; S.types.restate = { n: 20, c: 4, last: today(), r: Array(20).fill(0) }; let n = 0; for (let i = 0; i < 200; i++) if (wpick(Object.keys(TYPE), S.types) === 'restate') n++; S = normalize(JSON.parse(b)); return n / 200; });
  assert(ratio > .5); ok(`zayıf soru tipi %${Math.round(ratio * 100)} olasılıkla seçiliyor (11 tip arasında)`);
  const mins = await S(() => [5, 10, 20].map(m => buildTraining(m).filter(x => /Mini/.test(x.seg)).length)); assert(mins[0] < mins[2]); ok('süre ayarı test uzunluğunu değiştiriyor: ' + mins.join('/'));

  // günlük kota: ikinci turda yeniden yeni kelime gelmez; yeni kelimenin ilk tekrarı ertesi gün
  await S(() => { const b = JSON.stringify(S); S.newDay = null; S.set.learn = 'word'; const n = newWordIds(freshCount()); n.forEach(i => { introduce(i, false); grade(i, true, 3000); }); window.Q = [n.length, newLeft(), n.every(i => S.words[i].due === today() + 1)]; S = normalize(JSON.parse(b)); });
  assert.deepStrictEqual(await S(() => Q), [8, 0, true]); ok('günlük yeni kelime sınırı ve ertesi gün tekrarı');
  // 5) denemeler
  await S(() => { S.resume = null; examHome(); }); await p.click('[data-ex="10"]'); assert(!(await p.$('.explain')) && !(await p.$('.tip')));
  await p.click('.opt[data-k="2"]'); assert(!(await p.$('.okf')) && !(await p.$('.badf'))); await p.click('#flag'); await p.click('#nx'); await p.clock.runFor(5000); await p.reload();
  assert.equal(await S(() => S.exam.i), 1); await S('examHome()'); await p.click('#cont'); await p.click('#map'); await shot('06-soru-haritasi'); await p.click('#fin'); await p.click('.modal [data-a="1"]');
  assert(/puanına çevrilmez/.test(await p.textContent('#app'))); ok('10’luk deneme: ipucu yok, yarım kalınca sürdü, puan gibi sunulmadı');
  await S('examHome()'); await p.click('[data-ex="80"]'); const d = await S(() => { const c = {}; S.exam.refs.forEach(r => { const t = getQ(r).type; c[t] = (c[t] || 0) + 1; }); return { c, u: new Set(S.exam.refs.map(qid)).size, left: S.exam.left }; });
  assert.deepStrictEqual(d.c, Object.fromEntries(await S(() => Logic.YDS))); assert.equal(d.u, 80); assert(d.left > 10790);
  await S(() => EX.refs.forEach((r, i) => { const a = viewQ(r, EX.seed).ans; EX.ans[i] = i < 68 ? a : (a + 1) % 5; })); await S('examEnd()');
  const rep = await p.textContent('#app'); assert(/85 puan/.test(rep) && /68/.test(rep) && /Hata analizi \(12\)/.test(rep) && /çalışma planı/.test(rep)); await p.click('details.err summary'); await p.waitForSelector('details.err .ex-b'); await shot('07-deneme-sonucu'); ok('80 soru/180 dk: dağılım doğru, 68 doğru = 85 puan, analiz ve plan oluştu');
  await S(() => { examHome(); }); await p.click('[data-ex="10"]'); await S(() => { EX.left = 1; }); await p.clock.runFor(3000); assert(/Deneme sonucu/.test(await p.textContent('#app'))); ok('süre dolunca deneme kendiliğinden bitti');
  await S('examHome()'); await p.selectOption('#tsel', 'conditionals'); await p.click('#tgo'); assert(await S(() => EX.refs.every(r => getQ(r).topic === 'conditionals'))); await S(() => { EX = null; S.exam = null; clearInterval(exTick); }); ok('konu denemesi');

  // 6) dil laboratuvarı
  const lab = async k => { await S(() => { S.resume = null; labHome(); }); await p.click(`[data-lab="${k}"]`); };
  await lab('listening'); assert(!(await p.textContent('#app')).includes((await S(() => labItems('listening').find(x => x.id === RUN.steps[0].id).text)))); await p.click('.opt'); assert((await p.textContent('#txt')).length > 40); await p.click('#next');
  await lab('dictation'); await p.fill('#in', await S(() => labItems('dictation').find(x => x.id === RUN.steps[0].id).text.split(' ').slice(1).join(' '))); await p.click('#chk'); assert(await p.$('.d-ms')); await shot('08-dikte'); await p.click('#next');
  await lab('tr_en'); await p.fill('#in', await S(() => labItems('tr_en').find(x => x.id === RUN.steps[0].id).refs[1])); await p.click('#chk'); assert(/Doğru çeviri/.test(await p.textContent('.explain h3'))); await shot('09-ceviri'); await p.click('#next'); await p.fill('#in', 'This is wrong'); await p.click('#chk'); assert(await p.$('.badc'));
  await lab('en_tr'); await p.fill('#in', await S(() => labItems('en_tr').find(x => x.id === RUN.steps[0].id).refs[0])); await p.click('#chk'); assert(await p.$('.okc'));
  await lab('shadowing'); await p.click('#rc'); await p.waitForSelector('#rc.live'); await new Promise(r => setTimeout(r, 400)); await p.click('#rc'); await p.waitForSelector('audio'); await p.click('#yes'); assert.equal(await S(() => recURL), null);
  await lab('pron'); await p.click('#next'); await lab('writing'); await p.fill('#in', 'Despite of the cost, renewable energy are useful. It have many benefits for people and the environment. i think goverments should invest in it.'); await p.click('#chk'); assert((await S(() => app.querySelectorAll('.explain mark').length)) >= 3); await shot('10-yazma'); await p.click('#next');
  await S(() => { S.resume = null; readingList(); }); await p.click('[data-p]'); const c0 = await S(() => Object.keys(S.words).length); await p.click('.tw.gl'); assert(await S(() => Object.keys(S.words).length) >= c0); await shot('11-okuma'); await p.click('#next'); assert(await p.$('.opt[data-k]')); ok('dil laboratuvarının 8 modülü; kayıt çıkınca silindi');
  // konuşma tanıma (taklit): izin sorulmadan başlamaz
  await S(() => { S.resume = null; S.set.srOK = false; }); assert.equal(await S(() => typeof srConsent), 'function'); await lab('tr_en'); if (await S(() => !!SR)) { await p.click('#mic'); assert(/Apple ya da Google/.test(await p.textContent('.modal'))); await p.click('.modal [data-a="0"]'); assert.equal(await S(() => sr), null); ok('ses tanıma onaysız başlamıyor'); }

  // sesi olmayan cihaz: metin yazılı gelir; çift dokunuşta mikrofon açık kalmaz
  await S(() => { S.resume = null; RUN = null; const o = speechSynthesis.speak.bind(speechSynthesis); speechSynthesis.speak = u => setTimeout(() => u.onerror && u.onerror({ error: 'synthesis-failed' }), 10); labHome(); }); await p.click('[data-lab="listening"]'); await p.click('#pl'); await p.clock.runFor(100); assert((await p.textContent('#txt')).length > 60); ok('ses yoksa metin gösteriliyor');
  await S(() => { S.resume = null; RUN = null; window.TR = []; const g = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices); navigator.mediaDevices.getUserMedia = async c => { const x = await g(c); TR.push(...x.getTracks()); return x; }; labHome(); });
  await p.click('[data-lab="shadowing"]'); await S(() => { const b = $('#rc'); b.click(); b.click(); }); await p.waitForSelector('#rc.live'); await p.click('#quit'); assert(await S(() => TR.length === 1 && TR.every(t => t.readyState === 'ended'))); ok('ekrandan çıkınca mikrofon kapanıyor');
  // depolama dolu ya da kayıt hasarlı: ilerleme silinmez, uygulama açılır
  const keep = await S(() => JSON.stringify(S));
  for (const bad of [{ resume: {} }, { words: { increase: null }, custom: [null] }, { topics: { tenses: null }, exam: {}, exams: [null], focus: { until: 1e9 }, items: { x: 3 } }]) {
    await p.evaluate(b => { S = normalize(Object.assign({ words: {}, xp: 5 }, b)); home(); progressHome(); examHome(); buildTraining(); wordHome(); }, bad);
  }
  assert.equal(await S(o => { const set = Storage.prototype.setItem; localStorage.setItem(KEY, JSON.stringify(o)); Storage.prototype.setItem = function (k, v) { if (k !== KEY) throw new Error('dolu'); return set.call(this, k, v); }; const x = load().xp; Storage.prototype.setItem = set; return x; }, old), 512);
  await S(k => { S = normalize(JSON.parse(k)); save(); }, keep); ok('hasarlı kayıt ve dolu depolama ilerlemeyi silmiyor');
  // yarım biten denemede açılmamış soru hata sayılmaz
  const bf = await S(() => Object.keys(S.items).length); await S(() => { S.exam = null; examHome(); }); await p.click('[data-ex="20"]'); await p.click('.opt[data-k="0"]'); await S(() => { exLeave(); examEnd(); }); assert(await S(() => Object.keys(S.items).length) <= bf + 1); ok('denemede açılmayan sorular yanlış listesine girmedi');

  // 7) kelime oyunları hâlâ çalışıyor
  await S(() => { S.resume = null; RUN = null; stopClock(); wordHome(); }); for (const m of ['sentence', 'match', 'speed', 'learn']) { await p.click(`[data-mode="${m}"]`); await p.click('#go'); assert(await p.$('.chip, .opt, .flip')); await p.click('#quit'); await p.click('.modal [data-a="1"]'); await S('wordHome()'); }
  await p.click('#daily'); await S(() => { SES = null; wordList('all'); }); assert(await S(() => app.querySelectorAll('.wl').length) === 1545); ok('eski oyunlar ve kelime listesi çalışıyor');
  await S('progressHome()'); await shot('12-ilerleme');

  // 8) yedek al / geri yükle, bozuk kayıt
  await S('settings()'); await p.click('#exp'); const bk = await p.inputValue('.modal textarea'); await p.click('.modal [data-x]'); await S(() => { S.xp = 1; }); await p.click('#imp'); await p.fill('.modal textarea', bk); await p.click('#ld'); await p.click('.modal:last-child [data-a="1"]'); assert.equal(await S(() => S.xp), JSON.parse(bk).xp); ok('yedek alındı ve geri yüklendi');
  // 9) çevrimdışı
  await S(() => navigator.serviceWorker.ready.then(() => 1)); await p.clock.runFor(1000); await p.reload(); await S(() => navigator.serviceWorker.ready.then(() => 1)); await new Promise(r => setTimeout(r, 1200)); await ctx.setOffline(true); await p.reload(); assert(await p.$('[data-go="g"]')); assert.equal(await S(() => REJECTED.length), 0); await ctx.setOffline(false); ok('internet yokken açıldı');
  const real = errs.filter(e => !/ERR_INTERNET_DISCONNECTED|Failed to load resource: net/.test(e)); assert.deepStrictEqual(real, []); ok('konsolda hata yok');
  console.log(`\n${results.length} kontrol geçti`); await br.close(); srv.close();
})().catch(e => { console.error('✗', e); process.exit(1); });
