'use strict';
/* Denemeler: süre, işaretleme, kaldığı yerden devam, sonda analiz. Sınav sırasında ipucu yok. */
let EX = null, exTick = null, exShown = 0, exLast = 0;
const PASS_RIGHT = 68, GOAL = '70–72';
function mixRefs(n) { // YDS dağılımına orantılı karma
  const tot = 80, used = new Set(); let plan = Logic.YDS.map(([t, k]) => [t, k / tot * n]);
  const cnt = plan.map(([t, x]) => [t, Math.floor(x), x % 1]); let rest = n - cnt.reduce((a, c) => a + c[1], 0);
  cnt.slice().sort((a, b) => b[2] + Math.random() * .2 - a[2] - Math.random() * .2).slice(0, rest).forEach(c => c[1]++);
  return cnt.flatMap(([t, k]) => { const r = k ? refsForType(t, k, used) : []; r.forEach(x => used.add(qid(x))); return r; });
}
function topicOptions() {
  return Object.keys(TYPE).map(i => [i, TYPE[i][0]]).concat(Object.keys(TOPIC).filter(i => QALL.some(q => q.topic === i)).map(i => [i, TOPIC[i][0]]));
}
function examHome() {
  const e = S.exam;
  page('exam', `<h1>Denemeler</h1>
    ${e ? `<div class="card hero"><h2>Yarım kalan deneme</h2><p>${esc(e.title)} · ${Object.keys(e.ans).length}/${e.refs.length} cevaplandı · ${mmss(e.left)} kaldı</p><button class="big" id="cont">Devam et</button><button class="link" id="drop">Denemeyi sil</button></div>` : ''}
    <div class="card"><h3>85 hedefi</h3><p>Tam denemede her doğru <b>1,25 puan</b>, yanlış doğruyu götürmez. <b>85 puan = ${PASS_RIGHT} doğru.</b> Sınavda pay kalsın diye denemelerde <b>${GOAL} doğru</b> hedefle.</p></div>
    ${FIXED.length ? `<div class="card"><h3>Tam YDS denemeleri</h3><p class="small mute">80 soru, 180 dakika. Soruları başka hiçbir yerde çıkmaz; denemede hepsini ilk kez görürsün. Çözünce günlük antrenmana katılırlar.</p><div class="list">${FIXED.map(x => { const d = S.exams.filter(e => e.ex === x.id).slice(-1)[0]; return `<button class="item" data-fx="${x.id}"><span class="em">${S.doneEx[x.id] ? '✅' : '🏁'}</span><span class="grow"><b>${esc(x.title)}</b><small>${d ? `${d.ok}/${d.n} doğru · ${dayStr(d.day)}` : S.doneEx[x.id] ? 'Çözüldü' : 'Çözülmedi'}</small></span><span class="mute">›</span></button>`; }).join('')}</div></div>` : ''}
    <button class="item card" id="lvl"><span class="em">🧪</span><span class="grow"><b>Seviye testi</b><small>30 soru, 50 dakika</small></span><span class="mute">›</span></button>
    <button class="item card" data-ex="10"><span class="em">⚡</span><span class="grow"><b>10 soruluk karma</b><small>22 dakika</small></span><span class="mute">›</span></button>
    <button class="item card" data-ex="20"><span class="em">🎯</span><span class="grow"><b>20 soruluk karma</b><small>45 dakika</small></span><span class="mute">›</span></button>
    <button class="item card" data-ex="80"><span class="em">🎲</span><span class="grow"><b>Karışık tam deneme</b><small>80 soru, 180 dakika · alıştırma sorularından</small></span><span class="mute">›</span></button>
    <div class="card"><h3>Konu denemesi</h3><select class="inp" id="tsel" aria-label="Konu">${topicOptions().map(([i, n]) => `<option value="${i}">${n}</option>`).join('')}</select><button class="big ghost" id="tgo">10 soruyla başla</button></div>
    <h3>Geçmiş</h3>${S.exams.length ? S.exams.slice().reverse().map((x, i) => `<button class="item card" data-h="${S.exams.length - 1 - i}"><span class="grow"><b>${esc(x.title)}</b><small>${dayStr(x.day)} · ${mmss(x.secs)}</small></span><b>${x.ok}/${x.n}</b></button>`).join('') : '<p class="mute">Henüz deneme çözmedin.</p>'}`);
  if (e) { $('#cont').onclick = () => { if (!cleanExam(S.exam)) { S.exam = null; save(); toast('Bu denemenin soruları güncellendi'); return examHome(); } EX = S.exam; exLast = Date.now(); examScreen(); }; $('#drop').onclick = () => ask('Yarım kalan deneme silinsin mi?', 'Sil', true).then(ok => { if (ok) { S.exam = null; save(); examHome(); } }); }
  $('#lvl').onclick = startLevel; app.querySelectorAll('[data-fx]').forEach(b => b.onclick = () => startFixed(b.dataset.fx));
  const go = (refs, mins, title, full) => startExam(refs, mins, title, { full: !!full });
  app.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { const n = +b.dataset.ex; go(mixRefs(n), n === 80 ? 180 : Math.round(n * 2.25), n === 80 ? 'Tam YDS denemesi' : n + ' soruluk karma', n === 80); });
  $('#tgo').onclick = () => { const i = $('#tsel').value; const r = TYPE[i] ? refsForType(i, 10) : pickQs(q => q.topic === i, 10); go(r, Math.round(r.length * 2.25), label(i)[0] + ' denemesi'); };
  app.querySelectorAll('[data-h]').forEach(b => b.onclick = () => examReport(S.exams[+b.dataset.h]));
}
function startExam(refs, mins, title, extra) {
  const run = () => { EX = S.exam = Object.assign({ title, refs, full: false, ans: {}, flag: {}, t: {}, i: 0, left: mins * 60, total: mins * 60, seed: String(Math.random()).slice(2, 9) }, extra); exLast = Date.now(); save(); examScreen(); };
  if (S.exam) ask('Yarım kalan denemen silinecek. Yenisi başlasın mı?', 'Başlat').then(ok => ok && run()); else run();
}
// Hazır denemenin soruları YDS sırasıyla
function fixedRefs(id) {
  return Logic.YDS.flatMap(([t]) => t === 'cloze' || t === 'reading' ? Object.values(PASS).filter(p => p.exam === id && p.type === t).flatMap(p => p.questions.map(q => q.id))
    : QALL.filter(q => q.exam === id && q.type === t && !q.pid).map(q => q.id));
}
function startFixed(id) {
  const x = FIXED.find(f => f.id === id); if (!x) return;
  if (S.exam && S.exam.ex === id) return examHome(); // yarım kalan aynı deneme: oradan devam edilir
  const run = () => startExam(fixedRefs(id), 180, x.title, { full: true, ex: id });
  if (S.doneEx[id]) ask('Bu denemeyi daha önce çözdün. Sonuç, soruları hatırladığın için yüksek çıkabilir. Yeniden çözülsün mü?', 'Yeniden çöz').then(ok => ok && run());
  else ask(`<b>${esc(x.title)}</b><br>80 soru, 180 dakika. Çıkarsan süre durur, sonra devam edebilirsin.`, 'Başlat').then(ok => ok && run());
}
// Güncellemede kalkan sorular varsa cevapları kaydırmadan temizle; soru kalmadıysa false
function cleanExam(e) {
  const keep = e.refs.map((_, i) => i).filter(i => getQ(e.refs[i]));
  if (keep.length !== e.refs.length) {
    for (const k of ['ans', 'flag', 't']) e[k] = Object.fromEntries(keep.map((o, n) => [n, e[k][o]]).filter(x => x[1] !== undefined));
    const before = keep.filter(i => i < e.i).length;
    e.refs = keep.map(i => e.refs[i]); e.i = Math.min(before, Math.max(0, e.refs.length - 1));
  }
  return e.refs.length > 0;
}
function exLeave() { const id = EX.refs[EX.i]; EX.t[EX.i] = (EX.t[EX.i] || 0) + Math.min(Date.now() - exShown, 600000); exShown = Date.now(); }
function examScreen() {
  const n = EX.refs.length, v = viewQ(EX.refs[EX.i], EX.seed);
  const { q, ord } = v, p = q.pid && PASS[q.pid];
  render(`<div class="gamehead"><button class="close" id="quit" aria-label="Çık">✕</button><b class="grow">${EX.i + 1} / ${n}</b><button class="mini" id="flag">${EX.flag[EX.i] ? '🚩 İşaretli' : '⚐ İşaretle'}</button><b id="etime">${mmss(EX.left)}</b></div>
    <div class="qmeta"><span class="badge">${label(q.type)[0]}</span></div>${p ? passageHTML(p, true, q.stem) : ''}
    <div class="stem">${q.type === 'cloze' ? `Boşluk ${esc(q.stem)}` : stemHTML(q.stem)}</div>${askLine(q)}
    <div class="opts five">${ord.map((o, k) => `<button class="opt ${EX.ans[EX.i] === k ? 'pick' : ''}" data-k="${k}"><b>${'ABCDE'[k]}</b><span>${esc(q.options[o])}</span></button>`).join('')}</div>
    <div class="sticky"><div class="grid3"><button class="big ghost" id="prev" aria-label="Önceki soru" ${EX.i ? '' : 'disabled'}>‹</button><button class="big ghost" id="map">Sorular</button><button class="big" id="nx" aria-label="${EX.i === n - 1 ? 'Bitir' : 'Sonraki soru'}">${EX.i === n - 1 ? 'Bitir' : '›'}</button></div></div>`);
  exShown = Date.now();
  clearInterval(exTick);
  exTick = setInterval(() => {
    if (!EX) return clearInterval(exTick);
    const now = Date.now(); // arka planda da süre akar (gerçek sınav gibi); uygulama kapanınca durur
    EX.left -= (now - exLast) / 1000; exLast = now;
    if (EX.left <= 0) { EX.left = 0; exLeave(); return examEnd(); }
    const e = $('#etime'); if (e) { e.textContent = mmss(EX.left); e.classList.toggle('badc', EX.left < 300); }
    if (now % 5000 < 1000) save();
  }, 1000);
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    const k = +b.dataset.k; if (EX.ans[EX.i] === k) delete EX.ans[EX.i]; else EX.ans[EX.i] = k;
    app.querySelectorAll('.opt').forEach(x => x.classList.toggle('pick', EX.ans[EX.i] === +x.dataset.k)); save();
  });
  const to = i => { exLeave(); EX.i = i; save(); examScreen(); };
  $('#quit').onclick = () => { exLeave(); clearInterval(exTick); save(); EX = null; examHome(); toast('Deneme kaydedildi, süre durdu'); };
  $('#flag').onclick = e => { EX.flag[EX.i] = !EX.flag[EX.i]; e.target.textContent = EX.flag[EX.i] ? '🚩 İşaretli' : '⚐ İşaretle'; save(); };
  $('#prev').onclick = () => to(EX.i - 1);
  $('#nx').onclick = () => EX.i === n - 1 ? confirmEnd() : to(EX.i + 1);
  $('#map').onclick = () => {
    const m = modal(`<div class="qmap">${EX.refs.map((_, i) => `<button data-i="${i}" class="${EX.ans[i] !== undefined ? 'a' : ''} ${EX.flag[i] ? 'f' : ''} ${i === EX.i ? 'c' : ''}">${i + 1}</button>`).join('')}</div>
      <p class="small mute">Dolu: cevaplandı · Kırmızı çerçeve: işaretli</p><div class="grid2"><button class="big ghost" data-x>Kapat</button><button class="big" id="fin">Bitir</button></div>`);
    m.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { m.remove(); to(+b.dataset.i); });
    $('#fin', m).onclick = () => { m.remove(); confirmEnd(); };
  };
}
function confirmEnd() {
  const e = EX.refs.length - Object.keys(EX.ans).length;
  ask(e ? `${e} soru boş. Yanlış cevap puan götürmediği için boş bırakma.<br>Yine de bitirilsin mi?` : 'Deneme bitirilsin mi?', 'Bitir').then(ok => { if (ok && EX) { exLeave(); examEnd(); } });
}
function examEnd() {
  clearInterval(exTick); document.querySelectorAll('.modal').forEach(m => m.remove());
  const e = EX; cleanExam(e); EX = null;
  const rows = e.refs.map((ref, i) => { const v = viewQ(ref, e.seed), pick = e.ans[i]; return { ref, pick: pick === undefined ? null : pick, ok: pick === v.ans, ms: Math.round(e.t[i] || 0) }; });
  S.exam = null;
  // Boş soru puanda yanlış sayılır; ama hiç açılmamış soru "hata" diye tekrara girmez
  const seen = r => r.pick !== null || r.ms > 0;
  rows.filter(seen).forEach(r => recordQ(r.ref, r.ok, r.ms));
  const rep = { title: e.title, day: today(), n: rows.length, ok: rows.filter(r => r.ok).length, secs: Math.round(e.total - e.left), full: e.full && rows.length === 80, seed: e.seed, rows, ex: e.ex, kind: e.kind, again: !!(e.ex && S.doneEx[e.ex]) };
  if (e.ex) S.doneEx[e.ex] = S.doneEx[e.ex] || today();
  // yeni çalışma planı: en çok hata yapılan konular bir hafta öne çıkar
  const miss = {}; rows.filter(r => !r.ok && seen(r)).forEach(r => { const q = getQ(r.ref); miss[q.topic] = (miss[q.topic] || 0) + 1; if (q.topic !== q.type) miss[q.type] = (miss[q.type] || 0) + 1; });
  rep.focus = Object.keys(miss).sort((a, b) => miss[b] - miss[a]).slice(0, 4);
  if (rep.focus.length) S.focus = { topics: rep.focus, until: today() + 7 };
  S.exams.push(rep); if (S.exams.length > 40) S.exams.shift();
  // yer tutmasın: yalnız son 8 denemenin soru ayrıntısı saklanır
  S.exams.slice(0, -8).forEach(x => delete x.rows);
  S.xp += rep.ok * 5; save(); examReport(rep, true);
}
function examReport(r, fresh) {
  const by = {}; (r.rows || []).forEach(x => { const q = getQ(x.ref); if (!q) return; const b = by[q.type] = by[q.type] || { n: 0, ok: 0, ms: 0 }; b.n++; b.ok += x.ok; b.ms += x.ms; });
  const score = Logic.examScore(r.ok), diff = PASS_RIGHT - r.ok;
  const wr = (r.rows || []).map((x, i) => [x, i]).filter(([x]) => !x.ok);
  render(`<div class="gamehead"><button class="close" id="back" aria-label="Geri">‹</button><h2 class="grow">Deneme sonucu</h2></div>
    <div class="card center"><div class="score">${r.ok}<small> / ${r.n} doğru</small></div>
    ${r.full ? `<p><b>${score.toLocaleString('tr')} puan</b> (${r.ok} × 1,25)</p><p>${diff > 0 ? `85 için ${diff} doğru daha gerekiyor.` : r.ok < 70 ? '85 sınırını geçtin. Pay bırakmak için 70–72 doğruyu hedefle.' : 'Hedef bölgesindesin.'}</p><p class="small mute">Bu, özgün sorularla yapılmış bir denemenin sonucu. Gerçek sınav puanın farklı olabilir.${r.again ? ' Bu denemeyi ikinci kez çözdün, sonuç olduğundan yüksek görünebilir.' : ''}</p>`
      : r.kind === 'level' ? `${levelHTML(r)}<button class="big" id="toplan">Takvimimi çıkar</button>` : `<p>%${Math.round(r.ok / r.n * 100)} doğruluk</p><p class="small mute">Kısa deneme YDS puanına çevrilmez; soru sayısı güvenilir bir tahmin için az.</p>`}
    <p class="small mute">Süre ${mmss(r.secs)} · soru başı ${Math.round(r.secs / r.n)} sn</p></div>
    ${Object.keys(by).length ? `<div class="card"><h3>Bölümlere göre</h3>${Object.keys(by).map(t => bar(label(t)[0], by[t].ok / by[t].n, `${by[t].ok}/${by[t].n} · ${Math.round(by[t].ms / by[t].n / 1000)} sn`)).join('')}</div>` : ''}
    ${r.focus && r.focus.length ? `<div class="card"><h3>Yeni çalışma planı</h3><p>Günlük antrenman bir hafta boyunca bu alanlara ağırlık verir:</p>${r.focus.map((t, i) => `<button class="item" data-lesson="${t}"><span class="em">${label(t)[1]}</span><span class="grow"><b>${i + 1}. ${label(t)[0]}</b><small>Anlatım + sorular</small></span><span class="mute">›</span></button>`).join('')}</div>` : ''}
    ${wr.length ? `<h3>Hata analizi (${wr.length})</h3>${wr.map(([x, i]) => `<details class="card err" data-e="${i}"><summary><b>${i + 1}.</b> ${label(getQ(x.ref) ? getQ(x.ref).type : '')[0]} · ${x.pick === null ? 'boş' : 'yanlış'}</summary><div></div></details>`).join('')}` : r.rows ? '<p class="center">Hiç yanlışın yok 🎉</p>' : '<p class="small mute">Bu eski denemenin soru ayrıntıları artık saklanmıyor.</p>'}`);
  if ($('#toplan')) $('#toplan').onclick = planScreen;
  $('#back').onclick = examHome; app.querySelectorAll('[data-lesson]').forEach(b => { if (LESSONS[b.dataset.lesson]) b.onclick = () => lessonScreen(b.dataset.lesson); });
  app.querySelectorAll('details.err').forEach(d => d.ontoggle = () => {
    const box = d.querySelector('div'); if (!d.open || box.innerHTML) return;
    const x = r.rows[+d.dataset.e], v = viewQ(x.ref, r.seed); if (!v) return;
    const { q, ord } = v;
    box.innerHTML = `${q.pid ? passageHTML(PASS[q.pid], false) : ''}<div class="stem">${stemHTML(q.stem)}</div><div class="opts five">${ord.map((o, k) => `<div class="opt ${k === v.ans ? 'okf' : k === x.pick ? 'badf' : ''}"><b>${'ABCDE'[k]}</b><span>${esc(q.options[o])}</span></div>`).join('')}</div>${explainHTML(v, x.pick)}
      <div class="row acts"><button class="mini" data-sv>${isSaved(qid(x.ref)) ? '★ Kayıtlı' : '☆ Kaydet'}</button><button class="mini" data-rp>⚑ Hatalı</button></div>`;
    bindExplain(box, q);
    box.querySelector('[data-sv]').onclick = e => { e.target.textContent = toggleSaved(qid(x.ref)) ? '★ Kayıtlı' : '☆ Kaydet'; };
    box.querySelector('[data-rp]').onclick = () => reportBox(x.ref);
  });
  if (fresh) beep('win');
}
const dayStr = d => new Date(d * 86400000).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const bar = (name, f, right) => `<div class="barrow"><div class="row between"><span>${name}</span><span class="small mute">${right}</span></div><div class="progress"><i style="width:${Math.round(f * 100)}%;${f < .6 ? 'background:var(--bad)' : f < .85 ? 'background:var(--accent)' : ''}"></i></div></div>`;
