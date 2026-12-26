'use strict';
/* Soru bankası, konu tanımları, soru ekranı ve kaldığı yerden devam eden oturum motoru */
const D = window.YDS_DATA || {};
(D.more || []).forEach(m => { const l = (D.lessons || []).find(x => x.id === m.id); if (l) { l.sections = l.sections.concat(m.sections); l.tips = (l.tips || []).concat(m.tips || []); } });
const LESSONS = Object.fromEntries((D.lessons || []).map(l => [l.id, l]));
const PASS = Object.fromEntries((D.passages || []).map(p => [p.id, p]));
const TOPIC = {
  tenses: ['Tenses', '⏳'], passive: ['Active / Passive', '🔁'], modals: ['Modal Verbs', '🗝️'], conditionals: ['Conditionals (If)', '🌦️'],
  relatives: ['Relative Clauses', '🪢'], noun_clauses: ['Noun Clauses', '📦'], adverbial: ['Adverbial Clauses', '🧭'], conjunctions: ['Bağlaçlar', '🔗'],
  prepositions: ['Prepositions', '📍'], gerund_inf: ['Gerund / Infinitive', '🏃'], participles: ['Participles / Reduced', '✂️'],
  pronouns_quant: ['Zamirler, Miktar', '🔢'], comparisons: ['Karşılaştırmalar', '⚖️'], parallel: ['Paralel Yapılar', '🛤️'],
  academic_vocab: ['Akademik Kelimeler', '🎓'], phrasal: ['Phrasal Verbs', '🧩'], collocations: ['Collocations', '🤝'],
  syn_ant: ['Eş ve Zıt Anlam', '🔀'], word_formation: ['Kelime Türetme', '🧬'], context_meaning: ['Bağlamda Anlam', '🔎'],
};
const TYPE = {
  vocab_q: ['Kelime Soruları', '🔤'], grammar_q: ['Gramer Soruları', '🧱'], cloze: ['Cloze Test', '🕳️'], sentence: ['Cümle Tamamlama', '🧲'],
  en_tr: ['Çeviri: İng → Tür', '🇹🇷'], tr_en: ['Çeviri: Tür → İng', '🇬🇧'], reading: ['Paragraf Okuma', '📖'], dialogue: ['Diyalog Tamamlama', '💬'],
  restate: ['Anlamca En Yakın Cümle', '🪞'], paragraph: ['Paragraf Tamamlama', '📝'], irrelevant: ['Akışı Bozan Cümle', '🚫'],
};
const label = id => (TOPIC[id] || TYPE[id] || [id, '•']);

// ---------- İçerik denetimi: bozuk soru kullanıcıya hiç gösterilmez ----------
function validQ(q) {
  return q && q.id && q.stem && Array.isArray(q.options) && q.options.length === 5 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 5 &&
    new Set(q.options.map(o => String(o).trim().toLowerCase())).size === 5 && q.why && Array.isArray(q.wrong) && q.wrong.length === 5 && TYPE[q.type];
}
const QBY = {}; const REJECTED = [];
(() => {
  const add = (q, pid) => { if (validQ(q) && !QBY[q.id]) QBY[q.id] = pid ? Object.assign({ pid }, q) : q; else REJECTED.push(q && q.id); };
  (D.lessons || []).forEach(l => (l.questions || []).forEach(q => add(q)));
  (D.questions || []).forEach(q => add(q));
  (D.passages || []).forEach(p => p.questions.forEach(q => add(p.exam ? Object.assign({ exam: p.exam }, q) : q, p.id)));
})();
const QALL = Object.values(QBY);
// Hazır tam denemeler: soruları, deneme çözülene kadar başka hiçbir yerde çıkmaz
const FIXED = D.exams || [];
const usable = q => !S.reported[q.id] && (!q.exam || !!S.doneEx[q.exam]);
const qStat = id => S.items[id];

