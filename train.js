'use strict';
/* Günlük antrenman planlayıcısı: %20 tekrar, %30 yeni konu, %50 kişisel mini test */
const focused = id => S.focus && S.focus.until >= today() && S.focus.topics.includes(id);
function wpick(ids, stats, used = new Set()) {
  const c = ids.filter(i => !used.has(i)), w = c.map(i => Logic.weight(stats[i], today(), focused(i)));
  let r = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < c.length; i++) { r -= w[i]; if (r <= 0) return c[i]; }
  return c[c.length - 1];
}
// Vadesi gelen yanlışlar: yanlış yapılmış ve henüz oturmamış sorular
const dueErrors = () => Object.keys(S.items).filter(i => { const s = S.items[i]; return !i.startsWith('w:') && QBY[i] && usable(QBY[i]) && s.w > 0 && s.b < 5 && s.due <= today(); })
  .sort((a, b) => S.items[a].due - S.items[b].due);
const dueWords = () => Object.keys(S.words).filter(i => { const s = S.words[i]; return s.seen && s.due <= today() && (BY_ID[i] || S.custom.some(c => c.en === i)); })
  .sort((a, b) => S.words[a].due - S.words[b].due || (S.words[b].laps || 0) - (S.words[a].laps || 0));

const SEC = { word: 13, newWord: 26, lesson: 80, q: 50, reading: 75 };
function nextLessonTopic() {
  const ids = Object.keys(TOPIC).filter(i => LESSONS[i]);
  const last = ids.reduce((a, i) => ((S.lessons[i] || {}).last || 0) > ((S.lessons[a] || {}).last || 0) ? i : a, ids[0]);
  // Yarım kalan konu önce biter; hiç çalışılmamış konular ağırlık alır
  const half = ids.find(i => S.lessons[i] && S.lessons[i].pos > 0);
  if (half && Math.random() < 0.6) return half;
  const w = ids.map(i => Logic.weight(S.topics[i], today(), focused(i)) * (S.lessons[i] ? (i === last ? 0.05 : 0.6) : 1.6));
  let r = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < ids.length; i++) { r -= w[i]; if (r <= 0) return ids[i]; }
  return ids[0];
}
function lessonSteps(id, nq, seg, used) {
  const l = LESSONS[id], pos = ((S.lessons[id] || {}).pos || 0) % l.sections.length;
  const out = [{ t: 'lesson', id, from: pos, to: Math.min(pos + 2, l.sections.length), seg }];
  pickQs(q => q.topic === id && !q.pid, nq, used).forEach(r => { used.add(r); out.push({ t: 'q', ref: r, seg }); });
  return out;
}
function newWordIds(n) {
  return dailyPlan(n).fresh.map(w => w.id);
}
// Tekrar birikirse yeni kelime önce yarıya, sonra ikiye iner (ana sayfada da yazar)
const backlog = () => Math.max(40, S.set.minutes * 2.3); // uzun çalışan daha çok tekrar eritir
const freshCount = () => { const n = dueWords().length; return Math.min(newLeft(), n > backlog() * 2 ? 2 : n > backlog() ? Math.ceil(S.newPerDay / 2) : S.newPerDay); };
function buildTraining(minutes = S.set.minutes) {
  const total = minutes * 60, used = new Set(), steps = [];
  // 1) Tekrar
  const seg1 = '1 · Tekrar', errs = dueErrors(), dw = dueWords();
  // En az %20; tekrar birikince yarıya kadar çıkar, süreyi mini testten alır
  const rev = Math.min(total * 0.5, Math.max(total * 0.2, errs.length * SEC.q + dw.length * SEC.word)); let budget = rev;
  const nErr = Math.min(errs.length, Math.max(1, Math.round((budget - Math.min(budget * 0.5, dw.length * SEC.word)) / SEC.q)));
  errs.slice(0, nErr).forEach(id => {
    const r = siblingOf(id, used); if (!r) return;
    used.add(qid(r)); steps.push({ t: 'q', ref: r, f: id, seg: seg1 }); budget -= SEC.q;
  });
  dw.slice(0, Math.max(0, Math.round(budget / SEC.word))).forEach(id => { steps.push({ t: 'word', id, seg: seg1 }); budget -= SEC.word; });
  let spare = Math.max(0, budget);
  // 2) Yeni konu
  const mode = S.set.learn, wordDay = mode === 'word' || mode === 'both' || S.turn % 2 === 0;
  const fresh = wordDay ? newWordIds(freshCount()) : [];
  const seg2 = '2 · Yeni';
  fresh.forEach(id => steps.push({ t: 'new', id, seg: seg2 }));
  fresh.slice(0, 3).forEach(id => steps.push({ t: 'word', id, m: 'ctx', seg: seg2 }));
  if (!fresh.length || mode === 'both' || mode === 'alt' && S.turn % 2 === 1) steps.push(...lessonSteps(nextLessonTopic(), minutes >= 15 ? 3 : 2, seg2, used));
  // 3) Kişisel mini test
  let left = total * 0.7 - rev + spare; const usedT = new Set(), seg3 = '3 · Mini test';
  if (S.set.lab && D.lab) { left -= 60; }
  let guard = 0;
  while (left >= SEC.q * 0.6 && guard++ < 60) {
    if (usedT.size >= Object.keys(TYPE).length) usedT.clear();
    const ty = wpick(Object.keys(TYPE), S.types, usedT); usedT.add(ty);
    if (ty === 'reading' || ty === 'cloze') {
      const p = pickPassage(ty, new Set([...used].map(i => QBY[i] && QBY[i].pid))); if (!p || left < 110) continue;
      const n = ty === 'reading' ? 2 : 3;
      const ids = Logic.seededShuffle(pQs(p), String(Math.random())).slice(0, n).sort();
      ids.forEach(i => { used.add(i); steps.push({ t: 'q', ref: i, seg: seg3 }); }); left -= ty === 'reading' ? 150 : 110;
    } else {
      let r;
      if (ty === 'grammar_q') { // en zayıf gramer konusundan
        const g = Object.keys(TOPIC).filter(i => LESSONS[i] && LESSONS[i].group === 'grammar');
        const tp = wpick(g, S.topics); r = pickQs(q => q.type === ty && q.topic === tp, 1, used, levelFor(tp))[0];
      } else r = refsForType(ty, 1, used)[0];
      if (!r) continue;
      used.add(qid(r)); steps.push({ t: 'q', ref: r, seg: seg3 }); left -= SEC.q;
    }
  }
  if (S.set.lab && D.lab) steps.push(Object.assign({ seg: '4 · Dil laboratuvarı' }, labPick()));
  return steps;
}
// Başarı arttıkça zorluk artar
function levelFor(topic) { const st = S.topics[topic]; if (!st || st.n < 4) return 1; const a = Logic.strength(st); return a > .75 ? 3 : a > .5 ? 2 : 1; }
function startTraining() { startRun(buildTraining(), 'Günlük antrenman', { daily: true }); }
function planSummary() {
  const e = Math.min(dueErrors().length, 99), w = dueWords().length;
  const n = freshCount(), wordDay = (S.set.learn !== 'alt' || S.turn % 2 === 0) && n > 0, slow = n < newLeft() ? ' (önce biriken tekrarlar)' : '';
  return [`${w + e ? `${w} kelime, ${e} yanlış tekrar bekliyor` : 'Tekrar birikmemiş'}`, wordDay ? `${n} yeni kelime${S.set.learn === 'both' ? ' + konu' : ''}${slow}` : 'Konu anlatımı ve örnekler', 'Zayıf alanlarına göre mini test'];
}

