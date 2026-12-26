// ex09.js — Deneme 9: 80 soruluk tam deneme. Özgün içeriktir; gerçek ÖSYM sorusu değildir.
window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.exams = (D.exams || []).concat([{ id: "ex09", title: "Deneme 9" }]);
  D.questions = (D.questions || []).concat([
    {
      id: "ex09-voc-1",
      exam: "ex09",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 2,
      stem: "An audit was ordered when accountants noticed a ---- between the sum the charity claimed to have spent and the amount shown in its bank records.",
      options: [
        "discrepancy",
        "resemblance",
        "compromise",
        "transition",
        "proximity"
      ],
      answer: 0,
      why: "Denetim istenmesi, beyan edilen tutar ile banka kayıtlarının birbirini tutmadığını gösterir. 'A discrepancy between X and Y' iki veri arasındaki uyuşmazlık için kullanılan yerleşik kalıptır.",
      wrong: [
        "",
        "'Benzerlik' demektir; iki tutar birbirine benzeseydi denetim başlatmak için bir neden olmazdı.",
        "'Uzlaşma' demektir; taraflar arasında olur, iki para tutarı arasında olmaz.",
        "'Geçiş' demektir; bir durumdan ötekine geçişi anlatır, iki rakamın farkını değil.",
        "'Yakınlık' demektir; mekân ya da ilişki için kullanılır ve denetimi gerektiren bir sorunu anlatmaz."
      ],
      tr: "Muhasebeciler, hayır kurumunun harcadığını öne sürdüğü tutar ile banka kayıtlarında görünen miktar arasında bir uyuşmazlık fark edince denetim yapılması istendi.",
      keywords: [["discrepancy","uyuşmazlık, tutarsızlık"], ["audit","denetim"], ["charity","hayır kurumu"], ["claim","öne sürmek"]],
      tip: "İsim sorusunda önce edata bak ('between ... and ...'), sonra cümledeki sonucu (audit was ordered) anlam ipucu olarak kullan."
    },
    {
      id: "ex09-voc-2",
      exam: "ex09",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 1,
      stem: "Because the fossil is so ----, it can be handled only with special instruments and is displayed in a sealed, vibration-free case.",
      options: [
        "durable",
        "abundant",
        "ambiguous",
        "obsolete",
        "fragile"
      ],
      answer: 4,
      why: "Özel aletler ve titreşimsiz kapalı vitrin, fosilin kolayca kırılabileceğini gösterir; bu nedenle 'kırılgan' anlamındaki 'fragile' uygundur.",
      wrong: [
        "'Dayanıklı' demektir; dayanıklı bir nesne için bu kadar önlem gerekmezdi, yani tam tersi bir anlam verir.",
        "'Bol' demektir; tek bir fosili nitelemez ve alınan önlemleri açıklamaz.",
        "'Muğlak, iki anlamlı' demektir; bir nesnenin fiziksel durumunu değil, ifadeleri niteler.",
        "'Modası geçmiş, kullanım dışı' demektir; fosil için anlamsızdır ve titizliği açıklamaz.",
        ""
      ],
      tr: "Fosil o kadar kırılgandır ki yalnızca özel aletlerle ele alınabilmekte ve kapalı, titreşimsiz bir vitrinde sergilenmektedir.",
      keywords: [["fragile","kırılgan"], ["handle","ele almak, dokunmak"], ["sealed","sızdırmaz biçimde kapalı"], ["vibration","titreşim"]],
      tip: "'Because ... so ----' yapısında boşluk nedeni, devamı ise sonucu verir; sonuçtan geriye doğru düşün."
    },
    {
      id: "ex09-voc-3",
      exam: "ex09",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 1,
      stem: "The two studies were carried out ----, by teams that had no contact with each other, so the fact that they reached the same conclusion is highly convincing.",
      options: [
        "independently",
        "collectively",
        "reluctantly",
        "superficially",
        "inadvertently"
      ],
      answer: 0,
      why: "'Teams that had no contact with each other' ifadesi boşluğu doğrudan açıklar: çalışmalar birbirinden bağımsız yürütülmüştür. Aynı sonuca varılması da bu yüzden inandırıcıdır.",
      wrong: [
        "",
        "'Toplu olarak, hep birlikte' demektir; ekiplerin birbiriyle teması olmadığı bilgisiyle çelişir.",
        "'İsteksizce' demektir; ekiplerin isteksiz olduğuna dair bir ipucu yoktur ve bu, sonucu inandırıcı kılmaz.",
        "'Yüzeysel olarak' demektir; yüzeysel çalışmaların sonucu inandırıcı olmazdı.",
        "'Farkında olmadan, kazara' demektir; bilimsel bir çalışma kazara yürütülmez."
      ],
      tr: "İki çalışma, birbiriyle hiç teması olmayan ekiplerce bağımsız olarak yürütüldü; bu yüzden aynı sonuca varmış olmaları son derece inandırıcıdır.",
      keywords: [["independently","bağımsız olarak"], ["carry out","yürütmek"], ["convincing","inandırıcı"], ["reach a conclusion","sonuca varmak"]],
      tip: "Boşluktan hemen sonra virgülle gelen açıklama çoğu zaman boşluktaki kelimenin tanımıdır."
    },
    {
      id: "ex09-voc-4",
      exam: "ex09",
      type: "vocab_q",
      topic: "collocations",
      level: 2,
      stem: "Intended to ---- the tension between the two communities, the governor's speech had the opposite effect, and violent clashes broke out the following day.",
      options: [
        "heighten",
        "defuse",
        "inherit",
        "prolong",
        "portray"
      ],
      answer: 1,
      why: "Konuşma 'ters etki' yapmış ve çatışmalar çıkmıştır; demek ki amaç gerginliği yatıştırmaktı. 'Defuse tension' yerleşik bir eşdizimdir.",
      wrong: [
        "'Artırmak' demektir; çatışma çıkması amacın tersi değil kendisi olurdu, 'the opposite effect' ile çelişir.",
        "",
        "'Miras almak, devralmak' demektir; bir konuşmanın gerginlik üzerindeki amacı olamaz.",
        "'Uzatmak' demektir; çatışma çıkması uzatmanın tersi değildir.",
        "'Tasvir etmek' demektir; şiddetli çatışmaların çıkması bunun karşıtı bir etki sayılamaz."
      ],
      tr: "İki topluluk arasındaki gerginliği yatıştırmayı amaçlayan valinin konuşması ters etki yaptı ve ertesi gün şiddetli çatışmalar çıktı.",
      keywords: [["defuse","yatıştırmak"], ["tension","gerginlik"], ["opposite effect","ters etki"], ["clash","çatışma"]],
      tip: "'The opposite effect' gibi ifadelerde önce gerçekleşen sonucu bul, sonra onun zıddını boşluğa koy."
    },
    {
      id: "ex09-voc-5",
      exam: "ex09",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 3,
      stem: "Although the explorer insisted that he had reached the pole, he could produce neither instruments nor logbooks to ---- his claim.",
      options: [
        "refute",
        "relinquish",
        "substantiate",
        "exaggerate",
        "forfeit"
      ],
      answer: 2,
      why: "Kâşif iddiasında ısrar etmiş ama alet ya da seyir defteri gösterememiştir; bunlar iddiayı kanıtlayacak belgelerdir. 'Substantiate a claim' bir iddiayı kanıtla desteklemek demektir.",
      wrong: [
        "'Çürütmek' demektir; kâşifin kendi iddiasını çürütecek kanıt araması mantığa aykırıdır.",
        "'Vazgeçmek, bırakmak' demektir; bunun için alet ya da seyir defteri göstermek gerekmez.",
        "",
        "'Abartmak' demektir; belgeler iddiayı abartmaya değil desteklemeye yarar.",
        "'(Hakkını) kaybetmek' demektir; insan bir hakkı ya da iddiayı kaybetmek için kanıt sunmaz, tersine kanıt sunamadığında kaybeder."
      ],
      tr: "Kâşif kutba ulaştığında ısrar etse de iddiasını kanıtlayacak ne bir alet ne de bir seyir defteri gösterebildi.",
      keywords: [["substantiate","kanıtlarla desteklemek"], ["insist","ısrar etmek"], ["logbook","seyir defteri"], ["claim","iddia"]],
      tip: "'Claim' ile sık geçen fiilleri grupla: substantiate/support (destekle) – refute/dispute (karşı çık)."
    },
    {
      id: "ex09-voc-6",
      exam: "ex09",
      type: "vocab_q",
      topic: "phrasal",
      level: 2,
      stem: "The planned merger ---- at the last minute because the two firms could not agree on who would head the new company.",
      options: [
        "fell through",
        "paid off",
        "caught on",
        "set in",
        "stood out"
      ],
      answer: 0,
      why: "Şirketler yeni firmayı kimin yöneteceğinde anlaşamadığına göre plan gerçekleşmemiştir. 'Fall through' bir plan ya da anlaşmanın suya düşmesidir.",
      wrong: [
        "",
        "'İşe yaramak, karşılığını vermek' demektir; anlaşmazlık başarının nedeni olamaz.",
        "'Tutulmak, yaygınlaşmak' demektir; moda ya da fikirler için kullanılır ve anlaşmazlıkla açıklanmaz.",
        "'(Kötü bir durum) baş gösterip yerleşmek' demektir; kış, panik gibi özneler alır, birleşme planı almaz.",
        "'Göze çarpmak' demektir; yöneticinin seçilememesiyle bir ilgisi yoktur."
      ],
      tr: "Planlanan birleşme, iki firma yeni şirketi kimin yöneteceği konusunda anlaşamadığı için son anda suya düştü.",
      keywords: [["fall through","suya düşmek"], ["merger","şirket birleşmesi"], ["at the last minute","son anda"], ["head","yönetmek"]],
      tip: "'Plan, deal, merger, sale' gibi öznelerle 'fall through' = gerçekleşmemek; phrasal verb'leri özneleriyle birlikte öğren."
    },
    {
      id: "ex09-gr-1",
      exam: "ex09",
      type: "grammar_q",
      topic: "tenses",
      level: 2,
      stem: "Astronomers ---- the star for more than a decade when, in 2019, its brightness suddenly ---- to fall.",
      options: [
        "have been observing / began",
        "were observing / has begun",
        "had been observing / begins",
        "observe / had begun",
        "had been observing / began"
      ],
      answer: 4,
      why: "2019'daki ani olay past simple (began), o ana kadar on yıldan uzun süredir devam eden eylem ise past perfect continuous (had been observing) ile verilir.",
      wrong: [
        "'Have been observing' süreci şimdiye bağlar; burada başvuru noktası 2019'dur, bu yüzden past perfect continuous gerekir.",
        "'In 2019' bitmiş bir zamandır, 'has begun' ile kullanılamaz; 'for more than a decade' da past perfect ister.",
        "İlk fiil uygundur ama 'in 2019' geçmiş zaman ifadesi 'begins' ile bağdaşmaz.",
        "Geniş zaman, 2019'a kadar süren bir geçmiş süreci anlatamaz; ani olay da öncelik bildiren past perfect değil past simple ister.",
        ""
      ],
      tr: "Gökbilimciler yıldızı on yılı aşkın bir süredir gözlemliyordu ki 2019'da parlaklığı aniden azalmaya başladı.",
      keywords: [["observe","gözlemlemek"], ["decade","on yıl"], ["brightness","parlaklık"], ["suddenly","aniden"]],
      tip: "'for + süre ... when + past simple' → süren eylem had been V-ing. Önce kesin tarihin geçtiği boşluğu çöz, seçenek sayısını azalt."
    },
    {
      id: "ex09-gr-2",
      exam: "ex09",
      type: "grammar_q",
      topic: "modals",
      level: 3,
      stem: "The surgeon ---- the instruments herself, for a fully qualified nurse was on hand to do so; it only cost her valuable time.",
      options: [
        "must have prepared",
        "can't have prepared",
        "should have prepared",
        "needn't have prepared",
        "might have prepared"
      ],
      answer: 3,
      why: "Hemşire bu iş için hazırdı ve cerrah boş yere zaman kaybetti: eylem yapılmış ama gereksizmiş. Bu anlamı 'needn't have + V3' verir.",
      wrong: [
        "Güçlü bir çıkarım bildirir; hazır bir hemşirenin bulunması cerrahın bunu kendisinin yaptığına kanıt olamaz.",
        "Eylemin gerçekleşmediğini söyler; oysa 'it only cost her valuable time' aletleri hazırladığını gösterir.",
        "Yapılmamış ama yapılması gereken bir eylemi anlatır; hemşirenin hazır olması ve zaman kaybı bununla çelişir.",
        "",
        "Belirsiz bir olasılık bildirir; ikinci kısım eylemin kesin olarak yapıldığını gösterir."
      ],
      tr: "Cerrahın aletleri kendisinin hazırlamasına gerek yoktu, çünkü bunu yapacak tam nitelikli bir hemşire hazır bulunuyordu; bu ona yalnızca değerli zamanını kaybettirdi.",
      keywords: [["surgeon","cerrah"], ["instrument","alet"], ["on hand","hazır, el altında"], ["qualified","nitelikli"]],
      tip: "needn't have V3 = yapıldı ama gereksizdi; didn't need to V = gerek yoktu (yapılıp yapılmadığı belirsiz)."
    },
    {
      id: "ex09-gr-3",
      exam: "ex09",
      type: "grammar_q",
      topic: "conditionals",
      level: 3,
      stem: "Had the city invested in flood barriers twenty years ago, many of the families now in temporary shelters ---- in their own homes today.",
      options: [
        "will still be living",
        "are still living",
        "had still been living",
        "were still living",
        "would still be living"
      ],
      answer: 4,
      why: "'Had the city invested' devrik üçüncü tip koşuldur (geçmiş, gerçekleşmemiş), 'today' ise sonucu şimdiki zamana taşır. Karma koşulda ana cümle 'would + V1 / would be V-ing' olur.",
      wrong: [
        "Gerçekleşmemiş geçmiş koşulun sonucu 'will' ile verilemez; 'Had + V3' would/could ister.",
        "Ailelerin şu anda evlerinde yaşadığını söyler; oysa barınaklarda oldukları belirtiliyor.",
        "Past perfect koşul kısmına aittir; ana cümlede would/could gerekir.",
        "Ana cümlede kiplik fiil yoktur; gerçekleşmemiş bir koşulun sonucu yalın past continuous ile değil would/could ile verilir.",
        ""
      ],
      tr: "Kent yirmi yıl önce sel bariyerlerine yatırım yapmış olsaydı, şimdi geçici barınaklarda kalan ailelerin birçoğu bugün hâlâ kendi evlerinde yaşıyor olacaktı.",
      keywords: [["invest in","yatırım yapmak"], ["flood barrier","sel bariyeri"], ["shelter","barınak"], ["temporary","geçici"]],
      tip: "'Had + özne + V3' ile başlayan cümlede 'now/today' görürsen karma koşul düşün: sonuç would + V1."
    },
    {
      id: "ex09-gr-4",
      exam: "ex09",
      type: "grammar_q",
      topic: "relatives",
      level: 2,
      stem: "The treaty established a commission, the decisions of ---- are binding on all member states.",
      options: [
        "that",
        "whose",
        "what",
        "which",
        "where"
      ],
      answer: 3,
      why: "'A commission' cansız bir öncüldür ve edattan sonra gelen ilgi zamiri 'which' olur: 'the decisions of which' = 'whose decisions'.",
      wrong: [
        "Edattan (of) sonra 'that' kullanılamaz; ayrıca virgüllü tanımlamayan yan cümlede de yer almaz.",
        "'Whose' iyeliği kendi içinde taşır ve ardından isim ister (whose decisions); 'of whose' burada kurulamaz.",
        "'What' kendinden önceki bir ismi nitelemez; oysa boşluk 'a commission'a bağlanmalıdır.",
        "",
        "Zarf görevindedir; 'the decisions of' kalıbının nesnesi olan ismin yerini tutamaz."
      ],
      tr: "Antlaşma, kararları tüm üye devletler için bağlayıcı olan bir komisyon kurdu.",
      keywords: [["treaty","antlaşma"], ["establish","kurmak"], ["binding","bağlayıcı"], ["member state","üye devlet"]],
      tip: "İsim + of + ---- kalıbı: kişi için whom, nesne ya da kurum için which. 'Whose' ise hemen isim alır."
    },
    {
      id: "ex09-gr-5",
      exam: "ex09",
      type: "grammar_q",
      topic: "noun_clauses",
      level: 1,
      stem: "---- puzzles conservationists is that the birds abandoned the island even though food was plentiful there.",
      options: [
        "That",
        "What",
        "Which",
        "It",
        "Whether"
      ],
      answer: 1,
      why: "'---- puzzles conservationists' bütünü 'is' fiilinin öznesidir ve içinde 'puzzles'ın öznesi eksiktir. Hem bağlayan hem özne olan sözcük 'What'tır (= the thing that).",
      wrong: [
        "'That' isim cümlesinde öge yerine geçmez; 'puzzles' öznesiz kalır.",
        "",
        "Öncülü olmayan bu yapıda 'which' özne cümleciği kuramaz; seçim bildiren bir soru da yoktur.",
        "'It puzzles conservationists' tam bir cümledir; ardından ikinci çekimli fiil 'is' gelemez.",
        "'Whether' da cümlecikte özne görevi yapmaz; ardından ayrı bir özne gerekir."
      ],
      tr: "Doğa korumacıları şaşırtan şey, orada yiyecek bol olmasına rağmen kuşların adayı terk etmiş olmasıdır.",
      keywords: [["puzzle","şaşırtmak"], ["conservationist","doğa korumacı"], ["abandon","terk etmek"], ["plentiful","bol"]],
      tip: "Cümle başında '---- + fiil ... is that ...' görürsen 'What' (= …en şey) düşün."
    },
    {
      id: "ex09-gr-6",
      exam: "ex09",
      type: "grammar_q",
      topic: "adverbial",
      level: 1,
      stem: "The archive will remain closed to the public ---- the damaged roof has been repaired.",
      options: [
        "until",
        "lest",
        "in case",
        "as though",
        "no matter"
      ],
      answer: 0,
      why: "Arşiv belirli bir noktaya kadar kapalı kalacaktır. 'Until' bu sınırı bildirir ve zaman cümleciğinde 'will' yerine present perfect kullanılır.",
      wrong: [
        "",
        "'-mesin diye' demektir ve ardından should ya da yalın fiil ister; 'has been repaired' ile kullanılmaz.",
        "'... ihtimaline karşı' demektir; çatının onarılması önlem alınacak bir tehlike değildir.",
        "'-mış gibi' demektir; benzetme bildirir, kapalılığın ne kadar süreceğini vermez.",
        "Tek başına cümlecik bağlayamaz; 'no matter how/what' biçiminde kullanılır."
      ],
      tr: "Hasarlı çatı onarılana kadar arşiv halka kapalı kalacak.",
      keywords: [["archive","arşiv"], ["remain closed","kapalı kalmak"], ["roof","çatı"], ["repair","onarmak"]],
      tip: "'remain/stay + durum' ile en doğal zaman bağlacı 'until'dir; ardından present simple ya da present perfect gelir."
    },
    {
      id: "ex09-gr-7",
      exam: "ex09",
      type: "grammar_q",
      topic: "prepositions",
      level: 2,
      stem: "The new vaccine offers protection ---- several strains of the virus, but people who are allergic ---- one of its ingredients should not receive it.",
      options: [
        "for / to",
        "against / with",
        "from / of",
        "against / to",
        "to / against"
      ],
      answer: 3,
      why: "Bir tehlikeye karşı koruma 'protection against', bir şeye alerjisi olmak ise 'allergic to' kalıbıyla söylenir.",
      wrong: [
        "'Protection for' korunan kişiyi gösterir (protection for children); hastalık ya da virüs için kullanılmaz.",
        "İlk edat uygundur ama 'allergic' sıfatı 'with' almaz.",
        "'Protection from' olabilir, ancak 'allergic of' İngilizcede yoktur.",
        "",
        "'Protection to' virüs türleriyle kullanılmaz, 'allergic against' da hatalıdır."
      ],
      tr: "Yeni aşı, virüsün birkaç türüne karşı koruma sağlıyor; ancak içeriğindeki maddelerden birine alerjisi olanlar bu aşıyı yaptırmamalıdır.",
      keywords: [["protection against","-e karşı koruma"], ["strain","(virüs) türü, suş"], ["allergic to","-e alerjisi olan"], ["ingredient","içerik maddesi"]],
      tip: "İki boşluklu edat sorusunda önce en emin olduğun kalıbı (allergic to) çöz; çoğu seçenek hemen elenir."
    },
    {
      id: "ex09-gr-8",
      exam: "ex09",
      type: "grammar_q",
      topic: "gerund_inf",
      level: 2,
      stem: "The former minister does not recall ---- the document, although his signature clearly appears on the final page.",
      options: [
        "to sign",
        "to have signed",
        "signing",
        "being signed",
        "sign"
      ],
      answer: 2,
      why: "'Recall' (hatırlamak) fiili gerund alır ve geçmişte yapılmış bir eylemi anlatır. Bakan imzalayan kişi olduğu için etken 'signing' gerekir.",
      wrong: [
        "'Recall' mastar almaz; 'remember to do' kalıbıyla karıştırılmamalıdır.",
        "Mastarın geçmiş biçimi de 'recall' fiilinden sonra gelmez; gerund gerekir.",
        "",
        "Edilgendir; ardından gelen 'the document' nesnesi açıkta kalır ve imzalanan kişi bakan olur.",
        "Yalın fiil 'recall'dan sonra kullanılmaz; bu kalıbı let/make gibi fiiller alır."
      ],
      tr: "İmzası son sayfada açıkça görünmesine rağmen eski bakan belgeyi imzaladığını hatırlamıyor.",
      keywords: [["recall","hatırlamak"], ["former","eski, önceki"], ["signature","imza"], ["appear","görünmek"]],
      tip: "recall, admit, deny, avoid, consider → V-ing. Nesnenin varlığı etken/edilgen seçimini belirler."
    },
    {
      id: "ex09-gr-9",
      exam: "ex09",
      type: "grammar_q",
      topic: "participles",
      level: 1,
      stem: "---- from the air, the ancient field boundaries form a clear pattern that is invisible to anyone standing on the ground.",
      options: [
        "Seeing",
        "Seen",
        "To see",
        "Having seen",
        "Saw"
      ],
      answer: 1,
      why: "Ana cümlenin öznesi 'the field boundaries'tir; sınırlar görmez, görülür. Edilgen anlam için past participle kullanılır: 'Seen from the air' = 'When they are seen from the air'.",
      wrong: [
        "Etken ortaçtır; sınırların görme eylemini kendisinin yaptığı anlamına gelir.",
        "",
        "Amaç bildirir ('görmek için'); sınırların böyle bir amacı olamaz.",
        "Etken ve önceliklidir; yine görenin sınırlar olduğu anlamı çıkar.",
        "Çekimli fiildir; bağlaçsız ve öznesiz bir yan cümlecik kuramaz."
      ],
      tr: "Havadan bakıldığında eski tarla sınırları, yerde duran birinin göremeyeceği belirgin bir desen oluşturur.",
      keywords: [["boundary","sınır"], ["ancient","çok eski, antik"], ["pattern","desen"], ["invisible","görünmez"]],
      tip: "Boşluklu ortaç sorusunda virgülden sonraki özneye sor: 'yapan mı, yapılan mı?' Yapılan ise V3."
    },
    {
      id: "ex09-gr-10",
      exam: "ex09",
      type: "grammar_q",
      topic: "comparisons",
      level: 3,
      stem: "The second edition of the encyclopaedia is ---- the first, largely because it includes hundreds of new illustrations.",
      options: [
        "nearly twice longer as",
        "as nearly twice long as",
        "nearly twice as long as",
        "twice nearly longer than",
        "nearly two times as longer as"
      ],
      answer: 2,
      why: "Kat karşılaştırması 'twice + as + yalın sıfat + as' dizilişiyle kurulur; 'nearly' gibi zarflar kat ifadesinin önüne gelir.",
      wrong: [
        "'Longer' karşılaştırma derecesi 'as' ile değil 'than' ile kullanılır.",
        "Kat bildiren 'twice', 'as ... as' kalıbının içine değil önüne gelir.",
        "",
        "'Nearly' kat ifadesinin önünde yer almalıdır; 'twice longer' da ölçünlü kullanımda kabul edilmez.",
        "'As ... as' arasında yalın sıfat (long) bulunur, karşılaştırma derecesi bulunmaz."
      ],
      tr: "Ansiklopedinin ikinci baskısı, büyük ölçüde yüzlerce yeni çizim içerdiği için ilkinin neredeyse iki katı uzunluğundadır.",
      keywords: [["edition","baskı"], ["encyclopaedia","ansiklopedi"], ["largely","büyük ölçüde"], ["illustration","çizim, resim"]],
      tip: "Sıra ezberi: zarf (nearly) + kat (twice) + as + yalın sıfat + as."
    },
    {
      id: "ex09-sen-1",
      exam: "ex09",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "Although the violin maker's methods were described in detail by his pupils, ----.",
      options: [
        "modern craftsmen have been able to follow them step by step",
        "so his instruments are fairly easy to imitate today",
        "they took careful notes while he was working in his studio",
        "because he wanted his knowledge to be passed on to others",
        "no one today can reproduce the sound of his violins"
      ],
      answer: 4,
      why: "'Although' beklentiyi bozan bir ana cümle ister: yöntemler ayrıntılı anlatılmış olmasına rağmen aynı ses elde edilememiştir.",
      wrong: [
        "Ayrıntılı tarifin doğal sonucudur; 'although' ise beklenmedik, zıt bir durum ister.",
        "'Although' ile kurulan cümlede ana cümle 'so' ile başlayamaz; anlam da zıtlık değil sonuçtur.",
        "Tarifin nasıl yapıldığını açıklar, zıtlık kurmaz.",
        "Yan cümledir; 'although' cümlesini tamamlayacak bir ana cümle yoktur.",
        ""
      ],
      tr: "Keman ustasının yöntemleri öğrencileri tarafından ayrıntılı biçimde anlatılmış olsa da bugün hiç kimse onun kemanlarının sesini yeniden üretememektedir.",
      keywords: [["in detail","ayrıntılı olarak"], ["pupil","öğrenci, çırak"], ["craftsman","zanaatkâr, usta"], ["reproduce","yeniden üretmek"]],
      tip: "'Although' gördüğünde verilen bilginin beklenen sonucunu düşün; doğru cevap onun tersidir."
    },
    {
      id: "ex09-sen-2",
      exam: "ex09",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "So persuasive was the forged letter ----.",
      options: [
        "that even leading experts accepted it as genuine",
        "than any of the experts had expected it to be",
        "that its authenticity was questioned immediately by experts",
        "whether the experts could prove that it was genuine",
        "although several leading experts believed in it"
      ],
      answer: 0,
      why: "Devrik 'So + sıfat + be + özne' yapısı 'that' ile başlayan bir sonuç cümlesi ister; ikna ediciliğin sonucu uzmanların bile inanmasıdır.",
      wrong: [
        "",
        "'Than' karşılaştırma derecesi (more persuasive) ister; 'so' ile kullanılmaz.",
        "Kalıba uyar ama mantığa aykırıdır: ikna edici bir mektuptan hemen kuşkulanılmaz.",
        "'So + sıfat' yapısını 'whether' cümleciği tamamlamaz; sonuç bildiren 'that' gerekir.",
        "'So persuasive' ifadesinin beklediği sonuç cümlesini vermez, anlamca da zıtlık yoktur."
      ],
      tr: "Sahte mektup o kadar ikna ediciydi ki önde gelen uzmanlar bile onu gerçek sandı.",
      keywords: [["persuasive","ikna edici"], ["forged","sahte"], ["genuine","gerçek, özgün"], ["authenticity","gerçeklik"]],
      tip: "'So + sıfat' ile başlayan devrik cümlede 'that + sonuç' ara; ardından sonucun yönünü (olumlu/olumsuz) denetle."
    },
    {
      id: "ex09-sen-3",
      exam: "ex09",
      type: "sentence",
      topic: "sentence",
      level: 1,
      stem: "Unless the negotiators reach an agreement by midnight, ----.",
      options: [
        "the strike would have gone ahead as planned",
        "the strike will go ahead as planned",
        "the strike will be called off immediately",
        "both sides had been ready to compromise",
        "the talks ended without any result"
      ],
      answer: 1,
      why: "'Unless + present simple' (= if ... not) birinci tip koşuldur ve 'will' ister. Anlaşma olmazsa beklenen sonuç grevin yapılmasıdır.",
      wrong: [
        "Üçüncü tip koşul sonucudur; 'unless + present simple' ise will ister.",
        "",
        "'Anlaşma olmazsa grev iptal edilecek' anlamı mantığa aykırıdır; iptal anlaşmanın sonucu olurdu.",
        "Past perfect, gelecekteki koşulun sonucunu veremez.",
        "Geçmiş zaman, henüz dolmamış 'by midnight' süresiyle uyuşmaz."
      ],
      tr: "Müzakereciler gece yarısına kadar anlaşmaya varmazsa grev planlandığı gibi yapılacak.",
      keywords: [["negotiator","müzakereci"], ["reach an agreement","anlaşmaya varmak"], ["strike","grev"], ["go ahead","gerçekleşmek"]],
      tip: "'Unless'i 'if not' diye çevir, sonra önce zamanı, ardından mantığı denetle."
    },
    {
      id: "ex09-sen-4",
      exam: "ex09",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "Titanium, ----, is widely used in aircraft and surgical implants.",
      options: [
        "which is both light and exceptionally strong",
        "that is both light and exceptionally strong",
        "where great strength is combined with lightness",
        "its strength and lightness are well known",
        "which it is both light and exceptionally strong"
      ],
      answer: 0,
      why: "İki virgül arasındaki ek bilgi, özel ve belirli bir ismi niteleyen tanımlamayan sıfat cümleciğidir; cansız öncül için 'which' özne olur.",
      wrong: [
        "",
        "Virgülle ayrılmış, ek bilgi veren sıfat cümleciğinde 'that' kullanılmaz.",
        "'Where' yer bildiren bir öncül ister; titanyum burada bir madde olarak geçiyor.",
        "Bağımsız bir cümledir; iki virgül arasına bağlaçsız giremez.",
        "'Which' zaten öznedir; ikinci özne 'it' fazladan kullanılmıştır."
      ],
      tr: "Hem hafif hem de son derece sağlam olan titanyum, uçaklarda ve cerrahi implantlarda yaygın olarak kullanılır.",
      keywords: [["titanium","titanyum"], ["surgical","cerrahi"], ["implant","implant"], ["exceptionally","son derece"]],
      tip: "İki virgül arası boşlukta: that olmaz, bağımsız cümle olmaz, fazladan zamir olmaz."
    },
    {
      id: "ex09-sen-5",
      exam: "ex09",
      type: "sentence",
      topic: "sentence",
      level: 3,
      stem: "----, which explains why the region's rivers tend to overflow in late spring rather than in winter.",
      options: [
        "The heaviest rains arrive in December and run straight into the valleys",
        "Much of the yearly precipitation falls as snow and does not melt until May",
        "Farmers living in the valleys have stopped growing crops that need a lot of water",
        "Several reservoirs have been built to supply the nearby towns with drinking water",
        "The rivers have been cleaned repeatedly over the past ten years"
      ],
      answer: 1,
      why: "Virgülden sonraki 'which' önceki cümlenin tamamına gönderme yapar; boşluk, taşkınların kışın değil geç ilkbaharda olmasının nedenini vermelidir: kar mayısta erir.",
      wrong: [
        "Bu durumda nehirler ilkbaharda değil kışın taşardı; verilen kısımla çelişir.",
        "",
        "Tarım tercihi, taşkınların neden ilkbaharda olduğunu açıklamaz.",
        "Barajlar taşkını azaltırdı; mevsim farkına bir neden oluşturmaz.",
        "Temizlik çalışması taşkının mevsimiyle ilgili değildir."
      ],
      tr: "Yıllık yağışın büyük bölümü kar olarak düşer ve mayısa kadar erimez; bu da bölgedeki nehirlerin neden kışın değil de geç ilkbaharda taşma eğiliminde olduğunu açıklar.",
      keywords: [["precipitation","yağış"], ["overflow","taşmak"], ["melt","erimek"], ["tend to","-e eğilimli olmak"]],
      tip: "', which explains why ...' yapısında boşluk nedendir; açıklanan olgunun her ayrıntısını (burada mevsim) karşılamalıdır."
    },
    {
      id: "ex09-sen-6",
      exam: "ex09",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "Economists warn that a tax on sugary drinks will have little effect ----.",
      options: [
        "so that people are discouraged from buying them",
        "in spite of consumers will go on buying them",
        "until the government had introduced it in 2010",
        "whether consumers would have accepted it",
        "if consumers can simply buy them across the border"
      ],
      answer: 4,
      why: "Gelecek bildiren 'will' ile kurulmuş ana cümleye 'if + present' uyar. İçeceklerin sınırın ötesinden kolayca alınabilmesi verginin etkisini azaltan mantıklı bir koşuldur.",
      wrong: [
        "Amaç/sonuç bildirir; 'az etkili olması' insanları vazgeçirmenin yolu olamaz.",
        "'In spite of' isim ya da V-ing alır; ardından çekimli cümle gelemez.",
        "'Will have' gelecek bildirir; past perfect ve geçmiş tarih ile uyuşmaz.",
        "'Whether' tek başına zarf cümleciği kuramaz ('or not' gerekir); geçmişe dönük varsayım da gelecek zamanla uyuşmaz.",
        ""
      ],
      tr: "İktisatçılar, tüketiciler şekerli içecekleri sınırın ötesinden kolayca satın alabilirse bunlara konacak bir verginin pek etkisi olmayacağı konusunda uyarıyor.",
      keywords: [["tax","vergi"], ["have little effect","pek etkisi olmamak"], ["consumer","tüketici"], ["across the border","sınırın ötesinde"]],
      tip: "'Little effect' olumsuz sonuçtur; onu doğuran koşulu ya da nedeni ara ve zaman uyumunu denetle."
    },
    {
      id: "ex09-sen-7",
      exam: "ex09",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "The orchard was planted on a south-facing slope ----.",
      options: [
        "for fear that the trees would get enough sun to bear fruit",
        "as if the trees are receiving plenty of sunlight",
        "so that the trees would get as much sun as possible",
        "in order that the sunlight to reach every tree",
        "no matter how much sunlight do the trees need"
      ],
      answer: 2,
      why: "Güneye bakan yamacın seçilmesinin amacı verilmelidir. Geçmiş ana cümleyle 'so that + would' amaç bildirir.",
      wrong: [
        "'-mesinden korkarak' demektir; meyve ağaçlarının yeterli güneş alması korkulacak bir şey değildir.",
        "'As if' benzetme yapar; yer seçiminin nedenini vermez, zaman uyumu da bozuktur.",
        "",
        "'In order that' çekimli fiil ister; ardından mastar gelemez.",
        "'No matter how much' ardından düz cümle dizilişi gelir; soru dizilişi hatalıdır."
      ],
      tr: "Ağaçlar mümkün olduğunca çok güneş alsın diye meyve bahçesi güneye bakan bir yamaca kuruldu.",
      keywords: [["orchard","meyve bahçesi"], ["slope","yamaç"], ["south-facing","güneye bakan"], ["as much as possible","mümkün olduğunca"]],
      tip: "Planlı bir eylemden sonra 'niçin?' diye sor: so that + would/could amaç bildirir."
    },
    {
      id: "ex09-sen-8",
      exam: "ex09",
      type: "sentence",
      topic: "sentence",
      level: 3,
      stem: "Just as a muscle weakens when it is not used, ----.",
      options: [
        "a language is easier to learn in childhood than in later life",
        "a language improves with every conversation its speaker has",
        "and a language that is rarely spoken is slowly forgotten",
        "a language fades when its speaker rarely practises it",
        "so that speaking a language requires constant practice"
      ],
      answer: 3,
      why: "'Just as + cümle, (so) + cümle' benzerlik kurar. 'Kullanılmayınca zayıflar' fikrinin karşılığı, seyrek kullanılan dilin silikleşmesidir.",
      wrong: [
        "Kullanılmamayla ilgili değildir; kasla kurulan benzerliği tamamlamaz.",
        "Kullandıkça gelişmeyi anlatır; oysa benzerlik kullanılmayınca zayıflama üzerinedir.",
        "Anlam yakındır ama 'just as' yan cümlesinden sonra ana cümle 'and' ile başlayamaz.",
        "",
        "'So that' yeni bir yan cümle açar; cümle ana cümlesiz kalır."
      ],
      tr: "Tıpkı kullanılmayan bir kasın zayıflaması gibi, konuşurunun nadiren kullandığı bir dil de silikleşir.",
      keywords: [["muscle","kas"], ["weaken","zayıflamak"], ["fade","silikleşmek, sönmek"], ["practise","pratik yapmak"]],
      tip: "'Just as' yapısında iki yarının mantığı birebir eşleşmelidir: kullanılmama → zayıflama."
    },
    {
      id: "ex09-sen-9",
      exam: "ex09",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "Despite being the smallest planet in the solar system, ----.",
      options: [
        "the metallic core of Mercury is surprisingly large",
        "Mercury has a surprisingly large metallic core",
        "there is a surprisingly large metallic core inside Mercury",
        "but Mercury has a surprisingly large metallic core",
        "Mercury, whose metallic core is surprisingly large"
      ],
      answer: 1,
      why: "'Despite being ...' yapısının gizli öznesi ana cümlenin öznesiyle aynı olmalıdır: en küçük gezegen Merkür'dür. Ana cümle ayrıca tam ve bağlaçsız olmalıdır.",
      wrong: [
        "Özne 'the core' olduğu için en küçük gezegenin çekirdek olduğu anlamı çıkar; askıda kalan yapı oluşur.",
        "",
        "'Being' eyleminin öznesi ana cümlede yer almıyor; yapı askıda kalır.",
        "'Despite' zaten zıtlık kurar; ana cümlenin başında 'but' kullanılamaz.",
        "Yalnızca isim + sıfat cümleciğidir; ana cümlenin çekimli fiili yoktur."
      ],
      tr: "Merkür, güneş sistemindeki en küçük gezegen olmasına rağmen şaşırtıcı derecede büyük bir metal çekirdeğe sahiptir.",
      keywords: [["despite","-e rağmen"], ["planet","gezegen"], ["metallic core","metal çekirdek"], ["surprisingly","şaşırtıcı biçimde"]],
      tip: "'Despite/After/By + V-ing ... ,' → virgülden sonraki ilk isim o eylemi yapan olmalıdır."
    },
    {
      id: "ex09-sen-10",
      exam: "ex09",
      type: "sentence",
      topic: "sentence",
      level: 3,
      stem: "People who volunteer regularly report greater satisfaction with their lives; however, ----.",
      options: [
        "they are also less likely to feel lonely than those who do not volunteer",
        "many charities therefore mention this benefit when they look for volunteers",
        "they tend to be more content than people who never do voluntary work",
        "it may be that happier people are simply more willing to volunteer",
        "similar results have been obtained in a number of other countries"
      ],
      answer: 3,
      why: "'However' ilk cümleden çıkarılabilecek 'gönüllülük mutlu eder' yorumunu sınırlamalıdır. Nedenselliğin ters yönde olabileceği uyarısı bunu yapar.",
      wrong: [
        "Olumlu bir bulgu daha ekler; 'however' ile kurulacak karşıtlık yoktur.",
        "Bulgunun sonucunu bildirir; 'therefore' da 'however' ile çelişir.",
        "Aynı bilgiyi başka sözcüklerle yineler; karşıtlık içermez.",
        "",
        "Bulguyu destekler; 'however' ise ona sınırlama getirmelidir."
      ],
      tr: "Düzenli olarak gönüllü çalışan insanlar yaşamlarından daha fazla memnun olduklarını bildiriyor; ancak belki de mutlu insanlar gönüllü olmaya daha yatkındır.",
      keywords: [["volunteer","gönüllü çalışmak"], ["satisfaction","memnuniyet"], ["willing","istekli"], ["report","bildirmek"]],
      tip: "'; however,' sonrası için seçenekleri 'destek mi, itiraz mı?' diye ikiye ayır; itiraz olanı seç."
    },
    {
      id: "ex09-et-1",
      exam: "ex09",
      type: "en_tr",
      topic: "en_tr",
      level: 3,
      stem: "Few historians would now claim that the empire collapsed for a single reason; most see its fall as the outcome of pressures that had been building up for generations.",
      options: [
        "Bugün imparatorluğun tek bir nedenle çöktüğünü ileri sürecek tarihçi pek azdır; çoğu, çöküşün nesiller boyu sürecek baskılara yol açtığını düşünür.",
        "Geçmişte pek az tarihçi imparatorluğun tek bir nedenle çöktüğünü ileri sürmüştü; çoğu, çöküşü nesillerdir birikmekte olan baskıların sonucu olarak görüyordu.",
        "Bugün tarihçilerin çoğu imparatorluğun çöküşünü tek bir nedene bağlamakta, nesillerdir biriken baskıların bunda pek az payı olduğunu ileri sürmektedir.",
        "Bugün pek çok tarihçi, imparatorluğun çöküşünün tek bir nedeni olup olmadığını sorgulamakta ve nesillerdir birikmekte olan baskıları anlamaya çalışmaktadır.",
        "Bugün imparatorluğun tek bir nedenle çöktüğünü ileri sürecek tarihçi pek azdır; çoğu, çöküşü nesillerdir birikmekte olan baskıların sonucu olarak görür."
      ],
      answer: 4,
      why: "'Few' (pek az), 'would now claim' (bugün ileri sürecek), 'outcome of' (sonucu) ve 'had been building up' (birikmekte olan) ögelerinin tümü korunuyor.",
      wrong: [
        "İkinci bölümde neden–sonuç yönü ters çevrilmiş: baskılar çöküşün sonucu değil nedenidir.",
        "'Now' ve 'see' şimdiki görüşü anlatır; burada zaman geçmişe kaydırılmış.",
        "'Few ... would claim' olumsuz anlamlıdır; burada tam tersine çoğunluğun tek nedeni savunduğu söyleniyor.",
        "'Sorgulamak' ve 'anlamaya çalışmak' kaynakta yok; 'outcome' (sonuç) anlamı da kaybolmuş.",
        ""
      ],
      tr: "Bugün imparatorluğun tek bir nedenle çöktüğünü ileri sürecek tarihçi pek azdır; çoğu, çöküşü nesillerdir birikmekte olan baskıların sonucu olarak görür.",
      keywords: [["few","pek az"], ["collapse","çökmek"], ["outcome","sonuç"], ["build up","birikmek"]],
      tip: "Çeviride önce miktar sözcüğünü (few/most), sonra zamanı ve neden–sonuç yönünü denetle."
    },
    {
      id: "ex09-et-2",
      exam: "ex09",
      type: "en_tr",
      topic: "en_tr",
      level: 3,
      stem: "Not only does the new method require far less water than conventional irrigation, but it also keeps the soil from becoming too salty for crops to grow in.",
      options: [
        "Yeni yöntem, geleneksel sulamaya göre çok daha az su gerektirmez, ancak toprağın ürün yetişemeyecek kadar tuzlanmasını önler.",
        "Yeni yöntem, geleneksel sulama kadar az su gerektirmekle kalmaz, tuzlanmış toprakların yeniden ürün verecek duruma gelmesini de sağlar.",
        "Yeni yöntem, geleneksel sulamaya göre çok daha az su gerektirdiği için toprağın ürün yetişemeyecek kadar tuzlanmasını da önler.",
        "Yeni yöntem, geleneksel sulamaya göre çok daha az su gerektirmekle kalmaz, toprağın ürün yetişemeyecek kadar tuzlanmasını da önler.",
        "Yeni yöntem, geleneksel sulamaya göre çok daha az su gerektirmekle kalmaz, tuzlu topraklarda bile bol ürün alınmasını da mümkün kılar."
      ],
      answer: 3,
      why: "'Not only ... but also' → '-mekle kalmaz, ... da'; 'keep from V-ing' → önlemek; 'too salty for crops to grow in' → ürün yetişemeyecek kadar tuzlu. Tüm ögeler korunmuştur.",
      wrong: [
        "'Not only' olumsuzluk sanılmış; kaynakta yöntemin daha az su gerektirdiği söyleniyor.",
        "'Far less than' eşitliğe dönüştürülmüş; tuzlanmayı önlemek yerine tuzlu toprağın iyileştirilmesi söylenmiş.",
        "İki ayrı üstünlük neden–sonuç ilişkisine çevrilmiş; kaynakta 'için' anlamı yok.",
        "",
        "Kaynak, toprağın tuzlanmasının önlendiğini söyler; tuzlu toprakta bol üründen söz etmez."
      ],
      tr: "Yeni yöntem, geleneksel sulamaya göre çok daha az su gerektirmekle kalmaz, toprağın ürün yetişemeyecek kadar tuzlanmasını da önler.",
      keywords: [["require","gerektirmek"], ["irrigation","sulama"], ["keep from","-mesini önlemek"], ["crop","ürün, ekin"]],
      tip: "'Not only' cümlenin fiilini olumsuz yapmaz; '-mekle kalmaz' kalıbını ara."
    },
    {
      id: "ex09-et-3",
      exam: "ex09",
      type: "en_tr",
      topic: "en_tr",
      level: 2,
      stem: "The more closely the witness was questioned about the night of the robbery, the less consistent her account became.",
      options: [
        "Tanık soygun gecesi hakkında ne kadar ayrıntılı sorgulandıysa anlattıkları o kadar tutarsızlaştı.",
        "Tanık soygun gecesi hakkında ne kadar ayrıntılı sorgulandıysa anlattıkları o kadar inandırıcı oldu.",
        "Tanığın anlattıkları tutarsız olduğu için soygun gecesi hakkında çok daha ayrıntılı sorgulanması gerekti.",
        "Tanık soygun gecesi hakkında ayrıntılı sorgulandı, ancak anlattıkları önceki ifadesiyle tutarlıydı.",
        "Tanık soygun gecesi hakkında ne kadar geç sorgulandıysa ayrıntıları o kadar az hatırladı."
      ],
      answer: 0,
      why: "'The more ..., the less ...' yapısı 'ne kadar ... o kadar ...' ile karşılanır; 'less consistent' daha az tutarlı, yani tutarsızlaşan anlatımdır.",
      wrong: [
        "",
        "'Less consistent' tutarlılığın azalmasıdır; burada olumlu bir gelişme söyleniyor.",
        "'The more ..., the less ...' birlikte değişimi neden cümlesine çevrilmiş ve yön ters dönmüş.",
        "Koşut değişim anlamı kaybolmuş; tutarsızlık yerine tutarlılık söylenmiş, 'önceki ifade' de eklenmiş.",
        "'More closely' (daha ayrıntılı) 'geç' olarak, 'less consistent' ise 'az hatırlamak' olarak değiştirilmiş."
      ],
      tr: "Tanık soygun gecesi hakkında ne kadar ayrıntılı sorgulandıysa anlattıkları o kadar tutarsızlaştı.",
      keywords: [["witness","tanık"], ["question","sorgulamak"], ["consistent","tutarlı"], ["account","anlatım, ifade"]],
      tip: "Çift karşılaştırmada iki yönü ayrı ayrı işaretle (artıyor / azalıyor) ve seçenekte ikisini de ara."
    },
    {
      id: "ex09-te-1",
      exam: "ex09",
      type: "tr_en",
      topic: "tr_en",
      level: 2,
      stem: "Köprünün onarımı tamamlanana kadar kamyonların şehir merkezinden geçmesine izin verilmeyecek.",
      options: [
        "Lorries will not be allowed to cross the bridge until the repair work in the city centre has been completed.",
        "Lorries were not allowed to pass through the city centre until the repair of the bridge had been completed.",
        "Lorries will only be allowed to pass through the city centre until the repair of the bridge has been completed.",
        "Lorries will not have to pass through the city centre once the repair of the bridge has been completed.",
        "Lorries will not be allowed to pass through the city centre until the repair of the bridge has been completed."
      ],
      answer: 4,
      why: "'-ana kadar' → until + present perfect, 'izin verilmeyecek' → will not be allowed to. Onarılan yer (bridge) ile geçilen yer (city centre) doğru yerleştirilmiştir.",
      wrong: [
        "Yerler karışmış: kaynakta onarılan köprüdür, geçilmesi yasaklanan ise şehir merkezidir.",
        "Kaynaktaki 'izin verilmeyecek' gelecek zamandır; bu cümle geçmişi anlatır.",
        "Anlam tersine dönmüş: onarım bitene kadar geçişe izin verileceği söyleniyor.",
        "'İzin verilmeyecek' yerine 'zorunda kalmayacak', '-ana kadar' yerine 'olur olmaz' anlamı verilmiş.",
        ""
      ],
      tr: "Lorries will not be allowed to pass through the city centre until the repair of the bridge has been completed.",
      keywords: [["lorry","kamyon"], ["be allowed to","-e izin verilmek"], ["repair","onarım"], ["complete","tamamlamak"]],
      tip: "Türkçe '-ana kadar'daki gelecek anlamı İngilizcede 'until + present simple/perfect' ile verilir, 'will' ile değil."
    },
    {
      id: "ex09-te-2",
      exam: "ex09",
      type: "tr_en",
      topic: "tr_en",
      level: 3,
      stem: "Arkeologlar, mezarın daha önce soyulmuş olabileceğinden kuşkulandıkları için içindeki bazı eşyaların eksik olmasına şaşırmadılar.",
      options: [
        "Since they were certain that the tomb had been robbed before, the archaeologists were not surprised that some of its contents were missing.",
        "Since some of its contents were missing, the archaeologists suspected that the tomb might have been robbed before.",
        "Since they suspected that the tomb might have been robbed before, the archaeologists were not surprised that some of its contents were missing.",
        "Although they suspected that the tomb might have been robbed before, the archaeologists were surprised that some of its contents were missing.",
        "Since they suspected that the tomb might be robbed soon, the archaeologists were not surprised that some of its contents were moved elsewhere."
      ],
      answer: 2,
      why: "'-dıkları için' → since, 'soyulmuş olabileceğinden' → might have been robbed (geçmişe dönük edilgen olasılık), 'şaşırmadılar' → were not surprised.",
      wrong: [
        "'Kuşkulandıkları' yerine 'emindiler' denmiş; olasılık anlamı kesinliğe dönüşmüş.",
        "Neden ile sonuç yer değiştirmiş; 'şaşırmadılar' bilgisi de yok olmuş.",
        "",
        "'İçin' neden ilişkisi zıtlığa çevrilmiş ve 'şaşırmadılar' olumlu yapılmış.",
        "'Daha önce soyulmuş olabileceği' geleceğe taşınmış, 'eksik' yerine 'başka yere taşınmış' denmiş."
      ],
      tr: "Since they suspected that the tomb might have been robbed before, the archaeologists were not surprised that some of its contents were missing.",
      keywords: [["suspect","kuşkulanmak"], ["tomb","mezar"], ["rob","soymak"], ["contents","içindekiler"]],
      tip: "'-mış olabilir' = may/might have V3; edilgense may/might have been V3."
    },
    {
      id: "ex09-te-3",
      exam: "ex09",
      type: "tr_en",
      topic: "tr_en",
      level: 2,
      stem: "Ülkede okuma yazma bilmeyenlerin oranı son elli yılda yarıdan fazla azalmış olsa da kırsal bölgelerde hâlâ yüksektir.",
      options: [
        "Although more than half of the country was illiterate fifty years ago, the rate is now high only in rural areas.",
        "The country's illiteracy rate has fallen by more than half over the past fifty years because it was so high in rural areas.",
        "Although the country's illiteracy rate has fallen by almost half over the past fifty years, it is rising again in rural areas.",
        "Although the country's illiteracy rate has fallen by more than half over the past fifty years, it is still high in rural areas.",
        "Although the country's illiteracy rate had fallen to less than half fifty years ago, it was still high in rural areas."
      ],
      answer: 3,
      why: "'Son elli yılda' → over the past fifty years + present perfect; 'yarıdan fazla azalmış' → fallen by more than half; 'olsa da' → although; 'hâlâ yüksektir' → is still high.",
      wrong: [
        "'Yarıdan fazla azalmış' yerine 'nüfusun yarısından fazlası bilmiyordu' denmiş; 'only' de eklenmiş.",
        "'Olsa da' zıtlığı neden ilişkisine çevrilmiş; 'hâlâ' anlamı da kaybolmuş.",
        "'Yarıdan fazla' 'neredeyse yarı' olmuş; 'hâlâ yüksek' yerine 'yeniden artıyor' denmiş.",
        "",
        "'Son elli yılda' yerine 'elli yıl önce' denmiş, zamanlar geçmişe kaydırılmış."
      ],
      tr: "Although the country's illiteracy rate has fallen by more than half over the past fifty years, it is still high in rural areas.",
      keywords: [["illiteracy rate","okuma yazma bilmeme oranı"], ["fall by","(miktarı) kadar düşmek"], ["rural","kırsal"], ["over the past","son ... içinde"]],
      tip: "'Fall by' azalma miktarını, 'fall to' ulaşılan düzeyi verir; sayı içeren çevirilerde bu edata bak."
    },
    {
      id: "ex09-dl-1",
      exam: "ex09",
      type: "dialogue",
      topic: "dialogue",
      level: 1,
      stem: "Guest: I booked a room with a view of the lake, but mine overlooks the car park.\nReceptionist: ----\nGuest: Yes, here it is. You can see the room type on the second line.\nReceptionist: You're right. I'll have your luggage moved straight away.",
      options: [
        "I see. How many nights are you planning to stay with us?",
        "I'm sorry. Do you have your booking confirmation with you?",
        "The lake is only a five-minute walk from the hotel, you know.",
        "I'm afraid all the spaces in the car park are taken at the moment.",
        "Of course. Would you rather pay in cash or by credit card?"
      ],
      answer: 1,
      why: "Konuk 'Yes, here it is' diyerek üzerinde oda tipi yazan bir belge gösteriyor; demek ki görevli rezervasyon onayını istemiştir.",
      wrong: [
        "Süre sorusuna 'Yes, here it is' diye yanıt verilmez.",
        "",
        "Bir şey istenmiyor; konuğun belge uzatması karşılıksız kalır.",
        "Konuk park yeri istemiyor; 'here it is' yanıtı buna uymaz.",
        "Seçim sorusuna 'Yes' denmez; oda tipi de ödemeyle ilgili değildir."
      ],
      tr: "Konuk: Göl manzaralı bir oda ayırtmıştım ama benimki otoparka bakıyor.\nGörevli: Özür dilerim. Rezervasyon onayınız yanınızda mı?\nKonuk: Evet, işte burada. Oda tipini ikinci satırda görebilirsiniz.\nGörevli: Haklısınız. Bavullarınızı hemen taşıtıyorum.",
      keywords: [["overlook","(bir yere) bakmak"], ["booking confirmation","rezervasyon onayı"], ["straight away","hemen"]],
      tip: "'Here it is' bir nesnenin istendiğini gösterir; boşlukta o nesneyi isteyen soruyu ara."
    },
    {
      id: "ex09-dl-2",
      exam: "ex09",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Selin: The museum has started charging visitors who want to take photographs.\nOwen: ----\nSelin: That was my first thought, too, but the director says the money goes entirely to restoration.\nOwen: In that case, I suppose it's a reasonable price to pay.",
      options: [
        "It sounds like just another way of making money out of tourists.",
        "When exactly did they introduce the new rule?",
        "Restoration work must be costing them a great deal.",
        "I've never been very keen on taking pictures in museums, to be honest.",
        "That's good news for anyone who enjoys photography."
      ],
      answer: 0,
      why: "Selin aynı şeyi düşündüğünü söyleyip 'but' ile paranın onarıma harcandığını ekliyor. Boşlukta bunun çürüttüğü olumsuz yargı, yani amacın para kazanmak olduğu düşüncesi bulunmalıdır.",
      wrong: [
        "",
        "Bu bir sorudur; 'That was my first thought, too' ancak bir görüşe karşılık olabilir.",
        "Paranın onarıma gittiği henüz söylenmedi; ayrıca 'but' ile gelen açıklama bu görüşe karşıt olmazdı.",
        "Kişisel bir alışkanlıktır; 'ilk düşüncem' ve 'but the director says' ile bağlanmaz.",
        "Ücret alınması fotoğraf sevenler için iyi haber değildir; durumla çelişir."
      ],
      tr: "Selin: Müze, fotoğraf çekmek isteyen ziyaretçilerden ücret almaya başladı.\nOwen: Turistlerden para kazanmanın bir başka yolu gibi görünüyor.\nSelin: Benim de ilk aklıma gelen buydu ama müdür paranın tamamının onarıma gittiğini söylüyor.\nOwen: O hâlde sanırım ödemeye değer, makul bir ücret.",
      keywords: [["charge","ücret almak"], ["restoration","onarım"], ["reasonable","makul"], ["entirely","tamamen"]],
      tip: "'My first thought, too, but ...' → boşluk, 'but' sonrasındaki bilginin düzelttiği bir görüştür."
    },
    {
      id: "ex09-dl-3",
      exam: "ex09",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Editor: Your article on the harbour fire is excellent, but I can't print it yet.\nJournalist: ----\nEditor: No, the length is fine. You quote only one source for the claim that the alarms had been switched off.\nJournalist: I see. I'll try to get hold of the night guard this afternoon.",
      options: [
        "Why not? Should I have interviewed more people?",
        "When do you need the final version by?",
        "What's the problem? Have I gone over the word limit?",
        "How soon will there be enough room for it in the paper?",
        "Who else has read it apart from you?"
      ],
      answer: 2,
      why: "Editörün 'No, the length is fine' yanıtı, gazetecinin yazının uzunluğunu sorduğunu gösterir; 'word limit' buna karşılık gelir.",
      wrong: [
        "'No, the length is fine' buna yanıt olmaz; üstelik editör gerçekten tek kaynaktan yakınıyor, 'No' demezdi.",
        "Zaman sorusuna 'No' ile ve uzunluktan söz ederek yanıt verilmez.",
        "",
        "'How soon' sorusuna 'No' ile yanıt verilmez; editör de yer sorunundan değil kaynak eksikliğinden söz ediyor.",
        "'Who' sorusuna 'No' ile yanıt verilmez."
      ],
      tr: "Editör: Liman yangını hakkındaki yazın çok iyi ama henüz basamam.\nGazeteci: Sorun ne? Sözcük sınırını mı aştım?\nEditör: Hayır, uzunluğu iyi. Alarmların kapatılmış olduğu iddiası için yalnızca tek kaynak gösteriyorsun.\nGazeteci: Anlıyorum. Bu öğleden sonra gece bekçisine ulaşmaya çalışacağım.",
      keywords: [["quote a source","kaynak göstermek, alıntılamak"], ["switch off","kapatmak"], ["get hold of","-e ulaşmak"], ["word limit","sözcük sınırı"]],
      tip: "'No, the X is fine' yanıtında X boşluktaki sorunun konusudur (length → word limit)."
    },
    {
      id: "ex09-dl-4",
      exam: "ex09",
      type: "dialogue",
      topic: "dialogue",
      level: 3,
      stem: "Patient: My blood pressure was high at the clinic, yet it's always normal when I measure it at home.\nDoctor: That's not unusual. Some people become anxious in medical settings.\nPatient: So does that mean I can ignore the reading you took?\nDoctor: ----\nPatient: All right. I'll write down the figures every morning and evening until then.",
      options: [
        "Certainly. Just come back if you ever start to feel unwell.",
        "Not at all. We should start treatment today without taking further measurements.",
        "Unfortunately not. Most home devices are unreliable, so please stop using yours.",
        "Not quite. Please keep a record at home and bring it to me in two weeks.",
        "That depends. Had you eaten anything or been running before you arrived?"
      ],
      answer: 3,
      why: "Hasta 'All right' ile bir isteği kabul ediyor, değerleri 'until then' yazacağını söylüyor. Boşlukta hem evde kayıt tutma isteği hem de belirli bir tarih bulunmalıdır.",
      wrong: [
        "Ölçümü önemsememesini söyler; o zaman hastanın her gün not tutması ve 'until then' boşta kalırdı.",
        "Yeni ölçüm yapılmayacağını söyler; hastanın değerleri yazacağını belirtmesiyle çelişir.",
        "Ev cihazını bırakmasını ister; hasta ise evde ölçüm yapmayı kabul ediyor.",
        "",
        "Bir soru soruluyor; hastanın 'All right' ve 'until then' demesi buna yanıt değildir."
      ],
      tr: "Hasta: Tansiyonum klinikte yüksek çıktı ama evde ölçtüğümde hep normal.\nDoktor: Bu alışılmadık bir şey değil. Bazı insanlar sağlık ortamlarında kaygılanır.\nHasta: Yani sizin ölçtüğünüz değeri göz ardı edebilir miyim?\nDoktor: Tam olarak değil. Lütfen evde kayıt tutun ve iki hafta sonra bana getirin.\nHasta: Tamam. O zamana kadar değerleri her sabah ve akşam yazacağım.",
      keywords: [["blood pressure","tansiyon"], ["reading","ölçüm değeri"], ["ignore","göz ardı etmek"], ["keep a record","kayıt tutmak"]],
      tip: "'Until then' boşlukta bir zaman noktası, 'All right' ise bir istek olduğunu gösterir; ikisini birden ara."
    },
    {
      id: "ex09-dl-5",
      exam: "ex09",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Nadia: Our choir wants to record the old harvest songs before the last people who know them are gone.\nBen: ----\nNadia: There are, but they give only the tunes. The way singers decorated them in performance was never written down.\nBen: Then your recordings will preserve something no book can.",
      options: [
        "How many people can still sing them from memory?",
        "Is the choir going to perform them abroad as well?",
        "Aren't there several printed collections of those songs already?",
        "Do you think young people would really want to listen to them today?",
        "Where are you planning to make the recordings?"
      ],
      answer: 2,
      why: "'There are, but they give only the tunes' kısa yanıtı 'Are(n't) there ...?' sorusunu gerektirir; ezgileri veren 'they' basılı derlemelerdir. Son satırdaki 'no book can' da bunu doğrular.",
      wrong: [
        "'How many' sorusuna 'There are, but ...' yanıtı verilmez; 'they give only the tunes' de kişileri anlatamaz.",
        "'Is the choir ...?' sorusunun yanıtı 'It is' olurdu; 'There are' uymaz.",
        "",
        "'Do you think' sorusuna 'There are' ile yanıt verilmez; 'only the tunes' açıklaması da boşta kalır.",
        "Yer sorusudur; 'There are, but they give only the tunes' bir yer bildirmez."
      ],
      tr: "Nadia: Koromuz eski hasat şarkılarını, onları bilen son insanlar da aramızdan ayrılmadan kaydetmek istiyor.\nBen: O şarkıların zaten birkaç basılı derlemesi yok mu?\nNadia: Var ama yalnızca ezgileri veriyorlar. Şarkıcıların icra sırasında bunları nasıl süslediği hiç yazıya geçirilmedi.\nBen: O hâlde kayıtlarınız hiçbir kitabın koruyamayacağı bir şeyi koruyacak.",
      keywords: [["choir","koro"], ["harvest","hasat"], ["tune","ezgi"], ["preserve","korumak"]],
      tip: "Kısa yanıtın yardımcı fiiline bak: 'There are' ← 'Are there ...?'; ardından zamirin (they) neyi karşıladığını sor."
    },
    {
      id: "ex09-rs-1",
      exam: "ex09",
      type: "restate",
      topic: "restate",
      level: 3,
      stem: "The witness was the last person anyone expected to change his story.",
      options: [
        "As everyone had expected, the witness was the last person to change his story.",
        "Nobody had thought it at all likely that the witness would alter his account.",
        "Nobody believed the witness any longer after he had changed his story.",
        "Everyone had expected that the witness would be the last person to tell his story.",
        "It came as no surprise to anyone when the witness altered his account of the events."
      ],
      answer: 1,
      why: "'The last person anyone expected to ...' deyimi 'bunu yapması en az beklenen kişi' demektir; 'nobody had thought it at all likely' aynı anlamı verir.",
      wrong: [
        "'The last person anyone expected' deyimi sıra bildirmez; burada sözcük anlamıyla alınmış.",
        "",
        "Tanığa inanılıp inanılmadığı kaynakta söylenmiyor.",
        "Anlatma sırası ve beklenti eklenmiş; ifade değiştirme anlamı kaybolmuş.",
        "Tam tersi bir anlam verir; kaynakta bu durum hiç beklenmemektedir."
      ],
      tr: "Tanık, ifadesini değiştirmesi beklenecek en son kişiydi.",
      keywords: [["witness","tanık"], ["the last person to","-mesi en az beklenen kişi"], ["alter","değiştirmek"], ["account","ifade, anlatım"]],
      tip: "'The last person/thing' sıra değil düşük olasılık bildirebilir; bağlamda 'expect' varsa deyim olarak düşün."
    },
    {
      id: "ex09-rs-2",
      exam: "ex09",
      type: "restate",
      topic: "restate",
      level: 2,
      stem: "Sales of printed encyclopaedias had been falling for years before free online alternatives appeared.",
      options: [
        "It was the arrival of free online alternatives that caused sales of printed encyclopaedias to start falling.",
        "Sales of printed encyclopaedias went on falling for years after free alternatives had appeared on the internet.",
        "Printed encyclopaedias had not been sold for years by the time free alternatives appeared on the internet.",
        "Free online alternatives were created because sales of printed encyclopaedias had been falling for years.",
        "The decline in sales of printed encyclopaedias began well before free alternatives became available on the internet."
      ],
      answer: 4,
      why: "'Had been falling for years before' düşüşün çevrim içi seçeneklerden yıllar önce başladığını söyler; 'the decline ... began well before' aynı sıralamayı korur.",
      wrong: [
        "Düşüşün nedeni çevrim içi seçenekler gösterilmiş; kaynakta düşüş onlardan önce başlıyor.",
        "Zaman sırası değişmiş; kaynak sonrasını değil öncesini anlatıyor.",
        "Satışların düşmesi, tamamen durması olarak değiştirilmiş.",
        "Kaynakta olmayan bir neden–sonuç ilişkisi eklenmiş.",
        ""
      ],
      tr: "Ücretsiz çevrim içi seçenekler ortaya çıkmadan önce basılı ansiklopedilerin satışları yıllardır düşmekteydi.",
      keywords: [["sales","satışlar"], ["decline","düşüş"], ["alternative","seçenek"], ["available","erişilebilir"]],
      tip: "Past perfect içeren cümlede olayların sırasını çiz; seçenekte hem sıra hem de eklenmiş neden–sonuç ilişkisini denetle."
    },
    {
      id: "ex09-rs-3",
      exam: "ex09",
      type: "restate",
      topic: "restate",
      level: 3,
      stem: "The committee rejected the proposal not so much because of its cost as because it lacked a clear timetable.",
      options: [
        "The absence of a clear timetable played a greater part than cost in the committee's decision to turn down the proposal.",
        "Although the timetable was also unclear, it was mainly the cost of the proposal that led the committee to turn it down.",
        "The committee would have accepted the proposal without a clear timetable if it had cost considerably less.",
        "The committee turned down the proposal since its cost and its unclear timetable worried the members to the same extent.",
        "As the proposal lacked a clear timetable, the committee was unable to estimate how much it would cost."
      ],
      answer: 0,
      why: "'Not so much because of X as because of Y' = asıl neden X değil Y'dir. 'Played a greater part than cost' bu ağırlık farkını tam olarak verir.",
      wrong: [
        "",
        "Ağırlık ters çevrilmiş; kaynakta asıl neden takvim eksikliğidir.",
        "Maliyetin belirleyici olduğunu ileri sürer; kaynakta ikincil nedendir.",
        "'Not so much ... as' eşitlik bildirmez; ikinci neden daha ağır basar.",
        "Reddetme bilgisi yok olmuş, iki neden arasında yeni bir ilişki kurulmuş."
      ],
      tr: "Komite öneriyi, maliyetinden çok net bir takvimden yoksun olduğu için reddetti.",
      keywords: [["reject","reddetmek"], ["turn down","reddetmek"], ["lack","-den yoksun olmak"], ["timetable","takvim"]],
      tip: "'Not so much X as Y' → ağırlık Y'de. X tümüyle yok sayılmaz, yalnızca ikincildir."
    },
    {
      id: "ex09-rs-4",
      exam: "ex09",
      type: "restate",
      topic: "restate",
      level: 1,
      stem: "Anyone who enters the laboratory must wear protective glasses, whether or not experiments are in progress.",
      options: [
        "Protective glasses must be worn in the laboratory only when experiments are being carried out.",
        "Those carrying out experiments in the laboratory must wear protective glasses, but other people need not.",
        "People who enter the laboratory are advised to wear protective glasses, particularly during experiments.",
        "Protective glasses are compulsory for everybody in the laboratory, even when no experiments are being carried out.",
        "Nobody may enter the laboratory while experiments are in progress, even if they are wearing protective glasses."
      ],
      answer: 3,
      why: "'Anyone ... must' → 'compulsory for everybody'; 'whether or not experiments are in progress' → 'even when no experiments are being carried out'. Kapsam ve zorunluluk korunmuştur.",
      wrong: [
        "'Whether or not' iki durumu da kapsar; 'only when' ise zorunluluğu daraltır.",
        "Kaynakta kural herkes için geçerlidir; burada bir bölümü dışarıda bırakılmış.",
        "'Must' zorunluluktur; öneriye (are advised) indirgenmiş.",
        "",
        "Kaynak giriş yasağı değil gözlük zorunluluğu bildirir."
      ],
      tr: "Deney yapılıyor olsun ya da olmasın, laboratuvara giren herkes koruyucu gözlük takmak zorundadır.",
      keywords: [["protective","koruyucu"], ["compulsory","zorunlu"], ["in progress","sürmekte"], ["carry out","yürütmek"]],
      tip: "Restatement'ta kapsamı (anyone), kipliği (must) ve koşulu (whether or not) tek tek işaretle."
    },
    {
      id: "ex09-pc-1",
      exam: "ex09",
      type: "paragraph",
      topic: "paragraph",
      level: 2,
      stem: "Concrete is strong when it is compressed but weak when it is stretched. A plain concrete beam therefore tends to crack along its lower side, where the load pulls the material apart. ---- The two materials work well together, partly because they expand by almost the same amount when the temperature rises. As a result, reinforced concrete has become one of the most widely used building materials in the world.",
      options: [
        "Builders in earlier centuries avoided the problem by using stone arches instead of straight beams.",
        "Engineers overcome this weakness by placing steel bars inside the concrete before it sets.",
        "Cracks of this kind can usually be found by inspecting the beam at regular intervals.",
        "Producing the cement used in concrete releases large quantities of carbon dioxide.",
        "Many bridges and dams built of concrete a century ago are nevertheless still in use."
      ],
      answer: 1,
      why: "Sonraki cümledeki 'the two materials' ve 'reinforced concrete', boşlukta ikinci bir malzemenin (çelik) tanıtılmasını gerektirir; 'this weakness' de önceki cümleye bağlanır.",
      wrong: [
        "Beton ile birlikte çalışan ikinci bir malzeme vermez; 'reinforced concrete' sonucuna da götürmez.",
        "",
        "Çatlakların bulunmasından söz eder; sonraki 'the two materials' ifadesi dayanaksız kalır.",
        "Çevresel etkiye geçer; ne önceki zayıflıkla ne de iki malzemeyle bağlantı kurar.",
        "Dayanıklılık örneği verir ama betona eşlik eden ikinci malzemeyi tanıtmaz."
      ],
      tr: "Beton sıkıştırıldığında güçlü, gerildiğinde ise zayıftır. Bu yüzden donatısız bir beton kiriş, yükün malzemeyi çekip ayırmaya zorladığı alt kenarı boyunca çatlama eğilimindedir. Mühendisler bu zayıflığı, beton sertleşmeden önce içine çelik çubuklar yerleştirerek giderir. İki malzeme birlikte iyi çalışır; bunun bir nedeni, sıcaklık yükseldiğinde hemen hemen aynı miktarda genleşmeleridir. Bunun sonucunda betonarme, dünyada en yaygın kullanılan yapı malzemelerinden biri olmuştur.",
      keywords: [["compress","sıkıştırmak"], ["beam","kiriş"], ["expand","genleşmek"], ["reinforced concrete","betonarme"]],
      tip: "Boşluktan sonraki 'the two ...', 'these ...', 'such ...' ifadeleri boşlukta tanıtılması gereken ögeyi söyler."
    },
    {
      id: "ex09-pc-2",
      exam: "ex09",
      type: "paragraph",
      topic: "paragraph",
      level: 2,
      stem: "---- A driver who saves ten minutes thanks to a new lane, for example, may start making trips that were previously not worth the trouble, and others may switch from trains to cars. Within a few years, the wider road is often as crowded as the old one was. Planners call this phenomenon 'induced demand', and some cities have concluded that it makes little sense to go on adding lanes.",
      options: [
        "Public transport is cheaper than driving in most large cities.",
        "Motorists tend to overestimate the amount of time they lose in heavy traffic every day.",
        "Wide roads have fewer serious accidents than narrow ones do.",
        "Most new roads are paid for by the people who drive on them.",
        "Building more road space does not necessarily put an end to traffic jams."
      ],
      answer: 4,
      why: "Örnek, yeni şeridin yeni yolculuklar doğurduğunu, yolun yine dolduğunu gösterir. Giriş cümlesi bu örneğin kanıtladığı genel yargı olmalıdır: yol genişletmek sıkışıklığı her zaman bitirmez.",
      wrong: [
        "Paragraf maliyet karşılaştırması yapmıyor; verilen örnek bu yargıyı desteklemez.",
        "Örnekte gerçekten kazanılan on dakika anlatılıyor; yanlış tahminden söz edilmiyor.",
        "Kaza konusu paragrafın hiçbir yerinde geçmiyor.",
        "Yolların finansmanı ile yeni şeridin yarattığı ek trafik arasında bağ yoktur.",
        ""
      ],
      tr: "Daha fazla yol alanı açmak trafik sıkışıklığına her zaman son vermez. Örneğin yeni bir şerit sayesinde on dakika kazanan bir sürücü, daha önce zahmetine değmeyen yolculuklar yapmaya başlayabilir; başkaları da trenden otomobile geçebilir. Birkaç yıl içinde genişletilen yol çoğu zaman eskisi kadar kalabalık olur. Plancılar bu olguya 'uyarılmış talep' adını verir; bazı kentler de şerit eklemeyi sürdürmenin pek anlamı olmadığı sonucuna varmıştır.",
      keywords: [["lane","şerit"], ["traffic jam","trafik sıkışıklığı"], ["induced demand","uyarılmış talep"], ["switch to","-e geçmek"]],
      tip: "Boşluk ilk cümledeyse 'for example' ile verilen örneğin neyi kanıtladığını sor; cevap o genellemedir."
    },
    {
      id: "ex09-pc-3",
      exam: "ex09",
      type: "paragraph",
      topic: "paragraph",
      level: 3,
      stem: "Seed banks keep samples of crop varieties at low temperatures so that they can be used in the future. When the war in Syria made it impossible to work at an important collection near Aleppo, its researchers turned to the Svalbard Global Seed Vault in Arctic Norway, where copies of their samples had been stored. In 2015 they withdrew some of these and planted them in Lebanon and Morocco. ----",
      options: [
        "Until then, no seeds from the Middle East had ever been accepted by the vault.",
        "Nobody can therefore say with any certainty whether seeds stored in this way are still able to grow.",
        "Part of the harvest was later sent back to the vault to replace what had been taken out.",
        "This was the reason why the collection near Aleppo had been founded in the first place.",
        "Norway, on the other hand, produces only a small share of the cereals that it consumes."
      ],
      answer: 2,
      why: "Olaylar sırayla anlatılıyor: kopyalar saklandı, bir bölümü çekildi, ekildi. Doğal devam, elde edilen ürünün çekilen örneklerin yerine konmasıdır.",
      wrong: [
        "Metinde kopyaların orada zaten saklandığı söyleniyor; bununla çelişir.",
        "Tohumların çıkarılıp ekilmesi böyle bir sonuca götürmez; 'therefore' dayanaksızdır.",
        "",
        "Koleksiyon savaştan önce vardı; sonradan yapılan ekim onun kuruluş nedeni olamaz.",
        "Norveç'in tahıl üretimi paragrafın konusu değildir; anlatılan olaylar zinciri kopar."
      ],
      tr: "Tohum bankaları, gelecekte kullanılabilmesi için tarım bitkisi çeşitlerinin örneklerini düşük sıcaklıkta saklar. Suriye'deki savaş Halep yakınlarındaki önemli bir koleksiyonda çalışmayı olanaksız kılınca oradaki araştırmacılar, örneklerinin kopyalarının saklandığı, Norveç'in Arktik bölgesindeki Svalbard Küresel Tohum Deposu'na başvurdu. 2015'te bunların bir bölümünü çekip Lübnan ve Fas'ta ektiler. Hasadın bir kısmı daha sonra, alınanların yerine konmak üzere depoya geri gönderildi.",
      keywords: [["seed vault","tohum deposu"], ["crop variety","tarım bitkisi çeşidi"], ["withdraw","geri çekmek, almak"], ["harvest","hasat"]],
      tip: "Son cümle sorularında zaman sırasını izle; doğru seçenek zinciri bir adım ileri götürür, yeni konu açmaz."
    },
    {
      id: "ex09-pc-4",
      exam: "ex09",
      type: "paragraph",
      topic: "paragraph",
      level: 3,
      stem: "Cargo ships that sail without a full load take in water from the harbour to remain stable. This ballast water is pumped out again when goods are loaded at the next port. ---- The zebra mussel, for instance, reached the Great Lakes of North America in this way in the 1980s and has since blocked the pipes of power stations and water plants. An international convention now requires ships to treat the water before releasing it.",
      options: [
        "With it go countless organisms, some of which establish themselves in waters far from home.",
        "Without this practice, a half-empty ship could easily overturn in a severe storm.",
        "Loading a large vessel can take several days, depending on the type of cargo it carries.",
        "The ports of North America handle far more freight today than they did a century ago.",
        "Oil that leaks from the engine during this process can harm fish and seabirds."
      ],
      answer: 0,
      why: "'The zebra mussel, for instance, reached ... in this way' cümlesi, boşlukta canlıların balast suyuyla taşındığını söyleyen genel bir yargı ister; 'With it' de önceki 'ballast water'a bağlanır.",
      wrong: [
        "",
        "Uygulamanın yararını anlatır; ardından gelen midye örneği buna örnek olamaz.",
        "Yükleme süresinden söz eder; 'for instance' ile verilen canlı türüyle bağ kurmaz.",
        "Yük hacmi konusudur; midyenin bir yere 'bu yolla' ulaşmasını hazırlamaz.",
        "Petrol kirliliğini anlatır; zebra midyesi buna değil taşınan canlılara örnektir."
      ],
      tr: "Tam yük almadan yola çıkan yük gemileri dengede kalmak için limandan su alır. Bu balast suyu, bir sonraki limanda yük alınırken dışarı pompalanır. Suyla birlikte sayısız canlı da boşalır; bunların bazıları yurtlarından uzak sulara yerleşir. Örneğin zebra midyesi 1980'lerde Kuzey Amerika'daki Büyük Göller'e bu yolla ulaşmış, o zamandan beri elektrik santrallerinin ve su tesislerinin borularını tıkamıştır. Artık uluslararası bir sözleşme, gemilerin suyu boşaltmadan önce arıtmasını zorunlu kılmaktadır.",
      keywords: [["ballast water","balast suyu"], ["cargo","yük"], ["mussel","midye"], ["convention","sözleşme"], ["treat","arıtmak"]],
      tip: "'X, for instance' boşluktan sonra geliyorsa boşluk, X'in örneği olduğu genellemedir."
    },
    {
      id: "ex09-ir-1",
      exam: "ex09",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) The way an orchestra sounds depends to a large extent on the hall in which it plays. (II) Hard surfaces reflect sound waves, so that the music seems to linger after the players have stopped. (III) Most orchestras ask their members to rehearse together several times a week. (IV) Soft materials such as curtains, by contrast, absorb the waves and shorten this effect. (V) Architects therefore combine both kinds of surface in order to achieve the right balance.",
      options: ["I","II","III","IV","V"],
      answer: 2,
      why: "Paragraf salondaki yüzeylerin sesi nasıl etkilediğini anlatır. Orkestra üyelerinin prova sıklığı bu konunun dışındadır ve sert–yumuşak yüzey karşılaştırmasını böler.",
      wrong: [
        "Konuyu tanıtan giriş cümlesidir: ses salona bağlıdır.",
        "Salonun etkisini açıklamaya sert yüzeylerle başlar; sonraki karşıtlığın ilk yarısıdır.",
        "",
        "'By contrast' ile sert yüzeylere karşı yumuşak malzemeleri verir; (II) ile doğrudan bağlıdır.",
        "'Both kinds of surface' ile sert ve yumuşak yüzeyleri toplayıp sonucu bildirir."
      ],
      tr: "(I) Bir orkestranın nasıl duyulduğu büyük ölçüde çaldığı salona bağlıdır. (II) Sert yüzeyler ses dalgalarını yansıtır, böylece müzik çalgıcılar durduktan sonra da sürüyormuş gibi gelir. (III) Çoğu orkestra üyelerinden haftada birkaç kez birlikte prova yapmalarını ister. (IV) Perde gibi yumuşak malzemeler ise dalgaları emer ve bu etkiyi kısaltır. (V) Bu nedenle mimarlar doğru dengeyi sağlamak için iki tür yüzeyi bir arada kullanır.",
      keywords: [["reflect","yansıtmak"], ["linger","sürmek, oyalanmak"], ["absorb","emmek"], ["rehearse","prova yapmak"]],
      tip: "'By contrast', 'both', 'this effect' gibi bağlayıcıların neye dayandığını bul; zinciri kesen cümle dışarıda kalır."
    },
    {
      id: "ex09-ir-2",
      exam: "ex09",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) Lichens are not single organisms but partnerships between a fungus and an alga or a cyanobacterium. (II) The fungus provides shelter and moisture, while its partner produces food by photosynthesis. (III) Mushrooms, some of which are poisonous, are the fruiting bodies of certain fungi. (IV) This cooperation enables lichens to survive on bare rock and in polar regions, where few plants can grow. (V) Because they absorb substances directly from the air, however, many of them are sensitive to pollution.",
      options: ["I","II","III","IV","V"],
      answer: 2,
      why: "Paragraf likenlerdeki ortaklığı ve sonuçlarını anlatır. Mantarların (mushroom) zehirli olup olmaması yalnızca 'fungus' sözcüğüyle çağrışım kurar; 'This cooperation' ile (II) arasını da böler.",
      wrong: [
        "Likenin bir ortaklık olduğunu tanıtan konu cümlesidir.",
        "Ortaklığın nasıl işlediğini, tarafların katkısını açıklar.",
        "",
        "'This cooperation' ile (II)'deki ortaklığa gönderme yapar ve sonucunu verir.",
        "'They' likenlerdir; dayanıklılığa karşın bir zayıflıklarını ekler."
      ],
      tr: "(I) Likenler tek bir canlı değil, bir mantar ile bir alg ya da siyanobakteri arasındaki ortaklıklardır. (II) Mantar barınak ve nem sağlarken ortağı fotosentezle besin üretir. (III) Bazıları zehirli olan şapkalı mantarlar, belirli mantar türlerinin üreme yapılarıdır. (IV) Bu iş birliği, likenlerin çıplak kayalarda ve az sayıda bitkinin yetişebildiği kutup bölgelerinde yaşamasını sağlar. (V) Ancak maddeleri doğrudan havadan emdikleri için birçoğu kirliliğe duyarlıdır.",
      keywords: [["lichen","liken"], ["fungus","mantar"], ["moisture","nem"], ["sensitive to","-e duyarlı"]],
      tip: "Ortak bir sözcük (fungus) taşıması cümleyi konuya ait yapmaz; 'this + isim'in hangi cümleye bağlandığına bak."
    },
    {
      id: "ex09-ir-3",
      exam: "ex09",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) Price discrimination means charging different customers different prices for the same product. (II) Airlines, for example, sell seats on a single flight at widely varying prices, depending largely on when they are booked. (III) Student discounts in cinemas rest on the same principle, since young people generally have less to spend. (IV) The practice allows firms to sell places that would otherwise remain empty. (V) Cinema attendance has fallen in many countries since online film services became popular.",
      options: ["I","II","III","IV","V"],
      answer: 4,
      why: "Paragraf fiyat farklılaştırmasını tanımlar, örnekler ve yararını açıklar. Sinema seyircisinin azalması yalnızca 'cinema' sözcüğüyle bağlantılıdır; fiyatlandırmaya ilişkin bir şey söylemez.",
      wrong: [
        "Kavramı tanımlayan giriş cümlesidir.",
        "Tanımlanan uygulamaya 'for example' ile ilk örneği verir.",
        "'The same principle' ile ikinci örneği ekler.",
        "'The practice' ile konuya döner ve firmalara yararını açıklar.",
        ""
      ],
      tr: "(I) Fiyat farklılaştırması, aynı ürün için farklı müşterilerden farklı fiyatlar istemek demektir. (II) Örneğin havayolları tek bir uçuştaki koltukları, büyük ölçüde ne zaman ayırtıldığına bağlı olarak çok farklı fiyatlarla satar. (III) Sinemalardaki öğrenci indirimi de aynı ilkeye dayanır, çünkü gençlerin genellikle harcayacak parası daha azdır. (IV) Bu uygulama, firmaların aksi hâlde boş kalacak yerleri satmasını sağlar. (V) Çevrim içi film hizmetleri yaygınlaştığından beri birçok ülkede sinemaya gidenlerin sayısı azalmıştır.",
      keywords: [["price discrimination","fiyat farklılaştırması"], ["charge","(ücret) istemek"], ["principle","ilke"], ["attendance","katılım, seyirci sayısı"]],
      tip: "Son cümle de konu dışı olabilir: yalnızca bir örnekte geçen sözcüğü (cinema) sürdürüyorsa kuşkulan."
    },
    {
      id: "ex09-ir-4",
      exam: "ex09",
      type: "irrelevant",
      topic: "irrelevant",
      level: 3,
      stem: "(I) Before the nineteenth century, most towns kept their own local time, based on the position of the Sun. (II) Some of the oldest known sundials, made more than three thousand years ago, have been found in Egypt. (III) Differences of a few minutes between neighbouring places hardly mattered as long as people travelled slowly. (IV) The railways changed this, because a timetable was of little use if every station followed a different clock. (V) British railway companies therefore began to adopt London time in the 1840s, and most towns gradually followed.",
      options: ["I","II","III","IV","V"],
      answer: 1,
      why: "Paragraf yerel saatlerden ortak saate geçişi anlatır. Mısır'da bulunan güneş saatleri yalnızca 'Sun' sözcüğüyle çağrışım kurar ve (I) ile (III) arasındaki akışı keser.",
      wrong: [
        "Konuyu tanıtır: her kentin kendi yerel saati vardı.",
        "",
        "Kentler arasındaki saat farkını ele alır; (I)'deki yerel saat bilgisinin devamıdır.",
        "'This' farkların önemsiz oluşudur; demiryolunun getirdiği değişimi anlatır.",
        "'Therefore' ile sorunun çözümünü, ortak saatin benimsenmesini verir."
      ],
      tr: "(I) On dokuzuncu yüzyıldan önce çoğu kent, Güneş'in konumuna dayanan kendi yerel saatini kullanırdı. (II) Bilinen en eski güneş saatlerinden bazıları, üç bin yıldan uzun bir süre önce yapılmış olup Mısır'da bulunmuştur. (III) İnsanlar yavaş yolculuk ettiği sürece komşu yerler arasındaki birkaç dakikalık farkların pek önemi yoktu. (IV) Demiryolları bunu değiştirdi, çünkü her istasyon farklı bir saate uyduğunda tarifenin pek yararı olmazdı. (V) Bu nedenle İngiliz demiryolu şirketleri 1840'larda Londra saatini benimsemeye başladı ve kentlerin çoğu zamanla onları izledi.",
      keywords: [["local time","yerel saat"], ["sundial","güneş saati"], ["timetable","tarife"], ["adopt","benimsemek"]],
      tip: "Şüpheli cümleyi çıkarıp öncesiyle sonrasını ardışık oku; akış düzeliyorsa aradığın cümle odur."
    },
    {
      id: "ex09-ir-5",
      exam: "ex09",
      type: "irrelevant",
      topic: "irrelevant",
      level: 3,
      stem: "(I) For a long time, doctors could not understand why some blood transfusions saved lives while others killed the patient. (II) An explanation emerged in 1901, when Karl Landsteiner showed that human blood falls into different groups. (III) If blood of an incompatible group is given, the patient's immune system attacks the foreign cells. (IV) At rest, the heart of a healthy adult pumps about five litres of blood every minute. (V) Once donors could be matched with patients, transfusion gradually developed into a routine procedure.",
      options: ["I","II","III","IV","V"],
      answer: 3,
      why: "Paragraf kan gruplarının keşfiyle naklin güvenli hâle gelmesini anlatır. Kalbin dakikada pompaladığı kan miktarı grup uyumuyla ilgisizdir; uyuşmazlık ile eşleştirme arasındaki bağı koparır.",
      wrong: [
        "Paragrafın çözeceği bilmeceyi ortaya koyar.",
        "'An explanation' ile (I)'deki soruya yanıt verir.",
        "Kan gruplarının uyuşmazlığının neden tehlikeli olduğunu açıklar.",
        "",
        "Eşleştirme sayesinde naklin sıradan bir işleme dönüştüğünü söyleyerek konuyu bağlar."
      ],
      tr: "(I) Doktorlar uzun süre bazı kan nakillerinin neden hayat kurtarırken bazılarının hastayı öldürdüğünü anlayamadı. (II) Açıklama, Karl Landsteiner'in insan kanının farklı gruplara ayrıldığını gösterdiği 1901'de ortaya çıktı. (III) Uyumsuz bir gruptan kan verilirse hastanın bağışıklık sistemi yabancı hücrelere saldırır. (IV) Sağlıklı bir yetişkinin kalbi dinlenme hâlinde dakikada yaklaşık beş litre kan pompalar. (V) Vericiler hastalarla eşleştirilebilir hâle gelince kan nakli zamanla sıradan bir işleme dönüştü.",
      keywords: [["transfusion","kan nakli"], ["incompatible","uyumsuz"], ["immune system","bağışıklık sistemi"], ["donor","verici"]],
      tip: "Doğru ve ilginç bir bilgi olması yetmez; paragrafın sorusuna (nakiller neden ölümcüldü?) hizmet etmiyorsa akışı bozar."
    }
  ]);
  D.passages = (D.passages || []).concat([
    {
      id: "ex09-cl-1",
      exam: "ex09",
      type: "cloze",
      topic: "cloze",
      level: 2,
      title: "How Animals Sleep",
      field: "biyoloji",
      text: "Almost every animal studied so far appears to sleep, yet the amount of rest that species need varies (1)----. Little brown bats may sleep for as long as twenty hours a day, (2)---- wild African elephants have been recorded sleeping for only about two. Some animals have found remarkable ways of resting in dangerous surroundings. Dolphins, for instance, sleep with one half of the brain at a time. In this way, they can keep swimming, come to the surface to breathe and remain alert (3)---- predators. It had long been suspected that some birds sleep in the air during long flights; in 2016, this (4)---- by recordings of the brain activity of frigatebirds. Since a sleeping animal cannot feed, mate or defend itself, sleep must serve a vital (5)----; otherwise, evolution would probably have eliminated it long ago.",
      tr: "Bugüne kadar incelenen hemen her hayvan uyuyor gibi görünmektedir; ancak türlerin ihtiyaç duyduğu dinlenme miktarı son derece değişkendir. Küçük kahverengi yarasalar günde yirmi saate kadar uyuyabilirken yabani Afrika fillerinin yalnızca iki saat kadar uyuduğu kaydedilmiştir. Bazı hayvanlar tehlikeli ortamlarda dinlenmenin dikkat çekici yollarını bulmuştur. Örneğin yunuslar her seferinde beyinlerinin bir yarısıyla uyur. Böylece yüzmeyi sürdürebilir, nefes almak için yüzeye çıkabilir ve yırtıcılara karşı tetikte kalabilirler. Bazı kuşların uzun uçuşlar sırasında havada uyuduğundan uzun süredir kuşkulanılıyordu; 2016'da bu, fregat kuşlarının beyin etkinliği kayıtlarıyla doğrulandı. Uyuyan bir hayvan beslenemediği, çiftleşemediği ve kendini savunamadığı için uyku yaşamsal bir işlev görüyor olmalıdır; aksi hâlde evrim onu muhtemelen çoktan ortadan kaldırırdı.",
      glossary: [["species","tür"], ["surroundings","çevre, ortam"], ["remarkable","dikkat çekici"], ["predator","yırtıcı hayvan"], ["alert","tetikte, uyanık"], ["suspect","kuşkulanmak"], ["frigatebird","fregat kuşu"], ["vital","yaşamsal"], ["eliminate","ortadan kaldırmak"]],
      questions: [
        {
          id: "ex09-cl-1-1",
          type: "cloze",
          topic: "academic_vocab",
          level: 1,
          stem: "(1)",
          options: ["jointly","cautiously","accidentally","enormously","gratefully"],
          answer: 3,
          why: "Hemen ardından yirmi saat ile iki saat gibi çok uzak iki örnek veriliyor; demek ki miktar 'son derece, muazzam ölçüde' değişmektedir.",
          wrong: [
            "'Ortaklaşa' demektir; bir miktarın değişme derecesini bildirmez.",
            "'İhtiyatla' demektir; insan davranışını niteler, miktarın değişimini değil.",
            "'Kazara' demektir; türler arasındaki farkın boyutunu anlatmaz.",
            "",
            "'Minnetle' demektir; 'the amount ... varies' öznesiyle anlamsızdır."
          ],
          tr: "Türlerin ihtiyaç duyduğu dinlenme miktarı son derece değişkendir.",
          keywords: [["enormously","son derece"], ["vary","değişmek"]],
          tip: "Cloze'da derece zarfının ipucu çoğu zaman sonraki örnek cümlesindeki sayılardadır."
        },
        {
          id: "ex09-cl-1-2",
          type: "cloze",
          topic: "conjunctions",
          level: 1,
          stem: "(2)",
          options: ["because","unless","so that","in case","whereas"],
          answer: 4,
          why: "Yarasaların yirmi saati ile fillerin iki saati karşılaştırılıyor; iki olgu arasındaki karşıtlığı 'whereas' (oysa, -iken) kurar.",
          wrong: [
            "Neden bildirir; fillerin az uyuması yarasaların çok uyumasının nedeni değildir.",
            "'-medikçe' demektir; iki olgu arasında bir koşul ilişkisi yoktur.",
            "Amaç ya da sonuç bildirir; burada karşılaştırma yapılmaktadır.",
            "'İhtimaline karşı' demektir; önlem anlamı bu iki gözleme uymaz.",
            ""
          ],
          tr: "Küçük kahverengi yarasalar günde yirmi saate kadar uyuyabilirken yabani Afrika filleri yalnızca iki saat kadar uyur.",
          keywords: [["whereas","oysa, -iken"], ["record","kaydetmek"]],
          tip: "İki farklı özne + iki zıt değer = whereas / while."
        },
        {
          id: "ex09-cl-1-3",
          type: "cloze",
          topic: "prepositions",
          level: 3,
          stem: "(3)",
          options: ["at","to","over","with","by"],
          answer: 1,
          why: "Bir tehlikeye karşı uyanık olmak 'alert to something' kalıbıyla söylenir.",
          wrong: [
            "'Alert' sıfatı tehlikenin kaynağını 'at' ile almaz.",
            "",
            "'Watch over' gibi kalıplarda geçer ama 'alert over predators' kurulmaz.",
            "'Alert with' tehlike kaynağını göstermez; 'yırtıcılarla birlikte' gibi bozuk bir anlam verir.",
            "'By' burada araç ya da faili anlatırdı; 'alert' ile bu anlamda kullanılmaz."
          ],
          tr: "Yırtıcılara karşı tetikte kalabilirler.",
          keywords: [["alert to","-e karşı tetikte"], ["predator","yırtıcı"]],
          tip: "Sıfat + edat kalıplarını birlikte ezberle: alert to, aware of, exposed to."
        },
        {
          id: "ex09-cl-1-4",
          type: "cloze",
          topic: "passive",
          level: 2,
          stem: "(4)",
          options: ["confirmed","has been confirmed","was confirmed","had confirmed","is confirmed"],
          answer: 2,
          why: "'In 2016' bitmiş bir zamanı, 'by recordings' ise edilgen yapıyı gösterir; bu nedenle past simple passive gerekir.",
          wrong: [
            "Etkendir; 'this' doğrulayan değil doğrulanan şeydir ve 'by recordings' edilgen yapı gerektirir.",
            "Edilgendir ama 'in 2016' gibi bitmiş bir zaman ifadesiyle present perfect kullanılmaz.",
            "",
            "Hem etkendir hem de 2016'dan önce tamamlanmış bir eylem bildirir.",
            "Edilgendir ama geniş zaman 'in 2016' ile bağdaşmaz."
          ],
          tr: "2016'da bu, fregat kuşlarının beyin etkinliği kayıtlarıyla doğrulandı.",
          keywords: [["confirm","doğrulamak"], ["recording","kayıt"]],
          tip: "Zaman sorusunda iki ipucunu birleştir: tarih → zaman, 'by + isim' → çatı."
        },
        {
          id: "ex09-cl-1-5",
          type: "cloze",
          topic: "collocations",
          level: 2,
          stem: "(5)",
          options: ["function","burden","obstacle","illusion","shortage"],
          answer: 0,
          why: "'Serve a function' (işlev görmek) yerleşik bir kalıptır. 'Otherwise ... eliminated' ifadesi de uykunun önemli bir işe yaradığını gösterir.",
          wrong: [
            "",
            "'Yük' demektir; 'serve' fiiliyle eşdizim kurmaz ve olumlu 'vital' ile çelişir.",
            "'Engel' demektir; evrimin uykuyu neden korumuş olduğunu açıklamaz.",
            "'Yanılsama' demektir; 'serve a vital illusion' anlamsızdır.",
            "'Kıtlık' demektir; uyku bir kıtlığa hizmet etmez."
          ],
          tr: "Uyku yaşamsal bir işlev görüyor olmalıdır.",
          keywords: [["serve a function","işlev görmek"], ["vital","yaşamsal"]],
          tip: "Boşluktan önceki fiile bak: serve + function / purpose / role."
        }
      ]
    },
    {
      id: "ex09-cl-2",
      exam: "ex09",
      type: "cloze",
      topic: "cloze",
      level: 2,
      title: "Small Loans, Large Hopes",
      field: "ekonomi",
      text: "In 1976, Muhammad Yunus, an economist teaching in Bangladesh, lent a small sum of money to a group of villagers who (1)---- until then on lenders charging very high interest. His experiment grew into the Grameen Bank, (2)---- shared the Nobel Peace Prize with him in 2006. Since most borrowers had no property to offer as security, loans were made through small groups whose members encouraged one another to pay on time. (3)----, repayment rates were reported to be remarkably high. Supporters soon claimed that tiny loans could lift millions of people (4)---- poverty. More recent evidence, however, has been sobering. Trials carried out in six countries found that access to small loans gave families more freedom in deciding how to earn and spend their money, but it rarely (5)---- a substantial rise in their income.",
      tr: "1976'da Bangladeş'te ders veren iktisatçı Muhammad Yunus, o zamana kadar çok yüksek faiz isteyen tefecilere bağımlı olmuş bir grup köylüye küçük bir miktar para ödünç verdi. Bu deneme, 2006'da Nobel Barış Ödülü'nü onunla paylaşan Grameen Bankası'na dönüştü. Borç alanların çoğunun teminat gösterebileceği bir mülkü olmadığından krediler, üyeleri birbirini zamanında ödemeye teşvik eden küçük gruplar aracılığıyla veriliyordu. Bunun sonucunda geri ödeme oranlarının dikkat çekici ölçüde yüksek olduğu bildirildi. Destekçiler çok geçmeden küçücük kredilerin milyonlarca insanı yoksulluktan kurtarabileceğini öne sürdü. Ancak daha yeni kanıtlar hayalleri dizginledi. Altı ülkede yürütülen denemeler, küçük kredilere erişimin ailelere paralarını nasıl kazanıp harcayacaklarına karar vermede daha fazla özgürlük tanıdığını, ancak gelirlerinde nadiren kayda değer bir artış sağladığını ortaya koydu.",
      glossary: [["lend","ödünç vermek"], ["interest","faiz"], ["property","mülk"], ["security","teminat"], ["repayment rate","geri ödeme oranı"], ["poverty","yoksulluk"], ["sobering","hayalleri dizginleyen, düşündürücü"], ["trial","deneme, deney"], ["substantial","kayda değer"]],
      questions: [
        {
          id: "ex09-cl-2-1",
          type: "cloze",
          topic: "tenses",
          level: 2,
          stem: "(1)",
          options: ["have relied","rely","will have relied","had relied","are relying"],
          answer: 3,
          why: "Ana olay past simple'dır (lent, 1976); 'until then' o olaydan önceki dönemi gösterdiği için past perfect gerekir.",
          wrong: [
            "'Until then' geçmişteki bir noktayı gösterir; present perfect süreci bugüne bağlar.",
            "Geniş zamandır; 1976'dan önceki bir durumu anlatamaz.",
            "Gelecekte tamamlanacak bir eylemi bildirir; paragraf 1976'yı anlatıyor.",
            "",
            "Şu anda süren bir eylemi bildirir; 'until then' ile bağdaşmaz."
          ],
          tr: "O zamana kadar çok yüksek faiz isteyen tefecilere bağımlı olmuş köylüler...",
          keywords: [["rely on","-e bağımlı olmak, güvenmek"], ["until then","o zamana kadar"]],
          tip: "'Until then / by then' + geçmiş anlatım → had + V3."
        },
        {
          id: "ex09-cl-2-2",
          type: "cloze",
          topic: "relatives",
          level: 2,
          stem: "(2)",
          options: ["which","who","where","what","whose"],
          answer: 0,
          why: "Öncül cansızdır (the Grameen Bank), boşluktan sonra fiil (shared) geldiği için özne konumunda ilgi zamiri gerekir: 'which'.",
          wrong: [
            "",
            "Kişiler için kullanılır; öncül burada bir bankadır.",
            "Yer zarfıdır; yan cümlenin öznesi olamaz, oysa 'shared' özne ister.",
            "Bir öncülü nitelemez; 'the Grameen Bank' öncülüne bağlanamaz.",
            "İyelik bildirir ve ardından isim ister; burada doğrudan fiil geliyor."
          ],
          tr: "... 2006'da Nobel Barış Ödülü'nü onunla paylaşan Grameen Bankası'na dönüştü.",
          keywords: [["grow into","-e dönüşmek"], ["share","paylaşmak"]],
          tip: "Virgül + ---- + fiil: öncül kurum ya da nesneyse which, kişiyse who."
        },
        {
          id: "ex09-cl-2-3",
          type: "cloze",
          topic: "conjunctions",
          level: 2,
          stem: "(3)",
          options: ["By contrast","For instance","Otherwise","Instead","As a result"],
          answer: 4,
          why: "Üyeler birbirini zamanında ödemeye teşvik ediyor, geri ödeme oranları da yüksek çıkıyor: neden–sonuç ilişkisi 'As a result' ile kurulur.",
          wrong: [
            "Karşıtlık bildirir; üyelerin birbirini teşvik etmesi ile yüksek geri ödeme çelişmez.",
            "Örnek verir; yüksek oranlar önceki cümlenin örneği değil sonucudur.",
            "'Aksi hâlde' demektir; bildirilen gerçek bir durumdur, varsayım değildir.",
            "'Bunun yerine' demektir; bir şeyin yerine geçen başka bir seçenek anlatılmıyor.",
            ""
          ],
          tr: "Bunun sonucunda geri ödeme oranlarının dikkat çekici ölçüde yüksek olduğu bildirildi.",
          keywords: [["as a result","bunun sonucunda"], ["repayment","geri ödeme"]],
          tip: "Geçiş ifadesinde iki cümleyi 'bu yüzden mi, ama mı, örneğin mi?' diye dene."
        },
        {
          id: "ex09-cl-2-4",
          type: "cloze",
          topic: "prepositions",
          level: 2,
          stem: "(4)",
          options: ["up to","out of","ahead of","apart from","due to"],
          answer: 1,
          why: "'Lift somebody out of poverty' bir kimseyi yoksulluktan kurtarmak anlamında yerleşik kalıptır.",
          wrong: [
            "'-e kadar' demektir; insanları yoksulluğa doğru yükseltmek ters bir anlam verir.",
            "",
            "'-in önünde' demektir; 'lift' ile bir durumdan çıkarma anlamı kurmaz.",
            "'-in dışında, hariç' demektir; bir durumdan kurtulma hareketi bildirmez.",
            "'Nedeniyle' demektir; yoksulluk burada neden değil kurtulunacak durumdur."
          ],
          tr: "Küçücük krediler milyonlarca insanı yoksulluktan kurtarabilir.",
          keywords: [["lift out of poverty","yoksulluktan kurtarmak"], ["claim","öne sürmek"]],
          tip: "Hareket bildiren fiillerde (lift, pull, move) edatın yönünü düşün: kötü durumdan çıkış = out of."
        },
        {
          id: "ex09-cl-2-5",
          type: "cloze",
          topic: "phrasal",
          level: 3,
          stem: "(5)",
          options: ["turned down","looked after","called off","brought about","made up for"],
          answer: 3,
          why: "'However' ve 'sobering' beklenen etkinin görülmediğini anlatır: krediler gelirde nadiren büyük bir artışa 'yol açmıştır'. 'Bring about' = neden olmak.",
          wrong: [
            "'Reddetmek' demektir; kredi bir artışı reddedemez.",
            "'Bakmak, ilgilenmek' demektir; nesnesi genellikle kişi ya da eşyadır.",
            "'İptal etmek' demektir; planlanmış etkinlikler için kullanılır.",
            "",
            "'Telafi etmek' demektir; artış telafi edilecek bir kayıp değildir."
          ],
          tr: "Ancak gelirlerinde nadiren kayda değer bir artış sağladı.",
          keywords: [["bring about","yol açmak"], ["substantial","kayda değer"]],
          tip: "Nesnesi 'change, rise, improvement' olan boşlukta neden-olma fiili ara: bring about, lead to, give rise to."
        }
      ]
    },
    {
      id: "ex09-rd-1",
      exam: "ex09",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "The Red Planet's Long Memory",
      field: "gök bilimi / jeoloji",
      text: "Viewed from orbit, Mars is a planet of extremes. Olympus Mons, the largest volcano in the solar system, rises some 22 kilometres above the surrounding plains. Its size is usually explained by two facts. Gravity on Mars is little more than a third of that on the Earth, so a mountain can grow much higher before collapsing under its own weight. Moreover, the Martian crust does not appear to be divided into moving plates. On our own planet, a plate slides over a source of magma, producing a chain of smaller volcanoes such as the Hawaiian Islands; on Mars, lava kept pouring out at the same spot for hundreds of millions of years.\n\nThe surface also records a wetter past. Dry valleys resemble river networks, and in Gale Crater the rover Curiosity has found rounded pebbles and layers of mudstone, both of which point to flowing or standing water. Where this water went was long considered settled: after the planet lost its magnetic field, most of its atmosphere, and the water with it, was gradually stripped away into space. That account is now being revised. Some researchers argue that a substantial share of the water never left at all but became locked in minerals within the crust.\n\nSuch questions can be pursued on Mars because its surface is so old. On the Earth, erosion and the recycling of the crust have destroyed nearly all the rocks from the first billion years. For anyone curious about how rocky planets begin, therefore, the best-preserved evidence may lie not beneath our feet but next door.",
      tr: "Yörüngeden bakıldığında Mars aşırılıkların gezegenidir. Güneş sistemindeki en büyük yanardağ olan Olympus Mons, çevresindeki ovalardan yaklaşık 22 kilometre yükselir. Büyüklüğü genellikle iki olguyla açıklanır. Mars'ta kütleçekimi Dünya'dakinin üçte birinden biraz fazladır; bu nedenle bir dağ kendi ağırlığı altında çökmeden önce çok daha yükseğe büyüyebilir. Ayrıca Mars kabuğu hareketli levhalara bölünmüş görünmemektedir. Kendi gezegenimizde bir levha magma kaynağının üzerinde kayar ve Hawaii Adaları gibi daha küçük yanardağlardan oluşan bir zincir meydana getirir; Mars'ta ise lav yüz milyonlarca yıl boyunca aynı noktadan çıkmayı sürdürmüştür.\n\nYüzey aynı zamanda daha sulu bir geçmişin kaydını tutar. Kuru vadiler nehir ağlarına benzer; Gale Krateri'nde Curiosity adlı gezgin araç, her ikisi de akan ya da durgun suya işaret eden yuvarlanmış çakıllar ve çamurtaşı katmanları bulmuştur. Bu suyun nereye gittiği uzun süre çözülmüş bir konu sayılmıştır: gezegen manyetik alanını yitirdikten sonra atmosferinin çoğu ve onunla birlikte su yavaş yavaş uzaya sürüklenmiştir. Bu açıklama şimdi gözden geçirilmektedir. Bazı araştırmacılar suyun önemli bir bölümünün hiç ayrılmadığını, kabuktaki minerallerin içinde hapsolduğunu ileri sürmektedir.\n\nBu tür sorular Mars'ta araştırılabilir, çünkü yüzeyi çok yaşlıdır. Dünya'da erozyon ve kabuğun yeniden dönüşümü, ilk bir milyar yıla ait kayaların neredeyse tamamını yok etmiştir. Bu nedenle kayalık gezegenlerin nasıl oluştuğunu merak edenler için en iyi korunmuş kanıtlar ayaklarımızın altında değil, hemen yanı başımızda olabilir.",
      glossary: [["orbit","yörünge"], ["gravity","kütleçekimi"], ["crust","kabuk"], ["plate","levha"], ["magma","magma"], ["pebble","çakıl"], ["mudstone","çamurtaşı"], ["strip away","söküp almak"], ["substantial","önemli, kayda değer"], ["erosion","erozyon, aşınma"]],
      questions: [
        {
          id: "ex09-rd-1-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "According to the passage, the volcanoes of Hawaii are smaller than Olympus Mons partly because ----.",
          options: [
            "erosion wears them down faster than on Mars",
            "the magma that once fed them ran out a long time ago",
            "they began to form later than those on Mars",
            "the Earth's gravity is weaker than that of Mars",
            "the plate beneath them does not stay in one place"
          ],
          answer: 4,
          why: "'A plate slides over a source of magma, producing a chain of smaller volcanoes such as the Hawaiian Islands' cümlesi: levha kaydığı için lav tek noktada birikmez.",
          wrong: [
            "Erozyon metinde eski kayaların yok olmasıyla ilgili geçer; Hawaii yanardağlarının boyuyla ilişkilendirilmez.",
            "Magmanın tükendiği söylenmiyor; levhanın magma kaynağının üzerinde kaydığı anlatılıyor.",
            "Oluşum zamanlarına ilişkin bir karşılaştırma yok.",
            "Metinle çelişir: Mars'ın kütleçekimi Dünya'nınkinin üçte biri kadardır.",
            ""
          ],
          tr: "Parçaya göre Hawaii yanardağlarının Olympus Mons'tan küçük olmasının bir nedeni ----. → altlarındaki levhanın aynı yerde kalmamasıdır",
          keywords: [["slide over","üzerinde kaymak"], ["chain","zincir"], ["plate","levha"]],
          tip: "Karşılaştırma içeren detay sorusunda iki tarafın da özelliğini bul; ters çevrilmiş seçeneklere dikkat et."
        },
        {
          id: "ex09-rd-1-2",
          type: "reading",
          topic: "reading",
          level: 1,
          stem: "The author mentions the finds made by Curiosity in order to ----.",
          options: [
            "show why rovers are more useful than orbiting spacecraft",
            "support the view that there was once water on Mars",
            "explain how the planet's magnetic field disappeared",
            "prove that rivers still flow in some craters",
            "illustrate how violent the planet's volcanoes were"
          ],
          answer: 1,
          why: "Bulgular 'The surface also records a wetter past' cümlesinin hemen ardından, 'point to flowing or standing water' açıklamasıyla kanıt olarak verilir.",
          wrong: [
            "Gezgin araçlar ile yörünge araçları karşılaştırılmıyor.",
            "",
            "Manyetik alan daha sonra, suyun kaybıyla ilgili olarak geçer; bulgularla açıklanmaz.",
            "Metin 'a wetter past' der; bugün akan nehirden söz etmez.",
            "Bulgular yanardağlarla değil suyla ilgilidir."
          ],
          tr: "Yazar Curiosity'nin bulgularından ---- için söz eder. → Mars'ta bir zamanlar su bulunduğu görüşünü desteklemek",
          keywords: [["point to","-e işaret etmek"], ["pebble","çakıl"], ["find","bulgu"]],
          tip: "'In order to' sorularında örneğin bağlı olduğu konu cümlesini bul; örnek onu destekler."
        },
        {
          id: "ex09-rd-1-3",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "The revised account of what happened to the water on Mars differs from the earlier one in suggesting that ----.",
          options: [
            "the planet lost its atmosphere much later than was thought",
            "the loss of the magnetic field had no effect on the planet",
            "a good deal of it may still be present in the planet's rocks",
            "there was far less water on the surface than valleys indicate",
            "it was carried into space by volcanic eruptions"
          ],
          answer: 2,
          why: "Eski açıklamaya göre su uzaya kaçmıştır; yeni görüşe göre önemli bir bölümü 'never left at all but became locked in minerals within the crust', yani hâlâ kayaların içindedir.",
          wrong: [
            "Atmosferin kayıp zamanı tartışılmıyor.",
            "Yeni görüş suyun bir bölümünün nerede olduğuyla ilgilidir; manyetik alanın etkisini tümden reddetmez.",
            "",
            "Suyun başlangıçtaki miktarının daha az olduğu söylenmiyor.",
            "Yanardağların suyu uzaya taşıdığından söz edilmiyor."
          ],
          tr: "Mars'taki suya ne olduğuna ilişkin gözden geçirilmiş açıklama, eskisinden ---- ileri sürmesiyle ayrılır. → suyun önemli bir bölümünün hâlâ gezegenin kayalarında bulunabileceğini",
          keywords: [["revise","gözden geçirmek"], ["locked in","içinde hapsolmuş"], ["account","açıklama"]],
          tip: "'Differs from' sorusunda eski ve yeni görüşü birer cümleyle özetle; doğru seçenek yalnızca yeniye ait farkı verir."
        },
        {
          id: "ex09-rd-1-4",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The phrase 'next door' at the end of the passage refers to ----.",
          options: [
            "the Hawaiian Islands",
            "the Moon",
            "the Earth's crust",
            "Mars",
            "Gale Crater"
          ],
          answer: 3,
          why: "Son paragraf Mars'ın yaşlı yüzeyi ile Dünya'nın yok olmuş kayalarını karşılaştırır. 'Not beneath our feet but next door' = Dünya'da değil, komşu gezegen Mars'ta.",
          wrong: [
            "Hawaii Dünya'dadır; 'beneath our feet' ile karşıtlık kuran yer olamaz.",
            "Ay metinde hiç geçmiyor.",
            "Bu, 'beneath our feet' ifadesinin karşılığıdır; 'next door' ona zıt olarak verilir.",
            "",
            "Yalnızca bir krateri adlandırır; son paragraf Mars yüzeyinin tamamının yaşından söz eder."
          ],
          tr: "Parçanın sonundaki 'next door' (yanı başımızda) ifadesi ---- gönderme yapar. → Mars'a",
          keywords: [["next door","yan komşuda"], ["beneath","altında"], ["well-preserved","iyi korunmuş"]],
          tip: "'Not X but Y' yapısında önce X'in ne olduğunu bul, Y onun karşıtıdır."
        }
      ]
    },
    {
      id: "ex09-rd-2",
      exam: "ex09",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "When the Alarm Will Not Stop",
      field: "sağlık",
      text: "Pain is normally a useful alarm: it warns us that the body is being harmed and makes us protect the injured part until it heals. In about one adult in five, however, the alarm goes on ringing. Pain that lasts longer than three months is described as chronic, and it often persists after the tissue that first caused it has recovered. For years, patients whose scans showed nothing wrong were told, more or less politely, that the problem was in their heads.\n\nResearch on the nervous system has made that judgement look crude. When pain signals are repeated over a long period, nerve cells in the spinal cord and brain can become more sensitive, so that even a light touch is experienced as painful. As a result, the amount of pain a person feels is an unreliable guide to the amount of damage in the body. The pain is real; what is misleading is its message.\n\nThe discovery has changed treatment. Strong painkillers such as opioids, which are valuable after surgery, tend to lose their effect over time and carry a risk of addiction. Many clinics now combine gradual exercise, psychological therapy and education about how pain works. Patients are sometimes offended by the second of these, suspecting that their suffering is once again being dismissed. Yet the reasoning is quite different. Fear, stress and exhaustion can all intensify the signals, so learning to manage them acts on the same system that a drug would target. The aim is seldom a complete cure, but many people return to activities that they had given up.",
      tr: "Ağrı normalde yararlı bir alarmdır: bedenin zarar gördüğü konusunda bizi uyarır ve iyileşene kadar yaralı bölgeyi korumamızı sağlar. Ancak yaklaşık her beş yetişkinden birinde alarm çalmaya devam eder. Üç aydan uzun süren ağrı kronik olarak adlandırılır ve çoğu zaman, başlangıçta ona yol açan doku iyileştikten sonra da sürer. Yıllarca, görüntüleme sonuçlarında sorun görülmeyen hastalara, az çok kibar bir dille, sorunun kafalarında olduğu söylenmiştir.\n\nSinir sistemi üzerine yapılan araştırmalar bu yargının ne kadar kaba saba olduğunu göstermiştir. Ağrı sinyalleri uzun süre yinelendiğinde omurilik ve beyindeki sinir hücreleri daha duyarlı hâle gelebilir; öyle ki hafif bir dokunuş bile ağrılı hissedilir. Bunun sonucunda, kişinin duyduğu ağrının miktarı bedendeki hasarın miktarı için güvenilmez bir göstergedir. Ağrı gerçektir; yanıltıcı olan, verdiği mesajdır.\n\nBu keşif tedaviyi değiştirmiştir. Ameliyat sonrasında değerli olan opioidler gibi güçlü ağrı kesiciler zamanla etkisini yitirme eğilimindedir ve bağımlılık riski taşır. Birçok klinik artık kademeli egzersizi, psikolojik terapiyi ve ağrının nasıl işlediğine ilişkin eğitimi bir arada kullanmaktadır. Hastalar bazen bunların ikincisinden alınır, acılarının bir kez daha hafife alındığından kuşkulanır. Oysa gerekçe oldukça farklıdır. Korku, stres ve bitkinlik sinyalleri şiddetlendirebilir; dolayısıyla bunları yönetmeyi öğrenmek, bir ilacın hedefleyeceği sistemin aynısını etkiler. Amaç nadiren tam bir iyileşmedir; ancak birçok kişi bırakmış olduğu etkinliklere geri döner.",
      glossary: [["chronic","kronik, süreğen"], ["persist","sürmek"], ["tissue","doku"], ["scan","görüntüleme, tarama"], ["spinal cord","omurilik"], ["unreliable","güvenilmez"], ["misleading","yanıltıcı"], ["addiction","bağımlılık"], ["dismiss","önemsememek"], ["intensify","şiddetlendirmek"]],
      questions: [
        {
          id: "ex09-rd-2-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The word 'crude' in the second paragraph is closest in meaning to ----.",
          options: [
            "oversimplified",
            "encouraging",
            "unavoidable",
            "up to date",
            "cautious"
          ],
          answer: 0,
          why: "Araştırmalar ağrının ardında karmaşık bir sinirsel süreç bulunduğunu göstermiş, 'sorun kafanızda' yargısı böylece kaba, fazla basit kalmıştır.",
          wrong: [
            "",
            "'Cesaret verici' demektir; araştırma eski yargıyı olumlu değil yetersiz gösteriyor.",
            "'Kaçınılmaz' demektir; yargının zorunlu olup olmadığı tartışılmıyor.",
            "'Güncel' demektir; oysa araştırma yargının geçerliliğini yitirdiğini gösteriyor.",
            "'Temkinli' demektir; ağrının tümüyle kafada olduğunu söylemek temkinli değil acelecidir."
          ],
          tr: "İkinci paragraftaki 'crude' sözcüğü anlamca en çok ---- yakındır. → 'aşırı basitleştirilmiş' sözcüğüne",
          keywords: [["crude","kaba, ayrıntısız"], ["judgement","yargı"], ["oversimplified","aşırı basitleştirilmiş"]],
          tip: "Kelime sorusunda sözcüğün nitelediği ismi (judgement) bul ve sonraki cümlelerin onu nasıl çürüttüğüne bak."
        },
        {
          id: "ex09-rd-2-2",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "By stating 'The pain is real; what is misleading is its message', the author means that patients with chronic pain ----.",
          options: [
            "often fail to describe their symptoms accurately to doctors",
            "do suffer, though the pain does not show how badly the body is damaged",
            "feel less pain than they believe they do",
            "should ignore pain of any kind, including that caused by a new and serious injury",
            "have injuries that ordinary scans are unable to detect"
          ],
          answer: 1,
          why: "Önceki cümle açıklıyor: ağrının miktarı hasarın miktarı için 'an unreliable guide'dır. Ağrı yaşanır ama 'beden zarar görüyor' mesajı doğru değildir.",
          wrong: [
            "Hastaların anlatımından değil ağrının verdiği işaretten söz ediliyor.",
            "",
            "'The pain is real' ifadesiyle çelişir.",
            "Aşırı bir genellemedir; ilk paragraf ağrının genellikle yararlı bir alarm olduğunu söyler.",
            "Doku çoğu zaman iyileşmiştir; gizli bir yaralanmadan söz edilmiyor."
          ],
          tr: "Yazar 'Ağrı gerçektir; yanıltıcı olan, verdiği mesajdır' derken kronik ağrılı hastaların ---- demek ister. → gerçekten acı çektiğini, ancak ağrının bedenin ne ölçüde hasar gördüğünü göstermediğini",
          keywords: [["misleading","yanıltıcı"], ["damage","hasar"], ["suffer","acı çekmek"]],
          tip: "Bir cümlenin anlamı sorulduğunda hemen önceki cümleye bak; çoğu zaman aynı fikri açık biçimde verir."
        },
        {
          id: "ex09-rd-2-3",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The phrase 'the second of these' in the third paragraph refers to ----.",
          options: [
            "gradual exercise",
            "education about pain",
            "psychological therapy",
            "the use of opioids",
            "surgery"
          ],
          answer: 2,
          why: "Önceki cümlede sıra şöyledir: gradual exercise, psychological therapy, education. İkincisi psikolojik terapidir; hastaların 'kafanızda' suçlamasını anımsaması da bunu doğrular.",
          wrong: [
            "Sıralamanın ilk ögesidir.",
            "Sıralamanın üçüncü ögesidir.",
            "",
            "Önceki cümlede ayrı olarak geçer; birleştirilen üç yöntem arasında değildir.",
            "Yalnızca opioidlerin yararlı olduğu durum olarak anılır; listede yer almaz."
          ],
          tr: "Üçüncü paragraftaki 'bunların ikincisi' ifadesi ---- gönderme yapar. → psikolojik terapiye",
          keywords: [["refer to","gönderme yapmak"], ["gradual","kademeli"], ["therapy","terapi"]],
          tip: "'The former/latter/second' sorularında hemen önceki listeyi numarala."
        },
        {
          id: "ex09-rd-2-4",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "It is stated in the passage that the combined treatment offered by many clinics ----.",
          options: [
            "aims to restore patients' daily lives rather than to remove all pain",
            "is intended mainly for people recovering from an operation",
            "was developed because opioids had become too expensive",
            "works on a different bodily system from the one that painkillers are known to affect",
            "is refused by most patients as soon as therapy is mentioned"
          ],
          answer: 0,
          why: "Son cümle: 'The aim is seldom a complete cure, but many people return to activities that they had given up.' Hedef ağrıyı sıfırlamak değil, yaşama dönmektir.",
          wrong: [
            "",
            "Ameliyat sonrası için değerli olduğu söylenen opioidlerdir.",
            "Opioidlerin maliyetinden söz edilmiyor; sorun etki kaybı ve bağımlılıktır.",
            "Metinle çelişir: 'acts on the same system that a drug would target'.",
            "Hastaların 'bazen' alındığı söylenir; çoğunun reddettiği söylenmez."
          ],
          tr: "Parçada, birçok kliniğin sunduğu birleşik tedavinin ---- belirtilir. → tüm ağrıyı yok etmekten çok hastaların günlük yaşamını geri kazandırmayı amaçladığı",
          keywords: [["cure","tam iyileşme"], ["restore","geri kazandırmak"], ["seldom","nadiren"]],
          tip: "Metindeki 'sometimes/seldom' ile seçenekteki 'most/all' gibi miktar sözcüklerini mutlaka karşılaştır."
        }
      ]
    },
    {
      id: "ex09-rd-3",
      exam: "ex09",
      type: "reading",
      topic: "reading",
      level: 3,
      title: "How Much Should We Trust?",
      field: "sosyal bilimler",
      text: "Surveys conducted over several decades suggest that citizens in many established democracies trust their parliaments and political parties less than their parents did. The trend is commonly presented as a crisis. When people lose faith in public bodies, they are less willing to pay taxes, follow health advice or accept decisions that go against them, and governments have to rely more heavily on inspection and punishment.\n\nThe picture is less uniform than the headlines imply. Confidence in courts, the police or science has remained relatively stable in a number of the same countries, and support for leaders tends to jump at the start of a national emergency, only to fall back once the danger has passed. What surveys record, moreover, depends on how a question is understood: some respondents have the current government in mind, others the political system as a whole.\n\nA more basic objection is that trust is not always a virtue. The philosopher Onora O'Neill has argued that the goal should not be more trust but well-placed trust, given to those who deserve it and withheld from those who do not. Seen in this light, a better-educated public that questions official claims may be a sign of democratic health. The real danger lies in indiscriminate suspicion, which treats honest and corrupt institutions alike and thereby removes any reward for honesty. Campaigns that simply urge people to have more confidence are therefore unlikely to achieve much. Institutions would do better to admit their mistakes, publish information in a form that can be checked, and give people reasons to believe them.",
      tr: "Onlarca yıl boyunca yapılan anketler, köklü demokrasilerin birçoğunda yurttaşların parlamentolarına ve siyasi partilere ebeveynlerinden daha az güvendiğini düşündürmektedir. Bu eğilim genellikle bir kriz olarak sunulur. İnsanlar kamu kurumlarına inancını yitirdiğinde vergi ödemeye, sağlık önerilerine uymaya ya da aleyhlerindeki kararları kabul etmeye daha az istekli olur; hükûmetler de denetime ve cezaya daha çok dayanmak zorunda kalır.\n\nTablo, manşetlerin ima ettiği kadar tekdüze değildir. Aynı ülkelerin bir kısmında mahkemelere, polise ya da bilime duyulan güven görece istikrarlı kalmıştır; liderlere verilen destek ise ulusal bir acil durumun başında sıçrama, tehlike geçince yeniden düşme eğilimindedir. Üstelik anketlerin kaydettiği şey, sorunun nasıl anlaşıldığına bağlıdır: bazı katılımcıların aklında o anki hükûmet, bazılarının aklında ise bir bütün olarak siyasal sistem vardır.\n\nDaha temel bir itiraz, güvenin her zaman bir erdem olmadığıdır. Filozof Onora O'Neill, hedefin daha fazla güven değil, hak edenlere gösterilen ve hak etmeyenlerden esirgenen, yerinde güven olması gerektiğini savunmuştur. Bu açıdan bakıldığında, resmî iddiaları sorgulayan daha eğitimli bir halk demokratik sağlığın göstergesi olabilir. Asıl tehlike, dürüst ve yozlaşmış kurumlara aynı şekilde davranan ve böylece dürüstlüğün her türlü ödülünü ortadan kaldıran ayrımsız kuşkudadır. Bu nedenle insanları yalnızca daha çok güvenmeye çağıran kampanyaların pek bir şey başarması olası değildir. Kurumlar hatalarını kabul etseler, bilgileri denetlenebilecek bir biçimde yayımlasalar ve insanlara kendilerine inanmaları için nedenler verseler daha iyi ederler.",
      glossary: [["survey","anket"], ["established","köklü, yerleşik"], ["public body","kamu kurumu"], ["inspection","denetim"], ["uniform","tekdüze"], ["respondent","ankete katılan"], ["virtue","erdem"], ["well-placed","yerinde"], ["withhold","esirgemek"], ["indiscriminate","ayrım gözetmeyen"], ["corrupt","yozlaşmış"]],
      questions: [
        {
          id: "ex09-rd-3-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "Which of the following best expresses the main idea of the passage?",
          options: [
            "Citizens of democracies have now lost confidence in all of their public institutions.",
            "Surveys of public opinion are too unreliable to be of any use to governments.",
            "National emergencies offer governments the best opportunity to win back lasting trust.",
            "Better education is the main reason why people have stopped trusting politicians.",
            "What matters is whether trust is deserved, not simply how much of it there is."
          ],
          answer: 4,
          why: "Metin 'kriz' anlatısını sınırlar ve üçüncü paragrafta asıl tezi verir: hedef daha çok güven değil 'well-placed trust'tır; öneriler de güveni hak etmeye yöneliktir.",
          wrong: [
            "Metin bunun tersini söyler: mahkemelere, polise ve bilime güven birçok yerde istikrarlıdır.",
            "Anketlerin sınırlılığından söz edilir ama tümüyle yararsız oldukları söylenmez.",
            "Acil durumdaki artışın geçici olduğu belirtilir; bu da yalnızca bir ayrıntıdır.",
            "Eğitimli halkın sorgulaması olumlu bir işaret olarak geçer; düşüşün ana nedeni diye sunulmaz.",
            ""
          ],
          tr: "Parçanın ana fikrini aşağıdakilerden hangisi en iyi ifade eder? → Önemli olan yalnızca güvenin ne kadar olduğu değil, hak edilip edilmediğidir.",
          keywords: [["deserve","hak etmek"], ["goal","hedef"], ["main idea","ana fikir"]],
          tip: "Karşı görüşle başlayan metinlerde ana fikir genellikle 'a more basic objection', 'the real danger' gibi ifadelerden sonra gelir."
        },
        {
          id: "ex09-rd-3-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "According to the passage, one difficulty in interpreting surveys of trust is that ----.",
          options: [
            "those who trust their government least refuse to take part",
            "the questions are changed whenever a new government is elected",
            "they are usually carried out during national emergencies",
            "people taking part may not all have the same thing in mind",
            "newspapers publish the results before they have been checked"
          ],
          answer: 3,
          why: "'Some respondents have the current government in mind, others the political system as a whole' cümlesi, aynı sorunun farklı anlaşıldığını gösterir.",
          wrong: [
            "Katılmayı reddedenlerden söz edilmiyor.",
            "Soruların değiştirildiği değil, farklı anlaşıldığı söyleniyor.",
            "Acil durumlar liderlere desteğin arttığı dönemler olarak geçer; anketlerin zamanı olarak değil.",
            "",
            "Manşetlerin tabloyu basitleştirdiği ima edilir; denetlenmeden yayımlama anlatılmaz."
          ],
          tr: "Parçaya göre güven anketlerini yorumlamanın bir güçlüğü ----. → katılan herkesin aklında aynı şeyin olmayabilmesidir",
          keywords: [["have in mind","aklında olmak"], ["interpret","yorumlamak"], ["respondent","katılımcı"]],
          tip: "Doğru detay seçeneği metindeki somut örneği (some... others...) genel bir ifadeyle özetler."
        },
        {
          id: "ex09-rd-3-3",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "It can be inferred from the passage that indiscriminate suspicion is harmful because it ----.",
          options: [
            "leads citizens to ask too many questions about official claims",
            "makes governments unwilling to punish those who break the law",
            "leaves institutions with little to gain from behaving honestly",
            "is directed only at institutions that are in fact corrupt",
            "is encouraged by campaigns that ask people to be more confident"
          ],
          answer: 2,
          why: "Bu kuşku dürüst ve yozlaşmış kurumlara aynı davranır ve 'removes any reward for honesty'; yani dürüst davranmanın kuruma getirisi kalmaz.",
          wrong: [
            "Resmî iddiaların sorgulanması metinde olumlu bir işaret sayılır.",
            "İlk paragrafta güven kaybının cezaya daha çok başvurmaya yol açtığı söylenir; bu tersidir.",
            "",
            "'Indiscriminate' ayrımsız demektir; dürüst kurumları da hedef alır.",
            "Kampanyaların etkisiz olacağı söylenir; kuşkuyu körükledikleri söylenmez."
          ],
          tr: "Parçadan, ayrımsız kuşkunun ---- için zararlı olduğu çıkarılabilir. → kurumlara dürüst davranmaktan elde edecekleri pek bir şey bırakmadığı",
          keywords: [["reward","ödül"], ["alike","aynı biçimde"], ["suspicion","kuşku"]],
          tip: "Çıkarımda 'thereby, therefore' ile verilen sonucu kendi sözcüklerinle söyle, sonra seçenekle eşleştir."
        },
        {
          id: "ex09-rd-3-4",
          type: "reading",
          topic: "reading",
          level: 1,
          stem: "The author's attitude towards campaigns that urge people to have more confidence in institutions is ----.",
          options: [
            "enthusiastic",
            "grateful",
            "envious",
            "hopeful",
            "sceptical"
          ],
          answer: 4,
          why: "'Therefore unlikely to achieve much' ifadesi yazarın bu kampanyaların işe yarayacağından kuşku duyduğunu gösterir; ardından daha iyi yollar önerir.",
          wrong: [
            "'Hevesli' demektir; yazar kampanyalardan sonuç beklemiyor.",
            "'Minnettar' demektir; metinde böyle bir duygu yok.",
            "'Kıskanç' demektir; bağlamla ilgisizdir.",
            "'Umutlu' demektir; 'unlikely to achieve much' ifadesiyle çelişir.",
            ""
          ],
          tr: "Yazarın, insanları kurumlara daha çok güvenmeye çağıran kampanyalara karşı tutumu ----. → kuşkucudur",
          keywords: [["urge","ısrarla istemek, çağırmak"], ["unlikely","olası olmayan"], ["sceptical","kuşkucu"]],
          tip: "Tutum sorusunda yazarın olasılık ve değer bildiren sözcüklerini (unlikely, would do better) topla."
        }
      ]
    },
    {
      id: "ex09-rd-4",
      exam: "ex09",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "An Appetite for Plastic",
      field: "biyoteknoloji / çevre",
      text: "In 2016, Japanese scientists described a bacterium, discovered near a bottle recycling plant, that could live on PET, the plastic used in most drinks bottles. It produces two enzymes that break the material down into the simple chemicals from which it was made. The discovery was striking because PET was invented only in the 1940s, which is a remarkably short time ago in evolutionary terms.\n\nIn nature, the process is far too slow to be of practical use, so laboratories around the world have set about improving it. By altering the structure of these enzymes, or of similar ones found in compost, researchers have made them work faster and withstand higher temperatures. Heat matters because PET softens at about 70 degrees, which makes its long molecules easier to attack. In 2020, a team in France reported an enzyme that broke down 90 per cent of a batch of treated PET in ten hours. The resulting chemicals can be turned into new plastic as good as the original, whereas conventional recycling usually yields a product of lower quality.\n\nEnthusiasm, however, should be tempered. The bottles have to be ground up and processed before the enzymes can act on them efficiently, and this consumes energy. The method does little for polyethylene and polypropylene, which together make up a much larger share of the world's plastic than PET and whose chemical bonds are harder to break. Nor is releasing enzymes into the sea a realistic way of cleaning it. They are best regarded as a useful addition to recycling plants, not as permission to go on throwing plastic away.",
      tr: "2016'da Japon bilim insanları, bir şişe geri dönüşüm tesisinin yakınında bulunan ve içecek şişelerinin çoğunda kullanılan PET plastiğiyle beslenebilen bir bakteriyi tanımladı. Bu bakteri, malzemeyi yapıldığı basit kimyasallara ayıran iki enzim üretir. Keşif çarpıcıydı, çünkü PET ancak 1940'larda icat edilmişti; bu da evrimsel açıdan son derece kısa bir süre önce demektir.\n\nDoğada bu süreç, pratik bir yarar sağlayamayacak kadar yavaştır; bu nedenle dünyanın dört bir yanındaki laboratuvarlar onu geliştirmeye koyuldu. Araştırmacılar bu enzimlerin ya da kompostta bulunan benzerlerinin yapısını değiştirerek onların daha hızlı çalışmasını ve daha yüksek sıcaklıklara dayanmasını sağladı. Isı önemlidir, çünkü PET yaklaşık 70 derecede yumuşar ve bu, uzun moleküllerine saldırmayı kolaylaştırır. 2020'de Fransa'daki bir ekip, ön işlemden geçirilmiş bir parti PET'in yüzde 90'ını on saatte parçalayan bir enzim bildirdi. Ortaya çıkan kimyasallar, ilki kadar iyi yeni plastiğe dönüştürülebilir; oysa geleneksel geri dönüşüm genellikle daha düşük nitelikli bir ürün verir.\n\nAncak heyecanı dizginlemek gerekir. Enzimlerin verimli biçimde etki edebilmesi için şişelerin önce öğütülüp işlenmesi gerekir; bu da enerji tüketir. Yöntem, birlikte dünya plastiğinin PET'ten çok daha büyük bir bölümünü oluşturan ve kimyasal bağları daha zor kırılan polietilen ve polipropilen için pek işe yaramaz. Enzimleri denize bırakmak da onu temizlemenin gerçekçi bir yolu değildir. Enzimler, plastiği atmayı sürdürme izni olarak değil, geri dönüşüm tesislerine yararlı bir katkı olarak görülmelidir.",
      glossary: [["enzyme","enzim"], ["break down","parçalamak, ayrıştırmak"], ["striking","çarpıcı"], ["set about","-e koyulmak"], ["alter","değiştirmek"], ["withstand","dayanmak"], ["batch","parti, yığın"], ["yield","(ürün) vermek"], ["grind up","öğütmek"], ["chemical bond","kimyasal bağ"]],
      questions: [
        {
          id: "ex09-rd-4-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The discovery of the bacterium was considered remarkable because ----.",
          options: [
            "bacteria had never before been found in recycling plants",
            "the material it feeds on has existed for only a short time",
            "it was able to digest plastic faster than laboratory enzymes",
            "it could survive at temperatures above 70 degrees",
            "scientists had been searching for such an organism since the 1940s"
          ],
          answer: 1,
          why: "'The discovery was striking because PET was invented only in the 1940s' cümlesi: evrimsel açıdan bu kadar yeni bir maddeyle beslenebilme şaşırtıcıdır.",
          wrong: [
            "Bakterilerin tesislerde ilk kez bulunduğu söylenmiyor.",
            "",
            "Metinle çelişir: doğadaki süreç pratik kullanım için çok yavaştır.",
            "70 derece PET'in yumuşadığı sıcaklıktır; bakterinin dayanıklılığıyla ilgili değildir.",
            "1940'lar PET'in icat edildiği dönemdir; bir arayışın başlangıcı değil."
          ],
          tr: "Bakterinin keşfi ---- için dikkat çekici sayılmıştır. → beslendiği madde yalnızca kısa bir süredir var olduğu",
          keywords: [["striking","çarpıcı"], ["in evolutionary terms","evrimsel açıdan"], ["feed on","ile beslenmek"]],
          tip: "Metindeki sayı ve tarihleri kullanan çeldiricilerde sayının gerçekten neyi anlattığını denetle."
        },
        {
          id: "ex09-rd-4-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The word 'tempered' in the third paragraph is closest in meaning to ----.",
          options: [
            "rewarded",
            "shared",
            "moderated",
            "explained",
            "maintained"
          ],
          answer: 2,
          why: "'However' ile dönülüp enerji gereksinimi ve öteki plastiklerdeki yetersizlik sayılıyor; yani heyecan ölçülü tutulmalıdır: temper = moderate.",
          wrong: [
            "'Ödüllendirilmiş' demektir; ardından yöntemin sınırları sayıldığı için uymaz.",
            "'Paylaşılmış' demektir; 'however' ile gelen uyarıyı karşılamaz.",
            "",
            "'Açıklanmış' demektir; heyecanın nedeni değil ölçüsü tartışılıyor.",
            "'Sürdürülmüş' demektir; 'however' sonrasında tam tersi bir öneri beklenir."
          ],
          tr: "Üçüncü paragraftaki 'tempered' sözcüğü anlamca en çok ---- yakındır. → 'ölçülü hâle getirilmiş, yumuşatılmış' sözcüğüne",
          keywords: [["temper","yumuşatmak, dizginlemek"], ["enthusiasm","heyecan, coşku"], ["moderate","ölçülü kılmak"]],
          tip: "Kelime sorusunda bağlacın yönünü (however) ve ardından gelen gerekçelerin olumlu mu olumsuz mu olduğunu kullan."
        },
        {
          id: "ex09-rd-4-3",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "It can be inferred from the passage that enzymes of the kind described would be least useful in dealing with ----.",
          options: [
            "used drinks bottles that have been sorted and ground up",
            "PET packaging that has been heated until it is soft",
            "bottles that must be turned into plastic of high quality",
            "waste treated in plants that already recycle PET",
            "household waste made up mostly of polyethylene bags"
          ],
          answer: 4,
          why: "'The method does little for polyethylene and polypropylene' cümlesinden, çoğunlukla polietilenden oluşan atıkta enzimlerin pek işe yaramayacağı çıkar.",
          wrong: [
            "Bu, yöntemin en uygun olduğu durumdur: PET şişeler, öğütülmüş hâlde.",
            "Isıtma PET moleküllerini saldırıya açık hâle getirir; yöntemi kolaylaştırır.",
            "Metin elde edilen plastiğin ilki kadar iyi olduğunu söyler; bu bir üstünlüktür.",
            "Enzimler tam da geri dönüşüm tesislerine 'useful addition' olarak öneriliyor.",
            ""
          ],
          tr: "Parçadan, anlatılan türden enzimlerin en az ---- için işe yarayacağı çıkarılabilir. → çoğunlukla polietilen torbalardan oluşan ev atıkları",
          keywords: [["household waste","ev atığı"], ["do little for","pek işe yaramamak"], ["chemical bond","kimyasal bağ"]],
          tip: "'Least useful' sorusunda metindeki sınırlılıkları listele ve somut duruma uygulayan seçeneği bul."
        },
        {
          id: "ex09-rd-4-4",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "With which of the following statements would the author most probably agree?",
          options: [
            "The new enzymes do not remove the need to use and discard less plastic.",
            "The new enzymes should be tested in polluted seas as soon as possible.",
            "Conventional recycling produces plastic that is at least as good as new.",
            "Preparing bottles for enzyme treatment requires hardly any energy.",
            "Research on enzymes is a waste of money that could be better spent."
          ],
          answer: 0,
          why: "Son cümlede enzimlerin 'not as permission to go on throwing plastic away' olduğu söylenir; yani yararlı olsalar da plastik atığını azaltma gereği sürer.",
          wrong: [
            "",
            "Yazar enzimleri denize bırakmayı gerçekçi bulmuyor.",
            "Metin geleneksel yöntemin genellikle daha düşük nitelikli ürün verdiğini söyler.",
            "Öğütme ve işlemenin enerji tükettiği bir sakınca olarak belirtiliyor.",
            "Yazar enzimleri 'a useful addition' olarak görür; araştırmayı israf saymaz."
          ],
          tr: "Yazar büyük olasılıkla aşağıdakilerden hangisine katılırdı? → Yeni enzimler, daha az plastik kullanıp atma gereğini ortadan kaldırmaz.",
          keywords: [["permission","izin"], ["discard","atmak"], ["addition","ek, katkı"]],
          tip: "'Author would agree' sorularında son cümleye bak; aşırı olumlu ve aşırı olumsuz seçenekleri ele."
        }
      ]
    },
    {
      id: "ex09-rd-5",
      exam: "ex09",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "What Is a Map For?",
      field: "tarih / coğrafya",
      text: "Modern readers tend to assume that old maps are simply bad ones. The Hereford map, drawn in England around 1300, seems to confirm this prejudice. Jerusalem stands at the centre, east is at the top, and biblical scenes share the space with real towns. No traveller could have found his way with it, but its makers had no such purpose in mind. The map arranged history, faith and geography into a single image, and judged by that aim it was a success.\n\nNor did more scientific methods produce a map without faults. In 1569, Gerardus Mercator published a world map on which a course of constant compass direction appears as a straight line. For sailors this was invaluable. The price was a distortion that grows towards the poles: Greenland looks roughly as large as Africa, although Africa is in fact about fourteen times bigger. Mercator was perfectly aware of this. No flat map can preserve shape, size, distance and direction all at once, so every mapmaker has to decide what to sacrifice. The trouble began later, when a tool designed for navigation was hung on classroom walls as a general picture of the world.\n\nDigital maps have not freed us from such choices. The screen of a telephone places the user at the centre, much as the Hereford map placed Jerusalem there, and displays the businesses that someone has decided to include. It is more exact than any earlier map, but it is no less selective. The sensible question to ask of a map, old or new, is not only whether it is correct but what it is for.",
      tr: "Günümüz okurları eski haritaların düpedüz kötü haritalar olduğunu varsayma eğilimindedir. 1300 dolaylarında İngiltere'de çizilen Hereford haritası bu ön yargıyı doğrular gibidir. Merkezde Kudüs yer alır, doğu yukarıdadır ve Kutsal Kitap'tan sahneler gerçek kentlerle aynı alanı paylaşır. Hiçbir yolcu onunla yolunu bulamazdı; ama onu yapanların aklında böyle bir amaç yoktu. Harita tarihi, inancı ve coğrafyayı tek bir görüntüde düzenliyordu ve bu amaca göre değerlendirildiğinde başarılıydı.\n\nDaha bilimsel yöntemler de kusursuz bir harita ortaya çıkarmadı. 1569'da Gerardus Mercator, sabit pusula yönündeki bir rotanın düz çizgi olarak göründüğü bir dünya haritası yayımladı. Bu, denizciler için paha biçilmezdi. Bedeli ise kutuplara doğru artan bir bozulmaydı: Afrika aslında yaklaşık on dört kat daha büyük olduğu hâlde Grönland aşağı yukarı Afrika kadar büyük görünür. Mercator bunun gayet farkındaydı. Hiçbir düz harita şekli, büyüklüğü, uzaklığı ve yönü aynı anda koruyamaz; bu yüzden her haritacı neyden vazgeçeceğine karar vermek zorundadır. Sorun daha sonra, denizcilik için tasarlanmış bir araç dünyanın genel bir resmi olarak sınıf duvarlarına asıldığında başladı.\n\nDijital haritalar bizi bu tür seçimlerden kurtarmadı. Telefon ekranı, tıpkı Hereford haritasının Kudüs'ü yerleştirdiği gibi, kullanıcıyı merkeze yerleştirir ve birilerinin göstermeye karar verdiği işletmeleri gösterir. Önceki bütün haritalardan daha kesindir ama onlardan daha az seçici değildir. Eski ya da yeni bir harita hakkında sorulacak akıllıca soru yalnızca doğru olup olmadığı değil, ne işe yaradığıdır.",
      glossary: [["assume","varsaymak"], ["prejudice","ön yargı"], ["biblical","Kutsal Kitap'la ilgili"], ["compass","pusula"], ["invaluable","paha biçilmez"], ["distortion","bozulma, çarpıklık"], ["preserve","korumak"], ["sacrifice","feda etmek"], ["navigation","seyir, yön bulma"], ["selective","seçici"]],
      questions: [
        {
          id: "ex09-rd-5-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The author's main purpose in the passage is to ----.",
          options: [
            "describe how the Church controlled mapmaking in the Middle Ages",
            "argue that maps should be judged by the use they are meant to serve",
            "show that maps have steadily become free of errors over the centuries",
            "persuade schools to replace printed maps with digital ones",
            "explain why Mercator's map was rejected by the sailors of his time"
          ],
          answer: 1,
          why: "Her üç örnekte de (Hereford, Mercator, telefon) amaç öne çıkarılır ve son cümle bunu özetler: sorulacak soru haritanın ne işe yaradığıdır.",
          wrong: [
            "Kilise denetiminden söz edilmiyor; Hereford haritası yalnızca bir örnektir.",
            "",
            "Metin tersini savunur: bilimsel ve dijital haritalar da seçimler içerir.",
            "Böyle bir öneri yok; dijital haritaların da seçici olduğu söyleniyor.",
            "Haritanın denizciler için 'invaluable' olduğu belirtiliyor."
          ],
          tr: "Yazarın parçadaki temel amacı ----. → haritaların hizmet etmesi istenen kullanıma göre değerlendirilmesi gerektiğini savunmaktır",
          keywords: [["purpose","amaç"], ["judge","değerlendirmek"], ["serve","hizmet etmek"]],
          tip: "Amaç sorusunda her paragrafı bir cümleyle özetle; doğru seçenek üçünü birden kapsar."
        },
        {
          id: "ex09-rd-5-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "In the second paragraph, the word 'this' in 'Mercator was perfectly aware of this' refers to the fact that ----.",
          options: [
            "sailors found his map extremely useful",
            "his map would one day be hung in classrooms",
            "Greenland had not yet been fully explored",
            "the Hereford map had placed east at the top",
            "his map showed the relative size of lands incorrectly"
          ],
          answer: 4,
          why: "Hemen önceki cümle Grönland ile Afrika'nın büyüklüğündeki bozulmayı anlatır; sonraki cümle de düz haritanın her özelliği koruyamayacağını açıklar.",
          wrong: [
            "Bu, 'For sailors this was invaluable' cümlesindeki ayrı bir bilgidir; sonraki açıklama kusurla ilgilidir.",
            "Bu daha sonra ortaya çıkmış bir durumdur; Mercator'un bildiği söylenmez.",
            "Keşiflerden söz edilmiyor.",
            "İlk paragrafa ait bir ayrıntıdır; 'this' hemen önceki cümleye gönderme yapar.",
            ""
          ],
          tr: "İkinci paragrafta 'Mercator bunun gayet farkındaydı' cümlesindeki 'bu', ---- gerçeğine gönderme yapar. → haritasının karaların göreli büyüklüğünü yanlış gösterdiği",
          keywords: [["distortion","bozulma"], ["relative size","göreli büyüklük"], ["aware of","farkında"]],
          tip: "'This' çoğu zaman bir isme değil hemen önceki cümlenin tamamına gönderme yapar; sonraki cümleyle de sına."
        },
        {
          id: "ex09-rd-5-3",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "According to the author, Mercator's map became a problem when it ----.",
          options: [
            "was found to contain mistakes in the shape of coastlines",
            "proved to be of little help on long sea voyages",
            "was used for something other than its original purpose",
            "was copied by mapmakers who did not understand it",
            "began to be compared with maps from the Middle Ages"
          ],
          answer: 2,
          why: "'The trouble began later, when a tool designed for navigation was hung on classroom walls as a general picture of the world': araç, tasarlandığı amacın dışında kullanılmıştır.",
          wrong: [
            "Kıyı çizgilerinde bulunan hatalardan söz edilmiyor.",
            "Metin haritanın denizciler için paha biçilmez olduğunu söyler.",
            "",
            "Kopyalama ya da yanlış anlayan haritacılar anlatılmıyor.",
            "Orta Çağ haritalarıyla karşılaştırma sorunun nedeni olarak verilmiyor."
          ],
          tr: "Yazara göre Mercator'un haritası, ---- zaman sorun hâline geldi. → asıl amacından başka bir şey için kullanıldığı",
          keywords: [["design for","için tasarlamak"], ["navigation","seyir"], ["original","asıl, ilk"]],
          tip: "'The trouble began ... when' gibi zaman ifadelerini bul; doğru seçenek örneği genel bir ifadeyle anlatır."
        },
        {
          id: "ex09-rd-5-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "The author compares the map on a telephone with the Hereford map in order to ----.",
          options: [
            "criticise people who depend on their telephones to find their way",
            "show that medieval mapmakers were just as exact in their work as modern ones are",
            "prove that religious ideas still influence the design of maps",
            "suggest that modern maps, too, reflect choices about what is important",
            "complain that businesses have too much power over the internet"
          ],
          answer: 3,
          why: "Karşılaştırma 'Digital maps have not freed us from such choices' cümlesini destekler ve 'no less selective' sonucuna varır: neyin merkeze konduğu ve gösterildiği bir seçimdir.",
          wrong: [
            "Kullanıcılar eleştirilmiyor; haritanın yapısı anlatılıyor.",
            "Metin telefondaki haritanın öncekilerin hepsinden daha kesin olduğunu söyler.",
            "Benzerlik merkeze yerleştirme bakımındandır; dinî etki ileri sürülmüyor.",
            "",
            "İşletmeler yalnızca neyin gösterildiğine örnektir; internetteki güçleri tartışılmıyor."
          ],
          tr: "Yazar telefondaki haritayı Hereford haritasıyla ---- için karşılaştırır. → günümüz haritalarının da neyin önemli olduğuna ilişkin seçimleri yansıttığını düşündürmek",
          keywords: [["selective","seçici"], ["reflect","yansıtmak"], ["no less","daha az değil"]],
          tip: "Karşılaştırmanın amacını, onu çevreleyen iki genel cümlede (öncesi ve sonrası) ara."
        }
      ]
    }
  ]);
})(window.YDS_DATA);