// ---------- Kelime havuzundan 5 seçenekli soru üretimi ----------
// Kimlik kendi kendine yeter: "w:hedef~seç1~seç2~seç3~seç4"
const WT = D.wordTr || {};
function makeWordRef(w) { return 'w:' + [w.en, ...distractors(w, 4).map(x => x.en)].join('~'); }
function wordQ(ref) {
  const ids = ref.slice(2).split('~'), w = BY_ID[ids[0]], opts = ids.map(i => BY_ID[i]);
  if (!w || opts.some(o => !o) || opts.length !== 5) return null;
  const [pre, post] = splitEx(w, null);
  return {
    id: 'w:' + w.en, word: w.en, type: 'vocab_q', topic: w.cat === 'p' ? 'phrasal' : w.cat === 'c' ? 'conjunctions' : 'academic_vocab', level: w.lvl,
    stem: pre + '----' + post, options: opts.map(o => o.en), answer: 0,
    why: `“${w.en}” = ${w.tr}. Cümlenin anlamını tamamlayan tek seçenek bu.` + (w.syn.length ? ` Eş anlamlıları: ${w.syn.join(', ')}.` : ''),
    wrong: opts.map((o, k) => k ? `“${o.en}” = ${o.tr}. Bu anlam cümledeki bağlama uymuyor.` : ''),
    tr: WT[w.en] || '', keywords: [[w.en, w.tr]], tip: w.tip,
  };
}
function getQ(ref) { return ref.startsWith('w:') ? wordQ(ref) : QBY[ref] || null; }
const qid = ref => ref.startsWith('w:') ? ref.split('~')[0] : ref;

// Seçenekleri karıştır: harf ezberlenmesin (I–V soruları sabit)
function viewQ(ref, seed) {
  const q = getQ(ref); if (!q) return null;
  const ord = q.type === 'irrelevant' ? [0, 1, 2, 3, 4] : Logic.seededShuffle([0, 1, 2, 3, 4], seed + ref);
  return { q, ord, ans: ord.indexOf(q.answer) };
}

// ---------- Soru seçimi ----------
// Önce hiç görülmemiş, sonra tekrar günü gelmiş, en son yakında çözülmüş sorular
function pickQs(filter, n, exclude = new Set(), byLevel) {
  const t = today();
  const key = q => {
    const s = qStat(q.id);
    let k = Math.random();
    if (s) k += s.due <= t ? 1 : 2 + Math.min(1, (s.c || 0) / 5);
    if (byLevel) k += Math.abs(q.level - byLevel) * 0.4;
    return k;
  };
  return QALL.filter(q => usable(q) && !exclude.has(q.id) && filter(q)).map(q => [key(q), q]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1].id);
}
function pickWordRefs(n, exclude = new Set(), filter = () => true) {
  const seen = w => S.words[w.id] && S.words[w.id].seen;
  const ws1 = shuffle(WORDS.filter(w => !exclude.has('w:' + w.en) && !S.reported['w:' + w.en] && filter(w)));
  // öğrenilen kelimeler önce: bilgi bağlamda sınansın
  return [...ws1.filter(seen), ...ws1.filter(w => !seen(w))].slice(0, n).map(makeWordRef);
}
// Aynı kuralı farklı örnekte sor
function siblingOf(id, exclude = new Set()) {
  if (id.startsWith('w:')) {
    const w = BY_ID[id.slice(2)]; // aynı cümle değil, aynı türden başka kelime
    return w ? pickWordRefs(1, new Set([...exclude, id]), x => x.cat === w.cat && x.lvl === w.lvl)[0] || null : null;
  }
  const q = QBY[id]; if (!q) return null;
  const ex = new Set([...exclude, id]);
  const same = q.pid ? x => x.type === q.type && x.pid !== q.pid : x => x.topic === q.topic && x.type === q.type;
  return pickQs(same, 1, ex, q.level)[0] || (exclude.has(id) ? null : id);
}
function pickPassage(type, exclude = new Set()) {
  const ps = Object.values(PASS).filter(p => p.type === type && !exclude.has(p.id) && pQs(p).length);
  const score = p => p.questions.reduce((a, q) => a + (qStat(q.id) ? 1 + (qStat(q.id).c || 0) * .2 : 0), 0) + Math.random() * .5;
  return ps.map(p => [score(p), p]).sort((a, b) => a[0] - b[0]).map(x => x[1])[0] || null;
}
const pQs = p => p.questions.filter(q => QBY[q.id] && usable(QBY[q.id])).map(q => q.id);

