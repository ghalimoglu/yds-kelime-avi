'use strict';
/* =========================================================
   YDS Kelime Avı — tamamen çevrimdışı çalışan kelime oyunu
   ========================================================= */

// ---------- Veri ----------
const CATS = {
  v: { name: 'Fiiller', em: '⚡', color: 'var(--v)' },
  n: { name: 'İsimler', em: '📦', color: 'var(--n)' },
  a: { name: 'Sıfatlar', em: '🎨', color: 'var(--a)' },
  r: { name: 'Zarflar', em: '🚀', color: 'var(--r)' },
  c: { name: 'Bağlaçlar', em: '🔗', color: 'var(--c)' },
  p: { name: 'Phrasal V.', em: '🧩', color: 'var(--p)' },
};
const LEVELS = { 1: 'Kolay', 2: 'Orta', 3: 'Zor' };

const WORDS = window.YDS_RAW.trim().split('\n').map((line, i) => {
  const [en, tr, cat, lvl, ex, syn, tip, grp] = line.split('|');
  return {
    id: en, i, en, tr, cat, lvl: +lvl, ex, tip: tip || '', grp: grp || '',
    syn: (syn || '').split(',').map(s => s.trim()).filter(Boolean),
  };
});
// Ek kelimeler (data/w2-*.js): çeldiricileri ve cümle çevirisi hazır gelir
((window.YDS_DATA || {}).words2 || []).forEach(line => {
  const [en, tr, cat, lvl, ex, syn, tip, dis, exTr] = line.split('|').map(x => x.trim());
  if (!exTr || WORDS.some(w => w.id === en)) return;
  WORDS.push({ id: en, i: WORDS.length, en, tr, cat, lvl: +lvl, ex, tip, grp: '', syn: syn.split(',').map(s => s.trim()).filter(Boolean), dis: dis.split(',').map(s => s.trim()) });
  (window.YDS_DATA.wordTr = window.YDS_DATA.wordTr || {})[en] = exTr;
});
const BY_ID = Object.fromEntries(WORDS.map(w => [w.id, w]));

// ---------- Kayıt (localStorage) ----------
const KEY = 'yds_avi_v1';
const INTERVALS = Logic.BASE; // 1-3-7-14-30 gün (performansa göre uyarlanır)
const VERSION = 2;
const today = () => {
  const d = new Date();
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
};
function defaults() {
  return {
    words: {}, xp: 0, streak: 0, lastDay: null, best: 0, newPerDay: 6, sound: true, totalSessions: 0,
    // --- sürüm 2 ---
    v: VERSION,
    items: {},     // soru kimliği → tekrar kaydı
    topics: {},    // konu → istatistik
    types: {},     // soru tipi → istatistik
    log: {},       // gün → {n,c,ms,words}
    saved: [],     // kaydedilen sorular
    reported: {},  // hatalı bildirilen sorular (artık sorulmaz)
    custom: [],    // kullanıcının eklediği kelimeler {en,tr,ctx}
    lessons: {},   // ders → {pos,last}
    resume: null,  // yarım kalan antrenman/test
    exam: null,    // yarım kalan deneme
    exams: [],     // deneme geçmişi
    focus: null,   // deneme sonrası plan {topics:[],until}
    turn: 0,       // yeni kelime / konu sırası
    labTurn: 0,
    newDay: null,  // {d,n}: bugün tanışılan yeni kelime sayısı
    goal: null,    // {date:'YYYY-AA-GG'} sınav tarihi
    doneEx: {},    // çözülen hazır denemeler → gün
    set: {},
  };
}
const SET0 = { minutes: 10, learn: 'alt', lab: false, rate: 0.9, srOK: false };
let loadProblem = false;
let noSave = false; // yedeklenemeyen bozuk kaydın üstüne yazma
// Eski (v1) kayıt aynı anahtarda yaşamaya devam eder; geçişten önce ham hali yedeklenir.
function normalize(s) {
  const d = defaults(), out = Object.assign({}, d, s);
  for (const k of ['items', 'topics', 'types', 'log', 'reported', 'lessons', 'set', 'words', 'doneEx'])
    if (!out[k] || typeof out[k] !== 'object' || Array.isArray(out[k])) out[k] = {};
  for (const k of ['saved', 'custom', 'exams']) if (!Array.isArray(out[k])) out[k] = [];
  // Hasarlı alanlar uygulamayı açılamaz hale getirmesin
  const obj = x => x && typeof x === 'object' && !Array.isArray(x);
  for (const k of ['items', 'topics', 'types', 'log', 'lessons', 'words'])
    for (const i of Object.keys(out[k])) if (!obj(out[k][i])) delete out[k][i];
  out.saved = out.saved.filter(x => typeof x === 'string');
  out.custom = out.custom.filter(c => obj(c) && typeof c.en === 'string' && c.en && !BY_ID[c.en]); // havuza sonradan giren kelime iki kez görünmesin
  out.exams = out.exams.filter(e => obj(e) && e.n > 0);
  const rs = out.resume, ex = out.exam;
  if (!obj(rs) || !Array.isArray(rs.steps) || !rs.steps.every(obj) || !Array.isArray(rs.res) || !Number.isInteger(rs.i)) out.resume = null;
  if (!obj(ex) || !Array.isArray(ex.refs) || !ex.refs.length || !ex.refs.every(x => typeof x === 'string') || !obj(ex.ans) || !obj(ex.flag) || !obj(ex.t) || !Number.isInteger(ex.i)) out.exam = null;
  if (!obj(out.goal) || !/^\d{4}-\d\d-\d\d$/.test(out.goal.date)) out.goal = null;
  if (!obj(out.focus) || !Array.isArray(out.focus.topics)) out.focus = null;
  for (const k of ['xp', 'streak', 'best', 'newPerDay', 'totalSessions', 'turn', 'labTurn']) if (!Number.isFinite(out[k])) out[k] = d[k];
  out.set = Object.assign({}, SET0, out.set);
  if (!(out.set.minutes > 0)) out.set.minutes = SET0.minutes;
  out.v = VERSION;
  return out;
}
function load() {
  let raw = null;
  try { raw = localStorage.getItem(KEY); } catch (e) { return normalize({}); }
  if (!raw) return normalize({});
  try {
    const s = JSON.parse(raw);
    if (!s || typeof s.words !== 'object') throw new Error('biçim');
    if (!s.v) { try { localStorage.setItem(KEY + '_yedek_v1', raw); } catch (_) {} } // depolama doluysa bile kaydı kaybetme
    return normalize(s);
  } catch (e) {
    // Bozuk kaydın üstüne yazma: önce kenara koy
    try { localStorage.setItem(KEY + '_bozuk', raw); } catch (_) { noSave = true; }
    loadProblem = true;
    return normalize({});
  }
}
let S = load();
let saveWarned = false;
function save() {
  if (noSave) return;
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { if (!saveWarned) { saveWarned = true; setTimeout(() => toast('⚠️ İlerleme kaydedilemiyor: tarayıcı depolaması kapalı ya da dolu'), 500); } }
}
const ws = id => S.words[id] || (S.words[id] = { b: 0, due: 0, c: 0, w: 0, seen: false });
function logDay(ok, ms, kind) {
  const d = S.log[today()] || (S.log[today()] = { n: 0, c: 0, ms: 0, words: 0 });
  d.ms += Math.min(ms || 0, 180000);
  if (kind === 'word') d.words++; else if (kind === 'lab') d.lab = (d.lab || 0) + 1; else { d.n++; if (ok) d.c++; }
  const old = today() - 180;
  Object.keys(S.log).forEach(k => { if (+k < old) delete S.log[k]; });
}

