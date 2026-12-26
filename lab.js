'use strict';
/* Dil laboratuvarı: cihazın kendi seslendirme / kayıt / tanıma özellikleri. Kayıtlar yalnız bellekte tutulur. */
const LAB = D.lab || {};
const LK = {
  listening: ['Dinle ve Anla', '🎧', 'Metin gizli; önce dinle, sonra soruyu çöz'],
  dictation: ['Dinle ve Yaz', '⌨️', 'Duyduğun cümleyi yaz, farkları gör'],
  en_tr: ['Çeviri: İng → Tür', '🇹🇷', 'Yazarak ya da konuşarak çevir'],
  tr_en: ['Çeviri: Tür → İng', '🇬🇧', 'Farklı doğru çeviriler kabul edilir'],
  pron: ['Telaffuz', '🗣️', 'Dinle, tekrar et, karşılaştır'],
  shadowing: ['Shadowing', '🎙️', 'Dinle, hemen ardından söyle, kaydını dinle'],
  writing: ['Yazma', '✍️', 'Paragraf yaz, geri bildirim al'],
  reading: ['Akademik Okuma', '📖', 'Kelimeye dokun, listene ekle'],
};
function labItems(k) {
  if (k === 'reading') return Object.values(PASS).filter(p => p.type === 'reading' && (!p.exam || S.doneEx[p.exam]));
  if (k === 'en_tr' || k === 'tr_en') return (LAB.translation || []).filter(x => x.dir === k);
  if (k === 'pron') return WORDS.map(w => ({ id: 'pr:' + w.en, text: w.en, w, level: w.lvl }));
  return LAB[k] || [];
}
function labNext(k, n) {
  const t = today(), key = x => { const s = S.items[k === 'reading' ? 'lab:' + x.id : x.id]; let v = Math.random() * .5; if (s) v += s.due <= t ? 1 : 2; else if (k === 'pron' && !(S.words[x.w.id] && S.words[x.w.id].seen)) v += 1.5; return v; };
  return labItems(k).map(x => [key(x), x]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1].id);
}
function labPick() {
  const ks = ['listening', 'tr_en', 'dictation', 'en_tr', 'shadowing', 'writing'], k = ks[S.labTurn++ % 5];
  return { t: 'lab', kind: k, id: labNext(k, 1)[0] };
}
function labDone(st, ok, score) {
  const t = today(), ms = Math.min(Date.now() - shownAt, 600000), id = st.kind === 'reading' ? 'lab:' + st.id : st.id;
  if (st.done) return; st.done = true;
  Logic.srs(S.items[id] || (S.items[id] = {}), ok, t);
  const L = S.set.labStat || (S.set.labStat = {});
  Logic.addStat(L[st.kind] || (L[st.kind] = {}), ok, t, ms);
  if (score !== undefined) L[st.kind].avg = Math.round((L[st.kind].avg === undefined ? score : L[st.kind].avg * .7 + score * .3));
  RUN.res.push({ lab: st.kind, ok, ms }); gain(ok); logDay(ok, ms, 'lab'); save();
}
function labHome() {
  const L = S.set.labStat || {};
  page('lab', `<h1>Dil Laboratuvarı</h1><p class="mute">Dinleme ve konuşma YDS’de ölçülmez; İngilizceni aktif kullanman için destek çalışmalarıdır.</p>
    <div class="card list">${Object.keys(LK).map(k => `<button class="item" data-lab="${k}"><span class="em">${LK[k][1]}</span><span class="grow"><b>${LK[k][0]}</b><small>${LK[k][2]}${L[k] ? ` · ${L[k].n} çalışma` : ''}</small></span><span class="mute">›</span></button>`).join('')}</div>
    ${canSay() ? '' : '<div class="tip">🔇 Bu cihazda İngilizce seslendirme bulunamadı. Dinleme çalışmaları okuma olarak açılır.</div>'}`);
  app.querySelectorAll('[data-lab]').forEach(b => b.onclick = () => {
    const k = b.dataset.lab;
    if (k === 'reading') return readingList();
    startRun(labNext(k, { writing: 1, shadowing: 3, pron: 8, listening: 4 }[k] || 5).map(id => ({ t: 'lab', kind: k, id })), LK[k][0]);
  });
}
function readingList() {
  render(`<div class="gamehead"><button class="close" id="back" aria-label="Geri">‹</button><h2 class="grow">Akademik Okuma</h2></div><div class="card list">${labItems('reading').map(p => `<button class="item" data-p="${p.id}"><span class="grow"><b>${esc(p.title)}</b><small>${esc(p.field)} · ${LEVELS[p.level]}${S.items['lab:' + p.id] ? ' · ✓ okundu' : ''}</small></span><span class="mute">›</span></button>`).join('')}</div>`);
  $('#back').onclick = labHome;
  app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const p = PASS[b.dataset.p]; startRun([{ t: 'lab', kind: 'reading', id: p.id }, ...pQs(p).map(ref => ({ t: 'q', ref }))], p.title); });
}

