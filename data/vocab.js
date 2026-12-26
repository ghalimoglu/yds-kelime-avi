// YDS Kelime Bilgisi dersleri (group: "vocab")
// Konular: academic_vocab, phrasal, collocations, syn_ant, word_formation, context_meaning
// Sorular özgündür; gerçek ÖSYM sorusu değildir.
window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.lessons = (D.lessons || []).concat([

    // ───────────────────────── 1. AKADEMİK KELİMELER ─────────────────────────
    {
      id: "academic_vocab",
      group: "vocab",
      title: "Akademik Kelimeler (Academic Vocabulary)",
      summary: "YDS kelime sorularının mantığını, akademik fiil-isim-sıfat-zarfları ve boşluğu bağlam ipuçlarıyla doldurmayı öğrenirsin.",
      sections: [
        {
          h: "YDS kelime sorusu nasıl çalışır?",
          body: "Sınavın ilk bölümündeki kelime sorularında bir cümle ve tek (bazen iki) boşluk vardır. **Beş seçenek aynı sözcük türündedir** (hepsi fiil, hepsi sıfat vb.), bu yüzden dil bilgisi seni kurtarmaz; **anlam ve bağlam** belirleyicidir.\nÇözüm sırası:\n• 1) Seçeneklere bakmadan cümleyi oku, boşluğa kendi Türkçe kelimeni koy.\n• 2) Cümledeki ipucunu bul: bağlaç (although, because, whereas), olumlu/olumsuz ton, sonuç cümlesi.\n• 3) Seçenekleri anlamıyla eşleştir; edat uyumuna (rely ON, attribute TO) bak.\n• 4) Emin olmadığın seçeneği değil, kesin yanlış olanları ele.",
          examples: [
            ["Because the bridge was badly damaged, engineers decided to restrict access to emergency vehicles only.", "Köprü ağır hasar gördüğü için mühendisler geçişi yalnızca acil durum araçlarıyla sınırlamaya karar verdi."],
            ["Although the method is costly, it provides highly reliable results.", "Yöntem maliyetli olsa da son derece güvenilir sonuçlar sağlar."],
            ["The survey revealed a sharp decline in the number of young farmers.", "Anket, genç çiftçi sayısında keskin bir düşüş olduğunu ortaya koydu."]
          ]
        },
        {
          h: "Sık çıkan akademik fiiller",
          body: "Fiil seçeneklerinde çoğunlukla **artırma–azaltma**, **kötüleştirme–iyileştirme**, **engelleme–kolaylaştırma** karşıtlıkları sorulur:\n• artır/güçlendir: enhance, boost, augment, bolster, foster, reinforce\n• azalt/hafiflet: reduce, diminish, alleviate, mitigate, curb\n• kötüleştir: exacerbate, aggravate, deteriorate (nesnesiz: kötüleşmek), undermine\n• engelle: hinder, impede, hamper, inhibit, deter\n• kolaylaştır/sağla: facilitate, enable, ensure\n• ortaya çıkar/belirle: reveal, ascertain, detect, identify, determine",
          examples: [
            ["Poor nutrition can impede a child's cognitive development.", "Kötü beslenme bir çocuğun bilişsel gelişimini engelleyebilir."],
            ["Online platforms have greatly facilitated access to scientific articles.", "Çevrim içi platformlar bilimsel makalelere erişimi büyük ölçüde kolaylaştırdı."],
            ["Cutting public funding would only exacerbate the housing crisis.", "Kamu finansmanını kesmek konut krizini yalnızca daha da kötüleştirir."]
          ]
        },
        {
          h: "İsimler ve sıfatlar",
          body: "İsim sorularında boşluğun **önündeki ve arkasındaki** kelimeler büyük ipucudur (the ---- of the disease → prevalence/outbreak).\n• Hastalık/sağlık: prevalence (yaygınlık), outbreak (salgın başlangıcı), symptom, remedy (çare), mortality (ölüm oranı)\n• Araştırma: hypothesis, consensus (görüş birliği), discrepancy (tutarsızlık), breakthrough (çığır açan buluş), drawback (dezavantaj)\nSıfatlar:\n• ambiguous (belirsiz) ↔ explicit (açık)\n• imminent (yakın, eli kulağında) – obsolete (modası geçmiş)\n• vulnerable / susceptible / prone (to) → bir şeye karşı savunmasız, yatkın\n• meticulous (titiz), robust (sağlam), viable/feasible (uygulanabilir)",
          examples: [
            ["There is a clear consensus among scientists that the climate is warming.", "Bilim insanları arasında iklimin ısındığı konusunda açık bir görüş birliği var."],
            ["Children and elderly people are particularly vulnerable to heatwaves.", "Çocuklar ve yaşlılar sıcak hava dalgalarına karşı özellikle savunmasızdır."],
            ["The discovery of penicillin was a major breakthrough in medicine.", "Penisilinin keşfi tıpta büyük bir çığır açtı."]
          ]
        },
        {
          h: "Zarflar ve kelime aileleri",
          body: "Zarf sorularında fiil ya da sıfatla uyuma bak: **gradually** increase (yavaş yavaş), **merely** a theory (sadece), **inadvertently** (kazara) ↔ **deliberately** (kasten), **approximately** (yaklaşık, sayılarla), **respectively** (sırasıyla).\nKelime ailesini birlikte öğren; böylece bir kökle 3-4 kelime kazanırsın:\n• persist – persistent – persistence\n• vary – various – variety – variable\n• rely – reliable – reliability – reliance (on)\n• sustain – sustainable – sustainability",
          examples: [
            ["The patient's condition gradually improved after the second operation.", "Hastanın durumu ikinci ameliyattan sonra yavaş yavaş düzeldi."],
            ["The sample consisted of approximately 3,000 participants.", "Örneklem yaklaşık 3.000 katılımcıdan oluşuyordu."],
            ["The company inadvertently released confidential data online.", "Şirket gizli verileri yanlışlıkla internette yayımladı."]
          ]
        }
      ],
      tips: [
        "Önce kendi kelimeni tahmin et, sonra seçeneklere bak; seçenekler seni yanıltmak için tasarlanmıştır.",
        "although / whereas / unlike gibi zıtlık sözcükleri, boşluğa karşıt anlamlı bir kelime geleceğini söyler.",
        "because / since / as a result ise boşluğun cümlenin geri kalanıyla aynı yönde (neden–sonuç) olması gerektiğini gösterir.",
        "Edat uyumunu kontrol et: attribute TO, rely ON, prone TO, consist OF. Edatı tutmayan seçenek elenir.",
        "Kelimeleri tek tek değil aileleriyle (fiil-isim-sıfat-zarf) çalış; YDS aynı kökü farklı türlerde sorar."
      ],
      questions: [
        {
          id: "vc-academic_vocab-01", type: "vocab_q", topic: "academic_vocab", level: 2,
          stem: "Although the initial results were promising, the researchers were careful not to ---- their findings to the entire population before further trials.",
          options: ["generalize", "abandon", "conceal", "accelerate", "deplete"],
          answer: 0,
          why: "generalize (genellemek), 'generalize sth to' kalıbıyla 'bulguları tüm nüfusa genellemek' anlamı verir. Araştırmacıların ek denemeler yapılmadan dikkatli davranması tam olarak aceleci genellemeden kaçınmaktır.",
          wrong: ["", "abandon (terk etmek): umut verici bulguları terk etmek mantıksız ve 'to the entire population' ile kullanılmaz.", "conceal (gizlemek): bulguları 'nüfusa gizlemek' diye bir kalıp yok; ayrıca 'dikkatli olmak' anlamıyla uyuşmaz.", "accelerate (hızlandırmak): bulguları hızlandırmak anlamsızdır.", "deplete (tüketmek): kaynak tüketmek için kullanılır; bulgularla uyuşmaz."],
          tr: "İlk sonuçlar umut verici olsa da araştırmacılar, ek denemelerden önce bulgularını tüm nüfusa genellememeye dikkat ettiler.",
          keywords: [["promising", "umut verici"], ["findings", "bulgular"], ["generalize to", "-e genellemek"], ["trial", "deneme"]],
          tip: "Although zıtlık kurar: sonuçlar iyi AMA araştırmacılar temkinli → aşırı sonuç çıkarmamak (generalize etmemek)."
        },
        {
          id: "vc-academic_vocab-02", type: "vocab_q", topic: "academic_vocab", level: 1,
          stem: "Regular physical activity is known to ---- the risk of heart disease, especially among older adults.",
          options: ["reveal", "resemble", "exceed", "reduce", "acquire"],
          answer: 3,
          why: "reduce (azaltmak) the risk = riski azaltmak; düzenli egzersizin olumlu etkisi olarak en sık kullanılan eşdizimdir.",
          wrong: ["reveal (ortaya çıkarmak): egzersiz riski 'ortaya çıkarmaz'; anlam uyuşmuyor.", "resemble (benzemek): egzersizin riske benzemesi anlamsız.", "exceed (aşmak): riski aşmak mantıksız bir ifadedir.", "", "acquire (edinmek): egzersizle hastalık riski 'edinmek' olumlu bağlama ters düşer."],
          tr: "Düzenli fiziksel aktivitenin, özellikle yaşlı yetişkinlerde kalp hastalığı riskini azalttığı bilinmektedir.",
          keywords: [["physical activity", "fiziksel aktivite"], ["risk", "risk"], ["heart disease", "kalp hastalığı"]],
          tip: "'risk' ile en sık gelen fiiller: reduce / lower / minimize / increase / pose a risk."
        },
        {
          id: "vc-academic_vocab-03", type: "vocab_q", topic: "academic_vocab", level: 2,
          stem: "The ---- of the disease has risen sharply in urban areas, where nearly one in five adults is now affected.",
          options: ["remedy", "prevalence", "breakthrough", "consensus", "precaution"],
          answer: 1,
          why: "prevalence (yaygınlık) bir hastalığın toplumda ne kadar yaygın olduğunu gösterir; 'beş yetişkinden biri etkileniyor' ifadesi doğrudan yaygınlığın arttığını anlatır.",
          wrong: ["remedy (çare, tedavi): çarenin 'yükselmesi' ve beş kişiden birini etkilemesi anlamsız.", "", "breakthrough (çığır açan buluş): hastalığın buluşu artmaz; bağlam hastalığın yayılması.", "consensus (görüş birliği): hastalığın görüş birliği diye bir şey yoktur.", "precaution (önlem): önlem 'artınca' daha çok insanın etkilenmesi mantıksızdır."],
          tr: "Hastalığın yaygınlığı, artık neredeyse her beş yetişkinden birinin etkilendiği kentsel bölgelerde keskin biçimde arttı.",
          keywords: [["prevalence", "yaygınlık"], ["rise sharply", "keskin biçimde artmak"], ["urban", "kentsel"], ["affected", "etkilenmiş"]],
          tip: "Sonraki cümle bir oran veriyorsa (one in five) boşluk büyük ihtimalle yaygınlık/oran bildiren bir isimdir: prevalence, incidence, rate."
        },
        {
          id: "vc-academic_vocab-04", type: "vocab_q", topic: "academic_vocab", level: 3,
          stem: "Because the wording of the contract was ----, the two companies interpreted the delivery deadline in completely different ways.",
          options: ["meticulous", "robust", "lucrative", "mandatory", "ambiguous"],
          answer: 4,
          why: "ambiguous (belirsiz, birden fazla anlama gelebilen): sözleşme ifadesi belirsiz olduğu için iki şirket teslim tarihini farklı yorumladı. Because neden–sonuç ilişkisini kurar.",
          wrong: ["meticulous (titiz, ayrıntılı): titiz bir ifade farklı yorumlara yol açmaz, tam tersine netlik sağlar.", "robust (sağlam): sağlam bir metin yanlış anlaşılmaya neden olmaz.", "lucrative (kârlı, kazançlı): kârlı olması farklı yorumlanmayı açıklamaz.", "mandatory (zorunlu): zorunlu olması iki farklı yoruma yol açmaz.", ""],
          tr: "Sözleşmenin ifadesi belirsiz olduğu için iki şirket teslim tarihini tamamen farklı biçimlerde yorumladı.",
          keywords: [["wording", "ifade, üslup"], ["contract", "sözleşme"], ["interpret", "yorumlamak"], ["deadline", "son tarih"]],
          tip: "'Farklı yorumlandı' sonucu → neden 'belirsizlik': ambiguous, vague, obscure. Zıttı: explicit, clear-cut."
        },
        {
          id: "vc-academic_vocab-05", type: "vocab_q", topic: "academic_vocab", level: 2,
          stem: "The new drug works ---- in young patients, but its effect on elderly patients remains largely unknown.",
          options: ["inadvertently", "scarcely", "effectively", "approximately", "respectively"],
          answer: 2,
          why: "effectively (etkili biçimde): 'but' zıtlığı, gençlerde bilinen olumlu bir etki ile yaşlılarda bilinmeyen etkiyi karşılaştırır. 'works effectively' doğal bir eşdizimdir.",
          wrong: ["inadvertently (kazara, istemeden): bir ilacın 'kazara çalışması' anlamsızdır.", "scarcely (neredeyse hiç): 'works scarcely' doğal değildir (scarcely works olurdu) ve 'but' ile kurulan bilinen–bilinmeyen zıtlığını bozar.", "", "approximately (yaklaşık): sayılarla kullanılır; 'yaklaşık çalışmak' anlamsız.", "respectively (sırasıyla): iki listeyi eşleştirmek için kullanılır; burada eşleşecek liste yok."],
          tr: "Yeni ilaç genç hastalarda etkili biçimde işe yarıyor, ancak yaşlı hastalar üzerindeki etkisi büyük ölçüde bilinmiyor.",
          keywords: [["drug", "ilaç"], ["elderly", "yaşlı"], ["remain unknown", "bilinmez kalmak"], ["largely", "büyük ölçüde"]],
          tip: "respectively sadece 'A ve B, sırasıyla X ve Y' yapısında; approximately sadece sayı/miktar önünde gelir. Bunları hızla ele."
        },
        {
          id: "vc-academic_vocab-06", type: "vocab_q", topic: "academic_vocab", level: 3,
          stem: "The danger that rising sea levels pose to low-lying coastal towns is now ----, as many of them could be under water within a decade.",
          options: ["imminent", "obsolete", "impartial", "tedious", "implicit"],
          answer: 0,
          why: "imminent (yakın, eli kulağında): 'on yıl içinde sular altında kalabilir' ifadesi tehlikenin çok yakın olduğunu gösterir.",
          wrong: ["", "obsolete (modası geçmiş, artık kullanılmayan): yaklaşan bir tehlike için kullanılmaz; anlam tam tersi.", "impartial (tarafsız): tehlikenin tarafsız olması anlamsızdır; insanlar için kullanılır.", "tedious (sıkıcı, usandırıcı): tehlikeyi nitelemez.", "implicit (örtük, dolaylı): 'as' ile verilen somut, yakın tehdit bilgisiyle uyuşmaz."],
          tr: "Yükselen deniz seviyesinin alçak kıyı kasabaları için oluşturduğu tehlike artık yakındır; çünkü bu kasabaların çoğu on yıl içinde sular altında kalabilir.",
          keywords: [["low-lying", "alçak (rakımı düşük)"], ["coastal", "kıyı"], ["pose a danger", "tehlike oluşturmak"], ["imminent", "yakın, an meselesi"]],
          tip: "imminent danger/threat/collapse kalıplarını ezberle; 'within a short time' ipucu imminent'i işaret eder."
        },
        {
          id: "vc-academic_vocab-07", type: "vocab_q", topic: "academic_vocab", level: 2,
          stem: "Scientists have not yet been able to ---- the exact cause of the outbreak, although contaminated water is the main suspect.",
          options: ["neglect", "surpass", "conceal", "ascertain", "perpetuate"],
          answer: 3,
          why: "ascertain (kesin olarak tespit etmek): bilim insanları salgının kesin nedenini henüz tespit edemedi; kirli su yalnızca baş şüpheli. 'exact cause' ile tespit etmek fiili uyumludur.",
          wrong: ["neglect (ihmal etmek): 'nedeni ihmal edemediler' mantıksız.", "surpass (geçmek, aşmak): bir nedeni 'aşmak' anlamsız.", "conceal (gizlemek): bilim insanlarının nedeni gizleyememesi bağlamla uyuşmaz; 'main suspect' bilgisi aranan bir şeyi anlatıyor.", "", "perpetuate (sürdürmek, kalıcılaştırmak): nedeni sürdürmek anlamsız."],
          tr: "Kirli su baş şüpheli olsa da bilim insanları salgının kesin nedenini henüz tespit edemedi.",
          keywords: [["exact cause", "kesin neden"], ["outbreak", "salgın"], ["contaminated", "kirlenmiş"], ["suspect", "şüpheli"]],
          tip: "cause / reason / extent ile 'belirlemek' fiilleri gelir: ascertain, determine, identify, establish."
        },
        {
          id: "vc-academic_vocab-08", type: "vocab_q", topic: "academic_vocab", level: 3,
          stem: "Critics argue that the new tax policy will only ---- existing inequalities, since it places a heavier burden on low-income households.",
          options: ["alleviate", "exacerbate", "eradicate", "reconcile", "refute"],
          answer: 1,
          why: "exacerbate (daha da kötüleştirmek): düşük gelirli hanelere daha ağır yük bindiren bir politika mevcut eşitsizlikleri derinleştirir. 'only' ve eleştirmenlerin tutumu olumsuz anlamı destekler.",
          wrong: ["alleviate (hafifletmek): daha ağır yük getiren politika eşitsizliği hafifletmez; anlam ters.", "", "eradicate (kökünü kazımak): eleştiri bağlamı ve 'heavier burden' ile çelişir.", "reconcile (uzlaştırmak): eşitsizlikleri uzlaştırmak anlamsız; insanlar/fikirler uzlaştırılır.", "refute (çürütmek): bir iddia çürütülür, eşitsizlik çürütülmez."],
          tr: "Eleştirmenler, yeni vergi politikasının düşük gelirli hanelere daha ağır bir yük bindirdiği için mevcut eşitsizlikleri yalnızca daha da kötüleştireceğini savunuyor.",
          keywords: [["inequality", "eşitsizlik"], ["burden", "yük"], ["low-income household", "düşük gelirli hane"], ["exacerbate", "kötüleştirmek"]],
          tip: "since/because sonrası olumsuz neden (heavier burden) → boşluğa olumsuz fiil: exacerbate, aggravate, worsen."
        }
      ]
    },

    // ───────────────────────── 2. PHRASAL VERBS ─────────────────────────
    {
      id: "phrasal",
      group: "vocab",
      title: "Phrasal Verbs (Öbek Fiiller)",
      summary: "YDS'de sık çıkan akademik phrasal verb'leri ve edat/zarf parçacığının fiilin anlamını nasıl değiştirdiğini öğrenirsin.",
      sections: [
        {
          h: "Parçacık anlamı değiştirir",
          body: "Phrasal verb = fiil + parçacık (up, out, off, down, for, with...). Parçacık eklenince anlam çoğu zaman **tamamen değişir**:\n• turn down (reddetmek) – turn out (… olduğu ortaya çıkmak) – turn up (ortaya çıkmak, gelmek)\n• put off (ertelemek) – put up with (katlanmak) – put forward (öne sürmek)\n• look into (araştırmak) – look after (bakmak) – look for (aramak)\nParçacıkların eğilimleri yardımcı olur: **out** = sonuna kadar/dışarı (carry out, wipe out), **down** = azalma/reddetme (cut down, turn down), **up** = artma/tamamlama (set up, make up).",
          examples: [
            ["The committee turned down the proposal because it was too expensive.", "Komite, çok pahalı olduğu için teklifi reddetti."],
            ["The rumour turned out to be false.", "Söylentinin yanlış olduğu ortaya çıktı."],
            ["The meeting was put off until next week due to the strike.", "Toplantı grev nedeniyle gelecek haftaya ertelendi."]
          ]
        },
        {
          h: "Araştırma ve bilim dili",
          body: "Akademik metinlerde en sık görülenler:\n• carry out = gerçekleştirmek (research, an experiment, a survey)\n• account for = açıklamak; (oran) oluşturmak\n• rule out = olasılık dışı bırakmak, elemek\n• look into = incelemek, araştırmak\n• point out = belirtmek, dikkat çekmek\n• shed light on = aydınlatmak, açıklığa kavuşturmak\n• draw on = (bilgi/deneyimden) yararlanmak",
          examples: [
            ["The team carried out a survey of 1,200 households.", "Ekip 1.200 hanede bir anket gerçekleştirdi."],
            ["Women account for nearly 60% of university graduates.", "Kadınlar üniversite mezunlarının neredeyse %60'ını oluşturuyor."],
            ["The new findings shed light on how the virus spreads.", "Yeni bulgular virüsün nasıl yayıldığına ışık tutuyor."]
          ]
        },
        {
          h: "Neden–sonuç bildirenler",
          body: "Paragraf ve cümle tamamlama sorularında da çok işe yarar:\n• **Neden → sonuç**: bring about, give rise to, result in, lead to (… e yol açmak)\n• **Sonuç ← neden**: stem from, result from, arise from (… den kaynaklanmak)\nYön karışıklığına dikkat: A **results in** B (A neden) ↔ B **results from** A (A yine neden).",
          examples: [
            ["The invention of the printing press brought about major social changes.", "Matbaanın icadı büyük toplumsal değişimlere yol açtı."],
            ["Many health problems stem from poor diet.", "Pek çok sağlık sorunu kötü beslenmeden kaynaklanır."],
            ["Deforestation can give rise to soil erosion.", "Ormansızlaşma toprak erozyonuna yol açabilir."]
          ]
        },
        {
          h: "Başa çıkma, vazgeçme, ortadan kaldırma",
          body: "• cope with / deal with = başa çıkmak\n• put up with = katlanmak (tolere etmek)\n• give up = bırakmak, vazgeçmek\n• do away with / get rid of = kaldırmak, kurtulmak\n• wipe out = yok etmek, silip süpürmek\n• iron out = (sorunları) gidermek\n• keep up with = ayak uydurmak · fall behind = geride kalmak",
          examples: [
            ["Hospitals struggled to cope with the sudden rise in patients.", "Hastaneler hasta sayısındaki ani artışla başa çıkmakta zorlandı."],
            ["Smallpox was wiped out by a global vaccination campaign.", "Çiçek hastalığı küresel bir aşı kampanyasıyla yok edildi."],
            ["The two sides met to iron out their differences.", "İki taraf anlaşmazlıklarını gidermek için bir araya geldi."]
          ]
        }
      ],
      tips: [
        "Phrasal verb'leri tek başına değil, tipik nesnesiyle ezberle: carry out research, rule out a possibility, cope with stress.",
        "Seçeneklerin hepsi aynı fiilden türemişse (turn down/out/up/over) sadece parçacığın anlamına odaklan.",
        "Üç parçalı fiillerde (put up with, look forward to, do away with) son edatı unutma; look forward to + V-ing gelir.",
        "Neden–sonuç yönünü kontrol et: give rise to / bring about = yol açmak; stem from = kaynaklanmak.",
        "Kelime listende 'p' kategorisindeki phrasal verb'leri bu dersle birlikte tekrar et."
      ],
      questions: [
        {
          id: "vc-phrasal-01", type: "vocab_q", topic: "phrasal", level: 1,
          stem: "Before the vaccine is approved, the company must ---- a series of clinical trials on thousands of volunteers.",
          options: ["give up", "look after", "carry out", "put off", "turn down"],
          answer: 2,
          why: "carry out (gerçekleştirmek, yürütmek) clinical trials: onaydan önce yapılması gereken şey denemeleri yürütmektir. carry out + research/experiment/trial temel eşdizimdir.",
          wrong: ["give up (vazgeçmek, bırakmak): onay için denemelerden vazgeçmek mantığa aykırı.", "look after (bakmak, ilgilenmek): kişilere bakılır; deneme 'look after' edilmez.", "", "put off (ertelemek): onaydan önce denemeleri 'ertelemek zorunda olmak' mantıksız.", "turn down (reddetmek): denemeleri reddetmek onay sürecine ters."],
          tr: "Aşı onaylanmadan önce şirketin binlerce gönüllü üzerinde bir dizi klinik deneme gerçekleştirmesi gerekir.",
          keywords: [["approve", "onaylamak"], ["clinical trial", "klinik deneme"], ["volunteer", "gönüllü"], ["carry out", "gerçekleştirmek"]],
          tip: "research, experiment, survey, trial, study, analysis → carry out / conduct."
        },
        {
          id: "vc-phrasal-02", type: "vocab_q", topic: "phrasal", level: 2,
          stem: "Genetic factors may ---- why some people develop the disease while others with the same lifestyle do not.",
          options: ["run out of", "put up with", "look forward to", "take over", "account for"],
          answer: 4,
          why: "account for (açıklamak): genetik etkenler, aynı yaşam tarzına sahip insanlardan bazılarının neden hastalandığını açıklayabilir. 'account for why…' yaygın bir kullanımdır.",
          wrong: ["run out of (… tükenmek): bir nedeni 'tüketmek' anlamsızdır.", "put up with (katlanmak): genetik etkenler bir şeye katlanmaz.", "look forward to (dört gözle beklemek): insanlar için kullanılır ve anlam uyuşmaz.", "take over (devralmak, kontrolü ele geçirmek): 'why' cümlesini devralmak anlamsız.", ""],
          tr: "Genetik etkenler, neden bazı insanların hastalığa yakalanırken aynı yaşam tarzına sahip diğerlerinin yakalanmadığını açıklayabilir.",
          keywords: [["genetic factor", "genetik etken"], ["develop a disease", "hastalığa yakalanmak"], ["lifestyle", "yaşam tarzı"], ["account for", "açıklamak"]],
          tip: "account for'un iki anlamı: 1) açıklamak (account for the difference) 2) oran oluşturmak (account for 30%)."
        },
        {
          id: "vc-phrasal-03", type: "vocab_q", topic: "phrasal", level: 2,
          stem: "Doctors were able to ---- a heart attack after the tests showed that the patient's chest pain was caused by a muscle strain.",
          options: ["rule out", "bring up", "set up", "keep up with", "stand for"],
          answer: 0,
          why: "rule out (olasılık dışı bırakmak): testler ağrının kas zorlanmasından kaynaklandığını gösterince doktorlar kalp krizi ihtimalini elediler.",
          wrong: ["", "bring up (gündeme getirmek; yetiştirmek): testler aksini gösterdikten sonra kalp krizini gündeme getirmek mantıksız.", "set up (kurmak): kalp krizi 'kurulmaz'.", "keep up with (ayak uydurmak): kalp krizine ayak uydurmak anlamsız.", "stand for (temsil etmek, … anlamına gelmek): kısaltmalar için kullanılır; burada anlamsız."],
          tr: "Testler hastanın göğüs ağrısının bir kas zorlanmasından kaynaklandığını gösterince doktorlar kalp krizi olasılığını dışarıda bırakabildi.",
          keywords: [["chest pain", "göğüs ağrısı"], ["muscle strain", "kas zorlanması"], ["rule out", "olasılık dışı bırakmak"]],
          tip: "rule out = bir olasılığı elemek; tıp ve kriminoloji metinlerinde çok sık: rule out a diagnosis / a suspect."
        },
        {
          id: "vc-phrasal-04", type: "vocab_q", topic: "phrasal", level: 2,
          stem: "The sudden rise in oil prices in the 1970s ---- serious economic problems in many industrialized countries.",
          options: ["looked into", "cut down on", "came across", "gave rise to", "put forward"],
          answer: 3,
          why: "give rise to (… e yol açmak): petrol fiyatlarındaki ani artış ciddi ekonomik sorunlara yol açtı. Özne neden, nesne sonuçtur.",
          wrong: ["looked into (araştırdı): fiyat artışı bir şeyi araştıramaz; insan öznesi ister.", "cut down on (… i azaltmak): fiyat artışı sorunları azaltmadı; anlam ters.", "came across (rastladı): fiyat artışının sorunlara 'rastlaması' anlamsız.", "", "put forward (öne sürdü): fikir/öneri öne sürülür; özne insan olmalı."],
          tr: "1970'lerde petrol fiyatlarındaki ani artış pek çok sanayileşmiş ülkede ciddi ekonomik sorunlara yol açtı.",
          keywords: [["sudden rise", "ani artış"], ["industrialized", "sanayileşmiş"], ["give rise to", "yol açmak"]],
          tip: "Özne cansız bir olaysa (rise, decline, policy) ve nesne bir sonuçsa: give rise to / bring about / lead to / result in."
        },
        {
          id: "vc-phrasal-05", type: "vocab_q", topic: "phrasal", level: 2,
          stem: "Many students find it hard to ---- the stress of exams, so the university has started offering free counselling sessions.",
          options: ["take up", "cope with", "make up", "break down", "iron out"],
          answer: 1,
          why: "cope with (başa çıkmak): öğrenciler sınav stresiyle başa çıkmakta zorlandığı için üniversite ücretsiz danışmanlık sunuyor.",
          wrong: ["take up (bir hobiye başlamak; yer kaplamak): stresi 'edinmek/başlamak' bağlama uymaz.", "", "make up (oluşturmak; uydurmak): stresi oluşturmakta zorlanmak anlamsız.", "break down (bozulmak; parçalara ayırmak): stresi parçalamak bu bağlamda doğal değil; ayrıca daha çok nesnesiz 'bozulmak' anlamında kullanılır.", "iron out (sorunları gidermek): teknik sorun/anlaşmazlık için kullanılır; 'stresi ütülemek' doğal bir eşdizim değildir."],
          tr: "Pek çok öğrenci sınav stresiyle başa çıkmakta zorlanıyor, bu yüzden üniversite ücretsiz danışmanlık seansları sunmaya başladı.",
          keywords: [["stress", "stres"], ["counselling", "psikolojik danışmanlık"], ["cope with", "başa çıkmak"]],
          tip: "stress, pressure, difficulty, demand → cope with / deal with / handle."
        },
        {
          id: "vc-phrasal-06", type: "vocab_q", topic: "phrasal", level: 3,
          stem: "Many researchers believe that the drop in bee populations ---- the widespread use of certain pesticides rather than climate change alone.",
          options: ["lays off", "plays down", "turns down", "backs up", "stems from"],
          answer: 4,
          why: "stem from (… den kaynaklanmak): arı nüfusundaki düşüş belirli tarım ilaçlarının yaygın kullanımından kaynaklanıyor. 'rather than climate change' de bir nedeni karşılaştırdığını gösterir.",
          wrong: ["lays off (işten çıkarmak): işçiler için kullanılır.", "plays down (önemsiz göstermek): bir düşüşün ilacı önemsiz göstermesi anlamsız; insan öznesi ister.", "turns down (reddetmek): düşüş bir şeyi reddedemez.", "backs up (desteklemek, yedeklemek): düşüşün ilaç kullanımını 'desteklemesi' neden–sonuç ilişkisini kurmaz.", ""],
          tr: "Pek çok araştırmacı, arı nüfusundaki düşüşün yalnızca iklim değişikliğinden değil, belirli tarım ilaçlarının yaygın kullanımından kaynaklandığına inanıyor.",
          keywords: [["bee population", "arı nüfusu"], ["pesticide", "tarım ilacı"], ["widespread", "yaygın"], ["stem from", "kaynaklanmak"]],
          tip: "Sonuç önde, neden arkadaysa: stem from / result from / arise from / be attributed to."
        },
        {
          id: "vc-phrasal-07", type: "vocab_q", topic: "phrasal", level: 2,
          stem: "The government decided to ---- the old regulations and replace them with a simpler system that small businesses could easily follow.",
          options: ["live up to", "fall behind", "do away with", "catch up with", "look after"],
          answer: 2,
          why: "do away with (kaldırmak, son vermek): eski düzenlemeleri kaldırıp yerine daha basit bir sistem getirmek. 'replace them' ifadesi kaldırma anlamını doğrular.",
          wrong: ["live up to (beklentiyi karşılamak): düzenlemelerin beklentisini karşılamak 'replace' ile çelişir.", "fall behind (geride kalmak): nesne almaz; düzenlemelerin gerisinde kalmak anlamsız.", "", "catch up with (yetişmek, arayı kapatmak): eski düzenlemelere yetişip sonra onları değiştirmek anlamsızdır; kaldırma anlamı taşımaz.", "look after (bakmak, ilgilenmek): düzenlemelere 'bakmak' ve sonra değiştirmek anlamsız."],
          tr: "Hükümet eski düzenlemeleri kaldırıp yerine küçük işletmelerin kolayca uygulayabileceği daha basit bir sistem getirmeye karar verdi.",
          keywords: [["regulation", "düzenleme, yönetmelik"], ["replace", "yerine koymak"], ["do away with", "kaldırmak"]],
          tip: "do away with = abolish; get rid of = eliminate. Yasalar, gelenekler, kurallar 'do away with' edilir."
        },
        {
          id: "vc-phrasal-08", type: "vocab_q", topic: "phrasal", level: 3,
          stem: "Further research is needed to ---- the mechanisms by which sleep strengthens long-term memory.",
          options: ["shed light on", "wipe out", "step down", "opt for", "run into"],
          answer: 0,
          why: "shed light on (aydınlatmak, açıklığa kavuşturmak): uykunun uzun süreli belleği nasıl güçlendirdiğine dair mekanizmaları aydınlatmak için daha fazla araştırma gerekir.",
          wrong: ["", "wipe out (yok etmek): araştırmanın mekanizmaları yok etmesi anlamsız.", "step down (görevden çekilmek): nesne almaz; yöneticiler için kullanılır.", "opt for (tercih etmek): mekanizmaları tercih etmek anlamsız.", "run into (rastlamak; sorunla karşılaşmak): araştırmanın amacı mekanizmalara 'rastlamak' değildir; 'is needed to' amaç bildirir."],
          tr: "Uykunun uzun süreli belleği hangi mekanizmalarla güçlendirdiğine ışık tutmak için daha fazla araştırmaya ihtiyaç var.",
          keywords: [["mechanism", "mekanizma"], ["long-term memory", "uzun süreli bellek"], ["shed light on", "ışık tutmak"]],
          tip: "Further research is needed to … kalıbından sonra çoğunlukla 'açıklamak/anlamak' fiili gelir: shed light on, clarify, explore, determine."
        }
      ]
    },

    // ───────────────────────── 3. COLLOCATIONS ─────────────────────────
    {
      id: "collocations",
      group: "vocab",
      title: "Collocations (Eşdizimler)",
      summary: "Akademik İngilizcede birlikte kullanılan kalıplaşmış kelime öbeklerini (conduct research, pose a threat) ve Türkçeden çeviri tuzaklarını öğrenirsin.",
      sections: [
        {
          h: "Eşdizim nedir, neden önemli?",
          body: "Collocation, anadili İngilizce olanların **doğal olarak birlikte kullandığı** kelime çiftleridir. Dil bilgisi açısından başka bir kelime de olabilir ama kulağa yanlış gelir.\n• Türkçe 'araştırma yapmak' → **conduct/carry out/do research** (✗ make research)\n• 'karar vermek' → **make a decision** (✗ do/give a decision)\n• 'şiddetli yağmur' → **heavy rain** (✗ strong rain)\nYDS'de seçeneklerin hepsi doğru türde olur; doğruyu ancak eşdizim bilgisi seçtirir.",
          examples: [
            ["The committee will make a decision by the end of the month.", "Komite ay sonuna kadar bir karar verecek."],
            ["Heavy rain caused flooding in several villages.", "Şiddetli yağmur birkaç köyde sele yol açtı."],
            ["The institute conducts research on renewable energy.", "Enstitü yenilenebilir enerji üzerine araştırma yürütüyor."]
          ]
        },
        {
          h: "Fiil + isim eşdizimleri",
          body: "• **pose** a threat / a risk / a problem / a question (oluşturmak)\n• **draw** a conclusion / a distinction / attention to (çıkarmak, dikkat çekmek)\n• **raise** awareness / a question / concerns / funds (artırmak, gündeme getirmek)\n• **meet** a demand / a need / the requirements / a deadline (karşılamak, yetiştirmek)\n• **play** a role / a part (rol oynamak)\n• **take** into account / measures / steps / place\n• **reach** an agreement / a conclusion / a consensus\n• **conduct** research / a survey / an experiment",
          examples: [
            ["Plastic waste poses a serious threat to marine life.", "Plastik atıklar deniz yaşamı için ciddi bir tehdit oluşturuyor."],
            ["It is too early to draw any conclusions from these data.", "Bu verilerden herhangi bir sonuç çıkarmak için henüz çok erken."],
            ["The factory had to hire more workers to meet the demand.", "Fabrika talebi karşılamak için daha fazla işçi almak zorunda kaldı."]
          ]
        },
        {
          h: "Sıfat + isim ve zarf + sıfat",
          body: "• heavy rain / traffic / smoker · strong wind / coffee / evidence\n• high temperature / price / risk · deep concern · wide range\n• **bitterly** cold / disappointed · **highly** likely / effective / controversial\n• **deeply** concerned · **widely** used / accepted · **closely** related\n• **sharp** rise/decline · **steady** growth · **significant** increase",
          examples: [
            ["The new antibiotic proved highly effective against resistant bacteria.", "Yeni antibiyotik dirençli bakterilere karşı son derece etkili oldu."],
            ["These two species are closely related.", "Bu iki tür birbiriyle yakından akrabadır."],
            ["There has been a sharp rise in energy prices this winter.", "Bu kış enerji fiyatlarında keskin bir artış yaşandı."]
          ]
        },
        {
          h: "İsim + edat ve kalıp ifadeler",
          body: "• take sth **into account** / into consideration (hesaba katmak)\n• **in** response **to** · **on** the basis **of** · **in** terms **of**\n• the impact/effect **on** · demand **for** · access **to** · solution **to**\n• **at** risk **of** · **under** pressure · **in** charge **of**",
          examples: [
            ["Economic growth must take environmental costs into account.", "Ekonomik büyüme çevresel maliyetleri hesaba katmalıdır."],
            ["There is a growing demand for electric cars.", "Elektrikli otomobillere yönelik artan bir talep var."],
            ["Millions of people still lack access to clean water.", "Milyonlarca insan hâlâ temiz suya erişimden yoksun."]
          ]
        }
      ],
      tips: [
        "Türkçeden kelime kelime çevirme: 'yapmak' bazen make, bazen do, bazen conduct, bazen take olur.",
        "Eşdizimleri öbek olarak yaz ve sesli tekrarla: 'pose a threat', 'meet a demand', 'draw a conclusion'.",
        "Seçenekler make/do/take/give/have gibi genel fiillerse cevap genellikle isme bağlı kalıptadır; ismi gör ve kalıbı hatırla.",
        "Okuduğun her paragraftan 2 eşdizim çıkar ve kelime listene ekle.",
        "rise (nesnesiz: yükselmek) ile raise (nesneli: yükseltmek) farkı: raise awareness ✓, rise awareness ✗."
      ],
      questions: [
        {
          id: "vc-collocations-01", type: "vocab_q", topic: "collocations", level: 1,
          stem: "Before drawing any firm conclusions, the team decided to ---- further research on a larger sample.",
          options: ["make", "conduct", "raise", "take", "pose"],
          answer: 1,
          why: "conduct research (araştırma yürütmek) standart akademik eşdizimdir.",
          wrong: ["make (yapmak, üretmek): 'make research' yaygın bir hatadır; research make ile kullanılmaz.", "", "raise (yükseltmek, gündeme getirmek): raise a question/awareness olur; araştırma 'raise' edilmez.", "take (almak): 'take research' doğal bir eşdizim değildir.", "pose (oluşturmak): pose a threat/question olur; araştırma ile kullanılmaz."],
          tr: "Kesin sonuçlar çıkarmadan önce ekip, daha büyük bir örneklem üzerinde ek araştırma yürütmeye karar verdi.",
          keywords: [["firm conclusion", "kesin sonuç"], ["sample", "örneklem"], ["conduct research", "araştırma yürütmek"]],
          tip: "research / a survey / an experiment / a study → conduct, carry out, do (✗ make)."
        },
        {
          id: "vc-collocations-02", type: "vocab_q", topic: "collocations", level: 2,
          stem: "Invasive species ---- a serious threat to native wildlife, as they compete with local animals for the same food sources.",
          options: ["make", "do", "take", "pose", "draw"],
          answer: 3,
          why: "pose a threat to (… için tehdit oluşturmak) kalıbı cansız ya da insan dışı bir kaynaktan gelen tehlike için kullanılır.",
          wrong: ["make (yapmak): 'make threats' birinin sözlü olarak tehdit etmesidir; istilacı türler için 'make a threat to wildlife' kullanılmaz.", "do (yapmak): 'do a threat' diye bir eşdizim yok.", "take (almak): 'take a threat' anlamsız (take a threat seriously başka bir kalıptır).", "", "draw (çekmek, çıkarmak): draw a conclusion/attention olur; threat ile kullanılmaz."],
          tr: "İstilacı türler, aynı besin kaynakları için yerel hayvanlarla rekabet ettiklerinden yerli yaban hayatı için ciddi bir tehdit oluşturur.",
          keywords: [["invasive species", "istilacı tür"], ["native wildlife", "yerli yaban hayatı"], ["compete", "rekabet etmek"], ["pose a threat", "tehdit oluşturmak"]],
          tip: "pose + a threat / a risk / a danger / a challenge / a problem."
        },
        {
          id: "vc-collocations-03", type: "vocab_q", topic: "collocations", level: 2,
          stem: "The campaign aims to ---- awareness of the link between air pollution and childhood asthma.",
          options: ["rise", "arise", "lift", "make", "raise"],
          answer: 4,
          why: "raise awareness (farkındalık yaratmak/artırmak) kalıplaşmış bir eşdizimdir; raise nesne alan bir fiildir.",
          wrong: ["rise (yükselmek): nesnesiz fiildir; 'rise awareness' yanlış.", "arise (ortaya çıkmak): nesnesizdir; farkındalık 'arise' edilemez.", "lift (kaldırmak): fiziksel kaldırma ya da yasak kaldırma (lift a ban) için kullanılır.", "make (yapmak): 'make awareness' doğal bir eşdizim değildir.", ""],
          tr: "Kampanya, hava kirliliği ile çocukluk çağı astımı arasındaki bağlantıya dair farkındalık yaratmayı amaçlıyor.",
          keywords: [["campaign", "kampanya"], ["raise awareness", "farkındalık yaratmak"], ["air pollution", "hava kirliliği"], ["asthma", "astım"]],
          tip: "raise (nesneli) – rise (nesnesiz) – arise (nesnesiz, ortaya çıkmak). raise awareness / funds / concerns."
        },
        {
          id: "vc-collocations-04", type: "vocab_q", topic: "collocations", level: 2,
          stem: "Social media now plays a key ---- in how young people form their political opinions.",
          options: ["role", "function", "task", "duty", "place"],
          answer: 0,
          why: "play a (key) role in (… de önemli rol oynamak) sabit bir eşdizimdir.",
          wrong: ["", "function (işlev): 'have a function' olur; 'play a function' doğal değildir.", "task (görev): 'play a task' diye bir eşdizim yok; görev 'perform' edilir.", "duty (görev, yükümlülük): 'play a duty' yanlış; 'carry out a duty' olur.", "place (yer): 'play a place' anlamsız; 'take place' (gerçekleşmek) ya da 'have a place' olur."],
          tr: "Sosyal medya artık gençlerin siyasi görüşlerini nasıl oluşturduğunda kilit bir rol oynuyor.",
          keywords: [["play a key role", "kilit rol oynamak"], ["form an opinion", "görüş oluşturmak"], ["political", "siyasi"]],
          tip: "play a role/part in + isim/V-ing. Sıfatla güçlendirilir: key, crucial, vital, significant role."
        },
        {
          id: "vc-collocations-05", type: "vocab_q", topic: "collocations", level: 2,
          stem: "When planning the new hospital, the engineers had to take into ---- the possibility of a major earthquake.",
          options: ["notice", "regard", "account", "view", "attention"],
          answer: 2,
          why: "take into account (hesaba katmak) kalıbıdır; nesne burada uzun olduğu için sona alınmıştır (take into account the possibility…).",
          wrong: ["notice (dikkat, fark etme): 'take notice of' olur; 'take into notice' yanlış.", "regard (saygı, ilgi): 'with regard to' olur; 'take into regard' yanlış.", "", "view (görüş): 'in view of' olur; 'take into view' kalıp değildir.", "attention (dikkat): 'pay attention to' olur; 'take into attention' yanlış."],
          tr: "Mühendisler yeni hastaneyi planlarken büyük bir deprem olasılığını hesaba katmak zorundaydı.",
          keywords: [["take into account", "hesaba katmak"], ["possibility", "olasılık"], ["earthquake", "deprem"]],
          tip: "take sth into account = take sth into consideration = allow for sth. Uzun nesne sona kayabilir."
        },
        {
          id: "vc-collocations-06", type: "vocab_q", topic: "collocations", level: 3,
          stem: "Farmers are struggling to ---- the growing demand for organic produce, as converting land to organic farming takes several years.",
          options: ["reach", "meet", "suit", "gain", "win"],
          answer: 1,
          why: "meet the demand (talebi karşılamak) eşdizimidir; arazi dönüşümü yıllar sürdüğü için çiftçiler artan talebi karşılamakta zorlanıyor.",
          wrong: ["reach (ulaşmak): reach an agreement/a conclusion olur; 'reach the demand' doğal değildir.", "", "suit (uymak, yakışmak): suit sb's needs olur; talebi 'suit' etmek eşdizim değildir.", "gain (kazanmak): gain experience/popularity olur; talep kazanılmaz.", "win (kazanmak): win a prize/support olur; talebi kazanmak anlamsız."],
          tr: "Araziyi organik tarıma dönüştürmek birkaç yıl sürdüğü için çiftçiler organik ürünlere yönelik artan talebi karşılamakta zorlanıyor.",
          keywords: [["meet the demand", "talebi karşılamak"], ["organic produce", "organik ürün"], ["convert", "dönüştürmek"]],
          tip: "meet + demand / need / requirements / deadline / expectations / criteria."
        },
        {
          id: "vc-collocations-07", type: "vocab_q", topic: "collocations", level: 3,
          stem: "After analysing data from over 2,000 patients, the researchers ---- the conclusion that the drug had no significant side effects.",
          options: ["held", "did", "took", "set", "drew"],
          answer: 4,
          why: "draw a conclusion (sonuç çıkarmak) temel akademik eşdizimdir; veriyi analiz ettikten sonra sonuç çıkarılır.",
          wrong: ["held (tuttu; düzenledi): hold a view/an opinion olur; 'hold the conclusion' eşdizim değildir.", "did (yaptı): 'do a conclusion' yanlış.", "took (aldı): 'take a conclusion' Türkçe 'sonuç almak'tan çeviri hatasıdır.", "set (kurdu, belirledi): set a goal/limit olur; sonuç 'set' edilmez.", ""],
          tr: "Araştırmacılar 2.000'den fazla hastanın verilerini analiz ettikten sonra ilacın önemli bir yan etkisi olmadığı sonucuna vardı.",
          keywords: [["analyse", "analiz etmek"], ["draw a conclusion", "sonuç çıkarmak"], ["side effect", "yan etki"]],
          tip: "conclusion ile: draw / reach / come to / arrive at a conclusion."
        },
        {
          id: "vc-collocations-08", type: "vocab_q", topic: "collocations", level: 2,
          stem: "Due to ---- rain over the weekend, several roads in the region were closed because of flooding.",
          options: ["strong", "big", "thick", "heavy", "high"],
          answer: 3,
          why: "heavy rain (şiddetli yağmur) doğru eşdizimdir; yağış miktarı için heavy kullanılır (heavy snow, heavy rainfall).",
          wrong: ["strong (güçlü): rüzgâr için kullanılır (strong wind); 'strong rain' klasik bir çeviri hatasıdır.", "big (büyük): yağmurla kullanılmaz.", "thick (kalın, yoğun): sis için kullanılır (thick fog), yağmur için değil.", "", "high (yüksek): sıcaklık, fiyat, risk için kullanılır (high temperature); yağmur için değil."],
          tr: "Hafta sonu yağan şiddetli yağmur nedeniyle bölgedeki birkaç yol sel yüzünden kapatıldı.",
          keywords: [["heavy rain", "şiddetli yağmur"], ["flooding", "sel"], ["region", "bölge"]],
          tip: "heavy rain/snow/traffic · strong wind · thick fog · high temperature."
        }
      ]
    },

    // ───────────────────────── 4. EŞ VE ZIT ANLAMLILAR ─────────────────────────
    {
      id: "syn_ant",
      group: "vocab",
      title: "Eş ve Zıt Anlamlılar (Synonyms & Antonyms)",
      summary: "YDS'de sık sorulan eş ve zıt anlamlı kelime çiftlerini, aralarındaki ince anlam farklarını ve bağlamdaki zıtlık ipuçlarını öğrenirsin.",
      sections: [
        {
          h: "Neden eş/zıt anlam bilgisi?",
          body: "YDS kelime sorularında çeldiricilerin çoğu doğru cevabın **zıt anlamlısı** ya da **aynı anlam alanından** kelimelerdir. Ayrıca 'anlamca en yakın cümle' ve çeviri sorularında metindeki kelime seçeneklerde **eş anlamlısıyla** karşına çıkar.\nCümledeki ipuçları:\n• Zıtlık: whereas, while, unlike, although, but, far from, contrary to\n• Benzerlik/açıklama: that is, in other words, namely, or (= yani), likewise",
          examples: [
            ["Unlike gold, which is scarce, iron is abundant in the Earth's crust.", "Kıt olan altının aksine demir yer kabuğunda boldur."],
            ["The effects were negligible; in other words, they were too small to matter.", "Etkiler önemsizdi; başka bir deyişle önemsenmeyecek kadar küçüktü."],
            ["Far from declining, the population has continued to grow.", "Nüfus azalmak bir yana, büyümeye devam etti."]
          ]
        },
        {
          h: "Sık çıkan eş anlamlılar",
          body: "• mitigate = alleviate = ease = lessen (hafifletmek)\n• hinder = impede = hamper (engellemek)\n• enhance = improve = boost (geliştirmek, artırmak)\n• crucial = vital = essential = indispensable (hayati)\n• obvious = evident = apparent (açık, belli)\n• abundant = plentiful = ample (bol)\n• ultimately = eventually = in the end (sonunda)\n• thrive = flourish = prosper (gelişmek, serpilmek)",
          examples: [
            ["Trees can mitigate the effects of urban heat.", "Ağaçlar kentsel ısının etkilerini hafifletebilir."],
            ["Bad weather hampered the rescue operation.", "Kötü hava kurtarma operasyonunu engelledi."],
            ["Small businesses thrive when taxes are low.", "Küçük işletmeler vergiler düşük olduğunda gelişir."]
          ]
        },
        {
          h: "Sık çıkan zıt anlamlılar",
          body: "• scarce ↔ abundant · temporary/transient ↔ permanent\n• vague/ambiguous ↔ explicit/precise · reluctant ↔ eager/willing\n• hesitant ↔ decisive · deliberately ↔ inadvertently\n• exacerbate ↔ alleviate · reject/discard ↔ accept/endorse\n• negligible ↔ substantial/considerable · rigid ↔ flexible\n• compatible ↔ contradictory · decline ↔ surge",
          examples: [
            ["Some side effects are temporary, while others may be permanent.", "Bazı yan etkiler geçicidir, bazıları ise kalıcı olabilir."],
            ["The instructions should be explicit rather than vague.", "Talimatlar belirsiz değil, açık olmalıdır."],
            ["Investors were reluctant to fund the project at first.", "Yatırımcılar başlangıçta projeyi finanse etmeye isteksizdi."]
          ]
        },
        {
          h: "İnce anlam farkları (nüans)",
          body: "Eş anlamlılar her bağlamda birbirinin yerine geçmez:\n• **affect** (fiil: etkilemek) – **effect** (isim: etki; fiil olarak 'gerçekleştirmek')\n• **economic** (ekonomiyle ilgili) – **economical** (tutumlu, ucuz)\n• **historic** (tarihi önemi olan) – **historical** (tarihle ilgili)\n• **deteriorate** nesne almaz (koşullar kötüleşir); **worsen** her ikisi; **exacerbate** nesne alır\n• **prone to** genellikle olumsuz şeylere yatkınlık; **inclined to** eğilim/isteklilik",
          examples: [
            ["The new boiler is far more economical than the old one.", "Yeni kazan eskisinden çok daha tasarrufludur."],
            ["The signing of the treaty was a historic moment.", "Antlaşmanın imzalanması tarihi bir andı."],
            ["The patient's condition deteriorated overnight.", "Hastanın durumu gece boyunca kötüleşti."]
          ]
        }
      ],
      tips: [
        "Kelime öğrenirken en az bir eş ve bir zıt anlamlısıyla birlikte not al (scarce = rare ↔ abundant).",
        "Dört seçenek birbirinin eş anlamlısıysa, genellikle cevap 'farklı olan' beşinci kelimedir.",
        "whereas / unlike / far from gördüğünde, boşluğa cümlenin diğer yarısındaki kelimenin zıttını ara.",
        "in other words / that is gördüğünde, boşluğa açıklamadaki ifadenin eş anlamlısını ara.",
        "Nüans farklarına dikkat: economic/economical, historic/historical, affect/effect."
      ],
      questions: [
        {
          id: "vc-syn_ant-01", type: "vocab_q", topic: "syn_ant", level: 2,
          stem: "Whereas fresh water is abundant in the northern provinces, it is extremely ---- in the arid south, where droughts are common.",
          options: ["plentiful", "ample", "adequate", "sufficient", "scarce"],
          answer: 4,
          why: "Whereas zıtlık kurar: kuzeyde bol (abundant) ↔ güneyde kıt (scarce). 'arid' (kurak) ve 'droughts' (kuraklıklar) de kıtlığı destekler.",
          wrong: ["plentiful (bol): abundant'ın eş anlamlısıdır; whereas'ın kurduğu zıtlığı bozar.", "ample (bol, yeterinden fazla): yine abundant'a yakın anlamda; kurak güneyle çelişir.", "adequate (yeterli): kuraklıkların yaygın olduğu bölgeyle ve zıtlık ilişkisiyle uyuşmaz.", "sufficient (yeterli): 'extremely sufficient' doğal değildir ve kuraklık bağlamıyla çelişir.", ""],
          tr: "Kuzey illerinde tatlı su bolken, kuraklıkların sık görüldüğü kurak güneyde son derece kıttır.",
          keywords: [["abundant", "bol"], ["scarce", "kıt"], ["arid", "kurak"], ["drought", "kuraklık"]],
          tip: "Dört seçenek 'bol/yeterli' alanındaysa ve cümlede zıtlık varsa cevap farklı olan kelimedir."
        },
        {
          id: "vc-syn_ant-02", type: "vocab_q", topic: "syn_ant", level: 2,
          stem: "Planting trees in city centres can help ---- the effects of extreme heat; in other words, it makes heatwaves less harmful for residents.",
          options: ["mitigate", "intensify", "overlook", "provoke", "sustain"],
          answer: 0,
          why: "mitigate (hafifletmek): 'in other words' sonrası açıklama (sıcak hava dalgalarını daha az zararlı kılmak) mitigate'in tanımıdır. Eş anlamlıları: alleviate, ease, lessen.",
          wrong: ["", "intensify (yoğunlaştırmak, şiddetlendirmek): 'less harmful' açıklamasının tam zıttıdır.", "overlook (göz ardı etmek): ağaçlar etkileri göz ardı etmez; açıklamayla uyuşmaz.", "provoke (kışkırtmak, tetiklemek): etkileri tetiklemek 'daha az zararlı' ile çelişir.", "sustain (sürdürmek): etkileri sürdürmek açıklamadaki azalma anlamına ters."],
          tr: "Şehir merkezlerine ağaç dikmek aşırı sıcağın etkilerini hafifletmeye yardımcı olabilir; başka bir deyişle sıcak hava dalgalarını sakinler için daha az zararlı hale getirir.",
          keywords: [["mitigate", "hafifletmek"], ["extreme heat", "aşırı sıcak"], ["heatwave", "sıcak hava dalgası"], ["resident", "sakin"]],
          tip: "in other words / that is → boşluk, arkasından gelen açıklamanın eş anlamlısıdır."
        },
        {
          id: "vc-syn_ant-03", type: "vocab_q", topic: "syn_ant", level: 3,
          stem: "Far from being a passing trend, the shift towards remote work now appears to be ----, with most firms planning to keep it indefinitely.",
          options: ["transient", "fleeting", "permanent", "ephemeral", "momentary"],
          answer: 2,
          why: "Far from (… olmak bir yana) 'passing trend' (geçici moda) ile zıtlık kurar; 'keep it indefinitely' (süresiz sürdürmek) de kalıcılığı (permanent) gösterir.",
          wrong: ["transient (geçici): 'passing' ile aynı anlamdadır; far from'un kurduğu zıtlığı bozar.", "fleeting (kısa süren, gelip geçici): yine geçicilik bildirir; 'indefinitely' ile çelişir.", "", "ephemeral (kısa ömürlü): geçici anlamındadır; zıtlık yapısına ters.", "momentary (anlık): bir anlık süren; süresiz devam etme planıyla çelişir."],
          tr: "Uzaktan çalışmaya geçiş, gelip geçici bir moda olmak bir yana, artık kalıcı görünüyor; çoğu şirket bunu süresiz sürdürmeyi planlıyor.",
          keywords: [["far from", "… bir yana, hiç de değil"], ["passing trend", "geçici moda"], ["remote work", "uzaktan çalışma"], ["indefinitely", "süresiz olarak"]],
          tip: "temporary = transient = fleeting = ephemeral = momentary ↔ permanent / lasting / enduring."
        },
        {
          id: "vc-syn_ant-04", type: "vocab_q", topic: "syn_ant", level: 2,
          stem: "The minister's statement was so ---- that journalists could not tell whether she supported the reform or opposed it.",
          options: ["explicit", "vague", "precise", "candid", "straightforward"],
          answer: 1,
          why: "vague (belirsiz, muğlak): so … that sonuç yapısı; gazeteciler bakanın desteklediğini mi karşı çıktığını mı anlayamadı → açıklama belirsizdi.",
          wrong: ["explicit (açık, net): net bir açıklama gazetecilerin anlamamasına yol açmaz; zıt anlam.", "", "precise (kesin, tam): kesin bir ifade tutumu belli eder; sonuçla çelişir.", "candid (açık sözlü, samimi): açık sözlü bir açıklama tutumu gizlemez.", "straightforward (dolambaçsız, açık): sonuçla çelişir."],
          tr: "Bakanın açıklaması o kadar belirsizdi ki gazeteciler onun reformu destekleyip desteklemediğini ya da karşı çıkıp çıkmadığını anlayamadı.",
          keywords: [["statement", "açıklama"], ["vague", "belirsiz"], ["reform", "reform"], ["oppose", "karşı çıkmak"]],
          tip: "so + sıfat + that + sonuç: sonucu oku, sıfatı ondan çıkar. 'Anlaşılamadı' → vague / ambiguous / obscure."
        },
        {
          id: "vc-syn_ant-05", type: "vocab_q", topic: "syn_ant", level: 3,
          stem: "Although the two theories appear at first to be ----, closer examination shows that they actually complement each other.",
          options: ["compatible", "consistent", "harmonious", "contradictory", "complementary"],
          answer: 3,
          why: "Although zıtlık kurar: ilk bakışta çelişkili (contradictory) görünüyorlar AMA aslında birbirlerini tamamlıyorlar.",
          wrong: ["compatible (uyumlu): ilk izlenim 'uyumlu', gerçek 'tamamlayıcı' olunca although'nun gerektirdiği zıtlık oluşmaz.", "consistent (tutarlı): tamamlayıcılıkla aynı yönde; zıtlık kurmaz.", "harmonious (uyumlu, ahenkli): yine 'complement' ile aynı yönde; although ile çelişir.", "", "complementary (tamamlayıcı): cümlenin ikinci yarısının tekrarı olur; although zıtlığını bozar."],
          tr: "İki kuram ilk bakışta çelişkili görünse de daha yakından incelendiğinde aslında birbirini tamamladığı görülür.",
          keywords: [["theory", "kuram"], ["contradictory", "çelişkili"], ["closer examination", "daha yakından inceleme"], ["complement", "tamamlamak"]],
          tip: "Although/even though/while ile kurulan cümlede iki yarı zıt yönlü olmalıdır; ikinci yarıyla aynı yöndeki seçenekleri ele."
        },
        {
          id: "vc-syn_ant-06", type: "vocab_q", topic: "syn_ant", level: 2,
          stem: "Unlike her predecessor, who made decisions quickly, the new director is rather ---- and often takes weeks to reach a decision.",
          options: ["hesitant", "decisive", "impulsive", "prompt", "hasty"],
          answer: 0,
          why: "Unlike zıtlık kurar: önceki yönetici hızlı karar veriyordu ↔ yeni yönetici kararsız (hesitant) ve haftalarca düşünüyor.",
          wrong: ["", "decisive (kararlı, hızlı karar veren): öncekiyle aynı özellik olur; unlike ve 'takes weeks' ile çelişir.", "impulsive (düşüncesizce hareket eden): hızlı ve plansız davranmayı anlatır; haftalarca beklemekle çelişir.", "prompt (çabuk, hemen): 'takes weeks' ile çelişir.", "hasty (aceleci): yine hızı anlatır; zıtlık bozulur."],
          tr: "Hızlı karar veren selefinin aksine yeni müdür oldukça tereddütlüdür ve bir karara varması çoğu zaman haftalar sürer.",
          keywords: [["predecessor", "selef, öncel"], ["hesitant", "tereddütlü"], ["reach a decision", "karara varmak"]],
          tip: "Unlike X (özellik A), Y ---- → boşluğa A'nın zıttı gelir."
        },
        {
          id: "vc-syn_ant-07", type: "vocab_q", topic: "syn_ant", level: 2,
          stem: "The researchers had to ---- their original hypothesis, as the new data clearly contradicted it.",
          options: ["confirm", "endorse", "discard", "verify", "reinforce"],
          answer: 2,
          why: "discard (bir kenara atmak, terk etmek): veriler hipotezle açıkça çeliştiği için araştırmacılar onu terk etmek zorunda kaldı.",
          wrong: ["confirm (doğrulamak): çelişen veriyle hipotez doğrulanmaz; zıt anlam.", "endorse (onaylamak, desteklemek): çelişki bağlamıyla ters.", "", "verify (doğrulamak, teyit etmek): confirm ile eş anlamlı; çelişen veriye ters düşer.", "reinforce (güçlendirmek): çelişen veri hipotezi güçlendirmez."],
          tr: "Yeni veriler orijinal hipotezleriyle açıkça çeliştiği için araştırmacılar onu bir kenara bırakmak zorunda kaldı.",
          keywords: [["hypothesis", "hipotez"], ["discard", "bir kenara atmak"], ["contradict", "çelişmek"]],
          tip: "confirm = verify = endorse = reinforce (destekleme ailesi) ↔ discard = reject = abandon (reddetme ailesi)."
        },
        {
          id: "vc-syn_ant-08", type: "vocab_q", topic: "syn_ant", level: 3,
          stem: "At first the side effects of the drug seemed ----, but later studies revealed that they could cause lasting liver damage.",
          options: ["severe", "profound", "detrimental", "harmful", "negligible"],
          answer: 4,
          why: "negligible (önemsiz, göz ardı edilebilir): 'At first … but later' zıtlığı; başta önemsiz görünen etkilerin sonradan kalıcı karaciğer hasarına yol açabildiği ortaya çıktı.",
          wrong: ["severe (şiddetli): başta şiddetli, sonra da zararlı → 'but' ile kurulan zıtlık oluşmaz.", "profound (derin, büyük): yine ciddiyet bildirir; zıtlığı bozar.", "detrimental (zararlı): ikinci yarıyla aynı yönde; but ile çelişir.", "harmful (zararlı): detrimental ile eş anlamlı; zıtlık yok.", ""],
          tr: "İlacın yan etkileri ilk başta önemsiz görünüyordu, ancak sonraki çalışmalar bunların kalıcı karaciğer hasarına yol açabileceğini ortaya koydu.",
          keywords: [["side effect", "yan etki"], ["negligible", "önemsiz, ihmal edilebilir"], ["lasting", "kalıcı"], ["liver damage", "karaciğer hasarı"]],
          tip: "at first / initially … but later → iki dönem zıt olmalı. negligible ↔ substantial / severe."
        }
      ]
    },

    // ───────────────────────── 5. KELİME TÜRETME ─────────────────────────
    {
      id: "word_formation",
      group: "vocab",
      title: "Kelime Türetme (Word Formation)",
      summary: "Ön ekler, son ekler ve Latince köklerle tanımadığın kelimelerin anlamını ve türünü tahmin etmeyi öğrenirsin.",
      sections: [
        {
          h: "Ön ekler (prefixes) – anlamı değiştirir",
          body: "• **un-, in-/im-/il-/ir-, dis-, non-** = olumsuzluk: unlikely, inadequate, impartial, illegal, irrelevant, disagree, non-profit\n• **mis-** = yanlış: misunderstand, misuse, misinterpret\n• **over-** = aşırı · **under-** = yetersiz: overestimate ↔ underestimate\n• **re-** = yeniden: reconsider, rebuild · **pre-** = önce: predict, prehistoric\n• **anti-** = karşı: antibiotic, antisocial · **inter-** = arası: international, interact\nBu ön ekler genellikle kelimenin **türünü değiştirmez**, sadece anlamını değiştirir. İstisna: **en-/em-** fiil yapar: able → enable, sure → ensure, courage → encourage.",
          examples: [
            ["Many people underestimate the amount of sugar in soft drinks.", "Pek çok kişi gazlı içeceklerdeki şeker miktarını olduğundan az tahmin eder."],
            ["The evidence was inadequate to support the claim.", "Kanıt iddiayı desteklemek için yetersizdi."],
            ["The misuse of antibiotics has led to resistant bacteria.", "Antibiyotiklerin yanlış kullanımı dirençli bakterilere yol açtı."]
          ]
        },
        {
          h: "Son ekler (suffixes) – türü belirler",
          body: "Son ek bir kelimenin **türünü** gösterir; boşluğun önüne/arkasına bakarak hangi türün gerektiğini bul.\n• İsim: -tion/-sion (solution), -ment (development), -ity (stability), -ness (awareness), -ance/-ence (reliance), -ism, -er/-or (kişi)\n• Fiil: -ize (minimize), -ify (clarify), -en (strengthen, widen), -ate (activate)\n• Sıfat: -able/-ible (reliable), -ive (effective), -ous (hazardous), -al (crucial), -ful/-less, -ic\n• Zarf: -ly (gradually)\nİpucu: the/a/an + ---- + of → isim · to + ---- → fiil · be/seem + ---- → sıfat · fiil + ---- → zarf",
          examples: [
            ["The stability of the bridge was tested under heavy loads.", "Köprünün dengesi ağır yükler altında test edildi."],
            ["New rules aim to simplify the application process.", "Yeni kurallar başvuru sürecini basitleştirmeyi amaçlıyor."],
            ["The chemicals stored in the warehouse are highly hazardous.", "Depoda saklanan kimyasallar son derece tehlikelidir."]
          ]
        },
        {
          h: "Latince kökler",
          body: "Kökü bilen, bilmediği kelimeyi tahmin eder:\n• **dict** (söylemek): predict, contradict, dictate\n• **spect** (bakmak): inspect, perspective, spectator\n• **port** (taşımak): transport, export, portable\n• **duct/duce** (götürmek): reduce, induce, conduct\n• **ject** (atmak): reject, inject, project\n• **scrib/script** (yazmak): describe, prescribe, manuscript\n• **vert** (çevirmek): convert, reverse, divert\n• **mit/miss** (göndermek): emit, transmit, emission\n• **cede/ceed** (gitmek): precede, exceed, proceed\n• **struct** (inşa etmek): construct, structure, infrastructure",
          examples: [
            ["Doctors usually prescribe rest and fluids for the flu.", "Doktorlar grip için genellikle dinlenme ve sıvı önerir."],
            ["Cars emit large amounts of carbon dioxide.", "Arabalar büyük miktarda karbondioksit salar."],
            ["The demand for electricity may soon exceed the supply.", "Elektrik talebi yakında arzı aşabilir."]
          ]
        },
        {
          h: "Kelime aileleri tablosu",
          body: "• conclude (v) – conclusion (n) – conclusive / inconclusive (adj) – conclusively (adv)\n• strong (adj) – strength (n) – strengthen (v) – strongly (adv)\n• arbitrate (v: hakemlik yapmak) – arbitrary (adj: keyfi) – arbitrarily (adv)\n• partial (adj: kısmi; taraflı) – partiality (n: taraflılık) – impartial (adj: tarafsız) – impartiality (n)\n• develop (v) – development (n) – developmental (adj)",
          examples: [
            ["The study found no conclusive evidence of a link.", "Çalışma bir bağlantıya dair kesin bir kanıt bulamadı."],
            ["Judges must remain impartial at all times.", "Hâkimler her zaman tarafsız kalmalıdır."],
            ["The exercise programme aims to strengthen the back muscles.", "Egzersiz programı sırt kaslarını güçlendirmeyi amaçlıyor."]
          ]
        }
      ],
      tips: [
        "Önce boşluğun hangi türü istediğini bul (isim/fiil/sıfat/zarf), sonra ön ekle anlamı seç.",
        "Ön ekler genellikle türü değiştirmez (istisna: en-/em- fiil yapar: enable, ensure); son ekler çoğunlukla değiştirir. -ly genelde zarf, -tion/-ment/-ity isim, -ize/-ify/-en fiildir.",
        "Olumsuz ön ekte cümlenin tonuna bak: 'so damaged that…' gibi olumsuz bir neden, olumsuz ön ekli kelimeyi (unreadable) gerektirir.",
        "Tanımadığın kelimeyi parçala: in-conclus-ive = 'sonuca götürmeyen'.",
        "Latince kökleri (dict, spect, port, ject, mit…) kartlarla çalış; yüzlerce kelimenin kapısını açar."
      ],
      questions: [
        {
          id: "vc-word_formation-01", type: "vocab_q", topic: "word_formation", level: 1,
          stem: "The ---- of renewable energy sources has become a top priority for many governments.",
          options: ["develop", "developed", "developmental", "development", "developmentally"],
          answer: 3,
          why: "the + ---- + of yapısı isim gerektirir. -ment eki fiilden isim yapar: development (geliştirme).",
          wrong: ["develop (geliştirmek): fiildir; 'the … of' arasında isim gerekir.", "developed (gelişmiş): sıfat/geçmiş zaman; özne konumunda isim olarak kullanılamaz.", "developmental (gelişimsel): sıfattır; ardından isim gelmeden özne olamaz.", "", "developmentally (gelişimsel olarak): zarftır; isim yerine kullanılamaz."],
          tr: "Yenilenebilir enerji kaynaklarının geliştirilmesi pek çok hükümet için en önemli öncelik haline geldi.",
          keywords: [["renewable energy", "yenilenebilir enerji"], ["priority", "öncelik"], ["development", "geliştirme, gelişme"]],
          tip: "the ---- of → isim (-ment, -tion, -ity, -ness, -ance)."
        },
        {
          id: "vc-word_formation-02", type: "vocab_q", topic: "word_formation", level: 2,
          stem: "Some of the ancient manuscripts are so badly damaged that they are almost ----, even with modern imaging technology.",
          options: ["readable", "unreadable", "misread", "reread", "readership"],
          answer: 1,
          why: "so … that sonuç yapısı: el yazmaları çok hasarlı → neredeyse okunamaz (unreadable). be + sıfat gerekir; un- ön eki olumsuzluk katar.",
          wrong: ["readable (okunabilir): ağır hasarın sonucu olarak 'neredeyse okunabilir' mantığa ters.", "", "misread (yanlış okumak/okunmuş): 'they are almost misread' anlamsız; yanlış okunmak hasarın doğal sonucu olarak sıfat yerine geçmez.", "reread (yeniden okumak/okunmuş): 'neredeyse yeniden okunmuş' anlamsız.", "readership (okuyucu kitlesi): isimdir; be + sıfat yapısına uymaz."],
          tr: "Eski el yazmalarından bazıları o kadar ağır hasar görmüş ki modern görüntüleme teknolojisiyle bile neredeyse okunamaz durumdalar.",
          keywords: [["manuscript", "el yazması"], ["damaged", "hasarlı"], ["imaging technology", "görüntüleme teknolojisi"]],
          tip: "un- / in- / dis- olumsuzluk; mis- yanlış; re- yeniden. Cümlenin tonu hangisini istiyor?"
        },
        {
          id: "vc-word_formation-03", type: "vocab_q", topic: "word_formation", level: 2,
          stem: "Because the test results were ----, the doctors had to repeat the analysis with new samples.",
          options: ["inconclusive", "conclusive", "conclusion", "conclude", "conclusively"],
          answer: 0,
          why: "were + sıfat gerekir. Analizin tekrarlanması sonucun kesin olmadığını gösterir → inconclusive (kesin sonuç vermeyen).",
          wrong: ["", "conclusive (kesin, kesin sonuç veren): kesin sonuç olsaydı analizi tekrarlamaya gerek olmazdı.", "conclusion (sonuç): isimdir; 'results were conclusion' yanlış.", "conclude (sonuçlandırmak): fiildir; were'den sonra yalın fiil gelmez.", "conclusively (kesin olarak): zarftır; be fiilinden sonra sıfat gerekir."],
          tr: "Test sonuçları kesin olmadığı için doktorlar analizi yeni örneklerle tekrarlamak zorunda kaldı.",
          keywords: [["inconclusive", "sonuçsuz, kesin olmayan"], ["analysis", "analiz"], ["sample", "örnek, numune"]],
          tip: "Hem tür (sıfat) hem anlam (olumlu/olumsuz) kontrol edilir: iki aşamalı eleme."
        },
        {
          id: "vc-word_formation-04", type: "vocab_q", topic: "word_formation", level: 2,
          stem: "Many adult learners ---- the time needed to master a new language; it usually takes much longer than they expect.",
          options: ["overestimate", "estimated", "estimation", "estimable", "underestimate"],
          answer: 4,
          why: "under- = olduğundan az. 'Beklediklerinden çok daha uzun sürüyor' → süreyi olduğundan az tahmin ediyorlar: underestimate. Özne çoğul ve geniş zaman olduğu için yalın fiil gerekir.",
          wrong: ["overestimate (olduğundan fazla tahmin etmek): o zaman süre beklenenden kısa olurdu; açıklamayla çelişir.", "estimated (tahmin etti): geçmiş zaman; cümlenin geri kalanı geniş zamandadır (takes) ve anlamı (az mı çok mu) belirtmez.", "estimation (tahmin): isimdir; özneden sonra fiil gerekir.", "estimable (saygıdeğer; tahmin edilebilir): sıfattır; yüklem konumunda kullanılamaz.", ""],
          tr: "Pek çok yetişkin öğrenci yeni bir dilde ustalaşmak için gereken süreyi olduğundan az tahmin eder; bu genellikle beklediklerinden çok daha uzun sürer.",
          keywords: [["master", "ustalaşmak"], ["underestimate", "küçümsemek, az tahmin etmek"], ["expect", "beklemek"]],
          tip: "over- (aşırı) ↔ under- (yetersiz): overestimate/underestimate, overpopulated/underpopulated."
        },
        {
          id: "vc-word_formation-05", type: "vocab_q", topic: "word_formation", level: 3,
          stem: "The committee's decision was considered entirely ---- because it had been made without any reference to the established criteria.",
          options: ["arbitrate", "arbitration", "arbitrary", "arbitrator", "arbitrarily"],
          answer: 2,
          why: "was considered + (zarf) + sıfat gerekir. arbitrary (keyfi, gelişigüzel): belirlenmiş ölçütlere bakılmadan verilen karar keyfidir.",
          wrong: ["arbitrate (hakemlik etmek): fiildir; sıfat gereken yere uymaz.", "arbitration (tahkim, hakem kararı): isimdir; 'entirely arbitration' yanlış.", "", "arbitrator (hakem): kişi bildiren isim; karar bir hakem olamaz.", "arbitrarily (keyfi olarak): zarftır; consider + nesne + sıfat yapısında sıfat gerekir."],
          tr: "Komitenin kararı, belirlenmiş ölçütlere hiç başvurulmadan alındığı için tamamen keyfi kabul edildi.",
          keywords: [["arbitrary", "keyfi"], ["criteria", "ölçütler"], ["established", "yerleşik, belirlenmiş"]],
          tip: "-ary/-ous/-ive/-able → sıfat; -tion → isim; -or/-er → kişi; -ly → zarf."
        },
        {
          id: "vc-word_formation-06", type: "vocab_q", topic: "word_formation", level: 2,
          stem: "After a series of serious accidents, new regulations aim to ---- safety standards in chemical factories.",
          options: ["strength", "strong", "strongly", "strengthen", "strongest"],
          answer: 3,
          why: "aim to + yalın fiil gerekir. -en eki sıfat/isimden fiil yapar: strengthen (güçlendirmek).",
          wrong: ["strength (güç): isimdir; to'dan sonra fiil gerekir.", "strong (güçlü): sıfattır; to + sıfat + nesne yapısı olmaz.", "strongly (güçlü bir şekilde): zarftır; fiil yerine geçemez.", "", "strongest (en güçlü): üstünlük sıfatıdır; fiil gereken yere uymaz."],
          tr: "Bir dizi ciddi kazanın ardından yeni düzenlemeler kimya fabrikalarındaki güvenlik standartlarını güçlendirmeyi amaçlıyor.",
          keywords: [["regulation", "düzenleme"], ["strengthen", "güçlendirmek"], ["safety standards", "güvenlik standartları"]],
          tip: "-en ile fiil: strengthen, widen, lengthen, broaden, deepen, weaken."
        },
        {
          id: "vc-word_formation-07", type: "vocab_q", topic: "word_formation", level: 3,
          stem: "The tribunal was strongly criticized for its ----, as two of the judges had financial ties to one of the companies involved.",
          options: ["impartial", "partiality", "impartiality", "partially", "impartially"],
          answer: 1,
          why: "its + isim gerekir. Hâkimlerin şirketle mali bağı olduğu için mahkeme taraflılığı (partiality) nedeniyle eleştirildi.",
          wrong: ["impartial (tarafsız): sıfattır; 'its'ten sonra isim gerekir.", "", "impartiality (tarafsızlık): isimdir ama mali bağ ve eleştiri bağlamıyla çelişir; tarafsızlık eleştirilmez.", "partially (kısmen): zarftır; its'ten sonra gelemez.", "impartially (tarafsızca): zarftır; hem tür hem anlam yanlış."],
          tr: "Hâkimlerden ikisinin ilgili şirketlerden biriyle mali bağları olduğu için mahkeme taraflılığı nedeniyle sert biçimde eleştirildi.",
          keywords: [["tribunal", "mahkeme, kurul"], ["partiality", "taraflılık"], ["financial ties", "mali bağlar"]],
          tip: "Hem tür hem anlam: im- olumsuzluk katar. impartiality olumlu bir nitelik → eleştiri nedeni olamaz."
        },
        {
          id: "vc-word_formation-08", type: "vocab_q", topic: "word_formation", level: 2,
          stem: "The committee decided to ---- the proposal because it lacked a clear budget and a realistic timetable.",
          options: ["reject", "inject", "project", "object", "subject"],
          answer: 0,
          why: "ject = atmak; re- (geri) + ject → geri atmak, reddetmek. Bütçe ve takvim eksik olduğu için öneri reddedildi.",
          wrong: ["", "inject (enjekte etmek, içine atmak): 'öneriyi enjekte etmek' anlamsız (inject money into olur).", "project (yansıtmak, tahmin etmek): öneriyi yansıtmak anlamsız; neden cümlesiyle uyuşmaz.", "object (itiraz etmek): 'object to the proposal' olması gerekir; edatsız nesne almaz.", "subject (maruz bırakmak): 'subject sth to sth' kalıbı gerekir; burada tamamlanmamış ve anlamsız."],
          tr: "Komite, açık bir bütçesi ve gerçekçi bir takvimi olmadığı için öneriyi reddetmeye karar verdi.",
          keywords: [["proposal", "öneri, teklif"], ["budget", "bütçe"], ["timetable", "takvim, zaman çizelgesi"], ["reject", "reddetmek"]],
          tip: "Kök + ön ek: re-ject (geri at), in-ject (içine at), pro-ject (öne at), ob-ject (karşı at → itiraz)."
        }
      ]
    },

    // ───────────────────────── 6. BAĞLAMDA ANLAM ─────────────────────────
    {
      id: "context_meaning",
      group: "vocab",
      title: "Bağlamda Anlam (Words in Context)",
      summary: "Birden fazla anlamı olan (çok anlamlı) kelimelerin bağlama göre değişen anlamlarını ve iki boşluklu soruları çözmeyi öğrenirsin.",
      sections: [
        {
          h: "Çok anlamlı kelimeler neden tuzak?",
          body: "YDS'deki pek çok kelimenin günlük ve akademik anlamı farklıdır. 'issue' sadece 'sorun' değil 'sayı (dergi)' ve 'çıkarmak/yayımlamak' da demektir. Okuma parçalarında ve iki boşluklu sorularda kelimenin **hangi anlamda** kullanıldığını bağlam belirler.\nBu dersteki iki boşluklu alıştırmalarda **aynı kelime iki farklı anlamda iki boşluğa da uymalı**; bu, çok anlamlılığı öğretmek için hazırlanmış özel bir biçimdir. Gerçek YDS'de iki boşluklu soruların seçenekleri genellikle 'X / Y' biçiminde çiftlerdir: ilki birinci, ikincisi ikinci boşluğa gelir.",
          examples: [
            ["The latest issue of the journal focuses on climate policy.", "Derginin son sayısı iklim politikasına odaklanıyor."],
            ["Data privacy is a major issue for technology companies.", "Veri gizliliği teknoloji şirketleri için önemli bir sorundur."],
            ["The government issued new guidelines for schools.", "Hükümet okullar için yeni yönergeler yayımladı."]
          ]
        },
        {
          h: "Sık çıkan çok anlamlılar (1)",
          body: "• **address**: adres · (v) hitap etmek (address the nation) · (v) ele almak (address a problem)\n• **figure**: rakam (official figures) · şahsiyet (a public figure) · şekil/grafik (Figure 2) · figure out = çözmek\n• **account**: hesap · açıklama/anlatım (an account of the war) · account for = açıklamak; oluşturmak\n• **measure**: (v) ölçmek · (n) önlem (take measures) · ölçü\n• **sound**: ses · (adj) sağlam, güvenilir (sound evidence) · (v) gibi görünmek",
          examples: [
            ["The report fails to address the root causes of poverty.", "Rapor yoksulluğun temel nedenlerini ele almıyor."],
            ["Nelson Mandela was a key figure in the struggle against apartheid.", "Nelson Mandela apartheid'e karşı mücadelede kilit bir şahsiyetti."],
            ["The plan is based on sound economic principles.", "Plan sağlam ekonomik ilkelere dayanıyor."]
          ]
        },
        {
          h: "Sık çıkan çok anlamlılar (2)",
          body: "• **yield**: (v) ürün/sonuç vermek (yield results, yield crops) · (v) boyun eğmek (yield to pressure) · (n) verim\n• **decline**: (v) azalmak (profits declined) · (v) kibarca reddetmek (decline an invitation) · (n) düşüş\n• **subject**: konu · ders · denek · (be subject to = tabi olmak) · (v) subject sb to sth = maruz bırakmak\n• **deliver**: teslim etmek (deliver goods) · konuşma yapmak (deliver a speech) · doğurtmak · (söz) yerine getirmek\n• **claim**: iddia etmek · (hayat) almak (the flood claimed 20 lives) · talep etmek (claim compensation)",
          examples: [
            ["The new method yielded surprisingly accurate results.", "Yeni yöntem şaşırtıcı derecede doğru sonuçlar verdi."],
            ["She declined the offer politely.", "Teklifi kibarca geri çevirdi."],
            ["The earthquake claimed more than 300 lives.", "Deprem 300'den fazla kişinin hayatına mal oldu."]
          ]
        },
        {
          h: "Bağlamdan anlam çıkarma stratejisi",
          body: "• Kelimenin **sözcük türüne** bak (isim mi fiil mi?).\n• **Nesnesine ve edatına** bak: yield **to** (boyun eğmek) / yield **results** (vermek).\n• Cümlenin **konusuna** bak: tarım metninde yield = verim; finans metninde yield = getiri.\n• İki boşluklu soruda her seçeneği **iki boşluğa ayrı ayrı** koy; birinde bile uymuyorsa ele.",
          examples: [
            ["The government finally yielded to public pressure and cancelled the project.", "Hükümet sonunda kamuoyu baskısına boyun eğerek projeyi iptal etti."],
            ["Participants were subjected to loud noise for ten minutes.", "Katılımcılar on dakika boyunca yüksek sese maruz bırakıldı."],
            ["The company failed to deliver on its promises.", "Şirket verdiği sözleri yerine getiremedi."]
          ]
        }
      ],
      tips: [
        "Bildiğin bir kelime cümleye uymuyorsa, o kelimenin başka bir anlamı olabilir; sözlükte ikinci-üçüncü anlamlara bak.",
        "Bu dersteki iki boşluklu alıştırmalarda seçeneği iki boşluğa da ayrı ayrı yerleştir; tek boşluğa uyan çeldiricidir.",
        "Edatlar anlamı belirler: yield to, account for, subject to, figure out.",
        "Kelime listende çok anlamlı kelimelere (issue, measure, yield, decline, claim) birden fazla örnek cümle ekle.",
        "Okuma parçalarında 'kelimenin anlamı' sorularında kelimenin genel değil, o paragraftaki anlamı sorulur."
      ],
      questions: [
        {
          id: "vc-context_meaning-01", type: "vocab_q", topic: "context_meaning", level: 3,
          stem: "The minister will ---- the nation tonight, and she is expected to ---- the growing concerns about unemployment.",
          options: ["speak", "inform", "address", "tackle", "mention"],
          answer: 2,
          why: "address iki anlamda da uyar: 1) address the nation = millete hitap etmek, 2) address concerns = endişeleri ele almak.",
          wrong: ["speak (konuşmak): 'speak the nation' yanlış (speak to the nation olur).", "inform (bilgilendirmek): 'inform the nation' uyar ama 'inform the concerns' anlamsızdır.", "", "tackle (üstesinden gelmeye çalışmak): ikinci boşluğa uyar ama 'tackle the nation' anlamsızdır.", "mention (bahsetmek): ikinci boşluğa uyabilir ama 'mention the nation tonight' bir konuşma yapmayı anlatmaz; ilk boşluk hitap etmeyi gerektirir."],
          tr: "Bakan bu akşam millete hitap edecek ve işsizlikle ilgili artan endişeleri ele alması bekleniyor.",
          keywords: [["address the nation", "millete hitap etmek"], ["address concerns", "endişeleri ele almak"], ["unemployment", "işsizlik"]],
          tip: "Bu alıştırmada iki boşluk = aynı kelimenin iki anlamı. Her seçeneği iki boşluğa ayrı ayrı yerleştir."
        },
        {
          id: "vc-context_meaning-02", type: "vocab_q", topic: "context_meaning", level: 3,
          stem: "In the latest ---- of the journal, several researchers raise the ---- of data privacy in medical studies.",
          options: ["issue", "edition", "matter", "topic", "number"],
          answer: 0,
          why: "issue iki anlamda uyar: 1) latest issue of the journal = derginin son sayısı, 2) raise the issue of = … meselesini gündeme getirmek.",
          wrong: ["", "edition (baskı): ilk boşluğa uyar ama 'raise the edition of data privacy' anlamsızdır.", "matter (mesele): ikinci boşluğa yakın anlamdadır ama 'the latest matter of the journal' dergi sayısı anlamına gelmez.", "topic (konu): 'raise the topic of' uyabilir ama 'latest topic of the journal' bir dergi sayısını anlatmaz ve 'In the' ile yer bildirmez.", "number (sayı): eski kullanımda dergi sayısı olabilir ama 'raise the number of data privacy' anlamsızdır (sayıyı artırmak)."],
          tr: "Derginin son sayısında birkaç araştırmacı tıbbi çalışmalarda veri gizliliği meselesini gündeme getiriyor.",
          keywords: [["issue (of a journal)", "(derginin) sayısı"], ["raise an issue", "bir meseleyi gündeme getirmek"], ["data privacy", "veri gizliliği"]],
          tip: "issue: sayı (dergi) · sorun/mesele · (v) yayımlamak, çıkarmak."
        },
        {
          id: "vc-context_meaning-03", type: "vocab_q", topic: "context_meaning", level: 2,
          stem: "Official ---- show that unemployment fell last year, and the minister, a well-known public ----, was quick to take credit for it.",
          options: ["data", "statistics", "numbers", "persons", "figures"],
          answer: 4,
          why: "figures iki anlamda uyar: 1) official figures = resmî rakamlar, 2) a public figure = tanınmış bir kamu şahsiyeti.",
          wrong: ["data (veri): ilk boşluğa uyar ama 'a public data' kişi anlamına gelmez.", "statistics (istatistikler): ilk boşluğa uyar ama 'a public statistics' yanlış ve kişi anlamı yok.", "numbers (sayılar): ilk boşluğa kısmen uyar ama 'a public numbers' hem tekil–çoğul hem anlam bakımından yanlış.", "persons (kişiler): ikinci boşlukta tekil gerekir ('a ---- '), ilk boşlukta 'official persons show' anlamsızdır.", ""],
          tr: "Resmî rakamlar geçen yıl işsizliğin düştüğünü gösteriyor ve tanınmış bir kamu şahsiyeti olan bakan bunu hemen kendine mal etti.",
          keywords: [["official figures", "resmî rakamlar"], ["public figure", "kamu şahsiyeti"], ["take credit", "övgüyü üstlenmek"]],
          tip: "figure: rakam · şahsiyet · şekil (Figure 3) · figure out = çözmek, anlamak."
        },
        {
          id: "vc-context_meaning-04", type: "vocab_q", topic: "context_meaning", level: 3,
          stem: "Farmers hope that the new variety of wheat will ---- higher profits, as it is expected to ---- nearly twice as much grain per hectare.",
          options: ["earn", "yield", "harvest", "grow", "gain"],
          answer: 1,
          why: "yield iki anlamda uyar: 1) yield profits = kâr getirmek, 2) yield grain = ürün vermek. Özne her iki boşlukta da 'buğday çeşidi'dir.",
          wrong: ["earn (kazanmak): kazanan insan olur; buğday kâr 'kazanmaz', ayrıca 'earn grain' yanlış.", "", "harvest (hasat etmek): çiftçiler hasat eder; buğday çeşidi 'harvest grain' yapmaz ve 'harvest profits' doğal değildir.", "grow (yetiştirmek, büyümek): çiftçi buğday yetiştirir; buğdayın 'kâr yetiştirmesi' anlamsız.", "gain (elde etmek): özne insan olmalı; 'gain grain' doğal değil."],
          tr: "Çiftçiler, hektar başına neredeyse iki kat daha fazla tahıl vermesi beklenen yeni buğday çeşidinin daha yüksek kâr getireceğini umuyor.",
          keywords: [["variety", "çeşit"], ["wheat", "buğday"], ["yield", "vermek, getirmek; verim"], ["per hectare", "hektar başına"]],
          tip: "Özneye dikkat: cansız özne (wheat, method, investment) → yield results/profits/crops."
        },
        {
          id: "vc-context_meaning-05", type: "vocab_q", topic: "context_meaning", level: 2,
          stem: "The study is based on a ---- theoretical framework, and its conclusions are supported by reliable evidence.",
          options: ["loud", "noisy", "quiet", "sound", "vocal"],
          answer: 3,
          why: "sound sıfat olarak 'sağlam, tutarlı, güvenilir' anlamına gelir: a sound framework/argument/evidence. 'reliable evidence' bu anlamı destekler.",
          wrong: ["loud (yüksek sesli): bir kuramsal çerçeveyi nitelemez.", "noisy (gürültülü): kuramsal çerçeve gürültülü olamaz.", "quiet (sessiz): anlamsız; ayrıca 'güvenilir kanıt' ile ilişki kurmaz.", "", "vocal (sesli, açıkça dile getiren): insanlar için kullanılır (vocal critics)."],
          tr: "Çalışma sağlam bir kuramsal çerçeveye dayanıyor ve sonuçları güvenilir kanıtlarla destekleniyor.",
          keywords: [["sound", "sağlam, tutarlı"], ["theoretical framework", "kuramsal çerçeve"], ["reliable evidence", "güvenilir kanıt"]],
          tip: "sound: ses (n) · sağlam (adj: sound decision, sound sleep) · gibi gelmek (v: it sounds good)."
        },
        {
          id: "vc-context_meaning-06", type: "vocab_q", topic: "context_meaning", level: 3,
          stem: "The government has promised to take strong ---- to reduce air pollution, including a ban on older diesel vehicles.",
          options: ["amounts", "sizes", "measures", "scales", "dimensions"],
          answer: 2,
          why: "take measures (önlem almak): measure burada 'ölçü' değil 'önlem' anlamındadır; 'eski dizel araçlara yasak' bir önlem örneğidir.",
          wrong: ["amounts (miktarlar): 'take amounts' önlem anlamı taşımaz.", "sizes (boyutlar): 'take sizes' (beden ölçüsü almak) bağlamla ilgisiz.", "", "scales (ölçekler, teraziler): 'take scales' anlamsız.", "dimensions (boyutlar): 'take dimensions' önlem bildirmez."],
          tr: "Hükümet, eski dizel araçlara yasak da dahil olmak üzere hava kirliliğini azaltmak için güçlü önlemler almaya söz verdi.",
          keywords: [["take measures", "önlem almak"], ["air pollution", "hava kirliliği"], ["ban", "yasak"]],
          tip: "measure: ölçmek (v) · önlem (n: take measures) · ölçü birimi (n)."
        },
        {
          id: "vc-context_meaning-07", type: "vocab_q", topic: "context_meaning", level: 3,
          stem: "The company was forced to ---- the merger offer because its terms were unfair, and shortly afterwards its share price began to ---- steadily.",
          options: ["refuse", "reject", "fall", "slip", "decline"],
          answer: 4,
          why: "decline iki anlamda uyar: 1) decline an offer = teklifi geri çevirmek, 2) share price declines = hisse fiyatı düşer.",
          wrong: ["refuse (reddetmek): ilk boşluğa uyar ama 'the share price began to refuse' anlamsızdır.", "reject (reddetmek): ilk boşluğa uyar ama ikinci boşlukta 'fiyat reddetmeye başladı' anlamsızdır.", "fall (düşmek): ikinci boşluğa uyar ama nesne almaz; 'fall the offer' yanlıştır.", "slip (kaymak, gerilemek): ikinci boşluğa uyar (fiyat gerilemek) ama nesne almaz; 'slip the offer' teklifi geri çevirmek anlamına gelmez.", ""],
          tr: "Şirket, şartları adil olmadığı için birleşme teklifini geri çevirmek zorunda kaldı ve kısa süre sonra hisse fiyatı istikrarlı biçimde düşmeye başladı.",
          keywords: [["merger", "birleşme"], ["terms", "şartlar, koşullar"], ["share price", "hisse fiyatı"], ["decline", "reddetmek; düşmek"]],
          tip: "decline: nesneli = kibarca reddetmek; nesnesiz = azalmak, düşmek."
        },
        {
          id: "vc-context_meaning-08", type: "vocab_q", topic: "context_meaning", level: 2,
          stem: "Courier companies now promise to ---- parcels within 24 hours, and the head of one such firm will ---- a speech on the new service next week.",
          options: ["send", "make", "carry", "deliver", "transport"],
          answer: 3,
          why: "deliver iki anlamda uyar: 1) deliver parcels = paket teslim etmek, 2) deliver a speech = konuşma yapmak.",
          wrong: ["send (göndermek): ilk boşluğa kısmen uyar ama 'send a speech' konuşma yapmak anlamına gelmez.", "make (yapmak): 'make a speech' uyar ama 'make parcels within 24 hours' kurye için anlamsızdır.", "carry (taşımak): ilk boşluğa uyabilir ama 'carry a speech' yanlıştır.", "", "transport (taşımak): ilk boşluğa uyar ama 'transport a speech' anlamsızdır."],
          tr: "Kurye şirketleri artık paketleri 24 saat içinde teslim etmeyi vaat ediyor ve bu firmalardan birinin yöneticisi gelecek hafta yeni hizmet hakkında bir konuşma yapacak.",
          keywords: [["courier", "kurye"], ["parcel", "paket"], ["deliver a speech", "konuşma yapmak"]],
          tip: "deliver: teslim etmek · konuşma yapmak · (bebek) doğurtmak · deliver on a promise = sözü yerine getirmek."
        }
      ]
    }
  ]);
})(window.YDS_DATA);