// Belirli tipten n soru (paragraf soruları metniyle birlikte)
function refsForType(type, n, used = new Set(), level) {
  let out = [];
  if (type === 'cloze' || type === 'reading') {
    const ex = new Set();
    while (out.length < n) {
      const p = pickPassage(type, ex); if (!p) break;
      ex.add(p.id);
      out = out.concat(pQs(p).filter(i => !used.has(i)).slice(0, n - out.length));
    }
  } else if (type === 'vocab_q') {
    const bank = pickQs(q => q.type === 'vocab_q' && (!level || q.level === level), Math.ceil(n / 2), used);
    out = shuffle([...bank, ...pickWordRefs(n - bank.length, used, w => w.cat !== 'c' && (!level || w.lvl === level))]);
  } else {
    out = pickQs(q => q.type === type && (!level || q.level === level), n, used);
  }
  return out;
}

// ---------- Cevabı kaydet ----------
function recordQ(ref, ok, ms, forId) {
  const q = getQ(ref), t = today(), id = qid(ref);
  if (!q) return;
  const slow = { reading: 100000, cloze: 60000, paragraph: 90000, irrelevant: 90000 }[q.type] || 55000;
  // XP ve istatistik; süre ekran açık unutulursa şişmesin
  const m = Math.min(ms, 300000);
  Logic.srs(S.items[id] || (S.items[id] = {}), ok, t, m, slow);
  if (forId && forId !== id && !forId.startsWith('w:') && S.items[forId]) { // benzer soruda başarı, asıl hatayı da ilerletir
    const f = S.items[forId];
    Logic.srs(f, ok, t);
  }
  if (q.topic !== q.type) Logic.addStat(S.topics[q.topic] || (S.topics[q.topic] = {}), ok, t, m);
  Logic.addStat(S.types[q.type] || (S.types[q.type] = {}), ok, t, m);
  if (q.word) { const s = ws(q.word); if (s.seen || !ok) { s.seen = true; Logic.srs(s, ok, t, m, 30000); } }
  logDay(ok, m, 'q');
  save();
}

// ---------- Metin yardımcıları ----------
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
const stemHTML = s => esc(s).replace(/\n/g, '<br>').replace(/----/g, '<span class="blank">----</span>');
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
function passageHTML(p, open = true, cur) {
  let t = stemHTML(p.text);
  if (cur) t = t.replace(cur + '<span class="blank">', cur + '<span class="blank cur">');
  return `<details class="passage" ${open ? 'open' : ''}><summary>📄 ${esc(p.title)}</summary><div class="ptext">${t}</div></details>`;
}
const isSaved = id => S.saved.includes(id);
function toggleSaved(id) {
  if (isSaved(id)) S.saved = S.saved.filter(x => x !== id); else S.saved.push(id);
  save(); return isSaved(id);
}

