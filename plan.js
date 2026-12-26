'use strict';
/* Seviye testi ve sınav tarihine göre haftalık çalışma takvimi. Takvim saklanmaz: her açılışta ilerlemene göre yeniden hesaplanır. */
const LEVEL_MIX = [['vocab_q', 6], ['grammar_q', 8], ['cloze', 5], ['sentence', 3], ['en_tr', 1], ['tr_en', 1], ['reading', 4], ['restate', 1], ['paragraph', 1]];
const PLAN_TOPICS = () => Object.keys(TOPIC).filter(i => LESSONS[i]).concat(Object.keys(TYPE).filter(i => LESSONS[i]));
const lessonDone = id => !!(S.lessons[id] && S.lessons[id].done && (S.lessons[id].n || 0) >= LESSONS[id].sections.length);
const lastLevel = () => S.exams.filter(e => e.kind === 'level').slice(-1)[0] || null;

function levelRefs() {
  const used = new Set();
  return LEVEL_MIX.flatMap(([t, k]) => {
    let r;
    if (t === 'vocab_q') r = pickQs(q => q.type === t, 3, used).concat([1, 2, 3].flatMap(l => pickWordRefs(1, used, w => w.cat !== 'c' && w.lvl === l)));
    else if (t === 'grammar_q') { // sekiz ayrı konu
      const g = shuffle(Object.keys(TOPIC).filter(i => LESSONS[i] && LESSONS[i].group === 'grammar')).slice(0, k);
      r = g.flatMap((tp, i) => pickQs(q => q.type === t && q.topic === tp, 1, used, 1 + i % 3));
    } else r = refsForType(t, k, used);
    r.forEach(x => used.add(qid(x))); return r;
  });
}
function startLevel() { startExam(levelRefs(), 50, 'Seviye testi', { kind: 'level' }); }
// 30 soruluk testin puan karşılığı kaba bir aralıktır (yaklaşık %80 güven)
function levelBand(ok, n) {
  const p = ok / n, e = 1.28 * Math.sqrt(Math.max(p * (1 - p), .04) / n), r5 = x => Math.round(x * 20) * 5;
  const lo = r5(Math.max(0, p - e)), hi = r5(Math.min(1, p + e));
  const name = p < .4 ? 'Temel' : p < .6 ? 'Orta' : p < .8 ? 'İyi' : 'İleri';
  const min = p < .4 ? 60 : p < .6 ? 45 : p < .8 ? 30 : 20; // önerilen günlük dakika
  return { lo, hi, name, min };
}
const levelHTML = r => { const b = levelBand(r.ok, r.n); return `<p><b>Seviye: ${b.name}</b></p><p>Kaba tahmin: ${b.lo}–${b.hi} puan aralığı</p><p class="small mute">Yalnızca ${r.n} soruya dayanan bir tahmindir, gerçek YDS puanı değildir. Daha sağlam ölçüm için tam deneme çöz.</p>`; };

const dayOf = iso => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || ''); return m ? Math.floor(Date.UTC(+m[1], m[2] - 1, +m[3]) / 864e5) : null; };
const daysLeft = () => { const d = S.goal && dayOf(S.goal.date); return d === null || d === undefined || d === false ? null : d - today(); };

