'use strict';
/* Saf mantık: arayüzden bağımsız, node ile test edilir (tools/test-logic.js) */
const Logic = (() => {
  // ---------- Aralıklı tekrar (1-3-7-14-30 gün, performansa göre uyarlanır) ----------
  const BASE = [0, 1, 3, 7, 14, 30, 60];
  // s: {b,due,c,w,ease,lt,rt,laps}; ms: cevap süresi (bilinmiyorsa 0); slow: "yavaş" eşiği
  function srs(s, ok, day, ms = 0, slow = 12000) {
    if (!s.ease) s.ease = 2.5;
    if (ms > 0) s.rt = s.rt ? Math.round(s.rt * 0.7 + ms * 0.3) : Math.round(ms);
    if (ok) {
      s.c = (s.c || 0) + 1;
      if (s.lt !== day) { // aynı gün en fazla bir basamak
        s.b = Math.min((s.b || 0) + 1, BASE.length - 1);
        if (ms > 0) s.ease += ms <= slow ? 0.1 : -0.1;
      }
    } else {
      s.w = (s.w || 0) + 1;
      s.laps = (s.laps || 0) + 1;
      s.ease -= 0.25;
      s.b = 1;
    }
    s.ease = Math.max(1.5, Math.min(3.5, s.ease));
    s.lt = day;
    s.due = day + (s.b ? Math.max(1, Math.round(BASE[s.b] * s.ease / 2.5)) : 0);
    return s;
  }

  // ---------- Konu istatistiği ve ağırlığı ----------
  function addStat(st, ok, day, ms) {
    st.c = (st.c || 0) + (ok ? 1 : 0);
    st.n = (st.n || 0) + 1;
    st.last = day;
    if (ms > 0) st.rt = st.rt ? Math.round(st.rt * 0.8 + ms * 0.2) : Math.round(ms);
    st.r = (st.r || []).concat(ok ? 1 : 0).slice(-20); // son 20 cevap
    return st;
  }
  // Son cevaplara dayalı, az veride %50'ye çekilen başarı oranı
  function strength(st) {
    const r = (st && st.r) || [];
    return (r.reduce((a, b) => a + b, 0) + 2) / (r.length + 4);
  }
  // Büyük ağırlık = daha sık sor. Öğrenilen konu 14 gün geçmeden öne çıkmaz.
  function weight(st, day, focused) {
    if (!st || !st.n) return focused ? 2 : 1;
    const a = strength(st), gap = Math.max(0, day - (st.last || 0));
    let w = 0.15 + Math.pow(1 - a, 1.5) * 3 + Math.min(gap, 14) * 0.05;
    if (a >= 0.8 && st.n >= 8 && gap < 14) w *= 0.25;
    return focused ? w * 2 : w;
  }
  const MIN_N = 5; // bu kadar cevap olmadan "zayıf konu" denmez
  function weakest(stats, k = 3) {
    return Object.keys(stats).filter(t => stats[t].n >= MIN_N)
      .map(t => ({ t, a: strength(stats[t]), n: stats[t].n }))
      .filter(x => x.a < 0.8).sort((x, y) => x.a - y.a).slice(0, k);
  }

  // ---------- Tohumlu karıştırma (yarım kalan test aynı sırayla açılsın) ----------
  function rng(str) {
    let h = 2166136261;
    for (const ch of String(str)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    return () => {
      h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16;
      return (h >>> 0) / 4294967296;
    };
  }
  function seededShuffle(a, seed) {
    a = a.slice(); const r = rng(seed);
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // ---------- Metin karşılaştırma ----------
  const lower = (s, tr) => tr ? String(s).toLocaleLowerCase('tr') : String(s).toLowerCase();
  function words(s, tr) {
    return lower(s, tr).replace(/[’‘`]/g, "'").replace(/-/g, ' ').replace(/[^\p{L}\p{N}' ]/gu, ' ')
      .split(/\s+/).map(w => w.replace(/^'+|'+$/g, '')).filter(Boolean);
  }
  function lev(a, b) {
    let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const c = [i];
      for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      p = c;
    }
    return p[b.length];
  }
  const near = (a, b) => a !== b && Math.max(a.length, b.length) > 3 && lev(a, b) <= (Math.max(a.length, b.length) > 7 ? 2 : 1);

  // Kelime hizalama → [{k:'ok'|'spell'|'miss'|'extra', w, got}]
  function diff(target, given) {
    const A = words(target), B = words(given), n = A.length, m = B.length;
    const cost = (x, y) => x === y ? 0 : near(x, y) ? 0.6 : 2.1;
    const d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
      if (!i) d[i][j] = j; else if (!j) d[i][j] = i;
      else d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost(A[i - 1], B[j - 1]));
    }
    const out = []; let i = n, j = m;
    while (i || j) {
      if (i && j && Math.abs(d[i][j] - d[i - 1][j - 1] - cost(A[i - 1], B[j - 1])) < 1e-9) {
        out.push(A[i - 1] === B[j - 1] ? { k: 'ok', w: A[i - 1] } : { k: 'spell', w: A[i - 1], got: B[j - 1] }); i--; j--;
      } else if (i && Math.abs(d[i][j] - d[i - 1][j] - 1) < 1e-9) out.push({ k: 'miss', w: A[--i] });
      else out.push({ k: 'extra', w: B[--j] });
    }
    out.reverse();
    const ok = out.filter(x => x.k === 'ok').length;
    return { parts: out, score: n ? Math.max(0, Math.round((ok - out.filter(x => x.k === 'extra').length * 0.5) / n * 100)) : 0 };
  }

  function grams(s) {
    const t = ' ' + s + ' ', m = {};
    for (let i = 0; i < t.length - 2; i++) { const g = t.slice(i, i + 3); m[g] = (m[g] || 0) + 1; }
    return m;
  }
  function similarity(a, b) { // karakter üçlüsü F skoru, 0-1
    const x = grams(a), y = grams(b); let c = 0, nx = 0, ny = 0;
    for (const g in x) { nx += x[g]; if (y[g]) c += Math.min(x[g], y[g]); }
    for (const g in y) ny += y[g];
    return nx + ny ? 2 * c / (nx + ny) : 0;
  }

  // ---------- İngilizce yazım/dil bilgisi kuralları ----------
  const RULES = [
    [/\bdespite of\b/i, '“despite of” olmaz: “despite + isim” ya da “in spite of + isim”.'],
    [/\bin spite (?!of\b)\w+/i, '“in spite” tek başına kullanılmaz: “in spite of + isim”.'],
    [/\bdiscuss(?:ed|es|ing)? about\b/i, '“discuss” edat almaz: “discuss the problem”.'],
    [/\bmore (?:better|worse|easier|bigger|higher|lower|faster|cheaper|stronger)\b/i, 'Çift karşılaştırma: “more better” değil “better”.'],
    [/\bmost (?:best|worst|easiest|biggest|highest)\b/i, 'Çift üstünlük: “most best” değil “best”.'],
    [/(?:^|[.!?,;] |\bthat |\bbecause |\bif )(?:(?:many|most|some|young|old|these) )?people (?:is|was|has|does)\b/i, '“people” çoğuldur: people are / were / have / do.'],
    [/\b(?:informations|advices|equipments|homeworks|knowledges|furnitures|evidences|(?<!\b(?:he|she|it|who|that|which) )researches)\b/i, 'Sayılamayan isim çoğul eki almaz (information, advice, equipment, research…).'],
    [/(?<!\b(?:the|a|political|free|strong|public) )\b(?:can|could|must|should|will|would|may|might) (?:to|can|must|will)\b/i, 'Modal fiilden sonra yalın fiil gelir: “can do”, “must go”.'],
    [/\b(?:can|could|must|should|will|would|may|might) (?:is|are|was|were|has|had|does|did|goes|makes|makes|causes|helps|gives|takes)\b/i, 'Modal fiilden sonra çekimli fiil gelmez: “can cause”, “should be”.'],
    [/(?<!\b(?:let|lets|make|makes|made|help|helps|helped|did|does|should|could|can|would|will|may|might|must|that) )\b(?:he|she|it) (?:have|do|are|go|make|need|want|help|cause)\b/i, 'He / she / it ile geniş zamanda fiil -s alır (has, does, goes, makes…).'],
    [/(?<!\b(?:of|and|or|to|for|with|about|than|made|hired) )\b(?:they|we|you) (?:is|was|has|does)\b/i, 'They / we / you ile are, were, have, do kullanılır.'],
    [/(?<!\b(?:and|or|nor|war|type|phase|part|chapter|stage) )\bI (?:is|are|has|does)\b/i, '“I” ile am / have / do kullanılır.'],
    [/\b(?:am|is|are) agree\b/i, '“agree” zaten fiildir: “I agree”.'],
    [/\bdepends? (?:of|from|to)\b/i, '“depend” fiili “on” edatını alır.'],
    [/\binterested (?:on|with|about|to)\b/i, '“interested in” kullanılır.'],
    [/\bresponsible (?:of|from|to)\b/i, '“responsible for” kullanılır.'],
    [/\bconsists? from\b|\bis consisted of\b/i, '“consist of” kullanılır ve edilgen yapılmaz.'],
    [/\b(?:enjoy|avoid|suggest|consider|finish|deny)(?:s|ed)? to \w+/i, 'enjoy / avoid / suggest / consider / finish / deny + V-ing gelir.'],
    [/\b(?:want|decide|plan|hope|expect|refuse)(?:s|ed|d)? (?!(?:some|any|no|every)thing\b|(?:during|funding|training|housing|rising|growing|increasing|developing|existing|leading|ongoing)\b)\w+ing\b/i, 'want / decide / plan / hope / expect / refuse + to + fiil gelir.'],
    [/\blook(?:ing|s)? forward to (?!(?:the|an?|my|your|our|his|her|its|their|it|this|that|these|those|next|another|more|further|better|summer|winter)\b)[a-z]+(?<!ing)\b(?=[ .,]|$)/i, '“look forward to” + V-ing ya da isim gelir.'],
    [/\balthough\b[^.!?]*,\s*but\b/i, '“although” ile “but” aynı cümlede kullanılmaz; biri yeter.'],
    [/\bbecause\b[^.!?]*,\s*so\b/i, '“because” ile “so” aynı cümlede kullanılmaz; biri yeter.'],
    [/\b(?:did not|didn't|does not|doesn't|do not|don't) (?!need|feed|succeed|proceed|exceed|speed|breed|shed|indeed|embed)(?:\w+ed|went|was|were|had|made|took|gave|saw)\b/i, 'do / does / did sonrasında fiil yalın gelir: “did not go”.'],
    [/(?:^|[.!?,;] )if (?:\w+ ){1,3}will\b/i, 'Koşul bildiren “if” cümleciğinde genelde “will” kullanılmaz: “If it rains, …”.'],
    [/\b(?:each|every) (?:(?!year|month|week|day|time|two|three|four|five|six|ten|hundred|thousand|few)\w+ )?(?:students|people|countries|children|problems|things|reasons)\b/i, '“each / every” + tekil isim gelir.'],
    [/\bmany (?:information|advice|water|money|research|pollution|knowledge)\b(?! \w+s\b)/i, 'Sayılamayan isimle “much / a lot of” kullanılır.'],
    [/\bmuch (?:people|students|countries|problems|children|books|jobs)\b/i, 'Sayılabilen çoğul isimle “many” kullanılır.'],
    [/\baccording to me\b/i, '“According to me” doğal değildir: “In my opinion”.'],
    [/\b(\w+) \1\b(?<!\b(?:had had|that that))/i, 'Aynı kelime iki kez yazılmış.'],
  ];
  function grammarCheck(text) {
    const out = []; text = String(text).replace(/[’‘]/g, "'"); // iPhone kıvrık kesme işareti yazar
    for (const [re, msg] of RULES) { const m = String(text).match(re); if (m) out.push({ bit: m[0], msg }); }
    const an = String(text).match(/\b[aA] (?:(?!eu|ewe)[aei][a-z]+|o(?!ne\b|nce\b)[a-z]+|u(?!ni|nanim|sa|se|su|ti|to|ro|ra|ri|biq|k\b)[a-z]+|hour|honest)\b/);
    if (an) out.push({ bit: an[0], msg: 'Sesli harf sesiyle başlayan kelimeden önce “an” gelir.' });
    const a = String(text).match(/\b[aA]n (?:(?!hour|honest|honou?r|heir)[bcdfghjklmnpqrstvwyz][a-z]+|university|useful|unique|union)\b/);
    if (a) out.push({ bit: a[0], msg: 'Sessiz harf sesiyle başlayan kelimeden önce “a” gelir.' });
    const i = String(text).match(/(?:^|\s)i(?=\s|'m|'ve|'ll|'d)/);
    if (i) out.push({ bit: 'i', msg: '“I” (ben) her zaman büyük harfle yazılır.' });
    return out;
  }

  // ---------- Çeviri değerlendirme ----------
  const NEG_EN = /\b(not|no|never|neither|nor|without|cannot|hardly|nobody|nothing|none|un(?:able|likely|less))\b|n't\b/i;
  const NEG_TR = /değil|\byok\b|yoktur|m[ae]z(?:s[ae])?\b|m[ae]zlar|m[ae]zler|m[ıiuü]yor|m[ae]d[ıi]|m[ae]m[ıi]ş|m[ae]y[ae]n|m[ae]y[ae]c[ae]k|m[ae]y[ae]bil|m[ae]zd|m[ae]m[ae]|m[ae]d[ae]n|hiçbir|olmaksızın/;
  function evalTranslation(answer, item) {
    const tr = item.dir === 'en_tr';
    const wa = words(answer, tr), na = wa.join(' ');
    const refs = item.refs.map(r => words(r, tr).join(' '));
    const pad = ' ' + na + ' ';
    const has = alt => {
      const a = words(alt, tr).join(' ');
      if (!a) return false;
      if (tr) return pad.includes(' ' + a) || na.includes(a);
      if (pad.includes(' ' + a)) return true; // içerik kök verir: "compan" → company, companies
      if (a.length > 5 && na.includes(a)) return true; // deforestation
      return !a.includes(' ') && a.length > 4 && wa.some(w => near(w, a) && w[0] === a[0]);
    };
    const missing = item.concepts.filter(c => !c.some(has));
    // Kullanıcıya kök değil, referanslarda geçen tam kelimeyi göster
    const full = c => { const o = new Set(); for (const t of refs) for (const a of c) { const k = words(a, tr).join(' '), i = (' ' + t).indexOf(' ' + k); if (k && i >= 0) { o.add(t.slice(i).match(new RegExp('^.{' + k.length + '}\\S*'))[0]); break; } } return o.size ? [...o] : c; };
    const meaning = 1 - missing.length / item.concepts.length;
    const best = refs.reduce((b, r) => { const s = similarity(na, r); return s > b.s ? { s, r } : b; }, { s: 0, r: refs[0] });
    const vocab = new Set(refs.join(' ').split(' '));
    const stem = w => w.slice(0, tr ? 5 : 6);
    const stems = new Set([...vocab].map(stem));
    const lex = wa.length ? wa.filter(w => stems.has(stem(w))).length / wa.length : 0;
    const issues = tr ? [] : grammarCheck(answer);
    const re = tr ? NEG_TR : NEG_EN;
    // Olumsuzluğu en yakın referansla karşılaştır ("not only" olumsuzluk değildir)
    const isNeg = t => re.test(t.replace(/\bnot only\b/g, ''));
    const refNeg = isNeg(best.r), ansNeg = isNeg(na);
    // Aynı kutupta neredeyse eşit yakın bir referans varsa anlam korunmuştur (not as effective = less effective)
    const same = refs.some(r => isNeg(r) === ansNeg && similarity(na, r) >= best.s - 0.12);
    const neg = same ? null : refNeg && !ansNeg ? 'lost' : !refNeg && ansNeg ? 'added' : null;
    const long = refs.map(r => r.split(' ').length).sort((a, b) => a - b);
    const short = wa.length < long[0] * 0.55;
    const exact = refs.includes(na);
    const pc = x => Math.round(Math.max(0, Math.min(1, x)) * 100);
    // Benzerlik 0.6 ve üstü referansla aynı doğallıkta sayılır; farklı ifade cezalandırılmaz
    const scores = exact ? { meaning: 100, grammar: 100, lexis: 100, natural: 100 } : {
      meaning: pc(meaning * (neg ? 0.6 : 1) * (short ? 0.7 : 1)),
      grammar: tr ? null : pc(1 - issues.length * 0.25),
      lexis: pc(lex * 1.25),
      natural: pc(best.s / 0.6),
    };
    let verdict;
    if (exact || (scores.meaning >= 99 && best.s >= 0.55 && !issues.length)) verdict = 'ok';
    else if (scores.meaning < 50 || best.s < 0.15) verdict = 'bad';
    else verdict = 'unsure'; // farklı ama doğru olabilir → kullanıcı karşılaştırıp karar verir
    return { scores, missing: missing.map(full), neg, short, issues, verdict, exact, bestRef: item.refs[refs.indexOf(best.r)] };
  }

  // ---------- Yazma geri bildirimi ----------
  const LINKERS = ['however', 'therefore', 'moreover', 'furthermore', 'in addition', 'although', 'despite', 'whereas', 'while', 'because', 'as a result', 'consequently',
    'for example', 'for instance', 'on the other hand', 'in contrast', 'nevertheless', 'thus', 'in conclusion', 'firstly', 'first', 'second', 'finally', 'since', 'due to', 'such as', 'to sum up', 'overall'];
  function checkWriting(text, task, academic) {
    const t = String(text).trim().replace(/[’‘]/g, "'"), w = words(t);
    const sents = t.split(/(?<=[.!?])\s+/).filter(s => words(s).length);
    const low = ' ' + w.join(' ') + ' ';
    const linkers = LINKERS.filter(l => low.includes(' ' + l + ' '));
    const issues = grammarCheck(t), notes = [];
    sents.forEach(s => {
      if (/^[a-z]/.test(s)) issues.push({ bit: s.slice(0, 25), msg: 'Cümle büyük harfle başlar.' });
      if (words(s).length > 38) notes.push(`Çok uzun cümle (${words(s).length} kelime): “${s.slice(0, 45)}…”. İkiye bölmeyi dene.`);
      if (/^(because|although|whereas|while|unless)\b/i.test(s) && !s.includes(',') && words(s).length < 14)
        issues.push({ bit: s.slice(0, 40), msg: 'Yan cümle tek başına kalmış olabilir; ana cümleyi ekle ve virgülle ayır.' });
    });
    if (t && !/[.!?]["”)]?$/.test(t)) issues.push({ bit: t.slice(-20), msg: 'Son cümlede nokta eksik.' });
    if (/\b\w+n't\b|\b(?:gonna|wanna|kids|stuff)\b/i.test(t)) notes.push('Akademik yazıda kısaltma ve konuşma dili kullanma (don’t → do not, kids → children).');
    const cnt = {}; w.filter(x => x.length > 4).forEach(x => cnt[x] = (cnt[x] || 0) + 1);
    const rep = Object.entries(cnt).filter(([x, n]) => n >= 5 && n / w.length > 0.035).map(([x]) => x);
    if (rep.length) notes.push(`Çok tekrar edilen kelimeler: ${rep.join(', ')}. Eş anlamlı ya da zamir dene.`);
    const weak = ['very', 'good', 'bad', 'big', 'thing', 'things', 'a lot of'].filter(x => low.includes(' ' + x + ' '));
    if (weak.length) notes.push(`Daha güçlü bir karşılık seç: ${weak.join(', ')} (örn. good → beneficial, big → substantial).`);
    if (w.length < task.minWords) notes.push(`Hedef ${task.minWords} kelime; şu an ${w.length}.`);
    if (sents.length >= 3 && linkers.length < 2) notes.push('Cümleler arası bağ zayıf: en az iki bağlaç kullan (however, therefore, in addition…).');
    if (sents.length && sents.length < 4) notes.push('Paragraf yapısı: konu cümlesi + 2–3 destek cümlesi + sonuç cümlesi.');
    const starts = sents.map(s => words(s)[0]); const same = starts.find((x, i) => x && x === starts[i + 1] && x === starts[i + 2]);
    if (same) notes.push(`Üst üste üç cümle “${same}” ile başlıyor; cümle başlarını çeşitlendir.`);
    return { n: w.length, sents: sents.length, linkers, issues, notes, academic: (academic || []).filter(a => low.includes(' ' + a.toLowerCase() + ' ')) };
  }

  // ---------- Sınav ----------
  // 80 soruluk YDS dağılımı (sıra dahil)
  const YDS = [['vocab_q', 6], ['grammar_q', 10], ['cloze', 10], ['sentence', 10], ['en_tr', 3], ['tr_en', 3], ['reading', 20],
    ['dialogue', 5], ['restate', 4], ['paragraph', 4], ['irrelevant', 5]];
  const examScore = correct => correct * 1.25;

  return { BASE, srs, addStat, strength, weight, weakest, MIN_N, rng, seededShuffle, words, lev, near, diff, similarity, grammarCheck, evalTranslation, checkWriting, YDS, examScore };
})();
if (typeof module !== 'undefined') module.exports = Logic;
