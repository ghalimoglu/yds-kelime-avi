#!/usr/bin/env node
// İçerik doğrulayıcı: node tools/validate.js [dosya ...]
// Şemayı, cevap anahtarlarını ve çelişkileri denetler. Hata varsa çıkış kodu 1.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : fs.readdirSync(path.join(ROOT, 'data')).filter(f => f.endsWith('.js')).map(f => path.join(ROOT, 'data', f));

const TOPICS = new Set(['tenses', 'passive', 'modals', 'conditionals', 'relatives', 'noun_clauses', 'adverbial', 'conjunctions',
  'prepositions', 'gerund_inf', 'participles', 'pronouns_quant', 'comparisons', 'parallel',
  'academic_vocab', 'phrasal', 'collocations', 'syn_ant', 'word_formation', 'context_meaning']);
const TYPES = new Set(['vocab_q', 'grammar_q', 'cloze', 'sentence', 'en_tr', 'tr_en', 'reading', 'dialogue', 'restate', 'paragraph', 'irrelevant']);

const loadErrs = [];
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of files) {
  try { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f }); }
  catch (e) { loadErrs.push(`${f}: yüklenemedi: ${e.message}`); }
}
const D = ctx.window.YDS_DATA || {};
const errs = loadErrs, warns = [];
const E = (id, m) => errs.push(`${id}: ${m}`);
const W = (id, m) => warns.push(`${id}: ${m}`);
const ids = new Map();
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9ğüşöçıİ ]/gi, ' ').replace(/\s+/g, ' ').trim();
const stems = new Map();