// Yeni kelimeyle tanışma: ilk tekrar aynı gün değil, ertesi gün
function introduce(id, known) {
  const s = ws(id), t = today();
  if (!s.seen) S.newDay = S.newDay && S.newDay.d === t ? { d: t, n: S.newDay.n + 1 } : { d: t, n: 1 };
  const old = s.seen; s.seen = true; s.lt = t;
  s.b = old && !known ? 1 : Math.max(s.b, known ? 2 : 1); s.due = t + INTERVALS[s.b];
}
const newLeft = () => Math.max(0, S.newPerDay - (S.newDay && S.newDay.d === today() ? S.newDay.n : 0));
function grade(id, ok, ms) {
  const s = ws(id);
  s.seen = true;
  Logic.srs(s, ok, today(), ms || 0);
  logDay(ok, ms || 0, 'word');
  save();
}
const isMastered = id => (S.words[id] && S.words[id].b >= 4);

// ---------- Rütbe ----------
const RANKS = [
  [0, 'Çaylak', '🐣'], [150, 'Kelime Avcısı', '🏹'], [400, 'Sözlük Kurdu', '🐛'],
  [800, 'Cümle Ustası', '🧠'], [1400, 'Akademisyen', '🎓'], [2200, 'YDS Efsanesi', '👑'],
];
function rank(xp = S.xp) {
  let r = RANKS[0], next = null;
  for (let k = 0; k < RANKS.length; k++) {
    if (xp >= RANKS[k][0]) { r = RANKS[k]; next = RANKS[k + 1] || null; }
  }
  return { name: r[1], em: r[2], from: r[0], to: next ? next[0] : null };
}

// ---------- Yardımcılar ----------
const $ = (sel, el = document) => el.querySelector(sel);
const app = $('#app');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), Math.max(1600, msg.length * 60));
}

