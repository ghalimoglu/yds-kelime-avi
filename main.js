'use strict';
/* Ana sayfa, ilerleme, ayarlar, açılış */
const NAV = [['home', '🏠', 'Bugün'], ['gram', '🧱', 'Gramer'], ['yds', '🎯', 'YDS'], ['lab', '🎧', 'Lab'], ['prog', '📈', 'İlerleme']];
function page(tab, html) {
  render(`<div class="page">${html}</div>`); document.body.classList.add('hasnav');
  const n = document.createElement('nav'); n.className = 'nav';
  n.innerHTML = NAV.map(([k, e, t]) => `<button data-nav="${k}" class="${tab === k ? 'on' : ''}" ${tab === k ? 'aria-current="page"' : ''}><span>${e}</span>${t}</button>`).join('');
  app.appendChild(n);
  n.querySelectorAll('button').forEach(b => b.onclick = () => ({ home, gram: grammarHome, yds: typeHome, lab: labHome, prog: progressHome })[b.dataset.nav]());
}
function home() {
  stopClock(); stopMic();
  const r = rank(), alive = S.lastDay === today() || S.lastDay === today() - 1, done = S.dailyDone === today(), rs = S.resume;
  const due = dueWords().length + dueErrors().length;
  page('home', `<div class="topbar"><div class="pill">🔥 ${alive ? S.streak : 0} <span class="small mute">gün</span></div><div class="pill">${r.em} ${S.xp} XP</div><button class="iconbtn" id="settings" aria-label="Ayarlar">⚙️</button></div>
    <div class="card hero"><h2>${rs ? 'Kaldığın yerden devam' : done ? 'Bugünkü antrenman tamam 🎉' : `Bugünkü ${S.set.minutes} Dakikalık Antrenman`}</h2>
      ${rs ? `<p>${esc(rs.title)} · ${rs.i}/${rs.steps.length} adım</p>` : `<ul class="plan">${planSummary().map(t => `<li>${t}</li>`).join('')}</ul>`}
      <button class="big" id="go">${rs ? 'Devam et ▶' : done ? 'Bir tur daha' : 'Başla ▶'}</button>${rs ? '<button class="link" id="fresh">Bunu bırak, yeni antrenman başlat</button>' : ''}</div>
    ${S.exam ? `<button class="item card" id="exr"><span class="em">🏁</span><span class="grow"><b>Yarım kalan deneme</b><small>${esc(S.exam.title)} · ${mmss(S.exam.left)} kaldı</small></span><span class="mute">›</span></button>` : ''}
    ${planCard()}
    <div class="grid2">
      ${[['w', '🏹', 'Kelime Avı', `${WORDS.length + S.custom.length} kelime, ${due} tekrar`], ['g', '🧱', 'Gramer', '14 konu, açıklamalı'], ['y', '🎯', 'YDS Soru Tipleri', '11 soru tipi'], ['l', '🎧', 'Dil Laboratuvarı', 'Dinle, konuş, yaz, çevir'], ['e', '🏁', 'Denemeler', `${FIXED.filter(x => S.doneEx[x.id]).length}/${FIXED.length} tam deneme çözüldü`], ['p', '📈', 'İlerlemem', 'Zayıf alanlar, hafta']].map(([k, e, t, d]) => `<button class="tile" data-go="${k}"><div class="em">${e}</div><b>${t}</b><span>${d}</span></button>`).join('')}</div>`);
  $('#settings').onclick = settings; $('#plan').onclick = planScreen;
  $('#go').onclick = () => rs ? resumeRun() : startTraining();
  if (rs) $('#fresh').onclick = () => ask('Yarım kalan çalışma silinsin mi?<br><span class="mute">Verdiğin cevaplar kayıtlı kalır.</span>', 'Yeni başlat').then(ok => { if (ok) { S.xp += S.resume.xp; S.resume = null; save(); startTraining(); } });
  if (S.exam) $('#exr').onclick = examHome;
  app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => ({ w: wordHome, g: grammarHome, y: typeHome, l: labHome, e: examHome, p: progressHome })[b.dataset.go]());
}

