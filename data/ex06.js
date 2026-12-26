// ex06.js — Deneme 6: 80 soruluk tam deneme. Tüm sorular özgündür; gerçek ÖSYM sorusu değildir.
window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.exams = (D.exams || []).concat([{ id: "ex06", title: "Deneme 6" }]);
  D.questions = (D.questions || []).concat([
    {
      id: "ex06-voc-1",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 3,
      stem: "Despite the ---- of evidence linking the artificial sweetener to cancer, many consumers continue to avoid products that contain it.",
      options: [
        "abundance",
        "accumulation",
        "paucity",
        "disclosure",
        "credibility"
      ],
      answer: 2,
      why: "'Despite' zıtlık kurar: tüketiciler üründen kaçınmayı sürdürüyorsa beklenmedik olan, bunu kanıtlar az olduğu hâlde yapmalarıdır. 'paucity' = azlık, yetersizlik.",
      wrong: [
        "'abundance' (bolluk): kanıt bol olsaydı tüketicilerin kaçınması beklenen bir sonuç olurdu; 'Despite' ile zıtlık kurulamaz.",
        "'accumulation' (birikme): kanıtların birikmesi kaçınmayı destekler, onunla çelişmez.",
        "",
        "'disclosure' (açıklama, ifşa): kanıtın kamuya açıklanması kaçınmayı artırır; zıtlık oluşmaz.",
        "'credibility' (inandırıcılık): inandırıcı kanıt kaçınmanın nedeni olurdu, ona rağmen kaçınılan bir durum değil."
      ],
      tr: "Yapay tatlandırıcıyı kanserle ilişkilendiren kanıtların azlığına rağmen birçok tüketici, onu içeren ürünlerden kaçınmayı sürdürüyor.",
      keywords: [["paucity","azlık, yetersizlik"],["link to","ile ilişkilendirmek"],["artificial sweetener","yapay tatlandırıcı"],["avoid","kaçınmak"]],
      tip: "'Despite + isim' gördüğünde ana cümlenin normalde hangi durumda beklenmedik olacağını sor; boşluğa o durum gelir.",
      exam: "ex06"
    },
    {
      id: "ex06-voc-2",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 2,
      stem: "Attempts to remove the invasive crayfish from the river have proved largely ----, as the few individuals that survive repopulate it within a couple of seasons.",
      options: [
        "futile",
        "feasible",
        "beneficial",
        "inadvertent",
        "indispensable"
      ],
      answer: 0,
      why: "'as' neden bildirir: hayatta kalan birkaç birey nehri yeniden doldurduğuna göre çabalar boşa gitmiştir. 'futile' = boşuna, sonuçsuz.",
      wrong: [
        "",
        "'feasible' (uygulanabilir): hayvanların hızla geri dönmesi çabanın başarısını değil, başarısızlığını gösterir.",
        "'beneficial' (yararlı): istilacı tür kısa sürede geri geldiği için girişimin yararlı olduğu söylenemez.",
        "'inadvertent' (istemeden yapılan): bir girişim bilinçli bir eylemdir; üstelik verilen neden bununla ilgisizdir.",
        "'indispensable' (vazgeçilmez): türün geri dönmesi çabaların vazgeçilmez olduğunun kanıtı olarak sunulamaz."
      ],
      tr: "İstilacı kereviti nehirden uzaklaştırma girişimleri büyük ölçüde sonuçsuz kaldı; çünkü hayatta kalan az sayıda birey birkaç sezon içinde nehri yeniden dolduruyor.",
      keywords: [["invasive","istilacı"],["crayfish","kerevit"],["futile","boşuna, sonuçsuz"],["repopulate","yeniden çoğalıp doldurmak"]],
      tip: "'prove + sıfat' kalıbında sıfatın olumlu mu olumsuz mu olacağını, ardından gelen as/because cümlesi belirler.",
      exam: "ex06"
    },
    {
      id: "ex06-voc-3",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 2,
      stem: "The restorers worked so ---- that removing a single layer of varnish from the altarpiece took them almost eight months.",
      options: [
        "hastily",
        "conspicuously",
        "meticulously",
        "superficially",
        "prematurely"
      ],
      answer: 2,
      why: "'so ... that' sonuç bildirir: tek bir vernik tabakasının sekiz ay sürmesi, son derece titiz çalışıldığını gösterir. 'meticulously' = titizlikle.",
      wrong: [
        "'hastily' (aceleyle): aceleyle yapılan iş sekiz ay sürmez; sonuçla çelişir.",
        "'conspicuously' (göze çarpacak biçimde): dikkat çekerek çalışmak işin uzun sürmesini açıklamaz.",
        "",
        "'superficially' (yüzeysel olarak): yüzeysel çalışma süreyi uzatmaz, kısaltır.",
        "'prematurely' (vaktinden önce): erken yapılan bir eylemi anlatır; sekiz aylık bir çalışma temposunu nitelemez."
      ],
      tr: "Restoratörler o kadar titiz çalıştı ki altar panosundan tek bir vernik tabakasını kaldırmaları neredeyse sekiz ay sürdü.",
      keywords: [["restorer","restoratör"],["varnish","vernik"],["altarpiece","altar panosu"],["meticulously","titizlikle"]],
      tip: "'so + zarf + that' yapısında zarfı bulmak için that'ten sonraki sonuca bak: hangi özellik bu sonucu doğurur?",
      exam: "ex06"
    },
    {
      id: "ex06-voc-4",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 1,
      stem: "Food producers are now legally required to ---- any ingredient known to cause allergic reactions, so that consumers can make an informed choice.",
      options: [
        "conceal",
        "exploit",
        "imitate",
        "overlook",
        "disclose"
      ],
      answer: 4,
      why: "Tüketicinin bilinçli seçim yapabilmesi (informed choice) için bileşenin açıklanması gerekir. 'disclose' = açıklamak, bildirmek.",
      wrong: [
        "'conceal' (gizlemek): gizlenen bilgiyle bilinçli seçim yapılamaz; amaçla taban tabana zıttır.",
        "'exploit' (yararlanmak, sömürmek): alerjen bir maddeden yararlanmak tüketiciyi bilgilendirmez.",
        "'imitate' (taklit etmek): bir bileşeni taklit etmenin bilgilendirme amacıyla ilgisi yoktur.",
        "'overlook' (gözden kaçırmak): yasa, bir bileşenin göz ardı edilmesini zorunlu kılmaz; amaç da bununla çelişir.",
        ""
      ],
      tr: "Gıda üreticileri artık, tüketiciler bilinçli bir seçim yapabilsin diye, alerjik reaksiyona yol açtığı bilinen her bileşeni açıklamakla yasal olarak yükümlüdür.",
      keywords: [["disclose","açıklamak, bildirmek"],["ingredient","bileşen, içerik"],["legally required","yasal olarak yükümlü"],["informed choice","bilinçli seçim"]],
      tip: "'so that' amacı gösterir: boşluktaki fiil bu amacı gerçekleştiren eylem olmalıdır.",
      exam: "ex06"
    },
    {
      id: "ex06-voc-5",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 3,
      stem: "Far from easing traffic, adding new lanes to a motorway may actually ---- congestion, because wider roads tempt more people to drive.",
      options: [
        "exacerbate",
        "alleviate",
        "anticipate",
        "offset",
        "disguise"
      ],
      answer: 0,
      why: "'Far from easing' (hafifletmek şöyle dursun) ve 'actually' ters yönde bir etki bekletir; daha çok kişi araç kullanırsa sıkışıklık kötüleşir. 'exacerbate' = daha da kötüleştirmek.",
      wrong: [
        "",
        "'alleviate' (hafifletmek): 'easing' ile aynı anlamdadır; oysa 'Far from easing' bunun tersini gerektirir.",
        "'anticipate' (öngörmek): şerit eklemek bir şeyi öngörmez; 'wider roads' nedeni de bu fiille açıklanamaz.",
        "'offset' (dengelemek, telafi etmek): sıkışıklığı telafi etmek olumlu bir etkidir ve 'Far from easing' ile çelişir.",
        "'disguise' (gizlemek): daha çok kişinin araç kullanması sıkışıklığı gizlemez, artırır."
      ],
      tr: "Bir otoyola yeni şeritler eklemek trafiği rahatlatmak şöyle dursun, sıkışıklığı daha da kötüleştirebilir; çünkü daha geniş yollar daha fazla insanı araç kullanmaya özendirir.",
      keywords: [["far from","-mek şöyle dursun"],["exacerbate","kötüleştirmek"],["congestion","sıkışıklık"],["tempt","özendirmek, ayartmak"]],
      tip: "'Far from X-ing' daima X'in tersini haber verir; X'in eş anlamlısı olan seçenek tuzaktır.",
      exam: "ex06"
    },
    {
      id: "ex06-voc-6",
      type: "vocab_q",
      topic: "phrasal",
      level: 3,
      stem: "The two companies failed to ---- their remaining differences before the deadline, so the merger had to be postponed.",
      options: [
        "stir up",
        "give off",
        "hand down",
        "run into",
        "iron out"
      ],
      answer: 4,
      why: "Birleşme ertelendiğine göre anlaşmazlıklar giderilememiştir. 'iron out differences' = pürüzleri, anlaşmazlıkları gidermek.",
      wrong: [
        "'stir up' (kışkırtmak, körüklemek): anlaşmazlıkları körüklemeyi başaramamak ertelemeye yol açmaz.",
        "'give off' (ısı, koku vb. yaymak): 'differences' ile kullanılmaz.",
        "'hand down' (kuşaktan kuşağa aktarmak; karar bildirmek): iki şirketin anlaşmazlığı için anlamsızdır.",
        "'run into' (karşılaşmak, çarpmak): farklılıklar zaten vardır ('remaining'); onlarla karşılaşamamak ertelemenin nedeni olamaz.",
        ""
      ],
      tr: "İki şirket, kalan anlaşmazlıklarını son tarihten önce gideremedi; bu yüzden birleşmenin ertelenmesi gerekti.",
      keywords: [["iron out","(pürüz, anlaşmazlık) gidermek"],["merger","şirket birleşmesi"],["remaining","geriye kalan"],["postpone","ertelemek"]],
      tip: "Phrasal verb sorusunda fiilin nesnesiyle eşdizimini düşün: iron out + differences/problems, give off + heat/smell.",
      exam: "ex06"
    },
    {
      id: "ex06-gr-1",
      type: "grammar_q",
      topic: "tenses",
      level: 2,
      stem: "When the archaeologists finally ---- the sealed chamber in 2015, they realised that it ---- by looters centuries earlier.",
      options: [
        "opened / has been emptied",
        "were opening / was being emptied",
        "opened / had been emptied",
        "have opened / had been emptied",
        "had opened / would be emptied"
      ],
      answer: 2,
      why: "'in 2015' ve 'realised' geçmişte bitmiş bir olayı gösterir: simple past. Odanın boşaltılması bundan yüzyıllar önce olduğu ve oda işten etkilendiği için past perfect passive gerekir.",
      wrong: [
        "İkinci fiil yanlış: 'realised' ile kurulan geçmiş anlatımda daha önceki olay present perfect ile verilmez.",
        "'was being emptied' o anda süren bir eylemi anlatır; 'centuries earlier' ile uyuşmaz.",
        "",
        "'in 2015' gibi bitmiş bir zaman ifadesiyle present perfect kullanılmaz.",
        "'would be emptied' geçmişe göre geleceği bildirir; oysa yağma yüzyıllar önce olmuştur."
      ],
      tr: "Arkeologlar mühürlü odayı 2015'te nihayet açtıklarında, onun yüzyıllar önce yağmacılar tarafından boşaltılmış olduğunu fark ettiler.",
      keywords: [["sealed","mühürlü"],["chamber","oda"],["looter","yağmacı"],["realise","fark etmek"]],
      tip: "İki boşluklu soruda önce daha emin olduğun boşluğu çöz: 'in + geçmiş yıl' simple past, 'centuries earlier' past perfect ister.",
      exam: "ex06"
    },
    {
      id: "ex06-gr-2",
      type: "grammar_q",
      topic: "modals",
      level: 2,
      stem: "The storage jars found at the site ---- locally, because the clay contains minerals that do not occur anywhere within five hundred kilometres of it.",
      options: [
        "must have been made",
        "may well have been made",
        "used to be made",
        "cannot have been made",
        "had to be made"
      ],
      answer: 3,
      why: "Kildeki mineraller çevrede hiç bulunmadığına göre yerel üretim olanaksızdır. Geçmişe dair olumsuz kesin çıkarım 'cannot have + V3' ile kurulur.",
      wrong: [
        "Güçlü olumlu çıkarım bildirir (yerel üretilmiş olmalı); verilen kanıt bunun tam tersini gösterir.",
        "Yüksek olasılık bildirir; mineral kanıtı ise bu olasılığı ortadan kaldırır.",
        "Geçmişteki alışkanlığı anlatır ve üretimin yerel olduğunu kabul eder; because cümlesiyle çelişir.",
        "",
        "Geçmişte zorunluluk bildirir; minerallerin çevrede bulunmaması yerel üretimi zorunlu kılmaz, dışlar."
      ],
      tr: "Alanda bulunan saklama küpleri yerel olarak üretilmiş olamaz; çünkü kil, bölgenin beş yüz kilometre çevresinde hiçbir yerde bulunmayan mineraller içeriyor.",
      keywords: [["storage jar","saklama küpü"],["clay","kil"],["occur","bulunmak, görülmek"],["locally","yerel olarak"]],
      tip: "Geçmişe çıkarım: must have V3 (kesin olmuş), may/might have V3 (olabilir), cannot have V3 (olmuş olamaz). Hangisi olduğunu kanıt cümlesi söyler.",
      exam: "ex06"
    },
    {
      id: "ex06-gr-3",
      type: "grammar_q",
      topic: "conditionals",
      level: 2,
      stem: "---- the pipes been inspected more regularly, the leak would have been detected long before it contaminated the groundwater.",
      options: [
        "If",
        "Had",
        "Were",
        "Should",
        "Unless"
      ],
      answer: 1,
      why: "Ana cümledeki 'would have been detected' third conditional'ı gösterir. 'If the pipes had been inspected' yapısında if düşünce 'had' başa geçer.",
      wrong: [
        "'If' gelseydi 'the pipes had been inspected' denmesi gerekirdi; cümlede 'had' eksik kalır.",
        "",
        "'Were' devriğinden sonra 'been' gelmez; ayrıca 'would have V3' geçmişe dönük bir koşul ister.",
        "'Should + özne + yalın fiil' geleceğe dönük olasılık bildirir; 'been inspected' ile dizilemez.",
        "'Unless' özne + çekimli fiil ister; ardından gelen 'the pipes been' dil bilgisi bakımından eksiktir."
      ],
      tr: "Borular daha düzenli denetlenmiş olsaydı sızıntı, yeraltı suyunu kirletmesinden çok önce tespit edilirdi.",
      keywords: [["inspect","denetlemek"],["leak","sızıntı"],["contaminate","kirletmek"],["groundwater","yeraltı suyu"]],
      tip: "Özneden sonra tek başına V3/been görürsen devrik koşul ara: Had + özne + V3 = If + özne + had V3.",
      exam: "ex06"
    },
    {
      id: "ex06-gr-4",
      type: "grammar_q",
      topic: "relatives",
      level: 2,
      stem: "The institute has developed a range of medical sensors, the smallest ---- is no bigger than a grain of rice.",
      options: [
        "of them",
        "to which",
        "for whom",
        "of which",
        "whose"
      ],
      answer: 3,
      why: "Virgülden sonra ikinci bir çekimli fiil ('is') var; iki cümleyi bağlayan bir ilgi zamiri gerekir. 'the smallest of which' = bunların en küçüğü.",
      wrong: [
        "'of them' bağlaç görevi görmez; iki tam cümle yalnızca virgülle bağlanmış olur.",
        "'to' edatını gerektiren bir fiil ya da isim yok; en üstünlük ifadesi grubu 'of' ile belirtir.",
        "'whom' insanlar için kullanılır; burada nitelenen isim 'sensors'tur.",
        "",
        "'whose'tan hemen sonra sahip olunan isim gelmelidir; burada doğrudan 'is' geliyor."
      ],
      tr: "Enstitü, en küçüğü bir pirinç tanesinden büyük olmayan bir dizi tıbbi algılayıcı geliştirdi.",
      keywords: [["a range of","bir dizi"],["sensor","algılayıcı"],["grain of rice","pirinç tanesi"]],
      tip: "Virgül + the smallest/most/some + ---- + fiil dizilişinde 'of which/of whom' ara; 'of them' ancak yeni bir cümlede ya da bağlaçla olur.",
      exam: "ex06"
    },
    {
      id: "ex06-gr-5",
      type: "grammar_q",
      topic: "passive",
      level: 3,
      stem: "The portrait, which experts now believe ---- by one of the master's pupils, was sold as an original for a record sum in 1987.",
      options: [
        "to have been completed",
        "to have completed",
        "having been completed",
        "to be completing",
        "being completed"
      ],
      answer: 0,
      why: "'believe + nesne + to-infinitive' yapısı var; portre işi yapan değil etkilenen ('by one of the pupils') ve tamamlanma 'now' anından önce. Bu yüzden perfect passive infinitive gerekir.",
      wrong: [
        "",
        "Etken yapıdır; portrenin bir şeyi tamamladığını söyler ve 'by' ile uyuşmaz.",
        "'believe' fiili bu yapıda -ing biçimi değil, to-infinitive alır.",
        "Etken ve sürmekte olan bir eylem bildirir; portre eylemi yapan olamaz.",
        "'believe' -ing almaz; ayrıca portre hâlâ tamamlanıyor değildir."
      ],
      tr: "Uzmanların artık ustanın öğrencilerinden biri tarafından tamamlandığına inandığı portre, 1987'de orijinal olarak rekor bir fiyata satıldı.",
      keywords: [["portrait","portre"],["pupil","öğrenci, çırak"],["complete","tamamlamak"],["record sum","rekor tutar"]],
      tip: "believe/think/claim + to have been V3: eylem, inanma anından önce olduysa perfect infinitive; özne etkileniyorsa passive.",
      exam: "ex06"
    },
    {
      id: "ex06-gr-6",
      type: "grammar_q",
      topic: "prepositions",
      level: 1,
      stem: "Patients who are allergic ---- penicillin are usually treated ---- a different class of antibiotic.",
      options: [
        "to / for",
        "with / by",
        "to / with",
        "against / with",
        "from / in"
      ],
      answer: 2,
      why: "'allergic to' (-e alerjisi olmak) ve 'treat somebody with a drug' (birini bir ilaçla tedavi etmek) kalıpları gerekir.",
      wrong: [
        "'treated for' hastalığın adını ister (treated for an infection); antibiyotik hastalık değil, tedavi aracıdır.",
        "'allergic with' diye bir kalıp yoktur; sıfat 'to' alır.",
        "",
        "'allergic' 'against' ile kullanılmaz; Türkçedeki '-e karşı' çevirisi yanıltır.",
        "'allergic from' ve ilaç için 'treated in' kullanımı yoktur."
      ],
      tr: "Penisiline alerjisi olan hastalar genellikle farklı sınıftan bir antibiyotikle tedavi edilir.",
      keywords: [["allergic to","-e alerjisi olan"],["treat with","ile tedavi etmek"],["class","sınıf, grup"]],
      tip: "treat ile iki kalıbı ayır: treat sb FOR + hastalık, treat sb WITH + ilaç/yöntem.",
      exam: "ex06"
    },
    {
      id: "ex06-gr-7",
      type: "grammar_q",
      topic: "adverbial",
      level: 3,
      stem: "---- severe the drought may be, the deep-rooted shrubs of the region rarely lose all their leaves.",
      options: [
        "Whatever",
        "Even though",
        "So",
        "Such",
        "However"
      ],
      answer: 4,
      why: "'However + sıfat + özne + may be' kalıbı 'ne kadar ... olursa olsun' anlamı verir ve ana cümleyle zıtlık kurar.",
      wrong: [
        "'Whatever' isim alır (whatever the severity); doğrudan sıfatın önüne gelmez.",
        "'Even though' normal cümle dizilişi ister: 'Even though the drought may be severe'.",
        "'So severe' başa gelirse devrik yapı ve 'that' gerekir: 'So severe is the drought that ...'.",
        "'Such' isim öbeğinin önünde kullanılır; tek başına 'severe' sıfatını niteleyemez.",
        ""
      ],
      tr: "Kuraklık ne kadar şiddetli olursa olsun, bölgenin derin köklü çalıları nadiren tüm yapraklarını kaybeder.",
      keywords: [["severe","şiddetli"],["drought","kuraklık"],["deep-rooted","derin köklü"],["shrub","çalı"]],
      tip: "However + sıfat/zarf = No matter how; Whatever + isim = No matter what. Boşluktan sonraki sözcüğün türüne bak.",
      exam: "ex06"
    },
    {
      id: "ex06-gr-8",
      type: "grammar_q",
      topic: "conjunctions",
      level: 1,
      stem: "Small firms may apply for the grant ---- they have been registered for at least two years and employ fewer than fifty people.",
      options: [
        "provided that",
        "lest",
        "whereas",
        "as though",
        "so that"
      ],
      answer: 0,
      why: "Boşluktan sonra başvurunun koşulları sayılıyor (en az iki yıl, elliden az çalışan). 'provided that' = -mesi koşuluyla.",
      wrong: [
        "",
        "'lest' (-mesin diye) kaçınılmak istenen bir sonucu bildirir; burada başvuru koşulu var.",
        "'whereas' iki farklı durumu karşılaştırır; aynı firmaların koşullarını bildiremez.",
        "'as though' (-mış gibi) benzetme yapar; başvuru koşulu anlatamaz.",
        "'so that' amaç bildirir; firmalar iki yıldır kayıtlı olmak amacıyla başvurmaz."
      ],
      tr: "Küçük firmalar, en az iki yıldır kayıtlı olmaları ve elliden az kişi çalıştırmaları koşuluyla hibeye başvurabilir.",
      keywords: [["apply for","-e başvurmak"],["grant","hibe"],["provided that","-mesi koşuluyla"],["employ","istihdam etmek"]],
      tip: "'may/can + fiil' ile izin verilip ardından ölçütler sıralanıyorsa koşul bağlacı ara: provided that, as long as, on condition that.",
      exam: "ex06"
    },
    {
      id: "ex06-gr-9",
      type: "grammar_q",
      topic: "pronouns_quant",
      level: 2,
      stem: "The panel reviewed forty applications but found ---- of them convincing enough to deserve funding, so the entire budget was carried over to the following year.",
      options: [
        "neither",
        "several",
        "most",
        "none",
        "each"
      ],
      answer: 3,
      why: "Bütçenin tamamı (entire) ertesi yıla aktarıldığına göre hiçbir başvuru desteklenmemiştir. İkiden fazla şey için 'none of them' kullanılır.",
      wrong: [
        "'neither' yalnızca iki şey için kullanılır; burada kırk başvuru var.",
        "Birkaçı yeterli bulunsaydı bütçenin bir bölümü harcanırdı; 'entire' ile çelişir.",
        "Çoğunun ikna edici bulunması hem 'but' zıtlığıyla hem de bütçenin harcanmamasıyla çelişir.",
        "",
        "Her birinin ikna edici bulunması, bütçenin hiç kullanılmamasını açıklamaz."
      ],
      tr: "Kurul kırk başvuruyu inceledi ancak hiçbirini destek almaya değecek kadar ikna edici bulmadı; bu yüzden bütçenin tamamı ertesi yıla aktarıldı.",
      keywords: [["panel","kurul"],["convincing","ikna edici"],["deserve","hak etmek"],["carry over","(sonraki döneme) aktarmak"]],
      tip: "Miktar sorularında iki şeye bak: kaç nesne var (neither/both = 2, none/all = 3+) ve sonuç cümlesi olumlu mu olumsuz mu.",
      exam: "ex06"
    },
    {
      id: "ex06-gr-10",
      type: "grammar_q",
      topic: "comparisons",
      level: 2,
      stem: "The revised computer model predicts river levels ---- than its predecessor, cutting the average error by almost half.",
      options: [
        "far more accurate",
        "as accurately",
        "the most accurately",
        "so accurately",
        "far more accurately"
      ],
      answer: 4,
      why: "'than' üstünlük derecesi ister ve 'predicts' fiilini niteleyen sözcük zarf olmalıdır. 'far' farkın büyüklüğünü pekiştirir.",
      wrong: [
        "Sıfattır; 'predicts' fiilini nitelemek için zarf (accurately) gerekir.",
        "'as accurately' eşitlik kurar ve 'as' ile tamamlanır, 'than' ile değil.",
        "En üstünlük derecesi 'than' ile kullanılmaz.",
        "'so + zarf' 'that' ile sonuç bildirir; 'than' ile karşılaştırma yapmaz.",
        ""
      ],
      tr: "Gözden geçirilmiş bilgisayar modeli, ortalama hatayı neredeyse yarıya indirerek nehir seviyelerini öncekinden çok daha doğru tahmin ediyor.",
      keywords: [["revised","gözden geçirilmiş"],["predict","tahmin etmek"],["predecessor","önceki, selef"],["accurately","doğru biçimde"]],
      tip: "Önce 'than/as/that' sözcüğünden dereceyi, sonra nitelenen sözcükten sıfat mı zarf mı gerektiğini belirle.",
      exam: "ex06"
    },
    {
      id: "ex06-sc-1",
      type: "sentence",
      topic: "sentence",
      level: 1,
      stem: "Although the island's volcano has not erupted for more than three centuries, ----.",
      options: [
        "the authorities see no reason to prepare an evacuation plan",
        "the villages on its slopes are considered to be entirely safe",
        "the next eruption had taken the inhabitants by surprise",
        "tourists feel perfectly relaxed when they climb to the crater",
        "geologists continue to monitor it for signs of renewed activity"
      ],
      answer: 4,
      why: "'Although' beklentiye ters bir ana cümle ister: üç yüzyıldır patlamayan bir yanardağın hâlâ izlenmesi bu zıtlığı kurar.",
      wrong: [
        "Uzun sessizlikten beklenen sonuçtur; 'Although' ile zıtlık oluşmaz.",
        "Patlama olmamasıyla aynı yöndedir; karşıtlık yoktur.",
        "Gelecekteki bir patlama ('next') past perfect ile anlatılamaz; zaman uyumsuzdur.",
        "Rahatlık, uzun süreli sessizliğin doğal sonucudur; zıtlık kurmaz.",
        ""
      ],
      tr: "Adadaki yanardağ üç yüzyıldan uzun süredir patlamamış olsa da jeologlar yeniden etkinleşme belirtilerine karşı onu izlemeyi sürdürüyor.",
      keywords: [["erupt","patlamak"],["monitor","izlemek"],["renewed","yenilenen"],["sign","belirti"]],
      tip: "'Although' sorularında her seçeneğe 'bu zaten beklenir miydi?' diye sor; evet ise ele.",
      exam: "ex06"
    },
    {
      id: "ex06-sc-2",
      type: "sentence",
      topic: "conditionals",
      level: 3,
      stem: "If the poem had not been copied by monks in the ninth century, ----.",
      options: [
        "scholars will never be able to read it",
        "we would know nothing about it today",
        "the original manuscript has been lost for ever",
        "it had disappeared along with the rest of the collection",
        "nobody was able to translate it into a modern language"
      ],
      answer: 1,
      why: "Koşul geçmişte gerçekleşmemiş bir durumu, sonuç ise bugünü ('today') anlatıyor: karma koşul (If + had V3, would + yalın fiil).",
      wrong: [
        "'will' gerçek bir gelecek bildirir; 'If + had V3' ile kurulan gerçek dışı koşula uymaz.",
        "",
        "Present perfect gerçek bir durum bildirir; gerçek dışı koşulun ana cümlesinde would/could/might gerekir.",
        "Ana cümlede past perfect tek başına kullanılmaz; 'would have disappeared' olmalıydı.",
        "Simple past gerçekleşmiş bir olay anlatır; gerçek dışı koşulun sonucu olamaz."
      ],
      tr: "Şiir dokuzuncu yüzyılda keşişler tarafından kopyalanmamış olsaydı bugün onun hakkında hiçbir şey bilmezdik.",
      keywords: [["monk","keşiş"],["copy","kopyalamak, çoğaltmak"],["manuscript","el yazması"]],
      tip: "If + had V3 gördüğünde seçeneklerde would/could/might ara; 'today/now' varsa karma koşul (would + V1) beklenir.",
      exam: "ex06"
    },
    {
      id: "ex06-sc-3",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "----, the orchestra managed to attract a younger audience without losing its regular subscribers.",
      options: [
        "Unless it had offered cheaper tickets to university students",
        "Despite most of its concerts were completely free of charge",
        "As soon as its conductor retires at the end of next season",
        "Until the new concert hall opens its doors to the public",
        "By performing film scores alongside the classical repertoire"
      ],
      answer: 4,
      why: "'By + V-ing' yöntemi bildirir: genç dinleyiciyi çekme (film müzikleri) ile eski aboneleri koruma (klasik repertuvar) birlikte açıklanır.",
      wrong: [
        "'Unless' koşul bildirir; ana cümle ise gerçekleşmiş bir başarıyı simple past ile anlatıyor.",
        "'Despite'tan sonra çekimli fiilli cümle gelmez; isim ya da V-ing gerekir.",
        "Geleceğe gönderme yapar; ana cümledeki 'managed' geçmiş zamandır.",
        "Gelecekteki bir ana kadar süren durum ister; geçmişte tamamlanmış 'managed' ile uyuşmaz.",
        ""
      ],
      tr: "Orkestra, klasik repertuvarın yanında film müzikleri de seslendirerek düzenli abonelerini kaybetmeden daha genç bir dinleyici kitlesi çekmeyi başardı.",
      keywords: [["film score","film müziği"],["repertoire","repertuvar"],["subscriber","abone"],["attract","çekmek"]],
      tip: "Boşluk cümle başındaysa ana cümlenin zamanını sabitle; sonra yan cümleyi önce dil bilgisi, sonra anlam açısından sına.",
      exam: "ex06"
    },
    {
      id: "ex06-sc-4",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "Tall buildings are designed to sway slightly in strong winds ----.",
      options: [
        "lest their frames should be able to withstand the pressure",
        "whereas rigid ones had been moving even more in a storm",
        "so that their frames can absorb the force without cracking",
        "unless the engineers have made them flexible enough to move",
        "in case the wind will have stopped before they are finished"
      ],
      answer: 2,
      why: "Tasarımın amacı soruluyor: 'so that + can' binanın kuvveti çatlamadan emebilmesi amacını verir.",
      wrong: [
        "'lest' istenmeyen sonucu bildirir; basınca dayanmak ise istenen bir şeydir.",
        "Zaman uyumsuzdur; ayrıca 'rigid' (esnemeyen) yapıların daha çok sallanması çelişkilidir.",
        "",
        "Sallanmak üzere tasarlanmış olmak zaten esnekliği gerektirir; 'unless' mantığı bozar.",
        "'in case'ten sonra 'will have V3' kullanılmaz; anlam da tasarım amacını açıklamaz."
      ],
      tr: "Yüksek binalar, iskeletleri çatlamadan kuvveti emebilsin diye güçlü rüzgârlarda hafifçe sallanacak şekilde tasarlanır.",
      keywords: [["sway","sallanmak"],["frame","iskelet, çerçeve"],["absorb","emmek"],["crack","çatlamak"]],
      tip: "'be designed to' varsa ardından gelen yan cümlede tasarımın amacını ara: so that, in order that.",
      exam: "ex06"
    },
    {
      id: "ex06-sc-5",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "Not until the satellite images were examined in detail ----.",
      options: [
        "the full extent of the illegal mining became clear",
        "that the mining company was finally ordered to pay a fine",
        "does the forest manage to recover from the damage",
        "did the full extent of the illegal mining become clear",
        "when the authorities noticed several illegal roads"
      ],
      answer: 3,
      why: "'Not until + yan cümle' başa gelince ana cümle devrik olur: did + özne + yalın fiil.",
      wrong: [
        "Anlam uygun olsa da devrik yapı eksiktir; 'Not until' ile başlayan cümle yardımcı fiil + özne ister.",
        "'that' ancak 'It was not until ... that' yapısında gelir; cümlenin başında 'It was' yok.",
        "Devrik yapı var ama zaman uyumsuz: 'were examined' geçmişken 'does' geniş zamandır.",
        "",
        "İkinci bir yan cümle ekler; cümle ana cümlesiz kalır."
      ],
      tr: "Yasa dışı madenciliğin gerçek boyutu ancak uydu görüntüleri ayrıntılı biçimde incelendikten sonra ortaya çıktı.",
      keywords: [["satellite image","uydu görüntüsü"],["examine","incelemek"],["extent","boyut, kapsam"],["illegal mining","yasa dışı madencilik"]],
      tip: "Cümle başında olumsuz zarf (Not until, Only when, Rarely) görünce ana cümlede devrik yapı ara; 'It was' varsa 'that' gelir.",
      exam: "ex06"
    },
    {
      id: "ex06-sc-6",
      type: "sentence",
      topic: "sentence",
      level: 1,
      stem: "Since the fossil was found in a layer of rock that has been securely dated, ----.",
      options: [
        "there is little doubt about when the animal lived",
        "its age is likely to remain a complete mystery to scientists",
        "no one can say even roughly how old it might be",
        "researchers would rather guess its age from its colour alone",
        "the animal had been alive until the rock was dated"
      ],
      answer: 0,
      why: "'Since' neden bildirir: tabakanın yaşı kesin biliniyorsa hayvanın ne zaman yaşadığı konusunda pek kuşku kalmaz.",
      wrong: [
        "",
        "Güvenilir tarihlendirmenin tersine bir sonuçtur; nedenle bağdaşmaz.",
        "Tabaka tarihlendirildiği için yaklaşık yaş söylenebilir; sonuç nedenle çelişir.",
        "Kesin tarih varken renge bakarak tahmin yürütmek mantıklı bir sonuç değildir.",
        "Fosilin, kaya tarihlendirilene kadar canlı olması olanaksızdır."
      ],
      tr: "Fosil, yaşı güvenilir biçimde belirlenmiş bir kaya tabakasında bulunduğu için hayvanın ne zaman yaşadığı konusunda pek kuşku yok.",
      keywords: [["layer","tabaka"],["date","tarihlendirmek"],["securely","güvenilir biçimde"],["doubt","kuşku"]],
      tip: "'Since + neden' cümlesinde ana cümle bu nedenin doğal sonucu olmalı; ters yöndeki seçenekler 'Although'a uygundur.",
      exam: "ex06"
    },
    {
      id: "ex06-sc-7",
      type: "sentence",
      topic: "comparisons",
      level: 3,
      stem: "The more closely economists study informal labour markets, ----.",
      options: [
        "it becomes harder to trust the official employment figures",
        "the less reliable the official employment figures appear",
        "the least reliable are the official employment figures",
        "so the official employment figures seem less reliable",
        "as reliable as the official employment figures have been"
      ],
      answer: 1,
      why: "'The + üstünlük ..., the + üstünlük ...' kalıbı: ikinci yarı da 'the less reliable + özne + fiil' dizilişiyle başlamalıdır.",
      wrong: [
        "Üstünlük sözcüğü başta ve 'the' ile gelmeliydi: 'the harder it becomes'.",
        "",
        "En üstünlük derecesi (least) bu kalıpta kullanılmaz.",
        "Bu kalıpta iki yarı arasına 'so' girmez; 'the + üstünlük' eksiktir.",
        "'as ... as' eşitlik kurar; çift üstünlük kalıbını tamamlamaz."
      ],
      tr: "İktisatçılar kayıt dışı iş gücü piyasalarını ne kadar yakından incelerse resmî istihdam rakamları o kadar az güvenilir görünüyor.",
      keywords: [["informal","kayıt dışı"],["labour market","iş gücü piyasası"],["reliable","güvenilir"],["employment figures","istihdam rakamları"]],
      tip: "The more ..., the less ...: iki yarının da 'the + üstünlük + özne + fiil' diziliminde olduğunu denetle.",
      exam: "ex06"
    },
    {
      id: "ex06-sc-8",
      type: "sentence",
      topic: "relatives",
      level: 2,
      stem: "The novelist refused to let her publisher change the ending, ----.",
      options: [
        "that gave the whole story its emotional force",
        "what made the book different from her earlier work",
        "whose she had rewritten more than a dozen times",
        "of that she was prouder than any other chapter",
        "which she regarded as the heart of the entire book"
      ],
      answer: 4,
      why: "Virgülden sonra 'the ending' ismini niteleyen, nesne konumunda bir 'which' gerekir: she regarded the ending as ...",
      wrong: [
        "Virgülle ayrılan (non-defining) ilgi cümleciğinde 'that' kullanılmaz.",
        "'what' kendisinden önce bir isim almaz; burada 'the ending' niteleniyor.",
        "'whose'tan sonra sahip olunan bir isim gelmelidir; 'she' gelemez.",
        "Edattan ('of') sonra ilgi zamiri olarak 'that' kullanılamaz; ayrıca virgülden sonra da gelmez.",
        ""
      ],
      tr: "Romancı, yayıncısının, bütün kitabın kalbi olarak gördüğü sonu değiştirmesine izin vermedi.",
      keywords: [["novelist","romancı"],["publisher","yayıncı"],["regard as","olarak görmek"],["ending","son, bitiş"]],
      tip: "İlgi cümleciği seçeneklerinde önce that (virgül), what (isim) ve whose (ardından isim) kurallarıyla ele.",
      exam: "ex06"
    },
    {
      id: "ex06-sc-9",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "A household recycling scheme is unlikely to succeed unless ----.",
      options: [
        "people refuse to separate their waste properly",
        "residents can see that their efforts make a difference",
        "it fails to win the support of the local community",
        "the collected material ends up in a landfill anyway",
        "its rules are too complicated for anyone to follow"
      ],
      answer: 1,
      why: "'unless' = 'if ... not'. Sakinler çabalarının işe yaradığını göremezse program başarısız olur; başarının koşulu budur.",
      wrong: [
        "'Atıklarını ayırmayı reddetmezlerse başarısız olur' anlamı doğar; mantık tersine döner.",
        "",
        "'unless' zaten olumsuzdur; 'fails' ile destek almamak başarı koşulu hâline gelir.",
        "Atığın çöp sahasına gitmesi başarının koşulu olamaz.",
        "Karmaşık kurallar başarıyı engeller; 'unless' ile gerekli koşul gibi sunulamaz."
      ],
      tr: "Sakinler çabalarının fark yarattığını göremedikçe bir evsel geri dönüşüm programının başarılı olması pek olası değildir.",
      keywords: [["recycling scheme","geri dönüşüm programı"],["resident","sakin"],["make a difference","fark yaratmak"],["unlikely","olası olmayan"]],
      tip: "unless'ı 'if not' diye açıp oku; içinde refuse/fail/too gibi olumsuzluk olan seçeneklerde çift olumsuzluk tuzağını ara.",
      exam: "ex06"
    },
    {
      id: "ex06-sc-10",
      type: "sentence",
      topic: "conjunctions",
      level: 2,
      stem: "Trained dogs can detect certain cancers by smell with impressive accuracy; ----.",
      options: [
        "however, preparing them is too slow and costly for routine screening",
        "therefore, their sense of smell is too weak to be of medical use",
        "for example, many patients prefer to keep a cat at home",
        "otherwise, they have learned to recognise several of these diseases",
        "in other words, no animal has ever been able to notice the disease"
      ],
      answer: 0,
      why: "İlk yarı bir üstünlüğü, ikinci yarı bu yöntemin kısıtını veriyor; 'however' bu zıtlığı doğru kurar.",
      wrong: [
        "",
        "Etkileyici doğruluktan 'koku duyuları çok zayıf' sonucu çıkmaz.",
        "Köpeklerin kanser saptamasına örnek değildir; konu dışıdır.",
        "'otherwise' (aksi hâlde) ilk yarının tersi bir durumun sonucunu bildirir; hastalıkları tanımayı öğrenmiş olmaları ise ilk yarıyla aynı yöndedir.",
        "İlk yarıyı yeniden ifade etmesi gerekirken onunla açıkça çelişir."
      ],
      tr: "Eğitimli köpekler bazı kanserleri kokudan etkileyici bir doğrulukla saptayabilir; ancak onları hazırlamak rutin tarama için fazla yavaş ve maliyetlidir.",
      keywords: [["detect","saptamak"],["accuracy","doğruluk"],["costly","maliyetli"],["screening","tarama"]],
      tip: "Noktalı virgülden sonra geçiş ifadesi varsa ifadeyi ve içeriği ayrı ayrı denetle: ilişki adı ile gerçek ilişki uyuşmalı.",
      exam: "ex06"
    },
    {
      id: "ex06-et-1",
      type: "en_tr",
      topic: "en_tr",
      level: 3,
      stem: "Archaeologists had assumed that the tomb belonged to a minor official until an inscription discovered last year revealed that it had been built for the king's eldest daughter.",
      options: [
        "Arkeologlar, geçen yıl bulunan bir yazıt sayesinde mezarın alt düzey bir memura değil, kralın en büyük kızına ait olabileceğini varsaymaya başladı.",
        "Arkeologlar, mezarın alt düzey bir memura ait olduğunu, kralın en büyük kızının yaptırdığı bir yazıtın geçen yıl bulunmasıyla ortaya çıkardı.",
        "Geçen yıl bulunan bir yazıta kadar arkeologlar, mezarın kralın en büyük kızı tarafından alt düzey bir memur için yaptırıldığını varsayıyordu.",
        "Arkeologlar, geçen yıl buldukları mezarın alt düzey bir memura ait olduğunu, içindeki yazıt kralın en büyük kızından söz edene kadar varsaydı.",
        "Arkeologlar, geçen yıl bulunan bir yazıt mezarın kralın en büyük kızı için yapıldığını ortaya koyana kadar onun alt düzey bir memura ait olduğunu varsayıyordu."
      ],
      answer: 4,
      why: "'had assumed ... until' (… ortaya koyana kadar varsayıyordu), 'a minor official' (alt düzey memur) ve 'had been built for' (için yapıldığı) eksiksiz aktarılmış.",
      wrong: [
        "Eski varsayım kaybolmuş; 'ortaya koydu' kesinliği 'varsaymaya başladı' olasılığına çevrilmiş.",
        "Mezarın memura ait olduğu gerçek gibi verilmiş ve kız, yazıtı yaptıran kişi olmuş.",
        "İki bilgi karışmış: mezar kız için yapılmıştır, kızın memur için yaptırması söz konusu değildir.",
        "Geçen yıl bulunan mezar değil yazıttır; ayrıca 'onun için yapıldığını ortaya koyma' yerine 'söz etme' gelmiş.",
        ""
      ],
      tr: "Arkeologlar, geçen yıl bulunan bir yazıt mezarın kralın en büyük kızı için yapıldığını ortaya koyana kadar onun alt düzey bir memura ait olduğunu varsayıyordu.",
      keywords: [["assume","varsaymak"],["inscription","yazıt"],["reveal","ortaya koymak"],["minor official","alt düzey memur"]],
      tip: "Kısaltılmış sıfat cümleciğinin (discovered last year) hangi ismi nitelediğini bul; çeldiriciler onu başka isme bağlar.",
      exam: "ex06"
    },
    {
      id: "ex06-et-2",
      type: "en_tr",
      topic: "en_tr",
      level: 2,
      stem: "Unlike conventional concrete, which has to be repaired whenever cracks appear, this new material contains bacteria that can seal small cracks without human intervention.",
      options: [
        "Çatlak oluştuğunda onarılması gereken geleneksel betonun aksine bu yeni malzeme, küçük çatlakları insan müdahalesi olmadan kapatabilen bakteriler içerir.",
        "Çatlak oluştuğunda onarılması gereken geleneksel beton gibi bu yeni malzeme de küçük çatlakları insan müdahalesi olmadan kapatabilen bakteriler içerir.",
        "Geleneksel betonun aksine bu yeni malzeme, içindeki bakterilerin yol açtığı küçük çatlaklar insan müdahalesi olmadan kapatılabildiği için onarım gerektirmez.",
        "Bu yeni malzemenin içerdiği bakteriler, geleneksel betonda oluşan ve onarılması gereken küçük çatlakları insan müdahalesi olmadan kapatabilir.",
        "Çatlakları bakterilerle onarılması gereken geleneksel betonun aksine bu yeni malzeme, küçük çatlakları insan müdahalesi olmadan kapatabilir."
      ],
      answer: 0,
      why: "'Unlike' (aksine), 'has to be repaired' (onarılması gereken) ve 'can seal ... without human intervention' (insan müdahalesi olmadan kapatabilen) tam karşılanmış; çatlakları kapatan bakterilerdir.",
      wrong: [
        "",
        "'Unlike' karşıtlığı 'gibi' ile benzerliğe dönüşmüş.",
        "Bakteriler çatlakları kapatır, onlara yol açmaz; 'onarım gerektirmez' ifadesi de kaynakta yok.",
        "Bakterilerin geleneksel betonu onardığı söyleniyor; oysa onlar yeni malzemenin içindedir ve kendi çatlaklarını kapatır.",
        "Bakteriler yanlış yere taşınmış: geleneksel betonla ilgili değil, yeni malzemenin içeriğidir."
      ],
      tr: "Çatlak oluştuğunda onarılması gereken geleneksel betonun aksine bu yeni malzeme, küçük çatlakları insan müdahalesi olmadan kapatabilen bakteriler içerir.",
      keywords: [["conventional","geleneksel"],["concrete","beton"],["seal","kapatmak, mühürlemek"],["intervention","müdahale"]],
      tip: "Unlike/Like ayrımını ilk elemede kullan; sonra her 'which/that'in hangi ismi nitelediğini kontrol et.",
      exam: "ex06"
    },
    {
      id: "ex06-et-3",
      type: "en_tr",
      topic: "en_tr",
      level: 3,
      stem: "The more a minority language is confined to the home, the less likely it is to be passed on to the next generation, no matter how proud its speakers may be of it.",
      options: [
        "Konuşurları onunla ne kadar gurur duyarsa bir azınlık dilinin eve hapsolma ve sonraki kuşağa aktarılamama olasılığı o kadar azalır.",
        "Konuşurları onunla ne kadar gurur duyarsa duysun, bir azınlık dili sonraki kuşağa ne kadar az aktarılırsa o kadar çok eve hapsolur.",
        "Konuşurları onunla ne kadar gurur duyarsa duysun, bir azınlık dili ne kadar çok eve hapsolursa sonraki kuşağa aktarılma olasılığı o kadar azalır.",
        "Bir azınlık dili ne kadar çok evde konuşulursa konuşulsun, konuşurları onunla gurur duymadıkça sonraki kuşağa aktarılması olası değildir.",
        "Yalnızca evde konuşulan bir azınlık dili, konuşurları onunla gurur duysa bile sonraki kuşağa hiçbir zaman aktarılamaz."
      ],
      answer: 2,
      why: "'The more ..., the less likely ...' (ne kadar çok ... o kadar azalır) ve 'no matter how proud' (ne kadar gurur duyarsa duysun) doğru yönde aktarılmış.",
      wrong: [
        "Oran ilişkisi gurura bağlanmış; kaynakta oranı belirleyen dilin eve hapsolmasıdır ve gurur sonucu değiştirmez.",
        "Neden–sonuç yönü ters çevrilmiş: eve hapsolmak neden, aktarılamamak sonuçtur.",
        "",
        "Gurur zorunlu koşul yapılmış; kaynakta gururun sonucu değiştirmediği söyleniyor.",
        "'less likely' (daha az olası) 'hiçbir zaman' kesinliğine çevrilmiş; oran ilişkisi de kaybolmuş."
      ],
      tr: "Konuşurları onunla ne kadar gurur duyarsa duysun, bir azınlık dili ne kadar çok eve hapsolursa sonraki kuşağa aktarılma olasılığı o kadar azalır.",
      keywords: [["minority language","azınlık dili"],["be confined to","ile sınırlı kalmak, -e hapsolmak"],["pass on","aktarmak"],["no matter how","ne kadar ... olursa olsun"]],
      tip: "Çift üstünlük cümlesinde önce hangi değişkenin hangisini etkilediğini yaz; çeldiriciler yönü ya da değişkeni değiştirir.",
      exam: "ex06"
    },
    {
      id: "ex06-te-1",
      type: "tr_en",
      topic: "tr_en",
      level: 1,
      stem: "Kutup bölgelerinde yürütülen uzun süreli araştırmalar yalnızca dayanıklı ekipman değil, aylarca bir arada yaşayabilecek uyumlu ekipler de gerektirir.",
      options: [
        "Long-term research carried out in polar regions requires compatible teams that can live together for months rather than durable equipment.",
        "Long-term research in polar regions can be carried out only by teams that have durable equipment and can live together for months.",
        "Not only does long-term polar research require durable equipment, but the teams also have to be compatible after living together for months.",
        "Long-term research carried out in polar regions requires not only durable equipment but also compatible teams that can live together for months.",
        "Compatible teams that lived together for months in polar regions needed not only durable equipment but also long-term research."
      ],
      answer: 3,
      why: "'yalnızca ... değil, ... de' = 'not only ... but also'; 'yürütülen' = 'carried out'; 'gerektirir' = 'requires'. Bütün öğeler yerinde.",
      wrong: [
        "'rather than' ekipmanın gerekmediğini söyler; kaynakta ikisi de gereklidir.",
        "'yalnızca' yanlış öğeye bağlanmış; 'gerektirir' fiili ve 'uyumlu' sıfatı kaybolmuş.",
        "Uyum, birlikte yaşamanın ardından gelen bir şeye dönüşmüş; 'yaşayabilecek' anlamı yok.",
        "",
        "Özne ile nesne karışmış ve zaman geçmişe çevrilmiş; araştırma, gerektiren değil gereken şey olmuş."
      ],
      tr: "Long-term research carried out in polar regions requires not only durable equipment but also compatible teams that can live together for months.",
      keywords: [["durable","dayanıklı"],["compatible","uyumlu"],["carry out","yürütmek"],["require","gerektirmek"]],
      tip: "Türkçe cümlenin yüklemini (gerektirir) ve öznesini önce bul; İngilizce seçenekte aynı ikiliyi ara.",
      exam: "ex06"
    },
    {
      id: "ex06-te-2",
      type: "tr_en",
      topic: "tr_en",
      level: 3,
      stem: "Fiyatı düşürülen bir ürünün daha çok satacağı varsayılsa da bazı lüks mallarda bunun tam tersi görülür.",
      options: [
        "Because it is assumed that a product will sell better when its price is reduced, the opposite strategy is adopted for some luxury goods.",
        "Although a product is assumed to sell better when its price is reduced, this is not always true of certain luxury goods.",
        "Although it is assumed that a product will sell better when its price is reduced, the exact opposite is observed with some luxury goods.",
        "It is assumed that reducing the price of a product increases its sales, unlike raising the price of some luxury goods.",
        "Although some luxury goods are assumed to sell better when their prices are reduced, exactly the opposite is observed with other products."
      ],
      answer: 2,
      why: "'varsayılsa da' = 'Although it is assumed'; 'bunun tam tersi görülür' = 'the exact opposite is observed'; 'bazı lüks mallarda' = 'with some luxury goods'.",
      wrong: [
        "'-sa da' zıtlığı 'Because' ile nedene dönmüş; 'görülür' yerine 'strateji benimsenir' gelmiş.",
        "'tam tersi görülür' ifadesi 'her zaman doğru değil' biçiminde zayıflatılmış.",
        "",
        "Karşıtlık yanlış kurulmuş: 'tam tersi görülür' yerine lüks malların fiyatını artırmaktan söz ediliyor.",
        "Genel ürünler ile lüks malların yeri değiştirilmiş; anlam tersine dönmüş."
      ],
      tr: "Although it is assumed that a product will sell better when its price is reduced, the exact opposite is observed with some luxury goods.",
      keywords: [["assume","varsaymak"],["reduce","düşürmek"],["the exact opposite","tam tersi"],["luxury goods","lüks mallar"]],
      tip: "Zıtlık ekini (-sa da) ve 'tam tersi' gibi derece bildiren sözcükleri işaretle; çeldiriciler genellikle bunları yumuşatır.",
      exam: "ex06"
    },
    {
      id: "ex06-te-3",
      type: "tr_en",
      topic: "tr_en",
      level: 2,
      stem: "Geçen yıl yürürlüğe giren yasa sayesinde, daha önce sigorta kapsamı dışında bırakılan serbest çalışanlar artık emeklilik hakkından yararlanabiliyor.",
      options: [
        "Thanks to the law that will come into force next year, self-employed people previously excluded from insurance cover will be able to benefit from pension rights.",
        "Despite the law that came into force last year, self-employed people are still excluded from insurance cover and cannot benefit from pension rights.",
        "Thanks to the law that came into force last year, self-employed people who can already benefit from pension rights are now covered by insurance as well.",
        "Thanks to the law that came into force last year, self-employed people who were previously excluded from insurance cover can now benefit from pension rights.",
        "The law that came into force last year was intended for self-employed people who had previously been excluded from both insurance cover and pension rights."
      ],
      answer: 3,
      why: "'sayesinde' = 'Thanks to'; 'yürürlüğe giren' = 'came into force'; 'kapsam dışında bırakılan' = 'were previously excluded'; 'artık yararlanabiliyor' = 'can now benefit'.",
      wrong: [
        "Zaman değişmiş: yasa geçen yıl yürürlüğe girdi ve haktan şimdiden yararlanılıyor.",
        "'sayesinde' yerine 'Despite' gelmiş ve sonuç olumsuza çevrilmiş.",
        "Yeni kazanılan hak karıştırılmış: emeklilik hakkı önceden varmış gibi verilmiş.",
        "",
        "'sayesinde ... artık yararlanabiliyor' sonucu yok; yalnızca yasanın kimin için hazırlandığı söyleniyor."
      ],
      tr: "Thanks to the law that came into force last year, self-employed people who were previously excluded from insurance cover can now benefit from pension rights.",
      keywords: [["come into force","yürürlüğe girmek"],["self-employed","serbest çalışan"],["exclude from","dışında bırakmak"],["pension","emeklilik maaşı"]],
      tip: "Türkçe cümledeki zaman sözcüklerini (geçen yıl, daha önce, artık) sırayla İngilizce fiil zamanlarıyla eşleştir.",
      exam: "ex06"
    },
    {
      id: "ex06-dl-1",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Curator: We've decided to return the bronze statue to the country where it was excavated.\nJournalist: ----\nCurator: No, no court was involved. Our own researchers discovered that the export papers had been forged.\nJournalist: That's an unusual step. I imagine other museums will be watching closely.",
      options: [
        "When will the statue arrive in its home country?",
        "Did a legal ruling force you to give it up?",
        "Will visitors be able to see a copy of it instead?",
        "Is it the oldest bronze statue in your collection?",
        "Have you informed the public about your decision?"
      ],
      answer: 1,
      why: "Küratör 'No, no court was involved' diye yanıtlıyor; demek ki soru, kararın bir mahkemeden çıkıp çıkmadığıydı.",
      wrong: [
        "'When' sorusuna 'No, no court was involved' diye yanıt verilmez; tarih gerekir.",
        "",
        "Kopya sorusunun mahkemeyle ilgisi yok; yanıt karşılıksız kalır.",
        "Yaş sorusuna 'no court was involved' yanıtı uymaz.",
        "Kamuoyunu bilgilendirme sorusu, mahkeme ve sahte belge açıklamasını gerektirmez."
      ],
      tr: "Küratör: Bronz heykeli, çıkarıldığı ülkeye geri vermeye karar verdik.\nGazeteci: Onu elden çıkarmanızı bir mahkeme kararı mı zorunlu kıldı?\nKüratör: Hayır, işin içinde mahkeme yoktu. İhracat belgelerinin sahte olduğunu kendi araştırmacılarımız ortaya çıkardı.\nGazeteci: Bu alışılmadık bir adım. Sanırım diğer müzeler yakından izleyecektir.",
      keywords: [["legal ruling","mahkeme kararı"],["excavate","kazıp çıkarmak"],["forge","sahtesini yapmak"],["give up","elden çıkarmak, vazgeçmek"]],
      tip: "'No, + düzeltme' gelen satır, boşlukta evet–hayır sorusu ve düzeltilen bir varsayım olduğunu gösterir.",
      exam: "ex06"
    },
    {
      id: "ex06-dl-2",
      type: "dialogue",
      topic: "dialogue",
      level: 1,
      stem: "Deniz: My grandfather has started learning the violin at seventy-two.\nLaura: Good for him! But isn't it almost impossible to master an instrument at that age?\nDeniz: ----\nLaura: In that case, it hardly matters how fast he improves.",
      options: [
        "Yes, he's so discouraged that he's sold his violin.",
        "His teacher expects him to join an orchestra by summer.",
        "He practises for hours because he wants to give a concert.",
        "Actually, he used to play it professionally as a young man.",
        "Perhaps, but all he wants is to enjoy playing simple tunes."
      ],
      answer: 4,
      why: "Laura'nın 'In that case, it hardly matters how fast he improves' tepkisi, dedenin ustalık peşinde olmadığını gösterir; amacı yalnızca keyif almaktır.",
      wrong: [
        "Kemanı sattıysa ne hızla ilerlediğinden söz etmek anlamsızdır.",
        "Böyle bir hedef varsa ilerleme hızı çok önemli olur; son satırla çelişir.",
        "Konser hedefi hızlı ilerlemeyi gerektirir; 'hardly matters' denemez.",
        "İlk satırda kemanı yeni öğrenmeye başladığı söyleniyor; çelişir.",
        ""
      ],
      tr: "Deniz: Dedem yetmiş iki yaşında keman öğrenmeye başladı.\nLaura: Aferin ona! Ama o yaşta bir enstrümanda ustalaşmak neredeyse imkânsız değil mi?\nDeniz: Belki, ama tek istediği basit ezgiler çalmanın keyfini çıkarmak.\nLaura: O hâlde ne kadar hızlı ilerlediğinin pek önemi yok.",
      keywords: [["master","ustalaşmak"],["tune","ezgi"],["hardly matter","pek önemi olmamak"],["discouraged","cesareti kırılmış"]],
      tip: "'In that case' sonrasındaki yargının hangi bilgiyle geçerli olacağını sor; boşluk o bilgiyi vermelidir.",
      exam: "ex06"
    },
    {
      id: "ex06-dl-3",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Engineer: The sensor on the old bridge registered unusual vibrations again last night.\nSupervisor: Could the sensor itself simply be faulty?\nEngineer: ----\nSupervisor: Then we'd better close the bridge to lorries until it has been inspected.",
      options: [
        "Quite possibly; it has been giving false alarms for months.",
        "I doubt it; two other instruments recorded exactly the same pattern.",
        "It was, but we replaced it this morning and everything looks normal.",
        "No, such vibrations are perfectly harmless in cold weather.",
        "It was supplied by a company that also makes traffic lights."
      ],
      answer: 1,
      why: "Amirin 'Then we'd better close the bridge' kararı, titreşimlerin gerçek olduğunun doğrulandığını gösterir; iki başka aletin aynı kaydı alması bunu sağlar.",
      wrong: [
        "Algılayıcı bozuksa köprüyü kapatmak için neden kalmaz; 'Then' ile gelen karar mantıksız olur.",
        "",
        "Her şey normalse köprüyü kapatma kararı verilmez.",
        "Titreşimler zararsızsa kapatma ve denetim önerisi çelişkili olur.",
        "Soruyu yanıtlamıyor; üretici bilgisi kapatma kararına yol açmaz."
      ],
      tr: "Mühendis: Eski köprüdeki algılayıcı dün gece yine olağan dışı titreşimler kaydetti.\nAmir: Algılayıcının kendisi arızalı olabilir mi?\nMühendis: Sanmıyorum; iki başka alet de tam olarak aynı örüntüyü kaydetti.\nAmir: O zaman denetlenene kadar köprüyü kamyonlara kapatsak iyi olur.",
      keywords: [["register","kaydetmek"],["vibration","titreşim"],["faulty","arızalı"],["had better","-se iyi olur"]],
      tip: "Son satır bir önlem öneriyorsa boşluk endişeyi doğrulamalı; endişeyi gideren seçenekleri ele.",
      exam: "ex06"
    },
    {
      id: "ex06-dl-4",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Student: I can't find enough people to complete my survey on commuting habits.\nTutor: How are you recruiting them at the moment?\nStudent: ----\nTutor: That explains it. People in a hurry rarely stop to answer questions; try an online form instead.",
      options: [
        "I've emailed a link to everyone on the university's mailing list.",
        "I phone volunteers in the evening, when they are relaxing at home.",
        "I approach passengers at the main station during the morning rush.",
        "I'd like to compare those who cycle with those who take the bus.",
        "I need at least two hundred responses before the end of the month."
      ],
      answer: 2,
      why: "Danışman 'People in a hurry rarely stop' diyor ve çevrimiçi form öneriyor; demek ki öğrenci, acelesi olan insanlara yüz yüze yaklaşıyor.",
      wrong: [
        "Zaten çevrimiçi yöntem kullanıyorsa 'try an online form instead' önerisi anlamsız olur.",
        "Evde dinlenen insanlar 'in a hurry' değildir; açıklamayla çelişir.",
        "",
        "Yöntemi değil araştırmanın kapsamını anlatıyor; 'How' sorusunu yanıtlamıyor.",
        "Gereken sayıyı söylüyor; katılımcıların nasıl bulunduğunu açıklamıyor."
      ],
      tr: "Öğrenci: İşe gidiş geliş alışkanlıklarıyla ilgili anketimi dolduracak yeterince insan bulamıyorum.\nDanışman: Şu anda onlara nasıl ulaşıyorsun?\nÖğrenci: Sabah yoğunluğunda ana istasyonda yolculara yaklaşıyorum.\nDanışman: Şimdi anlaşıldı. Acelesi olan insanlar soru yanıtlamak için pek durmaz; bunun yerine çevrimiçi bir form dene.",
      keywords: [["recruit","(katılımcı) bulmak"],["commute","işe gidip gelmek"],["approach","yaklaşmak"],["in a hurry","acelesi olan"]],
      tip: "'That explains it' boşluğun sorunun nedenini içerdiğini gösterir; ardından gelen açıklamadaki ayrıntıyı (acele) seçenekte ara.",
      exam: "ex06"
    },
    {
      id: "ex06-dl-5",
      type: "dialogue",
      topic: "dialogue",
      level: 3,
      stem: "Reporter: Your town was among the first in the region to ban cars from its centre. Were shopkeepers in favour of the idea?\nMayor: ----\nReporter: What made them change their minds?\nMayor: Sales figures, mostly. People who stroll past a window buy more than people who drive past it.",
      options: [
        "Yes, it was the shopkeepers who proposed it to the council in the first place.",
        "Quite the opposite, though few of them would want the traffic back now.",
        "Not at all, and they are still demanding that the streets be reopened.",
        "They were, but they turned against it once their customers disappeared.",
        "We never asked them, because the decision was taken by the region."
      ],
      answer: 1,
      why: "'What made them change their minds?' sorusu, esnafın önce karşı olup sonra desteklediğini gerektirir; seçenek iki aşamayı da içeriyor.",
      wrong: [
        "Baştan beri destekliyorlarsa fikir değiştirmeleri söz konusu olmaz.",
        "",
        "Hâlâ karşı olduklarına göre fikirleri değişmemiştir; satış artışı açıklamasıyla da çelişir.",
        "Fikir değişikliği var ama ters yönde; belediye başkanının satışların arttığı açıklamasıyla çelişir.",
        "Esnafın görüşü hakkında bilgi vermiyor; 'change their minds' sorusu dayanaksız kalır."
      ],
      tr: "Muhabir: Kasabanız, bölgede merkezini arabalara kapatan ilk yerler arasındaydı. Esnaf bu fikri destekliyor muydu?\nBelediye başkanı: Tam tersine; ama şimdi pek azı trafiğin geri gelmesini ister.\nMuhabir: Fikirlerini değiştiren ne oldu?\nBelediye başkanı: Çoğunlukla satış rakamları. Bir vitrinin önünden yürüyerek geçenler, arabayla geçenlerden daha çok alışveriş yapıyor.",
      keywords: [["in favour of","-den yana"],["quite the opposite","tam tersine"],["stroll","gezinmek"],["change one's mind","fikrini değiştirmek"]],
      tip: "Fikir değişikliği soruluyorsa iki soru sor: Değişiklik var mı? Yönü, sonraki açıklamayla uyuşuyor mu?",
      exam: "ex06"
    },
    {
      id: "ex06-rs-1",
      type: "restate",
      topic: "restate",
      level: 2,
      stem: "The documentary would never have been completed without the financial support of a small charity.",
      options: [
        "It was thanks to funding from a small charity that the documentary could be finished.",
        "The documentary was never finished because a small charity stopped funding it.",
        "The documentary was completed in order to raise money for a small charity.",
        "A small charity offered to fund the documentary, but it was completed without its help.",
        "Had the charity been more generous, the documentary would have been finished sooner."
      ],
      answer: 0,
      why: "'would never have been completed without' = belgesel tamamlandı ve bunu sağlayan destekti. 'It was thanks to ... that' aynı gerçeği olumlu kurar.",
      wrong: [
        "",
        "Orijinalde belgesel tamamlanmıştır; burada tamamlanmamış.",
        "Destek yönü ters: para dernekten belgesele gelmiştir.",
        "Desteğin alınmadığını söylüyor; orijinalde destek belirleyicidir.",
        "Süre ve desteğin yetersizliği orijinalde yok."
      ],
      tr: "Belgesel, küçük bir hayır kurumunun mali desteği olmasaydı asla tamamlanamazdı.",
      keywords: [["charity","hayır kurumu"],["funding","mali destek"],["thanks to","sayesinde"],["complete","tamamlamak"]],
      tip: "'would not have V3 without X' = X sayesinde oldu. Gerçekte ne olduğunu düz cümleyle kendine söyle.",
      exam: "ex06"
    },
    {
      id: "ex06-rs-2",
      type: "restate",
      topic: "restate",
      level: 2,
      stem: "The witness is thought to have been abroad when the robbery took place.",
      options: [
        "It has been proved that the witness was in another country during the robbery.",
        "The witness is believed to have gone abroad soon after the robbery took place.",
        "People believe that the witness was out of the country at the time of the robbery.",
        "The witness claims that she was abroad when the robbery was carried out.",
        "The witness thought that the robbery had happened while she was abroad."
      ],
      answer: 2,
      why: "'is thought to have been' = şimdi, geçmişe dair inanılıyor; 'abroad' = 'out of the country'; zaman da soygun anıdır.",
      wrong: [
        "'is thought' (sanılıyor) yerine 'proved' (kanıtlandı) kesinliği gelmiş.",
        "Zaman değişmiş: soygun sırasında değil, sonrasında yurt dışına çıkıyor.",
        "",
        "İnanan kişiler değişmiş: genel kanı yerine tanığın kendi iddiası verilmiş.",
        "'düşünülen' tanık 'düşünen' tanığa dönüşmüş; özne rolü değişmiş."
      ],
      tr: "Soygun gerçekleştiğinde tanığın yurt dışında olduğu düşünülüyor.",
      keywords: [["witness","tanık"],["abroad","yurt dışında"],["robbery","soygun"],["take place","gerçekleşmek"]],
      tip: "'be thought/believed to have V3' = People believe that + past. Kim düşünüyor ve ne kadar kesin sorularını denetle.",
      exam: "ex06"
    },
    {
      id: "ex06-rs-3",
      type: "restate",
      topic: "restate",
      level: 3,
      stem: "No other element in the alloy contributes as much to its resistance to corrosion as chromium does.",
      options: [
        "Chromium is the only element that makes the alloy resistant to corrosion.",
        "The alloy contains a greater amount of chromium than of any other element.",
        "Chromium contributes no more to the alloy's resistance to corrosion than the others do.",
        "Without chromium, the alloy would have no resistance to corrosion whatsoever.",
        "Chromium does more than any other element in the alloy to protect it against corrosion."
      ],
      answer: 4,
      why: "'No other ... as much as X' = X en çok katkıyı yapar. 'more than any other element' aynı üstünlüğü olumlu verir.",
      wrong: [
        "Orijinalde diğer elementler de katkı yapabilir; 'only' bunu dışlıyor.",
        "Miktar karşılaştırılıyor; orijinalde katkı derecesi karşılaştırılıyor.",
        "Üstünlüğü reddediyor; orijinalin tersidir.",
        "Direncin tamamen kromdan geldiğini söylüyor; orijinal yalnızca en büyük payı belirtiyor.",
        ""
      ],
      tr: "Alaşımdaki hiçbir element, korozyona karşı dirence krom kadar katkıda bulunmaz.",
      keywords: [["alloy","alaşım"],["corrosion","korozyon, paslanma"],["contribute to","-e katkıda bulunmak"],["resistance","direnç"]],
      tip: "'No other X as ... as Y' = Y is the most ... X. 'only' ve 'without' içeren seçenekler anlamı aşırıya taşır.",
      exam: "ex06"
    },
    {
      id: "ex06-rs-4",
      type: "restate",
      topic: "restate",
      level: 3,
      stem: "The minister did not so much reject the proposal as postpone a decision on it.",
      options: [
        "The minister turned the proposal down because a decision had been delayed too long.",
        "The minister neither rejected the proposal nor put off making a decision on it.",
        "What the minister did was delay deciding on the proposal rather than turn it down.",
        "The minister wanted to put off the decision but was made to reject the proposal.",
        "The minister did not reject as many proposals as she had been expected to."
      ],
      answer: 2,
      why: "'not so much ... as ...' yapısında ağır basan ikinci öğedir. Bakan öneriyi reddetmekten çok kararı ertelemiştir; 'rather than' bu tercihi korur.",
      wrong: [
        "Reddedildiğini söylüyor ve orijinalde olmayan bir neden ekliyor.",
        "Ertelemeyi de reddediyor; oysa bakan kararı ertelemiştir.",
        "",
        "Sonuç ters: orijinalde ağır basan eylem ertelemedir.",
        "'not so much ... as' yapısı sayı karşılaştırması sanılmış; anlam tümüyle farklı."
      ],
      tr: "Bakan öneriyi reddetmekten çok, onunla ilgili kararı erteledi.",
      keywords: [["not so much ... as","-den çok"],["reject","reddetmek"],["postpone","ertelemek"],["turn down","geri çevirmek"]],
      tip: "'not so much X as Y' yapısında asıl doğru olan Y'dir: 'X'ten çok Y' diye çevir.",
      exam: "ex06"
    },
    {
      id: "ex06-pc-1",
      type: "paragraph",
      topic: "paragraph",
      level: 2,
      stem: "Skyscrapers were made possible not only by steel frames but also by a device that is easily overlooked. Before the 1850s, hoists had been used mainly to lift goods, since a broken rope meant almost certain disaster for anyone on board. ---- With this mechanism in place, passengers gradually lost their fear, and the upper floors, once the least desirable in a building, became the most expensive.",
      options: [
        "Steel, by contrast, had to be transported to the building site by rail.",
        "Ropes were therefore abandoned, and tenants went back to using the stairs.",
        "Today, the fastest lifts can climb more than twenty metres in a single second.",
        "Elisha Otis changed this by designing a brake that held the platform if the rope failed.",
        "Goods could be carried in this way to warehouses on the edge of the city."
      ],
      answer: 3,
      why: "Sonraki cümledeki 'this mechanism' bir düzeneğin tanıtılmasını, 'lost their fear' ise kopan halat tehlikesinin giderilmesini gerektirir; fren ikisini de karşılar.",
      wrong: [
        "Çeliğin taşınması bir 'mechanism' değildir ve yolcuların korkusunu gidermez.",
        "Merdivene dönüldüyse yolculardan ve üst katların değer kazanmasından söz edilemez.",
        "Günümüze atlıyor; 'this mechanism' ve korkunun azalması bağlanamaz.",
        "",
        "Yük taşımacılığını sürdürüyor; yolcuların neden güvendiğini açıklamıyor."
      ],
      tr: "Gökdelenleri yalnızca çelik iskeletler değil, kolayca gözden kaçan bir aygıt da mümkün kıldı. 1850'lerden önce kaldırma platformları çoğunlukla yük taşımada kullanılıyordu; çünkü halatın kopması, içindeki herkes için neredeyse kesin bir felaket demekti. Elisha Otis, halat koptuğunda platformu tutan bir fren tasarlayarak bunu değiştirdi. Bu mekanizma sayesinde yolcular zamanla korkularını yendi ve bir zamanlar binanın en az istenen yerleri olan üst katlar en pahalı katlar hâline geldi.",
      keywords: [["skyscraper","gökdelen"],["hoist","yük asansörü"],["overlook","gözden kaçırmak"],["brake","fren"],["desirable","istenen, cazip"]],
      tip: "Boşluktan sonraki 'this + isim' ifadesi, o ismin boşlukta tanıtıldığını gösterir.",
      exam: "ex06"
    },
    {
      id: "ex06-pc-2",
      type: "paragraph",
      topic: "paragraph",
      level: 2,
      stem: "---- Crisps eaten while a crunchy sound is played through headphones are judged to be fresher, and a dessert served on a white plate is often described as sweeter than the same dessert on a black one. Even the weight of the cutlery can affect how much diners say they enjoyed a meal. The tongue, in other words, is only one of several sources of information on which the brain draws.",
      options: [
        "The human tongue can distinguish between at least five basic tastes.",
        "Restaurants spend a great deal of money on the design of their menus.",
        "What we call taste is shaped by far more than the food in our mouths.",
        "Eating too quickly makes it difficult to notice when one is full.",
        "People who suffer from hearing loss usually prefer softer foods."
      ],
      answer: 2,
      why: "Örnekler ses, tabak ve çatal-bıçak ağırlığının tadı etkilediğini gösteriyor; son cümle dilin tek kaynak olmadığını söylüyor. Doğru cümle bu genel yargıyı verir.",
      wrong: [
        "Dilin kendisini öne çıkarıyor; örnekler ise dilin dışındaki etkenlerle ilgili.",
        "Menü tasarımı ne örneklerde ne de sonuç cümlesinde geçiyor.",
        "",
        "Doyma ve yeme hızı konu dışıdır.",
        "Yalnızca işitmeyi çağrıştırıyor; tabak ve çatal-bıçak örneklerini kapsamıyor."
      ],
      tr: "Tat dediğimiz şeyi, ağzımızdaki yiyecekten çok daha fazlası biçimlendirir. Kulaklıktan çıtırtı sesi verilirken yenen cipslerin daha taze olduğu düşünülür; beyaz tabakta sunulan bir tatlı da çoğu zaman siyah tabaktaki aynı tatlıdan daha tatlı diye tanımlanır. Çatal bıçağın ağırlığı bile, yemek yiyenlerin yemekten ne kadar keyif aldıklarına ilişkin söylediklerini etkileyebilir. Başka bir deyişle dil, beynin yararlandığı birkaç bilgi kaynağından yalnızca biridir.",
      keywords: [["crisps","cips"],["crunchy","çıtır"],["cutlery","çatal bıçak"],["draw on","-den yararlanmak"]],
      tip: "Boşluk paragrafın başındaysa konu cümlesi aranır: 'in other words' ile gelen son cümlenin genel karşılığını seç.",
      exam: "ex06"
    },
    {
      id: "ex06-pc-3",
      type: "paragraph",
      topic: "paragraph",
      level: 3,
      stem: "In 1968, the biologist Garrett Hardin argued that any resource open to everyone, such as a shared pasture, was doomed to be overused, because each individual would gain by taking a little more. The remedy, he suggested, was either private ownership or strict government control. The political scientist Elinor Ostrom was not convinced. Studying fishing communities, irrigation systems and mountain pastures around the world, she found numerous cases in which local users had managed a common resource successfully for generations. ----",
      options: [
        "She therefore concluded that Hardin's two solutions were the only workable ones.",
        "In almost all of them, the resource had been used up within a few years.",
        "Hardin, who was trained as a biologist, wrote about population growth as well.",
        "What they shared was not an owner but a set of rules they had drawn up themselves.",
        "For this reason, governments had been obliged to divide the land among private owners."
      ],
      answer: 3,
      why: "Ostrom, Hardin'in iki çözümü (özel mülkiyet, devlet denetimi) olmadan da başarı görmüş; doğru cümle bu başarının nedenini üçüncü bir yolla, kullanıcıların kendi kurallarıyla açıklar.",
      wrong: [
        "'was not convinced' ve başarılı örneklerle doğrudan çelişir.",
        "'managed successfully for generations' bilgisiyle çelişir.",
        "Ostrom'un bulgularından kopup Hardin'in başka çalışmalarına dönüyor; paragrafı sonuca bağlamaz.",
        "",
        "Yerel kullanıcıların ortak kaynağı başarıyla yönettiği bilgisiyle çelişir; 'For this reason' ilişkisi kurulamaz."
      ],
      tr: "1968'de biyolog Garrett Hardin, ortak bir otlak gibi herkese açık her kaynağın aşırı kullanılmaya mahkûm olduğunu, çünkü her bireyin biraz daha fazla alarak kazançlı çıkacağını savundu. Ona göre çare ya özel mülkiyet ya da sıkı devlet denetimiydi. Siyaset bilimci Elinor Ostrom ikna olmadı. Dünyanın dört bir yanındaki balıkçı topluluklarını, sulama sistemlerini ve dağ otlaklarını inceleyerek yerel kullanıcıların ortak bir kaynağı kuşaklar boyunca başarıyla yönettiği çok sayıda örnek buldu. Bunların ortak yanı bir sahip değil, kendi oluşturdukları kurallar bütünüydü.",
      keywords: [["pasture","otlak"],["be doomed to","-meye mahkûm olmak"],["remedy","çare"],["irrigation","sulama"],["draw up","(kural, plan) hazırlamak"]],
      tip: "Son cümle boşsa paragrafın tartışmasını özetle: önce iddia, sonra itiraz, sonra kanıt; boşluk kanıtın anlamını söyler.",
      exam: "ex06"
    },
    {
      id: "ex06-pc-4",
      type: "paragraph",
      topic: "paragraph",
      level: 2,
      stem: "For a long time, hearing people tended to regard sign languages as little more than gestures that imitated spoken words. ---- In the 1960s, the linguist William Stokoe showed that American Sign Language builds its signs from a limited set of hand shapes, locations and movements, much as spoken words are built from sounds. Nor is it simply English expressed with the hands: it is historically closer to French Sign Language than to British Sign Language.",
      options: [
        "Serious linguistic research, however, has proved this view wrong.",
        "Recent studies have confirmed that this opinion was largely correct.",
        "Spoken languages, on the other hand, rarely have a system of their own.",
        "British Sign Language is therefore easier to learn than any other.",
        "The same gestures are understood by deaf people in every country."
      ],
      answer: 0,
      why: "'this view' ilk cümledeki yaygın kanıyı gösterir, 'however' karşıtlığı kurar; Stokoe'nun çalışması da sözü edilen araştırmanın örneğidir.",
      wrong: [
        "",
        "Stokoe'nun gerçek bir dil yapısı bulması bu görüşü doğrulamaz, çürütür.",
        "Konuşma dillerinin sistemsiz olduğunu söylüyor; sonraki 'much as spoken words are built from sounds' ile çelişir.",
        "Öğrenme kolaylığı konu dışıdır ve 'therefore' ilişkisi temelsizdir.",
        "Evrensel jest iddiası, farklı işaret dillerinden söz eden son cümleyle çelişir."
      ],
      tr: "İşiten insanlar uzun süre işaret dillerini, konuşulan sözcükleri taklit eden jestlerden pek de fazlası olarak görmedi. Ancak ciddi dil bilimsel araştırmalar bu görüşün yanlış olduğunu kanıtladı. 1960'larda dil bilimci William Stokoe, Amerikan İşaret Dili'nin işaretlerini, sözcüklerin seslerden oluşmasına benzer biçimde sınırlı sayıda el şekli, konum ve hareketten kurduğunu gösterdi. Bu dil İngilizcenin ellerle ifade edilmiş hâli de değildir: Tarihsel olarak İngiliz İşaret Dili'nden çok Fransız İşaret Dili'ne yakındır.",
      keywords: [["sign language","işaret dili"],["gesture","jest, el hareketi"],["imitate","taklit etmek"],["linguist","dil bilimci"],["a limited set of","sınırlı sayıda"]],
      tip: "'For a long time ...' ile başlayan paragrafta sıradaki adım çoğu zaman bu eski görüşün çürütülmesidir; however/but ara.",
      exam: "ex06"
    },
    {
      id: "ex06-ir-1",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) Earthquake early-warning systems do not predict earthquakes; they detect one that has already begun. (II) The first waves to reach the sensors travel fast but cause little damage, whereas the destructive ones follow more slowly. (III) The size of an earthquake is expressed on a scale in which each whole step represents about thirty-two times more energy. (IV) By exploiting the gap between the two kinds of wave, the system can send out an alert seconds before the strong shaking arrives. (V) Even such a short warning is enough to stop trains and open the doors of fire stations.",
      options: ["I","II","III","IV","V"],
      answer: 2,
      why: "Paragraf erken uyarı sistemlerinin nasıl çalıştığını anlatıyor. Büyüklük ölçeği depremle ilgili olsa da uyarı düzeneğine katkı yapmaz ve hızlı/yavaş dalga anlatımını keser.",
      wrong: ["Konu cümlesidir: sistemin ne yapıp ne yapmadığını tanımlar.","İki dalga türü arasındaki hız farkını tanıtır; sistemin dayandığı temel budur.","","'the gap between the two kinds of wave' ifadesi, hızlı ve yavaş dalgaları anlatan cümleye bağlanır.","'such a short warning', saniyeler önce gelen uyarıya gönderme yapar."],
      tr: "(I) Deprem erken uyarı sistemleri depremleri önceden tahmin etmez; başlamış olan bir depremi saptar. (II) Algılayıcılara ilk ulaşan dalgalar hızlı ilerler ama az zarar verir; yıkıcı olanlar ise daha yavaş gelir. (III) Bir depremin büyüklüğü, her tam basamağın yaklaşık otuz iki kat daha fazla enerjiyi gösterdiği bir ölçekle ifade edilir. (IV) Sistem, iki dalga türü arasındaki farktan yararlanarak güçlü sarsıntı gelmeden saniyeler önce uyarı gönderebilir. (V) Bu kadar kısa bir uyarı bile trenleri durdurmaya ve itfaiye istasyonlarının kapılarını açmaya yeter.",
      keywords: [["detect","saptamak"],["destructive","yıkıcı"],["exploit","yararlanmak"],["alert","uyarı"]],
      tip: "'the two' gibi bir ifade varsa hangi ikiliyi gösterdiğini bul; ikili ile araya giren cümle bozan cümledir.",
      exam: "ex06"
    },
    {
      id: "ex06-ir-2",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) When a whale dies and sinks to the deep seabed, its body becomes the basis of an entire community. (II) Sharks and hagfish arrive first and strip away the soft tissue, often within a couple of years. (III) Worms and small crustaceans then colonise the bones and the enriched mud around them. (IV) Finally, bacteria break down the fats inside the skeleton, supporting clams and mussels for decades. (V) Commercial hunting reduced the populations of several whale species dramatically during the twentieth century.",
      options: ["I","II","III","IV","V"],
      answer: 4,
      why: "Paragraf, ölü bir balinanın deniz tabanında aşama aşama nasıl yaşam alanı olduğunu anlatıyor (first, then, finally). Ticari avcılık, balina sözcüğünü paylaşsa da bu ardışıklığın dışındadır.",
      wrong: ["Konu cümlesidir: ölü balinanın bir canlı topluluğunun temeli olduğunu söyler.","'arrive first' ile sürecin birinci aşamasını verir.","'then' ile ikinci aşamayı, kemikleri ve çevredeki çamuru anlatır.","'Finally' ile son aşamayı verir ve sıralamayı tamamlar.",""],
      tr: "(I) Bir balina ölüp derin deniz tabanına battığında bedeni bütün bir topluluğun temeli olur. (II) Önce köpek balıkları ve balçık balıkları gelir ve yumuşak dokuyu çoğu zaman birkaç yıl içinde sıyırır. (III) Ardından solucanlar ve küçük kabuklular kemiklere ve çevrelerindeki zenginleşmiş çamura yerleşir. (IV) Son olarak bakteriler iskeletin içindeki yağları parçalayarak onlarca yıl boyunca deniz tarakları ve midyelere yaşam sağlar. (V) Ticari avcılık yirminci yüzyılda birkaç balina türünün nüfusunu büyük ölçüde azalttı.",
      keywords: [["seabed","deniz tabanı"],["strip away","sıyırmak"],["colonise","yerleşmek"],["break down","parçalamak"]],
      tip: "first – then – finally zincirini işaretle; zincirin dışında kalan genel bilgi cümlesi genellikle bozan cümledir.",
      exam: "ex06"
    },
    {
      id: "ex06-ir-3",
      type: "irrelevant",
      topic: "irrelevant",
      level: 1,
      stem: "(I) Dyslexia is a learning difficulty that mainly affects the ability to read and spell accurately. (II) Several well-known entrepreneurs have spoken publicly about being dyslexic. (III) It is generally thought to arise from a difficulty in linking letters with the sounds they represent. (IV) For this reason, the most effective programmes teach these links explicitly and systematically. (V) Children who receive such instruction early tend to make greater progress than those who are helped later.",
      options: ["I","II","III","IV","V"],
      answer: 1,
      why: "Paragraf disleksinin tanımını, nedenini ve öğretim yöntemini anlatıyor. Ünlü girişimcilerin açıklamaları bu tanım–neden–çözüm zincirine katkı yapmaz.",
      wrong: ["Konu cümlesidir: disleksiyi tanımlar.","","'It' tanımdaki dyslexia sözcüğüne bağlanır ve nedeni açıklar.","'For this reason' ve 'these links', harf–ses bağlantısını anlatan cümleye gönderme yapar.","'such instruction', açık ve sistemli öğretime gönderme yapar."],
      tr: "(I) Disleksi, esas olarak doğru okuma ve yazma becerisini etkileyen bir öğrenme güçlüğüdür. (II) Tanınmış birkaç girişimci disleksik oldukları hakkında açıkça konuşmuştur. (III) Genellikle harfleri temsil ettikleri seslerle ilişkilendirme güçlüğünden kaynaklandığı düşünülür. (IV) Bu nedenle en etkili programlar bu bağlantıları açık ve sistemli biçimde öğretir. (V) Bu tür eğitimi erken alan çocuklar, daha geç yardım alanlara göre genellikle daha fazla ilerleme gösterir.",
      keywords: [["learning difficulty","öğrenme güçlüğü"],["arise from","-den kaynaklanmak"],["explicitly","açıkça"],["instruction","öğretim"]],
      tip: "Cümleler arasındaki 'It, these, such' zamirlerini oklarla bağla; hiçbir okun değmediği cümle adaydır.",
      exam: "ex06"
    },
    {
      id: "ex06-ir-4",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) The world's first government-issued paper money appeared in China in the eleventh century. (II) It grew out of receipts that merchants had been using because iron coins were too heavy to carry over long distances. (III) The state soon recognised the convenience of these notes and took over the right to issue them. (IV) Chinese porcelain was also highly prized by traders throughout Asia. (V) Later governments, however, printed far more notes than they could back, and the currency lost most of its value.",
      options: ["I","II","III","IV","V"],
      answer: 3,
      why: "Paragraf Çin'deki kâğıt paranın doğuşunu, devletin eline geçişini ve değer kaybını anlatıyor. Porselen ticareti aynı ülke ve tüccarlarla ilgili olsa da para konusunun dışındadır.",
      wrong: ["Konu cümlesidir: devletin çıkardığı ilk kâğıt parayı tanıtır.","'It' kâğıt paraya gönderme yapar ve kökenini açıklar.","'these notes', tüccarların makbuzlarına bağlanır ve devletin devreye girişini anlatır.","","'Later governments, however' ile devletin para basma hakkına dönüp sonucu verir."],
      tr: "(I) Dünyanın devlet tarafından çıkarılan ilk kâğıt parası on birinci yüzyılda Çin'de ortaya çıktı. (II) Bu para, demir sikkeler uzun mesafelere taşınamayacak kadar ağır olduğu için tüccarların kullandığı makbuzlardan doğdu. (III) Devlet kısa sürede bu kâğıtların kolaylığını fark etti ve onları çıkarma hakkını devraldı. (IV) Çin porseleni de Asya'nın dört bir yanındaki tüccarlar tarafından çok değerli bulunuyordu. (V) Ancak sonraki hükûmetler karşılığını verebileceklerinden çok daha fazla para bastı ve para değerinin çoğunu yitirdi.",
      keywords: [["issue","(para) çıkarmak, basmak"],["receipt","makbuz"],["convenience","kolaylık"],["currency","para birimi"]],
      tip: "'also' ile eklenen yeni konu (porselen) çoğu zaman tuzaktır; sonraki cümlenin ona mı yoksa daha öncekine mi bağlandığına bak.",
      exam: "ex06"
    },
    {
      id: "ex06-ir-5",
      type: "irrelevant",
      topic: "irrelevant",
      level: 3,
      stem: "(I) A good concert hall must do more than let the audience hear every note clearly. (II) Tickets for the most famous halls are often sold out several months in advance. (III) Listeners should also feel surrounded by the music, which happens when sound reaches them from the side walls as well as from the stage. (IV) If these reflections fade too quickly, the performance seems dry; if they last too long, the notes blur together. (V) Architects therefore adjust the shape of the room and the materials on its surfaces with great care.",
      options: ["I","II","III","IV","V"],
      answer: 1,
      why: "Paragraf konser salonlarının akustiğini anlatıyor: netlik, çevreleyen ses, yansımaların süresi ve mimarın çözümü. Biletlerin tükenmesi akustikle ilgili değildir ve 'must do more' ile 'should also' bağını keser.",
      wrong: ["Konu cümlesidir: iyi bir salonun netlikten fazlasını sağlaması gerektiğini söyler.","","'should also feel' ile netliğe eklenen ikinci gereği verir; 'do more than' ifadesini tamamlar.","'these reflections', yan duvarlardan gelen sese gönderme yapar.","'therefore' ile yansıma süresi sorununa mimarların çözümünü bağlar."],
      tr: "(I) İyi bir konser salonu, dinleyicinin her notayı net duymasını sağlamaktan fazlasını yapmalıdır. (II) En ünlü salonların biletleri çoğu zaman aylar öncesinden tükenir. (III) Dinleyiciler ayrıca müzikle çevrelendiklerini hissetmelidir; bu da ses onlara sahnenin yanı sıra yan duvarlardan da ulaştığında gerçekleşir. (IV) Bu yansımalar çok çabuk sönerse icra kuru gelir; çok uzun sürerse notalar birbirine karışır. (V) Bu nedenle mimarlar salonun biçimini ve yüzeylerindeki malzemeleri büyük bir özenle ayarlar.",
      keywords: [["audience","dinleyici kitlesi"],["reflection","yansıma"],["fade","sönmek"],["blur","bulanıklaşmak, karışmak"]],
      tip: "'do more than ... / should also ...' gibi iki cümleye yayılan yapıları yakala; araya giren cümle akışı bozar.",
      exam: "ex06"
    }
  ]);
  D.passages = (D.passages || []).concat([
    {
      id: "ex06-cz-1",
      exam: "ex06",
      type: "cloze",
      topic: "cloze",
      level: 2,
      title: "How We See Colour",
      field: "psikoloji",
      text: "Colour is often assumed to be a property of objects themselves, yet it is largely a construction of the brain. The retina contains three types of cone cell, each of (1)---- responds most strongly to a different range of wavelengths. By comparing the signals from these cells, the visual system works out what colour a surface is. It makes allowances (2)---- changes in lighting: a sheet of paper looks white at noon and under a yellowish lamp, (3)---- the light it reflects differs considerably. This ability, known as colour constancy, usually goes unnoticed but can lead to surprising results. In 2015, a photograph of a striped dress (4)---- internet users, some of whom saw it as blue and black while others insisted that it was white and gold. Researchers have since suggested that viewers (5)---- different assumptions about the light falling on the dress when they first saw the picture.",
      tr: "Rengin genellikle nesnelerin kendisine ait bir özellik olduğu varsayılır; oysa renk büyük ölçüde beynin bir kurgusudur. Retina, her biri farklı bir dalga boyu aralığına en güçlü tepkiyi veren üç tür koni hücresi içerir. Görme sistemi, bu hücrelerden gelen sinyalleri karşılaştırarak bir yüzeyin ne renk olduğunu belirler. Işıklandırmadaki değişiklikleri hesaba katar: Bir kâğıt, yansıttığı ışık önemli ölçüde farklı olsa da hem öğle vakti hem de sarımsı bir lambanın altında beyaz görünür. Renk değişmezliği olarak bilinen bu yetenek genellikle fark edilmez, ancak şaşırtıcı sonuçlara yol açabilir. 2015'te çizgili bir elbisenin fotoğrafı internet kullanıcılarını ikiye böldü; bazıları elbiseyi mavi-siyah görürken diğerleri onun beyaz-altın rengi olduğunda ısrar etti. Araştırmacılar o zamandan beri, izleyicilerin resmi ilk gördüklerinde elbisenin üzerine düşen ışık hakkında farklı varsayımlarda bulunduklarını ileri sürüyor.",
      glossary: [["property","özellik"],["construction","kurgu, inşa"],["retina","retina, ağ tabaka"],["cone cell","koni hücresi"],["wavelength","dalga boyu"],["make allowances for","hesaba katmak"],["reflect","yansıtmak"],["colour constancy","renk değişmezliği"],["unnoticed","fark edilmeden"],["assumption","varsayım"]],
      questions: [
        {
          id: "ex06-cz-1-1",
          type: "cloze",
          topic: "relatives",
          level: 2,
          stem: "(1)",
          options: [
            "whom",
            "which",
            "them",
            "that",
            "whose"
          ],
          answer: 1,
          why: "Virgülden sonraki 'responds' çekimli fiili bir ilgi cümleciği gerektirir; nitelenen isim nesne/hücre olduğu için 'each of which' kullanılır.",
          wrong: [
            "'whom' insanlar için kullanılır; koni hücreleri insan değildir.",
            "",
            "'each of them' bağlaç görevi görmez; iki cümle yalnızca virgülle bağlanmış olur.",
            "Edattan ('of') sonra ilgi zamiri olarak 'that' kullanılamaz.",
            "'whose'tan sonra sahip olunan bir isim gelmelidir; burada doğrudan 'responds' geliyor."
          ],
          tr: "Retina, her biri farklı bir dalga boyu aralığına en güçlü tepkiyi veren üç tür koni hücresi içerir.",
          keywords: [["each of which","her biri"],["respond to","-e tepki vermek"]],
          tip: "İlgi cümleciğinde edattan hemen sonra which/whom/whose gelebilir, that gelemez."
        },
        {
          id: "ex06-cz-1-2",
          type: "cloze",
          topic: "prepositions",
          level: 3,
          stem: "(2)",
          options: [
            "of",
            "with",
            "at",
            "for",
            "by"
          ],
          answer: 3,
          why: "'make allowances for something' = bir şeyi hesaba katmak, göz önünde bulundurmak. Kalıp 'for' ile kurulur.",
          wrong: [
            "'make allowances of' diye bir kalıp yoktur.",
            "'with' bu kalıpta kullanılmaz; 'değişikliklerle birlikte' anlamı da cümleye uymaz.",
            "'allowances' ismi 'at' almaz.",
            "",
            "'by' araç ya da yapan bildirir; hesaba katılan şeyi göstermez."
          ],
          tr: "Görme sistemi ışıklandırmadaki değişiklikleri hesaba katar.",
          keywords: [["make allowances for","hesaba katmak"],["lighting","ışıklandırma"]],
          tip: "allow for, account for, make allowances for: 'hesaba katmak' anlamındaki kalıpların ortak edatı for'dur."
        },
        {
          id: "ex06-cz-1-3",
          type: "cloze",
          topic: "conjunctions",
          level: 2,
          stem: "(3)",
          options: [
            "because",
            "so that",
            "even though",
            "unless",
            "as if"
          ],
          answer: 2,
          why: "Kâğıdın iki ortamda da beyaz görünmesi ile yansıttığı ışığın çok farklı olması birbirine zıttır; zıtlık bağlacı gerekir.",
          wrong: [
            "Işığın farklı olması, kâğıdın aynı görünmesinin nedeni olamaz.",
            "Amaç bildirir; kâğıt, ışık farklı olsun diye beyaz görünmez.",
            "",
            "'-medikçe' anlamı verir; yansıyan ışığın farklılığı burada bir koşul değil, gerçektir.",
            "'-mış gibi' anlamı ışığın gerçekte farklı olmadığını ima eder; oysa metin farkın gerçek olduğunu söylüyor."
          ],
          tr: "Bir kâğıt, yansıttığı ışık önemli ölçüde farklı olsa da öğle vakti de lamba altında da beyaz görünür.",
          keywords: [["even though","-e rağmen, -se de"],["differ","farklı olmak"],["considerably","önemli ölçüde"]],
          tip: "Bağlacı seçmeden önce iki yarıyı birer sözcükle özetle: 'aynı görünüyor' / 'ışık farklı' → zıtlık."
        },
        {
          id: "ex06-cz-1-4",
          type: "cloze",
          topic: "context_meaning",
          level: 1,
          stem: "(4)",
          options: [
            "divided",
            "reassured",
            "united",
            "consulted",
            "imitated"
          ],
          answer: 0,
          why: "Devamında kullanıcıların iki farklı şey gördüğü anlatılıyor (some of whom ... while others ...); fotoğraf onları ikiye bölmüştür.",
          wrong: [
            "",
            "'reassured' (içini rahatlattı): görüş ayrılığı doğuran bir fotoğraf için uygun değildir.",
            "'united' (birleştirdi): 'some ... while others' karşıtlığıyla çelişir.",
            "'consulted' (danıştı): bir fotoğraf insanlara danışamaz.",
            "'imitated' (taklit etti): bir fotoğrafın kullanıcıları taklit etmesi anlamsızdır."
          ],
          tr: "Çizgili bir elbisenin fotoğrafı internet kullanıcılarını ikiye böldü.",
          keywords: [["divide","bölmek, görüş ayrılığı yaratmak"],["insist","ısrar etmek"]],
          tip: "Sözcük boşluğunun ipucu çoğu zaman cümlenin devamındadır: some ... while others → bölünme."
        },
        {
          id: "ex06-cz-1-5",
          type: "cloze",
          topic: "tenses",
          level: 2,
          stem: "(5)",
          options: [
            "have made",
            "were made",
            "made",
            "will make",
            "are making"
          ],
          answer: 2,
          why: "'when they first saw the picture' geçmişte belirli bir anı gösterir; varsayım da o anda yapılmıştır: simple past.",
          wrong: [
            "'when they first saw' gibi belirli bir geçmiş zaman ifadesiyle present perfect kullanılmaz.",
            "Edilgendir; oysa varsayımda bulunanlar izleyicilerdir ve fiilin nesnesi ('assumptions') vardır.",
            "",
            "Gelecek zaman, 2015'te olup bitmiş bir olayla uyuşmaz.",
            "Şimdiki zaman, 'when they first saw' ile verilen geçmiş anla uyuşmaz."
          ],
          tr: "İzleyiciler resmi ilk gördüklerinde ışık hakkında farklı varsayımlarda bulundular.",
          keywords: [["make an assumption","varsayımda bulunmak"],["suggest","ileri sürmek"]],
          tip: "Tense boşluğunda cümlenin sonunu da oku; 'when + past' zamanı kesinleştirir."
        }
      ]
    },
    {
      id: "ex06-cz-2",
      exam: "ex06",
      type: "cloze",
      topic: "cloze",
      level: 2,
      title: "Libraries Reinvented",
      field: "sosyal bilimler",
      text: "Public libraries were once judged almost entirely by the size of their collections. With the spread of the internet, many commentators predicted that such institutions would soon become (1)----. The prediction has not come true. (2)---- closing their doors, many libraries have reinvented themselves as community centres that offer language classes, job-search support and free access to computers. Some even lend out tools, musical instruments and seeds. For people without an internet connection at home, the local branch may be the only place (3)---- they can fill in an official form online. Such changes have not been free of controversy, however. Traditionalists complain that quiet reading rooms (4)---- to make space for noisier activities, and budgets remain under pressure. Still, surveys in several countries show that the public places a great deal of trust (5)---- libraries, an advantage that few other institutions enjoy.",
      tr: "Halk kütüphaneleri bir zamanlar neredeyse tamamen koleksiyonlarının büyüklüğüne göre değerlendirilirdi. İnternetin yayılmasıyla birçok yorumcu bu tür kurumların yakında işlevsiz hâle geleceğini öngördü. Bu öngörü gerçekleşmedi. Birçok kütüphane kapılarını kapatmak yerine kendini dil kursları, iş arama desteği ve ücretsiz bilgisayar erişimi sunan toplum merkezleri olarak yeniden tanımladı. Hatta bazıları alet, müzik enstrümanı ve tohum ödünç veriyor. Evinde internet bağlantısı olmayanlar için mahalle kütüphanesi, resmî bir formu çevrimiçi doldurabilecekleri tek yer olabilir. Ancak bu değişiklikler tartışmasız olmadı. Gelenekçiler, daha gürültülü etkinliklere yer açmak için sessiz okuma salonlarının feda edildiğinden yakınıyor; bütçeler de baskı altında kalmayı sürdürüyor. Yine de birkaç ülkede yapılan anketler, halkın kütüphanelere büyük güven duyduğunu gösteriyor; bu, çok az kurumun sahip olduğu bir avantajdır.",
      glossary: [["collection","koleksiyon"],["commentator","yorumcu"],["obsolete","işlevini yitirmiş, modası geçmiş"],["reinvent oneself","kendini yeniden tanımlamak"],["lend out","ödünç vermek"],["branch","şube"],["controversy","tartışma, ihtilaf"],["traditionalist","gelenekçi"],["sacrifice","feda etmek"],["institution","kurum"]],
      questions: [
        {
          id: "ex06-cz-2-1",
          type: "cloze",
          topic: "academic_vocab",
          level: 2,
          stem: "(1)",
          options: [
            "indispensable",
            "compulsory",
            "transparent",
            "obsolete",
            "profitable"
          ],
          answer: 3,
          why: "Öngörü gerçekleşmemiş ve kütüphaneler kapanmak yerine yenilenmiş; demek ki öngörülen şey işlevini yitirmeleriydi. 'obsolete' = modası geçmiş, gereksiz kalmış.",
          wrong: [
            "'indispensable' (vazgeçilmez): internetin yayılması bu öngörüye yol açmaz; sonraki 'closing their doors' ifadesi de olumsuz bir öngörü olduğunu gösterir.",
            "'compulsory' (zorunlu): kütüphanelerin zorunlu olması bağlamla ilgisizdir.",
            "'transparent' (şeffaf): internet ve kapanma tartışmasıyla bağı yoktur.",
            "",
            "'profitable' (kârlı): halk kütüphanelerinin kâr etmesinden söz edilmiyor; 'closing' ile de çelişir."
          ],
          tr: "Birçok yorumcu bu tür kurumların yakında işlevsiz hâle geleceğini öngördü.",
          keywords: [["obsolete","işlevini yitirmiş"],["predict","öngörmek"],["come true","gerçekleşmek"]],
          tip: "Sözcük boşluğunda sonraki iki cümleyi oku: 'öngörü gerçekleşmedi' + 'kapanmadılar' → öngörü olumsuzdu."
        },
        {
          id: "ex06-cz-2-2",
          type: "cloze",
          topic: "conjunctions",
          level: 2,
          stem: "(2)",
          options: [
            "As a result of",
            "In addition to",
            "By means of",
            "For the sake of",
            "Rather than"
          ],
          answer: 4,
          why: "Kapanmak ile kendini yenilemek iki karşıt seçenektir; birincisinin yapılmadığını 'Rather than' (-mek yerine) bildirir.",
          wrong: [
            "Kapanmanın sonucu olarak yenilendikleri anlamı mantıksızdır; kütüphaneler kapanmamıştır.",
            "Hem kapanıp hem toplum merkezine dönüşmek çelişkilidir.",
            "Kapanmak, yenilenmenin aracı olamaz.",
            "Kapanmak uğruna yenilenmek amaç bakımından anlamsızdır.",
            ""
          ],
          tr: "Birçok kütüphane kapılarını kapatmak yerine kendini yeniden tanımladı.",
          keywords: [["rather than","-mek yerine"],["reinvent","yeniden tanımlamak"]],
          tip: "Virgülün iki yanındaki eylemler birlikte gerçekleşemiyorsa 'instead of / rather than' ara."
        },
        {
          id: "ex06-cz-2-3",
          type: "cloze",
          topic: "relatives",
          level: 1,
          stem: "(3)",
          options: [
            "where",
            "which",
            "whose",
            "whom",
            "what"
          ],
          answer: 0,
          why: "'the only place' yer bildirir ve ardından eksiksiz bir cümle ('they can fill in an official form') gelir; bu yüzden 'where' gerekir.",
          wrong: [
            "",
            "'which' özne ya da nesne yerine geçer; ardından gelen cümlede eksik öğe yoktur.",
            "'whose'tan sonra sahip olunan bir isim gelmelidir; burada 'they' zamiri var.",
            "İnsanlar için kullanılır; nitelenen isim 'place'tir.",
            "'what' kendisinden önce bir isim ('place') almaz."
          ],
          tr: "Mahalle kütüphanesi, resmî bir formu çevrimiçi doldurabilecekleri tek yer olabilir.",
          keywords: [["fill in","doldurmak"],["official form","resmî form"]],
          tip: "place + ---- + tam cümle → where; place + ---- + eksik cümle → which/that."
        },
        {
          id: "ex06-cz-2-4",
          type: "cloze",
          topic: "passive",
          level: 3,
          stem: "(4)",
          options: [
            "are sacrificing",
            "have been sacrificing",
            "had sacrificed",
            "are being sacrificed",
            "will be sacrificing"
          ],
          answer: 3,
          why: "Salonlar feda eden değil, feda edilendir; yakınma da şu anda süren bir gidişle ilgilidir. Present continuous passive gerekir.",
          wrong: [
            "Etkendir; okuma salonlarının bir şeyi feda ettiği anlamı doğar ve nesne eksik kalır.",
            "Etken yapıdır; salonlar eylemi yapan olamaz.",
            "Hem etkendir hem de past perfect, 'complain' ile kurulan şimdiki zaman anlatımına uymaz.",
            "",
            "Gelecekte sürecek etken bir eylem bildirir; salonlar bir şeyi feda edemez."
          ],
          tr: "Gelenekçiler sessiz okuma salonlarının feda edildiğinden yakınıyor.",
          keywords: [["sacrifice","feda etmek"],["make space for","-e yer açmak"]],
          tip: "Önce çatıyı çöz: özne işi yapabilir mi? Yapamıyorsa etken seçeneklerin hepsi elenir."
        },
        {
          id: "ex06-cz-2-5",
          type: "cloze",
          topic: "collocations",
          level: 2,
          stem: "(5)",
          options: [
            "in",
            "of",
            "for",
            "at",
            "over"
          ],
          answer: 0,
          why: "'place trust in somebody/something' = -e güven duymak. 'trust' ismi 'in' edatıyla kullanılır.",
          wrong: [
            "",
            "'trust of libraries' kütüphanelerin duyduğu güven gibi okunur; 'place trust' kalıbı 'of' almaz.",
            "'place trust for' diye bir kalıp yoktur.",
            "'trust' ismi 'at' ile kullanılmaz.",
            "'over' denetim/üstünlük bildiren isimlerle gelir (control over); 'trust' ile gelmez."
          ],
          tr: "Halk kütüphanelere büyük güven duyuyor.",
          keywords: [["place trust in","-e güven duymak"],["survey","anket"]],
          tip: "İnanç ve güven isimleri 'in' alır: trust in, faith in, belief in, confidence in."
        }
      ]
    },
    {
      id: "ex06-rd-1",
      exam: "ex06",
      type: "reading",
      topic: "reading",
      level: 3,
      title: "The Matter We Cannot See",
      field: "fizik",
      text: "In the 1970s, the American astronomer Vera Rubin and her colleague Kent Ford measured how fast stars orbit the centres of spiral galaxies. According to the laws of gravity, stars at the outer edge, far from most of the visible mass, should travel more slowly than those further in, just as distant planets move more slowly around the Sun. Instead, the outer stars turned out to be moving just as fast. Either the galaxies contained far more matter than telescopes could detect, or the accepted theory of gravity was flawed. Most astronomers came to favour the former explanation, and the invisible substance became known as dark matter. The term is somewhat misleading. Something dark absorbs light, whereas dark matter appears neither to absorb nor to emit it; 'transparent' would be a more fitting word. Its presence is inferred solely from its gravitational influence, including the way in which galaxy clusters bend the light of more distant objects. Such observations suggest that dark matter outweighs ordinary matter by about five to one. What it consists of, however, remains a mystery. For decades, physicists have placed extremely sensitive detectors deep underground, where rock shields them from cosmic rays, in the hope of registering a collision between a dark matter particle and an atomic nucleus. No result has yet won general acceptance. A minority of researchers therefore continue to argue that the equations of gravity should be modified instead. Their models describe individual galaxies remarkably well, but they struggle to account for the behaviour of clusters. The failure to find the particle, most physicists maintain, tells us only where not to look next.",
      tr: "1970'lerde Amerikalı gök bilimci Vera Rubin ve meslektaşı Kent Ford, yıldızların sarmal gökadaların merkezi çevresinde ne kadar hızlı döndüğünü ölçtü. Kütleçekim yasalarına göre, görünür kütlenin çoğundan uzakta, dış kenarda bulunan yıldızların, tıpkı uzak gezegenlerin Güneş çevresinde daha yavaş hareket etmesi gibi, daha içeridekilerden yavaş ilerlemesi gerekir. Oysa dıştaki yıldızların da aynı hızla hareket ettiği ortaya çıktı. Ya gökadalar teleskopların saptayabildiğinden çok daha fazla madde içeriyordu ya da kabul gören kütleçekim kuramı kusurluydu. Gök bilimcilerin çoğu zamanla ilk açıklamayı benimsedi ve bu görünmez madde karanlık madde adıyla anılmaya başladı. Terim biraz yanıltıcıdır. Karanlık bir şey ışığı soğurur; karanlık madde ise ışığı ne soğuruyor ne de yayıyor gibi görünmektedir; 'saydam' daha uygun bir sözcük olurdu. Varlığı yalnızca kütleçekim etkisinden, örneğin gökada kümelerinin daha uzaktaki cisimlerin ışığını bükme biçiminden çıkarılmaktadır. Bu tür gözlemler, karanlık maddenin sıradan maddeden yaklaşık beş kat fazla olduğunu düşündürüyor. Ancak neyden oluştuğu hâlâ bir gizemdir. Fizikçiler onlarca yıldır, bir karanlık madde parçacığı ile bir atom çekirdeği arasındaki çarpışmayı kaydetme umuduyla, kayanın kozmik ışınlardan koruduğu yerin derinliklerine son derece hassas dedektörler yerleştiriyor. Henüz hiçbir sonuç genel kabul görmedi. Bu nedenle araştırmacıların bir azınlığı, bunun yerine kütleçekim denklemlerinin değiştirilmesi gerektiğini savunmayı sürdürüyor. Onların modelleri tek tek gökadaları son derece iyi betimliyor, ancak kümelerin davranışını açıklamakta zorlanıyor. Fizikçilerin çoğuna göre parçacığın bulunamaması bize yalnızca bundan sonra nereye bakmamamız gerektiğini söylüyor.",
      glossary: [["orbit","yörüngede dönmek"],["spiral galaxy","sarmal gökada"],["flawed","kusurlu"],["the former","ilki, birincisi"],["misleading","yanıltıcı"],["absorb","soğurmak"],["emit","yaymak"],["infer","çıkarmak, çıkarsamak"],["outweigh","-den ağır basmak"],["shield","korumak, siper olmak"],["nucleus","çekirdek"],["account for","açıklamak"]],
      questions: [
        {
          id: "ex06-rd-1-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "What was unexpected about the measurements made by Rubin and Ford?",
          options: [
            "The stars in the middle of the galaxies hardly moved at all.",
            "The outer stars were not slower than those nearer the centre.",
            "The galaxies were much further from the Sun than had been believed.",
            "The planets of our solar system did not obey the laws of gravity.",
            "The visible mass was concentrated at the outer edge of the galaxies."
          ],
          answer: 1,
          why: "Kurama göre dıştaki yıldızlar 'should travel more slowly'; oysa 'the outer stars turned out to be moving just as fast'. Beklenmeyen budur.",
          wrong: [
            "Metinde merkezdeki yıldızların neredeyse hareketsiz olduğu söylenmiyor.",
            "",
            "Uzaklık ölçümünden söz edilmiyor; Güneş yalnızca gezegen benzetmesinde geçiyor.",
            "Gezegenler yasaya uyan örnek olarak veriliyor; metinle çelişir.",
            "Metin tersini söylüyor: dış kenar, görünür kütlenin çoğundan uzaktadır."
          ],
          tr: "Rubin ve Ford'un ölçümlerinde beklenmeyen neydi? → Dıştaki yıldızlar merkeze daha yakın olanlardan yavaş değildi.",
          keywords: [["unexpected","beklenmedik"],["turn out","ortaya çıkmak"],["measurement","ölçüm"]],
          tip: "'should ...' ile verilen beklenti ve 'Instead' ile verilen gerçek yan yana gelirse detay sorusu çoğu zaman bu karşıtlıktan sorulur."
        },
        {
          id: "ex06-rd-1-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "In the passage, 'the former explanation' refers to the idea that ----.",
          options: [
            "the accepted theory of gravity contains an error",
            "distant planets move slowly around the Sun",
            "stars at the outer edge should lose speed",
            "galaxies hold a great deal of undetected matter",
            "telescopes give false readings of a star's speed"
          ],
          answer: 3,
          why: "'Either ... or ...' cümlesinde birinci seçenek 'the galaxies contained far more matter than telescopes could detect'tir; 'the former' ilk söyleneni gösterir.",
          wrong: [
            "Bu, sıralamadaki ikinci açıklamadır ('the latter').",
            "Bu bir açıklama değil, beklentiyi anlatan benzetmedir.",
            "Bu, ölçümden önceki beklentidir; sonucu açıklayan görüş değildir.",
            "",
            "Metinde teleskopların hızı yanlış ölçtüğü öne sürülmüyor."
          ],
          tr: "Parçada 'the former explanation' hangi düşünceye gönderme yapar? → Gökadaların saptanmamış çok miktarda madde barındırdığı düşüncesine.",
          keywords: [["the former","birincisi"],["the latter","ikincisi"],["detect","saptamak"]],
          tip: "the former = önceki ikiliden ilki, the latter = ikincisi. Either ... or cümlesini 1 ve 2 diye numaralandır."
        },
        {
          id: "ex06-rd-1-3",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "The author finds the term 'dark matter' somewhat misleading because the substance ----.",
          options: [
            "does not seem to take in light as dark things do",
            "gives off a faint light that telescopes cannot detect",
            "is not really a form of matter but a kind of force",
            "is far less common in the universe than ordinary matter",
            "bends the light of distant objects and so appears bright"
          ],
          answer: 0,
          why: "Metin 'Something dark absorbs light, whereas dark matter appears neither to absorb nor to emit it' diyor; ad, ışığı soğuran bir şeyi çağrıştırdığı için yanıltıcıdır.",
          wrong: [
            "",
            "Metin ışık yaymadığını ('nor to emit it') söylüyor; çelişir.",
            "Yazar 'matter' sözcüğüne değil, 'dark' sözcüğüne itiraz ediyor.",
            "Metin tam tersini söylüyor: karanlık madde yaklaşık beş kat fazladır.",
            "Işığın bükülmesi varlığının kanıtıdır; parlak göründüğü söylenmiyor."
          ],
          tr: "Yazar 'karanlık madde' terimini biraz yanıltıcı buluyor, çünkü bu madde ---- → karanlık şeylerin yaptığı gibi ışığı soğuruyor görünmüyor.",
          keywords: [["misleading","yanıltıcı"],["take in","içine almak, soğurmak"],["give off","yaymak"]],
          tip: "Yargı bildiren kısa bir cümlenin (The term is misleading) gerekçesi hemen ardındaki cümlededir."
        },
        {
          id: "ex06-rd-1-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "It can be understood from the passage that the models which modify the equations of gravity ----.",
          options: [
            "are now preferred by the majority of physicists",
            "were ruled out by the results of underground detectors",
            "explain galaxy clusters better than individual galaxies",
            "depend on the existence of a particle not yet found",
            "have an evident strength as well as a serious weakness"
          ],
          answer: 4,
          why: "Modeller tek tek gökadaları 'remarkably well' betimliyor (güçlü yan), ama kümeleri açıklamakta 'struggle' ediyor (zayıf yan).",
          wrong: [
            "Bunları savunanlar 'a minority of researchers' diye tanıtılıyor.",
            "Dedektörlerin sonuçsuz kalması bu modelleri çürütmüyor, tersine savunucularına gerekçe oluyor.",
            "İlişki ters çevrilmiş: tek tek gökadalarda başarılı, kümelerde zorlanıyorlar.",
            "Bu modeller parçacık varsayımına seçenek olarak ('instead') öneriliyor.",
            ""
          ],
          tr: "Parçadan, kütleçekim denklemlerini değiştiren modellerin ---- anlaşılabilir. → belirgin bir güçlü yanının yanı sıra ciddi bir zayıflığının da bulunduğu.",
          keywords: [["modify","değiştirmek"],["struggle to","-mekte zorlanmak"],["evident","belirgin"]],
          tip: "'... remarkably well, but they struggle to ...' gibi bir cümlenin özeti genellikle 'hem güçlü hem zayıf yanı var' biçimindeki seçenektir."
        }
      ]
    },
    {
      id: "ex06-rd-2",
      exam: "ex06",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "The Long Fight against Malaria",
      field: "sağlık",
      text: "Few diseases have shaped human history as profoundly as malaria, which still kills around 600,000 people a year, most of them African children under five. Between 2000 and 2015, however, the number of deaths in Africa fell substantially, and the greatest share of this success has been credited to a strikingly simple tool: the insecticide-treated bed net. The mosquitoes that transmit the parasite in Africa bite mainly at night, so a net protects the person sleeping beneath it while killing insects that land on its surface. When enough households use nets, even neighbours without one benefit, because fewer infected mosquitoes survive. Since 2015, progress has stalled. Mosquitoes in many regions have developed resistance to the insecticides most widely used on nets, and some now tend to bite earlier in the evening, before people go to bed. The parasite, meanwhile, is becoming less sensitive to the drugs used to treat it. New weapons are arriving, among them nets that combine two chemicals and the first vaccines, which a growing number of countries have added to their childhood immunisation programmes. Nevertheless, the vaccines offer only partial protection, which wanes within months, and they require several doses. Specialists therefore warn against treating any single measure as a magic bullet. History offers a sobering lesson here: in the 1950s and 1960s, a global campaign relying heavily on the insecticide DDT came close to eliminating malaria from several countries, only for the disease to return once funding dried up and resistance spread. What malaria control demands, it seems, is less a breakthrough than persistence.",
      tr: "Pek az hastalık insanlık tarihini sıtma kadar derinden biçimlendirmiştir; sıtma hâlâ yılda yaklaşık 600.000 kişiyi öldürmektedir ve bunların çoğu beş yaşın altındaki Afrikalı çocuklardır. Bununla birlikte 2000 ile 2015 arasında Afrika'daki ölüm sayısı önemli ölçüde azaldı ve bu başarının en büyük payı çarpıcı biçimde basit bir araca atfedildi: böcek ilacı uygulanmış cibinlik. Afrika'da paraziti taşıyan sivrisinekler çoğunlukla geceleri ısırır; bu yüzden cibinlik, altında uyuyan kişiyi korurken yüzeyine konan böcekleri de öldürür. Yeterince hane cibinlik kullandığında, enfekte sivrisineklerin daha azı hayatta kaldığı için cibinliği olmayan komşular bile yarar görür. 2015'ten bu yana ilerleme durakladı. Birçok bölgede sivrisinekler, cibinliklerde en yaygın kullanılan böcek ilaçlarına direnç geliştirdi; bazıları artık akşam daha erken saatlerde, insanlar yatmadan önce ısırma eğiliminde. Bu arada parazit, tedavisinde kullanılan ilaçlara karşı giderek daha az duyarlı hâle geliyor. Yeni silahlar geliyor; bunların arasında iki kimyasalı birleştiren cibinlikler ve giderek artan sayıda ülkenin çocukluk aşı programlarına eklediği ilk aşılar var. Yine de aşılar yalnızca kısmi koruma sağlıyor, bu koruma aylar içinde azalıyor ve birkaç doz gerekiyor. Bu nedenle uzmanlar, herhangi bir tek önlemin sihirli çözüm gibi görülmemesi konusunda uyarıyor. Tarih burada düşündürücü bir ders sunuyor: 1950'lerde ve 1960'larda büyük ölçüde DDT adlı böcek ilacına dayanan küresel bir kampanya, sıtmayı birkaç ülkede yok etmenin eşiğine gelmişti; ancak finansman kesilip direnç yayılınca hastalık geri döndü. Öyle görünüyor ki sıtmayla mücadelenin gerektirdiği şey, büyük bir buluştan çok sebattır.",
      glossary: [["profoundly","derinden"],["substantially","önemli ölçüde"],["credit to","-e atfetmek"],["insecticide","böcek ilacı"],["transmit","bulaştırmak, taşımak"],["stall","duraklamak"],["resistance","direnç"],["immunisation","bağışıklama"],["wane","azalmak, zayıflamak"],["magic bullet","sihirli çözüm"],["sobering","düşündürücü, ayıltıcı"],["persistence","sebat, süreklilik"]],
      questions: [
        {
          id: "ex06-rd-2-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "Which of the following best expresses the main argument of the passage?",
          options: [
            "Bed nets have lost their value and should be replaced by vaccines.",
            "Malaria can be kept in check only through varied and sustained effort.",
            "Malaria will disappear as soon as a more powerful insecticide is found.",
            "The campaign of the 1950s proved that malaria cannot be controlled.",
            "Resistance to drugs is the only reason why malaria still kills people."
          ],
          answer: 1,
          why: "Metin tek bir önleme güvenilmemesini ('warn against treating any single measure as a magic bullet') ve sebat gerektiğini ('less a breakthrough than persistence') savunuyor.",
          wrong: [
            "Aşıların kısmi koruma sağladığı ve yeni tür cibinliklerin geldiği söyleniyor; cibinlikten vazgeçilmesi önerilmiyor.",
            "",
            "Metin tek bir buluşa bel bağlamanın yanlış olduğunu savunuyor; bununla çelişir.",
            "Kampanya birkaç ülkede başarıya çok yaklaşmıştı; denetimin olanaksız olduğu söylenmiyor.",
            "İlaç direnci sayılan etkenlerden yalnızca biridir; 'only' aşırı bir ifadedir."
          ],
          tr: "Parçanın temel savını en iyi hangisi ifade eder? → Sıtma ancak çeşitli ve sürekli çabalarla denetim altında tutulabilir.",
          keywords: [["keep in check","denetim altında tutmak"],["sustained","sürekli"],["argument","sav"]],
          tip: "Ana sav sorusunda son cümleyi yeniden oku; 'what X demands is ...' gibi kapanışlar yazarın sonucunu verir."
        },
        {
          id: "ex06-rd-2-2",
          type: "reading",
          topic: "reading",
          level: 1,
          stem: "According to the passage, people who do not own a bed net may still benefit from the nets of others because ----.",
          options: [
            "nets are often shared by several neighbouring families",
            "mosquitoes learn to stay away from villages with nets",
            "the chemicals spread through the air to nearby houses",
            "people who sleep under nets no longer need any drugs",
            "the number of mosquitoes carrying the parasite falls"
          ],
          answer: 4,
          why: "Metin nedeni açıkça veriyor: 'because fewer infected mosquitoes survive'.",
          wrong: [
            "Cibinliklerin paylaşıldığından söz edilmiyor.",
            "Sivrisineklerin köylerden uzak durmayı öğrendiği metinde yok; cibinlik onları öldürüyor.",
            "Kimyasalların havaya yayıldığı söylenmiyor; böcek, yüzeye konunca ölüyor.",
            "İlaç gereksinimiyle komşuların yararı arasında metinde bir bağ kurulmuyor.",
            ""
          ],
          tr: "Parçaya göre cibinliği olmayanlar başkalarının cibinliklerinden yine de yarar görebilir, çünkü ---- → paraziti taşıyan sivrisineklerin sayısı azalır.",
          keywords: [["benefit from","-den yararlanmak"],["infected","enfekte"],["survive","hayatta kalmak"]],
          tip: "Neden sorusunda metindeki because/so/since cümlesini bul; doğru seçenek onu başka sözcüklerle söyler."
        },
        {
          id: "ex06-rd-2-3",
          type: "reading",
          topic: "context_meaning",
          level: 2,
          stem: "The word 'wanes' in the passage is closest in meaning to ----.",
          options: [
            "diminishes",
            "begins",
            "fluctuates",
            "accumulates",
            "matures"
          ],
          answer: 0,
          why: "Koruma 'only partial' ve 'within months' süresinde değişen olumsuz bir özellik olarak anılıyor; 'wane' = azalmak, zayıflamak.",
          wrong: [
            "",
            "Korumanın aylar içinde başlaması anlatılmıyor; bağlam aşının bir kusurunu sayıyor.",
            "'fluctuate' inip çıkmak demektir; 'wane' yalnızca azalmayı bildirir.",
            "Birikmek/artmak, 'Nevertheless' ile sıralanan kusurlara uymaz ve zıt yöndedir.",
            "'mature' olgunlaşmak, gelişmek demektir; olumlu bir gelişme, aşının kusurlarını sayan cümleye uymaz."
          ],
          tr: "Parçadaki 'wanes' sözcüğü anlamca en çok hangisine yakındır? → azalır, zayıflar.",
          keywords: [["wane","azalmak"],["diminish","azalmak"],["fluctuate","dalgalanmak"]],
          tip: "Bilmediğin sözcükte önce yönü (olumlu/olumsuz, artış/azalış) bağlaçlardan çıkar, sonra anlam derecesini karşılaştır."
        },
        {
          id: "ex06-rd-2-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "The author mentions the campaign of the 1950s and 1960s in order to ----.",
          options: [
            "prove that DDT was less effective than today's insecticides",
            "show how gains can be reversed when support and variety are lacking",
            "explain how mosquitoes first came to bite in the early evening",
            "criticise poor countries for refusing to take part in the effort",
            "suggest that the disease was more deadly then than it is today"
          ],
          answer: 1,
          why: "Kampanya 'relying heavily on' tek bir böcek ilacına dayanıyordu ve kaynaklar kuruyunca hastalık geri döndü; tek bir önleme bel bağlamama uyarısını destekleyen bir ders olarak veriliyor.",
          wrong: [
            "DDT ile bugünkü böcek ilaçlarının etkinliği karşılaştırılmıyor.",
            "",
            "Erken ısırma davranışı 2015 sonrası için anlatılıyor; kampanyayla ilişkilendirilmiyor.",
            "Ülkelerin katılmayı reddettiğine dair bilgi yok.",
            "Dönemlerin ölüm oranları karşılaştırılmıyor."
          ],
          tr: "Yazar 1950'ler ve 1960'lardaki kampanyadan niçin söz ediyor? → Destek ve çeşitlilik eksik olduğunda kazanımların nasıl tersine dönebileceğini göstermek için.",
          keywords: [["reverse","tersine çevirmek"],["gain","kazanım"],["dry up","(kaynak) kurumak"]],
          tip: "Amaç sorusunda örneğin hemen önündeki tanıtım cümlesine bak ('History offers a sobering lesson'); örnek o yargıyı destekler."
        }
      ]
    },
    {
      id: "ex06-rd-3",
      exam: "ex06",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "Money Sent Home",
      field: "ekonomi",
      text: "Every year, migrants send hundreds of billions of dollars to relatives in low- and middle-income countries. These transfers, known as remittances, are several times larger than the foreign aid the same countries receive. Unlike aid, they go directly to households, with no government or agency in between. Studies from Nepal to Mexico have found that families who receive them tend to eat better, keep their children in school longer and cope more easily with illness or a failed harvest. Remittances are also surprisingly resilient: whereas investors often withdraw their capital at the first sign of a crisis, migrants may send more when their families are in trouble. When the pandemic struck in 2020, experts predicted a collapse of about twenty percent; in the event, the flow fell by less than two percent. Economists are nonetheless divided over what such money does for a country as a whole. Most of it is spent on daily needs rather than invested in businesses, and large inflows can push up the value of the currency, making exports less competitive. Perhaps most seriously, they may relieve governments of the pressure to create jobs at home, so that another generation sees no choice but to leave. Yet it would be unfair to judge remittances by a standard they were never meant to meet. They are private sacrifices made for particular people, not a development policy. A more pressing concern is their cost: on average, more than six percent of the money sent is still lost in fees, about twice the target set by the United Nations.",
      tr: "Göçmenler her yıl düşük ve orta gelirli ülkelerdeki akrabalarına yüz milyarlarca dolar gönderiyor. İşçi dövizi olarak bilinen bu transferler, aynı ülkelerin aldığı dış yardımın birkaç katıdır. Yardımın aksine, arada herhangi bir hükûmet ya da kuruluş olmadan doğrudan hanelere ulaşır. Nepal'den Meksika'ya uzanan çalışmalar, bu parayı alan ailelerin daha iyi beslenme, çocuklarını okulda daha uzun süre tutma ve hastalık ya da kötü hasatla daha kolay baş etme eğiliminde olduğunu ortaya koymuştur. İşçi dövizleri aynı zamanda şaşırtıcı ölçüde dayanıklıdır: Yatırımcılar çoğu zaman krizin ilk belirtisinde sermayelerini çekerken göçmenler, aileleri zor durumda olduğunda daha fazla para gönderebilir. 2020'de pandemi patlak verdiğinde uzmanlar yaklaşık yüzde yirmilik bir çöküş öngörmüştü; sonuçta akış yüzde ikiden az geriledi. Yine de iktisatçılar bu paranın bir ülkenin bütünü için ne sağladığı konusunda görüş ayrılığı içindedir. Paranın çoğu işletmelere yatırılmak yerine günlük gereksinimlere harcanır; büyük girişler de ülke parasının değerini yükselterek ihracatın rekabet gücünü azaltabilir. Belki de en ciddisi, hükûmetlerin üzerindeki ülkede iş yaratma baskısını hafifletebilir; böylece bir kuşak daha gitmekten başka seçenek göremez. Yine de işçi dövizlerini, hiçbir zaman karşılamaları amaçlanmamış bir ölçüte göre yargılamak haksızlık olur. Bunlar bir kalkınma politikası değil, belirli insanlar için yapılan kişisel fedakârlıklardır. Daha acil bir sorun ise maliyetleridir: Gönderilen paranın ortalama yüzde altıdan fazlası hâlâ işlem ücretlerine gitmektedir; bu, Birleşmiş Milletler'in belirlediği hedefin yaklaşık iki katıdır.",
      glossary: [["remittance","işçi dövizi, göçmen havalesi"],["foreign aid","dış yardım"],["household","hane"],["cope with","ile baş etmek"],["resilient","dayanıklı"],["withdraw","(geri) çekmek"],["capital","sermaye"],["in the event","sonuçta, gerçekte"],["inflow","(para) girişi"],["relieve somebody of","birini -den kurtarmak"],["sacrifice","fedakârlık"],["pressing","acil, ivedi"]],
      questions: [
        {
          id: "ex06-rd-3-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "According to the passage, what happened to remittances in 2020?",
          options: [
            "They fell by about a fifth because many migrants lost their jobs.",
            "They rose sharply as families at home were in serious trouble.",
            "They were overtaken for the first time by foreign aid.",
            "They were replaced by investments from international companies.",
            "They proved far steadier than specialists had expected."
          ],
          answer: 4,
          why: "Uzmanlar yüzde yirmilik bir çöküş öngörmüş, akış ise yüzde ikiden az gerilemiş; yani beklenenden çok daha istikrarlı kalmış.",
          wrong: [
            "Yüzde yirmi yalnızca öngörüydü; gerçekleşen düşüş yüzde ikiden azdı.",
            "Göçmenlerin zor zamanda daha çok gönderebildiği söylense de 2020'de akış artmadı, biraz azaldı.",
            "Dış yardımın öne geçtiğine dair bilgi yok; işçi dövizleri yardımın birkaç katıdır.",
            "Yatırımcıların krizde sermayelerini çektiği söyleniyor; böyle bir yer değiştirme yok.",
            ""
          ],
          tr: "Parçaya göre 2020'de işçi dövizlerine ne oldu? → Uzmanların beklediğinden çok daha istikrarlı oldukları görüldü.",
          keywords: [["predict","öngörmek"],["in the event","sonuçta"],["steady","istikrarlı"]],
          tip: "Metinde iki sayı varsa hangisinin öngörü, hangisinin gerçekleşen olduğunu ayır; çeldirici öngörüyü gerçek gibi sunar."
        },
        {
          id: "ex06-rd-3-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "It can be inferred from the passage that remittances may indirectly lead to further emigration by ----.",
          options: [
            "reducing the incentive for governments to provide employment",
            "making exports so profitable that workers are needed abroad",
            "giving young people enough money to pay for the journey",
            "encouraging families to take their children out of school",
            "persuading foreign investors to leave the country for good"
          ],
          answer: 0,
          why: "Metin, paranın hükûmetlerin iş yaratma baskısını hafifletebileceğini ve 'another generation sees no choice but to leave' sonucunun doğduğunu söylüyor.",
          wrong: [
            "",
            "Metin ihracatın rekabet gücünün azalabileceğini söylüyor; çelişir.",
            "Akla yatkın olabilir ama metinde yolculuk parasından söz edilmiyor.",
            "Metne göre bu aileler çocuklarını okulda daha uzun tutuyor.",
            "Yatırımcıların çekilmesi krize bağlanıyor, işçi dövizlerine değil."
          ],
          tr: "Parçadan, işçi dövizlerinin ---- yoluyla dolaylı olarak daha fazla göçe yol açabileceği çıkarılabilir. → hükûmetlerin istihdam sağlama güdüsünü azaltmak.",
          keywords: [["incentive","teşvik, güdü"],["emigration","dışarıya göç"],["relieve of","-den kurtarmak"]],
          tip: "'so that' ile bağlanan neden–sonuç zincirini izle; çıkarım sorusunun cevabı çoğu zaman zincirin ilk halkasındadır."
        },
        {
          id: "ex06-rd-3-3",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "The 'standard' that the author says remittances 'were never meant to meet' is most probably ----.",
          options: [
            "the limit on transfer fees proposed by the United Nations",
            "the living conditions expected by the migrants' relatives",
            "the ability to develop a country's economy as a whole",
            "the amount of foreign aid promised by richer countries",
            "the level of profit that private investors usually demand"
          ],
          answer: 2,
          why: "Önceki tartışma paranın 'a country as a whole' için ne yaptığı üzerinedir; sonraki cümle de 'not a development policy' diyerek ölçütün ulusal kalkınma olduğunu doğrular.",
          wrong: [
            "Bu hedef daha sonra, ayrı ve daha acil bir sorun olarak anılıyor.",
            "İşçi dövizleri tam da akrabalar için gönderiliyor; bu ölçütü karşılamaları amaçlanıyor.",
            "",
            "Yardım yalnızca büyüklük ve ulaşma yolu bakımından karşılaştırılıyor.",
            "Yatırımcı kârından söz edilmiyor."
          ],
          tr: "Yazarın, işçi dövizlerinin 'karşılamasının hiç amaçlanmadığını' söylediği ölçüt büyük olasılıkla nedir? → Bir ülkenin ekonomisini bütünüyle kalkındırma gücü.",
          keywords: [["standard","ölçüt"],["be meant to","amaçlanmak"],["development policy","kalkınma politikası"]],
          tip: "Belirsiz bir isim (a standard, this view) soruluyorsa önceki tartışmanın konusunu ve sonraki açıklama cümlesini birlikte oku."
        },
        {
          id: "ex06-rd-3-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "Which of the following best describes the author's attitude towards those who criticise remittances on economic grounds?",
          options: [
            "The author accepts their view entirely and calls for strict limits on transfers.",
            "The author reports their arguments fairly but thinks they miss the point.",
            "The author dismisses their claims as being based on false figures.",
            "The author suspects them of defending the interests of money-transfer firms.",
            "The author refuses to take a position because the evidence is still too limited."
          ],
          answer: 1,
          why: "Yazar eleştirileri tek tek aktarıyor, sonra 'Yet it would be unfair to judge remittances by a standard they were never meant to meet' diyerek ölçütün yanlış seçildiğini belirtiyor.",
          wrong: [
            "Sınırlama çağrısı yok; 'Yet it would be unfair' cümlesi eleştirileri tümüyle benimsemediğini gösterir.",
            "",
            "Rakamların yanlış olduğunu söylemiyor; itirazı kullanılan ölçütedir.",
            "Transfer şirketleriyle eleştirenler arasında bağ kurulmuyor.",
            "Yazar açıkça tutum alıyor ('it would be unfair')."
          ],
          tr: "Yazarın, işçi dövizlerini ekonomik gerekçelerle eleştirenlere karşı tutumunu en iyi hangisi betimler? → Savlarını dürüstçe aktarıyor ama asıl noktayı kaçırdıklarını düşünüyor.",
          keywords: [["attitude","tutum"],["on economic grounds","ekonomik gerekçelerle"],["miss the point","asıl noktayı kaçırmak"]],
          tip: "Tutum sorularında 'Yet, unfair, more pressing' gibi değerlendirme sözcüklerini topla; yazarın sesi buradadır."
        }
      ]
    },
    {
      id: "ex06-rd-4",
      exam: "ex06",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "Turbines and Wings",
      field: "çevre",
      text: "Wind farms are among the most effective means of replacing fossil fuels, but their effect on flying animals has long troubled conservationists. Estimates suggest that collisions with turbines kill several hundred thousand birds a year in the United States alone. Taken by itself, the figure sounds alarming; it looks rather different beside the hundreds of millions killed by windows, or the even greater number taken by domestic cats. Total numbers, however, can be deceptive. Cats mostly catch small, common birds that breed quickly, whereas turbines are a particular danger to eagles, vultures and other large birds of prey, which live long, raise few young and may be unable to make up for modest losses. Bats, too, are killed in large numbers, especially during their autumn migration, although the reason they gather around turbines is still debated. Fortunately, much of the damage appears avoidable. The most important decision is made before construction begins, since a farm placed away from migration routes and nesting sites causes far fewer deaths. At existing sites, keeping the blades still on nights with little wind, when bats are most active, has been shown to cut their deaths by roughly half at a negligible cost in lost electricity. In a small Norwegian study, painting one of the three blades black reduced bird deaths by some seventy percent, possibly because it made the blades easier to see, though larger trials are needed before the method can be recommended widely. None of this amounts to an argument against wind energy. Climate change threatens far more species than turbines do. It is rather an argument for building them with care.",
      tr: "Rüzgâr çiftlikleri fosil yakıtların yerini almanın en etkili yolları arasındadır, ancak uçan hayvanlar üzerindeki etkileri uzun süredir doğa korumacıları kaygılandırıyor. Tahminler, yalnızca Amerika Birleşik Devletleri'nde türbinlere çarpmanın yılda birkaç yüz bin kuşu öldürdüğünü gösteriyor. Tek başına ele alındığında bu rakam ürkütücü geliyor; camların öldürdüğü yüz milyonların ya da evcil kedilerin avladığı daha da büyük sayının yanında ise oldukça farklı görünüyor. Ancak toplam sayılar yanıltıcı olabilir. Kediler çoğunlukla hızlı üreyen küçük ve yaygın kuşları yakalarken türbinler özellikle kartallar, akbabalar ve diğer büyük yırtıcı kuşlar için tehlikelidir; bunlar uzun yaşar, az yavru büyütür ve küçük kayıpları telafi edemeyebilir. Yarasalar da, özellikle sonbahar göçleri sırasında çok sayıda ölmektedir; ancak türbinlerin çevresinde toplanma nedenleri hâlâ tartışılıyor. Neyse ki zararın büyük bölümü önlenebilir görünüyor. En önemli karar inşaat başlamadan verilir; çünkü göç yollarından ve yuvalama alanlarından uzağa kurulan bir çiftlik çok daha az ölüme yol açar. Mevcut sahalarda, yarasaların en etkin olduğu az rüzgârlı gecelerde kanatları durdurmanın, yok denecek kadar az elektrik kaybı karşılığında yarasa ölümlerini kabaca yarı yarıya azalttığı gösterilmiştir. Küçük bir Norveç çalışmasında üç kanattan birini siyaha boyamak, belki kanatların görülmesini kolaylaştırdığı için, kuş ölümlerini yaklaşık yüzde yetmiş azalttı; ancak yöntemin yaygın biçimde önerilebilmesi için daha büyük denemeler gerekiyor. Bunların hiçbiri rüzgâr enerjisine karşı bir sav oluşturmaz. İklim değişikliği, türbinlerden çok daha fazla türü tehdit ediyor. Bu daha çok, türbinleri özenle kurmaktan yana bir savdır.",
      glossary: [["conservationist","doğa korumacı"],["collision","çarpışma"],["deceptive","yanıltıcı"],["breed","üremek"],["bird of prey","yırtıcı kuş"],["make up for","telafi etmek"],["modest","küçük, ölçülü"],["migration route","göç yolu"],["nesting site","yuvalama alanı"],["blade","kanat, pervane kanadı"],["negligible","yok denecek kadar az"],["amount to","anlamına gelmek"]],
      questions: [
        {
          id: "ex06-rd-4-1",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "The author contrasts the birds killed by cats with those killed by turbines in order to show that ----.",
          options: [
            "cat owners do more harm to nature than energy companies",
            "the danger that turbines pose to birds is purely imaginary",
            "small birds find turbines much easier to avoid than cats",
            "the estimates of bird deaths in the United States are too low",
            "the species affected may matter more than the total"
          ],
          answer: 4,
          why: "'Total numbers, however, can be deceptive' yargısını destekliyor: kediler hızlı üreyen yaygın kuşları, türbinler ise kayıpları telafi edemeyen yırtıcıları öldürüyor.",
          wrong: [
            "Kedilerin öldürdüğü sayı büyük olsa da yazar sayının yanıltıcı olduğunu vurguluyor; suçlama amacı yok.",
            "Yazar tehlikenin yırtıcı kuşlar için gerçek olduğunu söylüyor.",
            "Küçük kuşların kaçma becerisinden söz edilmiyor; kedilerin yaygın kuşları yakaladığı söyleniyor, o kadar.",
            "Tahminlerin düşük olduğu öne sürülmüyor.",
            ""
          ],
          tr: "Yazar, kedilerin öldürdüğü kuşları türbinlerin öldürdükleriyle ne göstermek için karşılaştırıyor? → Etkilenen türlerin toplam sayıdan daha önemli olabileceğini.",
          keywords: [["contrast","karşılaştırmak, zıtlığını göstermek"],["deceptive","yanıltıcı"],["species","tür"]],
          tip: "Karşılaştırmanın amacı çoğu zaman ondan önceki kısa genel yargıda yazılıdır; önce o cümleyi bul."
        },
        {
          id: "ex06-rd-4-2",
          type: "reading",
          topic: "reading",
          level: 1,
          stem: "According to the passage, the number of bats killed at existing wind farms can be lowered by ----.",
          options: [
            "moving the turbines closer to the bats' migration routes",
            "painting one of the three blades of each turbine black",
            "switching off all of the turbines throughout the autumn",
            "stopping the turbines when the wind is weak at night",
            "building new nesting sites at some distance from the farm"
          ],
          answer: 3,
          why: "Metin 'keeping the blades still on nights with little wind' uygulamasının yarasa ölümlerini kabaca yarıya indirdiğini söylüyor.",
          wrong: [
            "Göç yollarına yakınlık ölümleri artırır; metin uzağa kurulmasını öneriyor.",
            "Bu yöntem metinde yarasa değil, kuş ölümleriyle ilgili olarak anılıyor.",
            "Sonbahar göç dönemi olarak geçiyor; bütün mevsim kapatma önerilmiyor.",
            "",
            "Yeni yuvalama alanı yapmaktan söz edilmiyor; mevcut alanlardan uzak durmak öneriliyor."
          ],
          tr: "Parçaya göre mevcut rüzgâr çiftliklerinde ölen yarasa sayısı nasıl azaltılabilir? → Geceleri rüzgâr zayıfken türbinleri durdurarak.",
          keywords: [["existing","mevcut"],["blade","kanat"],["lower","azaltmak"]],
          tip: "Soruda geçen tür adını (bats) metinde tara; kuşlara ait bilgiyi yarasalara taşıyan seçeneğe dikkat et."
        },
        {
          id: "ex06-rd-4-3",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "What can be inferred about painting turbine blades black?",
          options: [
            "It works because birds are frightened by dark colours.",
            "Its early results are encouraging, but they are not yet conclusive.",
            "It has become standard practice at most wind farms.",
            "It lowers the amount of electricity that turbines produce.",
            "It has been abandoned because the study was badly planned."
          ],
          answer: 1,
          why: "Ölümler yüzde yetmiş azalmış (umut verici), ama çalışma 'small' ve 'larger trials are needed' deniyor (kesin değil).",
          wrong: [
            "Metin olası neden olarak korkuyu değil, kanatların daha kolay görülmesini veriyor.",
            "",
            "Yaygın biçimde önerilebilmesi için daha büyük denemeler gerektiği söyleniyor.",
            "Elektrik kaybı boyamayla değil, kanatları durdurmayla ilgili olarak geçiyor.",
            "Çalışmanın küçük olduğu söyleniyor; kötü tasarlandığı ya da yöntemin bırakıldığı değil."
          ],
          tr: "Türbin kanatlarını siyaha boyama hakkında ne çıkarılabilir? → İlk sonuçları umut verici, ancak henüz kesin değil.",
          keywords: [["encouraging","umut verici"],["conclusive","kesin, kanıtlayıcı"],["trial","deneme"]],
          tip: "'though larger trials are needed' gibi çekinceler, 'promising but not proven' türü seçeneklerin habercisidir."
        },
        {
          id: "ex06-rd-4-4",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "With which of the following statements would the author be most likely to agree?",
          options: [
            "No more wind farms should be built until bird deaths have stopped completely.",
            "Climate change is a smaller threat to wildlife than the spread of wind farms.",
            "Conservationists have no reason to worry about the effects of wind farms.",
            "Wind power should be expanded, provided that turbines are sited thoughtfully.",
            "Little can be done to protect birds once a wind farm has been constructed."
          ],
          answer: 3,
          why: "Son cümleler açık: anlatılanlar rüzgâr enerjisine karşı değil, 'an argument for building them with care'. Yer seçimi de 'the most important decision' olarak veriliyor.",
          wrong: [
            "Yazar 'None of this amounts to an argument against wind energy' diyor; bu koşul aşırıdır.",
            "Metin tersini söylüyor: iklim değişikliği çok daha fazla türü tehdit ediyor.",
            "Yazar yırtıcı kuşlar ve yarasalar için gerçek bir sorun olduğunu kabul ediyor.",
            "",
            "Mevcut sahalarda da işe yarayan önlemler sayılıyor."
          ],
          tr: "Yazar aşağıdaki ifadelerden hangisine büyük olasılıkla katılırdı? → Türbinlerin yeri özenle seçilmek koşuluyla rüzgâr enerjisi yaygınlaştırılmalıdır.",
          keywords: [["provided that","-mek koşuluyla"],["site","yerleştirmek, yer seçmek"],["expand","yaygınlaştırmak"]],
          tip: "'Yazar neye katılır?' sorusunda uç seçenekleri (no more, no reason, little can be done) ele; dengeli olanı son cümleyle doğrula."
        }
      ]
    },
    {
      id: "ex06-rd-5",
      exam: "ex06",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "When Time Began to Tick",
      field: "tarih",
      text: "Long before mechanical clocks existed, people measured time with sundials, burning candles and water. The most sophisticated water clocks of China and the Islamic world drove moving figures and astronomical displays, yet all of them depended on a steady flow that was difficult to maintain and, in cold climates, liable to freeze. The decisive step was taken in Europe towards the end of the thirteenth century, when an unknown craftsman devised a mechanism called an escapement, which released the force of a falling weight in small, regular steps. The ticking of a clock is the sound of this mechanism at work. The first such clocks were neither accurate nor intended for private use. Many had no dial at all; they simply struck a bell. Errors of fifteen minutes or more a day were common, so they had to be corrected regularly against a sundial. It was not until 1656, when the Dutch scientist Christiaan Huygens designed a clock regulated by a pendulum, that the daily error shrank to well under a minute. Historians have nevertheless argued that the crude early machines mattered at least as much as their precise successors. Before mechanical clocks spread, daylight had commonly been divided into twelve hours whatever the season, so that an hour was longer in summer than in winter. The new machines, which could hardly imitate this flexible system, encouraged the adoption of hours of equal length. Once the town bell announced the same hours to everyone, work could be measured, and paid for, by time rather than by task. The clock did not merely record the rhythm of urban life; it helped to create it.",
      tr: "Mekanik saatler ortaya çıkmadan çok önce insanlar zamanı güneş saatleri, yanan mumlar ve suyla ölçüyordu. Çin'in ve İslam dünyasının en gelişmiş su saatleri hareketli figürleri ve astronomik göstergeleri çalıştırıyordu; ancak hepsi, sürdürülmesi zor olan ve soğuk iklimlerde donabilen düzenli bir akışa bağlıydı. Belirleyici adım on üçüncü yüzyılın sonlarına doğru Avrupa'da, adı bilinmeyen bir zanaatkârın, düşen bir ağırlığın kuvvetini küçük ve düzenli adımlarla serbest bırakan ve eşapman denen bir mekanizma tasarlamasıyla atıldı. Bir saatin tik takları, bu mekanizmanın çalışırken çıkardığı sestir. Bu tür ilk saatler ne doğruydu ne de özel kullanım için tasarlanmıştı. Birçoğunun kadranı bile yoktu; yalnızca çan çalıyorlardı. Günde on beş dakika ya da daha fazla hata olağandı; bu yüzden düzenli olarak bir güneş saatine göre ayarlanmaları gerekiyordu. Günlük hata ancak 1656'da, Hollandalı bilim insanı Christiaan Huygens sarkaçla düzenlenen bir saat tasarladığında bir dakikanın epey altına indi. Yine de tarihçiler, ilkel ilk makinelerin en az daha hassas ardılları kadar önemli olduğunu savunmuştur. Mekanik saatler yayılmadan önce gündüz, mevsim ne olursa olsun genellikle on iki saate bölünüyordu; böylece bir saat yazın kışa göre daha uzun oluyordu. Bu esnek düzeni taklit etmesi pek mümkün olmayan yeni makineler, eşit uzunlukta saatlerin benimsenmesini teşvik etti. Kentin çanı herkese aynı saatleri duyurmaya başlayınca iş, yapılan göreve göre değil süreye göre ölçülebilir ve ücretlendirilebilir hâle geldi. Saat, kent yaşamının ritmini yalnızca kaydetmedi; onun yaratılmasına da yardımcı oldu.",
      glossary: [["sundial","güneş saati"],["sophisticated","gelişmiş"],["liable to","-meye yatkın"],["decisive","belirleyici"],["craftsman","zanaatkâr"],["devise","tasarlamak, icat etmek"],["dial","kadran"],["pendulum","sarkaç"],["crude","ilkel, kaba"],["successor","ardıl"],["adoption","benimseme"],["urban","kentsel"]],
      questions: [
        {
          id: "ex06-rd-5-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "Which of the following would be the best title for the passage?",
          options: [
            "The Water Clocks of China and the Islamic World and How They Worked",
            "Christiaan Huygens and the Search for a Perfectly Accurate Clock",
            "How the Mechanical Clock Emerged and Reshaped Daily Life",
            "Why Medieval Workers Resisted the Introduction of Town Clocks",
            "From the Sundial to the Wristwatch: Personal Timekeeping through the Ages"
          ],
          answer: 2,
          why: "Metnin ilk yarısı mekanik saatin doğuşunu, ikinci yarısı saat uzunluğu ve çalışma düzeni üzerindeki toplumsal etkisini anlatıyor; başlık ikisini de kapsar.",
          wrong: [
            "Su saatleri yalnızca giriş bölümünde anılıyor; çok dar.",
            "Huygens tek cümlede geçiyor; metnin odağı değil.",
            "",
            "İşçilerin direndiğine dair hiçbir bilgi yok.",
            "Kol saati ve kişisel kullanım işlenmiyor; ilk saatler özel kullanım için bile değildi."
          ],
          tr: "Parça için en iyi başlık hangisidir? → Mekanik Saat Nasıl Ortaya Çıktı ve Günlük Yaşamı Yeniden Biçimlendirdi.",
          keywords: [["emerge","ortaya çıkmak"],["reshape","yeniden biçimlendirmek"],["title","başlık"]],
          tip: "Başlık sorusunda metni iki yarıya böl; doğru başlık her iki yarıyı da kapsar, çeldirici yalnızca birini anlatır."
        },
        {
          id: "ex06-rd-5-2",
          type: "reading",
          topic: "reading",
          level: 1,
          stem: "According to the passage, one drawback of water clocks was that ----.",
          options: [
            "they were unable to operate any moving parts or displays",
            "it was hard to keep the water running at a constant rate",
            "they had to be reset every day with the help of a bell",
            "they were too expensive for anyone but rulers to own",
            "they worked only during the hours of bright daylight"
          ],
          answer: 1,
          why: "Metin, su saatlerinin 'a steady flow that was difficult to maintain' koşuluna bağlı olduğunu söylüyor.",
          wrong: [
            "En gelişmişleri hareketli figürleri ve göstergeleri çalıştırıyordu; çelişir.",
            "",
            "Çan ilk mekanik saatlerle ilgili; su saatleri için böyle bir bilgi yok.",
            "Maliyetten ve sahiplerinden söz edilmiyor.",
            "Bu, güneş saatinin özelliğidir; metin bunu su saatleri için söylemiyor."
          ],
          tr: "Parçaya göre su saatlerinin bir sakıncası ---- idi. → suyun sabit hızda akmasını sağlamanın zor olması.",
          keywords: [["drawback","sakınca"],["constant rate","sabit hız"],["maintain","sürdürmek"]],
          tip: "Detay sorusunda aynı cümledeki 'yet/but' sonrasına bak: olumlu özelliğin ardından sakınca gelir."
        },
        {
          id: "ex06-rd-5-3",
          type: "reading",
          topic: "context_meaning",
          level: 2,
          stem: "The word 'crude' in the passage is closest in meaning to ----.",
          options: [
            "unrefined",
            "offensive",
            "fragile",
            "massive",
            "natural"
          ],
          answer: 0,
          why: "'crude early machines', 'their precise successors' ile karşıtlık içinde veriliyor ve günlük hataları on beş dakikayı buluyor; 'crude' burada 'ilkel, gelişmemiş' demektir.",
          wrong: [
            "",
            "'crude' davranış ya da dil için 'kaba' anlamına gelebilir; burada makine niteleniyor.",
            "Makinelerin kolay kırıldığından söz edilmiyor; karşıtlık doğruluk üzerinedir.",
            "Büyüklük metinde konu edilmiyor; 'precise' karşıtı 'iri' değildir.",
            "'crude oil' gibi kullanımlar 'işlenmemiş' çağrışımı yapsa da makineler doğal olamaz."
          ],
          tr: "Parçadaki 'crude' sözcüğü anlamca en çok hangisine yakındır? → ilkel, gelişmemiş.",
          keywords: [["crude","ilkel, kaba"],["precise","hassas, kesin"],["refined","gelişmiş, inceltilmiş"]],
          tip: "Çok anlamlı sözcükte cümledeki karşıt sözcüğü bul (precise); doğru seçenek onun zıddıdır."
        },
        {
          id: "ex06-rd-5-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "It can be inferred from the passage that, before mechanical clocks spread, a European paid for an hour's work ----.",
          options: [
            "could check the exact time on the dial of the town clock",
            "would have received more money in winter than in summer",
            "had to begin work when the bell announced the equal hours",
            "would have worked longer in July than in December",
            "must have used a pendulum to measure the length of the task"
          ],
          answer: 3,
          why: "Gündüz her mevsimde on iki saate bölündüğü için bir saat yazın kışa göre daha uzundu; dolayısıyla Avrupa'da temmuzdaki bir saatlik iş aralıktakinden uzun sürerdi.",
          wrong: [
            "Mekanik saatler yaygınlaşmadan önce kent saati yoktu; ilk saatlerin çoğunda kadran da bulunmuyordu.",
            "Ücretin mevsime göre değiştiğine dair bilgi yok; değişen saatin uzunluğudur.",
            "Eşit saatler ve kent çanı mekanik saatlerle birlikte geldi; sıralama ters çevrilmiş.",
            "",
            "Sarkaçlı saat 1656'da, mekanik saatlerden çok sonra tasarlandı."
          ],
          tr: "Parçadan, mekanik saatler yayılmadan önce bir saatlik iş için ücret alan bir Avrupalının ---- çıkarılabilir. → temmuzda aralıktakinden daha uzun çalışmış olacağı.",
          keywords: [["divide into","-e bölmek"],["whatever the season","mevsim ne olursa olsun"],["length","uzunluk"]],
          tip: "Çıkarım sorusunda metindeki genel kuralı (saat yazın uzun) somut bir duruma uygula; seçenek kuralı yeni bir örnekle söyler."
        }
      ]
    }
  ]);
})(window.YDS_DATA);