// Eş anlamlı olmasa da birbirinin örnek cümlesine uyan çiftler
const CLASH = new Set((
  'unless|until,because|while,once|provided that,since|once,in spite of|regardless of,in terms of|regardless of,apart from|instead of,' +
  'inadvertently|deliberately,currently|temporarily,frequently|rarely,slightly|rapidly,obviously|slightly,widely|frequently,gradually|considerably,' +
  'primarily|entirely,entirely|largely,look for|take up,take up|give up,bring up|look after,put up with|deal with,set up|take over,bring about|call for,' +
  'rule out|play down,shed light on|look into,step down|give in,take into account|look into,opt for|look into,draw on|shed light on,involve|require,' +
  'determine|affect,improve|increase,claim|suggest,claim|indicate,warn|suggest,contradict|confirm,diagnose|detect,eliminate|tackle,abolish|uphold,' +
  'uphold|alter,research|evidence,issue|challenge,significant|major,sudden|major,setback|drawback,beneficial|essential,beneficial|necessary,' +
  'suitable|harmful,suitable|available,major|common,major|complex,major|typical,major|enormous,major|considerable,sudden|significant,sudden|considerable,' +
  'initial|current,potential|major,significant|enormous,significant|various,necessary|appropriate,necessary|convenient,necessary|suitable,accurate|current,' +
  'convenient|beneficial,convenient|efficient,chronic|severe,chronic|intense,abundant|diverse,abundant|numerous,abundant|vast,distinct|profound,' +
  'distinct|remarkable,distinct|notable,dominant|stable,eager|reluctant,excessive|widespread,moderate|intense,mutual|profound,negligible|severe,' +
  'negligible|temporary,negligible|moderate,negligible|widespread,negligible|controversial,prevalent|severe,profound|severe,profound|temporary,' +
  'profound|notable,profound|remarkable,profound|negligible,rational|sustainable,rational|temporary,relevant|reliable,relevant|precise,reliable|sufficient,' +
  'reliable|precise,reliable|comprehensive,rigid|explicit,rigid|precise,severe|widespread,stable|severe,sustainable|reliable,sustainable|diverse,' +
  'sustainable|abundant,vast|diverse,widespread|profound,intense|severe,controversial|crucial,immense|excessive,immense|sufficient,adverse|substantial,' +
  'adverse|subtle,adverse|persistent,ambiguous|intricate,fierce|tremendous,fierce|unprecedented,imminent|inevitable,impartial|prudent,impartial|meticulous,' +
  'implicit|subtle,indigenous|obscure,intrinsic|tremendous,lucrative|viable,obscure|subtle,obscure|implicit,obscure|elusive,obsolete|scarce,' +
  'prudent|feasible,redundant|ambiguous,redundant|obscure,resilient|persistent,resilient|spontaneous,robust|viable,stringent|arbitrary,' +
  'substantial|unprecedented,substantial|tremendous,subtle|substantial,unprecedented|tremendous,viable|plausible,volatile|robust,volatile|resilient,' +
  'feasible|plausible,advantage|feature,advantage|aspect,aspect|benefit,aspect|purpose,benefit|feature,expert|survey,expert|source,feature|quality,' +
  'purpose|challenge,environment|population,component|indicator,component|requirement,criterion|priority,criterion|requirement,efficiency|capacity,' +
  'efficiency|revenue,framework|requirement,objective|priority,objective|requirement,objective|strategy,obstacle|threat,phenomenon|threat,' +
  'recession|decline,reluctance|tendency,requirement|priority,strategy|framework,welfare|diversity,adversity|hostility,adversity|catastrophe,' +
  'adversity|famine,adversity|turmoil,anomaly|discrepancy,anomaly|surge,aptitude|propensity,catastrophe|hazard,contamination|scarcity,' +
  'discrepancy|disparity,disparity|hostility,drawback|pitfall,drawback|constraint,famine|epidemic,famine|drought,famine|catastrophe,famine|outbreak,' +
  'hindrance|hazard,hindrance|setback,notion|consensus,setback|catastrophe,stimulus|hindrance,stimulus|setback,carry out|take part in,carry out|focus on,' +
  'consist of|depend on,consist of|look for,consist of|look after,run out of|depend on,turn down|take up,turn down|give up,deal with|get rid of,' +
  'deal with|figure out,deal with|wipe out,figure out|point out,keep up with|rely on,keep up with|deal with,lay off|get rid of,take over|get rid of,' +
  'take over|deal with,cut down on|get rid of,back up|put forward,cope with|do away with,do away with|put off,iron out|play down,opt for|put off,' +
  'put forward|draw on,put forward|look into,give rise to|stem from,eventually|nearly,eventually|recently,mostly|obviously,obviously|suddenly,' +
  'rarely|mostly,recently|nearly,slightly|suddenly,suddenly|frequently,suddenly|rarely,suddenly|eventually,widely|mostly,approximately|currently,' +
  'approximately|merely,considerably|consistently,currently|presumably,currently|entirely,entirely|ultimately,entirely|presumably,gradually|consistently,' +
  'largely|presumably,merely|presumably,merely|ultimately,merely|initially,presumably|primarily,subsequently|ultimately,subsequently|temporarily,' +
  'temporarily|presumably,temporarily|entirely,ultimately|presumably,adversely|profoundly,arbitrarily|deliberately,invariably|seemingly,readily|scarcely,' +
  'readily|invariably,virtually|seemingly,achieve|identify,claim|admit,claim|predict,consider|identify,contain|provide,develop|obtain,develop|provide,' +
  'develop|identify,encourage|require,encourage|persuade,identify|establish,improve|affect,increase|affect,increase|reduce,lack|obtain,maintain|achieve,' +
  'measure|affect,measure|increase,measure|reduce,observe|affect,observe|predict,predict|determine,prevent|reduce,reduce|measure,replace|affect,warn|claim,' +
  'warn|indicate,accelerate|inhibit,accelerate|trigger,accelerate|facilitate,accelerate|stimulate,adopt|assess,adopt|evaluate,adopt|promote,' +
  'assess|facilitate,assess|enhance,assess|accelerate,cease|expand,cease|suspend,confirm|justify,contradict|justify,detect|eliminate,emphasize|reveal,' +
  'encounter|overcome,enhance|transform,enhance|facilitate,estimate|anticipate,estimate|emphasize,estimate|confirm,estimate|deny,evaluate|enhance,' +
  'exploit|seek,facilitate|promote,imply|confirm,inhibit|stimulate,inhibit|promote,inhibit|facilitate,interpret|anticipate,interpret|evaluate,' +
  'interpret|assess,possess|exhibit,prohibit|restrict,pursue|abandon,restore|reinforce,restore|strengthen,reveal|estimate,reveal|conceal,stimulate|sustain,' +
  'sustain|accelerate,abolish|endorse,abolish|embrace,aggravate|prolong,alleviate|diminish,bolster|foster,circumvent|manipulate,circumvent|undermine,' +
  'curb|mitigate,curb|offset,deplete|diminish,deplete|jeopardize,deteriorate|fluctuate,dwindle|fluctuate,exacerbate|prolong,exacerbate|provoke,' +
  'exacerbate|induce,impede|prolong,induce|prolong,jeopardize|undermine,mitigate|offset,offset|exacerbate,refute|bolster,refute|undermine,' +
  'refute|scrutinize,thrive|deteriorate,thrive|dwindle,undermine|erode,undertake|endorse,although|while,nevertheless|on the other hand,' +
  'nonetheless|on the other hand'
).split(','));
// İki kelime aynı boşluğa uyabilir mi? (çeldirici seçerken kaçınılır)
function related(a, b) {
  if (CLASH.has(a.en + '|' + b.en) || CLASH.has(b.en + '|' + a.en)) return true;
  if (a.grp && a.grp === b.grp) return true;
  const low = x => x.toLowerCase();
  if (a.syn.map(low).includes(low(b.en)) || b.syn.map(low).includes(low(a.en))) return true;
  // eş anlamlıları ortak olan kelimeler de aynı boşluğa uyabilir
  if (a.syn.some(x => b.syn.map(low).includes(low(x)))) return true;
  const first = w => w.tr.split(',')[0].trim();
  return first(a) === first(b);
}
function distractors(word, n = 3) {
  if (word.dis) { const d = word.dis.map(i => BY_ID[i]).filter(Boolean); if (d.length >= n) return shuffle(d).slice(0, n); }
  // İlk havuzun çakışma listesi (CLASH) yalnız kendi kelimeleri için hazırlandı
  const cands = WORDS.filter(w => !w.dis && w.cat === word.cat && w !== word && !related(word, w));
  // aynı seviyeyi tercih et, biraz da rastgelelik
  const scored = shuffle(cands).sort((x, y) => Math.abs(x.lvl - word.lvl) - Math.abs(y.lvl - word.lvl));
  return scored.slice(0, n);
}
// Boşluktan önceki "a/an" cevabı ele vermesin: soruda "a/an", cevapta doğrusu
const ART = /\b(a|an)\s+$/i;
function splitEx(w, answer) {
  let [pre, post = ''] = w.ex.split('___');
  const m = pre.match(ART);
  if (m) {
    const art = answer ? (/^[aeiou]/i.test(answer) ? 'an' : 'a') : 'a/an';
    const fixed = m[1][0] === 'A' ? cap(art) : art;
    pre = pre.slice(0, m.index) + fixed + ' ';
  }
  return [pre, post];
}
const startsSentence = pre => /(^|[.!?])\s*$/.test(pre);
function fillWord(w, word) {
  const [pre, post] = splitEx(w, word);
  return [pre, startsSentence(pre) ? cap(word) : word, post];
}
function exampleHTML(w) {
  const [pre, ans, post] = fillWord(w, w.en);
  return esc(pre) + '<b>' + esc(ans) + '</b>' + esc(post);
}
function exampleText(w) { return fillWord(w, w.en).join(''); }

