// ex05.js — Tam deneme 5 (80 soru). Tüm sorular özgündür; gerçek ÖSYM sorusu değildir.
window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.exams = (D.exams || []).concat([{ id: "ex05", title: "Deneme 5" }]);
  D.questions = (D.questions || []).concat([
    {
      id: "ex05-voc-1",
      exam: "ex05",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 2,
      stem: "The archaeologist's claim that the ring was once a royal seal has met with considerable ----, since no comparable object has ever been documented.",
      options: ["compliance","endurance","affluence","scepticism","consensus"],
      answer: 3,
      why: "'Since' yan cümlesi iddiayı zayıflatan bir neden veriyor: benzer hiçbir nesne belgelenmemiş. Dolayısıyla iddia kuşkuyla (scepticism) karşılanmıştır; 'meet with scepticism' yerleşik bir kalıptır.",
      wrong: [
        "'Kurallara uyma' demektir; bir iddia karşısında gösterilen tepki değildir.",
        "'Dayanıklılık' demektir; iddianın nasıl karşılandığını anlatmaz.",
        "'Varlık, bolluk' demektir; cümleyle anlamca ilgisizdir.",
        "",
        "'Görüş birliği' demektir; benzer nesne bulunmaması iddiaya katılmayı değil, ondan kuşku duymayı açıklar."
      ],
      tr: "Arkeoloğun, yüzüğün bir zamanlar kraliyet mührü olduğu yönündeki iddiası, bugüne kadar benzer bir nesne belgelenmediği için hatırı sayılır bir kuşkuyla karşılandı.",
      keywords: [["meet with","ile karşılanmak"],["scepticism","kuşkuculuk, şüphe"],["comparable","benzer, karşılaştırılabilir"],["document","belgelemek"]],
      tip: "Boşluğun arkasındaki neden cümlesini (since/because) oku: neden olumsuzsa tepki de olumsuz olmalıdır."
    },
    {
      id: "ex05-voc-2",
      exam: "ex05",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 3,
      stem: "The wording of the treaty was so ---- that each signatory could plausibly claim that its own interpretation was the intended one.",
      options: ["meticulous","ambiguous","binding","explicit","coherent"],
      answer: 1,
      why: "'So ... that' yapısı sonuç bildirir: her taraf kendi yorumunun doğru olduğunu öne sürebiliyorsa metin birden fazla anlama çekilebilir, yani muğlaktır (ambiguous).",
      wrong: [
        "'Titiz, çok özenli' demektir; özenle yazılmış bir metinde çelişen yorumlar beklenmez.",
        "",
        "'Bağlayıcı' demektir; bağlayıcılık, her tarafın farklı yorum yapabilmesinin nedeni olamaz.",
        "'Açık ve net' demektir; açık bir metin birden çok makul yoruma yol açmaz.",
        "'Tutarlı' demektir; tutarlılık yorum farklılığını artırmaz, azaltır."
      ],
      tr: "Antlaşmanın ifadesi o kadar muğlaktı ki imzacıların her biri, asıl kastedilenin kendi yorumu olduğunu makul biçimde öne sürebiliyordu.",
      keywords: [["wording","ifade, sözcük seçimi"],["ambiguous","muğlak, çok anlamlı"],["signatory","imzacı taraf"],["plausibly","makul biçimde"]],
      tip: "'So ... that' cümlelerinde sonuçtan nedene git: verilen sonucu hangi özellik doğurur?"
    },
    {
      id: "ex05-voc-3",
      exam: "ex05",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 2,
      stem: "The symptoms of lead poisoning tend to develop so ---- that many patients are unaware of any problem until their blood is tested.",
      options: ["reluctantly","abruptly","conspicuously","deliberately","gradually"],
      answer: 4,
      why: "Hastaların kan testine kadar sorunu fark etmemesi, belirtilerin yavaş yavaş (gradually) ortaya çıktığını gösterir.",
      wrong: [
        "'İsteksizce' demektir; istek bildiren bir zarf belirtiler için kullanılamaz.",
        "'Aniden' demektir; ani gelişen belirtiler hemen fark edilirdi.",
        "'Göze çarpacak biçimde' demektir; hastaların farkında olmamasıyla çelişir.",
        "'Kasten' demektir; belirtiler bilinçli olarak gelişmez.",
        ""
      ],
      tr: "Kurşun zehirlenmesinin belirtileri genellikle o kadar yavaş gelişir ki birçok hasta, kanı test edilene kadar bir sorun olduğunun farkına varmaz.",
      keywords: [["lead poisoning","kurşun zehirlenmesi"],["gradually","yavaş yavaş, kademeli olarak"],["unaware of","-in farkında olmayan"]],
      tip: "Zarf sorularında zarfın sonucunu (that ...) kontrol et; zıt anlamlı çeldirici çoğu zaman bu sonuçla çelişir."
    },
    {
      id: "ex05-voc-4",
      exam: "ex05",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 2,
      stem: "Desalination plants have helped to ---- chronic water shortages in several Gulf states, although their high energy demand remains a serious drawback.",
      options: ["aggravate","prescribe","alleviate","provoke","evaluate"],
      answer: 2,
      why: "'Although' ile bir dezavantaj (drawback) veriliyor; demek ki ilk kısım bir fayda anlatmalı. Tuzdan arındırma tesisleri su kıtlığını hafifletir (alleviate).",
      wrong: [
        "'Kötüleştirmek' demektir; 'although' öncesinde tesislerin olumlu bir katkısı beklenir.",
        "'Reçete etmek, şart koşmak' demektir; 'shortages' ile kullanılmaz.",
        "",
        "'Kışkırtmak, yol açmak' demektir; su üreten tesisler kıtlığa yol açmaz.",
        "'Değerlendirmek' demektir; tesislerin işlevi kıtlığı ölçüp değerlendirmek değildir."
      ],
      tr: "Tuzdan arındırma tesisleri, yüksek enerji ihtiyaçları ciddi bir sakınca olmayı sürdürse de birkaç Körfez ülkesinde kronik su kıtlığını hafifletmeye yardımcı oldu.",
      keywords: [["desalination","tuzdan arındırma"],["alleviate","hafifletmek"],["shortage","kıtlık"],["drawback","sakınca, dezavantaj"]],
      tip: "Alleviate / ease / relieve fiilleri olumsuz isimlerle (pain, poverty, shortage) kullanılır; zıtları aggravate ve exacerbate'tir."
    },
    {
      id: "ex05-voc-5",
      exam: "ex05",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 3,
      stem: "Newly translated letters ---- the long-held view that the composer died in poverty, for they list a house, several instruments and considerable savings among his possessions.",
      options: ["undermine","corroborate","conceive","uphold","reiterate"],
      answer: 0,
      why: "'For' (çünkü) sonrasında ev, enstrüman ve birikim sayılıyor; bu kanıt yoksulluk içinde öldüğü görüşünü zayıflatır (undermine).",
      wrong: [
        "",
        "'Doğrulamak, desteklemek' demektir; mektuplardaki servet yoksulluk görüşünü desteklemez.",
        "'Tasavvur etmek' demektir; mektuplar var olan bir görüşü tasavvur edemez.",
        "'Onaylamak, savunmak' demektir; 'for' sonrasındaki kanıt tam tersini gösteriyor.",
        "'Yinelemek' demektir; mektuplar eski görüşü tekrarlamıyor, onunla çelişiyor."
      ],
      tr: "Yeni çevrilen mektuplar, bestecinin yoksulluk içinde öldüğü yönündeki köklü görüşü sarsıyor; çünkü mal varlığı arasında bir ev, birkaç enstrüman ve hatırı sayılır bir birikim sıralıyorlar.",
      keywords: [["undermine","zayıflatmak, sarsmak"],["long-held view","köklü, eskiden beri savunulan görüş"],["possessions","mal varlığı, eşyalar"]],
      tip: "View/theory/claim gibi nesnelerden önce fiil soruluyorsa kanıtın görüşü destekleyip desteklemediğine karar ver."
    },
    {
      id: "ex05-voc-6",
      exam: "ex05",
      type: "vocab_q",
      topic: "phrasal",
      level: 1,
      stem: "The clinical trial was ---- as soon as several volunteers developed severe heart problems, and no further doses were given.",
      options: ["called off","made up","put forward","set up","carried out"],
      answer: 0,
      why: "Gönüllülerde ciddi kalp sorunları çıkmış ve başka doz verilmemiş: deney iptal edilmiş, durdurulmuştur (called off).",
      wrong: [
        "",
        "'Uydurmak, oluşturmak' demektir; sağlık sorunlarının çıkmasıyla bağdaşmaz.",
        "'Öne sürmek' demektir; başlamış bir deney için bu bağlamda kullanılamaz.",
        "'Kurmak, düzenlemek' demektir; deney zaten sürüyordu, sorunlar üzerine durduruldu.",
        "'Yürütmek, gerçekleştirmek' demektir; başka doz verilmemesiyle çelişir."
      ],
      tr: "Birkaç gönüllüde ciddi kalp sorunları ortaya çıkar çıkmaz klinik deney durduruldu ve başka doz verilmedi.",
      keywords: [["call off","iptal etmek, durdurmak"],["clinical trial","klinik deney"],["volunteer","gönüllü"],["severe","ciddi, ağır"]],
      tip: "Phrasal verb sorularında 'and' ile eklenen ikinci cümle çoğu zaman fiilin anlamını açıklar."
    },
    {
      id: "ex05-gr-1",
      exam: "ex05",
      type: "grammar_q",
      topic: "tenses",
      level: 2,
      stem: "By the time the lighthouse ---- automated in 1986, members of the same family ---- it for four generations.",
      options: [
        "had been / have been running",
        "was / had been running",
        "was / are running",
        "has been / ran",
        "is / will have been running"
      ],
      answer: 1,
      why: "'By the time + past simple' ana cümlede past perfect ister. 1986'daki olay 'was automated', ondan önce dört kuşak süren eylem ise 'had been running' ile verilir.",
      wrong: [
        "1986'dan önce tamamlanan süreç present perfect continuous ile bugüne bağlanamaz; zaman sırası da ters kurulmuş.",
        "",
        "'For four generations' ile geçmişe uzanan süreç için present continuous kullanılamaz.",
        "Present perfect, 'in 1986' gibi kesin geçmiş tarihle kullanılmaz.",
        "'In 1986' bitmiş bir tarihtir; present/future yapı kullanılamaz."
      ],
      tr: "Deniz feneri 1986'da otomatikleştirildiğinde, aynı ailenin üyeleri onu dört kuşaktır işletiyordu.",
      keywords: [["by the time","-dığı zaman (-e kadar)"],["lighthouse","deniz feneri"],["run","işletmek"],["generation","kuşak"]],
      tip: "By the time + V2 → had V3 / had been V-ing. Süre ifadesi (for ...) varsa perfect continuous güçlü adaydır."
    },
    {
      id: "ex05-gr-2",
      exam: "ex05",
      type: "grammar_q",
      topic: "modals",
      level: 2,
      stem: "The inscription is in a script that did not exist before the ninth century, so the stone ---- in the seventh century, whatever the museum label says.",
      options: [
        "had better not be carved",
        "needn't have been carved",
        "shouldn't be carved",
        "must have been carved",
        "can't have been carved"
      ],
      answer: 4,
      why: "Yazı dokuzuncu yüzyıldan önce yoktu; o hâlde taşın yedinci yüzyılda oyulmuş olması olanaksızdır. Geçmişe dair olumsuz güçlü çıkarım: can't have been V3.",
      wrong: [
        "Geleceğe dönük uyarı bildirir; geçmişte olmuş bir işe uymaz.",
        "'Oyulmasına gerek yoktu ama oyuldu' anlamı verir; burada gereklilik değil, olanaksızlık çıkarımı var.",
        "Şimdiki/genel zamanda tavsiye bildirir; yedinci yüzyıla ilişkin bir çıkarım yapamaz.",
        "Güçlü olumlu çıkarımdır; yazının yedinci yüzyılda var olmamasıyla çelişir.",
        ""
      ],
      tr: "Yazıt, dokuzuncu yüzyıldan önce var olmayan bir yazıyla yazılmıştır; dolayısıyla müze etiketi ne derse desin taş yedinci yüzyılda oyulmuş olamaz.",
      keywords: [["inscription","yazıt"],["script","yazı (sistemi)"],["carve","oymak"],["whatever","ne ... olursa olsun"]],
      tip: "Geçmişe dair çıkarım: must have V3 (kesin olmuştur) ↔ can't have V3 (olmuş olamaz)."
    },
    {
      id: "ex05-gr-3",
      exam: "ex05",
      type: "grammar_q",
      topic: "conditionals",
      level: 3,
      stem: "---- the engineers not detected the crack during a routine inspection, the bridge ---- while thousands of commuters were crossing it.",
      options: [
        "Should / may collapse",
        "Unless / would have collapsed",
        "Had / might have collapsed",
        "Were / might collapse",
        "If / would collapse"
      ],
      answer: 2,
      why: "Öznenin arkasında 'not detected' (V3) var ve başta yardımcı fiil eksik: Type 3 koşulun devrik biçimi 'Had + özne + not + V3'. Ana cümlede might have V3 gelir.",
      wrong: [
        "'Should' devriğinden sonra yalın fiil gelir (should ... not detect); 'detected' uymaz.",
        "'Unless' zaten olumsuzdur ve arkasında 'not detected' biçiminde yardımcı fiilsiz bir yapı olamaz.",
        "",
        "'Were ... not detected' edilgen olur ve 'the crack' nesnesi boşta kalır; ayrıca 'were crossing' geçmişteki bir olayı gösterdiğinden 'might collapse' yetmez.",
        "'If the engineers not detected' dil bilgisi bakımından hatalıdır; 'had not detected' gerekirdi."
      ],
      tr: "Mühendisler rutin bir denetim sırasında çatlağı tespit etmemiş olsaydı, köprü binlerce yolcu üzerinden geçerken çökebilirdi.",
      keywords: [["detect","tespit etmek"],["crack","çatlak"],["collapse","çökmek"],["commuter","işe gidip gelen yolcu"]],
      tip: "Devrik koşul: Had + özne + V3 (Type 3), Were + özne + to V (Type 2), Should + özne + V1 (Type 1). Fiilin biçimi cevabı ele verir."
    },
    {
      id: "ex05-gr-4",
      exam: "ex05",
      type: "grammar_q",
      topic: "relatives",
      level: 2,
      stem: "The board interviewed eleven candidates, none of ---- had any direct experience of managing a public hospital.",
      options: ["who","them","which","whom","whose"],
      answer: 3,
      why: "Miktar ifadesi + of yapısından sonra insanlar için 'whom' kullanılır: 'none of whom'. Bu yapı iki cümleyi virgülle bağlayabilir.",
      wrong: [
        "Edattan (of) sonra özne biçimi 'who' gelmez.",
        "İki tam cümle yalnızca virgülle bağlanamaz; 'none of them' için bağlaç ya da noktalı virgül gerekir.",
        "'Candidates' insandır; 'none of which' cansız varlıklar için kullanılır.",
        "",
        "'Whose' ardından bir isim ister; burada doğrudan 'had' fiili geliyor."
      ],
      tr: "Kurul on bir adayla görüştü; bunların hiçbirinin bir devlet hastanesini yönetme konusunda doğrudan deneyimi yoktu.",
      keywords: [["board","kurul"],["candidate","aday"],["none of whom","-lerin hiçbiri"]],
      tip: "Virgül + none/some/most of → insan için whom, nesne için which. 'Them/it' yeni bir bağımsız cümle başlatır."
    },
    {
      id: "ex05-gr-5",
      exam: "ex05",
      type: "grammar_q",
      topic: "noun_clauses",
      level: 2,
      stem: "Economists still disagree about ---- the introduction of a universal basic income would discourage people from seeking work.",
      options: ["that","whom","whether","which","what"],
      answer: 2,
      why: "Edattan sonra gelen ve 'yapıp yapmayacağı' anlamı veren isim cümleciği 'whether' ile kurulur. Arkasındaki cümle öğe bakımından tamdır.",
      wrong: [
        "'That' cümlecikleri 'about' gibi bir edatın nesnesi olamaz.",
        "'Whom' bir nesne boşluğu ister; 'discourage people' ile nesne zaten doludur.",
        "",
        "'Which' soru sözcüğü olarak bir isim ya da eksik bir öğe ister; 'which the introduction' kurulamaz.",
        "'What' cümlede özne ya da nesne boşluğu ister; burada cümle zaten eksiksizdir."
      ],
      tr: "Ekonomistler, evrensel temel gelirin uygulamaya konmasının insanları iş aramaktan caydırıp caydırmayacağı konusunda hâlâ anlaşamıyor.",
      keywords: [["disagree about","... konusunda anlaşamamak"],["universal basic income","evrensel temel gelir"],["discourage from","-den caydırmak"],["seek","aramak"]],
      tip: "Edat + isim cümleciği: that kullanılamaz. Cümlecik tamsa whether/how/why, eksikse what/who/which düşün."
    },
    {
      id: "ex05-gr-6",
      exam: "ex05",
      type: "grammar_q",
      topic: "conjunctions",
      level: 1,
      stem: "---- the manuscript had been stored in a damp cellar for two centuries, its ink was still remarkably easy to read.",
      options: ["So that","Although","Despite","In case","Because"],
      answer: 1,
      why: "Nemli mahzende iki yüzyıl kalmak mürekkebin bozulmasını düşündürür, oysa yazı hâlâ okunuyor: beklentiye aykırılık var. Arkasında tam cümle olduğu için 'Although' gerekir.",
      wrong: [
        "Amaç bildirir; mürekkep okunaklı olsun diye nemde saklandığı söylenemez.",
        "",
        "Edattır; arkasından isim ya da V-ing gelir, tam cümle gelmez.",
        "'-ması ihtimaline karşı' demektir; gerçekleşmiş bir durumu anlatan cümleye uymaz.",
        "Neden bildirir; nemli bir mahzen, mürekkebin okunaklı kalmasının nedeni olamaz."
      ],
      tr: "El yazması iki yüzyıl boyunca nemli bir mahzende saklanmış olmasına rağmen mürekkebi hâlâ şaşırtıcı derecede kolay okunuyordu.",
      keywords: [["manuscript","el yazması"],["damp","nemli"],["cellar","mahzen, kiler"],["remarkably","dikkat çekici ölçüde"]],
      tip: "Although + cümle; despite / in spite of + isim. Önce yapıya, sonra anlama bak."
    },
    {
      id: "ex05-gr-7",
      exam: "ex05",
      type: "grammar_q",
      topic: "prepositions",
      level: 2,
      stem: "Access ---- the archive is limited ---- researchers who can demonstrate a legitimate academic purpose.",
      options: ["at / on","for / by","into / with","to / to","of / from"],
      answer: 3,
      why: "İki sabit kalıp var: 'access to something' (bir şeye erişim) ve 'be limited to somebody' (yalnızca birine açık olmak).",
      wrong: [
        "'Access' yer edatı 'at' almaz; 'limited' de 'on' ile kullanılmaz.",
        "'Access for the archive' yanlıştır; 'limited by researchers' ise sınırlamayı araştırmacıların yaptığını söyler.",
        "İsim olarak 'access' 'into' ile değil 'to' ile kullanılır; 'limited with' kalıbı da yoktur.",
        "",
        "'Access of' bu anlamda kullanılmaz; 'limited from' diye bir kalıp yoktur."
      ],
      tr: "Arşive erişim, meşru bir akademik amacı olduğunu kanıtlayabilen araştırmacılarla sınırlıdır.",
      keywords: [["access to","-e erişim"],["be limited to","ile sınırlı olmak"],["demonstrate","göstermek, kanıtlamak"],["legitimate","meşru, geçerli"]],
      tip: "Access to, limited to, restricted to, confined to: 'to' alan kalıpları bir grup hâlinde ezberle."
    },
    {
      id: "ex05-gr-8",
      exam: "ex05",
      type: "grammar_q",
      topic: "gerund_inf",
      level: 2,
      stem: "The company denied ---- the safety data, insisting that all the figures had been published in full.",
      options: ["having withheld","to withhold","withhold","to have withheld","being withheld"],
      answer: 0,
      why: "'Deny' arkasından gerund alır; inkâr edilen eylem daha önce gerçekleştiği iddia edilen bir eylem olduğundan perfect gerund (having V3) uygundur.",
      wrong: [
        "",
        "'Deny' to-infinitive almaz; arkasından V-ing ya da that cümleciği gelir.",
        "'Deny' fiilinden sonra yalın fiil gelemez.",
        "Perfect infinitive de bir infinitive'dir; 'deny' ile kullanılmaz.",
        "Edilgendir; arkasından 'the safety data' nesnesi geldiği için etken yapı gerekir."
      ],
      tr: "Şirket, güvenlik verilerini sakladığını inkâr etti ve bütün rakamların eksiksiz yayımlandığını ısrarla savundu.",
      keywords: [["deny","inkâr etmek"],["withhold","saklamak, vermemek"],["insist","ısrar etmek"],["in full","eksiksiz, tamamen"]],
      tip: "Deny, admit, avoid, risk, consider → V-ing / having V3. Boşluktan sonra nesne varsa edilgeni ele."
    },
    {
      id: "ex05-gr-9",
      exam: "ex05",
      type: "grammar_q",
      topic: "participles",
      level: 3,
      stem: "---- by decades of mining, the valley's rivers can no longer support the fish on which local communities once relied.",
      options: ["Contaminating","They were contaminated","Having contaminated","To contaminate","Contaminated"],
      answer: 4,
      why: "Ana cümlenin öznesi 'the valley's rivers' eylemden etkilenir ve 'by' eylemi yapanı gösterir; bu yüzden edilgen anlamlı past participle gerekir.",
      wrong: [
        "Etken anlam verir: nehirlerin kirlettiğini söyler; ayrıca arkasında nesne değil 'by' var.",
        "Bağımsız cümle olur; iki tam cümle yalnızca virgülle birleştirilemez.",
        "Etken perfect participle'dır; nehirler kirleten değil, kirletilendir.",
        "Amaç bildirir; nehirlerin kirletme amacı olamaz ve 'by' edilgen yapı ister.",
        ""
      ],
      tr: "Vadinin onlarca yıllık madencilikle kirlenen nehirleri, yerel toplulukların bir zamanlar bel bağladığı balıkları artık barındıramıyor.",
      keywords: [["contaminate","kirletmek"],["no longer","artık ... değil"],["support","yaşatmak, barındırmak"],["rely on","-e bel bağlamak"]],
      tip: "Cümle başı participle: özne işi yapıyorsa V-ing, etkileniyorsa V3. 'By' çoğunlukla V3 işaretidir."
    },
    {
      id: "ex05-gr-10",
      exam: "ex05",
      type: "grammar_q",
      topic: "comparisons",
      level: 3,
      stem: "The revised translation software is ---- as its predecessor, yet it requires only a third of the memory.",
      options: ["the most accurate","as accurately","far more accurate","accurate enough","every bit as accurate"],
      answer: 4,
      why: "Boşluktan sonraki 'as' eşitlik yapısını (as + sıfat + as) gösterir. 'Every bit' bu yapıyı pekiştirir: 'en az onun kadar'.",
      wrong: [
        "Superlative yapı 'as its predecessor' ile tamamlanamaz.",
        "'Is' fiilinden sonra yazılımı niteleyen sıfat gerekir; zarf kullanılamaz.",
        "Comparative 'than' ister; boşluktan sonra 'as' var.",
        "'Enough' yapısı 'to V' ya da 'for' ile sürer; 'as' ile eşitlik kurmaz.",
        ""
      ],
      tr: "Yenilenen çeviri yazılımı en az önceki sürümü kadar isabetlidir, ama belleğin yalnızca üçte birine ihtiyaç duyar.",
      keywords: [["every bit as ... as","en az ... kadar"],["accurate","isabetli, doğru"],["predecessor","önceki sürüm, selef"],["require","gerektirmek"]],
      tip: "Boşluktan sonra 'than' mı 'as' mı var? Every bit, just, nearly, twice sözcükleri as ... as yapısının önüne gelir."
    },
    {
      id: "ex05-sc-1",
      exam: "ex05",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "Although the volcano has been quiet for more than six centuries, ----.",
      options: [
        "the villages below it are thought to be in little danger",
        "it was therefore classified as dormant several decades ago",
        "geologists continue to monitor it closely for signs of activity",
        "its last eruption took place over six hundred years ago",
        "no unusual gas emissions have been recorded there, either"
      ],
      answer: 2,
      why: "'Although' beklentiye aykırı bir ana cümle ister. Yanardağ altı yüzyıldır sessiz; buna rağmen yakından izlenmeye devam etmesi beklenmedik ve mantıklı karşıtlıktır.",
      wrong: [
        "Sessizliğin beklenen sonucudur; zıtlık değil, uyum bildirir.",
        "'Therefore' sonuç bildirir; 'although' ile kurulan karşıtlıkla çelişir.",
        "",
        "Yan cümledeki bilgiyi tekrarlar; 'although'un istediği karşıtlık yoktur.",
        "Sessizlikle aynı yönde ek bilgi verir; karşıtlık kurmaz."
      ],
      tr: "Yanardağ altı yüzyılı aşkın süredir sessiz olsa da jeologlar etkinlik belirtilerine karşı onu yakından izlemeyi sürdürüyor.",
      keywords: [["volcano","yanardağ"],["monitor","izlemek"],["eruption","patlama, püskürme"],["dormant","uykuda, etkin olmayan"]],
      tip: "Although'lu cümlede seçeneklerin yönünü sor: 'beklenen' sonucu ele, 'beklenmeyen'i seç."
    },
    {
      id: "ex05-sc-2",
      exam: "ex05",
      type: "sentence",
      topic: "sentence",
      level: 3,
      stem: "Scarcely had the new currency been introduced ----.",
      options: [
        "because the previous banknotes had been so easy to forge",
        "when counterfeit notes began to appear in several border towns",
        "as soon as shopkeepers have adjusted all of their prices",
        "so that merchants could compare prices with less difficulty",
        "until the public had got used to the higher denominations"
      ],
      answer: 1,
      why: "'Scarcely/Hardly had + özne + V3 ... when + past simple' kalıbı 'daha yeni ... -mişti ki' demektir.",
      wrong: [
        "Neden bildirir; 'scarcely had' ikinci bir geçmiş olay bekler.",
        "",
        "'Scarcely had' ile aynı işlevde ikinci bir zaman bağlacı gelemez; present perfect de geçmişle uyuşmaz.",
        "Amaç bildirir; 'daha yeni ... -mişti ki' yapısını tamamlamaz.",
        "'Until' süren bir eylem ister; 'scarcely had' kalıbı 'when' ile tamamlanır."
      ],
      tr: "Yeni para birimi daha yeni tedavüle girmişti ki birkaç sınır kasabasında sahte banknotlar ortaya çıkmaya başladı.",
      keywords: [["scarcely ... when","daha yeni ... -mişti ki"],["currency","para birimi"],["counterfeit","sahte"],["denomination","kupür"]],
      tip: "Eşleştir: Scarcely/Hardly/Barely had ... when; No sooner had ... than."
    },
    {
      id: "ex05-sc-3",
      exam: "ex05",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "----, the orchestra attracted its largest audience in a decade.",
      options: [
        "Despite performing works by almost unknown composers",
        "Although an extremely limited budget for advertising",
        "So that younger listeners will be encouraged to attend",
        "Because of it had promoted the concerts widely online",
        "Unless the price of tickets had been reduced for students"
      ],
      answer: 0,
      why: "'Despite + V-ing' yapısı doğrudur; ana cümlenin öznesi (the orchestra) eserleri çalandır. Az tanınan bestecilere rağmen rekor izleyici: anlamlı bir karşıtlık.",
      wrong: [
        "",
        "'Although' arkasından tam cümle ister; burada yalnızca isim öbeği var.",
        "Amaç cümlesindeki 'will', geçmişteki 'attracted' ile uyuşmaz; çok sayıda kişi çekmek de bir amaçla açıklanmıyor.",
        "'Because of' arkasından isim ister; burada tam cümle var.",
        "'Unless' gerçekleşmemiş bir koşul bildirir; ana cümle ise gerçekleşmiş bir olayı anlatıyor."
      ],
      tr: "Orkestra, neredeyse hiç tanınmayan bestecilerin eserlerini seslendirmesine rağmen son on yılın en büyük izleyici kitlesini çekti.",
      keywords: [["despite","-e rağmen"],["perform","seslendirmek, icra etmek"],["audience","izleyici, dinleyici"],["composer","besteci"]],
      tip: "Önce bağlaç-yapı uyumunu denetle: although/because + cümle, despite/because of + isim ya da V-ing."
    },
    {
      id: "ex05-sc-4",
      exam: "ex05",
      type: "sentence",
      topic: "sentence",
      level: 1,
      stem: "The more layers of different materials a package contains, ----.",
      options: [
        "consumers have paid more for the product",
        "so recycling it requires more energy",
        "the hardest task is to separate them",
        "the harder it becomes to recycle",
        "it is much more expensive to transport"
      ],
      answer: 3,
      why: "'The + comparative ..., the + comparative ...' yapısı oranlı değişim bildirir: katman arttıkça geri dönüşüm zorlaşır.",
      wrong: [
        "'The + comparative' yoktur ve present perfect genel gerçeğe uymaz.",
        "'So' bağlacı bu yapıda kullanılmaz; ikinci 'the + comparative' eksiktir.",
        "Superlative kullanılmış; paralel yapı comparative gerektirir.",
        "",
        "'The more' ile başlayan yapı ikinci kısımda da 'the + comparative' ister."
      ],
      tr: "Bir ambalaj ne kadar çok farklı malzeme katmanı içerirse geri dönüştürülmesi o kadar zorlaşır.",
      keywords: [["layer","katman"],["contain","içermek"],["package","ambalaj, paket"],["recycle","geri dönüştürmek"]],
      tip: "The more ..., the ...er: ikinci kısımda 'the + comparative' aramak çoğu seçeneği hemen eler."
    },
    {
      id: "ex05-sc-5",
      exam: "ex05",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "The drug is generally considered safe for adults; ----.",
      options: [
        "nevertheless, it should not be given to people with kidney disease",
        "similarly, it has been withdrawn from the market in many countries",
        "in other words, it has not yet been tested on any human subjects",
        "for instance, it can cause serious harm to otherwise healthy adults",
        "therefore, most hospitals have stopped giving it to adult patients"
      ],
      answer: 0,
      why: "İlk cümle genel olarak güvenli diyor; 'nevertheless' bu genellemeye bir istisna getirir: böbrek hastaları.",
      wrong: [
        "",
        "'Similarly' benzerlik kurar; piyasadan çekilme, güvenli olmaya benzer bir bilgi değildir.",
        "'Başka bir deyişle' yeniden ifade eder; güvenli bulunmak ile hiç denenmemek aynı şey değildir.",
        "'For instance' örnek verir; ama bu bilgi 'güvenli' yargısını örneklemez, onunla çelişir.",
        "Güvenli olması, yetişkinlere verilmesinin durdurulmasına yol açmaz; sonuç mantıksızdır."
      ],
      tr: "İlaç genellikle yetişkinler için güvenli kabul edilir; yine de böbrek hastalığı olanlara verilmemelidir.",
      keywords: [["nevertheless","yine de, bununla birlikte"],["be considered","sayılmak, kabul edilmek"],["kidney disease","böbrek hastalığı"],["withdraw","geri çekmek"]],
      tip: "Noktalı virgülden sonra geçiş ifadesinin anlamı ile iki cümle arasındaki ilişkiyi ayrı ayrı denetle."
    },
    {
      id: "ex05-sc-6",
      exam: "ex05",
      type: "sentence",
      topic: "sentence",
      level: 3,
      stem: "Not only did the expedition fail to reach the summit, ----.",
      options: [
        "so its sponsors refused to finance a second attempt",
        "but did it also run out of food halfway up the mountain",
        "although its members had been trained for extreme cold",
        "but it also lost most of its equipment during the descent",
        "and it neither mapped the southern side of the mountain"
      ],
      answer: 3,
      why: "'Not only' başta olduğunda ilk cümle devriktir (did ... fail), ikinci kısım ise düz sırayla 'but + özne + also' biçimindedir. İki olumsuz sonuç birbirine eklenir.",
      wrong: [
        "'Not only' eşi olan 'but (also)' yok; 'so' ile yapı tamamlanmaz.",
        "İkinci kısımda devrik yapı kurulmaz; 'but it also ran out' olmalıydı.",
        "Yalnızca bir yan cümledir; 'not only' ile başlayan yapının ikinci ana cümlesi eksik kalır.",
        "",
        "'Neither' eşi 'nor' olmadan kalmış; 'not only' de tamamlanmamış."
      ],
      tr: "Keşif ekibi zirveye ulaşamamakla kalmadı, iniş sırasında ekipmanının çoğunu da kaybetti.",
      keywords: [["not only ... but also","yalnızca ... değil, aynı zamanda"],["expedition","keşif gezisi, ekip"],["summit","zirve"],["descent","iniş"]],
      tip: "Not only + devrik yapı, but + özne + also + fiil: devriklik yalnızca ilk kısımdadır."
    },
    {
      id: "ex05-sc-7",
      exam: "ex05",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "The city's cathedral, ----, is now threatened by rising groundwater.",
      options: [
        "where was built on the site of an older temple",
        "it attracts nearly two million visitors a year",
        "which its towers can be seen from miles away",
        "that was completed over a period of 150 years",
        "whose foundations were laid on soft clay in the 1200s"
      ],
      answer: 4,
      why: "'Whose + isim' (foundations) katedrale iyelikle bağlanır ve cümlecik eksiksizdir; yumuşak kil zemin, yer altı suyu tehdidiyle de anlamca uyumludur.",
      wrong: [
        "'Where' arkasından özne ister; 'was built'in öznesi yok.",
        "Bağımsız cümledir; özne ile yüklem arasına virgülle giremez.",
        "'Which' ile 'its' iyelik anlamını yanlış kuruyor; 'whose towers' gerekirdi.",
        "Virgülle ayrılan tanımlamayan sıfat cümleciğinde 'that' kullanılmaz.",
        ""
      ],
      tr: "Temelleri 1200'lerde yumuşak kil üzerine atılan şehir katedrali, bugün yükselen yer altı suyunun tehdidi altındadır.",
      keywords: [["foundation","temel"],["clay","kil"],["threaten","tehdit etmek"],["groundwater","yer altı suyu"]],
      tip: "İki virgül arasında: that yok; whose + isim; which/who + fiil. Bağımsız cümle de giremez."
    },
    {
      id: "ex05-sc-8",
      exam: "ex05",
      type: "sentence",
      topic: "sentence",
      level: 3,
      stem: "Were the government to abolish fuel subsidies overnight, ----.",
      options: [
        "protests have already broken out in several provinces",
        "the poorest households would probably be hit hardest",
        "public transport had become far more popular in the cities",
        "farmers are obliged to raise the price of their products",
        "the budget deficit was reduced by almost a quarter"
      ],
      answer: 1,
      why: "'Were + özne + to V', Type 2 koşulun devrik biçimidir (= If the government were to abolish). Ana cümlede would/could/might + V1 gerekir.",
      wrong: [
        "Present perfect gerçekleşmiş bir olay bildirir; koşul henüz varsayımdır.",
        "",
        "Past perfect, geleceğe dönük varsayımsal bir koşulun ana cümlesi olamaz.",
        "Simple present varsayımsal 'Were ... to' koşuluna uymaz; 'would be obliged' olmalıydı.",
        "Simple past gerçekleşmiş olay anlatır; varsayımsal sonuç için 'would' gerekir."
      ],
      tr: "Hükümet yakıt sübvansiyonlarını bir gecede kaldıracak olsa, bundan muhtemelen en ağır biçimde en yoksul haneler etkilenir.",
      keywords: [["abolish","kaldırmak, yürürlükten kaldırmak"],["subsidy","sübvansiyon"],["household","hane"],["overnight","bir gecede"]],
      tip: "Were + özne + to V → would V1. Seçeneklerde önce would/could/might olanı ara."
    },
    {
      id: "ex05-sc-9",
      exam: "ex05",
      type: "sentence",
      topic: "sentence",
      level: 1,
      stem: "Linguists are still trying to establish ----.",
      options: [
        "what the two ancient scripts are closely related to each other",
        "which the valley was first settled by farmers from the east",
        "how the language came to lose its complex system of verb endings",
        "whether do children acquire both languages equally well",
        "that why its speakers abandoned the dialect of their ancestors"
      ],
      answer: 2,
      why: "'Establish' fiilinin nesnesi bir isim cümleciğidir. 'How' + özne + fiil düz sırayla kurulmuş ve öğeleri tamdır.",
      wrong: [
        "Cümlecik zaten tamdır; 'what' eksik bir öğe isterdi.",
        "Cümlecik öğe bakımından eksiksizdir; 'which' boşta kalır.",
        "",
        "Dolaylı soruda devrik yapı (do + özne) kullanılmaz.",
        "'That' ve 'why' yan yana kullanılamaz; tek bir bağlayıcı gerekir."
      ],
      tr: "Dilbilimciler, dilin karmaşık fiil eki sistemini nasıl yitirdiğini hâlâ belirlemeye çalışıyor.",
      keywords: [["establish","saptamak, belirlemek"],["come to do","zamanla ... hâle gelmek"],["verb ending","fiil eki"],["abandon","terk etmek"]],
      tip: "İsim cümleciğinde üç denetim: tek bağlayıcı, düz sıra, eksik öğe var mı?"
    },
    {
      id: "ex05-sc-10",
      exam: "ex05",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "The museum has agreed to return the statue ----.",
      options: [
        "until it had been purchased from a private collector",
        "now that its illegal export has been proved beyond doubt",
        "in spite of the records clearly show that it was stolen",
        "so as to it can be displayed in its country of origin",
        "as though visitors will no longer be able to see it"
      ],
      answer: 1,
      why: "'Now that' (artık ... -dığına göre) yeni gerçekleşmiş bir nedeni bildirir ve present perfect ile uyumludur: yasa dışı çıkarıldığı kanıtlandığı için heykel iade ediliyor.",
      wrong: [
        "'Until' ve past perfect, 'has agreed to return' ile zaman ve anlamca uyuşmaz.",
        "",
        "'In spite of' arkasından tam cümle gelmez; anlam da ters: çalıntı olması iadeyi gerektirir.",
        "'So as to' arkasından yalın fiil gelir; tam cümle için 'so that' gerekirdi.",
        "'As though' (sanki) benzetme bildirir; iade kararıyla mantıklı bir ilişki kurmaz."
      ],
      tr: "Yurt dışına yasa dışı yollarla çıkarıldığı kuşkuya yer bırakmayacak biçimde kanıtlandığına göre müze heykeli iade etmeyi kabul etti.",
      keywords: [["now that","artık ... -dığına göre"],["export","yurt dışına çıkarma, ihraç"],["beyond doubt","kuşkuya yer bırakmadan"],["statue","heykel"]],
      tip: "Now that = neden + yenilik. So as to + V1, so that + cümle ayrımını da unutma."
    },
    {
      id: "ex05-et-1",
      exam: "ex05",
      type: "en_tr",
      topic: "en_tr",
      level: 2,
      stem: "Contrary to popular belief, the Great Wall of China is not a single continuous structure but a collection of walls built by different dynasties over many centuries.",
      options: [
        "Yaygın inanışın aksine Çin Seddi, kesintisiz tek bir yapı değil, aynı hanedanın yüzyıllar boyunca farklı bölgelerde inşa ettiği duvarlardan oluşan bir bütündür.",
        "Yaygın inanışa göre Çin Seddi, kesintisiz tek bir yapı değil, farklı hanedanlar tarafından yüzyıllar boyunca inşa edilmiş duvarlardan oluşan bir bütündür.",
        "Yaygın inanışın aksine Çin Seddi, yalnızca kesintisiz tek bir yapı değil, aynı zamanda farklı hanedanların yüzyıllar boyunca yaşadığı bir yerleşim alanıdır.",
        "Yaygın inanışın aksine Çin Seddi, farklı hanedanlar tarafından inşa edilmiş duvarların yüzyıllar sonra birleştirilmesiyle oluşmuş kesintisiz tek bir yapıdır.",
        "Yaygın inanışın aksine Çin Seddi, kesintisiz tek bir yapı değil, farklı hanedanlar tarafından yüzyıllar boyunca inşa edilmiş duvarlardan oluşan bir bütündür."
      ],
      answer: 4,
      why: "Contrary to popular belief → yaygın inanışın aksine; not X but Y → X değil, Y; built by different dynasties over many centuries → farklı hanedanlar tarafından yüzyıllar boyunca inşa edilmiş.",
      wrong: [
        "'Different dynasties' (farklı hanedanlar) 'aynı hanedan' olarak değiştirilmiş; 'farklı bölgeler' de kaynakta yok.",
        "'Contrary to' (-in aksine) 'göre' diye çevrilmiş; anlam tersine dönmüş.",
        "'Not ... but' yapısı 'yalnızca ... değil, aynı zamanda' olmuş; duvarlar da yerleşim alanına dönüşmüş.",
        "'Not a single continuous structure' olumsuzluğu kaybolmuş; sonradan birleştirme bilgisi eklenmiş.",
        ""
      ],
      tr: "Yaygın inanışın aksine Çin Seddi, kesintisiz tek bir yapı değil, farklı hanedanlar tarafından yüzyıllar boyunca inşa edilmiş duvarlardan oluşan bir bütündür.",
      keywords: [["contrary to","-in aksine"],["continuous","kesintisiz"],["dynasty","hanedan"],["structure","yapı"]],
      tip: "Not X but Y (X değil, Y) ile not only X but also Y (yalnızca X değil, Y de) çevirilerini karıştırma."
    },
    {
      id: "ex05-et-2",
      exam: "ex05",
      type: "en_tr",
      topic: "en_tr",
      level: 2,
      stem: "Had the architects taken the local climate into account, the building would not have required such costly cooling systems.",
      options: [
        "Mimarlar yerel iklimi hesaba katmasaydı bina bu kadar pahalı soğutma sistemlerine ihtiyaç duymazdı.",
        "Mimarlar yerel iklimi hesaba kattığı için bina bu kadar pahalı soğutma sistemlerine ihtiyaç duymadı.",
        "Mimarlar yerel iklimi hesaba katmış olsaydı bina bu kadar pahalı soğutma sistemlerine ihtiyaç duymazdı.",
        "Mimarlar yerel iklimi hesaba katarsa bina bu kadar pahalı soğutma sistemlerine ihtiyaç duymayacak.",
        "Mimarlar yerel iklimi hesaba katmış olsa da bina çok pahalı soğutma sistemlerine ihtiyaç duydu."
      ],
      answer: 2,
      why: "'Had + özne + V3' = 'If ... had V3' devrik yapısıdır: hesaba katmış olsaydı. 'Would not have required' → ihtiyaç duymazdı.",
      wrong: [
        "Yan cümle olumsuz yapılmış; kaynakta koşul olumludur, anlam tersine dönmüş.",
        "Koşul neden cümlesine dönmüş; oysa mimarlar iklimi hesaba katmamıştır.",
        "",
        "Geçmişte gerçekleşmemiş koşul (Type 3) geleceğe dönük gerçek koşul gibi çevrilmiş.",
        "Koşul 'although' anlamına çevrilmiş; olumsuz ana cümle de olumlu olmuş."
      ],
      tr: "Mimarlar yerel iklimi hesaba katmış olsaydı bina bu kadar pahalı soğutma sistemlerine ihtiyaç duymazdı.",
      keywords: [["take into account","hesaba katmak"],["costly","pahalı"],["cooling system","soğutma sistemi"],["require","gerektirmek"]],
      tip: "Cümle başındaki 'Had + özne + V3' soru değil koşuldur: '-mış olsaydı'."
    },
    {
      id: "ex05-et-3",
      exam: "ex05",
      type: "en_tr",
      topic: "en_tr",
      level: 3,
      stem: "It remains unclear whether the decline in newspaper readership has weakened citizens' interest in politics or merely changed the way in which they follow it.",
      options: [
        "Gazete okurluğundaki düşüşün, vatandaşların siyasete ilgisini azaltmadığı, yalnızca siyaseti takip etme biçimlerini değiştirdiği artık açıkça bilinmektedir.",
        "Gazete okurluğundaki düşüşün, vatandaşların siyasete ilgisini ve siyaseti takip etme biçimlerini gelecekte nasıl etkileyeceği hâlâ belirsizdir.",
        "Vatandaşların siyasete ilgisindeki azalmanın, gazete okurluğunu mu düşürdüğü yoksa yalnızca gazete okuma biçimlerini mi değiştirdiği hâlâ belirsizdir.",
        "Gazete okurluğundaki düşüşün, vatandaşların siyasete ilgisini mi azalttığı yoksa yalnızca siyaseti takip etme biçimlerini mi değiştirdiği hâlâ belirsizdir.",
        "Gazete okurluğundaki düşüşün, hem vatandaşların siyasete ilgisini azalttığı hem de siyaseti takip etme biçimlerini değiştirdiği düşünülmektedir."
      ],
      answer: 3,
      why: "It remains unclear → hâlâ belirsizdir; whether ... or merely → mi, yoksa yalnızca ... mi; the way in which they follow it → siyaseti takip etme biçimleri.",
      wrong: [
        "'It remains unclear' (hâlâ belirsiz) 'açıkça bilinmektedir' olmuş; iki olasılıktan biri de kesinleştirilmiş.",
        "Kaynakta geleceğe dönük bir etki ve 'nasıl' sorusu yok; iki seçenekli yapı kaybolmuş.",
        "Neden-sonuç yönü ters çevrilmiş: ilgideki azalma neden yapılmış.",
        "",
        "'Whether ... or' (mi yoksa ... mi) 'hem ... hem de' olmuş; belirsizlik de kaybolmuş."
      ],
      tr: "Gazete okurluğundaki düşüşün, vatandaşların siyasete ilgisini mi azalttığı yoksa yalnızca siyaseti takip etme biçimlerini mi değiştirdiği hâlâ belirsizdir.",
      keywords: [["remain unclear","belirsizliğini korumak"],["decline in","-de düşüş"],["readership","okur kitlesi, okurluk"],["merely","yalnızca"]],
      tip: "Whether A or B → 'A mı yoksa B mi'. Çeviride kesinlik derecesini (unclear / known) mutlaka karşılaştır."
    },
    {
      id: "ex05-te-1",
      exam: "ex05",
      type: "tr_en",
      topic: "tr_en",
      level: 2,
      stem: "Şirket, çalışanlarının önerilerini dikkate almaya başladığından beri hem verimlilik hem de iş memnuniyeti belirgin biçimde artmıştır.",
      options: [
        "Since the company began to take its employees' suggestions into consideration, both productivity and job satisfaction have increased markedly.",
        "Since the company began to take its employees' suggestions into consideration, neither productivity nor job satisfaction has increased markedly.",
        "The company will take its employees' suggestions into consideration once both productivity and job satisfaction have increased markedly.",
        "Before the company began to take its employees' suggestions into consideration, both productivity and job satisfaction had increased markedly.",
        "As the company has begun to consider its employees' suggestions, either productivity or job satisfaction is expected to increase markedly."
      ],
      answer: 0,
      why: "-dığından beri → since + past simple; ana cümlede present perfect (have increased). hem ... hem de → both ... and; dikkate almak → take into consideration.",
      wrong: [
        "",
        "'Hem ... hem de' olumsuz 'neither ... nor' yapılmış; anlam tersine dönmüş.",
        "Neden-sonuç sırası ters çevrilmiş ve dikkate alma eylemi geleceğe atılmış.",
        "'-dığından beri' (since) 'before' olmuş; artış öneriler dikkate alınmadan önceye taşınmış.",
        "'Hem ... hem de' 'either ... or' olmuş; gerçekleşmiş artış beklentiye dönüşmüş."
      ],
      tr: "Since the company began to take its employees' suggestions into consideration, both productivity and job satisfaction have increased markedly.",
      keywords: [["take into consideration","dikkate almak"],["productivity","verimlilik"],["job satisfaction","iş memnuniyeti"],["markedly","belirgin biçimde"]],
      tip: "Since + V2, ana cümle have/has V3. Both/neither/either çeviride sayıyı ve olumluluğu değiştirir."
    },
    {
      id: "ex05-te-2",
      exam: "ex05",
      type: "tr_en",
      topic: "tr_en",
      level: 1,
      stem: "Kireç taşından yapılmış anıtlar, asit yağmuruna karşı granitten yapılmış olanlardan çok daha hassastır.",
      options: [
        "Monuments made of limestone are vulnerable to acid rain, unlike those made of granite.",
        "Monuments made of limestone are far more vulnerable to acid rain than those made of granite.",
        "Monuments made of limestone are just as vulnerable to acid rain as those made of granite.",
        "Monuments made of granite are far more vulnerable to acid rain than those made of limestone.",
        "Monuments made of limestone are the most vulnerable to acid rain, followed by those made of granite."
      ],
      answer: 1,
      why: "çok daha → far/much more; -e karşı hassas → vulnerable to; granitten yapılmış olanlar → those made of granite ('those' monuments yerine geçer).",
      wrong: [
        "Granitin hiç hassas olmadığı söylenmiş; kaynakta derece farkı var.",
        "",
        "'Çok daha hassas' üstünlük bildirir; 'just as ... as' eşitlik kurmuş.",
        "Karşılaştırmanın yönü ters: granit anıtlar daha hassas gösterilmiş.",
        "Superlative bir sıralama kurulmuş; kaynakta yalnızca iki tür karşılaştırılıyor."
      ],
      tr: "Monuments made of limestone are far more vulnerable to acid rain than those made of granite.",
      keywords: [["monument","anıt"],["limestone","kireç taşı"],["vulnerable to","-e karşı hassas, savunmasız"],["acid rain","asit yağmuru"]],
      tip: "Karşılaştırma çevirisinde üç şeyi denetle: yön, derece (far more / as ... as), tekrar yerine that/those."
    },
    {
      id: "ex05-te-3",
      exam: "ex05",
      type: "tr_en",
      topic: "tr_en",
      level: 2,
      stem: "Yazarın son romanı, eleştirmenlerin beklediği kadar ilgi görmese de şimdiden pek çok dile çevrilmiştir.",
      options: [
        "The author's latest novel has attracted as much attention as critics expected, although it has not been translated into many languages.",
        "Because the author's latest novel has attracted more attention than critics expected, it has already been translated into many languages.",
        "Although critics have not paid much attention to the author's latest novel, they have already translated it into many languages.",
        "Although the author's latest novel has not attracted as much attention as critics expected, it has already been translated into many languages.",
        "Although the author's latest novel has not attracted as much attention as critics expected, it will soon be translated into many languages."
      ],
      answer: 3,
      why: "-mese de → although + olumsuz; beklediği kadar → as much ... as critics expected; şimdiden ... çevrilmiştir → has already been translated (edilgen).",
      wrong: [
        "Olumlu ve olumsuz bilgiler yer değiştirmiş: ilgi görmüş, çevrilmemiş denmiş.",
        "'-se de' karşıtlığı nedene çevrilmiş ve ilgi beklenenden fazla gösterilmiş.",
        "Çevirenler eleştirmenler yapılmış; 'beklediği kadar' karşılaştırması da kaybolmuş.",
        "",
        "'Şimdiden çevrilmiştir' tamamlanmış bir iştir; burada geleceğe atılmış."
      ],
      tr: "Although the author's latest novel has not attracted as much attention as critics expected, it has already been translated into many languages.",
      keywords: [["attract attention","ilgi çekmek, ilgi görmek"],["critic","eleştirmen"],["translate into","-e çevirmek"],["latest","son, en yeni"]],
      tip: "Türkçe cümlede olumsuzluğun ve zamanın hangi fiile ait olduğunu işaretle; çeldiriciler bunları yer değiştirir."
    },
    {
      id: "ex05-dl-1",
      exam: "ex05",
      type: "dialogue",
      topic: "dialogue",
      level: 1,
      stem: "Interviewer: Your team spent three years restoring this wall painting. What was the greatest difficulty?\nConservator: ----\nInterviewer: Couldn't you simply have removed those later layers?\nConservator: Not without damaging the original colours underneath.",
      options: [
        "Earlier restorers had covered parts of it with several coats of paint.",
        "The building had to remain open to visitors throughout the whole project.",
        "Nobody could tell us for certain who had painted it or when.",
        "We had to scrape away the original colours and paint it again.",
        "Raising enough money for the project took far longer than we had expected."
      ],
      answer: 0,
      why: "'Those later layers' önceki satırda sonradan eklenmiş katmanlardan söz edildiğini gösterir; yalnızca eski restoratörlerin sürdüğü boya katları buna karşılık gelir.",
      wrong: [
        "",
        "Ziyaretçilerden söz ediyor; kaldırılabilecek katmanlar geçmiyor.",
        "Ressamın kimliği katman kaldırma sorusuyla ilgisizdir.",
        "Son satırla çelişir: orijinal renklere zarar vermek istemiyorlar.",
        "Zorluk bildirir ama sonraki 'those later layers' (o sonraki katmanlar) ifadesinin karşılığı yoktur."
      ],
      tr: "Sunucu: Ekibiniz bu duvar resmini restore etmek için üç yıl harcadı. En büyük zorluk neydi?\nKonservatör: Daha önceki restoratörler resmin bazı bölümlerini birkaç kat boyayla kaplamıştı.\nSunucu: O sonradan eklenen katmanları kaldıramaz mıydınız?\nKonservatör: Alttaki orijinal renklere zarar vermeden kaldıramazdık.",
      keywords: [["restore","restore etmek"],["coat of paint","boya katı"],["layer","katman"],["underneath","altında(ki)"]],
      tip: "Sonraki satırdaki this/those + isim ifadesi, boşlukta geçmesi gereken şeyi gösterir."
    },
    {
      id: "ex05-dl-2",
      exam: "ex05",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Student: I'd like to base my thesis on interviews with former miners.\nSupervisor: It's a promising idea, but how reliable will their memories be after forty years?\nStudent: ----\nSupervisor: Good. That way, you'll be able to check what they say against written evidence.",
      options: [
        "That is why I have decided to choose a completely different topic.",
        "I plan to talk to at least thirty people, which should be more than enough.",
        "I intend to compare their accounts with company reports from the period.",
        "I don't think anybody could ever forget working in such harsh conditions.",
        "Unfortunately, the company destroyed all of its documents when the mine closed."
      ],
      answer: 2,
      why: "'That way' bir yönteme, 'written evidence' ise yazılı belgeye gönderme yapar. Anlatıları şirket raporlarıyla karşılaştırmak ikisini de karşılar.",
      wrong: [
        "Konudan vazgeçiyorsa danışmanın 'söylediklerini denetleyebilirsin' demesi anlamsız olur.",
        "Kişi sayısı sözlü anlatıları çoğaltır; danışmanın andığı 'yazılı kanıt'ı sağlamaz.",
        "",
        "Kaygıyı geçiştiriyor; 'That way' ile gönderme yapılacak bir yöntem önermiyor.",
        "Yazılı belge yoksa yazılı kanıtla karşılaştırma yapılamaz; 'Good' tepkisi de uymaz."
      ],
      tr: "Öğrenci: Tezimi eski madencilerle yapacağım görüşmelere dayandırmak istiyorum.\nDanışman: Umut verici bir fikir, ama kırk yıl sonra anıları ne kadar güvenilir olur?\nÖğrenci: Anlattıklarını o döneme ait şirket raporlarıyla karşılaştırmayı düşünüyorum.\nDanışman: Güzel. Böylece söylediklerini yazılı kanıtlarla denetleyebilirsin.",
      keywords: [["thesis","tez"],["reliable","güvenilir"],["account","anlatı, ifade"],["check against","ile karşılaştırarak denetlemek"]],
      tip: "'That way' (böylece) önceki satırda bir plan ya da yöntem bulunduğunun işaretidir."
    },
    {
      id: "ex05-dl-3",
      exam: "ex05",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Deniz: The council is going to turn the old tram depot into a public library.\nMark: ----\nDeniz: They considered that, but the engineers reported that the walls and the roof were perfectly sound.\nMark: In that case, keeping it makes sense, both financially and environmentally.",
      options: [
        "Will the old trams have to be moved to another part of the city?",
        "How many books will they actually be able to keep in there?",
        "Why did the city stop using trams in the first place, I wonder?",
        "Isn't there already a large library in that part of the city?",
        "Wouldn't it be simpler to knock it down and build a new one?"
      ],
      answer: 4,
      why: "'They considered that, but ...' bir alternatifin değerlendirilip vazgeçildiğini gösterir; duvar ve çatının sağlam olması ve 'keeping it' ifadesi bu alternatifin binayı yıkmak olduğunu ortaya koyar.",
      wrong: [
        "Tramvayların taşınmasını soruyor; duvar ve çatının sağlam olması bunun yanıtı olamaz.",
        "Sayı soruyor; 'They considered that' bir öneriye verilen yanıttır, sayı sorusuna değil.",
        "Neden sorusudur; 'düşündüler ama' yanıtı buna karşılık gelmez.",
        "Bölgedeki kütüphaneyi soruyor; duvarların sağlam olması bunun yanıtı değildir.",
        ""
      ],
      tr: "Deniz: Belediye eski tramvay deposunu halk kütüphanesine dönüştürecek.\nMark: Onu yıkıp yenisini yapmak daha kolay olmaz mıydı?\nDeniz: Bunu düşündüler, ama mühendisler duvarların ve çatının son derece sağlam olduğunu bildirdi.\nMark: O hâlde onu korumak hem mali hem çevresel açıdan mantıklı.",
      keywords: [["council","belediye (meclisi)"],["sound","sağlam"],["knock down","yıkmak"],["depot","depo, garaj"]],
      tip: "'They considered that, but' → boşlukta reddedilmiş bir öneri vardır. Reddin gerekçesi önerinin içeriğini verir."
    },
    {
      id: "ex05-dl-4",
      exam: "ex05",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Manager: We introduced electronic notes for shift changes last month, but the number of mistakes hasn't fallen.\nConsultant: Have the nurses been trained to use the new system?\nManager: ----\nConsultant: Then the fault probably lies with the program rather than with the people using it.",
      options: [
        "Only about half of them; the others are still waiting for a place.",
        "Yes, all of them completed a two-day course before it was launched.",
        "There was a course, but hardly anyone found the time to attend it.",
        "I'm not sure; the training was organised by another department.",
        "No, but we are planning to offer a course before the end of the year."
      ],
      answer: 1,
      why: "Danışman 'Then' ile bir sonuç çıkarıyor: sorun insanlarda değil, programda. Bu sonuç ancak tüm hemşireler gerektiği gibi eğitilmişse mantıklıdır.",
      wrong: [
        "Eğitim eksikse sorun kullanıcılarda olabilir; danışmanın çıkarımı tersine döner.",
        "",
        "Kimse katılmamışsa sorun kullanıcılardadır; son satırla çelişir.",
        "Belirsiz bir yanıttan sorunun programda olduğu sonucu çıkmaz.",
        "Eğitim verilmemişse suç programa yüklenemez."
      ],
      tr: "Yönetici: Geçen ay vardiya değişimleri için elektronik notlara geçtik, ama hata sayısı düşmedi.\nDanışman: Hemşireler yeni sistemi kullanmak üzere eğitildi mi?\nYönetici: Evet, hepsi sistem devreye girmeden önce iki günlük bir kursu tamamladı.\nDanışman: O zaman kusur büyük olasılıkla onu kullananlarda değil, programda.",
      keywords: [["shift","vardiya"],["launch","devreye sokmak, başlatmak"],["the fault lies with","kusur ... -dedir"],["rather than","-den ziyade"]],
      tip: "'Then' ile gelen çıkarımı doğru kabul et ve sor: hangi yanıt bu sonuca götürür?"
    },
    {
      id: "ex05-dl-5",
      exam: "ex05",
      type: "dialogue",
      topic: "dialogue",
      level: 3,
      stem: "Elif: The exhibition guide says that this painter always worked alone. Do you find that convincing?\nTom: ----\nElif: So you think that assistants painted the backgrounds, for instance?\nTom: Very likely. The brushwork there is quite different from that of the faces.",
      options: [
        "I'm afraid I haven't had a chance to read the guide or see the pictures yet.",
        "Absolutely; his letters never mention a workshop or even a single pupil.",
        "Not really; the sheer number of his large canvases suggests otherwise.",
        "It's hard to say, since only a few of his small sketches have survived.",
        "Hardly; most of the pictures on display have turned out to be modern fakes."
      ],
      answer: 2,
      why: "Elif 'So you think that assistants ...' diyerek Tom'un görüşünü özetliyor; demek ki Tom 'yalnız çalıştı' iddiasına katılmamış. Büyük tabloların çokluğu yardım aldığını düşündürür.",
      wrong: [
        "Resimleri görmediyse son satırda fırça işçiliğini karşılaştıramaz.",
        "Yalnız çalıştığını onaylıyor; Elif'in 'demek yardımcılar boyadı' çıkarımıyla çelişir.",
        "",
        "Kararsız kalıyor ve geriye yalnızca küçük eskizler kaldığını söylüyor; Elif'in 'So you think' özetine dayanak vermez.",
        "Tabloların sahte olduğunu söylüyor; yardımcıların arka planları boyadığı çıkarımı buradan doğmaz."
      ],
      tr: "Elif: Sergi rehberi bu ressamın her zaman yalnız çalıştığını söylüyor. Bunu inandırıcı buluyor musun?\nTom: Pek sayılmaz; büyük boy tablolarının çokluğu bile aksini düşündürüyor.\nElif: Yani örneğin arka planları yardımcıların boyadığını mı düşünüyorsun?\nTom: Büyük olasılıkla. Oradaki fırça işçiliği yüzlerdekinden oldukça farklı.",
      keywords: [["convincing","inandırıcı"],["sheer number","sayıca çokluk"],["canvas","tablo, tuval"],["suggest otherwise","aksini düşündürmek"]],
      tip: "'So you think ...' önceki satırın özetidir; özeti kanıt olarak kullanıp geriye doğru çalış."
    },
    {
      id: "ex05-rs-1",
      exam: "ex05",
      type: "restate",
      topic: "restate",
      level: 2,
      stem: "The museum would not have survived the recession but for the generosity of a handful of private donors.",
      options: [
        "A handful of private donors were generous to the museum because it had survived the recession.",
        "Unless a few private donors become more generous, the museum will not survive the recession.",
        "Although a handful of private donors were very generous, the museum did not survive the recession.",
        "If a few private donors had not been so generous, the museum would have closed during the recession.",
        "The museum survived the recession without having to depend on the generosity of private donors."
      ],
      answer: 3,
      why: "'But for + isim' = 'if it had not been for': bağışçılar olmasaydı müze ayakta kalamazdı. 'Would not have survived' ile 'would have closed' aynı sonucu anlatır.",
      wrong: [
        "Neden-sonuç yönü ters: cömertlik, kurtuluşun sonucu gibi verilmiş.",
        "Geçmişteki gerçekleşmiş durum, geleceğe dönük bir koşula dönüştürülmüş.",
        "Müzenin ayakta kalmadığını söylüyor; oysa 'but for' müzenin kurtulduğunu gösterir.",
        "",
        "Bağışçılara ihtiyaç duyulmadığını söylüyor; asıl cümlede onlar belirleyicidir."
      ],
      tr: "Bir avuç özel bağışçının cömertliği olmasaydı müze ekonomik durgunluğu atlatamazdı.",
      keywords: [["but for","... olmasaydı"],["recession","ekonomik durgunluk"],["generosity","cömertlik"],["a handful of","bir avuç, birkaç"]],
      tip: "But for / without + isim + would have V3 = If ... had not ... Önce 'gerçekte ne oldu?' sorusunu yanıtla."
    },
    {
      id: "ex05-rs-2",
      exam: "ex05",
      type: "restate",
      topic: "restate",
      level: 3,
      stem: "The minister's resignation had less to do with the scandal itself than with his attempts to cover it up.",
      options: [
        "The minister's resignation had nothing to do with either the scandal or his attempts to cover it up.",
        "The scandal itself, rather than the minister's attempts to cover it up, was the main reason for his resignation.",
        "The minister resigned because of the scandal, although he had made no attempt to hide it.",
        "The minister resigned in the hope that nobody would ever find out about the scandal.",
        "The minister resigned more because of his efforts to hide the scandal than because of the scandal itself."
      ],
      answer: 4,
      why: "'Have less to do with X than with Y' = X'ten çok Y ile ilgilidir. İstifanın asıl nedeni skandalın kendisi değil, onu gizleme girişimleridir.",
      wrong: [
        "'Less ... than' hiç ilgisi yok demek değildir; ikisi birden reddedilmiş.",
        "Ağırlık ters çevrilmiş: asıl neden skandal değil, örtbas çabasıdır.",
        "Örtbas girişimini yok sayıyor; asıl cümle bunun gerçekleştiğini söylüyor.",
        "İstifaya gizleme amacı yüklenmiş; asıl cümlede böyle bir amaç yok.",
        ""
      ],
      tr: "Bakanın istifası, skandalın kendisinden çok onu örtbas etme girişimleriyle ilgiliydi.",
      keywords: [["resignation","istifa"],["have to do with","ile ilgisi olmak"],["cover up","örtbas etmek"],["attempt","girişim"]],
      tip: "Less X than Y = Y more than X. Ağırlığın hangi tarafta olduğunu işaretle ve seçeneklerde aynı dengeyi ara."
    },
    {
      id: "ex05-rs-3",
      exam: "ex05",
      type: "restate",
      topic: "restate",
      level: 2,
      stem: "No other instrument in the collection has been played as often as this violin.",
      options: [
        "This violin has been played more often than any other instrument in the collection.",
        "The other instruments in the collection have been played just as often as this violin.",
        "This violin is the only instrument in the collection that has ever been played.",
        "This violin has been played very often, but some of the other instruments even more so.",
        "This violin has not been played as often as the other instruments in the collection."
      ],
      answer: 0,
      why: "'No other ... as often as X' = X en sık olandır; 'more often than any other' aynı üstünlüğü comparative ile kurar.",
      wrong: [
        "",
        "Eşitlik bildiriyor; asıl cümle eşit olmadığını söylüyor.",
        "Diğerlerinin hiç çalınmadığını söylüyor; asıl cümle yalnızca sıklık karşılaştırıyor.",
        "Kemanı geçen enstrümanlar olduğunu söylüyor; asıl cümle hiçbirinin ona yetişmediğini belirtiyor.",
        "Karşılaştırmanın yönü ters: keman daha az çalınmış gösterilmiş."
      ],
      tr: "Koleksiyondaki başka hiçbir enstrüman bu keman kadar sık çalınmamıştır.",
      keywords: [["instrument","enstrüman, çalgı"],["collection","koleksiyon"],["as often as","kadar sık"]],
      tip: "Eşdeğer üçlü: no other ... as X as = X-er than any other = the X-est."
    },
    {
      id: "ex05-rs-4",
      exam: "ex05",
      type: "restate",
      topic: "restate",
      level: 2,
      stem: "Applicants need not submit original documents at this stage, but they will be required to do so before the contract is signed.",
      options: [
        "Applicants who do not submit original documents at this stage will not be permitted to sign the contract later on.",
        "Applicants may decide for themselves whether or not to provide original documents before the contract is signed.",
        "Applicants must not submit original documents at this stage, but they are free to do so before the contract is signed.",
        "Original documents are not compulsory for applicants yet; they must, however, be provided prior to the signing of the contract.",
        "Original documents are not required at this stage, but applicants will have to provide them after the contract is signed."
      ],
      answer: 3,
      why: "'Need not' = not compulsory (zorunlu değil); 'will be required to' = must; 'before' = prior to. Her üç öğe de korunmuş.",
      wrong: [
        "Belgelerin şimdi zorunlu olduğunu ima ediyor; asıl cümle bunun gerekmediğini söylüyor.",
        "Sözleşmeden önceki zorunluluk isteğe bağlı gösterilmiş.",
        "'Need not' (gerek yok) 'must not' (yasak) olmuş; sonraki zorunluluk da serbestliğe dönmüş.",
        "",
        "'Before' (önce) 'after' (sonra) olarak değiştirilmiş."
      ],
      tr: "Başvuru sahiplerinin bu aşamada asıl belgeleri sunması gerekmiyor, ancak sözleşme imzalanmadan önce bunu yapmaları istenecek.",
      keywords: [["need not","-mesi gerekmez"],["submit","sunmak, teslim etmek"],["compulsory","zorunlu"],["prior to","-den önce"]],
      tip: "Need not / don't have to = gereklilik yok; must not = yasak. Bu ayrım en sevilen çeldiricilerdendir."
    },
    {
      id: "ex05-pc-1",
      exam: "ex05",
      type: "paragraph",
      topic: "paragraph",
      level: 2,
      stem: "For centuries, sailors could work out their latitude from the height of the Sun or certain stars, but longitude was a far more stubborn problem. ---- Pendulum clocks, the most accurate timekeepers of the day, were useless on a rolling ship. A practical solution came only in the eighteenth century, when the English clockmaker John Harrison built a timekeeper that stayed remarkably accurate at sea.",
      options: [
        "It could be read directly from the position of the Sun at any time of the day.",
        "Latitude, too, was impossible to determine before the eighteenth century.",
        "Harrison's invention made him one of the most famous clockmakers in Europe.",
        "Many vessels in this period were built entirely of oak and carried large crews.",
        "To calculate it, they needed to know the exact time at a fixed place far away."
      ],
      answer: 4,
      why: "Sonraki cümle birden saatlere geçiyor; boşluk, boylam ile zaman ölçümü arasındaki bağı kurmalı: boylamı hesaplamak için sabit bir yerdeki tam saati bilmek gerekiyordu.",
      wrong: [
        "Boylamın kolay olduğunu söyler; 'far more stubborn problem' ile çelişir.",
        "İlk cümleyle çelişir: denizciler enlemi yüzyıllardır hesaplayabiliyordu.",
        "Harrison henüz tanıtılmadı; bu bilgi boşlukta erken ve akışı bozar.",
        "Gemilerin yapısı, boylam sorunuyla saatler arasındaki bağı kurmaz.",
        ""
      ],
      tr: "Yüzyıllar boyunca denizciler enlemlerini Güneş'in ya da belirli yıldızların yüksekliğinden hesaplayabiliyordu, ancak boylam çok daha inatçı bir sorundu. Onu hesaplamak için uzaktaki sabit bir yerde saatin tam olarak kaç olduğunu bilmeleri gerekiyordu. Dönemin en doğru zaman ölçerleri olan sarkaçlı saatler, sallanan bir gemide işe yaramıyordu. Pratik bir çözüm ancak on sekizinci yüzyılda, İngiliz saatçi John Harrison denizde dikkat çekici ölçüde doğru kalan bir zaman ölçer yapınca geldi.",
      keywords: [["latitude","enlem"],["longitude","boylam"],["pendulum clock","sarkaçlı saat"],["timekeeper","zaman ölçer, saat"]],
      tip: "Boşluktan sonra yeni bir kavram (saatler) aniden beliriyorsa, boşluk o kavramı konuya bağlayan cümledir."
    },
    {
      id: "ex05-pc-2",
      exam: "ex05",
      type: "paragraph",
      topic: "paragraph",
      level: 2,
      stem: "---- Such tracks, known as 'desire paths', appear wherever the official pavement fails to offer the most convenient route. Some planners regard them as a nuisance and block them with fences. Others, however, treat them as useful evidence: on a few university campuses, lawns were at first left unpaved, and walkways were laid only after pedestrians had shown where they wanted to walk.",
      options: [
        "In many cities, pavements are too narrow for the number of people who use them every day.",
        "Fences and hedges are among the cheapest means of protecting public gardens.",
        "In almost every town, walkers wear unofficial trails into the grass by taking short cuts.",
        "University campuses are usually designed to be explored on foot rather than by car.",
        "Urban planners have long agreed on the best way to deal with pedestrian behaviour."
      ],
      answer: 2,
      why: "'Such tracks' (bu tür izler/patikalar) ifadesi önceki cümlede patikaların tanıtılmasını gerektirir. Çimde kestirmeden oluşan resmî olmayan yollar bu gönderimi karşılar.",
      wrong: [
        "Kaldırım genişliğini anlatıyor; 'such tracks' ifadesinin göndereceği bir patika yok.",
        "Çitlerden söz ediyor; 'such tracks' çitlere gönderme yapamaz.",
        "",
        "Kampüs örneği sonda geliyor; giriş cümlesinde 'such tracks'e karşılık olacak bir öğe yok.",
        "Paragraf plancıların ayrı düştüğünü söylüyor (some ... others); bununla çelişir."
      ],
      tr: "Hemen her şehirde yayalar kestirmeden giderek çimenlerde resmî olmayan patikalar oluşturur. 'Arzu yolları' olarak bilinen bu izler, resmî kaldırımın en elverişli güzergâhı sunamadığı her yerde ortaya çıkar. Bazı plancılar bunları baş belası sayar ve çitlerle kapatır. Bazılarıysa onlara yararlı bir kanıt gözüyle bakar: birkaç üniversite kampüsünde çimenlik alanlar başlangıçta döşenmemiş, yürüyüş yolları ancak yayalar nereden yürümek istediklerini gösterdikten sonra yapılmıştır.",
      keywords: [["track","iz, patika"],["short cut","kestirme yol"],["nuisance","baş belası, rahatsızlık"],["pave","taş/asfalt döşemek"]],
      tip: "Paragrafın ilk cümlesi soruluyorsa ikinci cümledeki 'such/these + isim' ifadesinin karşılığını ara."
    },
    {
      id: "ex05-pc-3",
      exam: "ex05",
      type: "paragraph",
      topic: "paragraph",
      level: 3,
      stem: "In 1935, about a hundred cane toads were brought from Hawaii to north-eastern Australia to control the beetles that were damaging sugar cane. The toads had little effect on the insects, but they multiplied rapidly, and their poisonous skin proved fatal to many of the native predators that tried to eat them. Today they occupy a vast area of the country and no way has been found of getting rid of them. ----",
      options: [
        "The case is now widely cited as a warning against releasing species without thorough prior research.",
        "Fortunately, native predators learned to control the toads before they could spread any further.",
        "Farmers in the region have therefore continued to import more toads in order to protect their crops.",
        "As a result, the beetles have disappeared, and sugar cane production has risen steadily ever since.",
        "Sugar cane, on the other hand, needs a warm climate and a great deal of water throughout the year."
      ],
      answer: 0,
      why: "Paragraf iyi niyetli bir uygulamanın nasıl felakete dönüştüğünü anlatıyor; son cümle bu olaydan çıkarılan genel dersi vermeli.",
      wrong: [
        "",
        "Kurbağaların geniş bir alana yayıldığı ve çözüm bulunamadığı bilgisiyle çelişir.",
        "Kurbağaların böceklere etkisi olmadığı söylendi; yenilerini getirmek mantıklı bir sonuç değildir.",
        "'Little effect on the insects' bilgisiyle doğrudan çelişir.",
        "Şeker kamışının iklim gereksinimleri paragrafın sonucuyla ilgisizdir."
      ],
      tr: "1935'te, şeker kamışına zarar veren böcekleri denetim altına almak için Hawaii'den Avustralya'nın kuzeydoğusuna yaklaşık yüz kamış kurbağası getirildi. Kurbağalar böcekler üzerinde pek etkili olmadı, ama hızla çoğaldılar ve zehirli derileri, onları yemeye kalkan yerli yırtıcıların birçoğu için ölümcül oldu. Bugün ülkenin çok geniş bir bölümüne yayılmış durumdalar ve onlardan kurtulmanın bir yolu bulunamadı. Bu olay artık, kapsamlı bir ön araştırma yapılmadan türlerin doğaya salınmasına karşı bir uyarı olarak yaygın biçimde anılıyor.",
      keywords: [["cane toad","kamış kurbağası"],["predator","yırtıcı"],["cite","anmak, örnek göstermek"],["prior research","ön araştırma"]],
      tip: "Son cümle sorularında paragrafın tümünden çıkan sonucu ara; ayrıntı ekleyen ya da önceki bilgiyle çelişen cümleleri ele."
    },
    {
      id: "ex05-pc-4",
      exam: "ex05",
      type: "paragraph",
      topic: "paragraph",
      level: 2,
      stem: "Earthquakes cannot yet be predicted, but the damage they cause can sometimes be reduced by early warning systems. ---- The first, known as P-waves, travel fast but usually do little harm, whereas the slower S-waves produce much stronger shaking. By detecting the former, sensors can raise the alarm several seconds before the latter arrive. Brief as it is, this interval may be enough to stop trains and shut down gas supplies.",
      options: [
        "Such systems have been installed in only a small number of countries so far.",
        "These rely on the fact that an earthquake sends out different types of waves.",
        "The most powerful earthquakes usually occur along the edges of tectonic plates.",
        "Scientists can now say days in advance when a major earthquake will strike.",
        "They are activated only after the strongest shaking has come to an end."
      ],
      answer: 1,
      why: "'The first, known as P-waves' ifadesi önceki cümlede farklı dalga türlerinden söz edilmesini gerektirir; 'These' de 'early warning systems'e bağlanır.",
      wrong: [
        "Ülke sayısını verir; sonraki 'the first' (ilki) sözünün göndereceği türleri tanıtmaz.",
        "",
        "Depremlerin yerini anlatır; dalga türlerine geçişi sağlamaz.",
        "İlk cümledeki 'cannot yet be predicted' bilgisiyle çelişir.",
        "Alarmın güçlü sarsıntıdan önce verildiği bilgisiyle çelişir."
      ],
      tr: "Depremler henüz önceden tahmin edilemiyor, ancak yol açtıkları hasar bazen erken uyarı sistemleriyle azaltılabiliyor. Bu sistemler, bir depremin farklı türde dalgalar yayması gerçeğine dayanır. P dalgaları olarak bilinen ilki hızlı yayılır ama genellikle az zarar verir; daha yavaş olan S dalgaları ise çok daha güçlü bir sarsıntı yaratır. Algılayıcılar ilkini saptayarak ikincisi ulaşmadan birkaç saniye önce alarm verebilir. Bu süre kısa da olsa trenleri durdurmaya ve gazı kesmeye yetebilir.",
      keywords: [["early warning system","erken uyarı sistemi"],["detect","saptamak"],["the former ... the latter","birincisi ... ikincisi"],["interval","ara, süre"]],
      tip: "'The first / the former / one of these' gibi sözler, boşlukta bir sınıflandırma yapıldığını gösterir."
    },
    {
      id: "ex05-ir-1",
      exam: "ex05",
      type: "irrelevant",
      topic: "irrelevant",
      level: 1,
      stem: "(I) Sign languages are complete natural languages rather than simplified versions of spoken ones. (II) They have grammars of their own, in which handshape, movement and facial expression all carry meaning. (III) Hearing aids have become much smaller and more comfortable over the past two decades. (IV) They also differ from country to country: users of British and American Sign Language, for example, cannot easily understand each other. (V) Moreover, like spoken languages, they change over time and develop regional varieties.",
      options: ["I","II","III","IV","V"],
      answer: 2,
      why: "Paragraf işaret dillerinin gerçek birer dil olduğunu gösteren özellikleri sıralıyor. (III) ise işitme cihazlarının gelişiminden, yani bir teknolojiden söz ediyor; ayrıca (IV)'teki 'They' işitme cihazlarına bağlanamaz.",
      wrong: [
        "Konu cümlesidir: işaret dillerinin tam birer doğal dil olduğunu söyler.",
        "İlk cümleyi destekler: kendi dil bilgileri vardır.",
        "",
        "'They also' ile işaret dillerinin bir başka dil özelliğini ekler: ülkeden ülkeye değişmeleri.",
        "'Moreover' ile zaman içinde değişme özelliğini ekler."
      ],
      tr: "(I) İşaret dilleri, konuşma dillerinin basitleştirilmiş biçimleri değil, eksiksiz doğal dillerdir. (II) El biçiminin, hareketin ve yüz ifadesinin anlam taşıdığı kendi dil bilgileri vardır. (III) İşitme cihazları son yirmi yılda çok daha küçük ve rahat hâle geldi. (IV) Ayrıca ülkeden ülkeye değişirler: örneğin İngiliz ve Amerikan İşaret Dili kullananlar birbirini kolayca anlayamaz. (V) Üstelik konuşma dilleri gibi zamanla değişir ve bölgesel türler geliştirirler.",
      keywords: [["sign language","işaret dili"],["facial expression","yüz ifadesi"],["hearing aid","işitme cihazı"],["variety","(dil) türü"]],
      tip: "Zamir zincirini izle: 'They' hep aynı konuyu gösteriyorsa, zinciri kıran cümle akışı bozuyordur."
    },
    {
      id: "ex05-ir-2",
      exam: "ex05",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) Cork comes from the bark of the cork oak, a tree that grows mainly around the western Mediterranean. (II) Harvesting it does not involve felling the tree, whose outer bark slowly grows back. (III) Skilled workers remove the bark by hand roughly every nine years, and a single oak may be harvested for well over a century. (IV) Portugal, the leading producer, has also become a popular destination for surfers. (V) For these reasons, cork is regarded as one of the most sustainable natural materials in commercial use.",
      options: ["I","II","III","IV","V"],
      answer: 3,
      why: "Paragraf mantarın nasıl elde edildiğini ve neden sürdürülebilir sayıldığını anlatıyor. (IV) Portekiz'in sörf turizmine geçiyor; (V)'teki 'For these reasons' da bu bilgiye değil, (II) ve (III)'e dayanır.",
      wrong: [
        "Konuyu tanıtır: mantarın ne olduğu ve nereden geldiği.",
        "Ağacın kesilmediğini, kabuğun yenilendiğini söyler; sürdürülebilirliğin ilk gerekçesidir.",
        "Hasadın aralıklarla ve uzun yıllar yapıldığını ekler; ikinci gerekçedir.",
        "",
        "'For these reasons' ile (II) ve (III)'teki gerekçelerden sonuç çıkarır."
      ],
      tr: "(I) Mantar, çoğunlukla Batı Akdeniz çevresinde yetişen mantar meşesinin kabuğundan elde edilir. (II) Hasat için ağacın kesilmesi gerekmez; dış kabuk yavaş yavaş yeniden oluşur. (III) Usta işçiler kabuğu yaklaşık dokuz yılda bir elle soyar ve tek bir meşeden bir yüzyılı çok aşan bir süre boyunca ürün alınabilir. (IV) Önde gelen üretici Portekiz, sörfçüler için de gözde bir yer hâline geldi. (V) Bu nedenlerle mantar, ticari kullanımdaki en sürdürülebilir doğal malzemelerden biri sayılır.",
      keywords: [["cork","mantar (malzeme)"],["bark","ağaç kabuğu"],["fell","(ağaç) kesmek"],["sustainable","sürdürülebilir"]],
      tip: "'For these reasons' gibi sonuç ifadelerinden hemen önceki cümle gerçekten bir gerekçe mi, sor."
    },
    {
      id: "ex05-ir-3",
      exam: "ex05",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) Moral hazard arises when people take greater risks because someone else will bear the cost. (II) Large insurance companies employ thousands of people and spend heavily on television advertising. (III) Someone whose bicycle is fully insured, for example, may be less careful about locking it. (IV) Insurers try to discourage such behaviour by making customers pay part of any loss themselves. (V) The same concept is used in debates about banks, which may lend recklessly if they expect to be rescued by the state.",
      options: ["I","II","III","IV","V"],
      answer: 1,
      why: "Paragraf 'ahlaki tehlike' kavramını tanımlayıp örnekliyor. (II) sigorta şirketlerinin çalışan sayısı ve reklam harcamalarıyla ilgilidir; ayrıca (I)'deki tanım ile (III)'teki 'for example' arasına girip bağı koparır.",
      wrong: [
        "Konu cümlesidir: ahlaki tehlike kavramını tanımlar.",
        "",
        "'For example' ile (I)'deki tanımı örneklendirir.",
        "'Such behaviour' ile (III)'teki dikkatsizliğe bağlanır ve alınan önlemi açıklar.",
        "Kavramı bankacılık alanına genişletir."
      ],
      tr: "(I) Ahlaki tehlike, maliyeti başkası üstleneceği için insanların daha büyük riskler almasıyla ortaya çıkar. (II) Büyük sigorta şirketleri binlerce kişi çalıştırır ve televizyon reklamlarına büyük paralar harcar. (III) Örneğin bisikleti tam sigortalı olan biri onu kilitleme konusunda daha az dikkatli olabilir. (IV) Sigortacılar, müşterilerin her zararın bir kısmını kendilerinin ödemesini sağlayarak bu tür davranışları caydırmaya çalışır. (V) Aynı kavram, devletin kendilerini kurtaracağını beklerlerse pervasızca kredi verebilecek bankalar hakkındaki tartışmalarda da kullanılır.",
      keywords: [["moral hazard","ahlaki tehlike"],["bear the cost","maliyeti üstlenmek"],["discourage","caydırmak"],["recklessly","pervasızca"]],
      tip: "Tanım + 'for example' çiftinin arasına giren cümleden kuşkulan."
    },
    {
      id: "ex05-ir-4",
      exam: "ex05",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) Among the objects recovered from an ancient shipwreck near the Greek island of Antikythera in 1901 was a corroded lump of bronze. (II) X-ray studies later revealed that it contained at least thirty interlocking gears. (III) Turned by hand, the device showed the positions of the Sun and the Moon and could be used to predict eclipses. (IV) No machine of comparable complexity is known from the following thousand years. (V) Sponge diving remains a source of income for families on several Greek islands.",
      options: ["I","II","III","IV","V"],
      answer: 4,
      why: "Paragraf Antikythera düzeneğinin bulunuşunu, yapısını, işlevini ve benzersizliğini anlatıyor. (V) Yunan adalarındaki sünger dalgıçlığının bugünkü ekonomik yerine geçiyor; aygıtla ilgisi yok.",
      wrong: [
        "Paragrafın konusu olan nesneyi tanıtır.",
        "'It' ile bronz parçaya bağlanır ve içindeki dişlileri açıklar.",
        "'The device' ile aygıtın işlevini anlatır.",
        "Aygıtın ne kadar olağanüstü olduğunu vurgular; aynı konuyu sürdürür.",
        ""
      ],
      tr: "(I) 1901'de Yunan adası Antikythera yakınlarındaki eski bir gemi enkazından çıkarılan nesneler arasında aşınmış bir bronz parça vardı. (II) Daha sonra yapılan röntgen çalışmaları, içinde birbirine geçen en az otuz dişli bulunduğunu ortaya çıkardı. (III) Elle çevrilen aygıt Güneş'in ve Ay'ın konumlarını gösteriyordu ve tutulmaları tahmin etmek için kullanılabiliyordu. (IV) Bunu izleyen bin yıldan benzer karmaşıklıkta bir makine bilinmemektedir. (V) Sünger dalgıçlığı, birkaç Yunan adasındaki aileler için gelir kaynağı olmayı sürdürüyor.",
      keywords: [["shipwreck","gemi enkazı"],["corroded","aşınmış, korozyona uğramış"],["gear","dişli"],["eclipse","(Güneş/Ay) tutulması"]],
      tip: "Bozan cümle yer adı gibi bir ortak sözcükle (Greek island) bağlantılıymış izlenimi verebilir; işleve bak."
    },
    {
      id: "ex05-ir-5",
      exam: "ex05",
      type: "irrelevant",
      topic: "irrelevant",
      level: 3,
      stem: "(I) Birds living in cities often sing at a higher pitch than members of the same species in the countryside. (II) The most likely reason is traffic noise, whose low frequencies would otherwise drown out part of their song. (III) Some urban birds avoid the problem in another way, by singing at night, when the streets are quieter. (IV) Certain species find their way during migration by sensing the Earth's magnetic field. (V) Such adjustments may have a price, however, since females of some species seem to prefer lower-pitched songs.",
      options: ["I","II","III","IV","V"],
      answer: 3,
      why: "Paragraf şehir gürültüsünün kuşların ötüşünü nasıl değiştirdiğini anlatıyor. (IV) göçte manyetik alanla yön bulmaya geçiyor; (V)'teki 'Such adjustments' da yön bulmaya değil, ötüş değişikliklerine gönderme yapar.",
      wrong: [
        "Konu cümlesidir: şehir kuşları daha tiz öter.",
        "Bu farkın nedenini açıklar: trafik gürültüsü.",
        "'The problem' ile gürültüye bağlanır ve ikinci bir uyum yolunu verir.",
        "",
        "'Such adjustments' ile (I) ve (III)'teki ötüş değişikliklerine bağlanır ve bedelini anlatır."
      ],
      tr: "(I) Şehirlerde yaşayan kuşlar genellikle kırsaldaki aynı türden kuşlara göre daha tiz öter. (II) En olası neden, düşük frekansları aksi takdirde ötüşün bir bölümünü bastıracak olan trafik gürültüsüdür. (III) Bazı şehir kuşları ise sorundan başka bir yolla, sokakların daha sessiz olduğu geceleri öterek kaçınır. (IV) Bazı türler göç sırasında yollarını Dünya'nın manyetik alanını algılayarak bulur. (V) Ancak bu tür uyarlamaların bir bedeli olabilir; çünkü bazı türlerin dişileri daha pes ötüşleri tercih ediyor gibi görünmektedir.",
      keywords: [["pitch","ses perdesi"],["drown out","(sesi) bastırmak"],["adjustment","uyarlama, uyum"],["migration","göç"]],
      tip: "Bozan cümle aynı canlıyı anlatsa bile paragrafın sorusuna (gürültü ve ötüş) hizmet etmiyorsa dışarıda kalır."
    }
  ]);
  D.passages = (D.passages || []).concat([
    {
      id: "ex05-cl-1",
      exam: "ex05",
      type: "cloze",
      topic: "cloze",
      level: 2,
      title: "Keeping Food Edible",
      field: "tarih / gıda bilimi",
      text: "Long before the causes of decay were understood, people had found ways of keeping food edible for months. Drying, salting and smoking all rest on much the same principle: they deprive microorganisms (1)---- the water they need in order to grow. In the early nineteenth century, the French confectioner Nicolas Appert showed that food sealed in glass jars and heated in boiling water could be stored for long periods. (2)----, he was unable to explain why his method worked; a convincing explanation had to wait until Louis Pasteur (3)---- the role of microbes half a century later. Refrigeration brought about a further revolution, (4)---- fresh meat to be shipped across entire oceans. Yet cold does not kill most bacteria but merely slows them down, which is why even chilled food has a limited shelf (5)----.",
      tr: "Çürümenin nedenleri anlaşılmadan çok önce insanlar yiyecekleri aylarca yenebilir durumda tutmanın yollarını bulmuştu. Kurutma, tuzlama ve tütsüleme büyük ölçüde aynı ilkeye dayanır: mikroorganizmaları, çoğalmak için ihtiyaç duydukları sudan yoksun bırakırlar. On dokuzuncu yüzyılın başlarında Fransız şekerlemeci Nicolas Appert, cam kavanozlara kapatılıp kaynar suda ısıtılan yiyeceklerin uzun süre saklanabildiğini gösterdi. Ancak yönteminin neden işe yaradığını açıklayamadı; ikna edici bir açıklama için, Louis Pasteur'ün yarım yüzyıl sonra mikropların rolünü ortaya koymasını beklemek gerekti. Soğutma, taze etin okyanuslar aşırı taşınmasına olanak vererek yeni bir devrim yarattı. Ne var ki soğuk, bakterilerin çoğunu öldürmez, yalnızca yavaşlatır; soğutulmuş yiyeceklerin bile raf ömrünün sınırlı olmasının nedeni budur.",
      glossary: [["decay","çürüme, bozulma"],["edible","yenebilir"],["principle","ilke"],["seal","hava almayacak biçimde kapatmak"],["store","saklamak"],["refrigeration","soğutma"],["ship","(yük) taşımak, sevk etmek"],["shelf life","raf ömrü"]],
      questions: [
        {
          id: "ex05-cl-1-1",
          type: "cloze",
          topic: "prepositions",
          level: 2,
          stem: "(1)",
          options: ["with","for","from","to","of"],
          answer: 4,
          why: "Fiil kalıbı: 'deprive somebody/something of something' (birini bir şeyden yoksun bırakmak).",
          wrong: [
            "'Provide/supply with' kalıbına aittir ve sağlamak anlamı verir; tam tersi bir ilişki.",
            "'Deprive sb for' kullanılmaz; 'for' yoksun bırakılan şeyi göstermez.",
            "'Prevent/protect from' ile karıştırılır; 'deprive' bu edatı almaz.",
            "'Deprive sb to' diye bir kalıp yoktur.",
            ""
          ],
          tr: "Mikroorganizmaları, çoğalmak için ihtiyaç duydukları sudan yoksun bırakırlar.",
          keywords: [["deprive of","-den yoksun bırakmak"],["microorganism","mikroorganizma"]],
          tip: "Deprive of, rob of, rid of, clear of: 'ayırma' bildiren bu fiiller 'of' alır."
        },
        {
          id: "ex05-cl-1-2",
          type: "cloze",
          topic: "conjunctions",
          level: 1,
          stem: "(2)",
          options: ["Therefore","However","Similarly","Otherwise","For instance"],
          answer: 1,
          why: "Appert yöntemin işe yaradığını gösterdi, ama nedenini açıklayamadı. Başarı ile bilgisizlik arasındaki karşıtlık 'However' ister.",
          wrong: [
            "Sonuç bildirir; yöntemin işe yaraması, nedenini açıklayamamasına yol açmaz.",
            "",
            "Benzerlik bildirir; iki cümle arasında karşıtlık vardır.",
            "'Aksi takdirde' demektir; burada bir koşul yoktur.",
            "Örnek verir; açıklayamaması önceki cümlenin bir örneği değildir."
          ],
          tr: "Ancak yönteminin neden işe yaradığını açıklayamadı.",
          keywords: [["be unable to","-ememek"],["explain","açıklamak"]],
          tip: "Boşluğun iki yanını tek sözcükle özetle: 'başardı' / 'açıklayamadı' → zıtlık."
        },
        {
          id: "ex05-cl-1-3",
          type: "cloze",
          topic: "tenses",
          level: 2,
          stem: "(3)",
          options: ["has demonstrated","will demonstrate","demonstrates","demonstrated","was demonstrated"],
          answer: 3,
          why: "Ana cümle geçmişte (had to wait) ve 'half a century later' geçmişte bir noktayı gösteriyor. 'Until' cümleciğinde etken simple past gerekir.",
          wrong: [
            "Olay on dokuzuncu yüzyılda bitmiştir; present perfect kullanılamaz.",
            "Zaman cümleciğinde 'will' kullanılmaz; olay da geçmiştedir.",
            "Simple present, 'had to wait' ile zaman uyumunu bozar.",
            "",
            "Edilgendir; Pasteur ortaya konan değil, ortaya koyandır ve arkada nesne vardır."
          ],
          tr: "İkna edici bir açıklama için, Louis Pasteur'ün yarım yüzyıl sonra mikropların rolünü ortaya koymasını beklemek gerekti.",
          keywords: [["demonstrate","göstermek, ortaya koymak"],["half a century later","yarım yüzyıl sonra"]],
          tip: "Until/when/after cümleciklerinde önce ana fiilin zamanına, sonra arkadaki nesneye (etken/edilgen) bak."
        },
        {
          id: "ex05-cl-1-4",
          type: "cloze",
          topic: "participles",
          level: 2,
          stem: "(4)",
          options: ["to be allowed","allowed","allowing","allows","having been allowed"],
          answer: 2,
          why: "Virgülden sonra ana cümlenin sonucunu bildiren etken participle gerekir: '..., allowing X to be shipped' (= which allowed).",
          wrong: [
            "Edilgen infinitive'dir; hem amaç bildirir hem de nesne alamaz.",
            "Past participle edilgen anlam verir; arkadaki nesne (fresh meat) etken yapı gerektirir.",
            "",
            "Çekimli fiildir; virgülden sonra öznesiz ve bağlaçsız kullanılamaz.",
            "Edilgen perfect participle'dır; soğutma izin verilen değil, olanak tanıyandır."
          ],
          tr: "Soğutma, taze etin okyanuslar aşırı taşınmasına olanak vererek yeni bir devrim yarattı.",
          keywords: [["allow sth to be done","bir şeyin yapılmasına olanak vermek"],["bring about","yol açmak, yaratmak"]],
          tip: "Cümle + virgül + V-ing, çoğu zaman 'bu da ... sağladı' anlamında sonuç bildirir."
        },
        {
          id: "ex05-cl-1-5",
          type: "cloze",
          topic: "collocations",
          level: 1,
          stem: "(5)",
          options: ["life","age","duration","span","period"],
          answer: 0,
          why: "Yerleşik birleşim 'shelf life' (raf ömrü) ifadesidir. Bakteriler ölmeyip yavaşladığı için bu ömür sınırlıdır.",
          wrong: [
            "",
            "'Yaş' demektir; 'shelf' ile raf ömrü anlamında birleşmez.",
            "'Süre' demektir; 'shelf' ile bir birleşim oluşturmaz.",
            "'Life span' ya da 'attention span' denir; 'shelf span' diye bir birleşim yoktur.",
            "'Süre' anlamı yakın görünür ama yerleşik birleşim 'shelf period' değildir."
          ],
          tr: "Soğutulmuş yiyeceklerin bile raf ömrünün sınırlı olmasının nedeni budur.",
          keywords: [["shelf life","raf ömrü"],["chilled","soğutulmuş"]],
          tip: "Yakın anlamlı isimler arasında karar verirken yanındaki sözcükle kurduğu yerleşik birleşimi düşün."
        }
      ]
    },
    {
      id: "ex05-cl-2",
      exam: "ex05",
      type: "cloze",
      topic: "cloze",
      level: 2,
      title: "Rivers of Ice",
      field: "çevre / coğrafya",
      text: "Although glaciers look motionless, they are in fact rivers of ice that creep downhill (1)---- their own weight. As they advance, they (2)---- the rock beneath them, creating deep valleys and leaving behind ridges of debris known as moraines. Since the middle of the nineteenth century, most of the world's glaciers (3)----, and in recent decades the pace of loss has increased sharply. This matters not only because melting ice raises sea levels, (4)---- because many millions of people rely on meltwater for drinking, farming and electricity. At first, faster melting may actually swell the rivers that glaciers feed. Once the ice has shrunk beyond a certain point, however, the supply inevitably begins to (5)----, often in the very season when it is needed most.",
      tr: "Buzullar hareketsiz görünse de aslında kendi ağırlıkları altında yavaşça yokuş aşağı süzülen buz nehirleridir. İlerlerken altlarındaki kayayı aşındırır, derin vadiler oluşturur ve arkalarında moren olarak bilinen döküntü sırtları bırakırlar. On dokuzuncu yüzyılın ortasından bu yana dünyadaki buzulların çoğu küçülmektedir ve son onyıllarda kaybın hızı keskin biçimde artmıştır. Bu, yalnızca eriyen buz deniz seviyesini yükselttiği için değil, milyonlarca insan içme suyu, tarım ve elektrik için erime suyuna bel bağladığı için de önemlidir. Daha hızlı erime, başlangıçta buzulların beslediği nehirleri gerçekten de kabartabilir. Ancak buz belli bir noktanın ötesinde küçüldüğünde su miktarı kaçınılmaz olarak azalmaya başlar; üstelik çoğu zaman tam da en çok gereksinim duyulan mevsimde.",
      glossary: [["glacier","buzul"],["motionless","hareketsiz"],["creep","yavaşça ilerlemek, süzülmek"],["debris","döküntü, moloz"],["moraine","moren, buzultaş"],["meltwater","erime suyu"],["swell","kabartmak, artırmak"],["inevitably","kaçınılmaz olarak"]],
      questions: [
        {
          id: "ex05-cl-2-1",
          type: "cloze",
          topic: "prepositions",
          level: 2,
          stem: "(1)",
          options: ["towards","among","beyond","under","against"],
          answer: 3,
          why: "'Under its own weight' kalıbı 'kendi ağırlığının etkisiyle' demektir; buzulu yokuş aşağı iten kuvvet budur.",
          wrong: [
            "'-e doğru' yön bildirir; ağırlık varılacak bir yer değildir.",
            "'Arasında' demektir ve çoğul/topluluk ister; ağırlık içinde bulunulan bir grup değildir.",
            "'-in ötesinde' demektir; hareketin nedenini göstermez.",
            "",
            "'-e karşı' demektir; buzul kendi ağırlığına karşı değil, onun etkisiyle hareket eder."
          ],
          tr: "Aslında kendi ağırlıkları altında yavaşça yokuş aşağı süzülen buz nehirleridir.",
          keywords: [["under its own weight","kendi ağırlığı altında"],["downhill","yokuş aşağı"]],
          tip: "Under yalnızca yer bildirmez: under pressure, under the influence, under its own weight kalıplarında 'etkisiyle' demektir."
        },
        {
          id: "ex05-cl-2-2",
          type: "cloze",
          topic: "academic_vocab",
          level: 2,
          stem: "(2)",
          options: ["imitate","inhabit","restore","absorb","erode"],
          answer: 4,
          why: "Sonuç olarak derin vadiler oluşuyor ve döküntü kalıyor; bu, alttaki kayanın aşındırılmasıyla (erode) olur.",
          wrong: [
            "'Taklit etmek' demektir; cansız bir buz kütlesi için anlamsızdır.",
            "'İçinde yaşamak' demektir; canlı bir özne ister.",
            "'Onarmak, eski hâline getirmek' demektir; derin vadilerin oluşmasını açıklamaz.",
            "'Emmek' demektir; buz kayayı emmez.",
            ""
          ],
          tr: "İlerlerken altlarındaki kayayı aşındırır, derin vadiler oluşturur ve arkalarında döküntü sırtları bırakırlar.",
          keywords: [["erode","aşındırmak"],["advance","ilerlemek"]],
          tip: "Boşluktan sonraki '..., creating/leaving' yapıları fiilin sonucunu verir; sonuçtan fiile git."
        },
        {
          id: "ex05-cl-2-3",
          type: "cloze",
          topic: "tenses",
          level: 2,
          stem: "(3)",
          options: ["are being shrunk","had been shrinking","have been shrinking","will have shrunk","were shrinking"],
          answer: 2,
          why: "'Since + geçmiş nokta' geçmişte başlayıp süren bir süreç bildirir ve present perfect (continuous) ister; 'has increased' de bunu destekler.",
          wrong: [
            "Edilgen ve şimdiki zamandır; 'since' ile süren süreç perfect ister.",
            "Past perfect geçmişteki başka bir andan öncesini anlatır; ardından gelen 'has increased' ise bugüne bağlıdır.",
            "",
            "Gelecekte tamamlanacak bir eylemi anlatır; 'since the nineteenth century' ile uyuşmaz.",
            "Past continuous, 'since' ile bugüne uzanan süreci anlatamaz."
          ],
          tr: "On dokuzuncu yüzyılın ortasından bu yana dünyadaki buzulların çoğu küçülmektedir.",
          keywords: [["shrink","küçülmek"],["pace","hız, tempo"]],
          tip: "Since + geçmiş nokta → have/has V3 ya da have/has been V-ing."
        },
        {
          id: "ex05-cl-2-4",
          type: "cloze",
          topic: "conjunctions",
          level: 1,
          stem: "(4)",
          options: ["but also","and so","or else","rather than","as well"],
          answer: 0,
          why: "'Not only because ... but also because ...' ikili bağlacı iki nedeni birbirine ekler.",
          wrong: [
            "",
            "'Ve bu yüzden' demektir; ikinci 'because' ile birlikte sonuç bağlacı kullanılamaz.",
            "'Yoksa, aksi hâlde' demektir; 'not only' ile eşleşmez.",
            "'-den ziyade' demektir; ikinci nedeni dışlar, oysa 'not only' ekleme bekler.",
            "'Ayrıca' demektir ve cümlenin sonunda durur; iki nedeni bu konumda bağlayamaz."
          ],
          tr: "Bu, yalnızca eriyen buz deniz seviyesini yükselttiği için değil, milyonlarca insan erime suyuna bel bağladığı için de önemlidir.",
          keywords: [["not only ... but also","yalnızca ... değil, ... de"],["sea level","deniz seviyesi"]],
          tip: "'Not only' gördüğünde eşini (but also) ara; both ... and, either ... or için de aynı yöntemi uygula."
        },
        {
          id: "ex05-cl-2-5",
          type: "cloze",
          topic: "academic_vocab",
          level: 3,
          stem: "(5)",
          options: ["emerge","dwindle","accumulate","surge","overlap"],
          answer: 1,
          why: "'At first ... may swell' ile 'however' arasındaki karşıtlık bir azalma gerektirir: buz küçüldükçe su giderek azalır (dwindle).",
          wrong: [
            "'Ortaya çıkmak' demektir; kaynak zaten vardı, buz küçülünce tükeniyor.",
            "",
            "'Birikmek' demektir; küçülen buzul daha az su verir.",
            "'Aniden yükselmek' demektir; 'however' öncesindeki artışın tersi beklenir.",
            "'Örtüşmek' demektir; bir su kaynağının miktarını anlatmaz."
          ],
          tr: "Ancak buz belli bir noktanın ötesinde küçüldüğünde su miktarı kaçınılmaz olarak azalmaya başlar.",
          keywords: [["dwindle","giderek azalmak"],["supply","(sağlanan) miktar, kaynak"]],
          tip: "'At first ... however' iskeleti, ikinci kısımda birincinin tersini arattırır."
        }
      ]
    },
    {
      id: "ex05-rd-1",
      exam: "ex05",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "A Mind with Eight Arms",
      field: "biyoloji",
      text: "When scientists look for intelligence in animals, they usually turn to species that resemble us in some respect: apes, which live in complex groups, or dolphins, which spend years raising their young. The octopus fits neither description. Most species live alone, receive no care after hatching and die within a year or two. Yet in captivity octopuses have learned to open jars, find their way through mazes and tell one human keeper from another, while in Indonesia some have been filmed carrying coconut shells across the seabed and later assembling them into a shelter.\nWhat makes these abilities especially intriguing is the nervous system behind them. Around two-thirds of an octopus's 500 million neurons lie not in its brain but in its arms, each of which can taste, touch and carry out certain movements with little instruction from the centre. The animal thus resembles a company whose branches take everyday decisions without consulting head office.\nSince the last common ancestor of humans and octopuses, probably a simple worm-like creature, lived more than 500 million years ago, the two kinds of mind must have evolved almost entirely independently. This does not mean that octopuses think as we do, and tales of their cunning, many of which rest on single observations, should be treated with caution. Even so, they offer something that no ape can: evidence that complex behaviour may be reached by more than one evolutionary route.",
      tr: "Bilim insanları hayvanlarda zekâ ararken genellikle bize bir bakımdan benzeyen türlere yönelir: karmaşık gruplar hâlinde yaşayan insansı maymunlara ya da yavrularını büyütmek için yıllar harcayan yunuslara. Ahtapot bu iki tanıma da uymaz. Türlerin çoğu yalnız yaşar, yumurtadan çıktıktan sonra hiç bakım görmez ve bir iki yıl içinde ölür. Yine de tutsaklık altında ahtapotlar kavanoz açmayı, labirentlerde yol bulmayı ve bakıcıları birbirinden ayırt etmeyi öğrenmiştir; Endonezya'da ise bazıları, hindistan cevizi kabuklarını deniz tabanında taşıyıp daha sonra bunlardan bir barınak kurarken görüntülenmiştir.\nBu yetenekleri özellikle merak uyandırıcı kılan, arkalarındaki sinir sistemidir. Bir ahtapotun 500 milyon nöronunun yaklaşık üçte ikisi beyninde değil kollarındadır; kolların her biri merkezden çok az talimatla tat alabilir, dokunabilir ve belirli hareketleri yapabilir. Dolayısıyla hayvan, şubeleri genel merkeze danışmadan günlük kararlar alan bir şirkete benzer.\nİnsanlarla ahtapotların son ortak atası, muhtemelen solucan benzeri basit bir canlı, 500 milyon yıldan daha uzun süre önce yaşadığından, bu iki zihin türü neredeyse tümüyle birbirinden bağımsız evrimleşmiş olmalıdır. Bu, ahtapotların bizim gibi düşündüğü anlamına gelmez ve kurnazlıklarına dair, çoğu tek bir gözleme dayanan öykülere temkinli yaklaşılmalıdır. Yine de ahtapotlar hiçbir maymunun sunamayacağı bir şey sunar: karmaşık davranışa birden fazla evrimsel yoldan ulaşılabileceğinin kanıtını.",
      glossary: [["resemble","benzemek"],["hatch","yumurtadan çıkmak"],["captivity","tutsaklık"],["maze","labirent"],["intriguing","merak uyandırıcı"],["common ancestor","ortak ata"],["cunning","kurnazlık"],["evolve","evrimleşmek"]],
      questions: [
        {
          id: "ex05-rd-1-1",
          type: "reading",
          topic: "reading",
          level: 1,
          stem: "The author mentions apes and dolphins in the first paragraph in order to ----.",
          options: [
            "prove that raising young for several years is necessary for intelligence",
            "give examples of species that octopuses are able to imitate in captivity",
            "argue that social animals learn to solve problems faster than solitary ones",
            "suggest that scientists have overestimated the abilities of other mammals",
            "show how different octopuses are from animals usually considered intelligent"
          ],
          answer: 4,
          why: "Bu türler zekâ aranırken akla ilk gelen örnekler olarak veriliyor; hemen ardından 'The octopus fits neither description' denerek ahtapotun farkı vurgulanıyor.",
          wrong: [
            "Tam tersine, bakım görmeyen ahtapotun yetenekleri bu görüşü zayıflatıyor.",
            "Taklit etmekten hiç söz edilmiyor; ahtapotlar kavanoz açma ve yol bulma gibi şeyler öğreniyor.",
            "Metinde öğrenme hızına ilişkin bir karşılaştırma yok.",
            "Yazar maymun ve yunusların zekâsının abartıldığını ileri sürmüyor.",
            ""
          ],
          tr: "Yazar ilk paragrafta insansı maymunlardan ve yunuslardan ---- için söz eder. → ahtapotların genellikle zeki sayılan hayvanlardan ne kadar farklı olduğunu göstermek",
          keywords: [["fit a description","bir tanıma uymak"],["solitary","yalnız yaşayan"],["overestimate","abartmak, gözünde büyütmek"]],
          tip: "'In order to' sorularında örneğin kendisine değil, hemen arkasından gelen yargıya bak."
        },
        {
          id: "ex05-rd-1-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The comparison with a company in the second paragraph is used to illustrate ----.",
          options: [
            "the complete absence of any control by the brain",
            "the way in which octopuses cooperate with one another",
            "the considerable independence of the animal's arms",
            "the speed at which the brain sends orders to the arms",
            "the large number of neurons found in the brain"
          ],
          answer: 2,
          why: "Şubeler (branches) = kollar, genel merkez (head office) = beyin. Şubelerin danışmadan karar alması, kolların büyük ölçüde bağımsız hareket ettiğini anlatır.",
          wrong: [
            "Aşırı ifade: 'little instruction' az talimat demektir, hiç denetim olmadığı anlamına gelmez.",
            "Ahtapotların çoğunun yalnız yaşadığı belirtiliyor; iş birliği anlatılmıyor.",
            "",
            "Metin tersini söylüyor: kollar merkezden çok az talimat alır; hız hiç geçmiyor.",
            "Nöronların çoğu beyinde değil, kollardadır."
          ],
          tr: "İkinci paragraftaki şirket benzetmesi ---- anlatmak için kullanılmıştır. → hayvanın kollarının hatırı sayılır bağımsızlığını",
          keywords: [["illustrate","örnekle açıklamak"],["head office","genel merkez"],["consult","danışmak"]],
          tip: "Benzetme sorularında her öğenin karşılığını eşleştir; 'little' ile 'no' farkına dikkat et."
        },
        {
          id: "ex05-rd-1-3",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "It can be inferred from the passage that the mental abilities of octopuses ----.",
          options: [
            "were not inherited from an ancestor they share with humans",
            "depend mainly on what they are taught by their parents",
            "developed much earlier than those of any other animal species",
            "are found only in individuals that have been kept in captivity",
            "work in exactly the same way as those of human beings"
          ],
          answer: 0,
          why: "Son ortak ata solucan benzeri basit bir canlıydı ve iki zihin neredeyse tümüyle bağımsız evrimleşti; demek ki bu yetenekler ortak atadan miras kalmamıştır.",
          wrong: [
            "",
            "Yumurtadan çıktıktan sonra hiç bakım görmedikleri söyleniyor.",
            "Metinde hangi türün önce geliştiğine dair bir sıralama yok.",
            "Endonezya'da doğada görüntülenen örnek bununla çelişir.",
            "Metin ahtapotların bizim gibi düşündüğü anlamının çıkarılamayacağını açıkça belirtiyor."
          ],
          tr: "Parçadan, ahtapotların zihinsel yeteneklerinin ---- çıkarılabilir. → insanlarla paylaştıkları bir atadan miras kalmadığı",
          keywords: [["inherit","miras almak"],["ancestor","ata"],["independently","bağımsız olarak"]],
          tip: "Çıkarım sorusunda iki bilgiyi birleştir: 'basit ortak ata' + 'bağımsız evrim' → miras değil."
        },
        {
          id: "ex05-rd-1-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "Which of the following best describes the author's attitude towards stories about clever octopuses?",
          options: [
            "Indifferent, because the topic has little to offer research on evolution",
            "Wary of their reliability, yet convinced that the animal is of scientific value",
            "Dismissive, since such stories have repeatedly been shown to be invented",
            "Hopeful that they will persuade people to protect the species more effectively",
            "Enthusiastic, as they prove that octopuses are more intelligent than apes"
          ],
          answer: 1,
          why: "'Should be treated with caution' öykülere karşı temkini, 'Even so, they offer something that no ape can' ise bilimsel değere duyulan inancı gösterir.",
          wrong: [
            "Son cümle tersini söylüyor: ahtapotlar evrim hakkında benzersiz bir kanıt sunar.",
            "",
            "Öykülerin uydurma olduğu söylenmiyor; yalnızca çoğunun tek gözleme dayandığı belirtiliyor.",
            "Türün korunması metinde hiç geçmiyor.",
            "Ahtapotların maymunlardan zeki olduğu ileri sürülmüyor; öykülere de temkinle yaklaşılıyor."
          ],
          tr: "Aşağıdakilerden hangisi yazarın zeki ahtapotlarla ilgili öykülere yönelik tutumunu en iyi betimler? → Güvenilirlikleri konusunda temkinli, ama hayvanın bilimsel değer taşıdığına ikna olmuş",
          keywords: [["wary of","-e karşı temkinli"],["dismissive","küçümseyen"],["indifferent","ilgisiz"],["reliability","güvenilirlik"]],
          tip: "Tutum sorusunda 'even so / however' öncesini ve sonrasını birlikte karşılayan seçeneği ara."
        }
      ]
    },
    {
      id: "ex05-rd-2",
      exam: "ex05",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "Growing Older, Not Poorer",
      field: "sosyal bilimler / demografi",
      text: "In much of the world, people are living longer and having fewer children. In Japan, nearly three in ten people are already over 65, and many European countries are moving in the same direction. Commentators often present this shift as a disaster in slow motion: a shrinking workforce, they warn, will have to support ever more pensioners, and health budgets will collapse under the strain.\nBehind such fears usually lies the 'old-age dependency ratio', which compares the number of people over 65 with the number of those of working age. As a measure, it is convenient but crude. It assumes that everyone stops contributing on their sixty-fifth birthday and that everyone younger has a job. In reality, many older people continue to work, pay taxes or look after grandchildren, while millions of younger adults are studying or unemployed. Nor does a given age mean what it once did: in many countries, a seventy-year-old today is, on average, healthier than one two generations ago.\nNone of this implies that governments can afford to do nothing. Pension systems designed when few people survived long into retirement need to be adjusted, and the demand for long-term care will undoubtedly grow. But the size of the burden also depends on choices that societies are free to make: how long people are encouraged to work, how many women and immigrants have access to employment, and whether illness is prevented rather than merely treated. Demography, in other words, sets the stage; it does not write the play.",
      tr: "Dünyanın büyük bölümünde insanlar daha uzun yaşıyor ve daha az çocuk sahibi oluyor. Japonya'da her on kişiden neredeyse üçü şimdiden 65 yaşın üzerinde ve birçok Avrupa ülkesi de aynı yönde ilerliyor. Yorumcular bu değişimi çoğu zaman ağır çekimde bir felaket olarak sunuyor: küçülen iş gücünün giderek daha fazla emekliye bakmak zorunda kalacağı ve sağlık bütçelerinin bu yük altında çökeceği uyarısında bulunuyorlar.\nBu tür korkuların arkasında genellikle, 65 yaş üstündeki kişi sayısını çalışma çağındakilerin sayısıyla karşılaştıran 'yaşlı bağımlılık oranı' yatar. Bir ölçüt olarak kullanışlı ama kabadır. Herkesin altmış beşinci doğum gününde katkıda bulunmayı bıraktığını ve daha genç olan herkesin bir işi olduğunu varsayar. Gerçekte ise birçok yaşlı çalışmayı, vergi ödemeyi ya da torunlarına bakmayı sürdürürken milyonlarca genç yetişkin öğrenim görmekte ya da işsizdir. Üstelik belli bir yaş artık eskiden taşıdığı anlamı taşımıyor: birçok ülkede bugün yetmiş yaşındaki biri, ortalama olarak, iki kuşak önceki yaşıtından daha sağlıklıdır.\nBunların hiçbiri hükümetlerin hiçbir şey yapmama lüksü olduğu anlamına gelmez. Pek az kişinin emeklilikte uzun süre yaşadığı dönemde tasarlanan emeklilik sistemlerinin uyarlanması gerekir ve uzun süreli bakıma olan talep kuşkusuz artacaktır. Ancak yükün büyüklüğü, toplumların özgürce yapabileceği tercihlere de bağlıdır: insanların ne kadar süre çalışmaya teşvik edildiğine, kaç kadının ve göçmenin istihdama erişebildiğine ve hastalıkların yalnızca tedavi edilmek yerine önlenip önlenmediğine. Başka bir deyişle demografi sahneyi kurar; oyunu yazmaz.",
      glossary: [["workforce","iş gücü"],["pensioner","emekli"],["strain","yük, baskı"],["dependency ratio","bağımlılık oranı"],["crude","kaba, yüzeysel"],["adjust","uyarlamak, ayarlamak"],["burden","yük"],["demography","demografi, nüfus bilimi"]],
      questions: [
        {
          id: "ex05-rd-2-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The main purpose of the passage is to ----.",
          options: [
            "persuade governments to abandon their existing pension systems",
            "warn that health budgets are certain to collapse in ageing societies",
            "explain why people in Japan live longer than those living in Europe",
            "argue that ageing is a real but manageable challenge",
            "describe how the old-age dependency ratio is calculated in detail"
          ],
          answer: 3,
          why: "İlk paragraf felaket söylemini, ikincisi bu söylemin zayıf dayanağını, üçüncüsü ise sorunun gerçek ama tercihlere bağlı olduğunu anlatıyor. Bütünü kapsayan amaç budur.",
          wrong: [
            "Metin sistemlerin uyarlanması gerektiğini söylüyor, bırakılmasını değil.",
            "Bu, yazarın eleştirdiği yorumcuların görüşüdür; yazarın amacı değildir.",
            "Japonya yalnızca bir örnek; uzun yaşamanın nedenleri açıklanmıyor.",
            "",
            "Oran yalnızca ikinci paragrafta, eleştirilmek üzere geçiyor; çok dar kalır."
          ],
          tr: "Parçanın asıl amacı ----. → yaşlanmanın gerçek ama başa çıkılabilir bir sorun olduğunu savunmaktır",
          keywords: [["manageable","başa çıkılabilir"],["challenge","zorluk"],["persuade","ikna etmek"]],
          tip: "Yazarın aktardığı görüşle ('they warn') kendi görüşünü ayır; ana fikir ikincisidir."
        },
        {
          id: "ex05-rd-2-2",
          type: "reading",
          topic: "reading",
          level: 1,
          stem: "According to the passage, the old-age dependency ratio is an imperfect measure because it ----.",
          options: [
            "exaggerates the number of young adults who are unemployed",
            "ignores what many older people contribute to society",
            "is far too complicated for most governments to calculate",
            "leaves out everybody who is over the age of sixty-five",
            "was designed at a time when very few people had pensions"
          ],
          answer: 1,
          why: "Oran herkesin 65 yaşında katkıda bulunmayı bıraktığını varsayar; oysa pek çok yaşlı çalışır, vergi öder ya da torun bakar.",
          wrong: [
            "Oran gençlerin tümünü çalışıyor varsayar; işsizliği abartmaz, göz ardı eder.",
            "",
            "Metin tersine onu 'convenient' (kullanışlı) olarak niteliyor.",
            "Oran 65 yaş üstünü sayar; zaten onları çalışma çağındakilerle karşılaştırır.",
            "Eskiden tasarlandığı söylenen oran değil, emeklilik sistemleridir."
          ],
          tr: "Parçaya göre yaşlı bağımlılık oranı kusurlu bir ölçüttür, çünkü ----. → birçok yaşlının topluma yaptığı katkıyı göz ardı eder",
          keywords: [["imperfect","kusurlu"],["ignore","göz ardı etmek"],["contribute to","-e katkıda bulunmak"]],
          tip: "'Because' sorularında 'It assumes ... In reality ...' gibi eleştiri cümlelerini bul."
        },
        {
          id: "ex05-rd-2-3",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The word 'one' in the second paragraph refers to ----.",
          options: ["an average age","a young worker","a particular country","a seventy-year-old person","a generation"],
          answer: 3,
          why: "'A seventy-year-old today is ... healthier than one two generations ago': 'one', tekrar etmemek için 'a seventy-year-old' yerine geçer. Karşılaştırma bugünkü ile eskiden yaşamış yetmişlikler arasındadır.",
          wrong: [
            "'On average' ortalama olarak demektir; yaşın kendisi 'healthier' olamaz.",
            "Karşılaştırma aynı yaştaki iki kişi arasındadır; genç çalışanlar bu cümlede geçmiyor.",
            "'In many countries' yer bildirir; karşılaştırılan öğe ülkeler değildir.",
            "",
            "'Two generations ago' yalnızca zamanı bildirir; sağlıklı olan kuşak değil, kişidir."
          ],
          tr: "İkinci paragraftaki 'one' sözcüğü ---- gönderme yapar. → yetmiş yaşındaki bir kişiye",
          keywords: [["refer to","-e gönderme yapmak"],["generation","kuşak"]],
          tip: "'One' sayılabilir tekil bir ismin yerini tutar; 'than one' yapısında karşılaştırmanın ilk tarafına dön."
        },
        {
          id: "ex05-rd-2-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "With the final sentence of the passage, the author means that ----.",
          options: [
            "population trends create conditions, but policy largely decides the outcome",
            "predictions about the size of future populations have usually proved wrong",
            "experts in demography should play a much greater part in public debates",
            "societies will have to accept a lower standard of living as they grow older",
            "governments have no real influence over the way in which their populations age"
          ],
          answer: 0,
          why: "'Sets the stage' = koşulları hazırlar; 'does not write the play' = olacakları belirlemez. Önceki cümle de sonucun toplumların tercihlerine bağlı olduğunu söylüyor.",
          wrong: [
            "",
            "Nüfus tahminlerinin doğruluğu hiç tartışılmıyor.",
            "Benzetmede demografi bir uzmanlık alanı değil, koşulları belirleyen etkendir; böyle bir öneri yok.",
            "Yaşam düzeyinin düşeceği söylenmiyor; bu, eleştirilen karamsar görüşe yakındır.",
            "Metin sonucun toplumların tercihlerine bağlı olduğunu söylüyor; tam tersi."
          ],
          tr: "Yazar parçanın son cümlesiyle ---- demek istiyor. → nüfus eğilimlerinin koşulları yarattığını, ama sonucu büyük ölçüde politikaların belirlediğini",
          keywords: [["set the stage","zemin hazırlamak"],["outcome","sonuç"],["trend","eğilim"]],
          tip: "Mecazlı bir cümlenin anlamını, 'in other words' ile bağlandığı önceki cümle açıklar."
        }
      ]
    },
    {
      id: "ex05-rd-3",
      exam: "ex05",
      type: "reading",
      topic: "reading",
      level: 3,
      title: "Seeing What We Expect",
      field: "psikoloji",
      text: "In 1960, the psychologist Peter Wason published an experiment in which volunteers were given three numbers, 2, 4 and 6, and asked to discover the rule behind them by proposing further sets of three. Most quickly assumed that the rule was 'numbers increasing by two' and tested it with sets such as 8, 10 and 12. Told each time that their set fitted the rule, they confidently announced their answer, only to learn that it was wrong. The actual rule was simply 'any three ascending numbers'. Few had thought of trying a set that contradicted their own hypothesis, such as 1, 2 and 10, which would have exposed the mistake at once.\nThis tendency to seek, notice and remember whatever supports our existing views is now known as confirmation bias. It has been blamed for errors ranging from faulty medical diagnoses to wrongful convictions. Intelligence offers surprisingly little protection: clever people may merely be better at inventing arguments for what they already believe.\nSome researchers, however, doubt whether the bias is purely a defect. On their account, human reasoning evolved less for solitary reflection than for debate. If so, it makes sense for each speaker to gather evidence for one side, provided that others do the same for the opposite one; individual errors are then corrected by the group. The trouble begins when people argue only with themselves, or with those who already agree with them. The best remedy, on this view, is not to urge individuals to be more objective, which rarely works, but to make sure that disagreement is present wherever important decisions are taken.",
      tr: "1960'ta psikolog Peter Wason, gönüllülere 2, 4 ve 6 sayılarının verildiği ve yeni üçlüler önererek bunların arkasındaki kuralı bulmalarının istendiği bir deney yayımladı. Çoğu, kuralın 'ikişer artan sayılar' olduğunu çabucak varsaydı ve bunu 8, 10 ve 12 gibi üçlülerle sınadı. Her seferinde üçlülerinin kurala uyduğu söylenince yanıtlarını güvenle açıkladılar, ancak yanlış olduğunu öğrendiler. Asıl kural yalnızca 'artan herhangi üç sayı' idi. Kendi hipotezleriyle çelişen, örneğin 1, 2 ve 10 gibi, hatayı hemen ortaya çıkaracak bir üçlüyü denemek pek azının aklına gelmişti.\nVar olan görüşlerimizi destekleyen her şeyi arama, fark etme ve hatırlama eğilimi bugün doğrulama yanlılığı olarak biliniyor. Hatalı tıbbi teşhislerden haksız mahkûmiyetlere kadar uzanan yanlışlardan sorumlu tutulmuştur. Zekâ şaşırtıcı ölçüde az koruma sağlar: akıllı insanlar yalnızca zaten inandıkları şey için gerekçe uydurmakta daha başarılı olabilir.\nBununla birlikte bazı araştırmacılar bu yanlılığın salt bir kusur olduğundan kuşkuludur. Onlara göre insanın akıl yürütmesi tek başına düşünmekten çok tartışmak için evrimleşmiştir. Öyleyse, başkaları karşı taraf için aynısını yaptığı sürece her konuşmacının tek bir taraf için kanıt toplaması mantıklıdır; bireysel hatalar bu durumda grup tarafından düzeltilir. Sorun, insanlar yalnızca kendileriyle ya da zaten kendileriyle aynı fikirde olanlarla tartıştığında başlar. Bu görüşe göre en iyi çare, bireyleri daha nesnel olmaya teşvik etmek (ki bu nadiren işe yarar) değil, önemli kararların alındığı her yerde görüş ayrılığının bulunmasını sağlamaktır.",
      glossary: [["ascending","artan, yükselen"],["hypothesis","hipotez"],["contradict","-le çelişmek"],["bias","yanlılık, ön yargı"],["wrongful conviction","haksız mahkûmiyet"],["defect","kusur"],["reasoning","akıl yürütme"],["remedy","çare"]],
      questions: [
        {
          id: "ex05-rd-3-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "Most of the volunteers in Wason's experiment gave the wrong answer because they ----.",
          options: [
            "tried too many sets that contradicted their first idea",
            "were given a rule that was too complex to be discovered",
            "did not notice any connection between the three numbers",
            "were not told whether the sets they proposed fitted the rule",
            "tested only sets that agreed with their own assumption"
          ],
          answer: 4,
          why: "8, 10, 12 gibi yalnızca kendi varsayımlarına uyan üçlüler denediler; 1, 2, 10 gibi çelişen bir üçlü denemedikleri için hatayı göremediler.",
          wrong: [
            "Tam tersi: çelişen üçlü denemek pek azının aklına geldi.",
            "Asıl kural çok basitti: artan herhangi üç sayı.",
            "Çabucak bir bağlantı kurdular: 'ikişer artan sayılar'.",
            "Metne göre her seferinde üçlülerinin kurala uyduğu söylendi.",
            ""
          ],
          tr: "Wason'ın deneyindeki gönüllülerin çoğu yanlış yanıt verdi, çünkü ----. → yalnızca kendi varsayımlarına uyan üçlüleri sınadılar",
          keywords: [["assumption","varsayım"],["propose","önermek"],["fit the rule","kurala uymak"]],
          tip: "Neden sorusunda deneydeki 'yapmadıkları' şeyi de oku: 'Few had thought of ...' cümlesi çoğu zaman anahtardır."
        },
        {
          id: "ex05-rd-3-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The word 'exposed' in the first paragraph is closest in meaning to ----.",
          options: ["prevented","corrected","revealed","repeated","excused"],
          answer: 2,
          why: "Kurala uyduğu söylenecek olan 1, 2, 10 üçlüsü, varsayımın yanlış olduğunu hemen gözler önüne sererdi: expose = reveal (ortaya çıkarmak).",
          wrong: [
            "Önlemek demektir; yanlış varsayım zaten yapılmıştı, önlenmesi söz konusu değil.",
            "Düzeltmek demektir; çelişen üçlü hatayı yalnızca görünür kılar, doğru kuralı bulmak sonraki adımdır.",
            "",
            "Yinelemek demektir; farklı bir üçlü hatayı tekrarlamaz, ortaya çıkarır.",
            "Mazur göstermek demektir; bağlamda hatanın affedilmesinden söz edilmiyor."
          ],
          tr: "İlk paragraftaki 'exposed' sözcüğü anlamca ---- sözcüğüne en yakındır. → ortaya çıkarmak",
          keywords: [["expose","ortaya çıkarmak, açığa vurmak"],["reveal","ortaya koymak"]],
          tip: "Seçeneği cümleye yerleştir ve olayların sırasını düşün: hata yapıldı, sonra ne olurdu?"
        },
        {
          id: "ex05-rd-3-3",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "According to the researchers mentioned in the third paragraph, confirmation bias can be useful as long as ----.",
          options: [
            "the members of a group already share the same opinion",
            "opposing sides are both represented in a discussion",
            "speakers gather evidence for both sides by themselves",
            "the people taking part are more intelligent than average",
            "each person reflects on a question alone before speaking"
          ],
          answer: 1,
          why: "'Provided that others do the same for the opposite one' koşulu, karşıt görüşlerin de savunulmasını gerektirir; böylece grup bireysel hataları düzeltir.",
          wrong: [
            "Sorunun tam da aynı fikirdekilerle tartışınca başladığı belirtiliyor.",
            "",
            "Onlara göre her konuşmacı tek taraf için kanıt toplar; dengeyi grup sağlar.",
            "Zekânın az koruma sağladığı söyleniyor; koşul olarak verilmiyor.",
            "Akıl yürütmenin tek başına düşünmekten çok tartışma için evrimleştiğini söylüyorlar."
          ],
          tr: "Üçüncü paragrafta sözü edilen araştırmacılara göre doğrulama yanlılığı, ---- sürece yararlı olabilir. → bir tartışmada karşıt tarafların ikisi de temsil edildiği",
          keywords: [["as long as","-diği sürece"],["opposing","karşıt"],["represent","temsil etmek"]],
          tip: "Sorudaki 'as long as', metindeki 'provided that' ile eş anlamlıdır; koşul bağlaçlarını eşleştir."
        },
        {
          id: "ex05-rd-3-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "Which of the following would be the best example of the 'remedy' described at the end of the passage?",
          options: [
            "Choosing the most intelligent candidates for positions that involve hard decisions",
            "Bringing together people who share the same goals so that they can agree quickly",
            "Asking one member of a committee to argue against the plan most of them favour",
            "Advising judges to put aside their personal feelings before reaching a verdict",
            "Allowing an experienced doctor to make a difficult diagnosis without being disturbed"
          ],
          answer: 2,
          why: "Önerilen çare, karar alınan yerde görüş ayrılığının bulunmasını sağlamaktır. Bir üyeden çoğunluğun planına karşı çıkmasını istemek bunu doğrudan sağlar.",
          wrong: [
            "Zekânın az koruma sağladığı belirtiliyor; çare olarak görülemez.",
            "Aynı görüştekileri toplar; metne göre sorun tam da burada başlar.",
            "",
            "Bireylerden daha nesnel olmalarını istemektir; metin bunun nadiren işe yaradığını söylüyor.",
            "Tek başına karar vermeyi önerir; oysa görüş ayrılığının var olması gerekiyor."
          ],
          tr: "Aşağıdakilerden hangisi parçanın sonunda anlatılan 'çare' için en iyi örnek olur? → Bir kurul üyesinden, çoğunluğun desteklediği plana karşı görüş savunmasını istemek",
          keywords: [["committee","kurul, komite"],["favour","desteklemek, yeğlemek"],["verdict","karar, hüküm"]],
          tip: "Uygulama sorularında metindeki ilkeyi tek cümleye indir (görüş ayrılığı bulunsun) ve her örneği onunla sına."
        }
      ]
    },
    {
      id: "ex05-rd-4",
      exam: "ex05",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "Junk in Orbit",
      field: "teknoloji / uzay",
      text: "In February 2009, a working American communications satellite and an abandoned Russian one collided almost 800 kilometres above Siberia. Both were destroyed, and around two thousand pieces large enough to be tracked were scattered into space. At the speeds typical of low orbit, more than seven kilometres per second, even a fragment the size of a marble can disable a spacecraft.\nThe accident lent weight to a warning issued three decades earlier by the NASA scientist Donald Kessler. Once orbiting objects became sufficiently crowded, he had argued, each collision would produce fragments that made further collisions more likely, until the process sustained itself even if nothing more were launched. Because such a chain reaction would unfold over decades rather than hours, it has aroused little public alarm.\nEngineers have proposed nets, harpoons and robotic arms for removing dead satellites, and a few of these have already been tested in orbit. Technology, though, is only half of the problem. Low orbit is a shared resource that nobody owns: each operator enjoys the full benefit of a launch, while the risks it creates are spread among all. Moreover, under international law an object in space still belongs to its original owner, however useless it has become, so it cannot simply be removed by others. And since a device able to seize a dead satellite could equally well seize a working one, clean-up missions are bound to arouse suspicion among rival powers. Some countries have recently tightened their rules on disposal, but such measures will achieve little unless they are widely adopted.",
      tr: "Şubat 2009'da çalışan bir Amerikan iletişim uydusu ile terk edilmiş bir Rus uydusu, Sibirya'nın neredeyse 800 kilometre üzerinde çarpıştı. İkisi de yok oldu ve izlenebilecek büyüklükte yaklaşık iki bin parça uzaya saçıldı. Alçak yörüngeye özgü, saniyede yedi kilometreyi aşan hızlarda, bilye büyüklüğünde bir parça bile bir uzay aracını kullanılmaz hâle getirebilir.\nKaza, NASA'dan bilim insanı Donald Kessler'in otuz yıl önce yaptığı bir uyarıyı güçlendirdi. Kessler'e göre yörüngedeki cisimler yeterince sıklaştığında, her çarpışma yeni çarpışmaları daha olası kılan parçalar üretecek, sonunda süreç hiçbir şey fırlatılmasa bile kendi kendini sürdürecekti. Böyle bir zincirleme tepkime saatler değil onlarca yıl içinde gelişeceği için kamuoyunda pek endişe uyandırmamıştır.\nMühendisler ölü uyduları kaldırmak için ağlar, zıpkınlar ve robot kollar önerdi ve bunların birkaçı yörüngede şimdiden denendi. Ne var ki teknoloji sorunun yalnızca yarısıdır. Alçak yörünge kimsenin sahibi olmadığı ortak bir kaynaktır: her işletici bir fırlatmanın tüm yararını görürken, yarattığı riskler herkese dağılır. Üstelik uluslararası hukuka göre uzaydaki bir cisim, ne kadar işe yaramaz hâle gelmiş olursa olsun, asıl sahibinin malı olarak kalır; dolayısıyla başkaları onu öylece kaldıramaz. Ölü bir uyduyu yakalayabilen bir aygıt çalışan bir uyduyu da pekâlâ yakalayabileceğinden, temizlik görevleri rakip güçler arasında kuşku uyandırmaya mahkûmdur. Bazı ülkeler son dönemde bertaraf kurallarını sıkılaştırdı, ama bu tür önlemler yaygın biçimde benimsenmedikçe pek bir işe yaramayacaktır.",
      glossary: [["orbit","yörünge"],["collide","çarpışmak"],["fragment","parça"],["scatter","saçmak, dağıtmak"],["sustain","sürdürmek"],["harpoon","zıpkın"],["seize","yakalamak, ele geçirmek"],["disposal","bertaraf etme"],["suspicion","kuşku"]],
      questions: [
        {
          id: "ex05-rd-4-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "Donald Kessler warned that, beyond a certain point, collisions in orbit would ----.",
          options: [
            "gradually clear low orbit of the largest pieces of debris",
            "force governments to agree on rules for removing satellites",
            "become so common that fragments would fall on inhabited areas",
            "continue even without any new launches",
            "destroy every working satellite within a matter of hours"
          ],
          answer: 3,
          why: "'Until the process sustained itself even if nothing more were launched': süreç, yeni fırlatma olmasa bile kendi kendini sürdürür.",
          wrong: [
            "Çarpışmalar yörüngeyi temizlemez; yeni parçalar üreterek kalabalıklaştırır.",
            "Kessler'in uyarısı fiziksel bir süreçle ilgilidir; hükümetler son paragrafta geçiyor.",
            "Parçaların yeryüzüne düşmesinden hiç söz edilmiyor.",
            "",
            "Metin sürecin saatler değil onlarca yıl alacağını belirtiyor."
          ],
          tr: "Donald Kessler, belli bir noktadan sonra yörüngedeki çarpışmaların ---- uyarısında bulundu. → yeni fırlatmalar olmasa bile süreceği",
          keywords: [["sustain itself","kendi kendini sürdürmek"],["launch","fırlatma; fırlatmak"],["chain reaction","zincirleme tepkime"]],
          tip: "Ayrıntı sorusunda metindeki cümlenin eş anlamlısını ara: 'even if nothing more were launched' = 'without any new launches'."
        },
        {
          id: "ex05-rd-4-2",
          type: "reading",
          topic: "reading",
          level: 1,
          stem: "The word 'these' in the third paragraph refers to ----.",
          options: [
            "methods of removing dead satellites",
            "satellites that no longer function",
            "warnings issued by NASA scientists",
            "engineers working on space debris",
            "fragments created by the collision"
          ],
          answer: 0,
          why: "'Nets, harpoons and robotic arms' ölü uyduları kaldırma yöntemleridir; 'a few of these have already been tested' bu araçlara gönderme yapar.",
          wrong: [
            "",
            "Denenen şey ölü uydular değil, onları kaldıracak araçlardır.",
            "Uyarılar ikinci paragrafın konusudur; yörüngede denenemez.",
            "Mühendisler öneriyi yapanlardır; 'tested in orbit' (yörüngede denenen) onlar değildir.",
            "Parçalar ilk paragrafta geçiyor; bu cümlede denenen bir şey değiller."
          ],
          tr: "Üçüncü paragraftaki 'these' sözcüğü ---- gönderme yapar. → ölü uyduları kaldırma yöntemlerine",
          keywords: [["net","ağ"],["remove","kaldırmak, uzaklaştırmak"],["test","denemek, sınamak"]],
          tip: "Gönderim sorusunda zamirin yüklemine bak: 'yörüngede denenen' ne olabilir?"
        },
        {
          id: "ex05-rd-4-3",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "It can be understood from the passage that clean-up missions may cause distrust between states because ----.",
          options: [
            "the missions are likely to produce more debris than they manage to remove",
            "the states carrying them out would become the owners of the satellites",
            "the cost of such missions would have to be shared by all space powers",
            "the techniques they depend on have never been tested outside a laboratory",
            "the equipment involved could also be used against active satellites"
          ],
          answer: 4,
          why: "Ölü bir uyduyu yakalayan aygıt çalışan bir uyduyu da yakalayabilir; yani temizlik aracı aynı zamanda bir silah gibi görülebilir.",
          wrong: [
            "Temizlik görevlerinin yeni döküntü yaratacağına dair bir bilgi yok.",
            "Metne göre uydu, asıl sahibinin malı olarak kalır.",
            "Maliyetin paylaşımından söz edilmiyor; paylaşılan şey risklerdir.",
            "Birkaçının yörüngede denendiği açıkça belirtiliyor.",
            ""
          ],
          tr: "Parçadan, temizlik görevlerinin devletler arasında güvensizlik yaratabileceği anlaşılmaktadır, çünkü ----. → kullanılan donanım çalışan uydulara karşı da kullanılabilir",
          keywords: [["distrust","güvensizlik"],["equipment","donanım"],["equally well","aynı ölçüde, pekâlâ"]],
          tip: "Sorudaki 'distrust', metindeki 'suspicion' ile eşleşir; nedeni aynı cümlenin 'since' kısmındadır."
        },
        {
          id: "ex05-rd-4-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "Which of the following best expresses the main idea of the passage?",
          options: [
            "The dangers of space debris have been exaggerated by scientists such as Kessler.",
            "Dead satellites can be removed safely now that suitable technology is available.",
            "Launches into low orbit should be banned until international law has been changed.",
            "The 2009 collision was caused by the failure of two states to share information.",
            "Space debris is a growing danger whose solution is as much political as technical."
          ],
          answer: 4,
          why: "Metin önce tehlikeyi ve büyümesini, ardından teknik çözümleri, sonra da mülkiyet, kuşku ve kural sorunlarını ele alıyor: 'Technology, though, is only half of the problem.'",
          wrong: [
            "2009 kazasının Kessler'in uyarısını güçlendirdiği söyleniyor; abartı suçlaması yok.",
            "Metin teknolojinin sorunun yalnızca yarısı olduğunu vurguluyor.",
            "Yazar fırlatmaların yasaklanmasını önermiyor; kuralların yaygınlaşmasını istiyor.",
            "Kazanın nedeni metinde açıklanmıyor; ayrıca tek bir olaya indirgenemez.",
            ""
          ],
          tr: "Aşağıdakilerden hangisi parçanın ana fikrini en iyi ifade eder? → Uzay çöpü, çözümü teknik olduğu kadar siyasi de olan, büyüyen bir tehlikedir.",
          keywords: [["debris","çöp, döküntü"],["as much ... as","... olduğu kadar ... de"],["exaggerate","abartmak"]],
          tip: "'Though / however' ile gelen dönüş cümlesini bul; ana fikir çoğu zaman onun çevresindedir."
        }
      ]
    },
    {
      id: "ex05-rd-5",
      exam: "ex05",
      type: "reading",
      topic: "reading",
      level: 3,
      title: "After the Plague",
      field: "tarih / ekonomi",
      text: "Between 1347 and 1351, the Black Death killed at least a third of Europe's population. For many of those who survived, however, the catastrophe had an unexpected consequence. Land was as plentiful as before, but the hands needed to work it had become scarce, and labourers soon discovered that they could bargain. In England, farm workers began to demand wages far above the customary rate and to leave masters who refused to pay them.\nThe authorities reacted swiftly. The Ordinance of Labourers of 1349 and the Statute of Labourers of 1351 sought to freeze wages at their pre-plague level and to prevent workers from moving in search of better terms. Many offenders were fined, yet the laws were widely evaded, not least because landowners, desperate to save their harvests, were often prepared to pay more in secret. By the end of the century, the real incomes of ordinary English people had risen markedly, and meat and ale appeared more often on their tables.\nIt is tempting to conclude that the plague freed Europe's peasants, but evidence from elsewhere complicates the story. In much of eastern Europe, serfdom did not disappear; over the following centuries it actually grew harsher. Egypt, though struck just as severely, seems to have seen little lasting improvement in the lot of its rural workers. What mattered, many historians now believe, was not only the number of deaths but the institutions that shaped the response to them. Where landowners competed with one another for workers, scarcity strengthened labour; where they could act together, it might have the opposite effect.",
      tr: "1347 ile 1351 arasında Kara Ölüm, Avrupa nüfusunun en az üçte birini öldürdü. Ne var ki hayatta kalanların birçoğu için felaketin beklenmedik bir sonucu oldu. Toprak eskisi kadar boldu, ama onu işlemek için gereken eller kıtlaşmıştı ve emekçiler çok geçmeden pazarlık edebileceklerini keşfetti. İngiltere'de tarım işçileri alışılmış ücretin çok üzerinde ücret istemeye ve bunu ödemeyi reddeden efendilerinden ayrılmaya başladı.\nYetkililer hızla tepki verdi. 1349 tarihli İşçiler Kararnamesi ve 1351 tarihli İşçiler Yasası, ücretleri veba öncesi düzeyde dondurmayı ve işçilerin daha iyi koşullar aramak için yer değiştirmesini engellemeyi amaçlıyordu. Birçok suçlu para cezasına çarptırıldı, ama yasalar yaygın biçimde delindi; bunun önemli bir nedeni, hasadını kurtarmak için çaresiz kalan toprak sahiplerinin çoğu zaman gizlice daha fazla ödemeye razı olmasıydı. Yüzyılın sonuna gelindiğinde sıradan İngilizlerin reel gelirleri belirgin ölçüde artmış, et ve bira sofralarında daha sık görünür olmuştu.\nVebanın Avrupa köylülerini özgürleştirdiği sonucuna varmak cazip gelebilir, ama başka yerlerden gelen kanıtlar tabloyu karmaşıklaştırır. Doğu Avrupa'nın büyük bölümünde serflik ortadan kalkmadı; hatta izleyen yüzyıllarda daha da ağırlaştı. Mısır ise aynı ölçüde ağır darbe almasına rağmen kırsal işçilerinin durumunda kalıcı bir iyileşme pek görmemiş gibidir. Birçok tarihçi bugün, önemli olanın yalnızca ölüm sayısı değil, ölümlere verilen karşılığı biçimlendiren kurumlar olduğuna inanıyor. Toprak sahiplerinin işçi için birbiriyle yarıştığı yerlerde kıtlık emeği güçlendirdi; birlikte hareket edebildikleri yerlerde ise tersi bir etki yapabiliyordu.",
      glossary: [["plentiful","bol"],["scarce","kıt"],["bargain","pazarlık etmek"],["customary","alışılmış, geleneksel"],["statute","yasa"],["evade","(yasadan) kaçınmak, delmek"],["serfdom","serflik"],["institution","kurum"],["tempting","cazip"]],
      questions: [
        {
          id: "ex05-rd-5-1",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "The passage is mainly concerned with ----.",
          options: [
            "the success of medieval governments in keeping wages under control",
            "the reasons why medieval English farmers changed their eating habits",
            "the way in which the plague put an end to serfdom across Europe",
            "why the economic effects of the plague on workers varied",
            "how the plague spread from Egypt to eastern and western Europe"
          ],
          answer: 3,
          why: "Metin İngiltere'de işçilerin güçlenmesini, ardından Doğu Avrupa ve Mısır'daki farklı sonuçları veriyor ve farkı kurumlarla açıklıyor.",
          wrong: [
            "Yasaların yaygın biçimde delindiği ve gelirlerin arttığı söyleniyor.",
            "Et ve bira tek bir ayrıntıdır; gelir artışını göstermek için verilmiş.",
            "Bu, yazarın 'tempting' deyip düzelttiği basit sonuçtur; doğuda serflik ağırlaştı.",
            "",
            "Vebanın yayılma yolu hiç anlatılmıyor."
          ],
          tr: "Parça esas olarak ---- ile ilgilidir. → vebanın işçiler üzerindeki ekonomik etkilerinin neden yerden yere değiştiği",
          keywords: [["vary","değişmek, farklılık göstermek"],["put an end to","-e son vermek"],["medieval","orta çağa ait"]],
          tip: "Son paragraf ilk izlenimi düzeltiyorsa ana fikir bu düzeltmeyi de kapsamalıdır."
        },
        {
          id: "ex05-rd-5-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "According to the passage, one reason why the laws of 1349 and 1351 were not very effective was that ----.",
          options: [
            "many employers were willing to break them",
            "the authorities did not punish anybody who disobeyed them",
            "they allowed labourers to move freely between estates",
            "workers were unaware that the new laws had been passed",
            "wages had already returned to the level seen before the plague"
          ],
          answer: 0,
          why: "'Landowners ... were often prepared to pay more in secret': hasadını kurtarmak isteyen işverenler yasayı kendileri çiğniyordu.",
          wrong: [
            "",
            "Birçok suçluya para cezası kesildiği belirtiliyor.",
            "Yasalar tam tersine işçilerin yer değiştirmesini önlemeyi amaçlıyordu.",
            "İşçilerin yasalardan habersiz olduğuna dair bir bilgi yok.",
            "Ücretler yükselmişti; yasalar onları eski düzeye çekmeye çalışıyordu."
          ],
          tr: "Parçaya göre 1349 ve 1351 yasalarının pek etkili olmamasının bir nedeni ---- idi. → birçok işverenin onları çiğnemeye razı olması",
          keywords: [["effective","etkili"],["be willing to","-e razı olmak"],["break a law","yasa çiğnemek"]],
          tip: "'Not least because' (özellikle de ... için) bir nedenin geldiğini haber verir; ayrıntı sorusunun yanıtı oradadır."
        },
        {
          id: "ex05-rd-5-3",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "The word 'lot' in the third paragraph is closest in meaning to ----.",
          options: ["social class","piece of land","living conditions","great number","level of skill"],
          answer: 2,
          why: "'Improvement in the lot of its rural workers': İngiltere'de yükselen gelirlerle karşılaştırılıyor. 'Lot' burada bir grubun yazgısı, yaşam koşulları demektir.",
          wrong: [
            "Sınıfın kendisi değil, o insanların içinde bulunduğu koşullar iyileşmemiştir.",
            "'Lot' arsa da demektir; ama burada iyileşmesi beklenen şey işçilerin genel durumudur.",
            "",
            "'A lot of' ile karıştırılmış; işçi sayısının 'iyileşmesinden' söz edilemez.",
            "Metinde işçilerin becerisi hiç konu edilmiyor."
          ],
          tr: "Üçüncü paragraftaki 'lot' sözcüğü anlamca ---- ifadesine en yakındır. → yaşam koşulları",
          keywords: [["lot","yazgı, yaşam koşulları"],["lasting","kalıcı"],["rural","kırsal"]],
          tip: "Bilinen bir sözcük soruluyorsa ilk akla gelen anlam çoğunlukla tuzaktır; çevresindeki sözcüklere (improvement in the ...) bak."
        },
        {
          id: "ex05-rd-5-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "The author refers to eastern Europe and Egypt in order to ----.",
          options: [
            "support the view that the plague freed peasants wherever it struck",
            "show that a shortage of workers did not automatically benefit them",
            "demonstrate that the plague killed more people there than in England",
            "suggest that landowners in these regions competed harder for workers",
            "explain why English labourers decided not to look for work abroad"
          ],
          answer: 1,
          why: "'It is tempting to conclude ... but evidence from elsewhere complicates the story' cümlesi, bu örneklerin 'kıtlık her yerde işçiye yaradı' genellemesini çürütmek için verildiğini gösterir.",
          wrong: [
            "Bu örnekler tam da bu görüşü çürütmek için veriliyor.",
            "",
            "Mısır'ın aynı ölçüde darbe aldığı söyleniyor; daha çok ölüm karşılaştırması yok.",
            "Metindeki mantığa göre rekabet işçiyi güçlendirir; buralarda böyle bir sonuç görülmüyor.",
            "İngiliz işçilerin yurt dışına gitmesi hiç konu edilmiyor."
          ],
          tr: "Yazar Doğu Avrupa'dan ve Mısır'dan ---- için söz eder. → işçi kıtlığının işçilere kendiliğinden yarar sağlamadığını göstermek",
          keywords: [["shortage","kıtlık"],["benefit","yarar sağlamak"],["automatically","kendiliğinden"]],
          tip: "Karşı örneklerin amacı, hemen öncesindeki genellemeyi sınırlamaktır; 'but' ile bağlanan cümleyi oku."
        }
      ]
    }
  ]);
})(window.YDS_DATA);