// Kelimeyi tekrar listesine ekle
function lemma(w) {
  const l = w.toLowerCase().replace(/[’']s$/, '');
  if (l === 'incoming') return null; // income değil
  const c = [l, l.replace(/ies$/, 'y'), l.replace(/es$/, ''), l.replace(/s$/, ''), l.replace(/ied$/, 'y'), l.replace(/ed$/, ''), l.replace(/d$/, ''), l.replace(/ing$/, ''), l.replace(/ing$/, 'e'),
    l.replace(/(.)\1(?:ed|ing)$/, '$1')];
  return c.find(x => BY_ID[x]) || null;
}
function addWord(en, tr, ctx) {
  const id = BY_ID[en] ? en : lemma(en);
  if (id) { const s = ws(id); s.seen = true; s.b = Math.min(s.b, 1); s.due = today(); save(); toast(`“${id}” tekrar listende`); return; }
  en = en.toLowerCase().trim();
  if (!S.custom.some(c => c.en === en)) S.custom.push({ en, tr: tr || '', ctx: ctx || '' });
  const s = ws(en); s.seen = true; s.b = 0; s.due = today();
  save(); toast(`“${en}” tekrar listene eklendi`);
}
const inList = en => { const id = BY_ID[en] ? en : lemma(en) || en.toLowerCase(); return !!(S.words[id] && S.words[id].seen); };
function customList() {
  return S.custom.map((c, i) => `<div class="wl"><div class="grow"><div class="w">${esc(c.en)}</div><div class="m">${esc(c.tr || 'anlam eklenmedi')}</div></div>
    ${boxes(c.en)}<button class="mini" data-editc="${i}" aria-label="Anlamı düzenle">✏️</button><button class="mini" data-delc="${i}" aria-label="Sil">🗑️</button></div>`).join('');
}
function bindCustom(back) {
  app.querySelectorAll('[data-delc]').forEach(b => b.onclick = () => { const c = S.custom.splice(+b.dataset.delc, 1)[0]; delete S.words[c.en]; save(); back(); });
  app.querySelectorAll('[data-editc]').forEach(b => b.onclick = () => { const c = S.custom[+b.dataset.editc]; meaningBox(c.en, c.tr, v => { c.tr = v; save(); back(); }); });
}
function modal(html) {
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="modal-box" role="dialog">${html}</div>`;
  document.body.appendChild(m);
  m.onclick = e => { if (e.target === m || e.target.closest('[data-x]')) m.remove(); };
  return m;
}
function meaningBox(en, cur, done) {
  const m = modal(`<p><b>${esc(en)}</b></p><input class="inp" id="mean" placeholder="Türkçe anlamı (isteğe bağlı)" value="${esc(cur || '')}">
    <div class="grid2"><button class="big ghost" data-x>Vazgeç</button><button class="big" id="mok">Kaydet</button></div>`);
  $('#mok', m).onclick = () => { const v = $('#mean', m).value.trim(); m.remove(); done(v); };
}

// ---------- Açıklama paneli ----------
function explainHTML(v, pick) {
  const { q, ord, ans } = v;
  return `
    ${pick === undefined ? '' : `<h3 class="${pick === ans ? 'okc' : 'badc'}">${pick === ans ? '✓ Doğru' : pick === null ? 'Boş bırakıldı' : '✗ Yanlış'} · Cevap ${'ABCDE'[ans]}</h3>`}
    <div class="ex-b"><b>Neden ${'ABCDE'[ans]}?</b> ${md(q.why)}</div>
    ${q.tr ? `<div class="ex-b"><b>Türkçesi:</b> ${md(q.tr)}</div>` : ''}
    <div class="ex-b"><b>Diğer seçenekler neden yanlış?</b><ul>${ord.map((o, k) => k === ans ? '' : `<li><b>${'ABCDE'[k]}</b> ${md(q.wrong[o])}</li>`).join('')}</ul></div>
    ${q.tip ? `<div class="tip">💡 ${md(q.tip)}</div>` : ''}
    ${(q.keywords || []).length ? `<div class="ex-b"><b>Önemli kelimeler</b> <span class="small mute">(dokun: tekrar listene ekle)</span>
      <div class="kw">${q.keywords.map(([e, t]) => `<button data-kw="${esc(e)}" data-t="${esc(t)}" class="${inList(e) ? 'in' : ''}">${inList(e) ? '✓' : '＋'} ${esc(e)} <i>${esc(t)}</i></button>`).join('')}</div></div>` : ''}`;
}
function bindExplain(root, q) {
  root.querySelectorAll('[data-kw]').forEach(b => b.onclick = () => {
    if (b.classList.contains('in')) return toast('Zaten listende');
    addWord(b.dataset.kw, b.dataset.t, q.stem.slice(0, 160)); b.classList.add('in'); b.innerHTML = b.innerHTML.replace('＋', '✓');
  });
}
function reportBox(ref, done) {
  const id = qid(ref);
  const m = modal(`<p>Bu soruda ne hatalı?</p><div class="opts">${['Cevap anahtarı yanlış', 'Birden fazla doğru var', 'Çeviri/açıklama hatalı', 'Diğer'].map(r => `<button class="opt" data-r="${r}">${r}</button>`).join('')}</div>
    <p class="small mute" style="margin-top:12px">Soru bir daha sorulmaz. Listeyi Ayarlar’da görüp geri alabilirsin.</p><button class="big ghost" data-x>Vazgeç</button>`);
  m.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { S.reported[id] = b.dataset.r; S.saved = S.saved.filter(x => x !== id);
    if (RUN) RUN.steps = RUN.steps.filter((s, k) => k <= RUN.i || !s.ref || qid(s.ref) !== id);
    save(); m.remove(); toast('Soru havuzdan çıkarıldı'); done && done(); });
}

// =========================================================
// OTURUM MOTORU: her adımdan sonra kaydedilir, yarım kalırsa sürer
// Adımlar: {t:'q',ref,f?} {t:'word',id} {t:'new',id} {t:'lesson',id,from,to} {t:'lab',kind,id}
// =========================================================
let RUN = null, tick = null, shownAt = 0;
function startRun(steps, title, extra) {
  steps = steps.filter(Boolean);
  if (!steps.length) return toast('Bu seçim için soru kalmadı');
  if (S.resume && !(extra && extra.force)) {
    return ask(`Yarım kalan “${esc(S.resume.title)}” var.<br><span class="mute">Yeni çalışma başlarsa o silinir.</span>`, 'Yenisini başlat')
      .then(ok => { if (ok) { S.xp += S.resume.xp || 0; S.resume = null; startRun(steps, title, extra); } });
  }
  RUN = Object.assign({ title, steps, i: 0, seed: String(Math.random()).slice(2, 10), res: [], spent: 0, xp: 0, combo: 0, day: today() }, extra);
  delete RUN.force;
  S.resume = RUN; save(); runStep();
}
function resumeRun() { RUN = S.resume; runStep(); }
function stopClock() { clearInterval(tick); tick = null; if ('speechSynthesis' in window) speechSynthesis.cancel(); }
function startClock() {
  clearInterval(tick);
  tick = setInterval(() => {
    if (!RUN || document.hidden) return;
    RUN.spent++; const e = $('#clock'); if (e) e.textContent = mmss(RUN.spent);
    if (RUN.spent % 10 === 0) save();
  }, 1000);
}
function runHead() {
  const st = RUN.steps[RUN.i];
  return `<div class="gamehead"><button class="close" id="quit" aria-label="Çık">✕</button>
    <div class="progress"><i style="width:${Math.round(RUN.i / RUN.steps.length * 100)}%"></i></div><div class="combo mute" id="clock">${mmss(RUN.spent)}</div></div>
    ${st && st.seg ? `<div class="segname">${esc(st.seg)}</div>` : ''}`;
}
function bindRun() {
  $('#quit').onclick = () => { stopClock(); stopMic(); save(); RUN = null; home(); toast('Kaldığın yer kaydedildi'); };
  shownAt = Date.now(); startClock();
}
function advance() { RUN.i++; save(); runStep(); }
function gain(ok) { if (ok) { RUN.combo++; RUN.xp += RUN.combo >= 3 ? 15 : 10; beep('ok'); } else { RUN.combo = 0; beep('bad'); } }
function runStep() {
  stopClock(); stopMic();
  if (RUN.i >= RUN.steps.length) return runDone();
  const st = RUN.steps[RUN.i];
  const f = { q: stepQ, word: stepWord, new: stepNew, lesson: stepLesson, lab: stepLab }[st.t];
  if (!f || f(st) === false) advance(); // içerik artık yoksa atla
}

function stepQ(st) {
  const v = viewQ(st.ref, RUN.seed); if (!v) return false;
  const { q, ord, ans } = v, p = q.pid && PASS[q.pid];
  render(`${runHead()}
    <div class="qmeta"><span class="badge">${label(q.type)[1]} ${label(q.type)[0]}</span>${q.topic !== q.type ? `<span class="badge">${label(q.topic)[0]}</span>` : ''}
      <span class="badge lv${q.level}">${LEVELS[q.level]}</span></div>
    ${st.f ? '<p class="small mute">↻ ' + (st.f.startsWith('w:') ? 'Aynı türden başka bir kelime' : qid(st.ref) === st.f ? 'Daha önce zorlandığın soru' : 'Daha önce zorlandığın kuralın yeni bir örneği') + '</p>' : ''}
    ${p ? passageHTML(p, true, q.stem) : ''}
    <div class="stem">${q.type === 'cloze' ? `Boşluk ${esc(q.stem)} için uygun seçenek hangisi?` : stemHTML(q.stem)}</div>
    ${askLine(q)}
    <div class="opts five">${ord.map((o, k) => `<button class="opt" data-k="${k}"><b>${'ABCDE'[k]}</b><span>${esc(q.options[o])}</span></button>`).join('')}</div>
    <div id="exp"></div>`);
  bindRun();
  const show = pick => {
    app.querySelectorAll('.opt[data-k]').forEach(b => { b.disabled = true; if (+b.dataset.k === ans) b.classList.add('okf'); else if (+b.dataset.k === pick) b.classList.add('badf'); });
    const id = qid(st.ref), box = $('#exp');
    box.innerHTML = `<div class="explain fade">${explainHTML(v, pick)}
      <div class="row acts"><button class="mini" id="sv">${isSaved(id) ? '★ Kayıtlı' : '☆ Kaydet'}</button><button class="mini" id="sib">↻ Benzerini sor</button><button class="mini" id="rp">⚑ Hatalı</button></div></div>
      <div class="sticky"><button class="big ${pick === ans ? 'okb' : ''}" id="next">Devam</button></div>`;
    bindExplain(box, q);
    $('#next').onclick = advance;
    $('#sv').onclick = e => { e.target.textContent = toggleSaved(id) ? '★ Kayıtlı' : '☆ Kaydet'; };
    $('#rp').onclick = () => reportBox(st.ref);
    $('#sib').onclick = e => {
      const used = new Set(RUN.steps.filter(x => x.ref).map(x => qid(x.ref)));
      const r = siblingOf(id, used);
      if (!r || qid(r) === id) return toast('Bu konuda yeni örnek kalmadı');
      RUN.steps.splice(RUN.i + 1, 0, { t: 'q', ref: r, f: id, seg: st.seg }); save(); e.target.disabled = true; toast('Benzer soru sıraya eklendi');
    };
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  // cevap verilip sonra çıkıldıysa tekrar puanlama
  if (st.pick !== undefined) return show(st.pick);
  app.querySelectorAll('.opt[data-k]').forEach(b => b.onclick = () => {
    if (st.pick !== undefined) return;
    const pick = +b.dataset.k, ok = pick === ans, ms = Date.now() - shownAt;
    st.pick = pick;
    RUN.res.push({ ref: st.ref, ok, ms }); gain(ok);
    recordQ(st.ref, ok, ms, st.f);
    show(pick);
  });
}
function askLine(q) {
  const t = { irrelevant: 'Anlam bütünlüğünü bozan cümle hangisi?', restate: 'Anlamca en yakın cümle hangisi?', en_tr: 'Doğru Türkçe çeviri hangisi?', tr_en: 'Doğru İngilizce çeviri hangisi?',
    paragraph: 'Boşluğa hangi cümle gelirse paragrafın bütünlüğü sağlanır?', dialogue: 'Boş bırakılan yere hangisi gelir?' }[q.type];
  return t ? `<div class="qtitle">${t}</div>` : '';
}

// Kelime tekrarı: her seferinde farklı biçimde sorulur
function stepWord(st) {
  const w = BY_ID[st.id];
  if (!w) return stepCustom(st);
  const s = ws(w.id), mode = st.m = st.m || (s.b >= 3 ? 'ctx' : ['en', 'tr', 'ctx'][(s.c + s.w) % 3]);
  const o = Logic.seededShuffle([w, ...(st.d ? st.d.map(i => BY_ID[i]) : distractors(w, 3))], RUN.seed + w.id);
  if (!st.d) st.d = o.filter(x => x !== w).map(x => x.id);
  render(`${runHead()}<div class="qmeta"><span class="badge">🔤 Kelime tekrarı</span></div>
    ${mode === 'ctx' ? `<div class="stem">${stemHTML(splitEx(w, null).join('----'))}</div>` : `<div class="qword" style="${mode === 'tr' ? 'font-size:26px' : ''}">${esc(mode === 'en' ? w.en : w.tr)}</div>`}
    <div class="qsub">${{ en: 'Türkçesi hangisi?', tr: 'İngilizcesi hangisi?', ctx: 'Boşluğa hangisi gelir?' }[mode]}</div>
    <div class="opts">${o.map(x => `<button class="opt" data-id="${esc(x.id)}">${esc(mode === 'en' ? x.tr : x.en)}</button>`).join('')}</div><div id="exp"></div>`);
  bindRun();
  const show = pick => {
    app.querySelectorAll('.opt[data-id]').forEach(b => { b.disabled = true; if (b.dataset.id === w.id) b.classList.add('okf'); else if (b.dataset.id === pick) b.classList.add('badf'); });
    $('#exp').innerHTML = `<div class="explain fade"><b>${esc(w.en)}</b> = ${esc(w.tr)} <button class="mini" id="sp" aria-label="Dinle">🔊</button><div class="ex">“${exampleHTML(w)}”</div>
      ${WT[w.en] ? `<div class="small mute">${esc(WT[w.en])}</div>` : ''}${w.tip ? `<div class="tip">💡 ${esc(w.tip)}</div>` : ''}
      <div class="ex-b"><b>Diğer seçenekler</b><ul>${o.filter(x => x !== w).map(x => `<li>${x.id === pick ? '✗ ' : ''}<b>${esc(x.en)}</b> = ${esc(x.tr)}</li>`).join('')}</ul></div>
      <div class="row acts"><button class="mini" id="sv">${isSaved('w:' + w.en) ? '★ Kayıtlı' : '☆ Kaydet'}</button></div></div><div class="sticky"><button class="big" id="next">Devam</button></div>`;
    $('#sv').onclick = e => { e.target.textContent = toggleSaved('w:' + w.en) ? '★ Kayıtlı' : '☆ Kaydet'; };
    $('#sp').onclick = () => say(exampleText(w)); $('#next').onclick = advance;
  };
  if (st.pick !== undefined) return show(st.pick);
  app.querySelectorAll('.opt[data-id]').forEach(b => b.onclick = () => {
    if (st.pick !== undefined) return;
    st.pick = b.dataset.id; const ok = st.pick === w.id, ms = Date.now() - shownAt;
    RUN.res.push({ word: w.id, ok, ms }); gain(ok); grade(w.id, ok, ms); show(st.pick);
  });
}
function stepCustom(st) {
  const c = S.custom.find(x => x.en === st.id); if (!c) return false;
  render(`${runHead()}<div class="qmeta"><span class="badge">✍️ Senin kelimen</span></div><div class="qword">${esc(c.en)}</div>
    <div class="center"><button class="speak" id="sp">🔊 Dinle</button></div>${c.ctx ? `<p class="ex center">${esc(c.ctx)}</p>` : ''}
    <div id="exp"><button class="big ghost" id="open">Anlamını göster</button></div>`);
  bindRun(); $('#sp').onclick = () => say(c.en);
  $('#open').onclick = () => {
    const ms = Date.now() - shownAt;
    $('#exp').innerHTML = `<div class="tr" style="margin:18px 0">${esc(c.tr || 'Anlam eklemedin (Kelime Avı’nda ✏️ ile ekleyebilirsin)')}</div>
      <div class="grid2"><button class="big badb" id="no">Hatırlamadım</button><button class="big okb" id="yes">Hatırladım</button></div>`;
    const go = ok => { RUN.res.push({ word: c.en, ok, ms }); gain(ok); grade(c.en, ok, ms); advance(); };
    $('#no').onclick = () => go(false); $('#yes').onclick = () => go(true);
  };
}
function stepNew(st) {
  const w = BY_ID[st.id]; if (!w) return false;
  const c = CATS[w.cat];
  render(`${runHead()}<div class="card"><div class="row between"><span class="badge" style="color:${c.color}">${c.em} ${c.name}</span><span class="badge lv${w.lvl}">${LEVELS[w.lvl]}</span></div>
    <div class="word" style="margin:18px 0 0">${esc(w.en)}</div><div class="center"><button class="speak" id="sp">🔊 Dinle</button></div>
    <div class="tr">${esc(w.tr)}</div>${w.syn.length ? `<div class="syn">≈ ${esc(w.syn.join(', '))}</div>` : ''}
    <div class="ex">“${exampleHTML(w)}” <button class="mini" id="sp2" aria-label="Cümleyi dinle">🔊</button></div>${WT[w.en] ? `<div class="small mute">${esc(WT[w.en])}</div>` : ''}
    ${w.tip ? `<div class="tip">💡 ${esc(w.tip)}</div>` : ''}</div>
    <div class="sticky"><div class="grid2"><button class="big ghost" id="new">Yeni öğrendim</button><button class="big okb" id="knew">Biliyordum</button></div></div>`);
  bindRun(); $('#sp').onclick = () => say(w.en); $('#sp2').onclick = () => say(exampleText(w));
  const go = known => {
    introduce(w.id, known);
    RUN.xp += 4; logDay(true, Date.now() - shownAt, 'word'); advance();
  };
  $('#new').onclick = () => go(false); $('#knew').onclick = () => go(true);
}
function sectionHTML(s) {
  return `<div class="card"><h3>${esc(s.h)}</h3><p class="lbody">${md(s.body)}</p>${(s.examples || []).map(([e, t]) =>
    `<div class="exm"><button class="mini" data-say="${esc(e)}" aria-label="Dinle">🔊</button><div><div>${esc(e)}</div><div class="small mute">${esc(t)}</div></div></div>`).join('')}</div>`;
}
const bindSay = () => app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => say(b.dataset.say));
function stepLesson(st) {
  const l = LESSONS[st.id]; if (!l) return false;
  render(`${runHead()}<h2 class="ltitle">${esc(l.title)}</h2><p class="mute">Bölüm ${st.from + 1}–${st.to} / ${l.sections.length}</p>
    ${l.sections.slice(st.from, st.to).map(sectionHTML).join('')}${l.tips && l.tips.length ? `<div class="tip">💡 ${md(l.tips[Math.floor(st.from / 2) % l.tips.length])}</div>` : ''}
    <div class="sticky"><button class="big" id="next">Anladım, örnek çözelim</button></div>`);
  bindRun(); bindSay();
  $('#next').onclick = () => {
    S.lessons[st.id] = { pos: st.to >= l.sections.length ? 0 : st.to, last: today(), done: (S.lessons[st.id] && S.lessons[st.id].done) || st.to >= l.sections.length, n: st.to >= l.sections.length ? l.sections.length : (S.lessons[st.id] || {}).n || 0 };
    RUN.xp += 5; logDay(true, Date.now() - shownAt, 'word'); S.log[today()].words--; advance();
  };
}

function runDone() {
  stopClock();
  const r = RUN, qs = r.res, ok = qs.filter(x => x.ok).length;
  S.resume = null; RUN = null;
  let streak = '';
  if (r.daily) { if (markDay(r.day)) { r.xp += 20; streak = `🔥 ${S.streak} günlük seri!`; } S.totalSessions++; S.turn++; S.dailyDone = today(); }
  const before = rank().name; S.xp += r.xp; save();
  const wrong = qs.filter(x => !x.ok && (x.ref || x.word)), weak = {};
  wrong.forEach(x => { if (x.ref) { const q = getQ(x.ref); if (q) weak[q.topic] = (weak[q.topic] || 0) + 1; } });
  render(`<div class="result"><div class="em">${!qs.length || ok / qs.length >= .7 ? '🌟' : '💪'}</div><h2>${esc(r.title)} tamam</h2>
    ${streak ? `<p class="badge" style="font-size:16px">${streak}</p>` : ''}${rank().name !== before ? `<p>Yeni rütbe: <b>${rank().em} ${rank().name}</b></p>` : ''}
    <div class="stats"><div class="stat"><b>${ok}/${qs.length}</b><span>doğru</span></div><div class="stat"><b>${mmss(r.spent)}</b><span>süre</span></div><div class="stat"><b>+${r.xp}</b><span>XP</span></div></div>
    ${wrong.length ? `<div class="card" style="text-align:left"><h3>Tekrara alınanlar</h3><p class="small mute">Tekrar günü gelince aynı kuralı başka örnekte soracağım.</p>
      ${Object.keys(weak).map(t => `<div class="wl"><div class="grow">${label(t)[1]} ${label(t)[0]}</div><b>${weak[t]} yanlış</b></div>`).join('')}
      ${wrong.filter(x => x.word).map(x => `<div class="wl"><div class="grow w">${esc(x.word)}</div>${boxes(x.word)}</div>`).join('')}</div>` : ''}
    <button class="big" id="home">Ana sayfa</button></div>`);
  $('#home').onclick = home; beep('win'); if (qs.length) confetti();
}