// ---------- Ses ----------
let actx = null;
function beep(type) {
  if (!S.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    const seq = type === 'ok' ? [[660, 0], [880, .09]] : type === 'win' ? [[523, 0], [659, .1], [784, .2], [1046, .3]] : [[220, 0], [180, .12]];
    seq.forEach(([f, t]) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type === 'bad' ? 'sawtooth' : 'triangle';
      o.frequency.value = f;
      const st = actx.currentTime + t;
      g.gain.setValueAtTime(0.0001, st);
      g.gain.exponentialRampToValueAtTime(type === 'bad' ? 0.06 : 0.15, st + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, st + 0.18);
      o.connect(g).connect(actx.destination);
      o.start(st); o.stop(st + 0.2);
    });
  } catch (e) {}
}
let enVoice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices();
  enVoice = vs.find(v => S.set.voice && v.name === S.set.voice) || vs.find(v => /en[-_]US/i.test(v.lang) && /Samantha|Alex|Google/i.test(v.name)) ||
    vs.find(v => /en[-_](US|GB)/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function say(text, rate, onend) {
  if (!('speechSynthesis' in window)) return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US'; u.rate = rate || S.set.rate || 0.9;
  if (onend) { u.onend = () => onend(); u.onerror = e => onend(e.error || 'error'); }
  if (enVoice) u.voice = enVoice;
  speechSynthesis.speak(u);
  return true;
}

// ---------- Konfeti ----------
let confRun = 0;
function confetti() {
  const run = ++confRun, W = innerWidth, H = innerHeight; // iPhone'da yükseklik animasyon sürerken değişebilir
  const c = $('#confetti'), x = c.getContext('2d');
  c.width = W * devicePixelRatio; c.height = H * devicePixelRatio; c.style.display = 'block';
  x.scale(devicePixelRatio, devicePixelRatio);
  const cols = ['#ffb020', '#ff6fd8', '#2fd18a', '#6aa9ff', '#a66bff', '#fff'];
  const ps = Array.from({ length: 140 }, () => ({
    x: W / 2, y: H * 0.35, vx: (Math.random() - .5) * 14, vy: Math.random() * -14 - 4,
    s: Math.random() * 7 + 4, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: cols[Math.random() * cols.length | 0],
  }));
  let f = 0;
  (function tick() {
    if (run !== confRun) return; // yenisi başladı
    x.clearRect(0, 0, W, H);
    ps.forEach(p => {
      p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore();
    });
    if (++f < 180) requestAnimationFrame(tick); else { c.width = c.height = 0; c.style.display = 'none'; }
  })();
}

// ---------- Sürükle-bırak (iOS dahil dokunmatik uyumlu) ----------
// opts: { dropSel, onDrop(targetEl), onTap() }
function draggable(el, opts) {
  let sx, sy, ghost = null, over = null, id = null;
  el.addEventListener('pointerdown', e => {
    if (el.classList.contains('used')) return;
    id = e.pointerId; sx = e.clientX; sy = e.clientY;
    el.setPointerCapture(id);
  });
  el.addEventListener('pointermove', e => {
    if (e.pointerId !== id) return;
    if (!ghost && Math.hypot(e.clientX - sx, e.clientY - sy) > 6) {
      ghost = el.cloneNode(true);
      ghost.classList.add('ghost-drag'); ghost.classList.remove('sel');
      document.body.appendChild(ghost);
      el.style.opacity = '.3';
    }
    if (ghost) {
      ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px';
      const t = document.elementFromPoint(e.clientX, e.clientY);
      const d = t && t.closest(opts.dropSel);
      if (d !== over) { over && over.classList.remove('over'); over = d; over && over.classList.add('over'); }
    }
  });
  const end = e => {
    if (e.pointerId !== id) return;
    id = null;
    if (ghost) {
      ghost.remove(); ghost = null; el.style.opacity = '';
      if (over) { over.classList.remove('over'); const d = over; over = null; opts.onDrop(d); }
    } else if (e.type === 'pointerup') {
      opts.onTap && opts.onTap();
    }
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
}

// =========================================================
// EKRANLAR
// =========================================================
function render(html) { document.body.classList.remove('hasnav'); app.innerHTML = '<div class="fade">' + html + '</div>'; window.scrollTo(0, 0); }

// ---------- Ana sayfa ----------
function dailyPlan(quota = newLeft()) {
  const t = today();
  const due = WORDS.filter(w => S.words[w.id] && S.words[w.id].seen && S.words[w.id].due <= t)
    .sort((a, b) => S.words[a.id].due - S.words[b.id].due).slice(0, 10);
  // yeni kelimeler: kolaydan zora, kategorileri karıştırarak
  const unseen = WORDS.filter(w => !(S.words[w.id] && S.words[w.id].seen));
  const fresh = [];
  for (const lv of [1, 2, 3]) {
    const pool = unseen.filter(w => w.lvl === lv);
    const byCat = {};
    pool.forEach(w => (byCat[w.cat] = byCat[w.cat] || []).push(w));
    const cats = Object.keys(byCat);
    let k = 0;
    while (fresh.length < quota && cats.some(c => byCat[c].length)) {
      const c = cats[k++ % cats.length];
      if (byCat[c].length) fresh.push(byCat[c].shift());
    }
    if (fresh.length >= quota) break;
  }
  return { due, fresh };
}

function wordHome() {
  const r = rank();
  const pct = r.to ? Math.round((S.xp - r.from) / (r.to - r.from) * 100) : 100;
  const doneToday = S.lastDay === today();
  const { due, fresh } = dailyPlan();
  const mastered = WORDS.filter(w => isMastered(w.id)).length;
  const seen = WORDS.filter(w => S.words[w.id] && S.words[w.id].seen).length;
  const streakAlive = S.lastDay === today() || S.lastDay === today() - 1;

  const catRows = Object.entries(CATS).map(([k, c]) => {
    const all = WORDS.filter(w => w.cat === k);
    const m = all.filter(w => isMastered(w.id)).length;
    const s = all.filter(w => S.words[w.id] && S.words[w.id].seen).length;
    return `<div class="catrow"><div><span class="dot" style="background:${c.color}"></span>${c.name}</div>
      <div class="progress"><i style="width:${s / all.length * 100}%;background:${c.color};opacity:.45;position:relative">
      </i></div><div class="small mute" style="text-align:right">${m}/${all.length}</div></div>`;
  }).join('');

  render(`
    <div class="gamehead"><button class="close" id="back" aria-label="Geri">‹</button><h2 class="grow">Kelime Avı</h2></div>
    <div class="topbar">
      <div class="pill">🔥 ${streakAlive ? S.streak : 0} <span class="small mute">gün</span></div>
      <div class="pill">💎 ${S.xp} XP</div>
      <button class="iconbtn" id="settings" aria-label="Ayarlar">⚙️</button>
    </div>

    <div class="card hero">
      <div class="badge" style="background:#ffffff26">${r.em} ${r.name}</div>
      <h2>Kelime görevi</h2>
      <p>${doneToday
        ? 'Bugünkü çalışman tamam. İstersen kelimelerle devam et.'
        : `${fresh.length} yeni kelime · ${due.length} tekrar · oyunlarla`}</p>
      <button class="big" id="daily">${doneToday ? 'Bir tur daha oyna' : 'Başla ▶'}</button>
      <div class="row" style="margin-top:14px;gap:8px">
        <div class="progress grow" style="background:#0003"><i style="width:${pct}%;background:#fff"></i></div>
        <span class="small" style="opacity:.85">${r.to ? (r.to - S.xp) + ' XP → sonraki rütbe' : 'Zirvedesin!'}</span>
      </div>
    </div>

    <div class="grid2" style="margin-bottom:14px">
      <button class="tile" data-mode="sentence"><div class="em">🧲</div><b>Cümleye Sürükle</b><span>Kelimeyi boşluğa taşı</span></button>
      <button class="tile" data-mode="match"><div class="em">🔀</div><b>Eşleştir</b><span>İngilizce ↔ Türkçe</span></button>
      <button class="tile" data-mode="speed"><div class="em">⏱️</div><b>Hız Turu</b><span>60 saniye, kaç doğru?</span></button>
      <button class="tile" data-mode="learn"><div class="em">🃏</div><b>Kartlar</b><span>İpuçlarıyla öğren</span></button>
    </div>

    <div class="card">
      <div class="row between" style="margin-bottom:6px">
        <h3>İlerleme</h3>
        <button class="small" id="list" style="min-height:44px;padding:0 6px;color:var(--accent);font-weight:800">Kelime listesi ›</button>
      </div>
      <div class="small mute" style="margin-bottom:6px">${seen} kelime görüldü · ${mastered} kelime ezberlendi / ${WORDS.length}</div>
      ${catRows}
    </div>
    <div class="card"><h3 style="margin-bottom:8px">Kelime bilgisi konuları</h3>${lessonLinks('vocab')}</div>
    ${S.custom.length ? `<div class="card"><h3 style="margin-bottom:8px">Benim eklediklerim (${S.custom.length})</h3>${customList()}</div>` : ''}
  `);
  bindCustom(wordHome);
  $('#back').onclick = home;
  $('#daily').onclick = () => startDaily();
  $('#settings').onclick = settings;
  bindLessonLinks();
  $('#list').onclick = () => wordList('all');
  app.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => freeSetup(b.dataset.mode));
}

// ---------- Oturum motoru ----------
// Bir oturum = adımlar dizisi. Her adım bir oyun ekranı.
let SES = null;
function newSession(steps, title) {
  SES = { steps, idx: 0, xp: 0, correct: 0, wrong: 0, combo: 0, bestCombo: 0, title, learned: new Set(), daily: false };
  nextStep();
}
function nextStep() {
  if (SES.idx >= SES.steps.length) return finish();
  const st = SES.steps[SES.idx++];
  st();
}
function addXP(n) { SES.xp += n; }
function hit(id) {
  SES.correct++; SES.combo++; SES.bestCombo = Math.max(SES.bestCombo, SES.combo);
  const bonus = SES.combo >= 3 ? 5 : 0;
  addXP(10 + bonus);
  if (id) { grade(id, true); SES.learned.add(id); }
  beep('ok');
  if (SES.combo === 3 || SES.combo === 6 || SES.combo === 10) toast(`🔥 ${SES.combo} combo! +bonus XP`);
}
function miss(id) {
  SES.wrong++; SES.combo = 0;
  if (id) { grade(id, false); SES.learned.add(id); }
  beep('bad');
}
// Uygulama içi onay penceresi (confirm() iOS ana ekran uygulamasında çirkin duruyor)
function ask(msg, yes, danger) {
  return new Promise(res => {
    const m = document.createElement('div');
    m.className = 'modal';
    m.innerHTML = `<div class="modal-box"><p>${msg}</p><div class="grid2">
      <button class="big ghost" data-a="0">Vazgeç</button>
      <button class="big ${danger ? 'badb' : ''}" data-a="1">${yes}</button></div></div>`;
    document.body.appendChild(m);
    m.onclick = e => {
      const b = e.target.closest('[data-a]');
      if (!b && e.target !== m) return;
      m.remove(); res(b ? b.dataset.a === '1' : false);
    };
  });
}
function quit() {
  const ses = SES;
  ask('Oturumdan çıkmak istiyor musun?<br><span class="mute">Kazandığın XP kaydedilecek.</span>', 'Çık').then(ok => {
    if (!ok || SES !== ses) return;
    if (ses.timer) clearInterval(ses.timer);
    S.xp += ses.xp; save(); SES = null; home();
  });
}
function head(progress) {
  return `<div class="gamehead">
    <button class="close" id="quit" aria-label="Çık">✕</button>
    <div class="progress"><i style="width:${Math.round(progress * 100)}%"></i></div>
    <div class="combo">${SES.combo >= 2 ? '🔥' + SES.combo : ''}</div>
  </div>`;
}
function bindQuit() { const q = $('#quit'); if (q) q.onclick = quit; }

function intro(em, title, text, btn = 'Hadi!') {
  return () => {
    render(`<div class="step-intro"><div class="em">${em}</div><h2>${title}</h2><p>${text}</p>
      <button class="big" id="go">${btn}</button></div>`);
    $('#go').onclick = nextStep;
  };
}

function startDaily() {
  const { due, fresh } = dailyPlan();
  let pool = [...fresh, ...due];
  // tekrar yoksa ve yeni de bittiyse rastgele görülmüş kelimelerle oyna
  if (pool.length < 4) {
    const seen = shuffle(WORDS.filter(w => S.words[w.id] && S.words[w.id].seen));
    pool = [...pool, ...seen].slice(0, 8);
  }
  if (pool.length < 4) pool = [...pool, ...shuffle(WORDS)].slice(0, 6);
  pool = [...new Map(pool.map(w => [w.id, w])).values()];

  const steps = [];
  if (fresh.length) {
    steps.push(intro('🦉', 'Yeni kelimelerle tanış', `Bugün <b>${fresh.length}</b> yeni YDS kelimesi öğreneceksin. Kartı çevir, ipucunu oku, sesini dinle.`));
    steps.push(() => learnStep(fresh, 0));
  }
  const matchSet = shuffle(pool).slice(0, 6);
  steps.push(intro('🔀', 'Eşleştirme', 'İngilizce kelimeyi sürükleyip doğru Türkçe anlamın üstüne bırak. (Dokunarak da seçebilirsin.)'));
  steps.push(() => matchStep(matchSet));
  steps.push(intro('🧲', 'Cümleye yerleştir', 'YDS tam olarak bunu sorar: boşluğa hangi kelime gelir? Doğru kelimeyi cümledeki boşluğa sürükle.'));
  const sq = shuffle(pool).slice(0, 10);
  steps.push(() => sentenceStep(sq, 0));
  steps.push(intro('⏱️', 'Hız Turu', '60 saniye! Ne kadar çok doğru, o kadar çok XP. Düşünme, hisset!', 'Başlat'));
  const seenPool = WORDS.filter(w => S.words[w.id] && S.words[w.id].seen);
  steps.push(() => speedStep(seenPool.length >= 8 ? seenPool : [...seenPool, ...pool]));
  newSession(steps, 'Günlük görev');
  SES.daily = true; SES.day = today();
}

// ---------- Serbest oyun seçimi ----------
let FREE = { cats: new Set(Object.keys(CATS)), lvls: new Set([1, 2, 3]) };
function freeSetup(mode) {
  const names = { sentence: '🧲 Cümleye Sürükle', match: '🔀 Eşleştir', speed: '⏱️ Hız Turu', learn: '🃏 Kartlar' };
  const draw = () => {
    const pool = WORDS.filter(w => FREE.cats.has(w.cat) && FREE.lvls.has(w.lvl));
    render(`
      <div class="gamehead"><button class="close" id="back" aria-label="Geri">‹</button><h2 class="grow">${names[mode]}</h2></div>
      <div class="label">Kategori</div>
      <div class="seg" id="cats">${Object.entries(CATS).map(([k, c]) =>
        `<button data-c="${k}" class="${FREE.cats.has(k) ? 'on' : ''}">${c.em} ${c.name}</button>`).join('')}</div>
      <div class="label">Zorluk</div>
      <div class="seg" id="lvls">${Object.entries(LEVELS).map(([k, n]) =>
        `<button data-l="${k}" class="${FREE.lvls.has(+k) ? 'on' : ''}">${'★'.repeat(k)} ${n}</button>`).join('')}</div>
      <p class="mute">${pool.length} kelime seçili. Zor kelimeler ve hata yaptıkların öne çıkar.</p>
      <button class="big" id="go" ${pool.length < 4 ? 'disabled' : ''}>Oyna ▶</button>
    `);
    $('#back').onclick = wordHome;
    app.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
      const k = b.dataset.c; FREE.cats.has(k) ? FREE.cats.delete(k) : FREE.cats.add(k); draw();
    });
    app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => {
      const k = +b.dataset.l; FREE.lvls.has(k) ? FREE.lvls.delete(k) : FREE.lvls.add(k); draw();
    });
    $('#go').onclick = () => {
      // zayıf kelimeleri öne al
      const weight = w => { const s = S.words[w.id]; return s ? (s.b * 2 - s.w) + Math.random() * 3 : Math.random() * 3 - 1; };
      const sorted = pool.slice().sort((a, b) => weight(a) - weight(b));
      if (mode === 'sentence') newSession([() => sentenceStep(sorted.slice(0, 10), 0)], 'Cümle');
      if (mode === 'match') newSession([() => matchStep(shuffle(sorted.slice(0, 12)).slice(0, 6)), () => matchStep(shuffle(sorted.slice(6, 18)).slice(0, 6))].slice(0, sorted.length >= 10 ? 2 : 1), 'Eşleştir');
      if (mode === 'speed') newSession([() => speedStep(pool)], 'Hız');
      if (mode === 'learn') newSession([() => learnStep(sorted.slice(0, 8), 0)], 'Kartlar');
    };
  };
  draw();
}