function checkQ(q, where) {
  const id = q && q.id || '(id yok)';
  if (!q || typeof q !== 'object') return E(where, 'soru nesne değil');
  if (!q.id) E(where, 'id yok');
  if (ids.has(q.id)) E(id, `id tekrar ediyor (${ids.get(q.id)})`); else ids.set(q.id, where);
  if (!TYPES.has(q.type)) E(id, `geçersiz type "${q.type}"`);
  if (!(TOPICS.has(q.topic) || TYPES.has(q.topic))) E(id, `geçersiz topic "${q.topic}"`);
  if (![1, 2, 3].includes(q.level)) E(id, 'level 1-3 olmalı');
  if (!q.stem || typeof q.stem !== 'string') E(id, 'stem yok');
  if (!Array.isArray(q.options) || q.options.length !== 5) return E(id, 'tam 5 seçenek olmalı');
  if (q.options.some(o => !String(o).trim())) E(id, 'boş seçenek');
  if (new Set(q.options.map(norm)).size !== 5) E(id, 'aynı/eş seçenekler var');
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 4) E(id, 'answer 0-4 olmalı');
  // Uygulama seçenekleri karıştırır: açıklama seçenek harfine gönderme yapamaz
  if (/(?:^|[\s(;,.:])[A-E](?='?(?:y?[ea]|[dt][ea]n?|n?[iı]n)?(?:[\s;,.):]|$))/.test(q.why || '')) E(id, 'why içinde seçenek harfi var (harfler karışıyor)');
  if (/\b[A-E] seçene|\([A-E] gibi/.test([q.tip, ...(q.wrong || [])].join(' '))) E(id, 'açıklamada seçenek harfi var');
  if (!q.why || q.why.length < 15) E(id, 'why (doğru cevap açıklaması) eksik');
  if (!Array.isArray(q.wrong) || q.wrong.length !== 5) E(id, 'wrong 5 elemanlı olmalı');
  else q.wrong.forEach((w, i) => {
    if (i === q.answer && w && String(w).trim()) W(id, 'doğru cevabın wrong alanı boş olmalı');
    if (i !== q.answer && (!w || String(w).trim().length < 8)) E(id, `seçenek ${'ABCDE'[i]} için yanlışlık açıklaması eksik`);
  });
  if (!q.tr) E(id, 'tr (Türkçe çeviri) yok');
  if (!Array.isArray(q.keywords) || !q.keywords.length) W(id, 'keywords yok');
  if (!q.tip) W(id, 'tip yok');
  // boşluk denetimi
  const blankTypes = ['vocab_q', 'grammar_q', 'sentence', 'dialogue', 'paragraph'];
  if (blankTypes.includes(q.type) && !q.stem.includes('----')) E(id, 'boşluk (----) yok');
  if (q.type === 'irrelevant') {
    if (!/\(V\)/.test(q.stem) || !/\(I\)/.test(q.stem)) E(id, 'irrelevant: (I)...(V) numaraları yok');
    if (q.options.join() !== 'I,II,III,IV,V') E(id, 'irrelevant: seçenekler I..V olmalı');
  }
  // açıklama doğru seçeneği kötülüyor mu / yanlışı övüyor mu? (basit çelişki sezgisi)
  if (q.why && /\b(yanlış|hatalı)dır\b/.test(q.why) && !/değil/.test(q.why)) W(id, 'why içinde "yanlıştır" geçiyor, cevap anahtarını kontrol et');
  if (Array.isArray(q.wrong)) q.wrong.forEach((w, i) => {
    if (i !== q.answer && w && /^\s*(doğru|bu seçenek doğrudur)/i.test(w)) E(id, `seçenek ${'ABCDE'[i]} "doğru" diye açıklanmış ama anahtar ${'ABCDE'[q.answer]}`);
  });
  // aynı kök farklı cevap (çelişkili anahtar)
  if (q.stem && q.type !== 'cloze' && q.type !== 'reading') {
    const k = norm(q.stem);
    if (stems.has(k)) {
      const o = stems.get(k);
      if (o.options[o.answer] !== q.options[q.answer]) E(id, `aynı soru kökü ${o.id} ile farklı cevap anahtarı`);
      else W(id, `aynı soru kökü tekrar ediyor (${o.id})`);
    } else stems.set(k, q);
  }
}

(D.lessons || []).forEach(l => {
  const id = l.id || '(ders)';
  if (!l.title || !l.group || !Array.isArray(l.sections) || !l.sections.length) E(id, 'ders: title/group/sections eksik');
  if (!['grammar', 'vocab', 'types'].includes(l.group)) E(id, 'ders: geçersiz group');
  if (l.group !== 'types' && !TOPICS.has(l.id)) E(id, 'ders: id bir konu kimliği olmalı');
  if (l.group === 'types' && !TYPES.has(l.id)) E(id, 'ders: tip dersi id bir soru tipi olmalı');
  (l.sections || []).forEach((s, i) => { if (!s.h || !s.body) E(id, `bölüm ${i}: h/body eksik`); });
  (l.questions || []).forEach(q => checkQ(q, 'ders ' + id));
});
(D.questions || []).forEach(q => checkQ(q, 'bank'));
(D.passages || []).forEach(p => {
  const id = p.id || '(paragraf)';
  if (ids.has(id)) E(id, 'paragraf id tekrar'); ids.set(id, 'passage');
  if (!['cloze', 'reading'].includes(p.type)) E(id, 'paragraf type cloze/reading olmalı');
  if (!p.text || !p.tr || !p.title) E(id, 'paragraf text/tr/title eksik');
  if (!Array.isArray(p.questions) || !p.questions.length) E(id, 'paragraf sorusu yok');
  if (p.type === 'cloze') {
    const n = (p.text.match(/\(\d\)----/g) || []).length;
    if (n !== p.questions.length) E(id, `cloze: metinde ${n} boşluk var, ${p.questions.length} soru var`);
  }
  if (!Array.isArray(p.glossary) || p.glossary.length < 3) W(id, 'glossary az/eksik');
  (p.questions || []).forEach(q => checkQ(q, 'paragraf ' + id));
});
if (D.lab) {
  const L = D.lab;
  (L.listening || []).forEach(x => {
    if (!x.id || !x.text || !x.tr || !x.q) E(x.id, 'listening alanları eksik');
    else if (!Array.isArray(x.q.options) || x.q.options.length !== 5 || !(x.q.answer >= 0 && x.q.answer < 5) || !x.q.why) E(x.id, 'listening sorusu hatalı');
  });
  (L.dictation || []).forEach(x => { if (!x.id || !x.text || !x.tr) E(x.id, 'dictation alanları eksik'); });
  (L.translation || []).forEach(x => {
    if (!x.id || !x.src || !['en_tr', 'tr_en'].includes(x.dir)) E(x.id, 'translation alanları eksik');
    if (!Array.isArray(x.refs) || x.refs.length < 2) E(x.id, 'translation: en az 2 referans çeviri');
    if (!Array.isArray(x.concepts) || !x.concepts.length) E(x.id, 'translation: concepts yok');
  });
  (L.shadowing || []).forEach(x => { if (!x.id || !x.text) E(x.id, 'shadowing alanları eksik'); });
  (L.writing || []).forEach(x => { if (!x.id || !x.prompt_tr || !x.model) E(x.id, 'writing alanları eksik'); });
}

// tam denemeler
const DIST = { vocab_q: 6, grammar_q: 10, cloze: 10, sentence: 10, en_tr: 3, tr_en: 3, reading: 20, dialogue: 5, restate: 4, paragraph: 4, irrelevant: 5 };
(D.exams || []).forEach(x => {
  const ps = (D.passages || []).filter(p => p.exam === x.id), qs = (D.questions || []).filter(q => q.exam === x.id).concat(...ps.map(p => p.questions));
  if (!x.title) E(x.id, 'deneme başlığı yok');
  for (const t in DIST) { const n = qs.filter(q => q.type === t).length; if (n !== DIST[t]) E(x.id, `${t}: ${n} soru var, ${DIST[t]} olmalı`); }
  ps.forEach(p => { const k = p.type === 'reading' ? 4 : 5; if (p.questions.length !== k) E(p.id, `${k} soru olmalı`);
    const w = p.text.split(/\s+/).length; if (p.type === 'reading' ? w < 190 || w > 300 : w < 90 || w > 170) E(p.id, `metin ${w} kelime (okuma 190-300, cloze 90-170)`); });
  qs.forEach(q => { if (!q.id.startsWith(x.id + '-')) E(q.id, 'kimlik deneme ön ekiyle başlamalı'); });
  const g = new Set(qs.filter(q => q.type === 'grammar_q').map(q => q.topic)); if (g.size < 8) E(x.id, `gramer soruları en az 8 farklı konudan olmalı (${g.size})`);
  const ap = [0, 0, 0, 0, 0]; qs.forEach(q => ap[q.answer]++); if (Math.min(...ap) < 10 || Math.max(...ap) > 22) E(x.id, 'cevap konumları dengesiz: ' + ap);
  const mc = qs.filter(q => ['reading', 'dialogue', 'restate', 'paragraph', 'sentence', 'en_tr', 'tr_en'].includes(q.type));
  const lg = mc.filter(q => q.options.every((o, i) => i === q.answer || o.length < q.options[q.answer].length)).length; // uzunluk ipucu olmasın
  if (lg > mc.length * 0.4) E(x.id, `doğru cevap ${lg}/${mc.length} soruda en uzun seçenek; uzunlukları dengele`);
});
(D.questions || []).concat(D.passages || []).forEach(q => { if (q.exam && !(D.exams || []).some(x => x.id === q.exam)) E(q.id, 'bilinmeyen deneme ' + q.exam); });
// ek kelimeler
if (D.words2) {
  const c2 = { window: {} }; vm.createContext(c2); vm.runInContext(fs.readFileSync(path.join(ROOT, 'words.js'), 'utf8'), c2);
  const old = c2.window.YDS_RAW.trim().split('\n').map(l => l.split('|')), cat = new Map(old.map(w => [w[0].trim(), w[2]])), nw = D.words2.map(l => l.split('|').map(x => x.trim()));
  nw.forEach(w => { if (cat.has(w[0])) E(w[0], 'kelime zaten var'); else cat.set(w[0], w[2]); });
  nw.forEach(w => {
    const [en, tr, c, lvl, ex, syn, tip, dis, exTr] = w;
    if (w.length !== 9) return E(en, `9 alan olmalı (${w.length})`);
    if (!/^[vnarcp]$/.test(c) || !/^[123]$/.test(lvl)) E(en, 'kategori/seviye hatalı');
    if (!tr || !tip || !exTr) E(en, 'tr / ipucu / cümle çevirisi eksik');
    if ((ex.match(/___/g) || []).length !== 1) E(en, 'örnek cümlede tek ___ olmalı');
    const d = (dis || '').split(',').map(x => x.trim());
    if (d.length !== 4 || new Set(d).size !== 4 || d.includes(en)) E(en, '4 farklı çeldirici olmalı');
    d.forEach(x => { if (!cat.has(x)) E(en, `çeldirici havuzda yok: ${x}`); else if (cat.get(x) !== c) E(en, `çeldirici başka kategoride: ${x}`); });
    const sy = (syn || '').split(',').map(x => x.trim().toLowerCase()); d.forEach(x => { if (sy.includes(x.toLowerCase())) E(en, `çeldirici eş anlamlı: ${x}`); });
  });
  const trOf = new Map(old.concat(nw).map(w => [w[0].trim(), String(w[1]).toLocaleLowerCase('tr').split(/[,;]/).map(x => x.trim())]));
  nw.forEach(w => String(w[7]).split(',').map(x => x.trim()).forEach(x => { const m = (trOf.get(x) || []).find(t => trOf.get(w[0]).includes(t)); if (m) E(w[0], `çeldirici aynı Türkçe anlamı taşıyor: ${x} (${m})`); }));
  console.log('Ek kelime:', nw.length);
}
(D.more || []).forEach(m => { if (!TOPICS.has(m.id) && !TYPES.has(m.id)) E(m.id, 'more: geçersiz ders'); (m.sections || []).forEach(s => { if (!s.h || !s.body || !(s.examples || []).length) E(m.id, 'more: h/body/examples eksik'); }); });

// cevap konumu dengesi
const all = [];
(D.lessons || []).forEach(l => (l.questions || []).forEach(q => all.push(q)));
(D.questions || []).forEach(q => all.push(q));
(D.passages || []).forEach(p => (p.questions || []).forEach(q => all.push(q)));
const pos = [0, 0, 0, 0, 0]; all.forEach(q => pos[q.answer]++);
const byType = {}; all.forEach(q => byType[q.type] = (byType[q.type] || 0) + 1);
const byTopic = {}; all.forEach(q => byTopic[q.topic] = (byTopic[q.topic] || 0) + 1);

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
if (process.argv.length < 3) files.forEach(f => { if (!html.includes(`data/${path.basename(f)}"`)) E(path.basename(f), 'index.html içinde yüklenmiyor'); });
console.log(`Ders: ${(D.lessons || []).length} · Soru: ${all.length} · Paragraf: ${(D.passages || []).length}`);
console.log('Tipe göre:', JSON.stringify(byType));
console.log('Konuya göre:', JSON.stringify(byTopic));
console.log('Cevap konumları A-E:', pos.join(' / '));
if (D.lab) console.log('Lab:', Object.entries(D.lab).map(([k, v]) => `${k}=${v.length}`).join(' '));
if (D.wordTr) console.log('Kelime çevirisi:', Object.keys(D.wordTr).length);
if (warns.length) { console.log(`\nUYARI (${warns.length}):`); warns.slice(0, 40).forEach(w => console.log('  ' + w)); }
if (errs.length) { console.log(`\nHATA (${errs.length}):`); errs.forEach(e => console.log('  ' + e)); process.exitCode = 1; }
else console.log('\nHATA YOK ✓');