// ---------- Konu ve soru tipi ekranları ----------
function accLine(st) { return st && st.n ? `%${Math.round(st.c / st.n * 100)} doğru · ${st.n} soru` : 'Henüz çalışılmadı'; }
function lessonLinks(group) {
  return Object.keys(TOPIC).filter(i => LESSONS[i] && LESSONS[i].group === group).map(i =>
    `<button class="item" data-lesson="${i}"><span class="em">${TOPIC[i][1]}</span><span class="grow"><b>${TOPIC[i][0]}</b><small>${accLine(S.topics[i])}</small></span><span class="mute">›</span></button>`).join('');
}
function bindLessonLinks() { app.querySelectorAll('[data-lesson]').forEach(b => b.onclick = () => lessonScreen(b.dataset.lesson)); }
function grammarHome() {
  page('gram', `<h1>Gramer</h1><p class="mute">Kısa anlatım, örnekler ve açıklamalı YDS tarzı sorular.</p><div class="card list">${lessonLinks('grammar')}</div>
    <h3>Kelime bilgisi konuları</h3><div class="card list">${lessonLinks('vocab')}</div>`);
  bindLessonLinks();
}
function lessonScreen(id) {
  const l = LESSONS[id], isType = l.group === 'types', st = isType ? S.types[id] : S.topics[id];
  const n = QALL.filter(q => usable(q) && (isType ? q.type === id : q.topic === id)).length;
  render(`<div class="gamehead"><button class="close" id="back" aria-label="Geri">‹</button><h2 class="grow">${esc(l.title)}</h2></div>
    <p class="mute">${esc(l.summary)}</p><p class="small mute">${accLine(st)}${st && st.rt ? ` · soru başı ${Math.round(st.rt / 1000)} sn` : ''}</p>
    ${l.sections.map(sectionHTML).join('')}
    ${l.tips && l.tips.length ? `<div class="card"><h3>YDS ipuçları</h3><ul class="tips">${l.tips.map(t => `<li>${md(t)}</li>`).join('')}</ul></div>` : ''}
    <div class="sticky"><div class="grid2"><button class="big ghost" id="q5">5 soru</button><button class="big" id="q10">${Math.min(10, n)} soru çöz</button></div></div>`);
  bindSay();
  $('#back').onclick = () => isType ? typeHome() : l.group === 'vocab' ? wordHome() : grammarHome();
  const go = k => {
    S.lessons[id] = Object.assign({ pos: 0 }, S.lessons[id], { last: today(), done: true, n: l.sections.length });
    startRun((isType ? refsForType(id, k) : pickQs(q => q.topic === id, k, new Set(), levelFor(id))).map(ref => ({ t: 'q', ref })), label(id)[0]);
  };
  $('#q5').onclick = () => go(5); $('#q10').onclick = () => go(10);
}
function typeHome() {
  page('yds', `<h1>YDS Soru Tipleri</h1><p class="mute">Sorular özgündür; gerçek ÖSYM soruları değildir.</p><div class="card list">${Object.keys(TYPE).map(i =>
    `<button class="item" data-type="${i}"><span class="em">${TYPE[i][1]}</span><span class="grow"><b>${TYPE[i][0]}</b><small>${accLine(S.types[i])}</small></span><span class="mute">›</span></button>`).join('')}</div>
    <button class="item card" id="savedq"><span class="em">★</span><span class="grow"><b>Kaydettiğim sorular</b><small>${S.saved.length} soru</small></span><span class="mute">›</span></button>`);
  app.querySelectorAll('[data-type]').forEach(b => b.onclick = () => lessonScreen(b.dataset.type));
  $('#savedq').onclick = savedScreen;
}
function savedScreen() {
  const list = S.saved.filter(i => !S.reported[i]).filter(i => i.startsWith('w:') ? BY_ID[i.slice(2)] : QBY[i]);
  render(`<div class="gamehead"><button class="close" id="back" aria-label="Geri">‹</button><h2 class="grow">Kaydettiklerim</h2></div>
    ${list.length ? list.map(i => { const q = i.startsWith('w:') ? wordQ(makeWordRef(BY_ID[i.slice(2)])) : QBY[i]; return `<div class="wl"><div class="grow"><div class="small mute">${label(q.type)[0]}</div>${esc((q.pid ? PASS[q.pid].title + ' · ' : '') + q.stem.slice(0, 90))}</div><button class="mini" data-un="${esc(i)}" aria-label="Kayıttan çıkar">✕</button></div>`; }).join('')
      + `<div class="sticky"><div class="grid2"><button class="big ghost" id="same">Aynılarını çöz</button><button class="big" id="sibs">Benzerlerini çöz</button></div></div>` : '<p class="mute">Bir soruyu çözdükten sonra “☆ Kaydet” ile buraya ekleyebilirsin.</p>'}`);
  $('#back').onclick = typeHome;
  app.querySelectorAll('[data-un]').forEach(b => b.onclick = () => { toggleSaved(b.dataset.un); savedScreen(); });
  if (!list.length) return;
  $('#same').onclick = () => startRun(shuffle(list).slice(0, 15).map(i => ({ t: 'q', ref: i.startsWith('w:') ? makeWordRef(BY_ID[i.slice(2)]) : i })), 'Kaydettiklerim');
  $('#sibs').onclick = () => { const u = new Set(list); startRun(shuffle(list).slice(0, 15).map(i => { const r = siblingOf(i, u); if (!r) return null; u.add(qid(r)); return { t: 'q', ref: r, f: i }; }), 'Benzer sorular'); };
}
