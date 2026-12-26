# YDS veri şeması (tüm içerik dosyaları buna uyar)

Her dosya düz JavaScript'tir ve global `YDS_DATA` nesnesine ekleme yapar:

```js
window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.lessons   = (D.lessons   || []).concat([ /* ders nesneleri */ ]);
  D.questions = (D.questions || []).concat([ /* tekil soru nesneleri */ ]);
  D.passages  = (D.passages  || []).concat([ /* paragraf grupları (cloze/okuma) */ ]);
})(window.YDS_DATA);
```
Lab dosyası `D.lab = { listening:[], dictation:[], translation:[], shadowing:[], writing:[] }` ekler.
Kelime çevirileri dosyası `D.wordTr = { "increase": "Düzenli egzersiz enerji seviyenizi önemli ölçüde artırabilir.", ... }` ekler.

## Konu kimlikleri (topic) — sadece bunlar kullanılır
Dil bilgisi: tenses, passive, modals, conditionals, relatives, noun_clauses, adverbial, conjunctions,
prepositions, gerund_inf, participles, pronouns_quant, comparisons, parallel
Kelime bilgisi: academic_vocab, phrasal, collocations, syn_ant, word_formation, context_meaning
Soru tipleri (type): vocab_q, grammar_q, cloze, sentence, en_tr, tr_en, reading, dialogue, restate, paragraph, irrelevant

## Soru nesnesi
```js
{
  id: "gr1-tenses-001",          // benzersiz; dosya ön ekiyle başlar
  type: "grammar_q",             // YDS soru tipi (yukarıdaki listeden)
  topic: "tenses",               // ölçtüğü konu (dil bilgisi/kelime konusu ya da tipin kendisi)
  level: 2,                      // 1 kolay, 2 orta, 3 zor (YDS ortalaması 2)
  stem: "By the time the rescue team arrived, the fire ---- most of the building.",
  options: ["has destroyed","had destroyed","was destroying","destroys","will have destroyed"], // TAM 5, hepsi farklı
  answer: 1,                     // 0-4 (A-E). Doğru cevap konumları dosya içinde dengeli dağılmalı
  why: "Türkçe: doğru cevabın NEDEN doğru olduğu (kural + cümledeki ipucu).",
  wrong: ["Türkçe: A neden yanlış", "", "C neden yanlış", "D neden yanlış", "E neden yanlış"], // 5 eleman; doğru cevabın yeri ""
  tr: "Kurtarma ekibi vardığında yangın binanın çoğunu yok etmişti.", // tamamlanmış cümlenin/metnin Türkçesi
  keywords: [["rescue team","kurtarma ekibi"],["destroy","yok etmek"]],  // 2-5 önemli kelime
  tip: "By the time + past → ana cümlede past perfect. (genel kural/strateji, Türkçe)"
}
```
- Boşluk her zaman dört tire: `----`
- Çeviri sorularında (en_tr / tr_en) `stem` kaynak cümle, seçenekler hedef dildedir; `tr` alanına kaynağın anlamını kısaca yaz (en_tr için doğru Türkçe çeviri, tr_en için kaynak cümlenin İngilizce doğru hali).
- irrelevant: stem içinde cümleler "(I) ... (II) ... (III) ... (IV) ... (V) ..." biçiminde; options ["I","II","III","IV","V"]; tr = paragrafın Türkçesi.
- paragraph: stem paragraf, içinde bir yerde `----`; seçenekler tam cümleler.
- dialogue: stem satırları "Ali: ...\nSam: ----\nAli: ..." biçiminde (\n ile ayrılır).
- restate: stem bir cümle; seçenekler anlamca ona en yakın olanı bulmak için 5 cümle.

## Paragraf grubu (cloze ve reading)
```js
{
  id: "rd-energy-01", type: "reading" /* veya "cloze" */, topic: "reading", level: 2,
  title: "Floating Solar Farms", field: "enerji",   // alan: fizik, teknoloji, sağlık, enerji, çevre, sosyal bilimler, tarih, psikoloji, biyoloji, ekonomi...
  text: "Paragraf metni. Cloze'da boşluklar (1)----, (2)---- ... (5)---- biçiminde.",
  tr: "Paragrafın tam Türkçe çevirisi.",
  glossary: [["reservoir","baraj gölü, rezervuar"], ...],   // 6-12 akademik kelime
  questions: [ /* soru nesneleri; stem okuma için soru cümlesi, cloze için "(1)" */ ]
}
```
Cloze sorularında `topic` boşluğun ölçtüğü konu olabilir (ör. "prepositions", "conjunctions", "academic_vocab").