// ---------- Ses araçları ----------
const canSay = () => 'speechSynthesis' in window && (speechSynthesis.getVoices().length === 0 || !!enVoice);
const rateHTML = () => `<div class="seg rates" aria-label="Ses hızı">${[0.6, 0.75, 0.9, 1, 1.15].map(r => `<button data-rate="${r}" class="${S.set.rate === r ? 'on' : ''}">${r}×</button>`).join('')}</div>`;
function bindRate() { app.querySelectorAll('[data-rate]').forEach(b => b.onclick = () => { S.set.rate = +b.dataset.rate; save(); app.querySelectorAll('[data-rate]').forEach(x => x.classList.toggle('on', x === b)); }); }
// İlk 4 sn içinde ses başlamazsa yazılı alternatif sun
function listen(text, onNoVoice) {
  let ended = false; const scr = app.firstElementChild; // ekran değiştiyse eski çalışmanın metnini gösterme
  const fail = () => { if (!ended && app.firstElementChild === scr) { ended = true; onNoVoice && onNoVoice(); } };
  const ok = canSay() && say(text, S.set.rate, err => { if (err && err !== 'canceled' && err !== 'interrupted') fail(); else ended = true; });
  if (!ok) return fail();
  setTimeout(() => { if (!speechSynthesis.speaking) fail(); }, 4000);
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let sr = null, rec = null, stream = null, recURL = null;
function stopMic() {
  if (sr) { try { sr.onresult = sr.onerror = sr.onend = null; sr.abort(); } catch (e) {} sr = null; }
  if (rec && rec.state !== 'inactive') { rec.onstop = null; try { rec.stop(); } catch (e) {} } rec = null;
  if (stream) stream.getTracks().forEach(t => t.stop()); stream = null;
  if (recURL) URL.revokeObjectURL(recURL); recURL = null;
}
function srConsent() {
  if (S.set.srOK) return Promise.resolve(true);
  return ask('Konuşmanı yazıya cihazının tanıma servisi çevirir. Telefon ayarına göre ses bunun için <b>Apple ya da Google sunucusuna gidebilir</b>.<br><span class="mute">İzin vermezsen cevabını yazabilirsin.</span>', 'İzin ver')
    .then(ok => { if (ok) { S.set.srOK = true; save(); } return ok; });
}
const SR_FAIL = 'Konuşma tanıma burada çalışmadı. Cevabını yaz ya da telefon klavyesindeki 🎤 tuşunu kullan.';
// Düğmeye bağlı konuşma tanıma; sonuç cb(metin)
function bindSpeech(btn, lang, cb) {
  if (!btn) return;
  if (!SR) { btn.onclick = () => toast('Bu tarayıcıda konuşma tanıma yok; yazarak devam et'); btn.classList.add('off'); return; }
  const idle = btn.textContent;
  btn.onclick = async () => {
    if (sr) { try { sr.stop(); } catch (e) {} return; }
    if (!await srConsent() || !btn.isConnected) return;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    let got = '', failed = false;
    try {
      sr = new SR(); sr.lang = lang; sr.interimResults = true; sr.continuous = false;
      sr.onresult = e => { got = [...e.results].map(r => r[0].transcript).join(' ').trim(); btn.textContent = '⏹ ' + (got.slice(-28) || 'Dinliyorum…'); };
      sr.onerror = e => { if (e.error !== 'aborted' && e.error !== 'no-speech') { failed = true; toast(SR_FAIL); } };
      sr.onend = () => { sr = null; btn.textContent = idle; btn.classList.remove('live'); if (got) cb(got); else if (!failed) toast('Ses anlaşılmadı; tekrar dene ya da yaz'); };
      sr.start(); btn.textContent = '⏹ Dinliyorum…'; btn.classList.add('live');
    } catch (e) { sr = null; btn.textContent = idle; toast(SR_FAIL); }
  };
}
function bindRecorder(btn, box) {
  if (!navigator.mediaDevices || !window.MediaRecorder) { btn.onclick = () => { box.innerHTML = '<p class="small mute">Bu cihazda kayıt desteklenmiyor. Metni sesli tekrar edip kendini değerlendirebilirsin.</p>'; }; return; }
  const idle = btn.textContent; let busy = false;
  btn.onclick = async () => {
    if (busy) return;
    if (rec && rec.state === 'recording') return rec.stop();
    try {
      stopMic(); if ('speechSynthesis' in window) speechSynthesis.cancel();
      busy = true; btn.textContent = 'Mikrofon açılıyor…';
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!btn.isConnected) return s.getTracks().forEach(t => t.stop());
      stream = s;
      const parts = []; rec = new MediaRecorder(stream);
      rec.ondataavailable = e => e.data.size && parts.push(e.data);
      rec.onstop = () => {
        recURL = URL.createObjectURL(new Blob(parts, { type: rec.mimeType })); stream.getTracks().forEach(t => t.stop()); stream = null;
        btn.textContent = '🎙️ Yeniden kaydet'; btn.classList.remove('live');
        box.innerHTML = `<audio controls playsinline src="${recURL}"></audio><p class="small mute">Kayıt yalnız bu ekranda durur; çıkınca silinir.</p>`;
      };
      rec.start(); btn.textContent = '⏹ Kaydı bitir'; btn.classList.add('live');
    } catch (e) { btn.textContent = idle; box.innerHTML = '<p class="small mute">Mikrofona erişilemedi. Safari ayarlarından izin verebilir ya da kayıtsız tekrar edebilirsin.</p>'; } finally { busy = false; }
  };
}
function diffHTML(d) {
  return `<p class="diff">${d.parts.map(x => ({ ok: `<span class="d-ok">${esc(x.w)}</span>`, spell: `<span class="d-sp"><s>${esc(x.got || '')}</s> ${esc(x.w)}</span>`, miss: `<span class="d-ms">${esc(x.w)}</span>`, extra: `<span class="d-ex"><s>${esc(x.w)}</s></span>` })[x.k]).join(' ')}</p>
    <p class="small mute"><span class="d-ms">eksik</span> · <span class="d-sp">yazımı farklı</span> · <span class="d-ex"><s>fazla</s></span></p>`;
}
const nextBtn = '<div class="sticky"><button class="big" id="next">Devam</button></div>';
// Ücretsiz seçenek: kullanıcı isterse kendisi başka bir yapay zekâ sohbetine yapıştırır
function copyBtn(text) {
  const b = $('#cp'); if (b) b.onclick = async () => { try { await navigator.clipboard.writeText(text); toast('Kopyalandı'); } catch (e) { const m = modal(`<p>Metni seçip kopyala</p><textarea class="inp" rows="8" readonly>${esc(text)}</textarea><button class="big ghost" data-x>Kapat</button>`); $('textarea', m).select(); } };
}