function progressHome() {
  const t = today(), days = Array.from({ length: 7 }, (_, i) => t - 6 + i), L = days.map(d => S.log[d] || { n: 0, c: 0, ms: 0, words: 0 });
  const sum = (a, k) => a.reduce((x, y) => x + (y[k] || 0), 0), prev = Array.from({ length: 7 }, (_, i) => S.log[t - 13 + i] || {});
  const n = sum(L, 'n'), c = sum(L, 'c'), pn = sum(prev, 'n'), pc = sum(prev, 'c'), acc = n ? Math.round(c / n * 100) : 0;
  const all = Object.assign({}, S.topics, S.types), weak = Logic.weakest(all), mx = Math.max(1, ...L.map(d => d.ms));
  const full = S.exams.filter(e => e.full && !e.again), lastF = full[full.length - 1], hard = Object.keys(S.words).filter(i => S.words[i].seen && S.words[i].b < 3 && S.words[i].w > 0 && (BY_ID[i] || S.custom.some(c2 => c2.en === i))).sort((a, b) => S.words[b].w - S.words[a].w).slice(0, 12);
  const stat = (ids, src) => ids.filter(i => src[i] && src[i].n).map(i => bar(`${label(i)[1]} ${label(i)[0]}`, src[i].c / src[i].n, `%${Math.round(src[i].c / src[i].n * 100)} · ${src[i].n} soru · ${Math.round((src[i].rt || 0) / 1000)} sn`)).join('') || '<p class="mute">Soru çözdükçe burası dolacak.</p>';
  page('prog', `<h1>İlerlemem</h1>
    <div class="card"><h3>85 hedefi: 68 doğru</h3>${lastF ? `${bar('Son tam deneme', lastF.ok / 80, `${lastF.ok}/80 · ${Logic.examScore(lastF.ok).toLocaleString('tr')} puan`)}<p class="small mute">Özgün sorularla deneme sonucu; gerçek puan tahmini değildir.</p>` : '<p>Düzeyini görmek için bir tam deneme çöz. Hedefin denemelerde 70–72 doğru.</p>'}<button class="big ghost" id="ex">Denemelere git</button><button class="link" id="tkv">Sınav takvimi</button></div>
    ${full.length > 1 ? `<div class="card"><h3>Tam denemeler</h3>${full.slice(-10).map(e => bar(`${esc(e.title)} · ${dayStr(e.day)}`, e.ok / e.n, `${e.ok}/80`)).join('')}</div>` : ''}
    <div class="card"><h3>Bu hafta</h3><div class="stats" style="margin:10px 0"><div class="stat"><b>${Math.round(sum(L, 'ms') / 60000)}</b><span>dakika</span></div><div class="stat"><b>${n}</b><span>soru</span></div><div class="stat"><b>${n ? '%' + acc : '–'}</b><span>doğru</span></div></div>
      <div class="week">${L.map((d, i) => `<div title="${Math.round(d.ms / 60000)} dk"><small>${d.ms ? Math.round(d.ms / 60000) || '<1' : ''}</small><i style="height:${d.ms ? 6 + d.ms / mx * 60 : 3}px"></i><span>${new Date(days[i] * 86400000).toLocaleDateString('tr-TR', { weekday: 'short', timeZone: 'UTC' })}</span></div>`).join('')}</div><p class="small mute center">Günlük çalışma (dakika)</p>
      ${pn ? `<p class="small">Geçen hafta ${pn} soru, %${Math.round(pc / pn * 100)} doğru.</p>` : ''}</div>
    <div class="card"><h3>En zayıf üç alan</h3>${weak.length ? weak.map(w => `<button class="item" data-lesson="${w.t}"><span class="em">${label(w.t)[1]}</span><span class="grow"><b>${label(w.t)[0]}</b><small>Son cevaplarda yaklaşık %${Math.round(w.a * 100)} · dokun, çalış</small></span><span class="mute">›</span></button>`).join('') : `<p class="mute">${Object.keys(all).some(k => all[k].n >= Logic.MIN_N) ? 'Belirgin zayıf alanın yok.' : `Bir alanı değerlendirmek için en az ${Logic.MIN_N} cevap gerekiyor.`}</p>`}</div>
    <div class="card"><h3>Tekrar listesi</h3><p>${dueWords().length} kelime ve ${dueErrors().length} yanlış soru bugün tekrar bekliyor.</p>${hard.length ? `<p class="small mute">En çok zorlandığın kelimeler</p>${hard.map(i => `<div class="wl"><div class="grow"><b>${esc(i)}</b> <span class="mute small">${esc((BY_ID[i] || S.custom.find(x => x.en === i)).tr)}</span></div>${boxes(i)}</div>`).join('')}` : ''}
      ${dueWords().length ? '<button class="big ghost" id="rev" style="margin-top:12px">Kelimeleri tekrar et</button>' : ''}</div>
    <div class="card"><h3>Soru tipleri</h3>${stat(Object.keys(TYPE), S.types)}</div><div class="card"><h3>Konular</h3>${stat(Object.keys(TOPIC), S.topics)}</div>`);
  $('#ex').onclick = examHome; $('#tkv').onclick = planScreen; if ($('#rev')) $('#rev').onclick = () => startRun(dueWords().slice(0, 20).map(id => ({ t: 'word', id })), 'Kelime tekrarı');
  bindLessonLinks();
}