## Ders nesnesi
```js
{
  id: "tenses",                   // konu kimliği (yukarıdaki listeden) ya da soru tipi kimliği
  group: "grammar",               // "grammar" | "vocab" | "types"
  title: "Tenses (Zamanlar)",
  summary: "Tek cümlelik Türkçe özet",
  sections: [ { h: "Başlık", body: "Türkçe kısa anlatım. **kalın** kullanılabilir. Satır sonu \\n.",
                examples: [["İngilizce örnek cümle","Türkçesi"], ...] } ],
  tips: ["YDS'de ... ipucu", ...],
  questions: [ /* bu konunun soru nesneleri */ ]
}
```

## Lab nesneleri
```js
listening:  { id, level, field, text /* 1-4 cümle */, tr, q: { stem, options /* 5 */, answer, why } }
dictation:  { id, level, text /* tek cümle, 8-18 kelime */, tr }
translation:{ id, level, dir: "en_tr" | "tr_en", src, refs: [/* 3-5 farklı doğru çeviri */],
              concepts: [[/* hedef dilde olması gereken anlam parçası ve eş değer alternatifleri, küçük harf */], ...],
              note: "Türkçe ipucu: dikkat edilecek yapı" }
shadowing:  { id, level, text /* 2-3 cümle */, tr }
writing:    { id, level, prompt_tr, prompt_en, minWords, useful: [/* faydalı kalıplar */], model: "örnek paragraf" }
```

## Kalite kuralları
- Sorular özgündür; gerçek ÖSYM sorusu olduğu iddia edilmez, gerçek sorular kopyalanmaz.
- YDS seviyesinde (B2–C1), akademik/bilimsel bağlam ağırlıklı.
- Tek doğru cevap: çeldiriciler makul görünür ama kesin olarak yanlıştır (dil bilgisi, anlam ya da mantık bakımından).
- Seçenekler biçim olarak paralel olur (hepsi fiil kalıbı, hepsi bağlaç vb.).
- Açıklamalar Türkçe, kısa ve öğretici olur.

## Tam deneme dosyaları (data/ex01.js … ex10.js)
```js
D.exams = (D.exams || []).concat([{ id: "ex01", title: "Deneme 1" }]);
```
Denemenin tekil soruları `D.questions`, cloze/okuma grupları `D.passages` içine girer; **her soru ve her paragraf nesnesinde `exam: "ex01"`** bulunur (paragrafın içindeki sorulara gerekmez). Kimlikler `ex01-` ile başlar (`ex01-voc-1`, `ex01-rd-1`, `ex01-rd-1-1` …).
Dağılım tam 80: vocab_q 6, grammar_q 10, cloze 2 paragraf × 5, sentence 10, en_tr 3, tr_en 3, reading 5 paragraf × 4, dialogue 5, restate 4, paragraph 4, irrelevant 5.

## Ek kelime dosyaları (data/w2-*.js)
```js
D.words2 = (D.words2 || []).concat(String.raw`
en|tr|kategori|seviye|örnek cümle (___ boşluk)|eş anlamlılar|ipucu|4 çeldirici|cümlenin Türkçesi
`.trim().split('\n'));
```
- kategori: v, n, a, r (zarf), c (bağlaç), p (phrasal verb). seviye 1–3.
- Örnek cümlede kelime **aynen** (çekimsiz) boşluğa oturur. "a/an" uygulamada otomatik gizlenir.
- 4 çeldirici virgülle ayrılır; hepsi kelime havuzunda (words.js ya da aynı w2 dosyası) bulunan, **aynı kategoride**, cümleye dil bilgisi olarak uyan ama anlamca kesin yanlış kelimelerdir.

## Ders derinleştirme (data/more-*.js)
```js
D.more = (D.more || []).concat([{ id: "tenses", sections: [ /* ders bölümleri */ ], tips: [ /* ek ipuçları */ ] }]);
```