// ---------- 1) Öğrenme kartları ----------
function learnStep(list, i) {
  if (i >= list.length) return nextStep();
  const w = list[i], c = CATS[w.cat];
  render(`
    ${head(i / list.length)}
    <div class="flip" id="flip"><div class="flip-in">
      <div class="face">
        <div class="row between"><span class="badge" style="color:${c.color}">${c.em} ${c.name}</span>
          <span class="badge lv${w.lvl}">${'★'.repeat(w.lvl)} ${LEVELS[w.lvl]}</span></div>
        <div class="word">${esc(w.en)}</div>
        <button class="speak" id="sp1">🔊 Dinle</button>
        <p class="hint" style="margin-top:22px">Anlamını tahmin et, sonra kartı çevir 👆</p>
      </div>
      <div class="face back">
        <div class="row between"><span class="badge" style="color:${c.color}">${c.em} ${c.name}</span>
          <button class="speak" id="sp2" aria-label="Cümleyi dinle" style="margin:0">🔊</button></div>
        <div class="word" style="font-size:32px;margin-top:14px">${esc(w.en)}</div>
        <div class="tr">${esc(w.tr)}</div>
        ${w.syn.length ? `<div class="syn">≈ ${esc(w.syn.join(', '))}</div>` : ''}
        <div class="ex">“${exampleHTML(w)}”</div>
        ${w.tip ? `<div class="tip">💡 ${esc(w.tip)}</div>` : ''}
      </div>
    </div></div>
    <div id="btns"><button class="big ghost" id="turn">Kartı çevir</button></div>
  `);
  bindQuit();
  const flip = $('#flip');
  const turn = () => {
    if (flip.classList.contains('on')) return;
    flip.classList.add('on');
    say(w.en);
    $('#btns').innerHTML = `<div class="grid2"><button class="big ghost" id="new">🆕 Yeni öğrendim</button>
      <button class="big okb" id="knew">✅ Biliyordum</button></div>`;
    $('#new').onclick = () => { introduce(w.id, false); save(); addXP(3); learnStep(list, i + 1); };
    $('#knew').onclick = () => { introduce(w.id, true); save(); addXP(5); learnStep(list, i + 1); };
  };
  flip.onclick = e => { if (!e.target.closest('.speak')) turn(); };
  $('#turn').onclick = turn;
  $('#sp1').onclick = () => say(w.en);
  $('#sp2').onclick = () => say(exampleText(w));
}

