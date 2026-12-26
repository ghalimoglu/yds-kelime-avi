// ex10.js — Deneme 10: 80 soruluk tam deneme sınavı. Özgün içeriktir; ÖSYM sorusu değildir.
window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.exams = (D.exams || []).concat([{ id: "ex10", title: "Deneme 10" }]);
  D.questions = (D.questions || []).concat([
    {
      id: "ex10-voc-1",
      exam: "ex10",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 1,
      stem: "Critics argue that the tax, which takes the same sum from rich and poor alike, places a disproportionate ---- on low-income households.",
      options: ["burden","incentive","revenue","remedy","shortage"],
      answer: 0,
      why: "'Place a burden on' (yük bindirmek) kalıbı aranıyor. Zenginle yoksuldan aynı tutarı alan vergi, düşük gelirliye orantısız bir yük getirir.",
      wrong: [
        "",
        "'Teşvik' olumlu bir anlam taşır ve 'place' ile değil 'offer/provide' ile kullanılır; eleştiri bağlamına uymaz.",
        "'Gelir' devletin elde ettiği şeydir; hanelerin üzerine 'yüklenen' bir şey değildir.",
        "'Çare' bir sorunu çözer; oysa cümlede yoksulları zorlayan bir vergi eleştiriliyor.",
        "'Kıtlık' bir şeyin eksikliğidir; 'place a shortage on' diye bir kullanım yoktur."
      ],
      tr: "Eleştirmenler, zengin ve yoksuldan aynı tutarı alan verginin düşük gelirli hanelere orantısız bir yük bindirdiğini savunuyor.",
      keywords: [["place a burden on","yük bindirmek"],["disproportionate","orantısız"],["household","hane"]],
      tip: "İsim sorularında boşluğun fiili ve edatıyla kurduğu kalıba bak: place a burden on."
    },
    {
      id: "ex10-voc-2",
      exam: "ex10",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 2,
      stem: "The minister's answers were so ---- that, even after an hour of questioning, the journalists did not know whether she supported the bill.",
      options: ["candid","coherent","evasive","explicit","decisive"],
      answer: 2,
      why: "So ... that sonucu veriyor: Bir saat sonra bile bakanın tavrı bilinmiyor. Demek ki cevaplar 'kaçamak' (evasive) olmalı.",
      wrong: [
        "'Açık sözlü' tam tersidir; samimi cevaplar bakanın görüşünü ortaya çıkarırdı.",
        "'Tutarlı, anlaşılır' cevaplar gazetecileri belirsizlikte bırakmazdı.",
        "",
        "'Açık, net' cevaplardan sonra bakanın tavrı bilinirdi.",
        "'Kararlı, kesin' yanıtlar desteğin olup olmadığını gösterirdi."
      ],
      tr: "Bakanın cevapları o kadar kaçamaktı ki gazeteciler bir saatlik sorgulamadan sonra bile onun yasa tasarısını destekleyip desteklemediğini bilmiyordu.",
      keywords: [["evasive","kaçamak"],["bill","yasa tasarısı"],["questioning","sorgulama, soru sorma"]],
      tip: "'So + sıfat + that' yapısında sıfatı sonuç cümlesinden geriye giderek bul."
    },
    {
      id: "ex10-voc-3",
      exam: "ex10",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 2,
      stem: "The drug's effect on blood vessels was discovered ----: the chemists who first noticed it had been trying to develop a pesticide.",
      options: ["deliberately","inadvertently","systematically","reluctantly","predictably"],
      answer: 1,
      why: "İki nokta açıklama getiriyor: Kimyagerler aslında böcek ilacı geliştirmeye çalışıyordu; yani keşif 'istemeden, tesadüfen' (inadvertently) yapıldı.",
      wrong: [
        "'Kasıtlı olarak' iki noktadan sonraki açıklamayla çelişir; kimyagerler başka bir şey arıyordu.",
        "",
        "'Sistemli biçimde' planlı bir araştırma anlatır; burada keşif planlanmamıştır.",
        "'İsteksizce' bir tutum bildirir; cümlede isteksizliğe dair hiçbir ipucu yok.",
        "'Tahmin edilebileceği gibi' beklenen bir sonucu anlatır; oysa amaç böcek ilacı geliştirmekti."
      ],
      tr: "İlacın kan damarları üzerindeki etkisi tesadüfen keşfedildi: Bunu ilk fark eden kimyagerler bir böcek ilacı geliştirmeye çalışıyordu.",
      keywords: [["inadvertently","istemeden, tesadüfen"],["blood vessel","kan damarı"],["pesticide","böcek ilacı"]],
      tip: "İki noktadan sonrası boşluğun tanımı gibidir; önce orayı oku."
    },
    {
      id: "ex10-voc-4",
      exam: "ex10",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 3,
      stem: "The witness's account was ---- by security-camera footage, which showed the suspect leaving the building at exactly the time she had stated.",
      options: ["contradicted","corroborated","distorted","withheld","obscured"],
      answer: 1,
      why: "Kamera kaydı şüphelinin tam tanığın söylediği saatte çıktığını gösteriyor; yani ifadeyi 'doğruluyor' (corroborate).",
      wrong: [
        "'Çelişmek' için görüntülerin farklı bir saat göstermesi gerekirdi; oysa saat birebir aynı.",
        "",
        "'Çarpıtılmak' ifadenin bozulduğunu anlatır; görüntüler ise ifadeyle örtüşüyor.",
        "'Saklanmak, verilmemek' bir kamera kaydının yapabileceği bir iş değildir.",
        "'Belirsizleştirilmek' ters yöndedir; kayıt durumu netleştirmiştir."
      ],
      tr: "Tanığın ifadesi, şüphelinin tam da onun belirttiği saatte binadan ayrıldığını gösteren güvenlik kamerası görüntüleriyle doğrulandı.",
      keywords: [["corroborate","doğrulamak, desteklemek"],["account","ifade, anlatım"],["footage","görüntü kaydı"]],
      tip: "'Which' ile gelen açıklama çoğu zaman eylemin yönünü (destekleme mi, çürütme mi) verir."
    },
    {
      id: "ex10-voc-5",
      exam: "ex10",
      type: "vocab_q",
      topic: "collocations",
      level: 1,
      stem: "To ---- public confidence after the scandal, the bank published a full account of its losses and replaced its entire board.",
      options: ["erode","forfeit","exploit","divert","restore"],
      answer: 4,
      why: "'Restore confidence' (güveni yeniden tesis etmek) yerleşik bir eşdizimdir. Zararı açıklamak ve yönetimi değiştirmek bu amaca hizmet eder.",
      wrong: [
        "'Aşındırmak' ters anlamdadır; banka güveni daha da azaltmak için hesaplarını açıklamaz.",
        "'(Hak, güven) yitirmek' amaçlanan bir şey olamaz; atılan adımlar olumludur.",
        "'Sömürmek' skandaldan sonra zaten kaybolmuş bir güven ve şeffaflık adımlarıyla bağdaşmaz.",
        "'Başka yöne çevirmek' dikkat, trafik ya da kaynak için kullanılır; 'confidence' ile kullanılmaz.",
        ""
      ],
      tr: "Banka, skandaldan sonra kamuoyunun güvenini yeniden kazanmak için zararlarının tam dökümünü yayımladı ve yönetim kurulunun tamamını değiştirdi.",
      keywords: [["restore confidence","güveni yeniden sağlamak"],["board","yönetim kurulu"],["scandal","skandal"]],
      tip: "Fiil sorularında nesneyle eşdizimi yokla: restore confidence / order / balance."
    },
    {
      id: "ex10-voc-6",
      exam: "ex10",
      type: "vocab_q",
      topic: "phrasal",
      level: 2,
      stem: "Investigators were able to ---- an electrical fault as the cause of the fire once traces of petrol had been found in three separate rooms.",
      options: ["bring about","carry out","rule out","run into","look after"],
      answer: 2,
      why: "Üç odada benzin izi bulunması kundaklamayı gösterir; böylece elektrik arızası olasılığı 'elenir' (rule out).",
      wrong: [
        "'Yol açmak' demektir; soruşturmacılar arızaya neden olmaz, nedeni araştırır.",
        "'Yürütmek, gerçekleştirmek' araştırma ya da deney gibi nesneler ister; arıza 'yürütülmez'.",
        "",
        "'(Soruna) rastlamak, çarpmak' anlamındadır; 'as the cause' yapısıyla birleşmez.",
        "'Bakmak, ilgilenmek' anlamındadır; bir arızayla mantıklı bir bütün oluşturmaz."
      ],
      tr: "Üç ayrı odada benzin izleri bulununca soruşturmacılar, yangının nedeni olarak elektrik arızası ihtimalini elediler.",
      keywords: [["rule out","ihtimal dışı bırakmak, elemek"],["fault","arıza"],["trace","iz"]],
      tip: "'Rule sth out as the cause' kalıbını bütün olarak öğren."
    },
    {
      id: "ex10-gr-1",
      exam: "ex10",
      type: "grammar_q",
      topic: "tenses",
      level: 1,
      stem: "Since the museum ---- its doors to the public in 2019, the number of visitors ---- steadily.",
      options: ["has opened / rose","opened / had risen","opens / will rise","opened / has risen","had opened / was rising"],
      answer: 3,
      why: "Zaman bildiren 'since' yan cümlesinde past simple (opened, in 2019), ana cümlede bugüne uzanan süreç için present perfect (has risen) kullanılır.",
      wrong: [
        "'In 2019' belirli geçmiş zaman ister, present perfect olmaz; ana cümlede de 'since' nedeniyle present perfect gerekir.",
        "Past perfect için geçmişte ikinci bir referans noktası gerekir; burada süreç bugüne uzanıyor.",
        "'In 2019' geçmişte bir tarihtir; geniş zaman ve gelecek zaman kullanılamaz.",
        "",
        "'Since + geçmiş olay' ile bugüne uzanan artış anlatılırken ana cümlede past continuous kullanılmaz."
      ],
      tr: "Müze 2019'da kapılarını halka açtığından beri ziyaretçi sayısı istikrarlı biçimde arttı.",
      keywords: [["steadily","istikrarlı biçimde"],["rise","artmak"],["the public","halk"]],
      tip: "Since + past simple → ana cümle present perfect."
    },
    {
      id: "ex10-gr-2",
      exam: "ex10",
      type: "grammar_q",
      topic: "gerund_inf",
      level: 2,
      stem: "The director resented ---- as an outsider by the other members of the board, despite having worked for the company for twenty years.",
      options: ["to be treated","treating","to have treated","having treated","being treated"],
      answer: 4,
      why: "'Resent' gerund alır; 'by the other members' öznenin eylemden etkilendiğini gösterdiği için edilgen gerund (being treated) gerekir.",
      wrong: [
        "'Resent' fiilinden sonra to-infinitive gelmez, gerund gelir.",
        "Etken yapıdır; oysa 'by the other members' müdürün bu muameleye maruz kaldığını gösterir.",
        "Hem infinitive hem etken olduğu için iki bakımdan da uymaz.",
        "Gerund'dır ama etkendir; 'by the other members' edilgen yapı gerektirir.",
        ""
      ],
      tr: "Müdür, şirkette yirmi yıl çalışmış olmasına rağmen yönetim kurulunun diğer üyelerinin ona dışarıdan biri gibi davranmasına içerliyordu.",
      keywords: [["resent","içerlemek"],["outsider","dışarıdan gelen, yabancı"],["board","yönetim kurulu"]],
      tip: "Resent, avoid, risk, deny + V-ing; 'by' varsa being V3."
    },
    {
      id: "ex10-gr-3",
      exam: "ex10",
      type: "grammar_q",
      topic: "modals",
      level: 2,
      stem: "The sailors ---- of starvation, as was once claimed, since tests on their bones show that they were well nourished until the end.",
      options: ["cannot have died","must have died","should have died","would rather have died","had to die"],
      answer: 0,
      why: "Kemik testleri iyi beslendiklerini gösteriyor; geçmişe ilişkin olumsuz güçlü çıkarım 'cannot have V3' ile yapılır.",
      wrong: [
        "",
        "Geçmişe dönük güçlü olumlu çıkarımdır; iyi beslendiklerini gösteren kanıtla çelişir.",
        "'Ölmeleri gerekirdi' anlamı verir; kanıta dayalı bir olanaksızlık bildirmez.",
        "'Ölmeyi yeğlerlerdi' tercih bildirir; kemik testleriyle ilgisi yoktur.",
        "'Ölmek zorundaydılar' zorunluluk anlatır; iyi beslenmiş olmaları bunun gerekçesi olamaz."
      ],
      tr: "Denizciler, bir zamanlar iddia edildiği gibi açlıktan ölmüş olamaz; çünkü kemikleri üzerinde yapılan testler sonuna kadar iyi beslendiklerini gösteriyor.",
      keywords: [["starvation","açlık"],["nourished","beslenmiş"],["claim","iddia etmek"]],
      tip: "Kanıt iddiayı çürütüyorsa cannot have V3, destekliyorsa must have V3."
    },
    {
      id: "ex10-gr-4",
      exam: "ex10",
      type: "grammar_q",
      topic: "conditionals",
      level: 2,
      stem: "---- the glacier continue to retreat at its present rate, the farmers in the valley will lose their main source of summer water within two decades.",
      options: ["Had","Should","Were","Did","Might"],
      answer: 1,
      why: "'Should + özne + yalın fiil' = 'If the glacier should continue'. Yalın 'continue' ve ana cümledeki 'will lose' tip 1 koşulu gösterir.",
      wrong: [
        "Devrik 'had' yapısı V3 ister (Had it continued) ve geçmişte gerçekleşmemiş durumu anlatır.",
        "",
        "Devrik 'were' yapısı 'Were the glacier to continue' biçiminde kurulur ve ana cümlede 'would' ister.",
        "'Did' ile koşul devriği yapılmaz; cümle ancak soru olarak başlayabilirdi.",
        "'Might' ile İngilizcede koşul cümlesi devrik kurulmaz."
      ],
      tr: "Buzul bugünkü hızıyla geri çekilmeyi sürdürürse vadideki çiftçiler yirmi yıl içinde yaz aylarındaki başlıca su kaynaklarını yitirecek.",
      keywords: [["glacier","buzul"],["retreat","geri çekilmek"],["decade","on yıl"]],
      tip: "Devrik koşul: Should + V1 / Were + to V1 / Had + V3."
    },
    {
      id: "ex10-gr-5",
      exam: "ex10",
      type: "grammar_q",
      topic: "relatives",
      level: 2,
      stem: "The speed ---- a language changes depends partly on how much contact its speakers have with outsiders.",
      options: ["which","whose","in that","at which","by whom"],
      answer: 3,
      why: "'At a speed' kalıbı nedeniyle sıfat cümlesi 'at which' ile kurulur: a language changes at a certain speed.",
      wrong: [
        "Yan cümlede özne (a language) ve geçişsiz fiil (changes) tamdır; 'which' edatsız açıkta kalır.",
        "'Whose' ardından artikelsiz bir isim ister ve sahiplik bildirir; 'whose a language' olmaz.",
        "'In that' (şu bakımdan ki) bir bağlaçtır; 'speed' ismini niteleyemez.",
        "",
        "'Whom' insanlar için kullanılır; 'speed' bir kişi değildir."
      ],
      tr: "Bir dilin değişme hızı, kısmen o dili konuşanların dışarıdan insanlarla ne kadar temas kurduğuna bağlıdır.",
      keywords: [["speed","hız"],["depend on","bağlı olmak"],["contact","temas"]],
      tip: "İsmin edatını bul: at a speed, to an extent, in a way → at/to/in which."
    },
    {
      id: "ex10-gr-6",
      exam: "ex10",
      type: "grammar_q",
      topic: "noun_clauses",
      level: 2,
      stem: "The inquiry recommended that every ferry operating in the strait ---- with an additional set of life rafts.",
      options: ["to be equipped","being equipped","equips","has equipped","be equipped"],
      answer: 4,
      why: "'Recommend that' sonrası dilek kipi (subjunctive) gelir: özne + yalın fiil. Feribot donatıldığı için edilgen: be equipped.",
      wrong: [
        "'That' ile başlayan yan cümle çekimli bir fiil ister; to-infinitive yüklem olamaz.",
        "V-ing biçimi tek başına yan cümlenin yüklemi olamaz.",
        "Etken yapıdır; feribot donatan değil donatılandır, üstelik nesne de yoktur.",
        "Etken olduğu için feribotu işi yapan konumuna getirir; öneri anlamı da vermez.",
        ""
      ],
      tr: "Soruşturma, boğazda çalışan her feribotun ek bir cankurtaran salı takımıyla donatılmasını tavsiye etti.",
      keywords: [["inquiry","soruşturma"],["strait","boğaz"],["life raft","cankurtaran salı"]],
      tip: "Recommend / demand / insist / suggest that + özne + V1 (edilgende be V3)."
    },
    {
      id: "ex10-gr-7",
      exam: "ex10",
      type: "grammar_q",
      topic: "conjunctions",
      level: 3,
      stem: "The composer's letters are kept in complete darkness ---- the ink should fade any further.",
      options: ["lest","so that","unless","even though","as long as"],
      answer: 0,
      why: "'Lest + özne + should + V1' = '-mesin diye'. Karanlıkta saklamanın amacı mürekkebin daha fazla solmasını önlemektir.",
      wrong: [
        "",
        "Amaç bildirir ama anlam ters döner: Mürekkep solsun diye karanlıkta saklanmaz.",
        "'-medikçe' koşul kurar; 'solmadıkça karanlıkta tutuluyor' mantıksızdır.",
        "Zıtlık bildirir ve gerçek bir olgu ister; burada önlenmek istenen bir olasılık var.",
        "'-dığı sürece' koşul/süre bildirir; solma, karanlıkta tutmanın koşulu olamaz."
      ],
      tr: "Bestecinin mektupları, mürekkep daha fazla solmasın diye tam karanlıkta saklanıyor.",
      keywords: [["lest","-mesin diye"],["fade","solmak"],["composer","besteci"]],
      tip: "'Should' içeren yan cümlede istenmeyen bir sonuç varsa 'lest' düşün; olumsuzluğu kendi içindedir."
    },
    {
      id: "ex10-gr-8",
      exam: "ex10",
      type: "grammar_q",
      topic: "prepositions",
      level: 2,
      stem: "Several residents objected ---- the redevelopment plan on the grounds that it was not compatible ---- existing safety regulations.",
      options: ["against / to","for / with","to / by","to / with","with / for"],
      answer: 3,
      why: "İki sabit kalıp: 'object to' (-e itiraz etmek) ve 'compatible with' (ile uyumlu).",
      wrong: [
        "'Object' fiili 'against' almaz; 'compatible' da 'to' ile değil 'with' ile kullanılır.",
        "İkinci edat doğru olsa da 'object for' diye bir kalıp yoktur.",
        "İlk edat uygundur ancak 'compatible by' denmez.",
        "",
        "'Object with' ve 'compatible for' kalıplarının ikisi de bu anlamda kullanılmaz."
      ],
      tr: "Bazı sakinler, mevcut güvenlik yönetmelikleriyle uyumlu olmadığı gerekçesiyle yeniden yapılaşma planına itiraz etti.",
      keywords: [["object to","itiraz etmek"],["compatible with","ile uyumlu"],["on the grounds that","gerekçesiyle"]],
      tip: "Çift boşlukta emin olduğun edattan başla, kalan seçenekleri ikinciyle ele."
    },
    {
      id: "ex10-gr-9",
      exam: "ex10",
      type: "grammar_q",
      topic: "comparisons",
      level: 2,
      stem: "At just four grams, the tracking device is ---- the model it replaces, yet it can store three times as much data.",
      options: ["half as heavy as","as half heavy as","half heavier than","so heavy half as","the half heavy of"],
      answer: 0,
      why: "Kat bildiren ifadeler (half, twice, three times) 'as + sıfat + as' yapısının önüne gelir: half as heavy as.",
      wrong: [
        "",
        "Kat bildiren sözcük 'as'in önünde durur; bu sözcük sırası bozuktur.",
        "'Half' bu biçimde '-er than' yapısının önüne gelemez; kat karşılaştırması 'as ... as' ile yapılır.",
        "'Half' sıfattan sonra gelemez ve 'so' olumlu eşitlik karşılaştırmasında kullanılmaz.",
        "Karşılaştırma bildiren hiçbir yapı içermez; 'half heavy of' İngilizcede yoktur."
      ],
      tr: "Yalnızca dört gram olan takip cihazı, yerini aldığı modelin yarısı ağırlığında; buna karşın üç kat fazla veri depolayabiliyor.",
      keywords: [["tracking device","takip cihazı"],["replace","yerini almak"],["store","depolamak"]],
      tip: "half / twice / three times + as + sıfat + as."
    },
    {
      id: "ex10-gr-10",
      exam: "ex10",
      type: "grammar_q",
      topic: "pronouns_quant",
      level: 1,
      stem: "Of the twelve islands in the group, only three are inhabited, and ---- has a hospital, so patients have to be flown to the mainland.",
      options: ["neither","each","none","every","other"],
      answer: 2,
      why: "Hastalar anakaraya uçakla götürülüyorsa hiçbir adada hastane yoktur. İkiden fazla şey için 'none' kullanılır.",
      wrong: [
        "'Neither' yalnızca iki şey için kullanılır; burada yerleşim olan üç ada var.",
        "'Her birinin hastanesi var' anlamı, hastaların anakaraya taşınmasıyla çelişir.",
        "",
        "'Every' belirteçtir; ardından isim gelmeden tek başına özne olamaz.",
        "'Other' tek başına tekil özne olarak kullanılamaz; 'the other' ya da 'another' gerekirdi."
      ],
      tr: "Gruptaki on iki adadan yalnızca üçünde yerleşim var ve hiçbirinde hastane bulunmuyor; bu yüzden hastaların uçakla anakaraya götürülmesi gerekiyor.",
      keywords: [["inhabited","yerleşim olan"],["mainland","anakara"],["fly","uçakla taşımak"]],
      tip: "İki şey → neither; üç ve fazlası → none."
    },
    {
      id: "ex10-sen-1",
      exam: "ex10",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "Even though the painting had hung in the town hall for generations, ----.",
      options: [
        "nobody suspected that it was a lost masterpiece",
        "it had become a familiar sight to the local people",
        "so its colours had gradually lost their brightness",
        "it will have been sold to a private collector by then",
        "most of the council's members had seen it many times"
      ],
      answer: 0,
      why: "'Even though' beklentiye aykırı bir sonuç ister: Tablo nesillerdir göz önündeydi ama değerini kimse fark etmemişti.",
      wrong: [
        "",
        "Nesillerdir asılı olmasının doğal sonucudur; 'even though' ise beklenmedik bir durum ister.",
        "'Even though' varken ana cümlenin başına ikinci bir bağlaç (so) gelemez.",
        "Geçmiş bağlamda future perfect kullanılamaz; zaman uyumu bozuktur.",
        "Uzun süre asılı kalmasıyla aynı yönde bir bilgidir; zıtlık yoktur."
      ],
      tr: "Tablo nesillerdir belediye binasında asılı durmasına rağmen, kayıp bir başyapıt olduğundan kimse şüphelenmemişti.",
      keywords: [["masterpiece","başyapıt"],["for generations","nesillerdir"],["suspect","şüphelenmek"]],
      tip: "Zıtlık bağlacında aynı yöndeki seçenekleri ele; ikinci bağlacı görünce de ele."
    },
    {
      id: "ex10-sen-2",
      exam: "ex10",
      type: "sentence",
      topic: "sentence",
      level: 3,
      stem: "Not until a reliable cable had been laid across the ocean floor ----.",
      options: [
        "messages could travel between the continents within minutes",
        "did letters sent by ship take several weeks to arrive",
        "will newspapers receive overseas reports on the same day",
        "that news began to reach the other continent faster",
        "could messages cross the Atlantic in a matter of minutes"
      ],
      answer: 4,
      why: "'Not until + yan cümle' başa gelince ana cümle devrik olur (could messages cross). Anlam da uygundur: Hızlı iletişim ancak kablodan sonra mümkün oldu.",
      wrong: [
        "Anlam uygundur ama 'Not until' başta olduğu için ana cümlede devrik yapı gerekir.",
        "Devriktir ama mantık terstir: Mektupların haftalarca sürmesi kablodan önceki durumdur.",
        "'Had been laid' geçmiş bağlam kurar; 'will' ile uyuşmaz.",
        "'That' yalnızca 'It was not until ...' ile kullanılır; burada ana cümle kalmaz.",
        ""
      ],
      tr: "Ancak okyanus tabanına güvenilir bir kablo döşendikten sonra iletiler Atlantik'i dakikalar içinde geçebildi.",
      keywords: [["lay a cable","kablo döşemek"],["ocean floor","okyanus tabanı"],["in a matter of minutes","dakikalar içinde"]],
      tip: "Not until ... başta → ana cümle devrik; It was not until ... → that + düz cümle."
    },
    {
      id: "ex10-sen-3",
      exam: "ex10",
      type: "sentence",
      topic: "sentence",
      level: 1,
      stem: "Penguins, ----, are excellent swimmers.",
      options: [
        "whose wings have evolved into stiff flippers",
        "that are unable to fly like other birds",
        "they have lost the ability to fly",
        "whom live mainly in the southern hemisphere",
        "which bodies are covered with dense feathers"
      ],
      answer: 0,
      why: "Kanatlar penguenlere aittir; sahiplik için 'whose + isim' kullanılır ve virgüllü sıfat cümlesine uygundur.",
      wrong: [
        "",
        "Virgülle ayrılmış (tanımlamayan) sıfat cümlesinde 'that' kullanılmaz.",
        "İki virgül arasına bağlaçsız bağımsız bir cümle giremez.",
        "'Whom' nesne konumundadır ve kişiler içindir; burada özne gerekir.",
        "'Bodies' ismiyle sahiplik kurmak için 'which' değil 'whose' gerekir."
      ],
      tr: "Kanatları evrimleşerek sert yüzgeçlere dönüşmüş olan penguenler mükemmel yüzücülerdir.",
      keywords: [["flipper","yüzgeç"],["evolve into","evrimleşip -e dönüşmek"],["stiff","sert"]],
      tip: "İki virgül arası: that yok; isimden önce sahiplik varsa whose."
    },
    {
      id: "ex10-sen-4",
      exam: "ex10",
      type: "sentence",
      topic: "sentence",
      level: 1,
      stem: "The pilot asked for permission to land immediately ----.",
      options: [
        "although the plane was running dangerously low on fuel",
        "until the control tower has given its approval",
        "so that the flight will arrive several hours late",
        "unless one of the engines had already failed",
        "because a passenger had been taken seriously ill"
      ],
      answer: 4,
      why: "Acil iniş izninin bir nedeni olmalı; 'because' ile hastalanan yolcu verilir. Hastalanma izinden önce olduğu için past perfect uygundur.",
      wrong: [
        "Yakıtın azalması acil inişin nedenidir; 'although' ile zıtlık kurmak mantıksızdır.",
        "İzin istemek ile iznin verilmesine kadar inmek birbirini tutmaz; present perfect de uymaz.",
        "Kimse uçağın geç kalması amacıyla acil iniş istemez; zaman uyumu da bozuktur.",
        "Motorun bozulması iniş isteğinin nedenidir; '-medikçe' koşulu anlamı tersine çevirir.",
        ""
      ],
      tr: "Pilot, bir yolcu ağır biçimde hastalandığı için derhal iniş izni istedi.",
      keywords: [["permission","izin"],["land","iniş yapmak"],["be taken ill","hastalanmak"]],
      tip: "Önce iki olay arasındaki ilişkiyi adlandır (neden, zıtlık, amaç), sonra bağlaca bak."
    },
    {
      id: "ex10-sen-5",
      exam: "ex10",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "The less light a deep-sea habitat receives, ----.",
      options: [
        "its inhabitants rely more heavily on senses other than sight",
        "the more its inhabitants depend on senses other than sight",
        "the more clearly the animals living there can see one another",
        "the more brightly the animals living there were coloured",
        "the most its inhabitants have to depend on smell and touch"
      ],
      answer: 1,
      why: "'The less ..., the more ...' paralel yapısı gerekir; ışık azaldıkça canlılar görme dışındaki duyulara daha çok dayanır.",
      wrong: [
        "Anlam uygundur ama 'the + karşılaştırma' yapısının ikinci 'the'sı eksiktir.",
        "",
        "Yapı doğrudur ama mantık terstir; ışık azaldıkça görüş netleşmez.",
        "İlk bölüm geniş zamandadır; 'were' zaman uyumunu bozar.",
        "Bu yapıda en üstünlük (the most) değil, karşılaştırma biçimi (the more) kullanılır."
      ],
      tr: "Bir derin deniz yaşam alanı ne kadar az ışık alırsa, orada yaşayanlar görme dışındaki duyulara o kadar çok bağımlı olur.",
      keywords: [["habitat","yaşam alanı"],["inhabitant","orada yaşayan canlı"],["sense","duyu"]],
      tip: "The + karşılaştırma ..., the + karşılaştırma ...: önce biçimi, sonra mantığı denetle."
    },
    {
      id: "ex10-sen-6",
      exam: "ex10",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "If the letter had reached the general a day earlier, ----.",
      options: [
        "the two armies will have avoided a clash",
        "he had ordered his troops to withdraw",
        "the battle is going to end differently",
        "the battle might never have been fought",
        "his troops may be able to retreat in time"
      ],
      answer: 3,
      why: "'If + past perfect' (tip 3) sonucu 'would/could/might have V3' ister.",
      wrong: [
        "Future perfect, geçmişte gerçekleşmemiş koşulun sonucu olamaz.",
        "Ana cümlede 'would/might' yoktur; past perfect tek başına sonuç bildirmez.",
        "Gelecek bildiren yapı, tip 3 koşulla uyuşmaz.",
        "",
        "'May + V1' şimdi ya da gelecek için olasılıktır; geçmişteki bir savaşa uymaz."
      ],
      tr: "Mektup generale bir gün önce ulaşmış olsaydı savaş belki de hiç yapılmayacaktı.",
      keywords: [["battle","savaş, muharebe"],["reach","ulaşmak"],["fight","savaşmak"]],
      tip: "If + had V3 → would / could / might have V3."
    },
    {
      id: "ex10-sen-7",
      exam: "ex10",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "It is not the amount of rain itself that causes most floods in cities, ----.",
      options: [
        "so that paved surfaces are able to absorb most of it",
        "but the lack of surfaces that can absorb it",
        "unless paved surfaces have already absorbed all of it",
        "whereas paved surfaces absorb it without any difficulty",
        "and the paved surfaces that prevent it from draining away"
      ],
      answer: 1,
      why: "'It is not X that ..., but Y' kalıbı: Asıl neden yağmurun miktarı değil, onu emecek yüzeylerin yokluğudur.",
      wrong: [
        "Amaç bildirir; yağmurun sel yapmaması yüzeylerin suyu emmesi 'için' olamaz.",
        "",
        "Yüzeyler bütün suyu emmişse sel olmaz; koşul mantığı ters kurulmuştur.",
        "Suyu kolayca emen yüzeyler selin nedenini açıklamaz; asıl neden verilmemiş olur.",
        "'Not X' sonrasında gerçek nedeni sunmak için 'and' değil 'but' gerekir."
      ],
      tr: "Kentlerdeki sellerin çoğuna yol açan, yağmurun miktarı değil, onu emebilecek yüzeylerin eksikliğidir.",
      keywords: [["absorb","emmek"],["flood","sel"],["surface","yüzey"]],
      tip: "'Not' gördüğünde 'but' ile tamamlanan bir karşıtlık (not X but Y) ara."
    },
    {
      id: "ex10-sen-8",
      exam: "ex10",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "The publisher offered the translators a higher fee ----.",
      options: [
        "in spite of the manual had to be ready by Friday",
        "provided that they will have finished the manual by Friday",
        "on condition that they finish the manual by Friday",
        "for fear that the manual would be finished on time",
        "as though the manual is being completed by Friday"
      ],
      answer: 2,
      why: "'On condition that' (şartıyla) yüksek ücretin koşulunu verir; ardından yalın fiil (finish) kullanılabilir.",
      wrong: [
        "'In spite of' ardından isim ya da V-ing gelir, çekimli cümle gelmez.",
        "'Provided that' koşul bağlacıdır; ardından 'will' kullanılmaz.",
        "",
        "İşin zamanında bitmesi korkulan bir sonuç değildir; mantıksızdır.",
        "'As though' benzetme kurar; ücret teklifiyle bir ilişkisi yoktur."
      ],
      tr: "Yayınevi, kılavuzu cumaya kadar bitirmeleri şartıyla çevirmenlere daha yüksek ücret teklif etti.",
      keywords: [["on condition that","şartıyla"],["fee","ücret"],["manual","kılavuz"]],
      tip: "Provided that, on condition that, as long as → ardından 'will' gelmez."
    },
    {
      id: "ex10-sen-9",
      exam: "ex10",
      type: "sentence",
      topic: "sentence",
      level: 3,
      stem: "----, chess programs now defeat even the strongest human players.",
      options: [
        "Despite they were easy to beat in the early days",
        "Once considered incapable of real strategy",
        "Since they are still too weak to plan far ahead",
        "However weak were they as opponents at first",
        "Unless they are given enough time to calculate"
      ],
      answer: 1,
      why: "'(Although they were) once considered ...' kısaltmasıdır; özne 'chess programs' ile uyumludur ve 'now' ile zıtlık kurar.",
      wrong: [
        "'Despite' ardından çekimli cümle gelmez; 'although' gerekirdi.",
        "",
        "Zayıf olmaları, en güçlü oyuncuları yenmelerinin nedeni olamaz.",
        "'However + sıfat' sonrasında düz sıra gelir (however weak they were).",
        "Yeterli süre verilmezse kazanırlar anlamı çıkar; koşul mantığı terstir."
      ],
      tr: "Bir zamanlar gerçek strateji geliştirmekten âciz sayılan satranç programları, artık en güçlü insan oyuncuları bile yeniyor.",
      keywords: [["incapable of","-den âciz"],["defeat","yenmek"],["once","bir zamanlar"]],
      tip: "'Once ... now' karşıtlığını yakala; kısaltmada gizli özne ana cümlenin öznesidir."
    },
    {
      id: "ex10-sen-10",
      exam: "ex10",
      type: "sentence",
      topic: "sentence",
      level: 3,
      stem: "What makes the old master's violins so valuable ----.",
      options: [
        "that collectors all over the world compete to buy them",
        "because they were made from unusually dense wood",
        "being the unusual density of the wood he selected",
        "is that no one can fully explain their sound",
        "which is the quality of the varnish that he used"
      ],
      answer: 3,
      why: "'What makes ... valuable' bir isim cümleciğidir ve öznedir; ardından çekimli yüklem 'is' gelmelidir.",
      wrong: [
        "Ana cümlenin yüklemi (is) eksiktir; yalnızca bir isim cümleciği kalır.",
        "'What ...' öznesinin yüklemi yoktur; 'because' yan cümlesi bu boşluğu dolduramaz.",
        "'Being' çekimli bir yüklem değildir; cümle tamamlanmaz.",
        "",
        "'Which' yeni bir yan cümle başlatır; 'What ...' öznesi yine yüklemsiz kalır."
      ],
      tr: "Eski ustanın kemanlarını bu kadar değerli kılan, seslerini kimsenin tam olarak açıklayamamasıdır.",
      keywords: [["valuable","değerli"],["explain","açıklamak"],["violin","keman"]],
      tip: "What ile başlayan özne cümleciğinden sonra ilk iş çekimli fiili ara."
    },
    {
      id: "ex10-et-1",
      exam: "ex10",
      type: "en_tr",
      topic: "en_tr",
      level: 2,
      stem: "Rather than replacing teachers, digital tools are most effective when they allow teachers to devote more time to pupils who are falling behind.",
      options: [
        "Dijital araçlar, öğretmenlerin yerini almaktan ziyade, onların geride kalan öğrencilere daha fazla zaman ayırmasına olanak tanıdığında en etkili olur.",
        "Dijital araçlar öğretmenlerin yerini almasa da geride kalan öğrencilerin derslere daha fazla zaman ayırmasını sağladığında en etkili olur.",
        "Dijital araçların en etkili yönü, öğretmenlerin yerini almaları değil, geride kalan öğrencilere daha fazla zaman tanımalarıdır.",
        "Dijital araçlar, öğretmenlerin yerini almak yerine, onların geride kalan öğrencilere daha fazla zaman ayırmasına her zaman olanak tanır.",
        "Öğretmenler, dijital araçları kullanmak yerine geride kalan öğrencilere daha fazla zaman ayırdıklarında en etkili olur."
      ],
      answer: 0,
      why: "'Rather than replacing' = 'yerini almaktan ziyade'; 'most effective when they allow' = 'olanak tanıdığında en etkili olur'. Zaman ayıran öğretmenlerdir.",
      wrong: [
        "",
        "Daha fazla zaman ayıran öğretmenler olmalı; burada öğrenciler yapılmış, 'rather than' da 'almasa da' diye bozulmuş.",
        "'Etkili yön' anlamı eklenmiş, 'when' koşulu ve öğretmenlere olanak tanıma fikri kaybolmuş.",
        "'Most effective when' (en etkili olduğu durum) atılmış, yerine metinde olmayan 'her zaman' eklenmiş.",
        "Özne değişmiş; İngilizce cümlede etkili olan öğretmenler değil dijital araçlardır."
      ],
      tr: "Dijital araçlar, öğretmenlerin yerini almaktan ziyade, onların geride kalan öğrencilere daha fazla zaman ayırmasına olanak tanıdığında en etkili olur.",
      keywords: [["rather than","-mekten ziyade"],["devote time to","-e zaman ayırmak"],["fall behind","geride kalmak"]],
      tip: "Çeviride önce ana cümlenin öznesini ve yüklemini bul; kayan özneyi hemen ele."
    },
    {
      id: "ex10-et-2",
      exam: "ex10",
      type: "en_tr",
      topic: "en_tr",
      level: 3,
      stem: "Little attention was paid to the geologists' warnings until a landslide blocked the only road to the village.",
      options: [
        "Jeologların uyarılarına az da olsa kulak asıldığı için köye giden tek yol heyelanla kapanmadı.",
        "Köye giden tek yolu kapatan heyelandan sonra bile jeologların uyarıları yeterince dikkate alınmadı.",
        "Köye giden tek yol bir heyelanla kapanana kadar jeologların uyarılarına pek kulak asılmadı.",
        "Jeologlar, köye giden tek yolun bir heyelanla kapanabileceği konusunda yaptıkları uyarılara pek önem vermedi.",
        "Bir heyelan köye giden yollardan birini kapatana kadar jeologların uyarıları hiç duyulmamıştı."
      ],
      answer: 2,
      why: "'Little attention' olumsuz anlamlıdır (pek ilgi gösterilmedi); 'until' = '-e kadar'; 'the only road' = 'tek yol'.",
      wrong: [
        "'Until' neden ilişkisine çevrilmiş ve yolun kapandığı bilgisi olumsuza dönüşmüş.",
        "'Until' heyelandan sonra durumun değiştiğini ima eder; 'sonra bile' tam tersini söyler.",
        "",
        "Uyarıları önemsemeyenler jeologlar yapılmış; oysa uyarıyı yapan onlardır.",
        "'The only road' (tek yol) 'yollardan biri' olmuş; 'little attention' da 'hiç duyulmadı' değildir."
      ],
      tr: "Köye giden tek yol bir heyelanla kapanana kadar jeologların uyarılarına pek kulak asılmadı.",
      keywords: [["landslide","heyelan"],["pay attention to","-e dikkat etmek"],["block","kapatmak"]],
      tip: "'Little' ve 'few' artikelsizse olumsuz çevrilir: 'pek ... değil'."
    },
    {
      id: "ex10-et-3",
      exam: "ex10",
      type: "en_tr",
      topic: "en_tr",
      level: 2,
      stem: "The orchestra, which was founded by refugees in the 1930s, is now regarded as one of the finest in the world, even though it has never had a permanent home.",
      options: [
        "1930'larda mülteciler için kurulan orkestra, kalıcı bir mekânı olmamasına rağmen bugün dünyanın en iyilerinden biri sayılıyor.",
        "1930'larda mülteciler tarafından kurulan orkestra, hiçbir zaman kalıcı bir mekânı olmamasına rağmen bugün dünyanın en iyilerinden biri sayılıyor.",
        "1930'larda mülteciler tarafından kurulan orkestra, kalıcı bir mekânı olmadığı için artık dünyanın en iyilerinden biri sayılmıyor.",
        "1930'larda dünyanın en iyilerinden biri sayılan orkestra, mülteciler tarafından kurulmuştu ve hiç kalıcı bir mekânı olmadı.",
        "1930'larda mültecilerin kurduğu orkestranın, kalıcı bir mekâna kavuşursa dünyanın en iyilerinden biri olacağı düşünülüyor."
      ],
      answer: 1,
      why: "'Founded by refugees' = 'mülteciler tarafından kurulan'; 'is now regarded as' = 'bugün sayılıyor'; 'even though' = 'rağmen'.",
      wrong: [
        "'By refugees' mülteciler 'tarafından' demektir; 'için' anlamı değiştirir.",
        "",
        "'Even though' nedene çevrilmiş ve yüklem olumsuz yapılmış.",
        "1930'lar kuruluş tarihidir; en iyiler arasında sayılma ise bugüne (now) aittir.",
        "Koşul ve gelecek anlamı eklenmiş; oysa orkestra şimdiden en iyilerden biri sayılıyor."
      ],
      tr: "1930'larda mülteciler tarafından kurulan orkestra, hiçbir zaman kalıcı bir mekânı olmamasına rağmen bugün dünyanın en iyilerinden biri sayılıyor.",
      keywords: [["found","kurmak"],["refugee","mülteci"],["permanent","kalıcı"]],
      tip: "Tarihin hangi fiile ait olduğunu denetle; çeldiriciler tarihi başka fiile kaydırır."
    },
    {
      id: "ex10-te-1",
      exam: "ex10",
      type: "tr_en",
      topic: "tr_en",
      level: 2,
      stem: "Yeni hızlı tren hattı tamamlandığında, iki başkent arasındaki yolculuk süresi altı saatten iki buçuk saate inmiş olacak.",
      options: [
        "Once the new high-speed rail line is completed, the journey time between the two capitals will have fallen from six hours to two and a half.",
        "The new high-speed rail line has been completed, and the journey time between the two capitals has fallen from six hours to two and a half.",
        "When the new high-speed rail line was completed, the journey time between the two capitals fell from six hours to two and a half.",
        "Once the new high-speed rail line is completed, the journey time between the two capitals will have fallen by two and a half hours.",
        "If the new high-speed rail line were completed, the journey between the two capitals would take two and a half hours instead of six."
      ],
      answer: 0,
      why: "'Tamamlandığında' → 'once ... is completed' (gelecek anlamlı present); 'inmiş olacak' → 'will have fallen'; 'altı saatten iki buçuk saate' → 'from ... to'.",
      wrong: [
        "",
        "Hattın tamamlandığını söylüyor; oysa Türkçe cümle gelecekten söz ediyor.",
        "Geçmiş zaman kullanılmış; 'inmiş olacak' gelecekte tamamlanma bildirir.",
        "'By' farkı bildirir; süre iki buçuk saat azalmıyor, iki buçuk saate iniyor.",
        "Gerçekleşmesi beklenmeyen bir varsayım kuruyor; Türkçe cümle kesin bir gelecek anlatıyor."
      ],
      tr: "Once the new high-speed rail line is completed, the journey time between the two capitals will have fallen from six hours to two and a half.",
      keywords: [["rail line","demiryolu hattı"],["capital","başkent"],["fall from ... to","-den -e düşmek"]],
      tip: "'-miş olacak' → will have V3; zaman yan cümlesinde 'will' yok."
    },
    {
      id: "ex10-te-2",
      exam: "ex10",
      type: "tr_en",
      topic: "tr_en",
      level: 3,
      stem: "Haritacıların elinde güvenilir ölçümler bulunmadığından, on altıncı yüzyıl haritalarında kıyıların biçimi çoğu kez tahmine dayanıyordu.",
      options: [
        "Although mapmakers had few reliable measurements at their disposal, the shape of the coasts on sixteenth-century maps was seldom based on guesswork.",
        "As mapmakers often relied on guesswork, the measurements of the coasts on sixteenth-century maps were not considered reliable.",
        "Since the coasts on sixteenth-century maps were often drawn by guesswork, mapmakers had to find more reliable measurements.",
        "As mapmakers had no reliable measurements at their disposal, the shape of the coasts on sixteenth-century maps was often based on guesswork.",
        "As mapmakers had no reliable measurements at their disposal, the shape of the coasts on sixteenth-century maps was always based on guesswork."
      ],
      answer: 3,
      why: "'Bulunmadığından' neden bildirir (as); 'elinde' = 'at their disposal'; 'çoğu kez' = 'often'; 'tahmine dayanmak' = 'be based on guesswork'.",
      wrong: [
        "Neden ilişkisi zıtlığa çevrilmiş, 'çoğu kez' de 'seldom' (nadiren) olmuş.",
        "Neden ile sonuç yer değiştirmiş; ölçümlerin güvenilir sayılmadığı da söylenmiyor.",
        "Türkçede olmayan bir zorunluluk eklenmiş ve neden-sonuç yönü tersine dönmüş.",
        "",
        "'Çoğu kez' 'often' demektir; 'always' (her zaman) sıklığı değiştirir."
      ],
      tr: "As mapmakers had no reliable measurements at their disposal, the shape of the coasts on sixteenth-century maps was often based on guesswork.",
      keywords: [["at one's disposal","elinde, emrinde"],["guesswork","tahmin"],["coast","kıyı"]],
      tip: "Sıklık zarflarını (çoğu kez, nadiren, her zaman) tek tek eşleştir."
    },
    {
      id: "ex10-te-3",
      exam: "ex10",
      type: "tr_en",
      topic: "tr_en",
      level: 3,
      stem: "Fosil kayıtları ne kadar eksik olursa olsun, kuşların küçük etçil dinozorlardan evrimleştiğine dair kanıtlar oldukça ikna edicidir.",
      options: [
        "As the fossil record is rather incomplete, the evidence that birds evolved from small carnivorous dinosaurs is not very convincing.",
        "However incomplete the fossil record may be, it is quite certain that small carnivorous dinosaurs evolved from birds.",
        "The more complete the fossil record becomes, the more convincing the evidence that birds evolved from small carnivorous dinosaurs is.",
        "No matter how convincing the evidence that birds evolved from small carnivorous dinosaurs may be, the fossil record is quite incomplete.",
        "However incomplete the fossil record may be, the evidence that birds evolved from small carnivorous dinosaurs is quite convincing."
      ],
      answer: 4,
      why: "'Ne kadar ... olursa olsun' → 'However + sıfat + özne + may be'; '-e dair kanıtlar' → 'the evidence that ...'.",
      wrong: [
        "'Ne kadar ... olursa olsun' nedene çevrilmiş ve yargı olumsuz yapılmış.",
        "Evrimin yönü ters çevrilmiş; dinozorlar kuşlardan evrimleşmiş gibi verilmiş.",
        "'-dıkça' anlamı veren orantılı bir yapı; Türkçe cümlede böyle bir artış ilişkisi yok.",
        "Yan cümle ile ana cümle yer değiştirmiş; asıl vurgu kanıtların ikna edici olmasıdır.",
        ""
      ],
      tr: "However incomplete the fossil record may be, the evidence that birds evolved from small carnivorous dinosaurs is quite convincing.",
      keywords: [["carnivorous","etçil"],["evolve from","-den evrimleşmek"],["convincing","ikna edici"]],
      tip: "However + sıfat + özne + fiil; cümlenin ana yargısı hangi taraftaysa çeviride de orada olmalı."
    },
    {
      id: "ex10-dia-1",
      exam: "ex10",
      type: "dialogue",
      topic: "dialogue",
      level: 1,
      stem: "Guide: I'm afraid the upper floors of the lighthouse are closed to visitors today.\nTourist: That's a pity. ----\nGuide: Unfortunately not. The staircase is being repaired, and the work will take at least until the end of the month.",
      options: [
        "How long has the staircase been closed to visitors?",
        "Is the ground floor closed as well today?",
        "Will they be open again by the weekend?",
        "What kind of work are you having done up there?",
        "We only wanted to take a photograph from the top."
      ],
      answer: 2,
      why: "'Unfortunately not' bir evet/hayır sorusuna verilen olumsuz cevaptır; 'at least until the end of the month' ise sorunun açılış zamanıyla ilgili olduğunu gösterir.",
      wrong: [
        "'How long' sorusuna 'Unfortunately not' diye cevap verilmez.",
        "Zemin katın kapalı olmaması iyi bir şeydir; 'Unfortunately not' ile uyuşmaz.",
        "",
        "'What' sorusu evet/hayır cevabı almaz.",
        "Bu bir soru değildir; rehberin 'not' cevabının dayanacağı bir şey kalmaz."
      ],
      tr: "Rehber: Maalesef deniz fenerinin üst katları bugün ziyaretçilere kapalı.\nTurist: Yazık. Hafta sonuna kadar yeniden açılır mı?\nRehber: Ne yazık ki hayır. Merdiven onarılıyor ve iş en az ay sonuna kadar sürecek.",
      keywords: [["lighthouse","deniz feneri"],["staircase","merdiven"],["That's a pity","Yazık"]],
      tip: "'Unfortunately not' öncesinde cevabın 'evet' olması istenen bir evet/hayır sorusu ara."
    },
    {
      id: "ex10-dia-2",
      exam: "ex10",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Zeynep: I have to give a talk in English next week, and I'm terrified.\nPaul: ----\nZeynep: I did, but hearing my own voice only made me more nervous.",
      options: [
        "Have you finished preparing all of your slides?",
        "You should watch how experienced speakers do it.",
        "Did you ask if you could speak in Turkish instead?",
        "Why don't you record yourself while you practise?",
        "How many people are expected to come to it?"
      ],
      answer: 3,
      why: "Zeynep bir şeyi denemiş ve kendi sesini duymuş; bu yalnızca ses kaydı önerisiyle uyumludur.",
      wrong: [
        "'Have you ...?' sorusuna 'I did' değil 'I have' denir; kendi sesini duymakla da ilgisi yok.",
        "Başkalarını izlemek Zeynep'in kendi sesini duyması sonucunu doğurmaz.",
        "'I did' uyar gibi görünse de 'hearing my own voice' bu soruyla ilgisizdir.",
        "",
        "'How many' sorusu sayı ister; 'I did' cevabı uymaz."
      ],
      tr: "Zeynep: Gelecek hafta İngilizce bir konuşma yapmam gerekiyor ve çok korkuyorum.\nPaul: Neden çalışırken kendini kaydetmiyorsun?\nZeynep: Kaydettim, ama kendi sesimi duymak beni yalnızca daha da gerdi.",
      keywords: [["give a talk","konuşma yapmak"],["record","kaydetmek"],["nervous","gergin"]],
      tip: "Sonraki satırdaki somut ayrıntı (own voice) boşluğun konusunu verir."
    },
    {
      id: "ex10-dia-3",
      exam: "ex10",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Editor: Your article on the city's water supply is excellent, but it's six hundred words too long.\nWriter: I was afraid you'd say that. ----\nEditor: I'd rather you didn't. The statistics are what make your argument convincing. Shorten the introduction instead.",
      options: [
        "Could you tell me which part seems the weakest to you?",
        "Has anybody checked the figures that I included in it?",
        "Do you mind if I send you the final version a day late?",
        "When exactly do you need to have the shorter version?",
        "Shall I take out the paragraph with all the figures?"
      ],
      answer: 4,
      why: "Editör öneriyi reddediyor, istatistiklerin gerekli olduğunu söylüyor ve 'instead' ile başka bölümü öneriyor; demek ki yazar sayısal paragrafı çıkarmayı önermiş.",
      wrong: [
        "'I'd rather you didn't' yazarın yapacağı bir işe itirazdır; bu soruda öyle bir iş yok.",
        "Verilerin denetlenip denetlenmediğini soruyor; 'I'd rather you didn't' cevap olmaz.",
        "'I'd rather you didn't' uyar ama ardından gelen istatistik açıklaması anlamsız kalır.",
        "'When' sorusu tarih ister; editörün cevabıyla bağdaşmaz.",
        ""
      ],
      tr: "Editör: Kentin su kaynakları hakkındaki makaleniz mükemmel, ama altı yüz kelime fazla.\nYazar: Bunu söylemenizden korkuyordum. Bütün rakamların olduğu paragrafı çıkarayım mı?\nEditör: Çıkarmamanızı tercih ederim. Savınızı ikna edici kılan istatistikler. Onun yerine girişi kısaltın.",
      keywords: [["I'd rather you didn't","yapmamanı tercih ederim"],["figures","rakamlar"],["convincing","ikna edici"]],
      tip: "'Instead' reddedilen bir öneriye işaret eder; ne reddedildi diye sor."
    },
    {
      id: "ex10-dia-4",
      exam: "ex10",
      type: "dialogue",
      topic: "dialogue",
      level: 3,
      stem: "Maya: Our town has introduced its own currency, which can only be spent in local shops.\nBurak: What's the point of money that you can't use anywhere else?\nMaya: ----\nBurak: I see. So what looks like a limitation is actually the whole idea.",
      options: [
        "You can change it for ordinary money at the town hall.",
        "Quite a few shopkeepers have refused to accept it so far.",
        "It makes sure that what people earn here is spent here.",
        "The notes were designed by a local artist who lives nearby.",
        "I asked the mayor the same thing, but he avoided the question."
      ],
      answer: 2,
      why: "Burak amacı soruyor ve sonra 'kısıtlama aslında fikrin ta kendisi' diyor; boşluk, kısıtlamanın yararını (paranın kentte kalması) açıklamalı.",
      wrong: [
        "Bozdurulabilmesi kısıtlamanın amacını açıklamaz; aksine kısıtlamayı hafifletir.",
        "Bir sorundan söz ediyor; Burak'ın 'asıl fikir buymuş' çıkarımına yol açmaz.",
        "",
        "Tasarım bilgisi 'amacı ne?' sorusuna cevap vermez.",
        "Cevapsız kalan bir sorudan sonra Burak 'Anladım' deyip sonuç çıkaramaz."
      ],
      tr: "Maya: Kasabamız yalnızca yerel dükkânlarda harcanabilen kendi para birimini çıkardı.\nBurak: Başka hiçbir yerde kullanılamayan paranın ne anlamı var?\nMaya: Burada kazanılanın burada harcanmasını sağlıyor.\nBurak: Anladım. Demek kısıtlama gibi görünen şey aslında işin özü.",
      keywords: [["currency","para birimi"],["limitation","kısıtlama"],["What's the point of","-in ne anlamı var"]],
      tip: "'So ...' ile gelen çıkarımı boşluğun özeti say ve onu doğuran cümleyi seç."
    },
    {
      id: "ex10-dia-5",
      exam: "ex10",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Oliver: Studying volcanoes must be a dangerous job.\nDr Aydın: ----\nOliver: Really? I imagined you spent most of your time climbing craters.",
      options: [
        "It is; two of my colleagues were injured last year.",
        "Yes, I'm up on one crater or another almost every day.",
        "My team is leaving for Iceland as soon as the snow melts.",
        "That's why we never go near a crater without a helmet.",
        "Not as much as you'd think; I'm usually at my desk."
      ],
      answer: 4,
      why: "'Really? I imagined ...' Oliver'ın beklentisinin boşa çıktığını gösterir; zamanının çoğunu masada geçirdiği bilgisi bunu sağlar.",
      wrong: [
        "Tehlikeyi doğruluyor; Oliver'ın şaşırıp beklentisinin tersini duyduğunu göstermesiyle çelişir.",
        "Neredeyse her gün kraterde olduğunu söyleyerek Oliver'ın hayalini doğruluyor; 'Really? I imagined ...' şaşkınlığı yersiz kalır.",
        "Tehlike yorumuna cevap vermiyor ve Oliver'ın düzeltilen beklentisini açıklamıyor.",
        "Kraterlere gittiklerini doğruluyor; Oliver'ın beklentisiyle çelişen bir şey yok.",
        ""
      ],
      tr: "Oliver: Yanardağları incelemek tehlikeli bir iş olmalı.\nDr. Aydın: Sandığın kadar değil; genellikle masamın başındayım.\nOliver: Gerçekten mi? Zamanınızın çoğunu kraterlere tırmanarak geçirdiğinizi hayal ederdim.",
      keywords: [["crater","krater"],["imagine","hayal etmek"],["climb","tırmanmak"]],
      tip: "'Really? I imagined / thought ...' öncesinde beklentiye ters bir bilgi olmalı."
    },
    {
      id: "ex10-res-1",
      exam: "ex10",
      type: "restate",
      topic: "restate",
      level: 2,
      stem: "The longer the negotiations last, the less likely the two sides are to reach an agreement.",
      options: [
        "The negotiations will last longer if the two sides are unable to reach an agreement.",
        "The two sides are unlikely to reach an agreement, so the negotiations will not last long.",
        "However long the negotiations last, the two sides will certainly fail to reach an agreement.",
        "The two sides have negotiated for so long that they no longer want to reach an agreement.",
        "The chances of an agreement between the two sides diminish as the negotiations drag on."
      ],
      answer: 4,
      why: "'The longer ..., the less likely ...' = 'as ... drag on, the chances ... diminish'. Süre uzadıkça olasılık azalır.",
      wrong: [
        "Neden-sonuç ters: Burada süreyi uzatan anlaşmazlıktır; asıl cümlede süre anlaşma olasılığını azaltıyor.",
        "Görüşmelerin kısa süreceği söylenmiyor; ilişki de orantılı değil.",
        "Azalan olasılık kesin başarısızlığa çevrilmiş; süre de önemsizleştirilmiş.",
        "Olmuş bitmiş bir durum ve isteksizlik anlatıyor; asıl cümle genel bir eğilim bildirir.",
        ""
      ],
      tr: "Görüşmeler ne kadar uzun sürerse iki tarafın anlaşmaya varma olasılığı o kadar azalır.",
      keywords: [["negotiation","görüşme, müzakere"],["diminish","azalmak"],["drag on","uzayıp gitmek"]],
      tip: "'The more ..., the less ...' yapısı 'as + cümle' ile yeniden yazılabilir."
    },
    {
      id: "ex10-res-2",
      exam: "ex10",
      type: "restate",
      topic: "restate",
      level: 3,
      stem: "The importance of clean water to public health can hardly be exaggerated.",
      options: [
        "Clean water is of the utmost importance to public health.",
        "The importance of clean water to public health has often been exaggerated.",
        "Clean water is hardly as important to public health as people tend to claim.",
        "It is hard to say exactly how important clean water is to public health.",
        "Public health is hardly affected by anything other than clean water."
      ],
      answer: 0,
      why: "'Can hardly be exaggerated' = 'ne kadar vurgulansa azdır', yani son derece önemlidir: 'of the utmost importance'.",
      wrong: [
        "",
        "'Can hardly be exaggerated' ne kadar söylense az demektir; bu seçenek abartıldığını ileri sürer.",
        "Önemi küçümsüyor; asıl cümle önemi en üst düzeyde vurguluyor.",
        "Belirsizlik bildiriyor; asıl cümlede kesin bir vurgu var.",
        "Başka etkenleri dışlıyor; asıl cümle temiz suyun tek etken olduğunu söylemez."
      ],
      tr: "Temiz suyun halk sağlığı açısından önemi ne kadar vurgulansa azdır.",
      keywords: [["exaggerate","abartmak"],["utmost","en üst düzeyde"],["public health","halk sağlığı"]],
      tip: "'Cannot be overstated / can hardly be exaggerated' küçümseme değil, en güçlü vurgudur."
    },
    {
      id: "ex10-res-3",
      exam: "ex10",
      type: "restate",
      topic: "restate",
      level: 3,
      stem: "The playwright's early works went largely unnoticed, only to be hailed as masterpieces after her death.",
      options: [
        "It was only after the playwright's death that the works she had left unfinished were discovered and celebrated as masterpieces.",
        "The playwright's early works were hailed as masterpieces when they appeared, but they have been largely forgotten since her death.",
        "Few people paid attention to the playwright's early works until after she had died, when they were celebrated as masterpieces.",
        "Although the playwright's early works are now considered masterpieces, it was her later plays that made her famous in her lifetime.",
        "The playwright died without knowing that none of her early works would ever be regarded as masterpieces."
      ],
      answer: 2,
      why: "'Went largely unnoticed' = 'few people paid attention'; 'only to be hailed ... after her death' beklenmedik sonraki gelişmeyi verir.",
      wrong: [
        "'Unnoticed' ilgi görmemek demektir; yarım kalmış ya da bulunmamış eserlerden söz edilmiyor.",
        "Sıra ters çevrilmiş; önce ilgisizlik, ölümünden sonra övgü vardı.",
        "",
        "Sonraki oyunların onu ünlü yaptığı bilgisi asıl cümlede yok.",
        "Tam tersine, bu eserler ölümünden sonra başyapıt sayıldı."
      ],
      tr: "Oyun yazarının ilk eserleri büyük ölçüde fark edilmedi, ama ölümünden sonra başyapıt diye göklere çıkarıldı.",
      keywords: [["playwright","oyun yazarı"],["go unnoticed","fark edilmemek"],["hail as","olarak övmek"]],
      tip: "'Only to + V1' amaç değil, beklenmedik bir sonuç bildirir."
    },
    {
      id: "ex10-res-4",
      exam: "ex10",
      type: "restate",
      topic: "restate",
      level: 1,
      stem: "I regret not having followed the lawyer's advice before signing the contract.",
      options: [
        "I am glad that I did what the lawyer advised before signing the contract.",
        "I wish I had done what the lawyer advised before I signed the contract.",
        "I should not have signed the contract just because the lawyer advised it.",
        "I would never have signed the contract if I had not listened to the lawyer.",
        "I am sorry to say that the lawyer refused to advise me on the contract."
      ],
      answer: 1,
      why: "'Regret not having V3' geçmişte yapılmayan bir şeye pişmanlıktır; 'I wish I had V3' ile aynı anlamı verir.",
      wrong: [
        "Öneriye uyduğunu ve memnun olduğunu söylüyor; asıl cümlede uymadığı için pişman.",
        "",
        "Avukatın imzayı önerdiğini ve öneriye uyulduğunu varsayıyor; asıl cümlede uyulmamış.",
        "Avukatı dinlediğini söylüyor; asıl cümlede dinlememiş.",
        "Avukat önerisini vermişti; reddetme bilgisi asıl cümlede yok."
      ],
      tr: "Sözleşmeyi imzalamadan önce avukatın önerisine uymadığıma pişmanım.",
      keywords: [["regret","pişman olmak"],["contract","sözleşme"],["advice","öneri"]],
      tip: "regret not having V3 = wish + had V3 = should have V3."
    },
    {
      id: "ex10-par-1",
      exam: "ex10",
      type: "paragraph",
      topic: "paragraph",
      level: 2,
      stem: "Prices ending in ninety-nine are found in shops all over the world. One explanation is that people read from left to right and give most weight to the first digit, so that 4.99 seems much closer to four than to five. ---- Customers who see such a price may also conclude that the product is on special offer. Expensive brands, by contrast, often prefer round figures precisely because they do not wish to look cheap.",
      options: [
        "The ending itself, however, seems to carry a message of its own.",
        "As a result, many shops have stopped displaying their prices altogether.",
        "Reading habits, in fact, differ considerably from one age group to another.",
        "Luxury goods were the first products to be priced in this way.",
        "For this reason, most customers find round figures harder to remember."
      ],
      answer: 0,
      why: "Sonraki cümle 'also' ile ikinci bir açıklama veriyor: Doksan dokuzla biten fiyat indirim izlenimi yaratır. Boşluk, bitişin kendi mesajını taşıdığını söyleyerek buna geçiş yapar.",
      wrong: [
        "",
        "İlk cümle bu fiyatların her yerde bulunduğunu söylüyor; fiyatların kaldırılması bununla çelişir.",
        "Yaş grupları konusu ne öncesine ne de 'special offer' çıkarımına bağlanır.",
        "Son cümle pahalı markaların yuvarlak rakamı yeğlediğini söyler; çelişki doğar.",
        "Hatırlama konusu parçada yok; sonraki 'also conclude' cümlesine de hazırlık yapmaz."
      ],
      tr: "Doksan dokuzla biten fiyatlara dünyanın her yerindeki mağazalarda rastlanır. Bir açıklamaya göre insanlar soldan sağa okur ve en çok ilk rakama ağırlık verir; böylece 4,99 beşten çok dörde yakın görünür. Ancak bitişin kendisi de ayrı bir mesaj taşıyor gibidir. Böyle bir fiyat gören müşteriler, ürünün indirimde olduğu sonucuna da varabilir. Pahalı markalar ise ucuz görünmek istemedikleri için çoğu zaman yuvarlak rakamları tercih eder.",
      keywords: [["digit","rakam"],["special offer","indirim, kampanya"],["round figure","yuvarlak rakam"]],
      tip: "'Also' ve 'by contrast' gibi sözcükler boşluğun hangi fikri başlattığını gösterir."
    },
    {
      id: "ex10-par-2",
      exam: "ex10",
      type: "paragraph",
      topic: "paragraph",
      level: 2,
      stem: "Seed banks store samples of crops so that varieties which disappear from the fields are not lost for good. One of the best-known collections is kept in a tunnel on the Arctic island of Spitsbergen, where the frozen ground would help to keep the seeds cold even if the cooling system failed. Low temperatures, however, slow down the ageing of seeds without stopping it completely. ----",
      options: [
        "From time to time, therefore, samples have to be grown and replaced with fresh seeds.",
        "In other words, frozen seeds can be stored for ever without any loss of quality.",
        "Consequently, farmers have stopped growing the varieties kept in the collection.",
        "The island was chosen, for example, because it can easily be reached by air.",
        "Nevertheless, most of the seeds stored there come from plants that grow in the Arctic."
      ],
      answer: 0,
      why: "Son cümle, tohumların yavaş da olsa yaşlandığını söylüyor; mantıklı sonuç, örneklerin arada bir yetiştirilip yenilenmesidir (therefore).",
      wrong: [
        "",
        "Bir önceki cümle yaşlanmanın tümüyle durmadığını söylüyor; doğrudan çelişir.",
        "Tohumların yaşlanması çiftçilerin ekimi bırakmasına yol açmaz.",
        "'For example' yaşlanma fikrini örneklemez; ulaşım konusu akışı bozar.",
        "Yaşlanmayla ilgisi yok; ayrıca parçada bunu destekleyen bir bilgi bulunmuyor."
      ],
      tr: "Tohum bankaları, tarlalardan kaybolan çeşitler sonsuza dek yitirilmesin diye ürün örnekleri saklar. En tanınmış koleksiyonlardan biri, soğutma sistemi bozulsa bile donmuş toprağın tohumları soğuk tutmaya yardımcı olacağı Arktik adası Spitsbergen'de bir tünelde tutulur. Ancak düşük sıcaklıklar tohumların yaşlanmasını tümüyle durdurmaz, yalnızca yavaşlatır. Bu nedenle örneklerin zaman zaman yetiştirilip taze tohumlarla değiştirilmesi gerekir.",
      keywords: [["variety","çeşit"],["for good","sonsuza dek"],["ageing","yaşlanma"],["crop","tarım ürünü"]],
      tip: "Son cümle boşsa bir önceki cümlenin pratik sonucunu ara."
    },
    {
      id: "ex10-par-3",
      exam: "ex10",
      type: "paragraph",
      topic: "paragraph",
      level: 2,
      stem: "---- In the nineteenth century, for example, British railway companies had to agree on a common time, since every town set its clocks by the local position of the sun. In 1840, the Great Western Railway adopted London time at its stations, and other companies gradually followed. Forty years later, what had begun as a convenience for travellers became the legal time throughout Great Britain.",
      options: [
        "Nineteenth-century trains were slower and far less comfortable than those of today.",
        "The position of the sun has always been the most accurate way of measuring time.",
        "Few inventions of the past two centuries have had as little effect on daily life as the train.",
        "Railway companies in Britain competed fiercely with one another for passengers.",
        "New technology sometimes forces societies to change habits that had always seemed natural."
      ],
      answer: 4,
      why: "'For example' boşlukta genel bir yargı bulunduğunu gösterir; demiryolu örneği, yeni teknolojinin yerleşik bir alışkanlığı (yerel saat) değiştirmesini örnekler.",
      wrong: [
        "Hız ve konfor parçada geçmiyor; ortak saat örneği bu cümleyi örneklemez.",
        "Parça tam tersine yerel güneş saatinin terk edilişini anlatıyor.",
        "Örnek, trenin günlük yaşamı değiştirdiğini gösteriyor; bu cümleyle çelişir.",
        "Örnekte rekabet değil, ortak bir saatte uzlaşma anlatılıyor.",
        ""
      ],
      tr: "Yeni teknoloji bazen toplumları her zaman doğal görünmüş alışkanlıkları değiştirmeye zorlar. Örneğin on dokuzuncu yüzyılda İngiliz demiryolu şirketleri ortak bir saat üzerinde anlaşmak zorunda kaldı; çünkü her kasaba saatini güneşin yerel konumuna göre ayarlıyordu. 1840'ta Great Western Railway istasyonlarında Londra saatini benimsedi, diğer şirketler de zamanla onu izledi. Kırk yıl sonra, yolcular için bir kolaylık olarak başlayan şey tüm Büyük Britanya'da yasal saat oldu.",
      keywords: [["adopt","benimsemek"],["convenience","kolaylık"],["legal","yasal"]],
      tip: "İlk cümle boş ve ardından 'for example' geliyorsa örneğin genellemesini ara."
    },
    {
      id: "ex10-par-4",
      exam: "ex10",
      type: "paragraph",
      topic: "paragraph",
      level: 3,
      stem: "For a long time, Western scientists recognised only four basic tastes: sweet, sour, salty and bitter. In 1908, the Japanese chemist Kikunae Ikeda identified the substance behind the savoury flavour of seaweed broth and proposed it as a fifth basic taste, which he called umami. ---- Only in the early 2000s, when receptors for umami were found on the human tongue, did most of the remaining doubts disappear.",
      options: [
        "Researchers in other countries were quick to accept the evidence he presented.",
        "He therefore concluded that seaweed has no distinctive taste of its own.",
        "Outside Japan, however, his proposal met with little acceptance for decades.",
        "It was the first of the four basic tastes to be described scientifically.",
        "Sweet and salty foods, on the other hand, are enjoyed in nearly every culture."
      ],
      answer: 2,
      why: "Son cümle kuşkuların ancak 2000'lerin başında kaybolduğunu söylüyor; boşluk bu uzun kuşku dönemini vermeli.",
      wrong: [
        "Hemen kabul edilseydi 2000'lere kadar süren kuşkulardan söz edilmezdi.",
        "Yosun suyundaki lezzeti tanımlayan kişinin bu sonuca varması çelişkidir.",
        "",
        "Umami beşinci tat olarak önerildi; dört temel tattan biri değildir.",
        "Tatlı ve tuzlu yiyeceklerin sevilmesi, umaminin kabul sürecine bağlanmaz."
      ],
      tr: "Batılı bilim insanları uzun süre yalnızca dört temel tat tanıdı: tatlı, ekşi, tuzlu ve acı. 1908'de Japon kimyager Kikunae Ikeda, deniz yosunu suyunun lezzetinin ardındaki maddeyi belirledi ve bunu umami adını verdiği beşinci temel tat olarak önerdi. Ancak önerisi Japonya dışında onlarca yıl pek kabul görmedi. Geriye kalan kuşkuların çoğu ancak 2000'lerin başında, insan dilinde umami reseptörleri bulununca ortadan kalktı.",
      keywords: [["broth","et/sebze suyu"],["savoury","tuzlu-lezzetli"],["receptor","reseptör, alıcı"]],
      tip: "'Remaining doubts' gibi belirli ifadeler, daha önce sözü edilmiş bir fikre dayanır; boşluk o fikri vermeli."
    },
    {
      id: "ex10-irr-1",
      exam: "ex10",
      type: "irrelevant",
      topic: "irrelevant",
      level: 1,
      stem: "(I) Lightning heats the air around it to a temperature several times higher than that of the Sun's surface. (II) This sudden heating makes the air expand explosively, producing the sound that we know as thunder. (III) Many people suffer from a fear of thunderstorms that began in their childhood. (IV) Because light travels far faster than sound, we see the flash before we hear the thunder. (V) The distance of a storm can therefore be estimated by counting the seconds between the two.",
      options: ["I","II","III","IV","V"],
      answer: 2,
      why: "Paragraf şimşek ve gök gürültüsünün fiziğini anlatıyor; insanların fırtına korkusu psikolojik bir konudur ve akışı bozar.",
      wrong: [
        "Şimşeğin havayı ısıtmasıyla konuyu başlatır; II. cümledeki 'this sudden heating' buna gönderme yapar.",
        "Gök gürültüsünün fiziksel nedenini açıklar; ana konunun merkezindedir.",
        "",
        "Işık ve ses hızını karşılaştırarak V. cümledeki hesabın temelini kurar.",
        "'Therefore' ile IV. cümledeki hız farkından sonuç çıkarır."
      ],
      tr: "(I) Şimşek, çevresindeki havayı Güneş yüzeyinden birkaç kat daha yüksek bir sıcaklığa kadar ısıtır. (II) Bu ani ısınma havanın patlarcasına genleşmesine yol açar ve gök gürültüsü olarak bildiğimiz sesi üretir. (III) Birçok insan çocuklukta başlayan bir fırtına korkusu yaşar. (IV) Işık sesten çok daha hızlı yayıldığı için parıltıyı gök gürültüsünü duymadan önce görürüz. (V) Bu nedenle bir fırtınanın uzaklığı, ikisi arasındaki saniyeler sayılarak tahmin edilebilir.",
      keywords: [["expand","genleşmek"],["thunder","gök gürültüsü"],["flash","parıltı"]],
      tip: "Bilimsel süreç anlatan paragrafta duygu ya da toplum konusuna kayan cümleyi ara."
    },
    {
      id: "ex10-irr-2",
      exam: "ex10",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) Braille is a system of raised dots that enables blind people to read with their fingertips. (II) Its inventor, Louis Braille, lost his sight as a small child and was still a teenager when he devised it. (III) He drew his inspiration from a code of raised symbols that had been intended for soldiers reading messages in the dark. (IV) Cataracts, one of the most common causes of blindness, can usually be treated by surgery. (V) Braille reduced this code to cells of no more than six dots, so that a whole character could be felt with a single touch.",
      options: ["I","II","III","IV","V"],
      answer: 3,
      why: "Paragraf Braille alfabesinin doğuşunu anlatıyor; kataraktın ameliyatla tedavisi körlükle ilgili ama başka bir (tıbbi) konudur. Ayrıca 'this code' III. cümleye bağlanır.",
      wrong: [
        "Konuyu tanıtır; Braille alfabesinin ne olduğunu söyler.",
        "'Its inventor' ile I. cümledeki sisteme bağlanır ve mucidi tanıtır.",
        "Sistemin esin kaynağını verir; V. cümledeki 'this code' buraya gönderme yapar.",
        "",
        "III. cümledeki kodun nasıl sadeleştirildiğini anlatır ve öyküyü tamamlar."
      ],
      tr: "(I) Braille, görme engellilerin parmak uçlarıyla okumasını sağlayan kabartma noktalardan oluşan bir sistemdir. (II) Mucidi Louis Braille, küçük bir çocukken görme yetisini kaybetti ve sistemi tasarladığında henüz ergenlik çağındaydı. (III) Karanlıkta mesaj okuyan askerler için düşünülmüş kabartma simgelerden oluşan bir koddan esinlendi. (IV) Körlüğün en yaygın nedenlerinden biri olan katarakt genellikle ameliyatla tedavi edilebilir. (V) Braille bu kodu en çok altı noktalı hücrelere indirgedi; böylece bir karakterin tamamı tek dokunuşla hissedilebiliyordu.",
      keywords: [["raised dot","kabartma nokta"],["devise","tasarlamak"],["inspiration","esin"]],
      tip: "'This code' gibi gönderimleri izle; araya girip zinciri koparan cümle ilgisizdir."
    },
    {
      id: "ex10-irr-3",
      exam: "ex10",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) For much of history, salt was among the most valuable goods in trade because it kept food from spoiling. (II) Doctors today advise adults to limit their daily salt intake in order to protect their hearts. (III) Whole towns grew rich by producing it or by controlling the routes along which it was carried. (IV) Rulers, too, were quick to see its value and imposed taxes on it. (V) In France, resentment of the salt tax known as the gabelle was among the grievances that led up to the Revolution.",
      options: ["I","II","III","IV","V"],
      answer: 1,
      why: "Paragraf tuzun tarihteki ekonomik ve siyasal önemini anlatıyor; günümüz doktorlarının tuz tüketimi önerisi sağlık konusudur ve zamanı da bugüne kaydırır.",
      wrong: [
        "Tuzun tarihteki ekonomik değerini söyleyerek konuyu kurar.",
        "",
        "Tuzun değerinin kentleri nasıl zenginleştirdiğini anlatır; I. cümleyi geliştirir.",
        "'Rulers, too' ile tuzdan kazanç sağlayanlara yöneticileri ekler.",
        "Tuz vergisine tarihsel bir örnek verir; IV. cümleyi somutlaştırır."
      ],
      tr: "(I) Tarihin büyük bölümünde tuz, yiyeceklerin bozulmasını önlediği için ticaretin en değerli mallarındandı. (II) Bugün doktorlar yetişkinlere kalplerini korumak için günlük tuz tüketimini sınırlamalarını öneriyor. (III) Koca kentler onu üreterek ya da taşındığı yolları denetleyerek zenginleşti. (IV) Yöneticiler de değerini çabuk fark etti ve ona vergi koydu. (V) Fransa'da gabelle adıyla bilinen tuz vergisine duyulan öfke, Devrim'e giden süreçteki şikâyetler arasındaydı.",
      keywords: [["spoil","bozulmak"],["impose a tax","vergi koymak"],["grievance","şikâyet"]],
      tip: "Geçmişi anlatan paragrafta birden 'today' diyen cümleye dikkat et."
    },
    {
      id: "ex10-irr-4",
      exam: "ex10",
      type: "irrelevant",
      topic: "irrelevant",
      level: 3,
      stem: "(I) A lichen is not a single organism but a partnership between a fungus and an alga or a cyanobacterium. (II) The fungus provides shelter and holds water, while its partner produces sugar by means of photosynthesis. (III) This cooperation allows lichens to survive on bare rock, where few other organisms could establish themselves. (IV) Having no roots, they absorb what they need directly from rain and air, which makes many of them highly sensitive to pollution. (V) In large cities, most air pollution is caused by traffic, heating and industry.",
      options: ["I","II","III","IV","V"],
      answer: 4,
      why: "Paragraf likenlerin yapısını ve yaşam biçimini anlatıyor; son cümle likenlerden hiç söz etmeden kent hava kirliliğinin kaynaklarına geçiyor.",
      wrong: [
        "Likenin ne olduğunu tanımlayarak konuyu başlatır.",
        "I. cümledeki ortaklığın nasıl işlediğini açıklar.",
        "'This cooperation' ile II. cümleye bağlanır ve ortaklığın sonucunu verir.",
        "'They' likenlere gönderme yapar; beslenme biçimlerini ve duyarlılıklarını anlatır.",
        ""
      ],
      tr: "(I) Liken tek bir organizma değil, bir mantar ile bir alg ya da siyanobakteri arasındaki ortaklıktır. (II) Mantar barınak sağlar ve su tutar; ortağı ise fotosentez yoluyla şeker üretir. (III) Bu iş birliği, likenlerin pek az başka organizmanın tutunabileceği çıplak kayalar üzerinde yaşamasını sağlar. (IV) Kökleri olmadığı için ihtiyaç duyduklarını doğrudan yağmurdan ve havadan alırlar; bu da birçoğunu kirliliğe karşı çok duyarlı kılar. (V) Büyük kentlerde hava kirliliğinin çoğu trafikten, ısınmadan ve sanayiden kaynaklanır.",
      keywords: [["lichen","liken"],["fungus","mantar"],["sensitive to","-e duyarlı"]],
      tip: "Bir önceki cümledeki tek bir sözcüğe (pollution) takılıp ana konuyu bırakan cümle tipik çeldiricidir."
    },
    {
      id: "ex10-irr-5",
      exam: "ex10",
      type: "irrelevant",
      topic: "irrelevant",
      level: 3,
      stem: "(I) The 'spotlight effect' is the tendency to overestimate how much other people notice about us. (II) In one experiment, students who had to enter a room in an embarrassing T-shirt guessed that nearly half of those present would remember it. (III) In fact, only about a quarter were able to say what had been on it. (IV) T-shirts with printed pictures had been popular among students for several decades by that time. (V) The gap seems to arise because we are so absorbed in our own experience that we forget others are absorbed in theirs.",
      options: ["I","II","III","IV","V"],
      answer: 3,
      why: "Paragraf spot ışığı etkisini ve ona dair deneyi anlatıyor; baskılı tişörtlerin yaygınlığı moda tarihiyle ilgilidir ve tahmin-sonuç-açıklama zincirini koparır.",
      wrong: [
        "Kavramı tanımlar; paragrafın konu cümlesidir.",
        "Kavramı sınayan deneyi ve öğrencilerin tahminini verir.",
        "'In fact' ile tahmini gerçek sonuçla karşılaştırır.",
        "",
        "'The gap' II. ve III. cümlelerdeki tahmin ile gerçek arasındaki farka gönderme yapar ve nedeni açıklar."
      ],
      tr: "(I) 'Spot ışığı etkisi', başkalarının bizde ne kadar çok şey fark ettiğini abartma eğilimidir. (II) Bir deneyde, utandırıcı bir tişörtle bir odaya girmek zorunda kalan öğrenciler, oradakilerin neredeyse yarısının tişörtü hatırlayacağını tahmin etti. (III) Aslında yalnızca yaklaşık dörtte biri üzerinde ne olduğunu söyleyebildi. (IV) Baskılı tişörtler o sırada onlarca yıldır öğrenciler arasında popülerdi. (V) Bu fark, kendi deneyimimize öylesine dalmış olmamızdan kaynaklanıyor gibidir ki başkalarının da kendilerininkine daldığını unuturuz.",
      keywords: [["overestimate","olduğundan fazla tahmin etmek"],["embarrassing","utandırıcı"],["absorbed in","-e dalmış"]],
      tip: "Deney paragrafında sıra genellikle iddia → deney → sonuç → açıklamadır; bu zincire girmeyen cümleyi ele."
    }
  ]);
  D.passages = (D.passages || []).concat([
    {
      id: "ex10-cl-1",
      exam: "ex10",
      type: "cloze",
      topic: "cloze",
      level: 2,
      title: "The Pollution We Hear",
      field: "çevre",
      text: "Noise is often regarded as a mere nuisance, yet a growing body of evidence suggests that long-term exposure to it can (1)---- serious harm to human health. People who live close to airports or busy roads are more likely than others to suffer (2)---- high blood pressure and heart disease, even after differences in income and lifestyle have been taken into account. The explanation lies partly in the way the body reacts to sound. Loud noise triggers the release of stress hormones, and it does so (3)---- the listener is asleep and has no memory of being disturbed. Wildlife is affected as well. In waters crowded with ships, some whales have been found to call more loudly in order to (4)----, which costs them additional energy. Fortunately, noise, unlike many other pollutants, leaves no residue: once its source (5)----, the problem disappears.",
      tr: "Gürültü çoğu zaman yalnızca bir rahatsızlık olarak görülür; oysa giderek artan kanıtlar, gürültüye uzun süre maruz kalmanın insan sağlığına ciddi zarar verebileceğini düşündürüyor. Havalimanlarına ya da işlek yollara yakın yaşayanlar, gelir ve yaşam tarzı farkları hesaba katıldıktan sonra bile, yüksek tansiyon ve kalp hastalığından diğerlerine göre daha sık muzdarip oluyor. Bunun açıklaması kısmen vücudun sese verdiği tepkide yatıyor. Yüksek ses stres hormonlarının salgılanmasını tetikler ve bunu, dinleyen kişi uyurken ve rahatsız edildiğini hiç hatırlamazken bile yapar. Yaban hayatı da bundan etkilenir. Gemilerin yoğun olduğu sularda bazı balinaların duyulabilmek için daha yüksek sesle çağrı yaptığı saptanmıştır; bu da onlara fazladan enerjiye mal olur. Neyse ki gürültü, birçok başka kirleticinin aksine, kalıntı bırakmaz: Kaynağı ortadan kaldırıldığında sorun da kaybolur.",
      glossary: [["nuisance","rahatsızlık, baş belası"],["exposure","maruz kalma"],["take into account","hesaba katmak"],["trigger","tetiklemek"],["release","salgılanma"],["disturb","rahatsız etmek"],["pollutant","kirletici"],["residue","kalıntı"]],
      questions: [
        {
          id: "ex10-cl-1-1",
          type: "cloze",
          topic: "collocations",
          level: 1,
          stem: "(1)",
          options: ["make","take","do","hold","commit"],
          answer: 2,
          why: "'Do harm to' (-e zarar vermek) yerleşik eşdizimdir.",
          wrong: [
            "'Make harm' denmez; 'harm' ismi 'do' ya da 'cause' ile eşdizim kurar.",
            "'Take harm' bu anlamda kullanılmaz ve yönü tersine çevirir.",
            "",
            "'Hold' ile 'harm' arasında yerleşik bir eşdizim yoktur.",
            "'Commit' suç ya da hata ile kullanılır (commit a crime), 'harm to' ile kullanılmaz."
          ],
          tr: "Uzun süre maruz kalmak insan sağlığına ciddi zarar verebilir.",
          keywords: [["do harm to","zarar vermek"],["exposure to","-e maruz kalma"]],
          tip: "do harm / damage / good; make a mistake / an effort; commit a crime."
        },
        {
          id: "ex10-cl-1-2",
          type: "cloze",
          topic: "prepositions",
          level: 1,
          stem: "(2)",
          options: ["for","by","against","from","over"],
          answer: 3,
          why: "Hastalıklarla 'suffer from' (-den muzdarip olmak) kullanılır.",
          wrong: [
            "'Suffer for' bir şeyin bedelini ödemek demektir; hastalıkla bu anlamda kullanılmaz.",
            "'Suffer by' hastalık adıyla kullanılmaz; bu fiilin kalıbı değildir.",
            "'Suffer against' diye bir kalıp yoktur; 'against' korunma bildiren fiillerle gelir.",
            "",
            "'Suffer over' hastalıktan muzdarip olmayı anlatmaz."
          ],
          tr: "Yüksek tansiyon ve kalp hastalığından muzdarip olma olasılıkları daha yüksektir.",
          keywords: [["suffer from","-den muzdarip olmak"],["blood pressure","tansiyon"]],
          tip: "Suffer from, recover from, die of/from kalıplarını birlikte ezberle."
        },
        {
          id: "ex10-cl-1-3",
          type: "cloze",
          topic: "conjunctions",
          level: 2,
          stem: "(3)",
          options: ["so that","even when","as if","lest","whereas"],
          answer: 1,
          why: "Kişinin uyuması ve hiçbir şey hatırlamaması beklenmedik bir koşuldur; 'even when' (-ken bile) bunu verir.",
          wrong: [
            "Amaç bildirir; ses, kişi uyusun diye hormon salgılatmaz.",
            "",
            "'-miş gibi' gerçek olmayan bir benzetme kurar; burada gerçek bir durum anlatılıyor.",
            "'-mesin diye' bir önlem bildirir; gürültünün böyle bir amacı olamaz.",
            "İki farklı durumu karşılaştırır; burada tek bir durumun beklenmedik koşulu veriliyor."
          ],
          tr: "Yüksek ses bunu, dinleyen uyurken bile yapar.",
          keywords: [["even when","-ken bile"],["trigger","tetiklemek"]],
          tip: "Beklentiye aykırı koşulda 'even when / even if' ara."
        },
        {
          id: "ex10-cl-1-4",
          type: "cloze",
          topic: "passive",
          level: 2,
          stem: "(4)",
          options: ["have heard","being heard","be heard","having heard","hearing"],
          answer: 2,
          why: "'In order to' + yalın fiil; balinalar sesin başkalarınca duyulmasını ister, bu yüzden edilgen 'be heard' gerekir.",
          wrong: [
            "Etken ve tamamlanmış bir eylemdir; nesnesi de yoktur, amaç anlamı vermez.",
            "'In order to' ardından yalın fiil gelir, V-ing gelmez.",
            "",
            "Perfect participle 'in order to'dan sonra kullanılamaz.",
            "'In order to' V-ing ile devam etmez; ayrıca anlam etken olur."
          ],
          tr: "Bazı balinalar duyulabilmek için daha yüksek sesle çağrı yapar.",
          keywords: [["in order to","-mek için"],["call","çağrı yapmak"]],
          tip: "Edilgen mastar: to be V3. Özne işi yapan mı etkilenen mi, sor."
        },
        {
          id: "ex10-cl-1-5",
          type: "cloze",
          topic: "tenses",
          level: 2,
          stem: "(5)",
          options: ["had been removed","has been removed","will be removed","was removed","would be removed"],
          answer: 1,
          why: "'Once' zaman yan cümlesinde, ana cümle geniş zamansa present simple ya da present perfect kullanılır; edilgen anlam da gerekir.",
          wrong: [
            "Past perfect geçmiş bağlam ister; ana cümle geniş zamandadır (disappears).",
            "",
            "'Once' zaman bağlacından sonra 'will' kullanılmaz.",
            "Geçmişte tek bir olaya işaret eder; genel geçer 'disappears' ile uyuşmaz.",
            "'Would' varsayım bildirir; zaman yan cümlesinde ve bu genel gerçekte yeri yoktur."
          ],
          tr: "Kaynağı ortadan kaldırıldığında sorun kaybolur.",
          keywords: [["once","-ir -mez, -ınca"],["remove","ortadan kaldırmak"]],
          tip: "Once / when / after + present perfect → ana cümle present ya da future."
        }
      ]
    },
    {
      id: "ex10-cl-2",
      exam: "ex10",
      type: "cloze",
      topic: "cloze",
      level: 2,
      title: "How Old Is It?",
      field: "tarih",
      text: "Until the middle of the twentieth century, archaeologists had few means of telling how old an object was. They could work out that one layer of soil was older than (1)----, but such relative dating said little about actual ages in years. The situation changed when the chemist Willard Libby and his colleagues (2)---- radiocarbon dating in the late 1940s. The method is based on the fact that living things constantly take in carbon; when they die, the radioactive form of this element continues to decay at a known (3)---- without being replaced. By measuring how much of it remains, scientists can estimate (4)---- an organism died. The technique has its limits, (5)----: it cannot be applied directly to stone, nor is it reliable for remains more than about 50,000 years old. In addition, its results have to be corrected with the help of other records, such as tree rings.",
      tr: "Yirminci yüzyılın ortalarına kadar arkeologların bir nesnenin kaç yaşında olduğunu anlamak için pek az aracı vardı. Bir toprak katmanının bir başkasından daha eski olduğunu saptayabiliyorlardı, ancak bu tür göreli tarihleme, yıl olarak gerçek yaş hakkında pek bir şey söylemiyordu. Durum, kimyager Willard Libby ve meslektaşları 1940'ların sonunda radyokarbon tarihlemeyi geliştirince değişti. Yöntem, canlıların sürekli karbon alması gerçeğine dayanır; öldüklerinde bu elementin radyoaktif biçimi, yerine yenisi konmadan bilinen bir hızla bozunmayı sürdürür. Bilim insanları geriye ne kadar kaldığını ölçerek bir organizmanın ne zaman öldüğünü tahmin edebilir. Ancak tekniğin sınırları vardır: Taşa doğrudan uygulanamaz, yaklaşık 50.000 yıldan eski kalıntılar için de güvenilir değildir. Ayrıca sonuçlarının, ağaç halkaları gibi başka kayıtların yardımıyla düzeltilmesi gerekir.",
      glossary: [["means","araç, yol"],["layer","katman"],["relative","göreli"],["decay","bozunmak"],["remains","kalıntılar"],["reliable","güvenilir"],["apply to","-e uygulamak"],["tree ring","ağaç halkası"]],
      questions: [
        {
          id: "ex10-cl-2-1",
          type: "cloze",
          topic: "pronouns_quant",
          level: 2,
          stem: "(1)",
          options: ["other","each other","one another","another","themselves"],
          answer: 3,
          why: "'One ... another' eşlemesi: Bir katman, bir başkasından (another layer) daha eskidir.",
          wrong: [
            "Tek başına tekil zamir olamaz; ardından isim ister.",
            "'Birbiri' karşılıklılık bildirir; tekil özne (one layer) ile kullanılamaz.",
            "Bu da karşılıklı eylem için kullanılır ve çoğul özne ister.",
            "",
            "Dönüşlü zamirdir ve çoğuldur; tekil 'one layer' ile karşılaştırma kurmaz."
          ],
          tr: "Bir toprak katmanının bir başkasından daha eski olduğunu saptayabiliyorlardı.",
          keywords: [["one ... another","biri ... bir diğeri"],["layer","katman"]],
          tip: "Tekil 'one' karşısında belirsiz tekil için 'another' gelir."
        },
        {
          id: "ex10-cl-2-2",
          type: "cloze",
          topic: "tenses",
          level: 1,
          stem: "(2)",
          options: ["have developed","developed","were developed","develop","would develop"],
          answer: 1,
          why: "'In the late 1940s' ve 'changed' past simple gerektirir; nesne (radiocarbon dating) olduğu için etken çatı kullanılır.",
          wrong: [
            "'In the late 1940s' belirli geçmiş zamandır; present perfect ile kullanılmaz.",
            "",
            "Edilgendir; oysa bilim insanları işi yapandır ve ardından nesne gelmiştir.",
            "Geniş zamandır; geçmişte tek seferlik bir olay anlatılıyor.",
            "Geçmişteki gelecek/varsayım bildirir; 'when' yan cümlesinde gerçekleşmiş olayla uyuşmaz."
          ],
          tr: "Durum, Libby ve meslektaşları 1940'ların sonunda radyokarbon tarihlemeyi geliştirince değişti.",
          keywords: [["develop","geliştirmek"],["colleague","meslektaş"]],
          tip: "Kesin tarih → past simple; nesne varsa etken."
        },
        {
          id: "ex10-cl-2-3",
          type: "cloze",
          topic: "academic_vocab",
          level: 2,
          stem: "(3)",
          options: ["rank","rate","amount","scale","extent"],
          answer: 1,
          why: "'At a known rate' (bilinen bir hızla) bozunma için yerleşik ifadedir.",
          wrong: [
            "'Rütbe, sıra' demektir; bir sürecin hızını anlatmaz.",
            "",
            "'Miktar' sayılamayan bir nicelik verir; 'decay at an amount' denmez.",
            "'Ölçek' büyüklük düzeyi bildirir; bozunmanın hızını karşılamaz.",
            "'Derece, kapsam' 'to' edatıyla kullanılır (to an extent), 'at' ile değil."
          ],
          tr: "Bu elementin radyoaktif biçimi bilinen bir hızla bozunur.",
          keywords: [["at a rate","bir hızla"],["decay","bozunmak"]],
          tip: "Edat-isim çiftleri: at a rate/speed, to an extent/degree, on a scale."
        },
        {
          id: "ex10-cl-2-4",
          type: "cloze",
          topic: "noun_clauses",
          level: 1,
          stem: "(4)",
          options: ["when","whose","which","what","whom"],
          answer: 0,
          why: "'Estimate' fiilinin nesnesi olan isim cümleciği tam bir cümledir (an organism died); ölüm zamanını soran 'when' gerekir.",
          wrong: [
            "",
            "Sahiplik bildirir ve ardından artikelsiz isim ister; 'whose an organism' olmaz.",
            "Yan cümlede eksik öğe yoktur; 'which' özne ya da nesne konumunda açıkta kalır.",
            "'Die' geçişsizdir; 'what' için nesne ya da edat boşluğu bulunmaz.",
            "Kişi nesnesi yerine geçer; yan cümlede böyle bir boşluk yoktur."
          ],
          tr: "Bilim insanları bir organizmanın ne zaman öldüğünü tahmin edebilir.",
          keywords: [["estimate","tahmin etmek"],["organism","organizma"]],
          tip: "Yan cümlede eksik öğe yoksa when / where / how / whether düşün."
        },
        {
          id: "ex10-cl-2-5",
          type: "cloze",
          topic: "conjunctions",
          level: 2,
          stem: "(5)",
          options: ["however","likewise","otherwise","hence","instead"],
          answer: 0,
          why: "Önce yöntemin neler sağladığı, ardından sınırları anlatılıyor; bu karşıtlığı 'however' verir.",
          wrong: [
            "",
            "'Benzer şekilde' aynı yönde bir fikir ekler; burada övgüden sınırlılığa geçiliyor.",
            "'Aksi takdirde' koşul bildirir; önceki cümleyle böyle bir ilişki yok.",
            "'Bu nedenle' sonuç bildirir; sınırlar, yöntemin işe yaramasının sonucu değildir.",
            "'Onun yerine' bir seçeneğin yerine ötekini koyar; burada yer değiştirme yok."
          ],
          tr: "Ancak tekniğin sınırları vardır.",
          keywords: [["however","ancak"],["limit","sınır"]],
          tip: "Cümle ortasında virgülle ayrılan geçiş sözcüklerinde önceki cümlenin olumlu/olumsuz yönünü karşılaştır."
        }
      ]
    },
    {
      id: "ex10-rd-1",
      exam: "ex10",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "Gardening beneath the Waves",
      field: "çevre",
      text: "Coral reefs occupy only a tiny fraction of the seabed, yet they shelter roughly a quarter of all known marine species and protect many coastlines from storm waves. In recent decades, however, repeated marine heatwaves have caused corals to expel the microscopic algae that supply most of their food. If the water does not cool down soon enough, the whitened colonies starve.\n\nIn response, conservationists in dozens of countries have begun to restore damaged reefs by hand. The most common technique resembles gardening: fragments of healthy coral are grown on underwater frames and, after some months, attached to the reef. Such projects have produced encouraging pictures, and in some places fish have returned within a few years. Critics point out, though, that most projects cover an area smaller than a football pitch and are monitored for less than two years, so little is known about their lasting effects. Worse still, the fragments often come from a few parent colonies. Since pieces of the same colony are genetically identical, they tend to succumb to the same heatwave at the same time.\n\nResearchers are now trying to overcome this weakness. Some collect eggs and sperm during the few nights a year when many corals reproduce, in order to raise genetically varied young; others select colonies that have survived past heatwaves. Few of these scientists, however, would claim that planting corals can take the place of cutting greenhouse gas emissions. What restoration can do, in their view, is buy time, keeping certain reefs alive until the oceans stop warming. To present it as anything more would be to treat the symptom while ignoring the disease.",
      tr: "Mercan resifleri deniz tabanının yalnızca çok küçük bir bölümünü kaplar; buna karşın bilinen tüm deniz türlerinin yaklaşık dörtte birini barındırır ve birçok kıyıyı fırtına dalgalarından korur. Ancak son on yıllarda yinelenen deniz sıcak dalgaları, mercanların besinlerinin çoğunu sağlayan mikroskobik algleri dışarı atmasına yol açtı. Su yeterince çabuk soğumazsa beyazlamış koloniler açlıktan ölür.\n\nBuna karşılık onlarca ülkede doğa korumacılar hasarlı resifleri elle onarmaya başladı. En yaygın teknik bahçeciliğe benzer: Sağlıklı mercan parçaları su altındaki çerçevelerde büyütülür ve birkaç ay sonra resife tutturulur. Bu tür projeler umut verici görüntüler ortaya koydu; bazı yerlerde balıklar birkaç yıl içinde geri döndü. Ne var ki eleştirmenler, projelerin çoğunun bir futbol sahasından küçük bir alanı kapladığına ve iki yıldan kısa süre izlendiğine, dolayısıyla kalıcı etkileri hakkında pek az şey bilindiğine dikkat çekiyor. Daha da kötüsü, parçalar çoğu kez birkaç ana koloniden geliyor. Aynı koloninin parçaları genetik olarak özdeş olduğundan, aynı sıcak dalgasına aynı anda yenik düşme eğilimindedirler.\n\nAraştırmacılar şimdi bu zayıflığı aşmaya çalışıyor. Bazıları, genetik açıdan çeşitli yavrular yetiştirmek için yılda birçok mercanın ürediği birkaç gecede yumurta ve sperm topluyor; bazıları ise geçmiş sıcak dalgalarından sağ çıkmış kolonileri seçiyor. Ancak bu bilim insanlarının pek azı, mercan dikmenin sera gazı salımlarını azaltmanın yerini tutabileceğini iddia eder. Onlara göre restorasyonun yapabileceği şey zaman kazandırmak, yani okyanusların ısınması durana kadar belirli resifleri hayatta tutmaktır. Onu bundan fazlası gibi sunmak, hastalığı görmezden gelip belirtiyi tedavi etmek olur.",
      glossary: [["reef","resif"],["expel","dışarı atmak"],["starve","açlıktan ölmek"],["fragment","parça"],["conservationist","doğa korumacı"],["succumb to","-e yenik düşmek"],["genetically identical","genetik olarak özdeş"],["emission","salım"],["symptom","belirti"]],
      questions: [
        {
          id: "ex10-rd-1-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "According to the passage, corals that have turned white may die because they ----.",
          options: [
            "are attacked by algae that thrive in warm water",
            "are broken into pieces by powerful storm waves",
            "no longer have the organisms that feed them",
            "have to compete with fish for the food they need",
            "cannot reproduce once the water has cooled down"
          ],
          answer: 2,
          why: "İlk paragraf: Mercanlar besinlerinin çoğunu sağlayan algleri dışarı atıyor ve su soğumazsa açlıktan ölüyor (starve).",
          wrong: [
            "Algler saldırgan değildir; mercanlara besin sağlar ve dışarı atılır.",
            "Fırtına dalgaları yalnızca resiflerin kıyıları koruması bağlamında geçer.",
            "",
            "Balıklarla besin rekabetinden söz edilmiyor.",
            "Suyun soğuması kurtarıcı bir durumdur; üreme sorunu olarak verilmemiştir."
          ],
          tr: "Parçaya göre beyazlamış mercanlar, kendilerini besleyen organizmaları artık barındırmadıkları için ölebilir.",
          keywords: [["expel","dışarı atmak"],["starve","açlıktan ölmek"]],
          tip: "Detay sorusunda doğru seçenek metindeki ifadeyi başka sözcüklerle verir (supply food → feed)."
        },
        {
          id: "ex10-rd-1-2",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "It can be inferred from the passage that a reef restored with fragments from only a few parent colonies ----.",
          options: [
            "is likely to attract fewer fish than a natural reef",
            "will adapt to rising temperatures within a few years",
            "needs to be monitored for no more than two years",
            "could be lost almost entirely in a single heatwave",
            "grows more slowly than one raised from eggs and sperm"
          ],
          answer: 3,
          why: "Aynı koloniden gelen parçaların 'genetically identical' olduğu ve 'the same heatwave at the same time' yenik düştüğü bilgisinden, tek bir sıcak dalgasının neredeyse hepsini yok edebileceği çıkar.",
          wrong: [
            "Balıkların dönüşü genetik kökenle ilişkilendirilmiyor; böyle bir kıyaslama yok.",
            "Metin tersini söylüyor; bu parçalar aynı sıcak dalgasına yenik düşer.",
            "İki yıldan kısa izleme bir eksiklik olarak eleştiriliyor, yeterli görülmüyor.",
            "",
            "Büyüme hızları karşılaştırılmıyor; fark genetik çeşitliliktedir."
          ],
          tr: "Parçadan, yalnızca birkaç ana koloniden alınan parçalarla onarılan bir resifin tek bir sıcak dalgasında neredeyse tümüyle yitirilebileceği çıkarılabilir.",
          keywords: [["succumb to","-e yenik düşmek"],["parent colony","ana koloni"]],
          tip: "Çıkarım sorusunda metindeki eğilimi (tend to) somut bir duruma uygula, yeni bilgi ekleme."
        },
        {
          id: "ex10-rd-1-3",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The expression 'buy time' in the last paragraph means that restoration can ----.",
          options: [
            "speed up the natural growth of damaged reefs",
            "raise the money needed to protect the oceans",
            "save scientists the trouble of long observation",
            "bring reefs back to the state they were in before",
            "postpone a loss until its real cause is dealt with"
          ],
          answer: 4,
          why: "Deyimden hemen sonra açıklaması var: 'keeping certain reefs alive until the oceans stop warming', yani asıl sorun çözülene kadar kaybı ertelemek.",
          wrong: [
            "Büyümeyi hızlandırmaktan değil, resifleri hayatta tutmaktan söz ediliyor.",
            "'Buy' burada mecazdır; para toplamakla ilgisi yoktur.",
            "Uzun gözlemin eksikliği eleştiriliyor; bu deyimle ilişkisi yok.",
            "Eski hâle döndürme iddiası yok; yalnızca bazı resifler ayakta tutulabilir.",
            ""
          ],
          tr: "Son paragraftaki 'zaman kazandırmak' ifadesi, restorasyonun gerçek neden ele alınana kadar bir kaybı erteleyebileceği anlamına gelir.",
          keywords: [["buy time","zaman kazanmak"],["postpone","ertelemek"]],
          tip: "Deyimin hemen ardından gelen V-ing'li bölüm çoğu zaman onun açıklamasıdır."
        },
        {
          id: "ex10-rd-1-4",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The author's attitude towards coral restoration can best be described as ----.",
          options: [
            "enthusiastic and free of any doubt",
            "supportive but aware of its limits",
            "hostile to the scientists involved",
            "indifferent to what becomes of reefs",
            "confident that it will solve the crisis"
          ],
          answer: 1,
          why: "Yazar umut verici sonuçları ve 'zaman kazandırma' işlevini kabul ediyor, ama bunun salım azaltmanın yerini tutamayacağını vurguluyor: koşullu destek.",
          wrong: [
            "Alanın küçüklüğü, kısa izleme ve genetik tekdüzelik gibi kuşkular açıkça veriliyor.",
            "",
            "Bilim insanlarının çabaları ve gerçekçiliği saygıyla aktarılıyor.",
            "Resiflerin önemi daha ilk cümlede vurgulanıyor; ilgisizlik yok.",
            "Son cümle, restorasyonu bundan fazlası gibi sunmanın yanlış olacağını söylüyor."
          ],
          tr: "Yazarın mercan restorasyonuna karşı tutumu en iyi 'destekleyici ama sınırlarının farkında' olarak betimlenebilir.",
          keywords: [["attitude","tutum"],["aware of","farkında"]],
          tip: "Tutum sorusunda hem olumlu hem olumsuz ifadeleri say; ikisi de varsa aşırı uçları ele."
        }
      ]
    },
    {
      id: "ex10-rd-2",
      exam: "ex10",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "The Doctor on the Screen",
      field: "sağlık",
      text: "Although doctors have experimented with remote consultations since at least the 1960s, for decades the practice remained confined largely to isolated communities, ships and research stations. The obstacles were less technical than legal and financial: in many countries, insurers refused to pay for a consultation unless doctor and patient were in the same room. The COVID-19 pandemic swept many of these barriers aside in a matter of weeks. In the spring of 2020, clinics that had never offered a video appointment were suddenly holding dozens a day.\n\nDemand has since fallen from that peak without returning to its former level, and researchers have been able to examine what works. The results vary from one field to another. In mental health care, where conversation is the main instrument, treatment by video appears to be about as effective as treatment in person. By contrast, a doctor who cannot touch a painful abdomen or listen to a patient's chest may have to ask the person to come in after all, in which case the call has merely added a step.\n\nThe more troubling question is who benefits. Remote care was expected to help above all those who find it hard to reach a clinic: the elderly, the poor and the inhabitants of remote villages. Yet these are the very groups least likely to have a fast connection or to feel at ease with the technology. Unless clinics also offer telephone calls, practical assistance and ordinary appointments, a service designed to narrow the gap in access to health care could end up widening it.",
      tr: "Doktorlar en azından 1960'lardan beri uzaktan muayeneyi denemiş olsa da bu uygulama onlarca yıl boyunca büyük ölçüde yalıtılmış topluluklar, gemiler ve araştırma istasyonlarıyla sınırlı kaldı. Engeller teknik olmaktan çok hukuki ve maliydi: Birçok ülkede sigortacılar, doktor ile hasta aynı odada olmadıkça muayene için ödeme yapmayı reddediyordu. COVID-19 salgını bu engellerin çoğunu birkaç hafta içinde ortadan kaldırdı. 2020 baharında, daha önce hiç görüntülü randevu vermemiş klinikler birdenbire günde onlarcasını gerçekleştiriyordu.\n\nTalep o zamandan beri bu doruktan geriledi ama eski düzeyine dönmedi; araştırmacılar da neyin işe yaradığını inceleme olanağı buldu. Sonuçlar alandan alana değişiyor. Başlıca aracın konuşma olduğu ruh sağlığı hizmetlerinde görüntülü tedavi, yüz yüze tedavi kadar etkili görünüyor. Buna karşılık ağrıyan bir karna dokunamayan ya da hastanın göğsünü dinleyemeyen bir doktor, sonunda kişiden kliniğe gelmesini istemek zorunda kalabilir; bu durumda görüşme yalnızca fazladan bir adım eklemiş olur.\n\nDaha kaygı verici soru, bundan kimin yararlandığıdır. Uzaktan sağlık hizmetinin en çok, bir kliniğe ulaşmakta zorlananlara, yani yaşlılara, yoksullara ve ücra köylerde yaşayanlara yardım etmesi bekleniyordu. Oysa hızlı bir bağlantıya sahip olma ya da teknolojiyle rahat hissetme olasılığı en düşük olan gruplar tam da bunlardır. Klinikler telefon görüşmesi, uygulamalı yardım ve olağan randevular da sunmazsa, sağlık hizmetine erişimdeki uçurumu daraltmak için tasarlanmış bir hizmet sonunda onu genişletebilir.",
      glossary: [["remote consultation","uzaktan muayene"],["confined to","ile sınırlı"],["insurer","sigortacı"],["barrier","engel"],["abdomen","karın"],["in person","yüz yüze"],["at ease with","ile rahat"],["access to","-e erişim"],["widen","genişletmek"]],
      questions: [
        {
          id: "ex10-rd-2-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "It is stated in the passage that before 2020, telemedicine was held back mainly by ----.",
          options: [
            "the poor quality of the equipment that was available",
            "doctors who refused to try out new ways of working",
            "patients who preferred to see a doctor face to face",
            "a lack of demand in isolated communities and on ships",
            "rules and payment arrangements that did not favour it"
          ],
          answer: 4,
          why: "'The obstacles were less technical than legal and financial' ve sigortacıların ödeme yapmaması doğrudan bu seçeneği destekler.",
          wrong: [
            "Metin engellerin teknik olmaktan çok hukuki ve mali olduğunu söylüyor.",
            "Doktorların 1960'lardan beri denemeler yaptığı belirtiliyor.",
            "Hastaların tercihi engel olarak anılmıyor.",
            "Bu uygulama tam da oralarda kullanılıyordu; talep eksikliğinden söz edilmiyor.",
            ""
          ],
          tr: "Parçada, 2020'den önce teletıbbın başlıca engelinin onu desteklemeyen kurallar ve ödeme düzenlemeleri olduğu belirtiliyor.",
          keywords: [["hold back","engellemek"],["legal","hukuki"]],
          tip: "'Less X than Y' kalıbında asıl vurgulanan Y'dir."
        },
        {
          id: "ex10-rd-2-2",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "It can be understood from the passage that a video appointment is most likely to be sufficient when ----.",
          options: [
            "talking is more important than physical examination",
            "the patient has never visited the clinic before",
            "the doctor suspects a problem in the abdomen",
            "the clinic holds dozens of such calls every day",
            "the patient lives a long way from any hospital"
          ],
          answer: 0,
          why: "Ruh sağlığında konuşma ana araç olduğu için video yüz yüze kadar etkili; dokunma ve dinleme gereken durumda ise yetersiz. Ölçüt budur.",
          wrong: [
            "",
            "Kliniğe daha önce gelip gelmemek ölçüt olarak verilmiyor.",
            "Karın ağrısı, dokunmayı gerektirdiği için yetersiz kaldığı örnektir.",
            "Görüşme sayısı salgın dönemini anlatır; yeterlilikle ilişkilendirilmez.",
            "Uzaklık ihtiyacı artırır ama görüşmenin tıbben yeterli olacağını göstermez."
          ],
          tr: "Parçadan, görüntülü randevunun en çok konuşmanın fiziksel muayeneden daha önemli olduğu durumlarda yeterli olacağı anlaşılıyor.",
          keywords: [["sufficient","yeterli"],["examination","muayene"]],
          tip: "'By contrast' ile ayrılan iki örneğin hangi ölçütle ayrıldığını bul."
        },
        {
          id: "ex10-rd-2-3",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The word 'these' in the last paragraph refers to people who ----.",
          options: [
            "feel comfortable with new technology",
            "are treated for mental health problems",
            "have difficulty in getting to a clinic",
            "provide care in remote communities",
            "stopped using video calls after 2020"
          ],
          answer: 2,
          why: "'These' bir önceki cümledeki 'those who find it hard to reach a clinic: the elderly, the poor ...' ifadesine gönderme yapar.",
          wrong: [
            "Bu grupların teknolojiyle rahat hissetme olasılığının düşük olduğu söyleniyor.",
            "Ruh sağlığı hastaları ikinci paragrafta, başka bir bağlamda geçiyor.",
            "",
            "Hizmeti verenlerden değil, alması beklenenlerden söz ediliyor.",
            "Talebin gerilemesi ikinci paragrafta anlatılıyor; gruplarla ilgili değil."
          ],
          tr: "Son paragraftaki 'these' (bunlar) sözcüğü, bir kliniğe ulaşmakta güçlük çeken insanlara gönderme yapıyor.",
          keywords: [["refer to","-e gönderme yapmak"],["inhabitant","sakin"]],
          tip: "Gönderim sorusunda önce hemen önceki cümleye bak."
        },
        {
          id: "ex10-rd-2-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "The main point the author makes in the last paragraph is that telemedicine ----.",
          options: [
            "should be reserved for the elderly and people in villages",
            "has already made health care fairer than it used to be",
            "will be of no use until everyone has a fast connection",
            "costs clinics more than ordinary appointments usually do",
            "may increase inequality if it is the only option offered"
          ],
          answer: 4,
          why: "Son cümle: Klinikler başka seçenekler de sunmazsa (unless), uçurumu daraltması beklenen hizmet onu genişletebilir.",
          wrong: [
            "Yalnızca belirli gruplara ayrılması önerilmiyor; başka seçenekler de sunulması isteniyor.",
            "Daha adil hâle getirdiği değil, uçurumu genişletebileceği söyleniyor.",
            "'Hiç yararsız' aşırı bir yargıdır; ek hizmetlerle yararlı olabileceği ima ediliyor.",
            "Klinikler açısından maliyet karşılaştırması yapılmıyor.",
            ""
          ],
          tr: "Yazarın son paragraftaki ana düşüncesi, tek seçenek olarak sunulursa teletıbbın eşitsizliği artırabileceğidir.",
          keywords: [["inequality","eşitsizlik"],["option","seçenek"]],
          tip: "Paragrafın ana fikri çoğu kez son cümlededir; 'unless ... could' koşullu yargısını koruyan seçeneği ara."
        }
      ]
    },
    {
      id: "ex10-rd-3",
      exam: "ex10",
      type: "reading",
      topic: "reading",
      level: 3,
      title: "When Rewards Backfire",
      field: "psikoloji",
      text: "Few ideas seem more obvious than the notion that people will do more of something if they are rewarded for it. In the early 1970s, however, the psychologists Mark Lepper, David Greene and Richard Nisbett put this assumption to the test in a nursery school. Children who already enjoyed drawing were divided into three groups. The first was promised a certificate for drawing, the second received the same certificate as a surprise, and the third was given nothing. When observed again a week or two later, those in the first group spent only about half as much of their free time on drawing as the others. The researchers concluded that an expected reward can turn play into work: once children have come to see an activity as a means of earning something, the activity itself loses part of its charm.\n\nThe finding, known as the overjustification effect, provoked a long dispute, and it is frequently overstated. Rewards do not ruin everything they touch. Where a task is dull to begin with, there is little enjoyment to destroy, and payment usually increases effort. Nor does praise necessarily do harm, provided that it tells people how well they are doing rather than trying to control their behaviour.\n\nFor teachers and parents, the lesson is therefore not that rewards should be abolished but that they should be used with care. Offering a prize to a child who already reads for pleasure may be a waste of money at best. Offering one to a child who has never willingly opened a book is a different matter, for it may be just the push needed.",
      tr: "Pek az düşünce, insanların ödüllendirildikleri şeyi daha çok yapacağı fikri kadar apaçık görünür. Ne var ki 1970'lerin başında psikologlar Mark Lepper, David Greene ve Richard Nisbett bu varsayımı bir anaokulunda sınadı. Zaten resim yapmayı seven çocuklar üç gruba ayrıldı. İlk gruba resim yapması karşılığında bir sertifika vaat edildi, ikincisi aynı sertifikayı sürpriz olarak aldı, üçüncüsüne ise hiçbir şey verilmedi. Çocuklar bir iki hafta sonra yeniden gözlemlendiğinde, birinci gruptakilerin serbest zamanlarında resme ayırdığı süre, diğerlerininkinin ancak yarısı kadardı. Araştırmacılar, beklenen bir ödülün oyunu işe dönüştürebileceği sonucuna vardı: Çocuklar bir etkinliği bir şey kazanmanın aracı olarak görmeye başlayınca etkinliğin kendisi çekiciliğinin bir kısmını yitirir.\n\nAşırı gerekçelendirme etkisi olarak tanınan bu bulgu uzun bir tartışma doğurdu ve sık sık abartılıyor. Ödüller dokundukları her şeyi mahvetmez. Bir iş baştan sıkıcıysa yok edilecek pek az keyif vardır ve ödeme genellikle çabayı artırır. Övgü de, insanların davranışını denetlemeye çalışmak yerine onlara ne kadar iyi gittiklerini söylemesi koşuluyla, mutlaka zarar vermez.\n\nDolayısıyla öğretmenler ve ebeveynler için çıkarılacak ders, ödüllerin kaldırılması değil, dikkatle kullanılması gerektiğidir. Zaten zevk için okuyan bir çocuğa ödül vermek en iyi ihtimalle para israfı olabilir. Kendi isteğiyle hiç kitap açmamış bir çocuğa ödül vermek ise farklı bir konudur; çünkü bu, tam da ihtiyaç duyulan itici güç olabilir.",
      glossary: [["notion","düşünce, kanı"],["assumption","varsayım"],["nursery school","anaokulu"],["certificate","sertifika"],["charm","çekicilik"],["overstate","abartmak"],["dull","sıkıcı"],["abolish","kaldırmak"],["willingly","isteyerek"]],
      questions: [
        {
          id: "ex10-rd-3-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "In the study described in the passage, the children who later drew less were those who ----.",
          options: [
            "were given a certificate that they had not expected",
            "had shown little interest in drawing from the start",
            "received no reward at all for the pictures they made",
            "knew in advance that they would receive something",
            "were told that their pictures were not good enough"
          ],
          answer: 3,
          why: "Birinci gruba sertifika önceden 'vaat edilmişti' (promised) ve serbest zamanda resme ayırdıkları süre yarıya yakındı.",
          wrong: [
            "Sürpriz sertifika alanlar ikinci gruptur; onların ilgisi azalmadı.",
            "Bütün çocuklar baştan resim yapmayı seviyordu.",
            "Ödülsüz grup, daha çok resim yapan 'diğerleri' arasındadır.",
            "",
            "Çocukların eleştirildiğine dair hiçbir bilgi yok."
          ],
          tr: "Parçada anlatılan çalışmada sonradan daha az resim yapan çocuklar, bir şey alacaklarını önceden bilenlerdi.",
          keywords: [["in advance","önceden"],["promise","vaat etmek"]],
          tip: "Deney parçalarında grupları kısa notlarla ayır: vaat / sürpriz / hiç."
        },
        {
          id: "ex10-rd-3-2",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "It can be inferred from the results of the experiment that what reduced the children's interest was ----.",
          options: [
            "drawing with the reward in mind rather than the reward itself",
            "the feeling that the certificate was not valuable enough",
            "having to draw in front of adults who were observing them",
            "the disappointment of not getting a second certificate",
            "being placed in a group with children they did not know"
          ],
          answer: 0,
          why: "İkinci grup aynı sertifikayı aldı ama ilgisini yitirmedi; aradaki tek fark ödülün beklenmesidir. Demek ki etkili olan ödülün kendisi değil, onun için resim yapmaktır.",
          wrong: [
            "",
            "Sertifikanın değeri konusunda çocukların görüşü verilmiyor.",
            "Gözlemlenmek bütün gruplar için geçerliydi; farkı açıklayamaz.",
            "İkinci sertifika beklentisinden ya da hayal kırıklığından söz edilmiyor.",
            "Grupların tanışıklığına ilişkin bilgi yok."
          ],
          tr: "Deneyin sonuçlarından, çocukların ilgisini azaltan şeyin ödülün kendisi değil, ödülü düşünerek resim yapmak olduğu çıkarılabilir.",
          keywords: [["with ... in mind","-i düşünerek"],["reduce","azaltmak"]],
          tip: "İki grup yalnızca tek noktada farklıysa sonuç farkının nedeni o noktadır."
        },
        {
          id: "ex10-rd-3-3",
          type: "reading",
          topic: "reading",
          level: 1,
          stem: "The word 'overstated' in the second paragraph is closest in meaning to ----.",
          options: ["criticised","ignored","confirmed","exaggerated","simplified"],
          answer: 3,
          why: "'Over-' (aşırı) + 'state' (belirtmek) = abartmak. Sonraki cümle 'Ödüller her şeyi mahvetmez' diyerek abartıyı düzeltir.",
          wrong: [
            "'Eleştirilmek' bir kusur bulmaktır; ardından gelen cümle etkinin fazla genişletildiğini anlatıyor.",
            "'Görmezden gelinmek' tartışma yaratan ünlü bir bulguya uymaz.",
            "'Doğrulanmak' ödüllerin her şeyi mahvetmediği uyarısıyla bağdaşmaz.",
            "",
            "'Basitleştirilmek' anlatımı kolaylaştırmaktır; sözcük ise bir şeyi olduğundan büyük göstermeyi anlatır."
          ],
          tr: "İkinci paragraftaki 'overstated' sözcüğü anlamca 'abartılmış' sözcüğüne en yakındır.",
          keywords: [["overstate","abartmak"],["exaggerate","abartmak"]],
          tip: "Sözcüğü ön ekine ayır, sonra bir sonraki cümleyle sına."
        },
        {
          id: "ex10-rd-3-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "With which of the following would the author most probably agree?",
          options: [
            "Praise should be avoided because it always reduces enjoyment.",
            "Children who love reading need prizes in order to keep it up.",
            "Schools would do better if all forms of reward were abolished.",
            "The study is of no practical use to teachers and parents today.",
            "Paying people for routine work they find boring carries little risk."
          ],
          answer: 4,
          why: "'Where a task is dull to begin with, there is little enjoyment to destroy, and payment usually increases effort' ifadesi bu görüşü destekler.",
          wrong: [
            "Metin, bilgi veren övgünün mutlaka zarar vermediğini söylüyor.",
            "Zevkle okuyan çocuğa ödül en iyi ihtimalle para israfı sayılıyor.",
            "Yazar açıkça 'kaldırılmalı değil, dikkatle kullanılmalı' diyor.",
            "Son paragraf tam da onlar için çıkarılacak dersi anlatıyor.",
            ""
          ],
          tr: "Yazar büyük olasılıkla, insanlara sıkıcı buldukları rutin işler için para ödemenin pek az risk taşıdığı görüşüne katılırdı.",
          keywords: [["routine","sıradan, rutin"],["risk","risk"]],
          tip: "'Yazar neye katılır' sorusunda always, all, no gibi mutlak ifadeleri metinle dikkatle karşılaştır."
        }
      ]
    },
    {
      id: "ex10-rd-4",
      exam: "ex10",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "A Grid That Listens",
      field: "enerji",
      text: "The electricity grid has been described as the largest machine ever built, and for most of its history it worked in one direction only. A few large power stations produced electricity, and millions of consumers used it. Since electricity is difficult to store in large quantities, operators had to match supply to demand second by second, mainly by turning power stations up or down.\n\nWind and solar energy have upset this arrangement. Their output depends on the weather rather than on the needs of consumers, and much of it comes from small installations, including panels on ordinary roofs. The smart grid is an attempt to cope with this complexity. By means of sensors, digital meters and automatic controls, it allows information to flow in both directions, so that demand can also be adjusted to supply. A water heater, for instance, may switch itself on when strong winds make electricity cheap, while the battery of a parked car may return some of its energy to the grid in the evening. Taken together, thousands of such minor shifts can make it unnecessary to build a power station that would be needed for only a few hours a year.\n\nThe obstacles are not purely technical. Detailed readings from a meter can reveal when a family gets up, goes out or leaves for a holiday, and a network controlled by computers is open to attack by hackers. Moreover, households that cannot afford modern appliances may gain little from flexible prices. Engineers can build a grid that listens to its users; whether those users will trust it is a question that engineers alone cannot answer.",
      tr: "Elektrik şebekesi bugüne kadar yapılmış en büyük makine olarak betimlenmiştir ve tarihinin büyük bölümünde yalnızca tek yönde çalışmıştır. Az sayıda büyük santral elektrik üretiyor, milyonlarca tüketici de bunu kullanıyordu. Elektriği büyük miktarlarda depolamak zor olduğu için işletmeciler arzı saniyesi saniyesine talebe başlıca santralleri açıp kısarak uydurmak zorundaydı.\n\nRüzgâr ve güneş enerjisi bu düzeni altüst etti. Bunların üretimi tüketicilerin ihtiyacına değil hava durumuna bağlıdır ve büyük bir bölümü, sıradan çatılardaki paneller de dâhil, küçük tesislerden gelir. Akıllı şebeke bu karmaşıklıkla başa çıkma girişimidir. Sensörler, dijital sayaçlar ve otomatik denetimler aracılığıyla bilginin iki yönde akmasını sağlar; böylece talep de arza göre ayarlanabilir. Örneğin bir su ısıtıcısı, kuvvetli rüzgârlar elektriği ucuzlattığında kendi kendine çalışabilir; park hâlindeki bir otomobilin bataryası da akşam saatlerinde enerjisinin bir kısmını şebekeye geri verebilir. Bu tür binlerce küçük kaydırma bir araya geldiğinde, yılda yalnızca birkaç saat gerekecek bir santralin yapılmasını gereksiz kılabilir.\n\nEngeller yalnızca teknik değildir. Bir sayacın ayrıntılı ölçümleri bir ailenin ne zaman kalktığını, evden çıktığını ya da tatile gittiğini ortaya çıkarabilir; bilgisayarlarla denetlenen bir ağ da bilgisayar korsanlarının saldırısına açıktır. Ayrıca modern cihazlara parası yetmeyen haneler esnek fiyatlardan pek az kazanç sağlayabilir. Mühendisler kullanıcılarını dinleyen bir şebeke kurabilir; o kullanıcıların ona güvenip güvenmeyeceği ise mühendislerin tek başına yanıtlayamayacağı bir sorudur.",
      glossary: [["grid","şebeke"],["power station","elektrik santrali"],["supply and demand","arz ve talep"],["upset","altüst etmek"],["output","üretim, çıktı"],["installation","tesis"],["meter","sayaç"],["cope with","başa çıkmak"],["appliance","ev aleti, cihaz"]],
      questions: [
        {
          id: "ex10-rd-4-1",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "According to the passage, what is new about the smart grid is that ----.",
          options: [
            "electricity can be stored in unlimited amounts",
            "consumption can be made to follow production",
            "all power comes from large and distant stations",
            "output no longer depends on the state of the weather",
            "operators no longer need to balance supply and demand"
          ],
          answer: 1,
          why: "'Demand can also be adjusted to supply' ifadesinin başka sözcüklerle anlatımıdır: Tüketim, üretime göre ayarlanabilir.",
          wrong: [
            "Elektriğin büyük miktarda depolanmasının zor olduğu söyleniyor; sınırsız depolamadan söz yok.",
            "",
            "Bu eski düzene yakındır; yeni düzende küçük tesisler de üretim yapar.",
            "Rüzgâr ve güneş üretiminin havaya bağlı olduğu açıkça belirtiliyor.",
            "Denge hâlâ gereklidir; değişen, dengenin hangi taraftan sağlanabildiğidir."
          ],
          tr: "Parçaya göre akıllı şebekenin getirdiği yenilik, tüketimin üretimi izler hâle getirilebilmesidir.",
          keywords: [["consumption","tüketim"],["adjust to","-e göre ayarlamak"]],
          tip: "'X can be adjusted to Y' ifadesinde kimin kime uyduğuna dikkat et; çeldiriciler yönü bozar."
        },
        {
          id: "ex10-rd-4-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The phrase 'this arrangement' in the second paragraph refers to a system in which ----.",
          options: [
            "power stations were adjusted to what consumers needed",
            "wind and solar energy met most of the total demand",
            "households sold the electricity that they did not use",
            "consumers paid lower prices when the wind was strong",
            "information about use flowed back to the producers"
          ],
          answer: 0,
          why: "'This' ilk paragrafta anlatılan düzene gönderme yapar: Arz, santraller açılıp kısılarak talebe uyduruluyordu.",
          wrong: [
            "",
            "Rüzgâr ve güneş bu düzenin parçası değil, onu bozan etkenlerdir.",
            "Eski sistem tek yönlüydü; tüketiciler elektrik vermiyordu.",
            "Esnek fiyat akıllı şebekenin özelliğidir, eski düzenin değil.",
            "İki yönlü bilgi akışı sonradan, akıllı şebekeyle geliyor."
          ],
          tr: "İkinci paragraftaki 'bu düzen' ifadesi, santrallerin tüketicilerin ihtiyacına göre ayarlandığı bir sisteme gönderme yapıyor.",
          keywords: [["arrangement","düzen"],["adjust","ayarlamak"]],
          tip: "Paragraf başındaki 'this + isim' bir önceki paragrafın bütün fikrini özetler."
        },
        {
          id: "ex10-rd-4-3",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The author mentions the water heater and the parked car in order to ----.",
          options: [
            "explain why households are using more electricity",
            "warn that such devices can be attacked by hackers",
            "show how small changes in use can help the grid",
            "compare the costs of two different ways of heating",
            "suggest that new power stations are always wasteful"
          ],
          answer: 2,
          why: "Örnekler 'for instance' ile talebin arza uydurulmasını somutlaştırır; ardından 'thousands of such minor shifts' ile yararları genelleştirilir.",
          wrong: [
            "Tüketimin arttığından değil, zamanının kaydırılmasından söz ediliyor.",
            "Saldırı riski sonraki paragrafta ve ağ için anılıyor; bu örneklerin amacı değil.",
            "",
            "Otomobil bataryası bir ısıtma yöntemi değildir; maliyet karşılaştırması da yok.",
            "'Always' aşırıdır; yalnızca yılda birkaç saat gereken santralden söz ediliyor."
          ],
          tr: "Yazar su ısıtıcısından ve park hâlindeki otomobilden, kullanımdaki küçük değişikliklerin şebekeye nasıl yardımcı olabileceğini göstermek için söz ediyor.",
          keywords: [["shift","kaydırma, değişim"],["for instance","örneğin"]],
          tip: "Amaç sorusunda örneğin hemen öncesindeki ve sonrasındaki genel cümleyi oku."
        },
        {
          id: "ex10-rd-4-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "It can be concluded from the last paragraph that the success of the smart grid ----.",
          options: [
            "is certain once every home has a modern digital meter",
            "matters more to poor households than to wealthy ones",
            "will be decided by engineers rather than by its users",
            "depends on public confidence as well as on technology",
            "is impossible as long as computers control the network"
          ],
          answer: 3,
          why: "'The obstacles are not purely technical' ve kullanıcıların güvenip güvenmeyeceği sorusu, teknoloji kadar halkın güveninin de belirleyici olduğunu gösterir.",
          wrong: [
            "Sayaçların kendisi mahremiyet kaygısı doğuruyor; kesinlik ifadesi yok.",
            "Metin yoksul hanelerin pek az kazanabileceğini söylüyor.",
            "Son cümle, mühendislerin bu soruyu tek başına yanıtlayamayacağını belirtiyor.",
            "",
            "Saldırı riski var ama 'imkânsız' yargısı metinde yok."
          ],
          tr: "Son paragraftan, akıllı şebekenin başarısının teknoloji kadar halkın güvenine de bağlı olduğu sonucuna varılabilir.",
          keywords: [["public confidence","halkın güveni"],["obstacle","engel"]],
          tip: "'Not purely X' ifadesi 'X'e ek olarak başka şeyler de' demektir; doğru seçenek ikisini de içerir."
        }
      ]
    },
    {
      id: "ex10-rd-5",
      exam: "ex10",
      type: "reading",
      topic: "reading",
      level: 3,
      title: "The Potato's Slow Conquest",
      field: "tarih",
      text: "The potato, first cultivated in the Andes thousands of years ago, reached Europe in the late sixteenth century, but it was hardly given a warm welcome. Botanists grew it as a curiosity, while most farmers viewed it with suspicion. It was not mentioned in the Bible, it grew underground, and it resembled poisonous plants of the same family. In places it was even blamed for leprosy.\n\nAttitudes changed slowly, and often under pressure. In wartime, peasants discovered that a crop hidden in the soil was harder for passing armies to seize or burn than a field of ripe grain. Rulers such as Frederick the Great of Prussia, alarmed by harvest failures, ordered their subjects to plant it. The arguments in its favour were strong: a field of potatoes could feed at least twice as many people as a field of wheat of the same size. Some economic historians attribute about a quarter of the Old World's population growth between 1700 and 1900 to the potato, although such estimates are inevitably open to debate.\n\nThe success of the crop had its dark side, however. In Ireland, a large part of the rural population came to depend on it almost entirely, and most of them planted a single variety. When a previously unknown disease arrived in 1845, the fields had no defence against it. Around a million people died, and at least as many emigrated. Political decisions made the disaster worse, but it also left a lesson that remains relevant: a plant that saves a society from hunger may expose it to a new danger if little else is grown beside it.",
      tr: "İlk kez binlerce yıl önce And Dağları'nda yetiştirilen patates, Avrupa'ya on altıncı yüzyılın sonlarında ulaştı, ama pek de sıcak karşılanmadı. Botanikçiler onu bir merak konusu olarak yetiştirirken çiftçilerin çoğu ona kuşkuyla baktı. İncil'de adı geçmiyordu, toprağın altında büyüyordu ve aynı familyadan zehirli bitkilere benziyordu. Yer yer cüzzamdan bile sorumlu tutuldu.\n\nTutumlar yavaş yavaş ve çoğu kez baskı altında değişti. Savaş zamanlarında köylüler, toprakta saklı bir ürüne geçen orduların el koymasının ya da onu yakmasının olgun bir tahıl tarlasına göre daha zor olduğunu keşfetti. Prusya kralı Büyük Friedrich gibi hükümdarlar, kötü hasatlardan kaygılanarak tebaalarına patates ekmelerini emretti. Lehindeki gerekçeler güçlüydü: Bir patates tarlası, aynı büyüklükteki bir buğday tarlasının en az iki katı insanı besleyebiliyordu. Bazı iktisat tarihçileri, 1700 ile 1900 arasında Eski Dünya nüfusundaki artışın yaklaşık dörtte birini patatese bağlıyor; ancak bu tür tahminler kaçınılmaz olarak tartışmaya açıktır.\n\nNe var ki ürünün başarısının karanlık bir yüzü de vardı. İrlanda'da kırsal nüfusun büyük bir bölümü neredeyse bütünüyle ona bağımlı hâle geldi ve çoğu tek bir çeşit ekti. 1845'te daha önce bilinmeyen bir hastalık gelince tarlaların ona karşı hiçbir savunması yoktu. Yaklaşık bir milyon insan öldü, en az o kadarı da göç etti. Siyasi kararlar felaketi ağırlaştırdı, ama felaket geçerliliğini koruyan bir ders de bıraktı: Bir toplumu açlıktan kurtaran bitki, yanında başka pek az şey yetiştirilirse o toplumu yeni bir tehlikeyle karşı karşıya bırakabilir.",
      glossary: [["cultivate","yetiştirmek"],["suspicion","kuşku"],["leprosy","cüzzam"],["seize","el koymak"],["ripe","olgun"],["attribute to","-e bağlamak"],["open to debate","tartışmaya açık"],["variety","çeşit"],["emigrate","göç etmek"]],
      questions: [
        {
          id: "ex10-rd-5-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "Which of the following is NOT mentioned as a reason for the early distrust of the potato?",
          options: [
            "The belief that it could make people ill",
            "The unpleasant taste of the first varieties",
            "Its similarity to plants that were harmful",
            "The fact that religious texts did not refer to it",
            "The way in which the edible part of it develops"
          ],
          answer: 1,
          why: "Metinde İncil'de geçmemesi, toprak altında büyümesi, zehirli bitkilere benzemesi ve cüzzamla ilişkilendirilmesi sayılıyor; tat hiç anılmıyor.",
          wrong: [
            "Cüzzamdan sorumlu tutulduğu belirtiliyor; bu bir hastalık inancıdır.",
            "",
            "Aynı familyadan zehirli bitkilere benzediği söyleniyor.",
            "İncil'de adının geçmemesi nedenler arasında sayılıyor.",
            "Toprağın altında büyümesi kuşku nedenlerinden biri olarak veriliyor."
          ],
          tr: "İlk patates çeşitlerinin hoş olmayan tadı, patatese duyulan ilk güvensizliğin nedenleri arasında anılmamaktadır.",
          keywords: [["distrust","güvensizlik"],["edible","yenebilir"]],
          tip: "NOT sorularında dört seçeneği metinde tek tek işaretle; işaretsiz kalan cevaptır."
        },
        {
          id: "ex10-rd-5-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "According to the passage, one advantage of the potato in times of war was that it ----.",
          options: [
            "was less exposed to soldiers than grain was",
            "could be carried easily by armies on the move",
            "ripened much earlier in the year than wheat",
            "could be sold to foreign troops at high prices",
            "grew even in fields that had been burnt down"
          ],
          answer: 0,
          why: "'A crop hidden in the soil was harder for passing armies to seize or burn' ifadesinin yeniden yazımıdır.",
          wrong: [
            "",
            "Orduların patatesi taşıdığından değil, ona el koymasının zor olduğundan söz ediliyor.",
            "Olgunlaşma zamanı karşılaştırılmıyor; 'ripe' yalnızca tahıl tarlasını niteliyor.",
            "Askerlere satıştan ya da fiyattan söz edilmiyor.",
            "Yakılmış tarlalarda yetiştiği söylenmiyor; yakılmasının daha zor olduğu söyleniyor."
          ],
          tr: "Parçaya göre patatesin savaş zamanındaki bir üstünlüğü, askerlere tahıldan daha az açık olmasıydı.",
          keywords: [["exposed to","-e açık, maruz"],["seize","el koymak"]],
          tip: "Metindeki sözcükleri aynen kullanan seçeneğe değil, aynı fikri veren seçeneğe yönel."
        },
        {
          id: "ex10-rd-5-3",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "By saying that such estimates are 'inevitably open to debate', the author implies that the effect of the potato on population ----.",
          options: [
            "was in reality far greater than a quarter",
            "has never been studied by serious historians",
            "has been invented in order to praise the crop",
            "cannot be measured with complete certainty",
            "was limited to the period before the year 1700"
          ],
          answer: 3,
          why: "'Inevitably open to debate' bu tür hesapların doğası gereği kesin olamayacağını anlatır; etkinin yokluğunu ya da büyüklüğünü iddia etmez.",
          wrong: [
            "Yazar gerçek oranın daha yüksek olduğuna dair hiçbir işaret vermiyor.",
            "İktisat tarihçilerinin tahmin yaptığı açıkça söyleniyor.",
            "Uydurma ya da kötü niyet suçlaması yok; yalnızca belirsizlik vurgulanıyor.",
            "",
            "Tahmin 1700-1900 dönemini kapsıyor; öncesi söz konusu değil."
          ],
          tr: "Yazar bu tahminlerin 'kaçınılmaz olarak tartışmaya açık' olduğunu söyleyerek patatesin nüfus üzerindeki etkisinin tam bir kesinlikle ölçülemeyeceğini ima ediyor.",
          keywords: [["inevitably","kaçınılmaz olarak"],["estimate","tahmin"]],
          tip: "İma sorusunda yazarın temkinini koru: 'Tartışmaya açık' ne 'yanlış' ne 'daha büyük' demektir."
        },
        {
          id: "ex10-rd-5-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "Which of the following best expresses the main idea of the passage?",
          options: [
            "Rulers forced European peasants to grow a crop that did them more harm than good.",
            "The Irish disaster of 1845 was caused by political decisions rather than by a disease.",
            "The potato was accepted in Europe as soon as its advantages over wheat were understood.",
            "The potato brought Europe great benefits, but heavy reliance on it proved dangerous.",
            "European farmers distrusted the potato since it had come from a distant continent."
          ],
          answer: 3,
          why: "Metin güvensizlik → yayılma ve yarar → tek ürüne bağımlılığın bedeli sırasını izliyor; son cümle bu dengeyi özetliyor.",
          wrong: [
            "Zararın ağır bastığı söylenmiyor; metin açlığa karşı büyük yararı da vurguluyor.",
            "Metin hastalığı neden olarak veriyor; siyasi kararlar felaketi ağırlaştırdı.",
            "Kabulün yavaş ve çoğu kez baskıyla gerçekleştiği söyleniyor; ayrıca İrlanda bölümü dışarıda kalıyor.",
            "",
            "Yalnızca ilk paragrafa değinir ve uzak kıtadan gelmesi neden olarak sayılmaz."
          ],
          tr: "Parçanın ana fikri: Patates Avrupa'ya büyük yararlar sağladı, ancak ona aşırı bağımlılık tehlikeli oldu.",
          keywords: [["reliance","bağımlılık"],["benefit","yarar"]],
          tip: "Ana fikir seçeneği bütün paragrafları kapsamalı; tek paragrafı ya da tek olayı anlatanı ele."
        }
      ]
    }
  ]);
})(window.YDS_DATA);
