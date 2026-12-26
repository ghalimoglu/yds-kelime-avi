// node tools/test-logic.js
const assert = require('assert'), fs = require('fs'), path = require('path');
const L = require('../logic.js');
let n = 0; const t = (name, f) => { f(); n++; console.log('✓', name); };

t('tekrar aralıkları 1-3-7-14-30', () => {
  const s = {}; let d = 100, gaps = [];
  for (let i = 0; i < 5; i++) { L.srs(s, true, d); gaps.push(s.due - d); d = s.due; }
  assert.deepStrictEqual(gaps, [1, 3, 7, 14, 30]);
});
t('yanlışta 1 güne döner, hızlı cevapta aralık uzar, yavaşta kısalır', () => {
  const s = { b: 5, ease: 2.5 }; L.srs(s, false, 10); assert.equal(s.due, 11); assert.equal(s.b, 1);
  const f = {}, y = {}; let d = 0; for (let i = 0; i < 5; i++) { L.srs(f, true, d, 3000); L.srs(y, true, d, 60000); d += 100; }
  assert(f.due > y.due);
});
t('aynı gün iki doğru tek basamak', () => { const s = {}; L.srs(s, true, 5); L.srs(s, true, 5); assert.equal(s.b, 1); });
t('eski kayıt biçimi (ease yok) çalışır', () => { const s = { b: 3, due: 9, c: 4, w: 1, seen: true, lt: 5 }; L.srs(s, true, 9); assert.equal(s.b, 4); assert.equal(s.due, 23); assert.equal(s.c, 5); assert(s.seen); });
t('zayıf konu daha ağır, öğrenilmiş konu hafif', () => {
  const g = {}, b = {}; for (let i = 0; i < 10; i++) { L.addStat(g, true, 1, 1000); L.addStat(b, i % 3 === 0, 1, 1000); }
  assert(L.weight(b, 2) > 5 * L.weight(g, 2)); assert(L.weight(g, 20) > L.weight(g, 2));
  assert.deepStrictEqual(L.weakest({ g, b, az: { n: 2, r: [0, 0] } }).map(x => x.t), ['b']);
});
t('puan: 68 doğru = 85, dağılım 80 soru', () => { assert.equal(L.examScore(68), 85); assert.equal(L.YDS.reduce((a, x) => a + x[1], 0), 80); });
t('dikte farkı: eksik, yazım, fazla', () => {
  const d = L.diff('The researchers measured the temperature carefully.', 'the reserchers measured temperature very carefully');
  assert.deepStrictEqual(d.parts.filter(x => x.k !== 'ok').map(x => x.k).sort(), ['extra', 'miss', 'spell']);
  assert.equal(L.diff('It works.', 'it works').score, 100);
});
t('dil bilgisi kuralları: hatalıyı yakalar', () => {
  for (const s of ['Despite of the rain we left.', 'He have a car.', 'It can causes problems.', 'We need more informations.', 'I am agree.', 'This is a important issue.', 'Although it rained, but we left.', 'She did not went.'])
    assert(L.grammarCheck(s).length, s);
});
t('çeviri: farklı doğru kabul, yanlış ve olumsuzluk kaybı yakalanır', () => {
  const it = { dir: 'tr_en', refs: ['The new law did not reduce air pollution in big cities.', 'Air pollution in large cities was not reduced by the new law.'], concepts: [['law', 'legislation'], ['reduce', 'reduced', 'decrease', 'decreased'], ['pollution'], ['cities']] };
  assert.equal(L.evalTranslation('The new law did not reduce air pollution in large cities.', it).verdict, 'ok');
  const r = L.evalTranslation('The new law reduced air pollution in big cities.', it); assert.equal(r.neg, 'lost'); assert.notEqual(r.verdict, 'ok');
  assert.equal(L.evalTranslation('I like tea.', it).verdict, 'bad');
});
t('dil bilgisi: denetimde yakalanan doğru cümleler hata sayılmaz', () => {
  for (const s of ['She works for a European company.', 'It is a UN report.', 'The patient had an MRI scan.', 'If it were not for modern medicine, many people would die.', 'We need something new.', 'Students need training.', 'Companies expect rising costs.', 'There is little political will to solve this.',
    'I wonder if this policy will work.', 'Many research papers were published.', 'Every year students take this exam.', 'The problem does not need attention.', 'The bridge needs repairing before winter.', 'My friend and I are students.', 'Neither of you is wrong.', 'What they did was wrong.', 'We look forward to their reply.', 'She researches climate change.', 'A unanimous decision was reached.'])
    assert.deepStrictEqual(L.grammarCheck(s), [], s);
  assert(L.grammarCheck('She didn’t went home.').length);
});
const f = path.join(__dirname, '../data');
const w = global.window = {}; fs.readdirSync(f).filter(x => x.endsWith('.js')).forEach(x => require(path.join(f, x)));
const D = w.YDS_DATA;
t('kural taraması doğru cümlelerde yanlış alarm vermez', () => {
  const bad = [], c = (id, s) => L.grammarCheck(s).forEach(i => bad.push(`${id}: ${i.bit} → ${i.msg}`));
  (D.passages || []).filter(p => p.type === 'reading').forEach(p => p.text.split(/(?<=[.!?])\s+/).forEach(s => c(p.id, s)));
  if (D.lab) { D.lab.writing.forEach(x => c(x.id, x.model)); D.lab.dictation.forEach(x => c(x.id, x.text)); D.lab.listening.forEach(x => c(x.id, x.text)); D.lab.translation.filter(x => x.dir === 'tr_en').forEach(x => x.refs.forEach(r => c(x.id, r))); }
  if (bad.length) console.log(bad.join('\n')); assert.equal(bad.length, 0);
});
if (D.lab) t('her referans çeviri kendi sorusunda doğru sayılır; diğer referanslara göre de reddedilmez', () => {
  const bad = [];
  D.lab.translation.forEach(x => x.refs.forEach((r, i) => {
    if (L.evalTranslation(r, x).verdict !== 'ok') bad.push(x.id + ' tam');
    const o = L.evalTranslation(r, Object.assign({}, x, { refs: x.refs.filter((_, k) => k !== i) }));
    if (o.verdict === 'bad' || o.missing.length) bad.push(`${x.id} #${i} ${o.verdict} ${o.neg || ''} ${JSON.stringify(o.missing)}`);
  }));
  if (bad.length) console.log(bad.join('\n')); assert.equal(bad.length, 0);
});
if (D.lab) t('ters anlamlı çeviriler doğru sayılmaz', () => {
  const T = id => D.lab.translation.find(x => x.id === id), v = (id, a) => L.evalTranslation(a, T(id)).verdict;
  assert.notEqual(v('tr-03', 'Yeni kütüphane gelecek ay açılacak ve tüm öğrenciler için ücretsiz olmayacak.'), 'ok');
  assert.notEqual(v('tr-27', 'Most students think that online classes are as effective as face-to-face classes.'), 'ok');
  assert.notEqual(v('tr-39', 'Reducing food waste does not protect the environment, but it helps families save money.'), 'ok');
  assert.notEqual(v('tr-30', 'Experts say that children should not spend less than two hours a day in front of a screen.'), 'ok');
  assert.notEqual(v('tr-08', 'Hükümetler toplu taşımaya daha fazla yatırım yaparsa büyük şehirlerdeki trafik sıkışıklığı azalmayabilir.'), 'ok');
  assert.notEqual(v('tr-36', 'This medicine can be sold only with a prescription and must not be kept out of the reach of children.'), 'ok');
  assert.equal(v('tr-27', 'Most students think that online courses are less effective than face-to-face classes.'), 'ok');
  assert.equal(v('tr-20', 'Acil önlemler alınmazsa birçok türün nesli yüzyılın sonuna kadar tükenebilir.'), 'ok');
});
if (D.lab) t('dinleme: her yanlış seçeneğin açıklaması var', () => D.lab.listening.forEach(x => { assert.equal(x.q.wrong.length, 5, x.id); x.q.wrong.forEach((s, i) => assert.equal(!s, i === x.q.answer, x.id + i)); }));
console.log(`\n${n} test geçti`);