// ---------- 2) Eşleştirme ----------
function matchStep(set) {
  // Aynı Türkçe anlamı paylaşan iki kelime aynı turda çıkmasın
  const mean = w => w.tr.toLocaleLowerCase('tr').split(/[,;]/).map(x => x.trim());
  set = set.reduce((a, w) => a.some(x => mean(x).some(m => mean(w).includes(m))) ? a : [...a, w], []);
  if (set.length < 2) return nextStep();
  let left = set.length, mistakes = new Set(), selected = null;
  render(`
    ${head(0)}
    <div class="qtitle">Kelimeyi anlamına sürükle</div>
    <div class="pool" id="pool">${shuffle(set).map(w => `<div class="chip" data-id="${esc(w.id)}">${esc(w.en)}</div>`).join('')}</div>
    <div class="targets">${shuffle(set).map(w => `<div class="target" data-id="${esc(w.id)}">
      <div class="t">${esc(w.tr)}</div><div class="drop">?</div></div>`).join('')}</div>
  `);
  bindQuit();
  const bar = app.querySelector('.gamehead .progress i');
  const tryMatch = (chip, target) => {
    const id = chip.dataset.id;
    if (target.classList.contains('done')) return;
    if (target.dataset.id === id) {
      target.classList.add('done');
      target.querySelector('.drop').textContent = BY_ID[id].en;
      chip.classList.add('used'); chip.classList.remove('sel');
      say(BY_ID[id].en);
      if (mistakes.has(id)) { SES.combo = 0; beep('ok'); addXP(4); } else hit(id);
      left--;
      bar.style.width = ((set.length - left) / set.length * 100) + '%';
      if (left === 0) setTimeout(nextStep, 700);
    } else {
      if (!mistakes.has(id)) { mistakes.add(id); miss(id); } else beep('bad');
      target.classList.remove('badf'); void target.offsetWidth; target.classList.add('badf');
    }
    selected = null;
    app.querySelectorAll('.chip.sel').forEach(c => c.classList.remove('sel'));
  };
  app.querySelectorAll('.chip').forEach(chip => draggable(chip, {
    dropSel: '.target',
    onDrop: t => tryMatch(chip, t),
    onTap: () => {
      app.querySelectorAll('.chip.sel').forEach(c => c.classList.remove('sel'));
      selected = chip; chip.classList.add('sel'); say(BY_ID[chip.dataset.id].en);
    },
  }));
  app.querySelectorAll('.target').forEach(t => t.onclick = () => { if (selected) tryMatch(selected, t); });
}