// Haftalar: konu anlatımı → pekiştirme → sınav provası
function buildPlan() {
  const left = daysLeft(); if (left === null || left < 1) return null;
  const nW = Math.ceil(left / 7), show = Math.min(nW, 52);
  const stat = id => S.topics[id] || S.types[id];
  const todo = PLAN_TOPICS().filter(i => !lessonDone(i)).sort((a, b) => Logic.weight(stat(b), today(), focused(b)) - Logic.weight(stat(a), today(), focused(a)));
  const study = Math.max(1, Math.ceil(show * .6)), per = Math.ceil(todo.length / study);
  const weak = Logic.weakest(Object.assign({}, S.topics, S.types), 6).map(x => x.t);
  const ex = FIXED.filter(x => !S.doneEx[x.id]);
  const unseen = WORDS.filter(w => !(S.words[w.id] && S.words[w.id].seen)).length;
  const wDays = Math.max(1, left - 14); // son iki hafta yeni kelime yok, tekrar var
  const lv = lastLevel(), minutes = lv ? levelBand(lv.ok, lv.n).min : 30;
  // Süreye sığan tempo: 90 günlük benzetimde tekrarlarla birlikte dakikada ~0,25 kelime; gerçekleşen bunun ~%80'i
  const perDay = left <= 14 ? 0 : Math.min(15, Math.ceil(minutes * .25), Math.max(3, Math.ceil(unseen / wDays)));
  // denemeler sona doğru sıklaşır; haftada en çok 2, son hafta 1
  const slot = Array(show).fill(0); let k = ex.length;
  for (let round = 0; round < 2 && k; round++) for (let w = show - 1; w >= 0 && k; w--) {
    if (round && w === show - 1) continue;
    if (!round && show > ex.length * 1.5 && (show - 1 - w) % Math.floor(show / ex.length)) continue;
    slot[w]++; k--;
  }
  const weeks = [];
  for (let w = 0; w < show; w++) {
    const topics = w < study ? todo.slice(w * per, (w + 1) * per) : [];
    weeks.push({ w, phase: w < study ? 'Konu ve kelime' : left - w * 7 > 14 ? 'Pekiştirme' : 'Sınav provası', topics,
      review: topics.length ? [] : weak.slice(0, 3), exams: ex.splice(0, slot[w]), words: Math.round(Math.max(0, Math.min(7, left - 14 - w * 7)) * perDay * .8) });
  }
  return { left, nW, show, perDay, unseen, reach: Math.min(unseen, Math.round(perDay * .8 * (left > 14 ? wDays : 0) / 10) * 10), minutes, weeks, skipped: ex.length };
}
function weekDone() { // son 7 gün
  let ms = 0, n = 0; for (let d = today() - 6; d <= today(); d++) { const l = S.log[d]; if (l) { ms += l.ms || 0; n += l.n || 0; } }
  return { min: Math.round(ms / 60000), n };
}
function planCard() { // ana sayfadaki özet
  const p = buildPlan(), left = daysLeft();
  if (!p) return `<button class="item card" id="plan"><span class="em">🗓️</span><span class="grow"><b>Seviye testi ve sınav takvimi</b><small>${left === null ? 'Seviyeni ölç, sınav tarihini gir, haftalık planın çıksın' : left === 0 ? 'Sınav günün geldi, başarılar!' : 'Sınav tarihin geçti; yeni tarihini gir'}</small></span><span class="mute">›</span></button>`;
  const w = p.weeks[0], bits = w.topics.slice(0, 2).map(i => label(i)[0]).concat(w.exams.map(x => x.title));
  return `<button class="item card" id="plan"><span class="em">🗓️</span><span class="grow"><b>Sınava ${p.left} gün</b><small>Bu hafta: ${esc(bits.join(', ') || 'tekrar ve mini testler')}</small></span><span class="mute">›</span></button>`;
}
function planScreen() {
  const p = buildPlan(), lv = lastLevel(), left = daysLeft(), wd = weekDone();
  const row = (id, t) => `<button class="item" data-lesson="${id}"><span class="em">${label(id)[1]}</span><span class="grow"><b>${label(id)[0]}</b><small>${t}</small></span><span class="mute">›</span></button>`;
  const exRow = x => `<button class="item" data-fx="${x.id}"><span class="em">🏁</span><span class="grow"><b>${esc(x.title)}</b><small>80 soru, 180 dakika</small></span><span class="mute">›</span></button>`;
  const w0 = p && p.weeks[0];
  render(`<div class="gamehead"><button class="close" id="back" aria-label="Geri">‹</button><h2 class="grow">Sınav takvimi</h2></div>
    <div class="card"><h3>1. Seviyen</h3>${lv ? `<p>${lv.ok}/${lv.n} doğru · ${dayStr(lv.day)}</p>${levelHTML(lv)}` : '<p>30 soruluk karma test. Zayıf konuların çıkar ve takvim ona göre sıralanır.</p>'}<button class="big ${lv ? 'ghost' : ''}" id="lvl">${lv ? 'Testi yeniden çöz' : 'Seviye testini başlat'} (50 dk)</button></div>
    <div class="card"><h3>2. Sınav tarihin</h3><label class="small mute" for="gdate">ÖSYM takviminden bakıp gir</label><input class="inp" type="date" id="gdate" value="${S.goal ? esc(S.goal.date) : ''}">
      ${left !== null && left < 1 ? `<p>${left === 0 ? 'Sınav bugün. Başarılar!' : 'Bu tarih geçti, yeni tarihini gir.'}</p>` : ''}${S.goal ? '<button class="link" id="gdel">Tarihi kaldır</button>' : ''}</div>
    ${p ? `<div class="card"><h3>Sınava ${p.left} gün</h3><ul class="tips"><li>Önerilen süre: günde <b>${p.minutes} dakika</b>${lv ? '' : ' (seviye testinden sonra netleşir)'}</li><li>${p.perDay ? `Günde <b>${p.perDay} yeni kelime</b>: tekrarlarla birlikte sınava kadar yaklaşık ${p.reach} kelime` : 'Son iki hafta: yeni kelime yok, yalnız tekrar'}</li><li>Son 7 gün: ${wd.min} dakika, ${wd.n} soru</li></ul>
      ${p.reach < p.unseen && p.perDay ? `<p class="small mute">Kalan ${p.unseen} kelimenin hepsi bu sürede rahat yetişmez; uygulama kolay ve sık olanlardan başlar.</p>` : ''}
      ${p.skipped ? `<p class="small mute">Süre kısa olduğu için ${p.skipped} deneme takvime sığmadı.</p>` : ''}
      <button class="big ghost" id="apply">Bu tempoyu ayarla</button></div>
    <h3>Bu hafta · ${w0.phase}</h3><div class="card list">${w0.topics.map(i => row(i, 'Anlatımı bitir, soruları çöz')).join('')}${w0.review.map(i => row(i, 'Zayıf alan, yeniden çalış')).join('')}${w0.exams.map(exRow).join('')}${!w0.topics.length && !w0.review.length && !w0.exams.length ? '<p class="mute">Günlük antrenman yeterli.</p>' : ''}</div>
    ${p.weeks.length > 1 ? `<h3>Sonraki haftalar</h3><div class="card">${p.weeks.slice(1).map(w => `<div class="wk"><b>${dayStr(today() + w.w * 7)}</b><div><div class="small mute">${w.phase}${w.words ? ` · ${w.words} kelime` : ''}</div>${esc(w.topics.map(i => label(i)[0]).concat(w.exams.map(x => x.title)).join(', ') || 'Tekrar, mini testler, zayıf alanlar')}</div></div>`).join('')}</div>` : ''}
    <p class="small mute">Takvim ilerledikçe kendini günceller: bitirdiğin konu ve denemeler listeden düşer.</p>` : ''}`);
  $('#back').onclick = home; $('#lvl').onclick = startLevel;
  $('#gdate').onchange = e => { const v = e.target.value, d = dayOf(v); if (d === null) return; if (d <= today()) { toast('Bugünden sonraki bir tarih seç'); return planScreen(); } S.goal = { date: v }; save(); planScreen(); };
  if ($('#gdel')) $('#gdel').onclick = () => { S.goal = null; save(); planScreen(); };
  if ($('#apply')) $('#apply').onclick = () => {
    if (p.perDay) S.newPerDay = p.perDay; S.set.minutes = p.minutes; if (p.perDay) S.set.learn = 'both';
    save(); toast(`Ayarlandı: günde ${p.minutes} dakika${p.perDay ? `, ${p.perDay} yeni kelime` : ''}`);
  };
  bindLessonLinks(); app.querySelectorAll('[data-fx]').forEach(b => b.onclick = () => startFixed(b.dataset.fx));
}