function settings() {
  const seg = (k, v, cur) => v.map(([x, t]) => `<button data-set="${k}" data-v="${x}" class="${String(cur) === String(x) ? 'on' : ''}">${t}</button>`).join('');
  const vs = 'speechSynthesis' in window ? speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)) : [];
  const rp = Object.keys(S.reported);
  render(`<div class="gamehead"><button class="close" id="back" aria-label="Geri">‹</button><h2 class="grow">Ayarlar</h2></div>
    <div class="card"><div class="label">Günlük süre (dakika)</div><div class="seg">${seg('minutes', [5, 10, 15, 20, 30, 45, 60].map(x => [x, x]), S.set.minutes)}</div>
      <div class="label">Günlük yeni kelime</div><div class="seg">${seg('np', [...new Set([3, 4, 5, 6, 8, 10, 15, S.newPerDay])].sort((a, b) => a - b).map(x => [x, x]), S.newPerDay)}</div>
      <div class="label">Yeni bölümünde ne olsun?</div><div class="seg">${seg('learn', [['alt', 'Bir gün kelime, bir gün konu'], ['word', 'Her gün kelime'], ['both', 'İkisi birden (uzar)']], S.set.learn)}</div>
      <div class="label">Antrenmana dil laboratuvarı ekle</div><div class="seg">${seg('lab', [['false', 'Hayır'], ['true', 'Evet, 1 çalışma']], S.set.lab)}</div></div>
    <div class="card"><div class="label">Ses efektleri</div><div class="seg">${seg('sound', [['true', 'Açık'], ['false', 'Kapalı']], S.sound)}</div>
      <div class="label">Okuma hızı</div><div class="seg">${seg('rate', [0.6, 0.75, 0.9, 1, 1.15].map(x => [x, x + '×']), S.set.rate)}</div>
      ${vs.length ? `<div class="label">İngilizce ses</div><select class="inp" id="voice" aria-label="İngilizce ses"><option value="">Otomatik</option>${vs.map(v => `<option ${S.set.voice === v.name ? 'selected' : ''} value="${esc(v.name)}">${esc(v.name)} (${v.lang})</option>`).join('')}</select><button class="link" id="vt">Sesi dene</button>` : ''}
      ${S.set.srOK ? '<button class="link" id="sroff">Konuşma tanıma iznini geri al</button>' : ''}</div>
    <div class="card"><h3>Yedek</h3><p class="small mute">İlerlemen yalnız bu cihazda durur. Metni kopyalayıp Notlar’a yapıştır; telefon değişirse buradan geri yükle.</p><div class="grid2"><button class="big ghost" id="exp">Yedekle</button><button class="big ghost" id="imp">Geri yükle</button></div></div>
    ${rp.length ? `<div class="card"><h3>Hatalı bildirdiklerin</h3>${rp.map(i => `<div class="wl"><div class="grow small"><b>${esc(i)}</b><br>${esc(S.reported[i])}</div><button class="mini" data-unr="${esc(i)}">Geri al</button></div>`).join('')}</div>` : ''}
    <p class="small mute">Tekrar aralığı 1, 3, 7, 14, 30 gündür; hızlı ve doğru bildikçe uzar, yanlışta 1 güne döner. Bankada ${QALL.length} özgün soru ve ${WORDS.length} kelime var. Hız turu rekorun: ${S.best || 0}.</p>
    <button class="big badb" id="reset">İlerlemeyi sıfırla</button>`);
  $('#back').onclick = home;
  app.querySelectorAll('[data-set]').forEach(b => b.onclick = () => {
    const k = b.dataset.set, v = b.dataset.v;
    if (k === 'np') S.newPerDay = +v; else if (k === 'sound') S.sound = v === 'true'; else S.set[k] = k === 'lab' ? v === 'true' : k === 'learn' ? v : +v;
    save(); const y = scrollY; settings(); scrollTo(0, y);
  });
  if ($('#voice')) { $('#voice').onchange = e => { S.set.voice = e.target.value; save(); pickVoice(); }; $('#vt').onclick = () => say('Regular practice can improve your English considerably.'); }
  if ($('#sroff')) $('#sroff').onclick = () => { S.set.srOK = false; save(); settings(); };
  app.querySelectorAll('[data-unr]').forEach(b => b.onclick = () => { delete S.reported[b.dataset.unr]; save(); settings(); });
  $('#exp').onclick = () => {
    const txt = JSON.stringify(S), m = modal(`<p>Yedek metni</p><textarea class="inp" rows="6" readonly>${esc(txt)}</textarea><div class="grid2"><button class="big ghost" data-x>Kapat</button><button class="big" id="cpy">Kopyala</button></div>`);
    $('#cpy', m).onclick = async () => { try { await navigator.clipboard.writeText(txt); } catch (e) { $('textarea', m).select(); document.execCommand('copy'); } toast('Kopyalandı'); };
  };
  $('#imp').onclick = () => {
    const m = modal('<p>Yedek metnini yapıştır</p><textarea class="inp" rows="6"></textarea><div class="grid2"><button class="big ghost" data-x>Vazgeç</button><button class="big" id="ld">Yükle</button></div>');
    $('#ld', m).onclick = () => {
      let s; try { s = JSON.parse($('textarea', m).value); if (!s.words || typeof s.words !== 'object' || typeof s.xp !== 'number') throw 0; } catch (e) { return toast('Bu metin geçerli bir yedek değil'); }
      ask('Şu anki ilerlemenin yerine yedek yüklensin mi?', 'Yükle').then(ok => { if (!ok) return; try { localStorage.setItem(KEY + '_onceki', JSON.stringify(S)); } catch (e) {} S = normalize(s); save(); m.remove(); home(); toast('Yedek yüklendi'); });
    };
  };
  $('#reset').onclick = () => ask('Tüm ilerlemen, XP ve serin silinecek. Emin misin?', 'Sıfırla', true).then(ok => { if (ok) { try { localStorage.setItem(KEY + '_onceki', JSON.stringify(S)); } catch (e) {} S = normalize({}); save(); home(); } });
}

save(); // geçişi kalıcılaştır
home();
if (loadProblem) toast('Kayıt okunamadı; bozuk kopya kenara alındı');
addEventListener('pagehide', save);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
window.BOOTED = true;