// ---------- 3) Cümleye sürükle-bırak ----------
function sentenceStep(list, i) {
  if (i >= list.length) return nextStep();
  const w = list[i];
  const opts = shuffle([w, ...distractors(w, 3)]);
  const [pre, post] = splitEx(w, null);
  const atStart = startsSentence(pre);
  render(`
    ${head(i / list.length)}
    <div class="qtitle">${CATS[w.cat].em} Boşluğa hangisi gelir? <span class="badge lv${w.lvl}" style="margin-left:6px">${'★'.repeat(w.lvl)}</span></div>
    <div class="sentence">${esc(pre)}<span class="slot" id="slot">&nbsp;</span>${esc(post || '')}</div>
    <div class="chips">${opts.map(o => `<div class="chip" data-id="${esc(o.id)}">${esc(o.en)}</div>`).join('')}</div>
    <div class="feedback" id="fb"></div>
  `);
  bindQuit();
  const slot = $('#slot');
  let answered = false;
  const answer = chip => {
    if (answered) return;
    answered = true;
    const id = chip.dataset.id, ok = id === w.id;
    slot.textContent = atStart ? cap(BY_ID[id].en) : BY_ID[id].en;
    // a/an'ı seçilen kelimeye göre düzelt
    const [p2] = splitEx(w, BY_ID[id].en);
    if (p2 !== pre) slot.parentNode.firstChild.textContent = p2;
    slot.classList.add(ok ? 'okf' : 'badf');
    chip.classList.add('used');
    app.querySelectorAll('.chip').forEach(c => c.style.pointerEvents = 'none');
    ok ? hit(w.id) : miss(w.id);
    const fb = $('#fb');
    fb.className = 'feedback ' + (ok ? 'ok' : 'bad');
    const picked = BY_ID[id];
    fb.innerHTML = `
      <h3>${ok ? ['Harika! 🎯', 'Süper! ✨', 'Tam isabet! 🔥', 'Aynen böyle! 💪'][Math.random() * 4 | 0] : 'Olmadı 😅'}</h3>
      <p>${ok ? '' : `Doğrusu: <b>${esc(w.en)}</b><br>`}<b>${esc(w.en)}</b> = ${esc(w.tr)}
      ${!ok ? `<br><span class="mute">(${esc(picked.en)} = ${esc(picked.tr)})</span>` : ''}
      ${window.YDS_DATA.wordTr && window.YDS_DATA.wordTr[w.en] ? `<br><span style="opacity:.85">${esc(window.YDS_DATA.wordTr[w.en])}</span>` : ''}
      ${w.tip ? `<br><span style="opacity:.85">💡 ${esc(w.tip)}</span>` : ''}</p>
      <div class="row"><button class="big ghost" id="spk" aria-label="Cümleyi dinle" style="width:64px;flex:none">🔊</button>
      <button class="big ${ok ? 'okb' : 'badb'} grow" id="next">Devam</button></div>`;
    requestAnimationFrame(() => fb.classList.add('show'));
    if (!ok && list.filter(x => x === w).length < 2) list.push(w); // yanlışı tur sonunda bir kez daha sor
    $('#spk').onclick = () => say(exampleText(w));
    $('#next').onclick = () => sentenceStep(list, i + 1);
    if (ok) say(exampleText(w));
  };
  app.querySelectorAll('.chip').forEach(chip => draggable(chip, {
    dropSel: '#slot', onDrop: () => answer(chip), onTap: () => answer(chip),
  }));
}

