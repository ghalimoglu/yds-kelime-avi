// ex08.js — Tam deneme sınavı 8 (80 soru). Özgün içeriktir; gerçek ÖSYM sorusu değildir.
window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.exams = (D.exams || []).concat([{ id: "ex08", title: "Deneme 8" }]);

  D.questions = (D.questions || []).concat([
    {
      id: "ex08-voc-1",
      exam: "ex08",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 2,
      stem: "The treaty was written with deliberate ----, so that each of the rival delegations could interpret its key clauses in its own favour.",
      options: [
        "ambiguity",
        "precision",
        "sincerity",
        "urgency",
        "hostility"
      ],
      answer: 0,
      why: "Her tarafın maddeleri kendi lehine yorumlayabilmesi için metnin birden çok anlama açık olması gerekir: ambiguity (muğlaklık, çok anlamlılık).",
      wrong: [
        "",
        "'Kesinlik, netlik' farklı yorumlara yol bırakmaz; so that ile verilen amacın tam tersidir.",
        "'İçtenlik' bir maddenin farklı biçimlerde yorumlanmasını sağlamaz.",
        "'Aciliyet' metnin yazılma hızıyla ilgilidir; yorum serbestliği doğurmaz.",
        "'Düşmanlık' tarafları uzaklaştırırdı; maddelerin herkesin lehine yorumlanmasını açıklamaz."
      ],
      tr: "Antlaşma, rakip heyetlerin her biri temel maddeleri kendi lehine yorumlayabilsin diye kasıtlı bir muğlaklıkla yazılmıştı.",
      keywords: [
        ["ambiguity", "muğlaklık, belirsizlik"],
        ["deliberate", "kasıtlı"],
        ["delegation", "heyet"],
        ["clause", "(antlaşma) madde"]
      ],
      tip: "'So that' amacı verir: 'hangi özellik bu amaca hizmet eder?' diye sor."
    },
    {
      id: "ex08-voc-2",
      exam: "ex08",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 2,
      stem: "Protection against the disease was once thought to be lifelong, but in most patients it has proved to be rather ----, fading within two or three years.",
      options: [
        "transient",
        "robust",
        "inherent",
        "abundant",
        "hereditary"
      ],
      answer: 0,
      why: "'Lifelong' ile zıtlık (but) ve 'fading within two or three years' açıklaması kısa süreli anlamı ister: transient (geçici).",
      wrong: [
        "",
        "'Sağlam, güçlü' birkaç yılda kaybolan bir korumayı anlatamaz.",
        "'Doğasında var olan' süreyle ilgili değildir ve 'lifelong' ile zıtlık kurmaz.",
        "'Bol' miktar bildirir; burada korumanın süresi söz konusudur.",
        "'Kalıtsal' kökenle ilgilidir; 'birkaç yılda kaybolmak' ile açıklanamaz."
      ],
      tr: "Hastalığa karşı korumanın bir zamanlar ömür boyu sürdüğü düşünülüyordu; ancak çoğu hastada iki üç yıl içinde kaybolan, oldukça geçici bir koruma olduğu ortaya çıkmıştır.",
      keywords: [
        ["transient", "geçici, kısa süreli"],
        ["lifelong", "ömür boyu"],
        ["fade", "yavaşça kaybolmak"],
        ["prove to be", "olduğu ortaya çıkmak"]
      ],
      tip: "Virgülden sonraki -ing yapısı çoğu zaman boşluktaki sıfatın tanımını verir."
    },
    {
      id: "ex08-voc-3",
      exam: "ex08",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 2,
      stem: "For decades the manuscript was ---- attributed to a fourteenth-century monk, until chemical analysis of the ink proved that it was a modern forgery.",
      options: [
        "rightly",
        "erroneously",
        "conclusively",
        "indefinitely",
        "proportionally"
      ],
      answer: 1,
      why: "Mürekkep analizi metnin modern bir sahte olduğunu kanıtladığına göre önceki atıf yanlıştı: erroneously (hatalı biçimde).",
      wrong: [
        "'Haklı olarak' metnin sahte çıkmasıyla açıkça çelişir.",
        "",
        "'Kesin olarak kanıtlanmış biçimde' denseydi sonraki analizin bunu çürütmesi mümkün olmazdı.",
        "'Süresiz olarak' hem 'for decades ... until' ile hem de atıfta bulunma fiiliyle uyuşmaz.",
        "'Orantılı olarak' bir yazara atfetme eylemini niteleyemez."
      ],
      tr: "El yazması, mürekkebin kimyasal analizi onun modern bir sahte eser olduğunu kanıtlayana kadar onlarca yıl hatalı biçimde bir on dördüncü yüzyıl keşişine atfedilmişti.",
      keywords: [
        ["erroneously", "hatalı biçimde"],
        ["attribute to", "-e atfetmek"],
        ["forgery", "sahte eser"],
        ["manuscript", "el yazması"]
      ],
      tip: "Cümlenin ikinci yarısı ilk yargıyı çürütüyorsa zarf 'yanlışlıkla' yönünde olmalıdır."
    },
    {
      id: "ex08-voc-4",
      exam: "ex08",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 1,
      stem: "Cave markings made long before modern humans reached the region seriously ---- the view that Neanderthals were incapable of symbolic thought.",
      options: [
        "reinforce",
        "resemble",
        "undermine",
        "presuppose",
        "accompany"
      ],
      answer: 2,
      why: "Modern insandan önceki işaretler Neandertallerin sembolik düşünebildiğini gösterir; yani 'yapamazlardı' görüşünü zayıflatır: undermine.",
      wrong: [
        "'Pekiştirmek' kanıtın yönüne ters düşer; işaretler bu görüşü desteklemez.",
        "'Benzemek' işaretler ile bir görüş arasında kurulamaz.",
        "",
        "'Önceden varsaymak' olsaydı kanıt, çürüttüğü görüşe dayanmış olurdu.",
        "'Eşlik etmek' kanıt ile görüş arasındaki mantık ilişkisini vermez."
      ],
      tr: "Modern insanların bölgeye ulaşmasından çok önce yapılmış mağara işaretleri, Neandertallerin sembolik düşünceden yoksun olduğu görüşünü ciddi biçimde zayıflatmaktadır.",
      keywords: [
        ["undermine", "zayıflatmak, sarsmak"],
        ["incapable of", "-den yoksun, -i yapamayan"],
        ["symbolic", "sembolik"]
      ],
      tip: "Önce kanıtın görüşü destekleyip desteklemediğine karar ver, sonra fiili seç."
    },
    {
      id: "ex08-voc-5",
      exam: "ex08",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 3,
      stem: "Since no written description of the ruined fresco had survived, the restorers had to ---- its original colours from microscopic traces of pigment.",
      options: [
        "withhold",
        "dispute",
        "obscure",
        "infer",
        "exempt"
      ],
      answer: 3,
      why: "'infer X from Y' = Y'ye bakarak X'i çıkarmak. Yazılı tarif olmadığı için renkler pigment izlerinden çıkarsanmıştır.",
      wrong: [
        "'Vermemek, saklamak' restoratörlerin amacına ters; pigment izleri de saklamanın aracı olamaz.",
        "'Tartışmaya açmak, itiraz etmek' from + kanıt kalıbıyla kullanılmaz ve ortada itiraz edilecek bir tarif yoktur.",
        "'Belirsizleştirmek' restorasyonun amacının tersidir.",
        "",
        "'exempt ... from' 'muaf tutmak' demektir; renkler bir şeyden muaf tutulamaz."
      ],
      tr: "Harap olmuş freskin hiçbir yazılı tarifi günümüze ulaşmadığı için restoratörler özgün renklerini mikroskobik pigment izlerinden çıkarsamak zorunda kaldı.",
      keywords: [
        ["infer from", "-den çıkarsamak"],
        ["trace", "iz"],
        ["restorer", "restoratör"],
        ["survive", "günümüze ulaşmak"]
      ],
      tip: "Boşluktan sonraki edat ipucudur: infer/deduce + nesne + from + kanıt."
    },
    {
      id: "ex08-voc-6",
      exam: "ex08",
      type: "vocab_q",
      topic: "phrasal",
      level: 2,
      stem: "The archaeologists were forced to ---- the excavation when it emerged that the harbour lay beneath a restricted military zone.",
      options: [
        "bring about",
        "live up to",
        "take after",
        "make up for",
        "call off"
      ],
      answer: 4,
      why: "Alanın yasak askerî bölge altında olması kazıyı engeller; call off = iptal etmek.",
      wrong: [
        "'Yol açmak, meydana getirmek' engel karşısında yapılan bir şey değildir.",
        "'(Beklentiyi) karşılamak' excavation ile değil, expectations gibi isimlerle kullanılır.",
        "'(Aileden birine) benzemek' yalnızca kişiler arasında kullanılır.",
        "'Telafi etmek' eksiklik ya da kayıp ister; kazı telafi edilecek bir kayıp değildir.",
        ""
      ],
      tr: "Limanın yasak bir askerî bölgenin altında kaldığı ortaya çıkınca arkeologlar kazıyı iptal etmek zorunda kaldı.",
      keywords: [
        ["call off", "iptal etmek"],
        ["excavation", "kazı"],
        ["emerge", "ortaya çıkmak"],
        ["restricted", "yasak, kısıtlı"]
      ],
      tip: "Phrasal verb'i nesnesiyle birlikte düşün: call off a meeting / a strike / a search."
    },
    {
      id: "ex08-gr-1",
      exam: "ex08",
      type: "grammar_q",
      topic: "tenses",
      level: 3,
      stem: "By the time the comet ---- visible to the naked eye next spring, astronomers ---- it with telescopes for almost two years.",
      options: [
        "became / had been tracking",
        "becomes / will have been tracking",
        "will become / will be tracking",
        "becomes / have been tracking",
        "has become / tracked"
      ],
      answer: 1,
      why: "'By the time' yan cümlesinde gelecek için present simple; ana cümlede 'for almost two years' ile gelecekte tamamlanacak süreyi veren future perfect continuous gerekir.",
      wrong: [
        "'next spring' gelecek bildirir; geçmiş zaman çifti uymaz.",
        "",
        "Zaman yan cümlesinde will kullanılmaz; ayrıca 'for two years' o ana kadarki süreyi, yani perfect ister.",
        "İlk boşluk doğru; ancak present perfect continuous süreyi şimdiye bağlar, oysa ölçü noktası gelecek bahardır.",
        "İkinci boşluktaki past simple gelecekteki bir ana kadar süren eylemi veremez."
      ],
      tr: "Kuyruklu yıldız gelecek bahar çıplak gözle görünür hâle geldiğinde gökbilimciler onu neredeyse iki yıldır teleskoplarla izliyor olacaklar.",
      keywords: [
        ["by the time", "-diğinde, -e kadar"],
        ["comet", "kuyruklu yıldız"],
        ["naked eye", "çıplak göz"],
        ["track", "izlemek"]
      ],
      tip: "By the time + present → ana cümle will have V3 / will have been V-ing."
    },
    {
      id: "ex08-gr-2",
      exam: "ex08",
      type: "grammar_q",
      topic: "conditionals",
      level: 2,
      stem: "Had the engineers not reinforced the dam before the rainy season, the villages downstream ---- by last month's floods.",
      options: [
        "had been submerged",
        "will have been submerged",
        "would have been submerged",
        "would be submerging",
        "were submerged"
      ],
      answer: 2,
      why: "'Had + özne + V3' devrik üçüncü tip koşuldur; sonuç geçen ayla ilgili ve köyler eylemden etkilendiği için would have been V3 gerekir.",
      wrong: [
        "Koşulun sonuç cümlesinde would/could/might gerekir; past perfect sonuç bildirmez.",
        "Gelecekte tamamlanacak eylem anlatır; 'last month' ile uyuşmaz.",
        "",
        "Etken ve şimdiki zamana dönüktür; köyler suya gömen değil, gömülendir.",
        "Gerçekleşmiş bir olay anlatır; oysa baraj güçlendirildiği için köyler kurtulmuştur."
      ],
      tr: "Mühendisler yağmur mevsiminden önce barajı güçlendirmemiş olsaydı aşağıdaki köyler geçen ayki sellerde sular altında kalırdı.",
      keywords: [
        ["reinforce", "güçlendirmek"],
        ["downstream", "akıntı yönünde, aşağıda"],
        ["submerge", "su altında bırakmak"]
      ],
      tip: "Cümle başında 'Had + özne' görünce 'If ... had V3' diye oku."
    },
    {
      id: "ex08-gr-3",
      exam: "ex08",
      type: "grammar_q",
      topic: "modals",
      level: 2,
      stem: "The inscription ---- by the original builders of the temple, because it mentions a king who was born two centuries after their death.",
      options: [
        "cannot have been carved",
        "must have been carved",
        "might have been carved",
        "should have been carved",
        "used to be carved"
      ],
      answer: 0,
      why: "Kanıt, inşaatçıların yazıtı kazımış olmasını imkânsız kılıyor; geçmişe dönük olumsuz güçlü çıkarım cannot have V3 ile yapılır.",
      wrong: [
        "",
        "'Kesinlikle onlar kazımış olmalı' der; oysa iki yüzyıllık fark bunu dışlar.",
        "Olasılığı açık bırakır; verilen sebep ise olasılığı tamamen ortadan kaldırır.",
        "'Kazılmalıydı' (ama kazılmadı) diye yerine getirilmemiş bir gereklilik bildirir; sebep cümlesiyle bağ kurmaz.",
        "Geçmişteki alışkanlığı anlatır; tek bir yazıt defalarca kazınmaz."
      ],
      tr: "Yazıt tapınağın asıl inşaatçıları tarafından kazınmış olamaz, çünkü onların ölümünden iki yüzyıl sonra doğmuş bir kraldan söz etmektedir.",
      keywords: [
        ["inscription", "yazıt"],
        ["carve", "oymak, kazımak"],
        ["original", "asıl, ilk"]
      ],
      tip: "Çıkarım kipliklerinde kanıtın gücüne bak: imkânsız → cannot have V3, kesin → must have V3."
    },
    {
      id: "ex08-gr-4",
      exam: "ex08",
      type: "grammar_q",
      topic: "passive",
      level: 3,
      stem: "The ochre pigments on the cave walls are believed ---- over 60,000 years ago by hunter-gatherers who mixed the mineral with animal fat.",
      options: [
        "to be prepared",
        "to have prepared",
        "to have been prepared",
        "having been prepared",
        "that they were prepared"
      ],
      answer: 2,
      why: "'be believed' to-infinitive alır; hazırlama inanma anından önce gerçekleştiği (60,000 years ago) ve pigmentler eylemden etkilendiği için to have been V3 gerekir.",
      wrong: [
        "Eşzamanlı ya da gelecekteki eylem bildirir; '60,000 years ago' öncelik ister.",
        "Etken çatıdır; pigmentler hazırlayan değil hazırlanandır ('by hunter-gatherers').",
        "",
        "'be believed' yapısından sonra -ing değil to-infinitive gelir.",
        "'that' cümleciği 'It is believed that ...' kalıbında kullanılır; özne pigments iken kullanılamaz."
      ],
      tr: "Mağara duvarlarındaki aşı boyası pigmentlerinin 60.000 yıldan uzun bir süre önce, minerali hayvan yağıyla karıştıran avcı-toplayıcılar tarafından hazırlandığına inanılmaktadır.",
      keywords: [
        ["ochre", "aşı boyası"],
        ["pigment", "boyar madde"],
        ["hunter-gatherer", "avcı-toplayıcı"],
        ["be believed to", "-diğine inanılmak"]
      ],
      tip: "Reporting passive'de eylem daha eskiyse 'to have V3', eski ve edilgense 'to have been V3'."
    },
    {
      id: "ex08-gr-5",
      exam: "ex08",
      type: "grammar_q",
      topic: "relatives",
      level: 1,
      stem: "The sociologists interviewed forty migrants, ---- had arrived in the country before the age of ten.",
      options: [
        "most of them",
        "most of whom",
        "most of which",
        "who most of",
        "most of whose"
      ],
      answer: 1,
      why: "Virgülden sonra kişileri niteleyen ve miktar bildiren relative clause gerekir: quantifier + of + whom.",
      wrong: [
        "Bağlaç olmadan ikinci bir tam cümle başlatır; iki cümle yalnızca virgülle bağlanamaz.",
        "",
        "'which' insan dışındaki varlıklar içindir; migrants kişidir.",
        "Sözcük dizilişi yanlıştır; miktar ifadesi zamirden önce gelir.",
        "'whose' sahiplik bildirir ve ardından isim ister; burada fiil geliyor."
      ],
      tr: "Sosyologlar, çoğu ülkeye on yaşından önce gelmiş olan kırk göçmenle görüştü.",
      keywords: [
        ["migrant", "göçmen"],
        ["interview", "görüşme yapmak"],
        ["most of whom", "ki onların çoğu"]
      ],
      tip: "Virgül + miktar + of: kişi → whom, nesne → which; 'them' yeni cümle açar."
    },
    {
      id: "ex08-gr-6",
      exam: "ex08",
      type: "grammar_q",
      topic: "conjunctions",
      level: 2,
      stem: "The space probe's antenna was fitted with a second motor ---- the main one failed on the long journey to Saturn.",
      options: [
        "so that",
        "unless",
        "whereas",
        "as though",
        "in case"
      ],
      answer: 4,
      why: "Yedek motor, olası bir arızaya karşı önlem olarak takılmıştır; önlem anlamını in case (-mesi ihtimaline karşı) verir.",
      wrong: [
        "Amaç bildirir; motorun arızalanması istenen bir amaç olamaz.",
        "'Arızalanmadıkça takıldı' anlamı verir; motor yolculuktan önce takıldığı için mantıksızdır.",
        "İki durum arasında karşıtlık kurar; burada karşılaştırma değil önlem vardır.",
        "'-mış gibi' benzetme yapar; motorun takılmasını açıklamaz.",
        ""
      ],
      tr: "Uzay sondasının antenine, Satürn'e giden uzun yolculukta ana motorun arızalanması ihtimaline karşı ikinci bir motor takılmıştı.",
      keywords: [
        ["in case", "-mesi ihtimaline karşı"],
        ["be fitted with", "ile donatılmak"],
        ["probe", "uzay sondası"]
      ],
      tip: "Önlem + olası sorun = in case; istenen sonuç = so that."
    },
    {
      id: "ex08-gr-7",
      exam: "ex08",
      type: "grammar_q",
      topic: "prepositions",
      level: 1,
      stem: "The success of the reform depended ---- the willingness of local officials to cooperate ---- communities that had long distrusted them.",
      options: [
        "on / to",
        "from / with",
        "to / for",
        "in / at",
        "on / with"
      ],
      answer: 4,
      why: "'depend on' (-e bağlı olmak) ve 'cooperate with' (ile iş birliği yapmak) sabit kalıplardır.",
      wrong: [
        "İlk edat doğru; ancak cooperate kişiyle birlikte to değil with alır.",
        "İkinci edat doğru; ancak depend, from ile kullanılmaz.",
        "Ne 'depend to' ne de 'cooperate for communities' istenen anlamı verir.",
        "Her iki edat da bu fiillerle kalıp oluşturmaz.",
        ""
      ],
      tr: "Reformun başarısı, yerel yetkililerin kendilerine uzun süredir güvenmeyen topluluklarla iş birliği yapma istekliliğine bağlıydı.",
      keywords: [
        ["depend on", "-e bağlı olmak"],
        ["cooperate with", "ile iş birliği yapmak"],
        ["willingness", "isteklilik"],
        ["distrust", "güvenmemek"]
      ],
      tip: "İki boşluklu sorularda önce emin olduğun boşlukla ele, sonra diğerini kontrol et."
    },
    {
      id: "ex08-gr-8",
      exam: "ex08",
      type: "grammar_q",
      topic: "gerund_inf",
      level: 3,
      stem: "Faced with mounting evidence, the manufacturer finally admitted ---- the safety warnings issued by its own engineers.",
      options: [
        "to ignore",
        "to have ignored",
        "being ignored",
        "having ignored",
        "ignore"
      ],
      answer: 3,
      why: "'admit' fiili gerund alır; itiraf edilen eylem daha önce olduğu için perfect gerund (having ignored) uygundur.",
      wrong: [
        "'admit' doğrudan to-infinitive almaz.",
        "Perfect infinitive de olsa 'admit' mastar almaz; bu yapı claim/seem gibi fiillerle kurulur.",
        "Edilgendir ve ardından nesne (the safety warnings) alamaz; ayrıca göz ardı eden üreticidir.",
        "",
        "Çekimsiz yalın fiil 'admit'ten sonra gelemez."
      ],
      tr: "Artan kanıtlarla karşı karşıya kalan üretici, kendi mühendislerinin yaptığı güvenlik uyarılarını göz ardı ettiğini sonunda kabul etti.",
      keywords: [
        ["admit", "itiraf etmek, kabul etmek"],
        ["mounting", "giderek artan"],
        ["issue a warning", "uyarı yapmak"]
      ],
      tip: "admit, deny, avoid, consider, risk + V-ing; eylem öncekiyse having V3 da olur."
    },
    {
      id: "ex08-gr-9",
      exam: "ex08",
      type: "grammar_q",
      topic: "participles",
      level: 2,
      stem: "---- beneath the Arctic ice for nearly a century, the crew's diaries were found to be in astonishingly good condition.",
      options: [
        "Having trapped",
        "Trapping",
        "To be trapped",
        "To have trapped",
        "Having been trapped"
      ],
      answer: 4,
      why: "Kısaltılan cümlenin öznesi 'diaries'tir; günlükler buzun altında kalan taraf olduğu için edilgen, süreç bulunmadan önce geçtiği için perfect participle gerekir.",
      wrong: [
        "Etkendir; günlükler bir şeyi hapsetmiş gibi olur ve nesne eksik kalır.",
        "Etken present participle; hem çatı hem öncelik ilişkisi bozulur.",
        "Amaç ya da gelecek bildirir; 'for nearly a century' geçmiş bir süreyi anlatır.",
        "Hem mastardır (ortaç değil) hem de etkendir; günlüklerin durumunu niteleyemez.",
        ""
      ],
      tr: "Mürettebatın, neredeyse bir yüzyıl boyunca Arktik buzunun altında sıkışıp kalmış olan günlükleri şaşırtıcı derecede iyi durumda bulundu.",
      keywords: [
        ["trap", "hapsetmek, sıkıştırmak"],
        ["crew", "mürettebat"],
        ["diary", "günlük"],
        ["astonishingly", "şaşırtıcı derecede"]
      ],
      tip: "Ortacın öznesi virgülden sonraki isimdir: önce onu bul, sonra etken/edilgen kararı ver."
    },
    {
      id: "ex08-gr-10",
      exam: "ex08",
      type: "grammar_q",
      topic: "pronouns_quant",
      level: 3,
      stem: "There is ---- evidence that the supplement improves memory; in fact, ---- of the trials conducted so far has produced a convincing result.",
      options: [
        "few / none",
        "little / none",
        "much / any",
        "a few / neither",
        "no / every"
      ],
      answer: 1,
      why: "'evidence' sayılamaz ve anlam olumsuz (yok denecek kadar az) olduğundan little; ikinci kısımda 'in fact' bunu güçlendirir: none of the trials (hiçbiri).",
      wrong: [
        "'few' sayılabilir çoğul isimlerle kullanılır; evidence sayılamaz.",
        "",
        "'any of' olumlu cümlede bu biçimde özne olamaz; 'much' da ikinci cümlenin olumsuz vurgusuna uymaz.",
        "'a few' sayılamayan evidence ile kullanılmaz; neither de yalnızca iki şey için geçerlidir.",
        "'every' doğrudan 'of' ile kullanılmaz (every one of gerekir)."
      ],
      tr: "Takviyenin belleği geliştirdiğine dair çok az kanıt vardır; hatta şimdiye kadar yapılan denemelerin hiçbiri ikna edici bir sonuç vermemiştir.",
      keywords: [
        ["little", "çok az (yok denecek kadar)"],
        ["none of", "-in hiçbiri"],
        ["trial", "deneme, klinik çalışma"],
        ["supplement", "takviye"]
      ],
      tip: "Miktar sorularında önce ismin sayılabilirliğine, sonra cümlenin olumlu/olumsuz yönüne bak."
    },
    {
      id: "ex08-sen-1",
      exam: "ex08",
      type: "sentence",
      topic: "sentence",
      level: 1,
      stem: "Unlike most metals, which are solid at room temperature, ----.",
      options: [
        "mercury remains liquid even well below the freezing point of water",
        "scientists did not understand why mercury flows so easily",
        "iron is solid and can be shaped only after it has been heated",
        "the use of mercury in thermometers has largely been abandoned",
        "there are strict international rules on how mercury is transported"
      ],
      answer: 0,
      why: "'Unlike most metals' ile başlayan cümlenin öznesi de bir metal olmalı ve verilen özellikte (katılık) farklı olmalıdır: cıva sıvıdır.",
      wrong: [
        "",
        "Metaller ile bilim insanları karşılaştırılmış olur; karşılaştırma ögeleri aynı türden değildir.",
        "Demir de katıdır; 'unlike' ile gereken fark ortaya çıkmaz.",
        "Özne bir metal değil 'kullanım'dır; metallerle kıyaslanamaz.",
        "'there are' yapısı karşılaştırılacak bir metal öznesi sunmaz."
      ],
      tr: "Oda sıcaklığında katı olan çoğu metalin aksine cıva, suyun donma noktasının epey altında bile sıvı kalır.",
      keywords: [
        ["unlike", "-in aksine"],
        ["mercury", "cıva"],
        ["solid", "katı"],
        ["freezing point", "donma noktası"]
      ],
      tip: "Unlike X, ... kalıbında virgülden sonraki özne X ile aynı türden ama farklı özellikte olmalıdır."
    },
    {
      id: "ex08-sen-2",
      exam: "ex08",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "So little was known about the ocean depths in the early nineteenth century ----.",
      options: [
        "than any naturalist had been able to describe before",
        "that submarines explore them today on a regular basis",
        "as many naturalists assumed that they were lifeless",
        "in order that naturalists could describe them as lifeless",
        "that many naturalists assumed nothing could live there"
      ],
      answer: 4,
      why: "Cümle 'So little ... that' (o kadar az ... ki) sonuç kalıbıyla başlıyor; bilgi azlığının sonucu yanlış bir varsayımdır.",
      wrong: [
        "'than' karşılaştırma derecesi ister; cümlede 'so' vardır.",
        "Yapı uygundur ama bugünkü keşifler on dokuzuncu yüzyıldaki bilgi azlığının sonucu değildir.",
        "'so little ... as' sonuç bildiren bir kalıp değildir; that gerekir.",
        "Amaç bildirir; bilgi azlığı bir amaçla yaratılmış olamaz.",
        ""
      ],
      tr: "On dokuzuncu yüzyılın başlarında okyanusun derinlikleri hakkında o kadar az şey biliniyordu ki birçok doğa bilimci orada hiçbir şeyin yaşayamayacağını varsayıyordu.",
      keywords: [
        ["so ... that", "o kadar ... ki"],
        ["depths", "derinlikler"],
        ["naturalist", "doğa bilimci"],
        ["assume", "varsaymak"]
      ],
      tip: "Cümle başında 'So + sıfat/zarf + yardımcı fiil' görünce hemen that + sonuç ara."
    },
    {
      id: "ex08-sen-3",
      exam: "ex08",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "----, the orchestra's management decided to freeze ticket prices for another season.",
      options: [
        "Since rising costs had left it no choice but to charge more",
        "By the time audiences begin to return to the concert hall",
        "Unless audiences had complained about the cost of attending",
        "Although production costs had risen sharply",
        "Just as the musicians will be demanding higher wages"
      ],
      answer: 3,
      why: "Maliyet artışı normalde zam beklentisi yaratır; fiyatları dondurmak bu beklentiye ters düştüğü için although gerekir ve past perfect kararla uyumludur.",
      wrong: [
        "Daha fazla ücret almak zorunda kalan yönetim fiyat donduramaz; sebep sonuçla çelişir.",
        "Present simple gelecek anlatır; 'decided' geçmişiyle uyuşmaz.",
        "'Şikâyet etmemiş olsaydı' koşulu 'decided' ile değil would have V3 ile kurulur.",
        "",
        "Gelecek zaman, geçmişte alınmış kararla uyumsuzdur."
      ],
      tr: "Yapım maliyetleri hızla artmış olsa da orkestranın yönetimi bilet fiyatlarını bir sezon daha dondurmaya karar verdi.",
      keywords: [
        ["freeze prices", "fiyatları dondurmak"],
        ["production costs", "yapım maliyetleri"],
        ["management", "yönetim"]
      ],
      tip: "Önce ana cümlenin zamanıyla ele, sonra 'bu bilgi kararı destekliyor mu, ona ters mi?' diye sor."
    },
    {
      id: "ex08-sen-4",
      exam: "ex08",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "In many countries, senior judges are appointed for life ----.",
      options: [
        "so that they were able to resist the pressure of the politicians of the day",
        "for fear that they should be independent of the government",
        "so that they can reach decisions without fear of losing their posts",
        "as if they will no longer be influenced by political pressure",
        "unless they had been put under pressure by political parties"
      ],
      answer: 2,
      why: "Ömür boyu atamanın amacı bağımsız karar verebilmeleridir; so that + can geniş zamanla uyumlu biçimde amaç bildirir.",
      wrong: [
        "Ana cümle geniş zamanda olduğundan 'were able to' zaman uyumunu bozar.",
        "'Bağımsız olurlar korkusuyla' der; ömür boyu atama tam da bağımsızlığı sağlar.",
        "",
        "'as if' gerçek olmayan bir benzetme kurar ('sanki etkilenmeyeceklermiş gibi'); atamanın amacını bildirmez.",
        "'Unless' ile past perfect, geniş zamanlı ana cümleyle uyuşmaz; anlam da mantıksızdır."
      ],
      tr: "Birçok ülkede üst düzey yargıçlar, görevlerini kaybetme korkusu olmadan karar verebilsinler diye ömür boyu atanır.",
      keywords: [
        ["appoint", "atamak"],
        ["reach a decision", "karara varmak"],
        ["post", "görev, makam"],
        ["for fear that", "-mesinden korkarak"]
      ],
      tip: "so that + can/will (şimdi-geniş), so that + could/would (geçmiş): ana cümlenin zamanını izle."
    },
    {
      id: "ex08-sen-5",
      exam: "ex08",
      type: "sentence",
      topic: "sentence",
      level: 3,
      stem: "Not until the satellite images had been compared with maps from the 1950s ----.",
      options: [
        "geographers realised how far the lake had retreated",
        "do geographers realise how far the lake has retreated",
        "did geographers realise how far the lake had retreated",
        "that geographers realised how far the lake had retreated",
        "had the lake retreated much further than was expected"
      ],
      answer: 2,
      why: "Cümle başındaki 'Not until ...' ana cümlede devrik yapı ister; past perfect (had been compared) sonrası olay past simple ile verilir: did ... realise.",
      wrong: [
        "Anlam uygun ama 'Not until' başta olduğunda ana cümle devrik olmalıdır.",
        "Devriklik var; ancak present simple 'had been compared' ile uyuşmaz.",
        "",
        "'that' yalnızca 'It was not until ... that' kalıbında gelir; burada 'It was' yok.",
        "Göl, haritalar karşılaştırıldığı için çekilmiş gibi olur; karşılaştırma gölün çekilmesini belirleyemez."
      ],
      tr: "Coğrafyacılar gölün ne kadar çekildiğini ancak uydu görüntüleri 1950'lerden kalma haritalarla karşılaştırıldıktan sonra fark etti.",
      keywords: [
        ["not until", "ancak -dikten sonra"],
        ["retreat", "geri çekilmek"],
        ["satellite image", "uydu görüntüsü"]
      ],
      tip: "Not until / Only when başta: yan cümle düz, ANA cümle devriktir."
    },
    {
      id: "ex08-sen-6",
      exam: "ex08",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "The more precisely a clock can measure time, ----.",
      options: [
        "navigation systems become far more accurate than they were in the past",
        "the most accurate navigation systems are relying on it",
        "as accurate as the navigation systems that rely on it",
        "the more accurate the navigation systems relying on it become",
        "the less useful it is for systems that calculate position"
      ],
      answer: 3,
      why: "'The more ..., the more ...' kalıbının ikinci yarısı da the + karşılaştırma derecesiyle başlar; hassas saat daha doğru konumlama sağlar.",
      wrong: [
        "Kalıbın ikinci yarısı 'the + comparative' ile başlamalıdır.",
        "Üstünlük derecesi (the most) bu paralel kalıbı tamamlamaz.",
        "'as ... as' eşitlik kalıbıdır ve burada yüklem de yoktur.",
        "",
        "Yapı doğrudur; ancak hassasiyetin artması saati konum hesaplamada daha yararsız kılmaz."
      ],
      tr: "Bir saat zamanı ne kadar hassas ölçebilirse ona dayanan navigasyon sistemleri de o kadar doğru sonuç verir.",
      keywords: [
        ["precisely", "hassas biçimde"],
        ["accurate", "doğru, isabetli"],
        ["rely on", "-e dayanmak"],
        ["navigation", "yön bulma"]
      ],
      tip: "The + comparative ..., the + comparative ...: iki yarıyı da biçim ve mantık yönünden denetle."
    },
    {
      id: "ex08-sen-7",
      exam: "ex08",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "Desert locusts normally avoid one another; ----.",
      options: [
        "therefore, they prefer to spend most of their adult lives in large, dense groups",
        "similarly, they are strongly attracted to each other's scent",
        "for example, a single swarm can destroy the crops of a region",
        "otherwise, they would live alone for most of their adult lives",
        "once they are crowded together, however, they begin to move as a swarm"
      ],
      answer: 4,
      why: "'normally' kural dışı bir durumun geleceğini sezdirir; kalabalıklaşınca davranışın tersine dönmesi however ile verilen zıtlıktır.",
      wrong: [
        "Birbirinden kaçınmanın sonucu gruplar hâlinde yaşamak olamaz; çelişkilidir.",
        "Çekilmek, kaçınmaya benzer bir davranış değil, onun tersidir.",
        "Ürünlerin yok edilmesi, birbirinden kaçınmanın örneği değildir.",
        "'Kaçınmasalardı yalnız yaşarlardı' anlamı çıkar; mantık tersine döner.",
        ""
      ],
      tr: "Çöl çekirgeleri normalde birbirlerinden kaçınır; ancak bir kez bir araya sıkıştıklarında sürü hâlinde hareket etmeye başlarlar.",
      keywords: [
        ["locust", "çekirge"],
        ["avoid", "kaçınmak"],
        ["swarm", "(böcek) sürüsü"],
        ["crowd together", "sıkışmak, toplanmak"]
      ],
      tip: "normally / usually / at first gibi sözcükler çoğu kez ardından bir istisna geleceğini haber verir."
    },
    {
      id: "ex08-sen-8",
      exam: "ex08",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "Although the wreck of the merchant ship was located decades ago, it remains unclear ----.",
      options: [
        "where on the seabed it is lying",
        "whether did it sink in a storm",
        "why it sank in such calm weather",
        "what it sank in such calm weather",
        "because of it sank in calm weather"
      ],
      answer: 2,
      why: "'it remains unclear' bir isim cümleciği ister; batığın yeri bilindiğine göre bilinmeyen, batma sebebidir. Wh- cümleciği düz sözdizimi kullanır.",
      wrong: [
        "Batığın yeri bulunmuş; verilen bilgiyle çelişir.",
        "İsim cümleciğinde soru dizilişi (did it sink) kullanılmaz.",
        "",
        "'what' cümlecikte özne/nesne boşluğu ister; sank burada nesne almaz.",
        "'because of' ardından isim alır; ayrıca unclear'ın gerektirdiği isim cümleciğini kurmaz."
      ],
      tr: "Ticaret gemisinin batığının yeri onlarca yıl önce saptanmış olsa da geminin böylesine sakin bir havada neden battığı hâlâ belirsizdir.",
      keywords: [
        ["wreck", "batık, enkaz"],
        ["locate", "yerini saptamak"],
        ["remain unclear", "belirsiz kalmak"],
        ["merchant ship", "ticaret gemisi"]
      ],
      tip: "unclear / unknown / uncertain + wh- cümleciği: düz diziliş (özne + fiil) kullan."
    },
    {
      id: "ex08-sen-9",
      exam: "ex08",
      type: "sentence",
      topic: "sentence",
      level: 3,
      stem: "Having grown up in a family of weavers, ----.",
      options: [
        "the designer's knowledge of traditional fabrics was unusually deep",
        "the designer had an unusually deep knowledge of traditional fabrics",
        "traditional fabrics had always been familiar to the designer",
        "recognising traditional fabrics had never been difficult for the designer",
        "there were very few traditional fabrics that the designer did not recognise"
      ],
      answer: 1,
      why: "'Having grown up' ortacının öznesi ana cümlenin öznesiyle aynı olmalıdır; dokumacı bir ailede büyüyen yalnızca tasarımcı olabilir.",
      wrong: [
        "Özne 'knowledge'dır; bilgi bir ailede büyüyemez (sarkan ortaç).",
        "",
        "Özne 'fabrics'tir; kumaşlar bir ailede büyümüş gibi olur.",
        "Özne 'recognising traditional fabrics' eylemidir; bir eylem bir ailede büyüyemez.",
        "'there were' yapısı ortaca kişi öznesi sağlamaz."
      ],
      tr: "Dokumacı bir ailede büyüyen tasarımcının geleneksel kumaşlar hakkında olağanüstü derin bir bilgisi vardı.",
      keywords: [
        ["weaver", "dokumacı"],
        ["fabric", "kumaş"],
        ["unusually", "alışılmadık ölçüde"]
      ],
      tip: "Baştaki V-ing / Having V3 için sor: 'Bunu kim yaptı?' Yanıt virgülden hemen sonraki özne olmalı."
    },
    {
      id: "ex08-sen-10",
      exam: "ex08",
      type: "sentence",
      topic: "sentence",
      level: 1,
      stem: "Provided that the reserve's rangers continue to receive adequate funding, ----.",
      options: [
        "the rhinoceros population would have recovered many years ago",
        "poachers had been driven out of the area by the local authorities",
        "a number of rhinoceroses were brought in from a nearby country",
        "the rhinoceros will probably have disappeared by the end of the decade",
        "the rhinoceros population is likely to recover within a decade"
      ],
      answer: 4,
      why: "'Provided that + present' gerçekleşebilir bir koşuldur; sonuç gelecek anlamı taşımalıdır: is likely to recover. Mantık da olumludur.",
      wrong: [
        "Would have V3 geçmişte gerçekleşmemiş durum içindir; 'continue' ile uyuşmaz.",
        "Past perfect, geleceğe dönük koşulun sonucu olamaz.",
        "Geçmişte bitmiş bir olay, gelecekteki finansmana bağlanamaz.",
        "Yeterli finansmanın sürmesi yok oluşu değil iyileşmeyi getirir; mantık terstir.",
        ""
      ],
      tr: "Koruma alanının korucuları yeterli finansman almaya devam ettiği takdirde gergedan nüfusunun on yıl içinde toparlanması muhtemeldir.",
      keywords: [
        ["provided that", "-mesi koşuluyla"],
        ["reserve", "koruma alanı"],
        ["ranger", "korucu"],
        ["adequate", "yeterli"],
        ["recover", "toparlanmak"]
      ],
      tip: "provided that / as long as + present → sonuçta will, be likely to, can."
    },
    {
      id: "ex08-et-1",
      exam: "ex08",
      type: "en_tr",
      topic: "en_tr",
      level: 2,
      stem: "Although the convention was signed by more than a hundred countries, several of the states that had insisted on it most strongly have yet to ratify it.",
      options: [
        "Sözleşme yüzden fazla ülke tarafından imzalanmış olsa da onda en güçlü biçimde ısrar etmiş olan devletlerin hiçbiri onu henüz onaylamamıştır.",
        "Sözleşme yüzden fazla ülke tarafından imzalandığı için onda en güçlü biçimde ısrar etmiş olan devletlerden birkaçı da onu sonunda onaylamıştır.",
        "Sözleşme yüzden fazla ülke tarafından imzalanmış olsa da onda en güçlü biçimde ısrar etmiş olan devletlerden birkaçı onu henüz onaylamamıştır.",
        "Sözleşme yüzden fazla ülke tarafından imzalanmış olsa da ona en güçlü biçimde karşı çıkmış olan devletlerden birkaçı onu henüz onaylamamıştır.",
        "Sözleşme, onda en güçlü biçimde ısrar etmiş olan yüzden fazla ülke tarafından imzalanmış olsa da devletlerden birkaçı onu henüz onaylamamıştır."
      ],
      answer: 2,
      why: "'have yet to ratify' = henüz onaylamamıştır; 'several of the states that had insisted on it most strongly' = en güçlü biçimde ısrar etmiş devletlerden birkaçı; although = -sa da.",
      wrong: [
        "'several of' (birkaçı) 'hiçbiri' olmuş; miktar değişmiş.",
        "Although sebep bağlacına dönüşmüş, 'have yet to' da olumluya çevrilmiş.",
        "",
        "'insisted on' (ısrar etmek) 'karşı çıkmak' olarak ters çevrilmiş.",
        "Relative clause yanlış isme bağlanmış; ısrar edenler imzacı yüz ülke değil, onaylamayan birkaç devlettir."
      ],
      tr: "Sözleşme yüzden fazla ülke tarafından imzalanmış olsa da onda en güçlü biçimde ısrar etmiş olan devletlerden birkaçı onu henüz onaylamamıştır.",
      keywords: [
        ["convention", "sözleşme"],
        ["insist on", "-de ısrar etmek"],
        ["have yet to", "henüz -memiş olmak"],
        ["ratify", "(resmen) onaylamak"]
      ],
      tip: "'have yet to V' olumsuz sözcük içermez ama anlamı olumsuzdur: henüz -medi."
    },
    {
      id: "ex08-et-2",
      exam: "ex08",
      type: "en_tr",
      topic: "en_tr",
      level: 3,
      stem: "What distinguishes crows from most other birds is not so much the size of their brains as the density of the nerve cells packed into them.",
      options: [
        "Kargaları diğer kuşların çoğundan ayıran şey, beyinlerine sıkışmış sinir hücrelerinin yoğunluğundan çok, beyinlerinin büyüklüğüdür.",
        "Kargaları diğer kuşların çoğundan ayıran şey, hem beyinlerinin büyüklüğü hem de beyinlerine sıkışmış sinir hücrelerinin yoğunluğudur.",
        "Kargaları diğer bütün kuşlardan ayıran şey, beyinlerinin büyüklüğünden çok, beyinlerine sıkışmış sinir hücrelerinin yoğunluğudur.",
        "Kargaları diğer kuşların çoğundan ayıran şey, beyinlerinin büyüklüğünden çok, beyinlerine sıkışmış sinir hücrelerinin yoğunluğudur.",
        "Kargaları diğer kuşların çoğundan ayıran şey, beyinlerinin büyüklüğünden çok, beyinlerine sıkışmış sinir hücrelerinin çeşitliliğidir."
      ],
      answer: 3,
      why: "'not so much X as Y' = X'ten çok Y; vurgu yoğunluktadır. 'What distinguishes ...' = ayıran şey; 'most other birds' = diğer kuşların çoğu.",
      wrong: [
        "'not so much X as Y' ters çevrilmiş; vurgu büyüklüğe kaymış.",
        "'not so much ... as' eşit ağırlıklı 'hem ... hem de' olmuş.",
        "'most other birds' (çoğu) 'bütün kuşlar' olarak genellenmiş.",
        "",
        "'density' (yoğunluk) 'çeşitlilik' olarak çevrilmiş."
      ],
      tr: "Kargaları diğer kuşların çoğundan ayıran şey, beyinlerinin büyüklüğünden çok, beyinlerine sıkışmış sinir hücrelerinin yoğunluğudur.",
      keywords: [
        ["distinguish from", "-den ayırmak"],
        ["not so much X as Y", "X'ten çok Y"],
        ["density", "yoğunluk"],
        ["nerve cell", "sinir hücresi"]
      ],
      tip: "'not so much X as Y' kalıbında asıl vurgu as'ten sonraki ögededir (Y)."
    },
    {
      id: "ex08-et-3",
      exam: "ex08",
      type: "en_tr",
      topic: "en_tr",
      level: 2,
      stem: "Had the museum not digitised its archive the previous year, most of the documents destroyed in the fire would have been lost forever.",
      options: [
        "Müze bir önceki yıl arşivini dijital ortama aktarmadığı için yangında yok olan belgelerin çoğu sonsuza dek kaybedilmiştir.",
        "Müze bir önceki yıl arşivini dijital ortama aktarmış olsaydı yangında yok olan belgelerin çoğu sonsuza dek kaybedilmiş olmazdı.",
        "Müze bir önceki yıl arşivini dijital ortama aktarmamış olsaydı arşivdeki belgelerin tümü yangında yok olurdu.",
        "Müze bir önceki yıl arşivini dijital ortama aktarmasaydı bile yangında yok olan belgelerin çoğu sonsuza dek kaybedilmiş olmazdı.",
        "Müze bir önceki yıl arşivini dijital ortama aktarmamış olsaydı yangında yok olan belgelerin çoğu sonsuza dek kaybedilmiş olurdu."
      ],
      answer: 4,
      why: "'Had ... not V3' = -mamış olsaydı; 'would have been lost' = kaybedilmiş olurdu; 'most of the documents destroyed in the fire' = yangında yok olan belgelerin çoğu.",
      wrong: [
        "Gerçek dışı koşul gerçek sebebe çevrilmiş; oysa arşiv aktarılmıştır.",
        "Olumsuzluklar yer değiştirmiş; cümle arşivin aktarılmadığını ve belgelerin kaybedildiğini söyler hâle gelmiş.",
        "'most of' (çoğu) 'tümü' olmuş; belgelerin yangında zaten yok olduğu bilgisi de yitmiş.",
        "'even if' anlamı eklenmiş ve sonuç olumsuz yapılmış.",
        ""
      ],
      tr: "Müze bir önceki yıl arşivini dijital ortama aktarmamış olsaydı yangında yok olan belgelerin çoğu sonsuza dek kaybedilmiş olurdu.",
      keywords: [
        ["digitise", "dijital ortama aktarmak"],
        ["previous", "önceki"],
        ["destroy", "yok etmek"],
        ["forever", "sonsuza dek"]
      ],
      tip: "Devrik 'Had S not V3' koşulunda gerçek durum tersidir: müze arşivi aktarmıştı."
    },
    {
      id: "ex08-te-1",
      exam: "ex08",
      type: "tr_en",
      topic: "tr_en",
      level: 2,
      stem: "Restoratörler, tablonun altına gizlenmiş ikinci bir portre keşfettiklerinde yüzeyi temizlemeyi neredeyse bitirmişlerdi.",
      options: [
        "The restorers finished cleaning the surface almost as soon as they had discovered a second portrait hidden beneath the painting.",
        "The restorers had almost finished cleaning the surface when a second portrait was hidden beneath the painting.",
        "The restorers had hardly begun cleaning the surface when they discovered a second portrait hidden beneath the painting.",
        "The restorers had almost finished cleaning the surface when they discovered a second portrait hidden beneath the painting.",
        "The restorers had almost finished cleaning the second portrait when they discovered that it was hidden beneath the painting."
      ],
      answer: 3,
      why: "'neredeyse bitirmişlerdi' keşiften önce gelen durumdur: had almost finished + V-ing; 'keşfettiklerinde' = when they discovered.",
      wrong: [
        "'neredeyse bitirmişlerdi' yerine keşiften hemen sonra bitirdikleri söyleniyor; sıra değişmiş.",
        "Keşfetme eylemi kaybolmuş; portre temizlik sırasında gizlenmiş gibi.",
        "'neredeyse bitirmişlerdi' yerine 'yeni başlamışlardı' anlamı verilmiş.",
        "",
        "Temizlenen şey yüzey yerine ikinci portre olmuş."
      ],
      tr: "The restorers had almost finished cleaning the surface when they discovered a second portrait hidden beneath the painting.",
      keywords: [
        ["portre", "portrait"],
        ["yüzey", "surface"],
        ["gizlenmiş", "hidden"],
        ["neredeyse", "almost"]
      ],
      tip: "'-diğinde ... -mişti' → when + past simple, had V3; 'almost' ile 'hardly' karıştırılmamalı."
    },
    {
      id: "ex08-te-2",
      exam: "ex08",
      type: "tr_en",
      topic: "tr_en",
      level: 3,
      stem: "Kentteki su kesintilerinin nedeni, yaygın olarak sanıldığı gibi kuraklık değil, onlarca yıldır yenilenmemiş borulardaki sızıntılardır.",
      options: [
        "The cause of the water cuts in the city is not only drought, as is widely believed, but also leaks in pipes that have not been replaced for decades.",
        "The cause of the water cuts in the city is not drought, as is widely believed, but leaks in pipes that have not been replaced for decades.",
        "The cause of the water cuts in the city is widely believed to be drought and leaks in pipes that have not been replaced for decades.",
        "The cause of the water cuts in the city is not drought, as is widely believed, but leaks in pipes that were replaced decades ago.",
        "The leaks in pipes that have not been replaced for decades are caused not by the water cuts in the city, as is widely believed, but by drought."
      ],
      answer: 1,
      why: "'X değil, Y' = not X but Y; 'yaygın olarak sanıldığı gibi' = as is widely believed; 'onlarca yıldır yenilenmemiş' = have not been replaced for decades.",
      wrong: [
        "'not only ... but also' iki nedeni birden kabul eder; Türkçe cümle kuraklığı reddediyor.",
        "",
        "Sızıntılar gerçek neden olmaktan çıkıp yaygın sanının parçası olmuş.",
        "'onlarca yıldır yenilenmemiş' yerine 'onlarca yıl önce yenilenmiş' denmiş.",
        "Neden-sonuç ilişkisi bütünüyle değişmiş; sızıntıların nedeni sorgulanıyor."
      ],
      tr: "The cause of the water cuts in the city is not drought, as is widely believed, but leaks in pipes that have not been replaced for decades.",
      keywords: [
        ["su kesintisi", "water cut"],
        ["kuraklık", "drought"],
        ["sızıntı", "leak"],
        ["yenilemek", "replace"]
      ],
      tip: "'değil ... -dır' → not X but Y; bunu 'not only ... but also' ile karıştırma."
    },
    {
      id: "ex08-te-3",
      exam: "ex08",
      type: "tr_en",
      topic: "tr_en",
      level: 1,
      stem: "Okyanusların en derin noktasına inen insanların sayısı, uzaya gidenlerin sayısından çok daha azdır.",
      options: [
        "The number of people who have descended to the deepest point in the oceans is far greater than the number of those who have travelled into space.",
        "The number of people who have descended to the deepest point in the oceans is far smaller than the number of those who have travelled into space.",
        "The number of people who have descended to the deepest point in the oceans is almost the same as the number of those who have travelled into space.",
        "The number of people who want to descend to the deepest point in the oceans is far smaller than the number of those who want to travel into space.",
        "The people who have descended to the deepest point in the oceans are far younger than the majority of those who have travelled into space."
      ],
      answer: 1,
      why: "'... sayısı' = the number of; 'çok daha azdır' = is far smaller than; 'inen insanlar' = people who have descended.",
      wrong: [
        "'çok daha az' ters çevrilip 'çok daha fazla' yapılmış.",
        "",
        "Fark yerine eşitliğe yakınlık anlatılıyor.",
        "'inen / gidenler' yerine 'inmek / gitmek isteyenler' denmiş.",
        "Karşılaştırılan özellik sayı değil yaş olmuş."
      ],
      tr: "The number of people who have descended to the deepest point in the oceans is far smaller than the number of those who have travelled into space.",
      keywords: [
        ["inmek", "descend"],
        ["en derin nokta", "the deepest point"],
        ["sayısı", "the number of"],
        ["uzay", "space"]
      ],
      tip: "'far / much + comparative' = çok daha ...; yönü (daha az / daha çok) dikkatle kontrol et."
    },
    {
      id: "ex08-dl-1",
      exam: "ex08",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Curator: The lender has agreed to send us the tapestry, but only for six weeks.\nAssistant: That's much shorter than the exhibition itself. Can't we persuade them to extend the loan?\nCurator: ----\nAssistant: Then we'd better have a good reproduction ready for the second half of the show.",
      options: [
        "Yes, they have just agreed to leave it with us until the closing day.",
        "There's no need, since the exhibition itself has been cut to six weeks.",
        "We expect this exhibition to attract far more visitors than the last one.",
        "I've already tried, but they say longer exposure to light would harm the fibres.",
        "It was woven in Brussels, so the colours are typical of that workshop."
      ],
      answer: 3,
      why: "Asistanın 'Then we'd better have a reproduction' çözümü, uzatmanın mümkün olmadığını gösterir; doğru yanıt bunu gerekçesiyle söyler.",
      wrong: [
        "Eser sonuna kadar kalacaksa ikinci yarı için kopyaya gerek kalmaz.",
        "Sergi altı haftaya inseydi 'second half' için kopya hazırlamak anlamsız olurdu.",
        "Uzatma sorusuna yanıt vermez; kopya önerisi de buradan çıkmaz.",
        "",
        "Eserin kökeninden söz eder; ödünç süresiyle ilgisi yoktur."
      ],
      tr: "Küratör: Eserin sahibi duvar halısını bize göndermeyi kabul etti, ama yalnızca altı haftalığına.\nAsistan: Bu, serginin kendisinden çok daha kısa. Ödünç süresini uzatmaya ikna edemez miyiz?\nKüratör: Zaten denedim, ama ışığa daha uzun süre maruz kalmanın liflere zarar vereceğini söylüyorlar.\nAsistan: O hâlde serginin ikinci yarısı için iyi bir kopya hazır bulundursak iyi olur.",
      keywords: [
        ["tapestry", "duvar halısı"],
        ["loan", "ödünç (verme)"],
        ["exposure", "maruz kalma"],
        ["reproduction", "kopya, röprodüksiyon"]
      ],
      tip: "'Then we'd better ...' bir engelin kabul edildiğini gösterir: boşlukta olumsuz haber ara."
    },
    {
      id: "ex08-dl-2",
      exam: "ex08",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Farmer: My neighbour has stopped ploughing altogether. He plants straight into what is left of last year's crop.\nAgronomist: ----\nFarmer: He did mention those advantages. But doesn't he have to use more weedkiller?\nAgronomist: At first, often yes, though a thick layer of straw can help with that later.",
      options: [
        "He must be losing a great deal of soil to the wind, in that case.",
        "Why doesn't he want to grow anything on his land this year?",
        "I would advise him to plough a little more deeply next spring.",
        "That way the soil holds its moisture, and the wind can't carry it away.",
        "Most of the farmers around here gave up growing wheat several years ago."
      ],
      answer: 3,
      why: "Çiftçinin 'those advantages' (bu avantajlar) sözü, boşlukta sürmeden ekimin yararlarının sayıldığını gösterir.",
      wrong: [
        "Bir zarardan söz eder; sonraki satırdaki 'those advantages' ile çelişir.",
        "Komşu ekim yapıyor; soru önceki satırla çelişir ve avantaj içermez.",
        "Bir öğüttür; çiftçinin 'o avantajlardan söz etti' yanıtı buna bağlanamaz.",
        "",
        "Bölgedeki buğday tarımından söz eder; yöntemin avantajı değildir."
      ],
      tr: "Çiftçi: Komşum tarlasını sürmeyi tamamen bıraktı. Doğrudan geçen yılın ürününden kalanların içine ekiyor.\nZiraat mühendisi: Bu sayede toprak nemini korur, rüzgâr da onu sürükleyip götüremez.\nÇiftçi: O avantajlardan söz etmişti. Ama daha fazla ot ilacı kullanması gerekmiyor mu?\nZiraat mühendisi: Başlangıçta çoğu zaman evet, ama kalın bir saman tabakası ileride buna yardımcı olabilir.",
      keywords: [
        ["plough", "(toprağı) sürmek"],
        ["crop", "ürün"],
        ["moisture", "nem"],
        ["weedkiller", "ot ilacı"],
        ["straw", "saman"]
      ],
      tip: "'those / that' gönderimleri altındır: 'those advantages' boşlukta avantaj sayıldığını kanıtlar."
    },
    {
      id: "ex08-dl-3",
      exam: "ex08",
      type: "dialogue",
      topic: "dialogue",
      level: 1,
      stem: "Tenant: The heating in our flat makes a loud knocking noise every evening.\nEngineer: ----\nTenant: No, only from the one in the bedroom; the others are perfectly quiet.\nEngineer: Then there is probably some air trapped in it.",
      options: [
        "When did you first notice the noise?",
        "Does it come from all the radiators?",
        "Have you tried turning it down at night?",
        "How many rooms are there in your flat?",
        "Would you like me to come round this evening?"
      ],
      answer: 1,
      why: "Kiracının 'No, only from the one in the bedroom' yanıtı, sesin bütün radyatörlerden gelip gelmediğinin sorulduğunu gösterir.",
      wrong: [
        "'When' sorusu zaman ister; 'No, only from ...' ile yanıtlanamaz.",
        "",
        "Kısma denemesini sorar; yanıt ise sesin kaynağını veriyor.",
        "Sayı ister; 'No' ile başlayan yanıt uymaz.",
        "Randevu önerisidir; sesin nereden geldiği yanıtıyla ilgisizdir."
      ],
      tr: "Kiracı: Dairemizin kalorifer sistemi her akşam yüksek bir vurma sesi çıkarıyor.\nTeknisyen: Ses bütün radyatörlerden mi geliyor?\nKiracı: Hayır, yalnızca yatak odasındakinden; diğerleri tamamen sessiz.\nTeknisyen: O zaman muhtemelen içinde hava sıkışmış.",
      keywords: [
        ["heating", "ısıtma sistemi, kalorifer"],
        ["knock", "vurmak, tıkırdamak"],
        ["trapped", "sıkışmış"]
      ],
      tip: "'No, only ...' yanıtı, sorunun içinde 'all / every' gibi geniş bir ifade olduğunu düşündürür."
    },
    {
      id: "ex08-dl-4",
      exam: "ex08",
      type: "dialogue",
      topic: "dialogue",
      level: 3,
      stem: "Reporter: Your team has mapped water ice in craters near the Moon's south pole. How can it survive there?\nAstronomer: The Sun never rises high enough to light the crater floors, so they stay extremely cold.\nReporter: ----\nAstronomer: Potentially, yes. It could be split into hydrogen and oxygen, which would save us from launching all our fuel from Earth.",
      options: [
        "Is there any chance that the ice will melt in the near future?",
        "How did you manage to detect anything in such darkness?",
        "Do you think similar craters might also exist on Mercury?",
        "Will astronauts have to bring all their water from Earth, then?",
        "So might the ice be of some practical use to future missions?"
      ],
      answer: 4,
      why: "Yanıt 'Potentially, yes' ile başlayıp buzdan yakıt elde etmeyi anlatıyor; demek ki soru buzun gelecekte işe yarayıp yaramayacağıdır.",
      wrong: [
        "'Potentially, yes' uysa da yakıt üretimi açıklaması erime sorusunu yanıtlamaz.",
        "'How' sorusudur; evet/hayır yanıtı alamaz.",
        "Başka bir gök cismini sorar; hidrojen ve yakıt açıklamasıyla bağlantısızdır.",
        "'Evet' yanıtı 'her şeyi Dünya'dan taşımak' demek olur; açıklama ise tersini söylüyor.",
        ""
      ],
      tr: "Muhabir: Ekibiniz Ay'ın güney kutbu yakınındaki kraterlerde su buzunun haritasını çıkardı. Buz orada nasıl varlığını koruyabiliyor?\nGök bilimci: Güneş krater tabanlarını aydınlatacak kadar yükselmiyor, bu yüzden aşırı soğuk kalıyorlar.\nMuhabir: Peki buz gelecekteki görevler için pratik bir işe yarayabilir mi?\nGök bilimci: Potansiyel olarak evet. Hidrojen ve oksijene ayrıştırılabilir; bu da bizi bütün yakıtımızı Dünya'dan fırlatmaktan kurtarır.",
      keywords: [
        ["crater", "krater"],
        ["be of use", "işe yaramak"],
        ["split into", "-e ayrıştırmak"],
        ["launch", "fırlatmak"]
      ],
      tip: "Yanıtın yalnızca ilk sözcüğüne değil, devamındaki açıklamaya da uyan soruyu seç."
    },
    {
      id: "ex08-dl-5",
      exam: "ex08",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Deniz: I'm thinking of turning down the job in the capital.\nLaura: Really? I thought the salary was far better than what you earn now.\nDeniz: ----\nLaura: I hadn't thought of that. In that case, the rise would hardly leave you any better off.",
      options: [
        "It is, and they have offered to pay my moving costs too.",
        "Not really; they are offering me less than I earn here.",
        "It is, but rents there are almost three times as high.",
        "It is, but the work itself doesn't really interest me.",
        "I know, but I haven't told my present employer about it."
      ],
      answer: 2,
      why: "Laura'nın 'maaş artışı seni pek rahatlatmaz' sonucuna varması için maaş avantajını silen bir gider gerekir: yüksek kiralar.",
      wrong: [
        "Mali durumu daha da iyileştirir; 'hardly any better off' sonucu çıkmaz.",
        "Maaş daha düşük olsaydı Laura 'the rise' (artış) diyemezdi.",
        "",
        "İlgi eksikliği mali kazancı azaltmaz; Laura'nın para sonucunu açıklamaz.",
        "Mevcut işverene söylememek maaş artışının değerini değiştirmez."
      ],
      tr: "Deniz: Başkentteki işi geri çevirmeyi düşünüyorum.\nLaura: Gerçekten mi? Maaşın şu an kazandığından çok daha iyi olduğunu sanıyordum.\nDeniz: Öyle, ama orada kiralar buradakilerin neredeyse üç katı.\nLaura: Bunu düşünmemiştim. Bu durumda maaş artışı seni pek daha rahat bir duruma getirmez.",
      keywords: [
        ["turn down", "geri çevirmek"],
        ["rise", "(maaş) artışı"],
        ["better off", "mali durumu daha iyi"],
        ["rent", "kira"]
      ],
      tip: "'In that case + sonuç' görünce sonucu zorunlu kılan bilgiyi ara; yalnızca konuya değen seçeneklere kanma."
    },
    {
      id: "ex08-rs-1",
      exam: "ex08",
      type: "restate",
      topic: "restate",
      level: 2,
      stem: "Hardly any of the paintings stolen from the gallery have been recovered.",
      options: [
        "Almost all of the paintings stolen from the gallery are still missing.",
        "None of the paintings stolen from the gallery have been found so far.",
        "Most of the paintings stolen from the gallery were recovered with difficulty.",
        "Paintings that have been stolen from a gallery are generally hard to recover.",
        "Some of the paintings recovered by the gallery had hardly been damaged."
      ],
      answer: 0,
      why: "'Hardly any ... have been recovered' = neredeyse hiçbiri geri alınamadı; yani neredeyse tamamı hâlâ kayıp.",
      wrong: [
        "",
        "'neredeyse hiçbiri' yerine 'hiçbiri' denmiş; orijinal birkaçının bulunmuş olmasını dışlamaz.",
        "Hardly, 'hard / with difficulty' sanılmış; miktar da ters çevrilmiş.",
        "Belirli bir olay genel bir yargıya dönüştürülmüş.",
        "Hasar bilgisi orijinalde yok; anlatılan durum da farklı."
      ],
      tr: "Galeriden çalınan tabloların neredeyse hiçbiri geri alınamadı.",
      keywords: [
        ["hardly any", "neredeyse hiç"],
        ["recover", "geri almak"],
        ["missing", "kayıp"]
      ],
      tip: "hardly any = almost none; hardly ile hard'ı (zor, sıkı) karıştırma."
    },
    {
      id: "ex08-rs-2",
      exam: "ex08",
      type: "restate",
      topic: "restate",
      level: 3,
      stem: "But for the quick thinking of the pilot, the engine failure could have ended in disaster.",
      options: [
        "The engine failure ended in disaster even though the pilot reacted to it very quickly.",
        "The engine would not have failed if the pilot had been able to think more quickly.",
        "Apart from the pilot, nobody on board realised that the engine failure could end in disaster.",
        "The pilot thought quickly because he knew that every engine failure ends in disaster.",
        "It was the pilot's quick thinking that prevented the engine failure from turning into a disaster."
      ],
      answer: 4,
      why: "'But for X, ... could have V3' = X olmasaydı olabilirdi; gerçekte X felaketi önledi. Doğru cümle bu nedenselliği vurgulu yapıyla verir.",
      wrong: [
        "Felaketi gerçekleşmiş gösterir; orijinalde felaket önlenmiştir.",
        "Arızanın kendisi pilota bağlanmış; orijinalde arıza zaten gerçekleşmiştir.",
        "'But for' burada 'dışında' değil '-masaydı' demektir.",
        "Pilotun gerekçesi ve 'every' genellemesi orijinalde yok.",
        ""
      ],
      tr: "Pilotun hızlı düşünmesi olmasaydı motor arızası felaketle sonuçlanabilirdi.",
      keywords: [
        ["but for", "-masaydı, olmasaydı"],
        ["engine failure", "motor arızası"],
        ["end in", "ile sonuçlanmak"],
        ["prevent from", "-i önlemek"]
      ],
      tip: "But for + isim = If it had not been for ...; gerçekte ne olduğunu ters çevirerek bul."
    },
    {
      id: "ex08-rs-3",
      exam: "ex08",
      type: "restate",
      topic: "restate",
      level: 3,
      stem: "However carefully a survey is designed, its results will be of limited value if the sample is not representative.",
      options: [
        "Careful design cannot make a survey truly valuable unless its sample is representative.",
        "A survey with a representative sample will be valuable no matter how carelessly it is designed.",
        "The more carefully a survey is designed, the more representative its sample is likely to be.",
        "The results of most surveys are of limited value because their samples are not representative.",
        "If its sample is representative, a survey does not have to be designed with great care."
      ],
      answer: 0,
      why: "'However carefully ...' = ne kadar özenle olursa olsun; 'if ... not' = unless. Her iki cümlede de temsil gücü olmayan örneklem özenli tasarımı boşa çıkarır.",
      wrong: [
        "",
        "Temsil gücünü yeterli koşul yapıyor; orijinal onun yalnızca gerekli olduğunu söyler.",
        "Tasarım ile örneklem arasında orijinalde olmayan doğrusal bir ilişki kuruyor.",
        "Koşullu bir yargıyı çoğu anket için gerçek bir saptamaya çeviriyor.",
        "Özenli tasarımı gereksiz sayıyor; orijinalde böyle bir iddia yok."
      ],
      tr: "Bir anket ne kadar özenle tasarlanırsa tasarlansın, örneklem temsil edici değilse sonuçları sınırlı değer taşır.",
      keywords: [
        ["however + zarf", "ne kadar ... olursa olsun"],
        ["sample", "örneklem"],
        ["representative", "temsil edici"],
        ["of limited value", "sınırlı değerde"]
      ],
      tip: "Gerekli koşul (onsuz olmaz) ile yeterli koşulu (o varsa yeter) birbirine karıştıran seçeneklere dikkat."
    },
    {
      id: "ex08-rs-4",
      exam: "ex08",
      type: "restate",
      topic: "restate",
      level: 2,
      stem: "The old bridge need not have been demolished; strengthening its foundations would have been enough.",
      options: [
        "The old bridge was not demolished, because its foundations had already been strengthened.",
        "The old bridge should not be demolished until its foundations have been strengthened.",
        "Although its foundations had been strengthened at great cost, the old bridge had to be demolished in the end.",
        "The old bridge must have been demolished because its foundations were not strong enough.",
        "Demolishing the old bridge was unnecessary, as reinforcing its foundations would have solved the problem."
      ],
      answer: 4,
      why: "'need not have V3' = gereksiz yere yapıldı (köprü yıkıldı). Temelleri güçlendirmek yeterli olurdu ama yapılmadı.",
      wrong: [
        "Köprü yıkılmamış gösteriliyor; oysa 'need not have been' eylemin yapıldığını anlatır.",
        "Geleceğe dönük bir tavsiye veriyor; orijinal geçmişte olup biteni değerlendiriyor.",
        "Güçlendirme yapılmış, yıkım zorunluymuş gibi; iki bilgi de tersine dönmüş.",
        "Yıkım nedeni hakkında tahmin yürütüyor; gereksizlik anlamı kaybolmuş.",
        ""
      ],
      tr: "Eski köprünün yıkılmasına gerek yoktu; temellerinin güçlendirilmesi yeterli olurdu.",
      keywords: [
        ["need not have V3", "gereksiz yere yapmış olmak"],
        ["demolish", "yıkmak"],
        ["foundation", "temel"],
        ["reinforce", "güçlendirmek"]
      ],
      tip: "needn't have V3: eylem yapıldı ama gereksizdi; didn't need to V: gerek yoktu (yapılmış da olabilir, olmamış da)."
    },
    {
      id: "ex08-pc-1",
      exam: "ex08",
      type: "paragraph",
      topic: "paragraph",
      level: 2,
      stem: "Athletes who train at high altitude take in less oxygen with every breath. ---- When these athletes return to sea level, they keep this benefit for a few weeks and can deliver more oxygen to their muscles. This is why many endurance runners spend part of the year in the mountains.",
      options: [
        "For the same reason, they tire more quickly than they would at sea level.",
        "Some of them, however, prefer to train indoors during the winter months.",
        "In response, the body gradually produces more red blood cells.",
        "Mountain races have become increasingly popular with amateur runners.",
        "The equipment they carry must therefore be as light as possible."
      ],
      answer: 2,
      why: "Sonraki cümledeki 'this benefit' ve kaslara daha çok oksijen taşınması, boşlukta vücudun oksijen azlığına verdiği yararlı tepkinin anlatılmasını gerektirir.",
      wrong: [
        "Bir dezavantajdır; sonraki 'this benefit' ifadesinin karşılığı olamaz.",
        "Kapalı alanda antrenman konuyu değiştirir ve bir yarar bildirmez.",
        "",
        "Yarışların popülerliği oksijen-kas ilişkisinden uzaktır.",
        "Donanımın ağırlığı 'this benefit' ile ilişkilendirilemez."
      ],
      tr: "Yüksek irtifada antrenman yapan sporcular her nefeste daha az oksijen alır. Buna tepki olarak vücut giderek daha fazla alyuvar üretir. Bu sporcular deniz seviyesine döndüklerinde bu yararı birkaç hafta korur ve kaslarına daha fazla oksijen taşıyabilirler. Birçok dayanıklılık koşucusunun yılın bir bölümünü dağlarda geçirmesinin nedeni budur.",
      keywords: [
        ["altitude", "irtifa, yükseklik"],
        ["in response", "buna tepki olarak"],
        ["red blood cell", "alyuvar"],
        ["endurance", "dayanıklılık"]
      ],
      tip: "'this benefit / this problem' gibi özetleyici isimler, bir önceki (boş) cümlenin içeriğini söyler."
    },
    {
      id: "ex08-pc-2",
      exam: "ex08",
      type: "paragraph",
      topic: "paragraph",
      level: 3,
      stem: "---- The barcode, for instance, was patented in 1952 but was not scanned in a supermarket until 1974, when cheap lasers and computers had finally become available. Similarly, the principle of the fax machine was patented in 1843, more than a century before offices began to use it widely. In both cases, the idea had to wait for the technology that could support it.",
      options: [
        "An invention may appear long before the conditions for its success exist.",
        "Few inventors ever receive the financial reward that their work deserves.",
        "The time between an invention and its commercial use is constantly shrinking.",
        "Many of the devices that we use every day were discovered entirely by accident.",
        "The laser has changed the way we shop more than any other invention has."
      ],
      answer: 0,
      why: "İki örnek de buluş ile yaygın kullanım arasındaki uzun bekleyişi gösteriyor; son cümle de bunu özetliyor. Giriş cümlesi bu genel yargıyı vermelidir.",
      wrong: [
        "",
        "Örnekler mucitlerin kazancından değil teknolojik gecikmeden söz ediyor.",
        "Paragrafta sürenin kısaldığına dair kanıt yok; örnekler uzun bekleyişi anlatıyor.",
        "Barkod ve faks örneklerinde tesadüften söz edilmiyor.",
        "Lazer yalnızca bir ayrıntıdır; faks örneğini kapsamaz."
      ],
      tr: "Bir buluş, başarısı için gereken koşullar var olmadan çok önce ortaya çıkabilir. Örneğin barkodun patenti 1952'de alınmış, ancak bir süpermarkette ilk kez ucuz lazerlerle bilgisayarların nihayet erişilebilir olduğu 1974'te okutulmuştur. Benzer şekilde faks makinesinin ilkesi, ofislerin onu yaygın olarak kullanmaya başlamasından bir yüzyıldan uzun süre önce, 1843'te patentlenmiştir. Her iki durumda da fikir, onu destekleyebilecek teknolojiyi beklemek zorunda kalmıştır.",
      keywords: [
        ["patent", "patentini almak"],
        ["scan", "taramak, okutmak"],
        ["available", "erişilebilir"],
        ["principle", "ilke"]
      ],
      tip: "Baştaki boşlukta örneklerin ORTAK noktasını bul; tek örneğe uyan cümleyi ele."
    },
    {
      id: "ex08-pc-3",
      exam: "ex08",
      type: "paragraph",
      topic: "paragraph",
      level: 3,
      stem: "Economists long assumed that people value a sum of money in the same way no matter how they obtain it. Experiments suggest otherwise. Participants who receive an unexpected bonus tend to spend it freely, whereas those who earn the same sum through effort are far more careful with it. Similarly, many households keep money in a low-interest savings account while paying high interest on their credit cards. ----",
      options: [
        "Economists were therefore right to believe that a sum has the same value whatever its source.",
        "Bonuses, in other words, motivate employees more effectively than higher salaries do.",
        "All this proves that people become more careless with money as they grow richer.",
        "For this reason, banks should be obliged to lower the interest on credit cards.",
        "It seems that, in our minds, money is sorted into separate accounts with different rules."
      ],
      answer: 4,
      why: "İkramiye/kazanç ve birikim/borç örnekleri, insanların aynı parayı kaynağına ve etiketine göre farklı ele aldığını gösterir; son cümle bu ortak sonucu vermelidir.",
      wrong: [
        "'Experiments suggest otherwise' ile doğrudan çelişir.",
        "Çalışan motivasyonu paragrafta hiç ele alınmıyor.",
        "Zenginlik düzeyi incelenmemiş; 'proves' de aşırı kesin.",
        "Banka politikası önerisi, insanların parayı algılayış biçiminden çıkmaz.",
        ""
      ],
      tr: "İktisatçılar uzun süre, insanların bir miktar paraya nasıl elde ettiklerinden bağımsız olarak aynı değeri verdiğini varsaydı. Deneyler aksini gösteriyor. Beklenmedik bir ikramiye alan katılımcılar onu rahatça harcama eğilimindeyken aynı tutarı emekle kazananlar çok daha dikkatli davranıyor. Benzer şekilde birçok hane, kredi kartlarına yüksek faiz öderken düşük faizli bir birikim hesabında para tutuyor. Görünüşe göre zihnimizde para, farklı kuralları olan ayrı hesaplara ayrılıyor.",
      keywords: [
        ["suggest otherwise", "aksini göstermek"],
        ["sum", "tutar"],
        ["household", "hane"],
        ["savings account", "birikim hesabı"],
        ["interest", "faiz"]
      ],
      tip: "Sondaki boşluk, verilen bütün örnekleri kapsayan ama onların ötesine geçmeyen sonucu ister."
    },
    {
      id: "ex08-pc-4",
      exam: "ex08",
      type: "paragraph",
      topic: "paragraph",
      level: 2,
      stem: "Tropical rainforests are so lush that early European settlers assumed the ground beneath them must be extremely fertile. ---- Most of the nutrients are held in the living vegetation, and whatever falls to the forest floor is broken down and reabsorbed almost at once. When the trees are cleared for agriculture, this cycle is interrupted, and harvests often begin to decline within a few years.",
      options: [
        "This is why crops can be harvested there several times a year.",
        "They therefore decided to protect large areas of forest from farming.",
        "In fact, the soil in many of these forests is surprisingly poor.",
        "Many of the trees, for example, grow to over fifty metres.",
        "Rainfall, however, varies greatly from one region to another."
      ],
      answer: 2,
      why: "'assumed' yanlış bir varsayımı sezdirir; sonraki cümle besinlerin toprakta değil bitkilerde olduğunu açıklar. Boşluk bu düzeltmeyi (toprak fakirdir) yapmalıdır.",
      wrong: [
        "Toprağın verimli olduğunu varsayar; hasadın azaldığı bilgisiyle çelişir.",
        "Ağaçların tarım için kesilmesiyle ve besin açıklamasıyla bağ kurmaz.",
        "",
        "Ağaç boyu, varsayımın düzeltilmesine de besin döngüsüne de hizmet etmez.",
        "Yağış farkı sonraki besin açıklamasına bağlanmaz."
      ],
      tr: "Tropikal yağmur ormanları o kadar gürdür ki ilk Avrupalı yerleşimciler altlarındaki toprağın son derece verimli olması gerektiğini varsaydılar. Aslında bu ormanların birçoğunda toprak şaşırtıcı derecede fakirdir. Besinlerin çoğu canlı bitki örtüsünde tutulur ve orman zeminine düşen her şey neredeyse anında ayrışıp yeniden emilir. Ağaçlar tarım için kesildiğinde bu döngü kesintiye uğrar ve hasat çoğu zaman birkaç yıl içinde azalmaya başlar.",
      keywords: [
        ["lush", "gür"],
        ["fertile", "verimli"],
        ["nutrient", "besin maddesi"],
        ["vegetation", "bitki örtüsü"],
        ["decline", "azalmak"]
      ],
      tip: "'assumed / was thought' ile verilen eski görüşün ardından 'In fact / However' ile düzeltme bekle."
    },
    {
      id: "ex08-ir-1",
      exam: "ex08",
      type: "irrelevant",
      topic: "irrelevant",
      level: 1,
      stem: "(I) Cork is obtained from the bark of the cork oak, a tree native to the western Mediterranean. (II) The bark can be stripped without harming the tree, which slowly grows a new layer. (III) This layer takes about nine years to become thick enough to be harvested again. (IV) Because of this long cycle, workers paint a number on each trunk to show when it was last stripped. (V) Wooden barrels made of oak give certain wines a flavour that many drinkers appreciate.",
      options: [
        "I",
        "II",
        "III",
        "IV",
        "V"
      ],
      answer: 4,
      why: "Paragraf mantarın ağaç kabuğundan nasıl ve hangi döngüyle elde edildiğini anlatıyor. (V) meşe fıçıların şaraba kattığı tada geçerek konudan sapıyor.",
      wrong: [
        "Konuyu tanıtan giriş cümlesidir.",
        "'The bark' ile (I)'e bağlanır ve soyma işlemini açıklar.",
        "'This layer' ile (II)'deki yeni tabakaya bağlanır.",
        "'this long cycle' ile (III)'teki dokuz yıllık süreye bağlanır.",
        ""
      ],
      tr: "(I) Mantar, Batı Akdeniz'e özgü bir ağaç olan mantar meşesinin kabuğundan elde edilir. (II) Kabuk, ağaca zarar vermeden soyulabilir; ağaç yavaşça yeni bir tabaka oluşturur. (III) Bu tabakanın yeniden hasat edilebilecek kalınlığa ulaşması yaklaşık dokuz yıl sürer. (IV) Bu uzun döngü nedeniyle işçiler her gövdeye en son ne zaman soyulduğunu gösteren bir sayı yazar. (V) Meşeden yapılan ahşap fıçılar bazı şaraplara birçok içicinin beğendiği bir tat verir.",
      keywords: [
        ["cork", "mantar"],
        ["bark", "ağaç kabuğu"],
        ["strip", "soymak"],
        ["trunk", "gövde"],
        ["native to", "-e özgü"]
      ],
      tip: "Ortak bir sözcüğü (oak) paylaşmak aynı konuda olmak demek değildir; this/these zincirini izle."
    },
    {
      id: "ex08-ir-2",
      exam: "ex08",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) In true fresco, pigments mixed with water are applied to fresh, wet plaster. (II) As the plaster dries, a chemical reaction locks the colours into the wall itself. (III) The prices paid for Renaissance paintings have risen sharply at auctions in recent years. (IV) This process makes the result extremely durable, but it also forces the artist to work quickly. (V) For this reason, the painter prepares only as much plaster each morning as can be covered in a single day.",
      options: [
        "I",
        "II",
        "III",
        "IV",
        "V"
      ],
      answer: 2,
      why: "Paragraf fresk tekniğini anlatıyor. (IV)'teki 'This process' (II)'deki kimyasal tepkimeye bağlanır; müzayede fiyatlarından söz eden (III) bu bağı koparıyor.",
      wrong: [
        "Tekniği tanıtan konu cümlesidir.",
        "Sıvanın kurumasıyla renklerin nasıl sabitlendiğini açıklar.",
        "",
        "'This process' ile (II)'deki tepkimeye bağlanır.",
        "'For this reason' ile (IV)'teki hızlı çalışma zorunluluğuna bağlanır."
      ],
      tr: "(I) Gerçek freskte suyla karıştırılmış pigmentler taze, ıslak sıvaya uygulanır. (II) Sıva kurudukça kimyasal bir tepkime renkleri duvarın içine hapseder. (III) Rönesans tablolarına ödenen fiyatlar son yıllarda müzayedelerde hızla yükselmiştir. (IV) Bu süreç sonucu son derece dayanıklı kılar, ama sanatçıyı da hızlı çalışmaya zorlar. (V) Bu nedenle ressam her sabah yalnızca bir günde kaplanabilecek kadar sıva hazırlar.",
      keywords: [
        ["plaster", "sıva"],
        ["durable", "dayanıklı"],
        ["apply to", "-e uygulamak"],
        ["auction", "müzayede"]
      ],
      tip: "'This process' hangi cümleyi gösteriyor? Araya giren cümle o bağı bozuyorsa bozan odur."
    },
    {
      id: "ex08-ir-3",
      exam: "ex08",
      type: "irrelevant",
      topic: "irrelevant",
      level: 3,
      stem: "(I) In 1854, a severe outbreak of cholera struck the Soho district of London. (II) Most doctors of the time blamed such outbreaks on foul-smelling air. (III) John Snow, a physician who doubted this theory, marked the deaths on a map and noticed that they clustered around a single public water pump. (IV) Snow had also won recognition for giving chloroform to Queen Victoria during childbirth. (V) His findings suggested that the disease was carried by contaminated water, and the map is now regarded as a landmark in the study of epidemics.",
      options: [
        "I",
        "II",
        "III",
        "IV",
        "V"
      ],
      answer: 3,
      why: "Paragraf kolera salgınının kaynağının nasıl bulunduğunu anlatıyor. (IV) aynı kişiden söz etse de kloroform ve doğum bilgisi araştırmayla ilgisizdir; (V)'teki 'His findings' (III)'teki haritaya bağlanır.",
      wrong: [
        "Olayın yer ve zamanını verir; paragrafın başlangıcıdır.",
        "'such outbreaks' ile (I)'e bağlanır ve dönemin yaygın görüşünü verir.",
        "'this theory' ile (II)'deki kötü hava görüşüne bağlanır ve araştırmayı anlatır.",
        "",
        "'His findings' ve 'the map' ile (III)'teki bulguyu sonuca bağlar."
      ],
      tr: "(I) 1854'te Londra'nın Soho semtini şiddetli bir kolera salgını vurdu. (II) Dönemin doktorlarının çoğu bu tür salgınların suçunu kötü kokulu havaya yüklüyordu. (III) Bu kuramdan kuşku duyan hekim John Snow, ölümleri bir haritada işaretledi ve bunların tek bir halk su pompası çevresinde kümelendiğini fark etti. (IV) Snow ayrıca doğum sırasında Kraliçe Victoria'ya kloroform vermesiyle de tanınmıştı. (V) Bulguları hastalığın kirli suyla taşındığını düşündürüyordu ve harita bugün salgın araştırmalarında bir dönüm noktası sayılıyor.",
      keywords: [
        ["outbreak", "salgın"],
        ["blame on", "suçu -e yüklemek"],
        ["cluster", "kümelenmek"],
        ["contaminated", "kirlenmiş"],
        ["landmark", "dönüm noktası"]
      ],
      tip: "Aynı kişiden söz eden cümle de bozan cümle olabilir; paragrafın KONUSUNA hizmet edip etmediğine bak."
    },
    {
      id: "ex08-ir-4",
      exam: "ex08",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) Nearly all intercontinental internet traffic travels through cables lying on the ocean floor. (II) Satellites are widely used to follow the movement of storms across the oceans. (III) These cables, which are often no thicker than a garden hose, contain optical fibres that carry pulses of light. (IV) Although they are protected by layers of steel near the shore, they are regularly damaged by anchors and fishing nets. (V) When this happens, specially equipped ships raise the broken ends to the surface and join them on board.",
      options: [
        "I",
        "II",
        "III",
        "IV",
        "V"
      ],
      answer: 1,
      why: "Paragraf deniz altı kablolarını anlatıyor. (III)'teki 'These cables' doğrudan (I)'e bağlanır; fırtına izleyen uydulardan söz eden (II) bu bağı kesiyor.",
      wrong: [
        "Deniz altı kablolarını tanıtan konu cümlesidir.",
        "",
        "'These cables' ile (I)'e bağlanır ve kabloların yapısını açıklar.",
        "'they' ile kablolara gönderme yapar ve hasar sorununu ekler.",
        "'When this happens' ile (IV)'teki hasara bağlanır."
      ],
      tr: "(I) Kıtalar arası internet trafiğinin neredeyse tamamı okyanus tabanında uzanan kablolardan geçer. (II) Uydular, fırtınaların okyanuslar üzerindeki hareketini izlemek için yaygın olarak kullanılır. (III) Çoğu zaman bir bahçe hortumundan daha kalın olmayan bu kablolar, ışık darbeleri taşıyan optik lifler içerir. (IV) Kıyıya yakın yerlerde çelik katmanlarla korunsalar da çapalar ve balık ağları onlara düzenli olarak zarar verir. (V) Bu olduğunda özel donanımlı gemiler kopan uçları yüzeye çıkarıp güvertede birleştirir.",
      keywords: [
        ["intercontinental", "kıtalar arası"],
        ["optical fibre", "optik lif"],
        ["anchor", "çapa"],
        ["pulse", "darbe, atım"]
      ],
      tip: "'These + isim' gördüğünde o ismin ilk geçtiği cümleyi bul; araya giren yabancı cümle cevaptır."
    },
    {
      id: "ex08-ir-5",
      exam: "ex08",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) In many cultures, owls have long been regarded as symbols of wisdom. (II) An owl on the hunt can fly almost silently, which allows it to approach its prey unnoticed. (III) The secret lies largely in the structure of its feathers. (IV) Comb-like fringes along the front edge of the wing break up the turbulent air that would otherwise make a noise. (V) Engineers are now copying this design in an attempt to build quieter fans and wind turbines.",
      options: [
        "I",
        "II",
        "III",
        "IV",
        "V"
      ],
      answer: 0,
      why: "(II)–(V) baykuşun sessiz uçuşunu, bunun tüy yapısındaki nedenini ve mühendislikteki uygulamasını anlatıyor. Kültürel simgeden söz eden (I) bu bütünlüğün dışında kalıyor.",
      wrong: [
        "",
        "Paragrafın gerçek konu cümlesidir: baykuşun sessiz uçuşu.",
        "'The secret' ile (II)'deki sessiz uçuşun nedenine geçer.",
        "(III)'teki tüy yapısını ayrıntılandırır.",
        "'this design' ile (IV)'teki kanat yapısına bağlanır."
      ],
      tr: "(I) Birçok kültürde baykuşlar uzun zamandır bilgeliğin simgesi sayılmıştır. (II) Avlanan bir baykuş neredeyse sessizce uçabilir; bu da avına fark edilmeden yaklaşmasını sağlar. (III) İşin sırrı büyük ölçüde tüylerinin yapısındadır. (IV) Kanadın ön kenarındaki tarak benzeri saçaklar, aksi hâlde ses çıkaracak olan çalkantılı havayı böler. (V) Mühendisler artık daha sessiz fanlar ve rüzgâr türbinleri yapmak amacıyla bu tasarımı taklit ediyor.",
      keywords: [
        ["prey", "av"],
        ["fringe", "saçak"],
        ["turbulent", "çalkantılı"],
        ["unnoticed", "fark edilmeden"],
        ["feather", "tüy"]
      ],
      tip: "İlk cümle de bozan cümle olabilir: (II) tek başına giriş yapabiliyor mu diye dene."
    }
  ]);

  D.passages = (D.passages || []).concat([
    {
      id: "ex08-cz-1",
      exam: "ex08",
      type: "cloze",
      topic: "cloze",
      level: 2,
      title: "What Moves the Tides",
      field: "fizik",
      text: "Tides are the regular rise and fall of the sea caused mainly (1)---- the gravitational pull of the Moon. Because this pull is strongest on the side of the Earth facing the Moon, the ocean there bulges slightly outwards; a second bulge (2)---- on the opposite side, where the pull is weakest. As the planet rotates, most coasts pass through both bulges and so experience two high tides a day. The Sun also plays a part, (3)---- its influence is less than half that of the Moon. The shape of the coastline matters as well: in funnel-shaped bays, the incoming water (4)---- into an ever narrower space, so its level climbs dramatically. Such places attract energy companies, for tidal power has one clear (5)---- over wind and solar energy: it can be predicted years in advance.",
      tr: "Gelgitler, başlıca Ay'ın kütle çekiminden kaynaklanan, denizin düzenli yükselip alçalmasıdır. Bu çekim Dünya'nın Ay'a bakan yüzünde en güçlü olduğundan, okyanus orada hafifçe dışa doğru kabarır; çekimin en zayıf olduğu karşı tarafta ise ikinci bir kabartı oluşur. Gezegen döndükçe çoğu kıyı her iki kabartıdan da geçer ve böylece günde iki kez kabarma yaşar. Güneş'in de payı vardır, ancak etkisi Ay'ınkinin yarısından azdır. Kıyının biçimi de önemlidir: Huni biçimli koylarda gelen su giderek daralan bir alana itilir, bu yüzden seviyesi çarpıcı biçimde yükselir. Böyle yerler enerji şirketlerini çeker; çünkü gelgit enerjisinin rüzgâr ve güneş enerjisine göre açık bir üstünlüğü vardır: Yıllar öncesinden tahmin edilebilir.",
      glossary: [
        ["tide", "gelgit"],
        ["gravitational pull", "kütle çekimi"],
        ["bulge", "kabarmak, kabartı"],
        ["rotate", "dönmek"],
        ["coastline", "kıyı şeridi"],
        ["funnel-shaped", "huni biçimli"],
        ["incoming", "gelen"],
        ["in advance", "önceden"]
      ],
      questions: [
        {
          id: "ex08-cz-1-1",
          type: "cloze",
          topic: "prepositions",
          level: 1,
          stem: "(1)",
          options: [
            "by",
            "from",
            "for",
            "to",
            "with"
          ],
          answer: 0,
          why: "'caused by' edilgen anlamda nedeni/etkeni bildirir: Ay'ın çekiminin neden olduğu.",
          wrong: [
            "",
            "Türkçedeki '-den kaynaklanan' yanıltır; caused, from almaz (from 'result' ile kullanılır).",
            "'caused for' kalıbı neden bildirmez.",
            "'caused to' ardından fiil ister; burada isim öbeği var.",
            "'with' araç bildirir; etken neden için kullanılmaz."
          ],
          tr: "Gelgitler, başlıca Ay'ın kütle çekiminden kaynaklanan, denizin düzenli yükselip alçalmasıdır.",
          keywords: [
            ["caused by", "-den kaynaklanan"],
            ["pull", "çekim"]
          ],
          tip: "caused by, result from, lead to: neden-sonuç fiillerini edatıyla ezberle."
        },
        {
          id: "ex08-cz-1-2",
          type: "cloze",
          topic: "context_meaning",
          level: 2,
          stem: "(2)",
          options: [
            "vanishes",
            "evaporates",
            "hesitates",
            "develops",
            "dissolves"
          ],
          answer: 3,
          why: "Devamında kıyıların 'both bulges'tan geçtiği söylendiğine göre karşı tarafta ikinci bir kabartı ortaya çıkar: develops (oluşur).",
          wrong: [
            "'Kaybolur' denseydi sonraki cümledeki 'both bulges' anlamsız kalırdı.",
            "'Buharlaşır' su için kullanılır; kabartının varlığını açıklamaz.",
            "'Tereddüt eder' cansız bir su kabartısı için kullanılamaz.",
            "",
            "'Çözünür, dağılır' kabartının yok olduğunu söyler; iki kabartı bilgisiyle çelişir."
          ],
          tr: "Çekimin en zayıf olduğu karşı tarafta ise ikinci bir kabartı oluşur.",
          keywords: [
            ["develop", "oluşmak, gelişmek"],
            ["opposite", "karşı"]
          ],
          tip: "Cloze'da kelime boşluğunun kanıtı çoğu kez bir sonraki cümlededir (both bulges)."
        },
        {
          id: "ex08-cz-1-3",
          type: "cloze",
          topic: "conjunctions",
          level: 2,
          stem: "(3)",
          options: [
            "because",
            "although",
            "unless",
            "so that",
            "as if"
          ],
          answer: 1,
          why: "Güneş'in de payı olduğu söylenip etkisinin daha küçük olduğu belirtiliyor; bu sınırlama karşıtlık bağlacı ister.",
          wrong: [
            "Etkinin küçük olması, Güneş'in rol oynamasının sebebi olamaz.",
            "",
            "'-medikçe' koşulu burada anlamsızdır; bilgi koşul değil olgudur.",
            "Amaç bildirir; Güneş'in etkisi bir amaç taşımaz.",
            "'-mış gibi' gerçek dışı benzetme kurar; oysa verilen bilgi gerçektir."
          ],
          tr: "Güneş'in de payı vardır, ancak etkisi Ay'ınkinin yarısından azdır.",
          keywords: [
            ["play a part", "payı olmak, rol oynamak"],
            ["influence", "etki"]
          ],
          tip: "Virgülden sonraki although, ilk bilgiyi sınırlayan bir ek bilgi getirir."
        },
        {
          id: "ex08-cz-1-4",
          type: "cloze",
          topic: "passive",
          level: 2,
          stem: "(4)",
          options: [
            "forces",
            "has forced",
            "is forced",
            "had been forced",
            "was being forced"
          ],
          answer: 2,
          why: "Su itme eylemini yapan değil, dar alana itilen ögedir (edilgen); paragraf genel gerçekleri present simple ile anlattığı için is forced uygundur.",
          wrong: [
            "Etkendir ve nesne ister; suyun neyi ittiği belirtilmemiştir.",
            "Hem etkendir hem nesnesi yoktur.",
            "",
            "Çatı doğru; ancak past perfect geniş zamanla anlatılan genel gerçeğe uymaz (climbs).",
            "Geçmişteki belirli bir anı anlatır; paragraf ise genel bir olguyu açıklar."
          ],
          tr: "Huni biçimli koylarda gelen su giderek daralan bir alana itilir, bu yüzden seviyesi çarpıcı biçimde yükselir.",
          keywords: [
            ["force into", "-e doğru itmek, zorla sokmak"],
            ["ever narrower", "giderek daralan"]
          ],
          tip: "Fiilin nesnesi yoksa ve özne etkileniyorsa edilgen ara; zamanı komşu fiilden (climbs) al."
        },
        {
          id: "ex08-cz-1-5",
          type: "cloze",
          topic: "collocations",
          level: 2,
          stem: "(5)",
          options: [
            "drawback",
            "obligation",
            "resemblance",
            "advantage",
            "shortage"
          ],
          answer: 3,
          why: "'an advantage over' (-e göre üstünlük) kalıbı ve iki noktadan sonraki olumlu özellik (önceden tahmin edilebilirlik) bu kelimeyi gösterir.",
          wrong: [
            "'Sakınca' olumsuzdur; tahmin edilebilirlik ise olumlu bir özelliktir.",
            "'Yükümlülük' over ile bu anlamda kullanılmaz ve bağlama uymaz.",
            "'Benzerlik' over değil to alır; burada ayrıca fark vurgulanıyor.",
            "",
            "'Kıtlık' of alır ve enerji türlerinin karşılaştırılmasına uymaz."
          ],
          tr: "Gelgit enerjisinin rüzgâr ve güneş enerjisine göre açık bir üstünlüğü vardır.",
          keywords: [
            ["advantage over", "-e göre üstünlük"],
            ["predict", "tahmin etmek"]
          ],
          tip: "İki nokta üst üste boşluktaki kelimeyi açıklar; açıklamanın olumlu mu olumsuz mu olduğuna bak."
        }
      ]
    },
    {
      id: "ex08-cz-2",
      exam: "ex08",
      type: "cloze",
      topic: "cloze",
      level: 2,
      title: "Rethinking Stress at Work",
      field: "psikoloji",
      text: "For a long time, stress at work was regarded as a private weakness that had to be (1)---- in silence. Over the past few decades, however, research (2)---- a very different picture. What harms workers most, it seems, is not the amount of work itself but the combination of heavy demands and little control (3)---- how and when tasks are done. A nurse who is free to organise her own shift, (4)----, may cope better than a clerk whose every move is timed, even if her duties are heavier. Some companies have responded by offering relaxation classes or meditation apps. (5)---- such measures may bring temporary relief, they rarely address the underlying causes. Lasting improvement usually requires changes in the way work is designed, not merely in the way individuals react to it.",
      tr: "İş yerinde stres uzun süre, sessizce katlanılması gereken kişisel bir zayıflık olarak görüldü. Ancak son birkaç on yılda araştırmalar çok farklı bir tablo ortaya koymuştur. Görünüşe göre çalışanlara en çok zarar veren, iş miktarının kendisi değil, ağır taleplerle işlerin nasıl ve ne zaman yapılacağı üzerinde çok az denetime sahip olmanın birleşimidir. Örneğin kendi vardiyasını düzenlemekte özgür olan bir hemşire, görevleri daha ağır olsa bile her hareketi süreyle ölçülen bir büro memurundan daha iyi başa çıkabilir. Bazı şirketler buna gevşeme dersleri ya da meditasyon uygulamaları sunarak karşılık vermiştir. Bu tür önlemler geçici bir rahatlama getirebilse de altta yatan nedenleri nadiren ele alır. Kalıcı iyileşme genellikle yalnızca bireylerin işe tepki verme biçiminde değil, işin tasarlanma biçiminde değişiklik gerektirir.",
      glossary: [
        ["regard as", "olarak görmek"],
        ["demand", "talep, beklenti"],
        ["shift", "vardiya"],
        ["cope", "başa çıkmak"],
        ["clerk", "büro memuru"],
        ["temporary relief", "geçici rahatlama"],
        ["address", "ele almak, çözmeye çalışmak"],
        ["underlying", "altta yatan"],
        ["lasting", "kalıcı"]
      ],
      questions: [
        {
          id: "ex08-cz-2-1",
          type: "cloze",
          topic: "context_meaning",
          level: 2,
          stem: "(1)",
          options: [
            "endured",
            "celebrated",
            "rewarded",
            "exaggerated",
            "advertised"
          ],
          answer: 0,
          why: "Stres 'private weakness' sayıldığına göre 'in silence' ile sessizce katlanılan bir şeydir: endure = katlanmak.",
          wrong: [
            "",
            "'Kutlanan' bir şey zayıflık olarak görülmez.",
            "'Ödüllendirilen' zayıflık fikriyle çelişir.",
            "'Abartılan' ile 'in silence' (sessizce) bağdaşmaz.",
            "'Duyurulan, reklamı yapılan' hem private hem in silence ile çelişir."
          ],
          tr: "İş yerinde stres uzun süre, sessizce katlanılması gereken kişisel bir zayıflık olarak görüldü.",
          keywords: [
            ["endure", "katlanmak, dayanmak"],
            ["in silence", "sessizce"]
          ],
          tip: "Boşluğun yanındaki zarf öbeğiyle (in silence) uyuşmayan fiilleri hemen ele."
        },
        {
          id: "ex08-cz-2-2",
          type: "cloze",
          topic: "tenses",
          level: 2,
          stem: "(2)",
          options: [
            "has painted",
            "had painted",
            "will have painted",
            "was painting",
            "is painted"
          ],
          answer: 0,
          why: "'Over the past few decades' geçmişten bugüne uzanan süre bildirir ve present perfect ister.",
          wrong: [
            "",
            "Past perfect için geçmişte bir referans noktası gerekir; süre bugüne uzanıyor.",
            "Gelecekte tamamlanacak eylem anlatır; cümle şimdiye kadarki birikimden söz ediyor.",
            "Geçmişte belirli bir anda süren eylemi anlatır; 'past few decades' ile uyuşmaz.",
            "Edilgendir ve ardından nesne (a picture) alamaz; araştırma tabloyu çizen öznedir."
          ],
          tr: "Ancak son birkaç on yılda araştırmalar çok farklı bir tablo ortaya koymuştur.",
          keywords: [
            ["paint a picture", "bir tablo çizmek, ortaya koymak"],
            ["decade", "on yıl"]
          ],
          tip: "over/for/in the past ... years → present perfect."
        },
        {
          id: "ex08-cz-2-3",
          type: "cloze",
          topic: "prepositions",
          level: 2,
          stem: "(3)",
          options: [
            "at",
            "over",
            "into",
            "from",
            "to"
          ],
          answer: 1,
          why: "'have control over something' (bir şey üzerinde denetim sahibi olmak) kalıbı gerekir.",
          wrong: [
            "'control at' böyle bir nesne ilişkisi kurmaz.",
            "",
            "'into' yön/dönüşüm bildirir; control ile kullanılmaz.",
            "'control from' denetimin kaynağını/yerini anlatır; neyin denetlendiğini vermez.",
            "Türkçedeki '-e' yanıltabilir; control ismi nesnesini to ile almaz."
          ],
          tr: "Çalışanlara en çok zarar veren, ağır taleplerle işlerin nasıl ve ne zaman yapılacağı üzerinde çok az denetime sahip olmanın birleşimidir.",
          keywords: [
            ["control over", "üzerinde denetim"],
            ["combination", "birleşim"]
          ],
          tip: "control, power, authority, influence + over kalıplarını birlikte öğren."
        },
        {
          id: "ex08-cz-2-4",
          type: "cloze",
          topic: "conjunctions",
          level: 2,
          stem: "(4)",
          options: [
            "otherwise",
            "likewise",
            "for example",
            "nonetheless",
            "instead"
          ],
          answer: 2,
          why: "Önceki cümle genel ilkeyi (denetim azlığı zararlıdır) verir; hemşire-memur karşılaştırması bunun somut örneğidir.",
          wrong: [
            "'Aksi takdirde' bir koşulun gerçekleşmemesini anlatır; burada koşul yoktur.",
            "'Benzer şekilde' ikinci bir paralel durum ister; henüz ilk örnek veriliyor.",
            "",
            "'Buna rağmen' zıtlık kurar; oysa hemşire örneği ilkeyi doğrular.",
            "'Onun yerine' bir seçeneğin yerine geçeni bildirir; ortada değiştirilen bir şey yok."
          ],
          tr: "Örneğin kendi vardiyasını düzenlemekte özgür olan bir hemşire, her hareketi süreyle ölçülen bir büro memurundan daha iyi başa çıkabilir.",
          keywords: [
            ["cope", "başa çıkmak"],
            ["shift", "vardiya"]
          ],
          tip: "Genel yargıdan sonra tekil bir kişi/olay (a nurse, a town) geliyorsa örnekleme bağlacı ara."
        },
        {
          id: "ex08-cz-2-5",
          type: "cloze",
          topic: "conjunctions",
          level: 1,
          stem: "(5)",
          options: [
            "While",
            "Because",
            "Unless",
            "In case",
            "As though"
          ],
          answer: 0,
          why: "Geçici rahatlama (olumlu) ile nedenlere inememe (olumsuz) arasında karşıtlık var; cümle başında while = -se de.",
          wrong: [
            "",
            "Rahatlama getirmeleri, nedenleri ele almamalarının sebebi değildir.",
            "'Getirmedikçe' anlamı mantığı bozar.",
            "Önlem bildirir; iki olgu arasındaki karşıtlığı vermez.",
            "Gerçek dışı benzetme kurar; ana cümleyle bağ oluşturmaz."
          ],
          tr: "Bu tür önlemler geçici bir rahatlama getirebilse de altta yatan nedenleri nadiren ele alır.",
          keywords: [
            ["temporary", "geçici"],
            ["address", "ele almak"]
          ],
          tip: "Bir yarısı olumlu, diğer yarısı 'rarely/hardly' ile olumsuzsa zıtlık bağlacı gerekir."
        }
      ]
    },
    {
      id: "ex08-rd-1",
      exam: "ex08",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "What Pinatubo Taught Us about Climate",
      field: "çevre",
      text: "Volcanic eruptions are commonly associated with lava and falling ash, yet their most far-reaching effects are produced by something far less visible: sulphur dioxide. When an eruption is powerful enough to inject this gas into the stratosphere, it combines with water to form tiny droplets of sulphuric acid. These reflect part of the incoming sunlight back into space and so cool the surface below. Ash, by contrast, is too heavy to remain in the air for long and usually settles within weeks.\nThe eruption of Mount Pinatubo in the Philippines in 1991 provided scientists with a rare opportunity to test this idea. Soon afterwards, climate modellers predicted that average temperatures would fall by roughly half a degree Celsius before recovering over the next few years. When measurements confirmed the forecast, confidence in the models grew considerably.\nNot every large eruption, however, leaves such a mark. What matters is less the volume of rock expelled than the amount of sulphur released and the height it reaches. Eruptions near the equator also tend to have wider effects, since air currents can carry their droplets into both hemispheres.\nSome researchers have cited Pinatubo in support of deliberately spraying similar particles into the atmosphere to offset global warming. Others respond that the comparison is misleading. The cooling that followed 1991 was brief and was accompanied by reduced rainfall in several regions, whereas an artificial programme would have to be kept going for decades, with consequences that no single eruption can reveal.",
      tr: "Volkanik patlamalar genellikle lav ve yağan külle ilişkilendirilir; oysa en geniş kapsamlı etkilerini çok daha az görünür bir şey, kükürt dioksit yaratır. Bir patlama bu gazı stratosfere gönderecek kadar güçlü olduğunda gaz suyla birleşerek minik sülfürik asit damlacıkları oluşturur. Bunlar gelen güneş ışığının bir kısmını uzaya geri yansıtır ve böylece aşağıdaki yüzeyi soğutur. Kül ise havada uzun süre kalamayacak kadar ağırdır ve genellikle haftalar içinde çöker.\nFilipinler'deki Pinatubo Yanardağı'nın 1991'deki patlaması, bilim insanlarına bu fikri sınamak için ender bir fırsat sundu. Patlamadan kısa süre sonra iklim modelcileri, ortalama sıcaklıkların kabaca yarım santigrat derece düşeceğini, ardından sonraki birkaç yılda toparlanacağını öngördü. Ölçümler bu tahmini doğrulayınca modellere duyulan güven önemli ölçüde arttı.\nAncak her büyük patlama böyle bir iz bırakmaz. Önemli olan, püskürtülen kayanın hacminden çok, salınan kükürt miktarı ve ulaştığı yüksekliktir. Ekvatora yakın patlamaların etkileri de daha geniş olma eğilimindedir; çünkü hava akımları damlacıkları her iki yarım küreye de taşıyabilir.\nBazı araştırmacılar, küresel ısınmayı dengelemek için atmosfere bilinçli olarak benzer parçacıklar püskürtülmesini desteklemek üzere Pinatubo'yu örnek göstermiştir. Diğerleri bu karşılaştırmanın yanıltıcı olduğu yanıtını vermektedir. 1991'in ardından gelen soğuma kısa sürmüş ve birkaç bölgede yağışların azalmasıyla birlikte yaşanmıştır; oysa yapay bir programın, tek bir patlamanın ortaya koyamayacağı sonuçlarla, onlarca yıl sürdürülmesi gerekecektir.",
      glossary: [
        ["eruption", "(yanardağ) patlama"],
        ["far-reaching", "geniş kapsamlı"],
        ["inject", "enjekte etmek, göndermek"],
        ["droplet", "damlacık"],
        ["settle", "çökmek, yere inmek"],
        ["expel", "püskürtmek, dışarı atmak"],
        ["hemisphere", "yarım küre"],
        ["cite", "örnek/kaynak göstermek"],
        ["offset", "dengelemek, telafi etmek"],
        ["misleading", "yanıltıcı"]
      ],
      questions: [
        {
          id: "ex08-rd-1-1",
          type: "reading",
          topic: "reading",
          level: 1,
          stem: "According to the passage, ash affects the climate less than sulphur dioxide does because ----.",
          options: [
            "it absorbs sunlight instead of reflecting it into space",
            "it is released in smaller quantities than the gas",
            "it falls out of the air within a relatively short time",
            "it turns into acid before reaching the stratosphere",
            "it is carried by air currents into only one hemisphere"
          ],
          answer: 2,
          why: "Metinde külün havada uzun süre kalamayacak kadar ağır olduğu ve haftalar içinde çöktüğü belirtilir; doğru seçenek bunun başka sözcüklerle ifadesidir.",
          wrong: [
            "Külün güneş ışığını soğurduğundan metinde söz edilmez.",
            "Kül ile gazın miktarı karşılaştırılmaz; sebep ağırlıktır.",
            "",
            "Asit damlacıklarına dönüşen kül değil, kükürt dioksittir.",
            "Yarım küre bilgisi damlacıklar için verilir, kül için değil."
          ],
          tr: "Parçaya göre kül, iklimi kükürt dioksitten daha az etkiler, çünkü nispeten kısa sürede havadan düşer.",
          keywords: [
            ["settle", "çökmek"],
            ["relatively", "nispeten"]
          ],
          tip: "Detay sorusunda 'by contrast' gibi işaretlerin geçtiği cümleyi bul; cevap onun eş anlamlısıdır."
        },
        {
          id: "ex08-rd-1-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The Pinatubo eruption strengthened confidence in climate models because ----.",
          options: [
            "they had predicted when the volcano was going to erupt",
            "the cooling turned out to be greater than they had suggested",
            "they had been redesigned in the light of earlier eruptions",
            "the temperature change they had forecast was later observed",
            "they correctly foresaw a permanent fall in temperatures"
          ],
          answer: 3,
          why: "Modelciler yaklaşık yarım derecelik düşüşü öngörmüş, ölçümler de bunu doğrulamıştır.",
          wrong: [
            "Tahmin patlamanın zamanıyla değil, patlamadan sonraki sıcaklıkla ilgilidir.",
            "Ölçümler tahmini aşmamış, doğrulamıştır.",
            "Modellerin yeniden tasarlandığı metinde yer almaz.",
            "",
            "Öngörülen düşüş kalıcı değildir; birkaç yılda toparlanma beklenmiştir."
          ],
          tr: "Pinatubo patlaması iklim modellerine güveni artırdı, çünkü modellerin öngördüğü sıcaklık değişimi sonradan gözlemlendi.",
          keywords: [
            ["forecast", "tahmin etmek"],
            ["confirm", "doğrulamak"]
          ],
          tip: "Bir kısmı doğru olan seçeneklerde tek sözcük (permanent, greater) yanlışı yaratır; sonuna kadar oku."
        },
        {
          id: "ex08-rd-1-3",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "It can be inferred from the passage that an eruption that expels a huge volume of rock but very little sulphur ----.",
          options: [
            "would cool the planet for longer than Pinatubo did",
            "would probably have only a slight effect on global temperatures",
            "must have taken place far away from the equator",
            "would reduce rainfall in many regions without lowering temperatures",
            "could serve as a better model for artificial cooling"
          ],
          answer: 1,
          why: "Metne göre belirleyici olan kaya hacmi değil kükürt miktarıdır; kükürt azsa yansıtıcı damlacıklar ve soğuma da az olur.",
          wrong: [
            "Kükürt az olacağı için daha uzun soğuma beklenemez; metnin mantığıyla çelişir.",
            "",
            "Ekvatora uzaklık etkinin yayılmasıyla ilgilidir; kükürt miktarını belirlediği söylenmez.",
            "Yağış azalması soğumayla birlikte anılır; tek başına ortaya çıkacağı söylenmez.",
            "Yapay soğutma kükürt parçacıklarına dayanır; az kükürtlü patlama ona iyi bir örnek olamaz."
          ],
          tr: "Parçadan, çok büyük hacimde kaya ama çok az kükürt püskürten bir patlamanın küresel sıcaklıklar üzerinde muhtemelen yalnızca hafif bir etkisi olacağı çıkarılabilir.",
          keywords: [
            ["volume", "hacim"],
            ["slight", "hafif, az"]
          ],
          tip: "'less X than Y' = X'ten çok Y. Çıkarım sorusunda bu ilkeyi yeni duruma uygula."
        },
        {
          id: "ex08-rd-1-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "The author mentions the reduced rainfall that accompanied the cooling after 1991 in order to ----.",
          options: [
            "show why some researchers doubt the case for artificial cooling",
            "explain why the droplets disappeared from the air so quickly",
            "suggest that climate models had failed to predict the cooling",
            "argue that volcanic eruptions are the main cause of droughts",
            "prove that sulphur was not responsible for the fall in temperature"
          ],
          answer: 0,
          why: "Yağış bilgisi, karşılaştırmayı yanıltıcı bulan araştırmacıların gerekçeleri arasında verilir; yapay soğutma önerisine duyulan kuşkuyu açıklar.",
          wrong: [
            "",
            "Damlacıkların yok olmasıyla yağış arasında bağ kurulmaz.",
            "Modellerin tahmini doğrulanmıştır.",
            "Metin birkaç bölgeden söz eder; kuraklıkların ana nedeni iddiası aşırı genellemedir.",
            "Metin soğumayı açıkça kükürt damlacıklarına bağlar."
          ],
          tr: "Yazar, 1991 sonrasındaki soğumaya eşlik eden yağış azalmasından, bazı araştırmacıların yapay soğutma düşüncesine neden kuşkuyla baktığını göstermek için söz eder.",
          keywords: [
            ["accompany", "eşlik etmek"],
            ["doubt", "kuşku duymak"],
            ["the case for", "-in lehindeki gerekçeler"]
          ],
          tip: "Amaç sorusunda ayrıntıya değil, o ayrıntının hangi görüşü desteklediğine bak."
        }
      ]
    },
    {
      id: "ex08-rd-2",
      exam: "ex08",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "Willpower or Surroundings?",
      field: "sağlık",
      text: "Public discussion of obesity has traditionally centred on personal responsibility: people gain weight, it is assumed, because they eat too much and move too little. While this is true in a narrow sense, it leaves an awkward question unanswered. If willpower were the key, why should it have collapsed in almost every industrialised country within the space of a few decades?\nA growing number of researchers look for the answer in what they call the food environment, that is, the range of foods that are available, affordable and advertised in the places where people live. Since the 1970s, energy-dense processed products have become cheaper, portions have grown, and snacks have found their way into petrol stations, pharmacies and schools. In some poor districts, meanwhile, the nearest shop selling fresh vegetables may be several kilometres away. Under such conditions, the healthy choice is rarely the easy one.\nThis view has shaped a number of policies. Several countries, including Mexico, have introduced taxes on sugary drinks, and purchases have generally fallen. Chile has gone further by requiring black warning labels on the front of unhealthy products. Whether these steps will reduce obesity itself is harder to establish, since body weight changes slowly and is affected by many factors at once.\nCritics complain that such measures treat adults like children. Yet they overlook the fact that our choices are already being steered, by supermarkets that place sweets beside the checkout and by companies that spend fortunes on advertising. The real question is not whether the environment should influence what we eat, but who should design it and for what purpose.",
      tr: "Obeziteye ilişkin kamuoyu tartışmaları geleneksel olarak kişisel sorumluluk üzerinde yoğunlaşmıştır: İnsanların çok yiyip az hareket ettikleri için kilo aldığı varsayılır. Bu, dar anlamda doğru olsa da rahatsız edici bir soruyu yanıtsız bırakır. Anahtar irade gücü olsaydı, bu irade neden neredeyse bütün sanayileşmiş ülkelerde birkaç on yıl gibi bir sürede çökmüş olsun?\nGiderek artan sayıda araştırmacı yanıtı gıda ortamı dedikleri şeyde, yani insanların yaşadığı yerlerde erişilebilir, satın alınabilir ve reklamı yapılan gıdaların tümünde arıyor. 1970'lerden bu yana enerji yoğun işlenmiş ürünler ucuzladı, porsiyonlar büyüdü ve atıştırmalıklar benzin istasyonlarına, eczanelere ve okullara kadar girdi. Bu arada bazı yoksul semtlerde taze sebze satan en yakın dükkân kilometrelerce uzakta olabiliyor. Böyle koşullarda sağlıklı seçim nadiren kolay olan seçimdir.\nBu görüş bir dizi politikaya biçim vermiştir. Aralarında Meksika'nın da bulunduğu birkaç ülke şekerli içeceklere vergi getirmiş ve satın alımlar genel olarak düşmüştür. Şili daha da ileri giderek sağlıksız ürünlerin ön yüzünde siyah uyarı etiketlerini zorunlu kılmıştır. Bu adımların obezitenin kendisini azaltıp azaltmayacağını saptamak ise daha zordur; çünkü vücut ağırlığı yavaş değişir ve aynı anda pek çok etkenden etkilenir.\nEleştirenler, bu tür önlemlerin yetişkinlere çocuk muamelesi yaptığından yakınıyor. Oysa seçimlerimizin, tatlıları kasanın yanına yerleştiren süpermarketler ve reklama servet harcayan şirketler tarafından zaten yönlendirildiği gerçeğini gözden kaçırıyorlar. Asıl soru, çevrenin ne yediğimizi etkileyip etkilememesi gerektiği değil, onu kimin ve hangi amaçla tasarlaması gerektiğidir.",
      glossary: [
        ["willpower", "irade gücü"],
        ["awkward", "rahatsız edici, zor"],
        ["affordable", "satın alınabilir"],
        ["energy-dense", "enerji yoğun"],
        ["processed", "işlenmiş"],
        ["portion", "porsiyon"],
        ["establish", "saptamak, kanıtlamak"],
        ["overlook", "gözden kaçırmak"],
        ["steer", "yönlendirmek"],
        ["checkout", "kasa"]
      ],
      questions: [
        {
          id: "ex08-rd-2-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The main point of the passage is that ----.",
          options: [
            "taxes on sugary drinks are the most effective means of preventing obesity",
            "the surroundings in which people obtain food play a major role in obesity",
            "weight gain has little to do with how much people eat or how active they are",
            "obesity is chiefly a problem of districts where fresh food cannot be found",
            "governments should leave food companies free to regulate their own advertising"
          ],
          answer: 1,
          why: "Metin irade açıklamasını yetersiz bulur, gıda ortamını tanıtır, politikaları ve itirazları bu çerçevede tartışır; bütün paragrafları kapsayan görüş budur.",
          wrong: [
            "Vergi yalnızca bir örnektir ve obeziteye etkisinin saptanmasının zor olduğu söylenir.",
            "",
            "Metin bu açıklamayı dar anlamda doğru kabul eder; reddetmez.",
            "Yoksul semtler bir ayrıntıdır; sorun neredeyse bütün sanayileşmiş ülkelerdedir.",
            "Metin böyle bir öneride bulunmaz; şirketlerin yönlendirmesine eleştirel yaklaşır."
          ],
          tr: "Parçanın ana düşüncesi, insanların yiyecek edindiği çevrenin obezitede önemli bir rol oynadığıdır.",
          keywords: [
            ["surroundings", "çevre"],
            ["play a role", "rol oynamak"]
          ],
          tip: "Ana fikir seçeneği her paragrafı kapsamalı; tek örneği büyüten seçeneği ele."
        },
        {
          id: "ex08-rd-2-2",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "The author asks the question at the end of the first paragraph in order to ----.",
          options: [
            "cast doubt on a purely individual explanation of obesity",
            "suggest that self-control can be strengthened by training",
            "show that people in the past had stronger characters",
            "question whether obesity has really become more common",
            "criticise industrialised countries for ignoring the problem"
          ],
          answer: 0,
          why: "Soru, iradenin her yerde aynı anda çökmesinin inandırıcı olmadığını sezdirir; böylece yalnızca bireyi sorumlu tutan açıklamayı sorgular.",
          wrong: [
            "",
            "İradenin eğitilebilirliği metinde ele alınmaz.",
            "Tam tersine, iradenin birden zayıfladığı fikri tuhaf bulunur.",
            "Artış sorgulanmaz; veri kabul edilip nedeni aranır.",
            "Soru ülkelerin ihmaliyle değil, açıklamanın yetersizliğiyle ilgilidir."
          ],
          tr: "Yazar ilk paragrafın sonundaki soruyu, obezitenin yalnızca bireysel bir açıklamasına kuşku düşürmek için sorar.",
          keywords: [
            ["cast doubt on", "-e kuşku düşürmek"],
            ["purely", "yalnızca"]
          ],
          tip: "'If ... were the key, why ...?' türü sorular bilgi istemez; karşı görüşü çürütür."
        },
        {
          id: "ex08-rd-2-3",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "It is understood from the passage that the policies introduced so far ----.",
          options: [
            "have had no measurable influence on what consumers buy",
            "have been withdrawn in places where they were unpopular",
            "are concerned mainly with limiting the size of portions",
            "have not yet been clearly shown to reduce obesity",
            "have proved more successful in Mexico than in Chile"
          ],
          answer: 3,
          why: "Metin, bu adımların obezitenin kendisini azaltıp azaltmayacağını saptamanın zor olduğunu söyler; yani kesin kanıt yoktur.",
          wrong: [
            "Şekerli içecek alımlarının genel olarak düştüğü belirtilir.",
            "Politikaların geri çekildiğinden söz edilmez.",
            "Porsiyonların büyümesi neden olarak anılır; politikalar vergi ve etikettir.",
            "",
            "Şili'nin 'daha ileri gitmesi' önlemin kapsamıyla ilgilidir; başarı karşılaştırması yoktur."
          ],
          tr: "Parçadan, şimdiye kadar getirilen politikaların obeziteyi azalttığının henüz açıkça gösterilmediği anlaşılmaktadır.",
          keywords: [
            ["measurable", "ölçülebilir"],
            ["withdraw", "geri çekmek"]
          ],
          tip: "Satın alımın azalması ile obezitenin azalması ayrı şeylerdir; metnin hangisini kanıtladığını ayır."
        },
        {
          id: "ex08-rd-2-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "The author's attitude towards the critics who say the measures treat adults like children can best be described as ----.",
          options: [
            "sympathetic, as adults should be free to eat whatever they like",
            "indifferent, as the environment has no real effect on our diet",
            "unconvinced, as people's choices are already being influenced by others",
            "supportive, as the measures have failed to change what people buy",
            "uncertain, as it is not clear what the critics are objecting to"
          ],
          answer: 2,
          why: "'Yet they overlook the fact that ...' ifadesi yazarın eleştiriyi yetersiz bulduğunu, gerekçesinin de seçimlerin zaten yönlendirilmesi olduğunu gösterir.",
          wrong: [
            "Yazar eleştirenlere katılmaz; 'overlook' sözcüğü bunu gösterir.",
            "Yazar çevrenin etkisini savunur ve konuya kayıtsız değildir.",
            "",
            "Hem tutum yanlıştır hem de alımların düştüğü bilgisiyle çelişir.",
            "Eleştirinin içeriği açıkça verilir ve yazar net bir karşılık sunar."
          ],
          tr: "Yazarın, önlemlerin yetişkinlere çocuk muamelesi yaptığını söyleyen eleştirmenlere karşı tutumu en iyi 'ikna olmamış' diye tanımlanabilir; çünkü insanların seçimleri zaten başkalarınca etkilenmektedir.",
          keywords: [
            ["unconvinced", "ikna olmamış"],
            ["overlook", "gözden kaçırmak"]
          ],
          tip: "Tutum sorularında hem sıfatı hem 'as ...' gerekçesini metinle doğrula."
        }
      ]
    },
    {
      id: "ex08-rd-3",
      exam: "ex08",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "When Languages Fall Silent",
      field: "sosyal bilimler",
      text: "Of the roughly seven thousand languages spoken today, linguists fear that as many as half may fall silent by the end of this century. The process is seldom sudden. Typically, parents who have been mocked or disadvantaged because of their mother tongue decide to raise their children in a more prestigious one, convinced that it will open doors to education and employment. Within two or three generations, a language once used in markets and at ceremonies survives only in the memories of a few elderly speakers.\nSome observers regard this as natural, or even welcome: a world with fewer languages, they argue, would be a world with fewer misunderstandings. This reasoning is weak. Civil wars have repeatedly divided people who shared a single language, while multilingual societies such as Switzerland have enjoyed long periods of peace. What disappears with a language, moreover, is not merely a set of labels. Many small communities have names for plants, soils and winds that have never been recorded elsewhere, and when the words go, the knowledge stored in them often goes too.\nLoss is not always irreversible. Māori, which had been retreating for decades in New Zealand, gained new ground after grandparents began teaching it to infants in 'language nests' in the early 1980s. Such successes, however, have one thing in common: they were driven by the speakers themselves rather than by visiting experts. Recordings and dictionaries are valuable, but they preserve a language much as a museum preserves a butterfly. Only when children argue, joke and dream in it can it be said to be alive.",
      tr: "Dil bilimciler, bugün konuşulan kabaca yedi bin dilin yarısı kadarının bu yüzyılın sonuna dek sessizliğe gömülmesinden korkuyor. Süreç nadiren ani olur. Genellikle ana dilleri yüzünden alay edilmiş ya da dezavantajlı duruma düşürülmüş ebeveynler, eğitim ve iş kapılarını açacağına inandıkları için çocuklarını daha saygın bir dille yetiştirmeye karar verir. İki üç kuşak içinde, bir zamanlar pazarlarda ve törenlerde kullanılan bir dil yalnızca birkaç yaşlı konuşurun belleğinde yaşar.\nBazı gözlemciler bunu doğal, hatta sevindirici bulur: Daha az dilin olduğu bir dünyanın daha az yanlış anlamanın olduğu bir dünya olacağını savunurlar. Bu akıl yürütme zayıftır. İç savaşlar tek bir dili paylaşan insanları defalarca bölmüş, İsviçre gibi çok dilli toplumlar ise uzun barış dönemleri yaşamıştır. Üstelik bir dille birlikte yok olan yalnızca bir etiketler dizisi değildir. Birçok küçük topluluğun bitkiler, topraklar ve rüzgârlar için başka hiçbir yerde kayda geçmemiş adları vardır ve sözcükler gidince içlerinde saklı bilgi de çoğu zaman gider.\nKayıp her zaman geri döndürülemez değildir. Yeni Zelanda'da onlarca yıldır gerilemekte olan Maori dili, 1980'lerin başında büyükanne ve büyükbabaların onu 'dil yuvaları'nda küçük çocuklara öğretmeye başlamasının ardından yeniden yaygınlaştı. Ancak bu tür başarıların ortak bir yanı vardır: Dışarıdan gelen uzmanlar değil, konuşurların kendileri tarafından yürütülmüşlerdir. Kayıtlar ve sözlükler değerlidir, ama bir dili tıpkı bir müzenin bir kelebeği koruduğu gibi korurlar. Bir dilin yaşadığı ancak çocuklar o dilde tartıştığında, şakalaştığında ve rüya gördüğünde söylenebilir.",
      glossary: [
        ["mother tongue", "ana dil"],
        ["mock", "alay etmek"],
        ["prestigious", "saygın"],
        ["convinced", "ikna olmuş, emin"],
        ["observer", "gözlemci"],
        ["reasoning", "akıl yürütme"],
        ["multilingual", "çok dilli"],
        ["irreversible", "geri döndürülemez"],
        ["retreat", "gerilemek"],
        ["infant", "küçük çocuk, bebek"],
        ["preserve", "korumak"]
      ],
      questions: [
        {
          id: "ex08-rd-3-1",
          type: "reading",
          topic: "reading",
          level: 1,
          stem: "According to the passage, many parents stop passing on their mother tongue because ----.",
          options: [
            "they are no longer able to speak it fluently themselves",
            "it is not permitted to be used in markets or at ceremonies",
            "elderly members of the community refuse to teach it",
            "they believe another language will offer their children better opportunities",
            "it lacks the vocabulary needed for modern education"
          ],
          answer: 3,
          why: "Metinde ebeveynlerin, daha saygın bir dilin eğitim ve iş kapılarını açacağına inandığı söylenir; seçenek bunun eş anlamlı ifadesidir.",
          wrong: [
            "Ebeveynler dili bilir; bilinçli olarak başka dili seçerler.",
            "Pazar ve tören dilin eski kullanım alanlarıdır; yasaktan söz edilmez.",
            "Yaşlılar dili son hatırlayanlardır; Maori örneğinde öğreten de onlardır.",
            "",
            "Dillerin sözcük yetersizliği ileri sürülmez."
          ],
          tr: "Parçaya göre birçok ebeveyn, başka bir dilin çocuklarına daha iyi fırsatlar sunacağına inandığı için ana dilini aktarmayı bırakır.",
          keywords: [
            ["pass on", "aktarmak"],
            ["opportunity", "fırsat"]
          ],
          tip: "'open doors to' gibi mecazlar seçeneklerde düz anlamıyla (offer opportunities) karşına çıkar."
        },
        {
          id: "ex08-rd-3-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The author mentions Switzerland in order to ----.",
          options: [
            "give an example of a country that has revived a dying language",
            "challenge the claim that having fewer languages would reduce conflict",
            "explain how small languages can be protected by the law",
            "show that wealthy societies are not affected by language loss",
            "recommend that every child should be taught several languages"
          ],
          answer: 1,
          why: "İsviçre, 'daha az dil, daha az yanlış anlama' görüşünü zayıf bulan yazarın karşı örneğidir: çok dilli ama barışçıl.",
          wrong: [
            "Canlandırma örneği Yeni Zelanda'daki Maori dilidir.",
            "",
            "Yasal korumadan söz edilmez.",
            "Zenginlik ile dil kaybı arasında bağ kurulmaz.",
            "Metin dil öğretimi konusunda böyle bir öneri sunmaz."
          ],
          tr: "Yazar İsviçre'den, daha az dil olmasının çatışmayı azaltacağı iddiasına karşı çıkmak için söz eder.",
          keywords: [
            ["challenge", "karşı çıkmak, sorgulamak"],
            ["claim", "iddia"]
          ],
          tip: "Örneğin hemen öncesindeki yargıyı bul ('This reasoning is weak'): örnek onu destekler."
        },
        {
          id: "ex08-rd-3-3",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The phrase 'gained new ground' in the last paragraph is closest in meaning to ----.",
          options: [
            "became more widely used",
            "moved to a different region",
            "was given official approval",
            "changed in its structure",
            "caught the interest of experts"
          ],
          answer: 0,
          why: "Maori'nin 'retreating' (gerileyen) durumundan çıkıp çocuklara öğretilmesiyle yaygınlaşması anlatılıyor: gain ground = güç kazanmak, yayılmak.",
          wrong: [
            "",
            "'ground' burada coğrafi yer değil mecazdır; bölge değişikliği anlatılmaz.",
            "Resmî onaydan söz edilmez; gelişmeyi büyükanne ve büyükbabalar başlatmıştır.",
            "Dilin yapısındaki değişim konu edilmez.",
            "Başarının uzmanlardan değil konuşurlardan kaynaklandığı söylenir."
          ],
          tr: "Son paragraftaki 'gained new ground' ifadesi anlamca 'daha yaygın kullanılır hâle geldi' ifadesine en yakındır.",
          keywords: [
            ["gain ground", "güç kazanmak, yayılmak"],
            ["retreat", "gerilemek"]
          ],
          tip: "Deyimi karşıt eylemiyle birlikte oku: retreating → gained ground."
        },
        {
          id: "ex08-rd-3-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "By comparing dictionaries to a museum that preserves a butterfly, the author implies that ----.",
          options: [
            "endangered languages are admired chiefly for their beauty",
            "dictionaries of small languages are rarely accurate",
            "documenting a language is not enough to keep it living",
            "recording a language usually speeds up its disappearance",
            "languages should be displayed where the public can see them"
          ],
          answer: 2,
          why: "Müzedeki kelebek korunmuş ama cansızdır; ardından gelen cümle dilin ancak çocuklar onu kullanınca canlı sayılacağını söyler.",
          wrong: [
            "Benzetme güzelliği değil cansızlığı vurgular.",
            "Sözlüklerin doğruluğu sorgulanmaz; değerli oldukları bile söylenir.",
            "",
            "Kaydın zarar verdiği söylenmez; yalnızca yetersiz olduğu ima edilir.",
            "Müze gerçek bir öneri değil, benzetmedir."
          ],
          tr: "Yazar sözlükleri bir kelebeği koruyan müzeye benzeterek, bir dili belgelemenin onu yaşatmaya yetmediğini ima eder.",
          keywords: [
            ["document", "belgelemek"],
            ["imply", "ima etmek"]
          ],
          tip: "Benzetme sorularında 'iki şeyin ortak yönü ne?' diye sor ve bir sonraki cümleyle doğrula."
        }
      ]
    },
    {
      id: "ex08-rd-4",
      exam: "ex08",
      type: "reading",
      topic: "reading",
      level: 3,
      title: "Beyond the Unavoidable Crash",
      field: "teknoloji",
      text: "Few topics in engineering have captured the imagination of philosophers as quickly as the self-driving vehicle. Much of the debate has revolved around a dramatic scenario: the brakes fail, a collision is unavoidable, and the software must decide whether to endanger its passengers or a group of pedestrians. In a large online survey involving millions of participants, most people preferred to save the greater number of lives, but opinions diverged between regions on questions such as whether the young should be favoured over the old. Other studies uncovered a further complication: although many respondents approved of cars that would sacrifice their occupants for the greater good, they were reluctant to buy one themselves.\nFascinating as they are, such dilemmas may distract us from more pressing matters. Situations with precisely two fatal outcomes hardly ever arise on real roads, and a vehicle that has time to compare the value of human lives probably also has time to slow down. What engineers face every day are humbler choices: how much space to leave a cyclist, how fast to pass a parked bus, how cautious to be in fog. Such choices distribute small amounts of risk among road users. Repeated over billions of journeys, they matter far more than any single emergency.\nThen there is the question of responsibility. When a human driver causes an accident, the law knows where to look. When a machine does, the blame may lie with the manufacturer, the programmer, the owner, or a supervisor who was supposed to be watching. Until this is settled, public trust is likely to remain fragile, however impressive the technology becomes.",
      tr: "Mühendislikte çok az konu filozofların hayal gücünü sürücüsüz araç kadar hızlı ele geçirmiştir. Tartışmanın büyük bölümü dramatik bir senaryo etrafında dönmüştür: Frenler tutmaz, çarpışma kaçınılmazdır ve yazılım, yolcularını mı yoksa bir grup yayayı mı tehlikeye atacağına karar vermek zorundadır. Milyonlarca katılımcının yer aldığı büyük bir çevrim içi ankette çoğu insan daha fazla sayıda canı kurtarmayı tercih etti; ancak gençlerin yaşlılara yeğlenip yeğlenmemesi gibi sorularda bölgeler arasında görüşler ayrıştı. Başka çalışmalar bir güçlüğü daha ortaya çıkardı: Katılımcıların birçoğu daha büyük bir iyilik uğruna içindekileri feda edecek arabaları onaylasa da kendileri böyle bir araba almaya isteksizdi.\nNe kadar büyüleyici olsalar da bu tür ikilemler dikkatimizi daha acil konulardan uzaklaştırabilir. Tam olarak iki ölümcül sonucu olan durumlar gerçek yollarda neredeyse hiç ortaya çıkmaz ve insan yaşamlarının değerini karşılaştıracak zamanı olan bir aracın muhtemelen yavaşlayacak zamanı da vardır. Mühendislerin her gün karşılaştığı seçimler daha mütevazıdır: bir bisikletliye ne kadar mesafe bırakılacağı, park hâlindeki bir otobüsün yanından ne hızla geçileceği, siste ne kadar temkinli olunacağı. Bu tür seçimler, yol kullanıcıları arasında küçük miktarlarda risk dağıtır. Milyarlarca yolculukta yinelendiklerinde tek bir acil durumdan çok daha fazla önem taşırlar.\nBir de sorumluluk sorunu vardır. Bir kazaya insan sürücü yol açtığında hukuk nereye bakacağını bilir. Bir makine yol açtığında ise suç üreticide, programcıda, araç sahibinde ya da izliyor olması gereken bir gözetmende olabilir. Bu çözüme kavuşturulana kadar, teknoloji ne kadar etkileyici hâle gelirse gelsin, kamuoyunun güveni muhtemelen kırılgan kalacaktır.",
      glossary: [
        ["revolve around", "etrafında dönmek"],
        ["collision", "çarpışma"],
        ["endanger", "tehlikeye atmak"],
        ["diverge", "ayrışmak"],
        ["occupant", "araçtaki kişi"],
        ["reluctant", "isteksiz"],
        ["dilemma", "ikilem"],
        ["pressing", "acil"],
        ["humble", "mütevazı"],
        ["blame", "suç, sorumluluk"],
        ["settle", "çözüme kavuşturmak"],
        ["fragile", "kırılgan"]
      ],
      questions: [
        {
          id: "ex08-rd-4-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The studies mentioned in the first paragraph reveal that ----.",
          options: [
            "respondents everywhere agreed that the young should be saved first",
            "people do not always want to own the kind of car they approve of",
            "most people would rather protect passengers than pedestrians",
            "the public is largely unwilling to think about such questions",
            "opinions about self-driving cars depend mainly on their price"
          ],
          answer: 1,
          why: "Katılımcılar içindekileri feda edecek arabaları onaylamış ama kendileri almak istememiştir; seçenek bu tutarsızlığı özetler.",
          wrong: [
            "Gençlerin yeğlenmesi konusunda bölgeler arasında görüş ayrılığı olduğu belirtilir.",
            "",
            "Çoğunluk yolcu/yaya ayrımına göre değil, daha çok can kurtarmaya göre seçmiştir.",
            "Milyonlarca kişinin katıldığı bir anketten söz edilir.",
            "Fiyat metinde hiç geçmez."
          ],
          tr: "İlk paragrafta sözü edilen çalışmalar, insanların onayladıkları türden bir arabaya her zaman sahip olmak istemediğini ortaya koymaktadır.",
          keywords: [
            ["approve of", "onaylamak"],
            ["reveal", "ortaya koymak"]
          ],
          tip: "'although' cümlelerindeki iki yarı çoğu zaman tek bir seçenekte 'tutarsızlık' olarak özetlenir."
        },
        {
          id: "ex08-rd-4-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The word 'they' in the sentence 'they matter far more than any single emergency' refers to ----.",
          options: [
            "people who share the roads with self-driving vehicles",
            "dilemmas in which somebody is certain to be killed",
            "the large numbers of journeys made by car every year",
            "the small amounts of risk that are found in emergencies",
            "everyday decisions about how a vehicle should be driven"
          ],
          answer: 4,
          why: "Önceki cümlenin öznesi 'Such choices'dır: bisikletliye mesafe, otobüsün yanından geçiş hızı, siste temkin. Milyarlarca yolculukta yinelenen bunlardır.",
          wrong: [
            "'road users' yakın bir isimdir; ancak yolculuklarda yinelenen ve acil durumla kıyaslanan, seçimlerdir.",
            "Bu ikilemler tam tersine 'single emergency' tarafında yer alır.",
            "'journeys' yinelenmenin gerçekleştiği yerdir; cümlenin öznesi değildir.",
            "Risk miktarları seçimlerin dağıttığı şeydir; ayrıca acil duruma ait değildir.",
            ""
          ],
          tr: "'they matter far more than any single emergency' cümlesindeki 'they', bir aracın nasıl sürüleceğine ilişkin günlük kararlara gönderme yapmaktadır.",
          keywords: [
            ["refer to", "-e gönderme yapmak"],
            ["emergency", "acil durum"]
          ],
          tip: "En yakın çoğul isme atlama; önceki cümlenin ÖZNESİNİ zamirin yerine koyup dene."
        },
        {
          id: "ex08-rd-4-3",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "It can be inferred that, in the author's view, the scenario of the unavoidable crash ----.",
          options: [
            "receives more attention than its practical importance deserves",
            "should be solved before any self-driving vehicle is sold",
            "is of no intellectual interest to philosophers or engineers",
            "has already been settled by the results of a large survey",
            "is the most frequent cause of accidents on real roads"
          ],
          answer: 0,
          why: "Yazar bu ikilemlerin daha acil konulardan dikkati uzaklaştırabileceğini ve gerçek yollarda neredeyse hiç görülmediğini söyler.",
          wrong: [
            "",
            "Yazar satış için böyle bir koşul koymaz; önceliği başka konulara verir.",
            "Yazar bu ikilemleri 'fascinating' bulur ve filozofların ilgisini vurgular.",
            "Anket görüş ayrılıklarını ortaya koymuştur; konu çözülmüş sayılmaz.",
            "Metin bu durumların neredeyse hiç ortaya çıkmadığını söyler."
          ],
          tr: "Yazara göre kaçınılmaz kaza senaryosunun, pratikteki öneminin hak ettiğinden daha fazla ilgi gördüğü çıkarılabilir.",
          keywords: [
            ["deserve", "hak etmek"],
            ["distract", "dikkatini dağıtmak"]
          ],
          tip: "'Fascinating as they are' = her ne kadar büyüleyici olsalar da: övgüden sonra gelen sınırlama yazarın asıl görüşüdür."
        },
        {
          id: "ex08-rd-4-4",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "According to the passage, public confidence in self-driving vehicles depends in part on ----.",
          options: [
            "proof that machines can react more quickly than human drivers",
            "the presence of a human supervisor watching the road in each vehicle",
            "the willingness of owners to accept the blame for accidents",
            "clear rules about who is responsible when they cause an accident",
            "a design that always puts the safety of pedestrians first"
          ],
          answer: 3,
          why: "Son paragrafta sorumluluk sorunu çözülene kadar güvenin kırılgan kalacağı belirtilir.",
          wrong: [
            "Tepki hızı karşılaştırması metinde yoktur; teknolojinin etkileyiciliğinin tek başına yetmeyeceği söylenir.",
            "Gözetmen yalnızca olası sorumlulardan biri olarak anılır.",
            "Araç sahibi olası sorumlulardan biridir; suçu üstlenmesi koşul değildir.",
            "",
            "Yaya önceliği güven koşulu olarak sunulmaz."
          ],
          tr: "Parçaya göre sürücüsüz araçlara yönelik kamuoyu güveni kısmen, kazaya yol açtıklarında kimin sorumlu olduğuna ilişkin açık kurallara bağlıdır.",
          keywords: [
            ["confidence", "güven"],
            ["responsible", "sorumlu"]
          ],
          tip: "'Until this is settled' ifadesindeki 'this'i çöz: güvenin koşulu odur."
        }
      ]
    },
    {
      id: "ex08-rd-5",
      exam: "ex08",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "The Camera Enters the Newsroom",
      field: "tarih",
      text: "When photography was introduced to the public in 1839, newspapers had no practical means of using it. Exposures were long, equipment was cumbersome and, above all, presses designed for type could not reproduce the grey tones of a photograph. For decades, therefore, editors relied on engravers, who copied photographs by hand onto blocks of wood, often adding smoke, fallen horses or weeping figures to make the scene more dramatic. Readers were told that such pictures were 'from a photograph', a phrase that promised more than it delivered.\nThe obstacle was removed by the halftone process, which broke an image into dots of varying size and spread through the press from the 1880s onwards. Speed came later. In the 1920s, light cameras such as the Leica allowed reporters to work unnoticed and to capture events as they unfolded, and by the 1930s illustrated magazines were devoting whole pages to sequences of photographs in which the text played a secondary role.\nIt would be tempting to read this story as a steady march towards the truth. Yet the camera did not put an end to manipulation; it merely made it harder to detect. A photographer chooses where to stand and when to press the button, and an editor decides what to cut and what to write beneath the picture. Roger Fenton, for instance, is widely suspected of having had cannonballs moved onto a road during the Crimean War to strengthen a famous image. Today's anxiety about digital fakes, justified though it is, concerns a problem as old as the medium itself.",
      tr: "Fotoğraf 1839'da halka tanıtıldığında gazetelerin onu kullanmak için pratik bir yolu yoktu. Pozlama süreleri uzun, donanım hantaldı ve hepsinden önemlisi, harfler için tasarlanmış baskı makineleri bir fotoğrafın gri tonlarını yeniden üretemiyordu. Bu nedenle editörler onlarca yıl boyunca fotoğrafları ahşap bloklara elle kopyalayan, sahneyi daha dramatik kılmak için de sıklıkla duman, yere düşmüş atlar ya da ağlayan figürler ekleyen oymacılara bel bağladı. Okurlara bu tür resimlerin 'bir fotoğraftan' yapıldığı söyleniyordu; bu, verdiğinden fazlasını vaat eden bir ifadeydi.\nEngel, görüntüyü farklı büyüklükte noktalara ayıran ve 1880'lerden itibaren basında yayılan yarım ton yöntemiyle kalktı. Hız ise daha sonra geldi. 1920'lerde Leica gibi hafif makineler muhabirlerin fark edilmeden çalışmasına ve olayları gerçekleştikleri anda yakalamasına olanak verdi; 1930'lara gelindiğinde resimli dergiler, metnin ikincil bir rol oynadığı fotoğraf dizilerine sayfaların tamamını ayırıyordu.\nBu öyküyü gerçeğe doğru istikrarlı bir yürüyüş olarak okumak cazip olabilir. Oysa fotoğraf makinesi manipülasyona son vermedi; yalnızca onu fark etmeyi zorlaştırdı. Nerede duracağını ve düğmeye ne zaman basacağını fotoğrafçı seçer, neyin kesileceğine ve resmin altına ne yazılacağına editör karar verir. Örneğin Roger Fenton'ın, ünlü bir görüntüyü güçlendirmek için Kırım Savaşı sırasında gülleleri bir yolun üzerine taşıttığından yaygın olarak kuşkulanılmaktadır. Bugün dijital sahtelere ilişkin kaygı, haklı olmakla birlikte, bu aracın kendisi kadar eski bir sorunla ilgilidir.",
      glossary: [
        ["exposure", "pozlama süresi"],
        ["cumbersome", "hantal"],
        ["press", "baskı makinesi, basın"],
        ["engraver", "oymacı, gravürcü"],
        ["obstacle", "engel"],
        ["halftone", "yarım ton (noktalı baskı)"],
        ["unfold", "(olay) gelişmek"],
        ["sequence", "dizi"],
        ["tempting", "cazip"],
        ["detect", "fark etmek"],
        ["cannonball", "gülle"]
      ],
      questions: [
        {
          id: "ex08-rd-5-1",
          type: "reading",
          topic: "reading",
          level: 1,
          stem: "According to the passage, early newspapers were unable to print photographs mainly because ----.",
          options: [
            "readers were known to prefer pictures made by engravers",
            "engravers objected to the use of such images in the press",
            "photographs were too expensive to buy from their owners",
            "the pictures usually faded before they could reach the editors",
            "their presses could not reproduce different shades of grey"
          ],
          answer: 4,
          why: "'above all' ifadesi en önemli nedeni işaret eder: harf baskısı için tasarlanan makineler gri tonları basamıyordu.",
          wrong: [
            "Okur tercihinden söz edilmez; oymacılar zorunluluktan kullanılmıştır.",
            "Oymacıların karşı çıktığına dair bilgi yoktur.",
            "Maliyet ya da satın alma konusu geçmez.",
            "Fotoğrafların solması metinde yer almaz.",
            ""
          ],
          tr: "Parçaya göre ilk gazeteler fotoğraf basamıyordu; bunun başlıca nedeni, baskı makinelerinin farklı gri tonlarını yeniden üretememesiydi.",
          keywords: [
            ["shade", "ton"],
            ["reproduce", "yeniden üretmek, basmak"]
          ],
          tip: "Soruda 'mainly' varsa metinde 'above all, chiefly, primarily' gibi öncelik işaretlerini ara."
        },
        {
          id: "ex08-rd-5-2",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "By saying that the phrase 'from a photograph' promised more than it delivered, the author suggests that the engraved pictures were ----.",
          options: [
            "more expensive to produce than the newspapers had expected",
            "published much later than the events which they illustrated",
            "printed without the permission of the original photographers",
            "less faithful to the original scenes than readers were led to believe",
            "less dramatic than the photographs on which they were based"
          ],
          answer: 3,
          why: "Oymacılar duman, at ve ağlayan figürler ekliyordu; ifade ise fotoğraf gerçekliği vaat ediyordu. Yani resimler sanıldığı kadar aslına uygun değildi.",
          wrong: [
            "Maliyet hakkında bilgi verilmez; vaat okura yöneliktir.",
            "Gecikme değil, içeriğin değiştirilmesi anlatılır.",
            "İzin konusu metinde geçmez.",
            "",
            "Tam tersine, sahneyi daha dramatik kılmak için ögeler eklenirdi."
          ],
          tr: "Yazar, 'bir fotoğraftan' ifadesinin verdiğinden fazlasını vaat ettiğini söyleyerek gravürlerin, okurların inandırıldığı kadar aslına sadık olmadığını sezdirir.",
          keywords: [
            ["faithful to", "-e sadık"],
            ["be led to believe", "inandırılmak"]
          ],
          tip: "'promise more than it delivers' = beklentiyi karşılamamak; hangi beklenti olduğunu önceki cümlede bul."
        },
        {
          id: "ex08-rd-5-3",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The author states that the light cameras of the 1920s ----.",
          options: [
            "made it unnecessary to use the halftone process in newspapers",
            "enabled reporters to take pictures without drawing attention",
            "were originally developed for photographing scenes of war",
            "persuaded magazines to stop publishing written reports",
            "produced images that were clearer than those of older cameras"
          ],
          answer: 1,
          why: "Metindeki 'allowed reporters to work unnoticed' ifadesinin eş anlamlısıdır: unnoticed = without drawing attention.",
          wrong: [
            "Yarım ton bir baskı yöntemidir; makinelerin onun yerini aldığı söylenmez.",
            "",
            "Kırım Savaşı başka bir örnekte ve çok daha önceki bir dönemde geçer.",
            "Metin ikincil role düşmüştür; tümüyle kaldırılmamıştır.",
            "Görüntü netliği karşılaştırılmaz; vurgu hız ve göze batmamadadır."
          ],
          tr: "Yazar, 1920'lerin hafif makinelerinin muhabirlere dikkat çekmeden fotoğraf çekme olanağı verdiğini belirtir.",
          keywords: [
            ["unnoticed", "fark edilmeden"],
            ["draw attention", "dikkat çekmek"]
          ],
          tip: "Zarfların (unnoticed) seçenekte öbek olarak (without drawing attention) açıldığını gör."
        },
        {
          id: "ex08-rd-5-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "With which of the following statements would the author most probably agree?",
          options: [
            "Photographs became reliable evidence once cameras had become portable.",
            "Digital fakes are less of a threat to the public than old engravings were.",
            "Editors have had little power over the way in which pictures are understood.",
            "The history of press photography is one of steady progress towards the truth.",
            "Concern about manipulated images is reasonable but by no means new."
          ],
          answer: 4,
          why: "Son cümle kaygıyı 'justified' (haklı) bulur ve sorunun 'as old as the medium itself' (aracın kendisi kadar eski) olduğunu söyler.",
          wrong: [
            "Yazar makinenin manipülasyona son vermediğini belirtir.",
            "Böyle bir tehdit karşılaştırması yapılmaz; dijital kaygı haklı bulunur.",
            "Editörün kesme ve altyazı kararlarıyla anlamı etkilediği söylenir.",
            "Yazar bu okumayı 'tempting' diye anıp 'Yet' ile reddeder.",
            ""
          ],
          tr: "Yazar büyük olasılıkla şu ifadeye katılırdı: Manipüle edilmiş görüntülere ilişkin kaygı makuldür ama kesinlikle yeni değildir.",
          keywords: [
            ["by no means", "kesinlikle değil"],
            ["reasonable", "makul"]
          ],
          tip: "Yazarın onaylamadığı görüş çoğu kez 'It would be tempting to ... Yet' kalıbıyla sunulur; onu cevap sanma."
        }
      ]
    }
  ]);
})(window.YDS_DATA);