// ---------- Adımlar ----------
function stepLab(st) {
  if (!D.lab && st.kind !== 'reading' && st.kind !== 'pron') return false;
  const x = labItems(st.kind).find(i => i.id === st.id); if (!x) return false;
  const top = `${runHead()}<div class="qmeta"><span class="badge">${LK[st.kind][1]} ${LK[st.kind][0]}</span>${x.level ? `<span class="badge lv${x.level}">${LEVELS[x.level]}</span>` : ''}</div>`;
  ({ listening: labListen, dictation: labDict, en_tr: labTrans, tr_en: labTrans, pron: labPron, shadowing: labShadow, writing: labWrite, reading: labRead })[st.kind](st, x, top);
}
function labListen(st, x, top) {
  const ord = Logic.seededShuffle([0, 1, 2, 3, 4], RUN.seed + x.id), ans = ord.indexOf(x.q.answer);
  render(`${top}<div class="card center"><button class="big" id="pl">▶ Dinle</button>${rateHTML()}<div id="txt" class="mute small">Metin, cevaptan sonra açılır.</div></div>
    <div class="stem">${esc(x.q.stem)}</div><div class="opts five">${ord.map((o, k) => `<button class="opt" data-k="${k}"><b>${'ABCDE'[k]}</b><span>${esc(x.q.options[o])}</span></button>`).join('')}</div><div id="exp"></div>`);
  bindRun(); bindRate();
  const text = () => { $('#txt').innerHTML = `<p class="ptext" style="text-align:left;color:var(--text)">${esc(x.text)}</p>`; };
  $('#pl').onclick = () => { $('#pl').textContent = '↻ Tekrar dinle'; listen(x.text, () => { text(); toast('Ses çalınamadı; metni okuyarak çöz'); }); };
  const show = p => {
    text(); app.querySelectorAll('.opt').forEach(b => { b.disabled = true; if (+b.dataset.k === ans) b.classList.add('okf'); else if (+b.dataset.k === p) b.classList.add('badf'); });
    $('#exp').innerHTML = `<div class="explain fade"><h3 class="${p === ans ? 'okc' : 'badc'}">${p === ans ? '✓ Doğru' : '✗ Yanlış · Cevap ' + 'ABCDE'[ans]}</h3><div class="ex-b">${md(x.q.why)}</div><div class="ex-b"><b>Türkçesi:</b> ${esc(x.tr)}</div>
      <div class="ex-b"><b>Diğer seçenekler neden yanlış?</b><ul>${ord.map((o, k) => k === ans ? '' : `<li><b>${'ABCDE'[k]}</b> ${esc(x.q.wrong[o])}</li>`).join('')}</ul></div></div>${nextBtn}`; $('#next').onclick = advance;
  };
  if (st.pick !== undefined) return show(st.pick);
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => { if (st.pick !== undefined) return; st.pick = +b.dataset.k; labDone(st, st.pick === ans); show(st.pick); });
}
function labDict(st, x, top) {
  render(`${top}<div class="card center"><button class="big" id="pl">▶ Dinle</button>${rateHTML()}<div id="txt"></div></div>
    <textarea class="inp" id="in" rows="3" placeholder="Duyduğun cümleyi yaz" autocapitalize="sentences" autocorrect="off" autocomplete="off" spellcheck="false">${esc(st.txt || '')}</textarea><div id="exp"><button class="big" id="chk">Karşılaştır</button></div>`);
  bindRun(); bindRate();
  $('#pl').onclick = () => { $('#pl').textContent = '↻ Tekrar dinle'; listen(x.text, () => { $('#txt').innerHTML = `<p class="ptext">${esc(x.text)}</p><p class="small mute">Ses çalınamadı: cümleyi oku, sonra bakmadan yaz.</p>`; }); };
  const show = () => {
    const d = Logic.diff(x.text, st.txt); if ($('#txt')) $('#txt').innerHTML = '';
    $('#in').readOnly = true; labDone(st, d.score >= 80, d.score);
    $('#exp').innerHTML = `<div class="explain fade"><h3>%${d.score} doğru</h3>${diffHTML(d)}<div class="ex-b"><b>Asıl metin:</b> ${esc(x.text)}</div><div class="ex-b"><b>Türkçesi:</b> ${esc(x.tr)}</div></div>${nextBtn}`; $('#next').onclick = advance;
  };
  if (st.done) return show();
  $('#chk').onclick = () => { const v = $('#in').value.trim(); if (!v) return toast('Önce duyduğunu yaz'); st.txt = v; show(); };
}
function labTrans(st, x, top) {
  const toTr = x.dir === 'en_tr';
  render(`${top}<div class="stem">${esc(x.src)} ${toTr ? `<button class="mini" id="sp" aria-label="Dinle">🔊</button>` : ''}</div>
    <textarea class="inp" id="in" rows="4" placeholder="${toTr ? 'Türkçe çevirini yaz' : 'İngilizce çevirini yaz'}" ${toTr ? '' : 'lang="en" autocorrect="off" spellcheck="false"'}>${esc(st.txt || '')}</textarea>
    <div id="exp"><div class="grid2"><button class="big ghost" id="mic">🎤 Söyle</button><button class="big" id="chk">Değerlendir</button></div></div>`);
  bindRun(); if ($('#sp')) $('#sp').onclick = () => say(x.src);
  bindSpeech($('#mic'), toTr ? 'tr-TR' : 'en-US', t => { const i = $('#in'); if (i) i.value = (i.value + ' ' + t).trim(); });
  const show = () => {
    const r = Logic.evalTranslation(st.txt, x); $('#in').readOnly = true; const s = r.scores;
    const V = { ok: ['okc', '✓ Doğru çeviri'], bad: ['badc', '✗ Anlam eksik ya da farklı'], unsure: ['warnc', '≈ Kontrol et: farklı ama doğru olabilir'] }[r.verdict];
    $('#exp').innerHTML = `<div class="explain fade"><h3 class="${V[0]}">${V[1]}</h3>
      ${[['Anlam', s.meaning], ['Dil bilgisi', s.grammar], ['Kelime seçimi', s.lexis], ['Doğallık', s.natural]].map(([n, v]) => v === null ? '' : bar(n, v / 100, '%' + v)).join('')}
      <p class="small mute">Cihazda yapılan yaklaşık değerlendirme: çevirini birkaç doğru çeviriyle ve anlam parçalarıyla karşılaştırır.</p>
      ${r.missing.length || r.neg || r.short || r.issues.length ? `<ul class="tips">${r.missing.map(m => `<li>Karşılığını bulamadım: <b>${esc(m.slice(0, 3).join(' / '))}</b></li>`).join('')}
        ${r.neg === 'lost' ? '<li>Cümledeki <b>olumsuz anlam</b> çevirinde görünmüyor olabilir.</li>' : r.neg === 'added' ? '<li>Çevirine asıl cümlede olmayan bir <b>olumsuzluk</b> girmiş olabilir.</li>' : ''}${r.short ? '<li>Çeviri kısa; bir bölüm atlanmış olabilir.</li>' : ''}
        ${r.issues.map(i => `<li><mark>${esc(i.bit)}</mark> ${esc(i.msg)}</li>`).join('')}</ul>` : ''}
      <div class="ex-b"><b>Doğru çeviriler:</b><ul>${x.refs.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div><div class="tip">💡 ${esc(x.note || '')}</div><button class="link" id="cp">Ayrıntılı yorum için metni kopyala</button></div>
      <div class="sticky" id="rate"></div>`;
    copyBtn(`Çevirimi anlam, dil bilgisi, kelime seçimi ve doğallık açısından değerlendir; hatalarımı Türkçe açıkla.\nKaynak: ${x.src}\nÇevirim: ${st.txt}`);
    if (st.done || r.verdict !== 'unsure') { labDone(st, r.verdict === 'ok', s.meaning); $('#rate').innerHTML = '<button class="big" id="next">Devam</button>'; $('#next').onclick = advance; }
    else {
      $('#rate').innerHTML = '<p class="center small">Doğru çevirilerle karşılaştır. Anlamın aynı mı?</p><div class="grid2"><button class="big badb" id="no">Hatalıydı</button><button class="big okb" id="yes">Aynı anlam</button></div>';
      $('#no').onclick = () => { labDone(st, false, s.meaning); advance(); }; $('#yes').onclick = () => { labDone(st, true, Math.max(85, s.meaning)); advance(); };
    }
  };
  if (st.txt) return show();
  $('#chk').onclick = () => { stopMic(); const v = $('#in').value.trim(); if (!v) return toast('Önce çevirini yaz'); st.txt = v; save(); show(); };
}
function labPron(st, x, top) {
  const text = x.w ? x.text : x.text, sent = exampleText(x.w);
  render(`${top}<div class="card center"><div class="qword" style="margin-top:0">${esc(text)}</div><div class="mute">${esc(x.w.tr)}</div>
    <div class="grid2" style="margin:14px 0"><button class="big ghost" id="p1">🔊 Kelime</button><button class="big ghost" id="p2">🔊 Cümle</button></div><p class="ex">${esc(sent)}</p>${rateHTML()}</div>
    <div class="grid2"><button class="big" id="mic">🎤 Cümleyi söyle</button><button class="big ghost" id="rc">🎙️ Kaydet</button></div><div id="au"></div><div id="exp"></div>
    <div class="sticky"><button class="big ghost" id="next">Tekrar ettim, devam</button></div>`);
  bindRun(); bindRate(); const nv = () => toast('Bu cihazda ses çalınamadı');
  $('#p1').onclick = () => listen(text, nv); $('#p2').onclick = () => listen(sent, nv);
  bindRecorder($('#rc'), $('#au'));
  bindSpeech($('#mic'), 'en-US', t => { const d = Logic.diff(sent, t); if (!$('#exp')) return; $('#exp').innerHTML = `<div class="explain"><b>Cihazın duyduğu:</b> ${esc(t)}${diffHTML(d)}<p class="small mute">İşaretli kelimeler kesin telaffuz hatası değildir; tanıma da yanılabilir. O kelimeleri dinleyip bir kez daha dene.</p></div>`; });
  $('#next').onclick = () => { labDone(st, true); advance(); };
}
function labShadow(st, x, top) {
  render(`${top}<div class="card"><p class="ptext">${esc(x.text)}</p><details><summary class="small mute">Türkçesi</summary><p class="small">${esc(x.tr)}</p></details>${rateHTML()}</div>
    <ol class="tips"><li>Bir kez yalnız dinle.</li><li>Kaydı başlat, metni aynı ritimle söyle.</li><li>Önce asıl sesi, sonra kendi kaydını dinle.</li></ol>
    <div class="grid2"><button class="big" id="pl">🔊 Asıl ses</button><button class="big ghost" id="rc">🎙️ Kaydet</button></div><div id="au"></div>
    <div class="sticky"><p class="center small">Ritim ve vurgu nasıldı?</p><div class="grid2"><button class="big ghost" id="no">Tekrar gerek</button><button class="big okb" id="yes">İyiydi</button></div></div>`);
  bindRun(); bindRate(); $('#pl').onclick = () => listen(x.text, () => toast('Ses çalınamadı; metni sesli oku'));
  bindRecorder($('#rc'), $('#au'));
  $('#no').onclick = () => { labDone(st, false); advance(); }; $('#yes').onclick = () => { labDone(st, true); advance(); };
}
function labWrite(st, x, top) {
  render(`${top}<div class="stem">${esc(x.prompt_tr)}<div class="small mute" style="margin-top:8px">${esc(x.prompt_en)}</div></div><div class="kw">${(x.useful || []).map(u => `<button data-u="${esc(u)}">＋ ${esc(u)}</button>`).join('')}</div>
    <textarea class="inp" id="in" rows="9" lang="en" placeholder="En az ${x.minWords} kelime">${esc(st.txt || '')}</textarea><p class="small mute"><span id="wc">0</span> / ${x.minWords} kelime</p><div id="exp"></div>
    <div class="sticky"><div class="grid2"><button class="big ghost" id="next">${st.done ? 'Devam' : 'Bitir'}</button><button class="big" id="chk">Geri bildirim</button></div></div>`);
  bindRun(); const inp = $('#in'), cnt = () => { $('#wc').textContent = Logic.words(inp.value).length; }; cnt();
  let tm; inp.oninput = () => { cnt(); st.txt = inp.value; clearTimeout(tm); tm = setTimeout(save, 600); };
  app.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { inp.value += (inp.value && !/\s$/.test(inp.value) ? ' ' : '') + b.dataset.u + ' '; inp.oninput(); inp.focus(); });
  $('#chk').onclick = () => {
    if (Logic.words(inp.value).length < 15) return toast('Geri bildirim için birkaç cümle yaz'); st.txt = inp.value;
    const r = Logic.checkWriting(st.txt, x, WORDS.filter(w => w.cat !== 'c' && w.lvl > 1).map(w => w.en)); st.good = !r.issues.length && r.n >= x.minWords; save();
    $('#exp').innerHTML = `<div class="explain fade"><h3>Geri bildirim</h3><p class="small">${r.n} kelime · ${r.sents} cümle · ${r.linkers.length} bağlaç</p>
      ${r.issues.length ? `<b>Düzelt</b><ul class="tips">${r.issues.map(i => `<li><mark>${esc(i.bit)}</mark> ${esc(i.msg)}</li>`).join('')}</ul>` : '<p class="okc">Kural taramasında yaygın bir hata bulunmadı.</p>'}
      ${r.notes.length ? `<b>Geliştir</b><ul class="tips">${r.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
      ${r.linkers.length ? `<p><b>Bağlaçların:</b> ${r.linkers.join(', ')}</p>` : ''}${r.academic.length ? `<p><b>Akademik kelimelerin:</b> ${r.academic.map(esc).join(', ')}</p>` : ''}
      <details><summary><b>Örnek paragraf</b></summary><p class="ptext">${esc(x.model)}</p></details>
      <p class="small mute">Bu tarama sık yapılan hataları yakalar, her hatayı göremez; anlam bütünlüğünü örnek paragrafla karşılaştır.</p><button class="link" id="cp">Ayrıntılı yorum için metni kopyala</button></div>`;
    copyBtn(`Aşağıdaki İngilizce paragrafı dil bilgisi, kelime seçimi, cümle yapısı ve anlam bütünlüğü açısından Türkçe açıklayarak değerlendir.\nKonu: ${x.prompt_en}\n\n${st.txt}`);
    $('#exp').scrollIntoView({ behavior: 'smooth' });
  };
  $('#next').onclick = () => { if (!st.done && Logic.words(inp.value).length < 15) return ask('Yazmadan geçilsin mi?', 'Geç').then(ok => ok && advance()); labDone(st, st.good !== false); advance(); };
}
function labRead(st, x, top) {
  const gl = Object.fromEntries((x.glossary || []).map(([e, t]) => [e.toLowerCase(), t]));
  const wrap = x.text.split(/([A-Za-z][A-Za-z’'-]*)/).map((p, i) => i % 2 ? `<span class="tw${gl[p.toLowerCase()] ? ' gl' : ''}">${esc(p)}</span>` : esc(p).replace(/\n/g, '<br>')).join('');
  render(`${top}<h2 class="ltitle">${esc(x.title)}</h2><p class="small mute">${esc(x.field)} · Bilmediğin kelimeye dokun.</p><div class="card"><div class="ptext">${wrap}</div></div><button class="big ghost" id="pl">🔊 Metni dinle</button>
    <details class="card"><summary>Kelimeler (${x.glossary.length})</summary><div class="kw">${x.glossary.map(([e, t]) => `<button data-kw="${esc(e)}" data-t="${esc(t)}" class="${inList(e) ? 'in' : ''}">${inList(e) ? '✓' : '＋'} ${esc(e)} <i>${esc(t)}</i></button>`).join('')}</div></details>
    <details class="card"><summary>Türkçe çeviri</summary><p class="ptext">${esc(x.tr)}</p></details><div class="sticky"><button class="big" id="next">Sorulara geç</button></div>`);
  bindRun(); bindExplain(app, { stem: x.title });
  $('#pl').onclick = () => { if ('speechSynthesis' in window && speechSynthesis.speaking) return speechSynthesis.cancel(); listen(x.text, () => toast('Ses çalınamadı')); };
  app.querySelectorAll('.tw').forEach(s => s.onclick = () => {
    const w = s.textContent.replace(/[’']s$/, ''), sent = (x.text.split(/(?<=[.!?])\s+/).find(t => t.includes(w)) || '');
    const lw = w.toLowerCase(), g = Object.keys(gl).find(k => k.includes(' ') ? lw.length > 3 && !/^(between|with|from|into|about|over)$/.test(lw) && sent.toLowerCase().includes(k) && k.split(' ').includes(lw) : k === lw || lemmaEq(k, w)), id = BY_ID[w.toLowerCase()] ? w.toLowerCase() : lemma(w);
    s.classList.add('added');
    if (id) addWord(id); else if (g) addWord(g, gl[g], sent); else {
      addWord(w, '', sent); const c = S.custom.find(k => k.en === w.toLowerCase()); if (c && !c.tr) meaningBox(w, '', v => { c.tr = v; save(); });
    }
  });
  $('#next').onclick = () => { labDone(st, true); advance(); };
}
const lemmaEq = (a, b) => { const x = a.toLowerCase(), y = b.toLowerCase(); return x.length > 4 && y.startsWith(x.slice(0, -1)) && y.length - x.length < 4; };