// ---------- 4) Hız turu ----------
function speedStep(pool) {
  pool = pool.length >= 4 ? pool : WORDS;
  let time = 60, score = 0, last = null, timer = null, locked = false;
  const askQ = () => {
    let w; do { w = pool[Math.random() * pool.length | 0]; } while (w === last && pool.length > 1);
    last = w;
    const dir = Math.random() < 0.5; // true: EN→TR
    const opts = shuffle([w, ...distractors(w, 3)]);
    const box = $('#q');
    box.innerHTML = `
      <div class="qword" style="${dir ? '' : 'font-size:26px'}">${esc(dir ? w.en : w.tr)}</div>
      <div class="qsub">${dir ? 'Türkçesi hangisi?' : 'İngilizcesi hangisi?'}</div>
      <div class="opts">${opts.map(o => `<button class="opt" data-id="${esc(o.id)}">${esc(dir ? o.tr : o.en)}</button>`).join('')}</div>`;
    box.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (locked) return; locked = true;
      const ok = b.dataset.id === w.id;
      b.classList.add(ok ? 'okf' : 'badf');
      if (!ok) box.querySelector(`.opt[data-id="${CSS.escape(w.id)}"]`).classList.add('okf');
      if (ok) { score++; hit(null); } else miss(null);
      $('#sc').textContent = score;
      setTimeout(() => { locked = false; if (time > 0) askQ(); }, ok ? 350 : 1100);
    });
  };
  render(`
    ${head(0)}
    <div class="row between"><div class="pill">✅ <span id="sc">0</span></div><div class="timer" id="tm">60</div><div style="width:70px"></div></div>
    <div id="q"></div>
  `);
  bindQuit();
  const bar = app.querySelector('.gamehead .progress i');
  askQ();
  timer = SES.timer = setInterval(() => {
    if (!document.body.contains($('#tm'))) return clearInterval(timer);
    time--;
    $('#tm').textContent = time;
    bar.style.width = ((60 - time) / 60 * 100) + '%';
    if (time <= 10) $('#tm').classList.add('low');
    if (time <= 0) {
      clearInterval(timer);
      if (score > (S.best || 0)) { S.best = score; save(); toast('🏆 Yeni rekor: ' + score); }
      setTimeout(nextStep, 600);
    }
  }, 1000);
}

// Günlük seriyi işler; bugün ilk kez tamamlandıysa true döner
function markDay(start) { // start: çalışmanın başladığı gün
  const t = today();
  if (S.lastDay === t || S.lastDay === t + 1) return false;
  S.streak = S.lastDay === t - 1 || (start === t - 1 && S.lastDay === t - 2) ? S.streak + 1 : 1;
  S.lastDay = t;
  return true;
}

// ---------- Sonuç ----------
function finish() {
  const s = SES;
  let streakMsg = '';
  if (s.daily) {
    if (markDay(s.day)) { streakMsg = `🔥 ${S.streak} günlük seri!`; s.xp += 20; }
    S.totalSessions++;
  }
  const before = rank();
  S.xp += s.xp; save();
  const after = rank();
  const total = s.correct + s.wrong;
  const acc = total ? Math.round(s.correct / total * 100) : 100;
  const em = acc >= 90 ? '🏆' : acc >= 70 ? '🌟' : acc >= 50 ? '👍' : '💪';
  render(`
    <div class="result">
      <div class="em">${em}</div>
      <h2 style="font-size:30px;margin-top:8px">${acc >= 70 ? 'Muhteşem iş!' : 'Güzel çalıştın!'}</h2>
      ${streakMsg ? `<p style="font-size:20px;font-weight:800;color:var(--accent)">${streakMsg}</p>` : ''}
      ${after.name !== before.name ? `<p style="font-size:18px">Yeni rütbe: <b>${after.em} ${after.name}</b></p>` : ''}
      <div class="stats">
        <div class="stat"><b>+${s.xp}</b><span>XP</span></div>
        <div class="stat"><b>%${acc}</b><span>doğruluk</span></div>
        <div class="stat"><b>${s.bestCombo}</b><span>en iyi combo</span></div>
      </div>
      ${s.learned.size ? `<div class="card" style="text-align:left"><h3 style="margin-bottom:8px">Bu turdaki kelimeler</h3>
        ${[...s.learned].map(id => BY_ID[id]).map(w => `<div class="wl"><div class="grow"><div class="w">${esc(w.en)}</div>
        <div class="m">${esc(w.tr)}</div></div>${boxes(w.id)}</div>`).join('')}</div>` : ''}
      <button class="big" id="home">Ana sayfa</button>
    </div>`);
  confetti(); beep('win');
  $('#home').onclick = home;
  SES = null;
}
function boxes(id) {
  const b = (S.words[id] && S.words[id].b) || 0;
  return `<div class="boxes" title="Ezber seviyesi">${[1, 2, 3, 4, 5].map(k => `<i class="${b >= k ? 'f' : ''}"></i>`).join('')}</div>`;
}

// ---------- Kelime listesi ----------
function wordList(filter) {
  const list = WORDS.filter(w => filter === 'all' || w.cat === filter);
  render(`
    <div class="gamehead"><button class="close" id="back" aria-label="Geri">‹</button><h2 class="grow">Kelime Listesi</h2></div>
    <div class="seg"><button data-f="all" class="${filter === 'all' ? 'on' : ''}">Tümü</button>
      ${Object.entries(CATS).map(([k, c]) => `<button data-f="${k}" class="${filter === k ? 'on' : ''}">${c.em} ${c.name}</button>`).join('')}</div>
    ${[1, 2, 3].map(lv => {
      const l = list.filter(w => w.lvl === lv);
      if (!l.length) return '';
      return `<div class="label" style="margin-top:14px">${'★'.repeat(lv)} ${LEVELS[lv]}</div>` + l.map(w => `
        <div class="wl" data-say="${esc(w.en)}"><div class="grow"><div class="w">${esc(w.en)}
          <span class="small" style="color:${CATS[w.cat].color}">· ${CATS[w.cat].name}</span></div>
          <div class="m">${esc(w.tr)}</div></div>${boxes(w.id)}</div>`).join('');
    }).join('')}
    <p class="small mute center" style="margin-top:20px">Yeşil çubuklar ezber seviyesini gösterir. 4+ çubuk = ezberlendi. Dinlemek için kelimeye dokun.</p>
  `);
  $('#back').onclick = wordHome;
  app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => wordList(b.dataset.f));
  app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => say(b.dataset.say));
}
