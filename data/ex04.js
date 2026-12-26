// ex04.js — Tam deneme 4 (80 soru)
// Tüm sorular özgündür; gerçek ÖSYM sorusu değildir.
window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.exams = (D.exams || []).concat([{ id: "ex04", title: "Deneme 4" }]);
  D.questions = (D.questions || []).concat([
    {
      id: "ex04-voc-1",
      exam: "ex04",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 2,
      stem: "The marked ---- between what households say they recycle and what is actually found in their rubbish suggests that surveys alone cannot be trusted.",
      options: ["resemblance","coherence","discrepancy","allegiance","compliance"],
      answer: 2,
      why: "'Discrepancy between X and Y' birbirini tutması gereken iki bilgi arasındaki uyuşmazlıktır. Anketlere tek başına güvenilememesi, söylenen ile bulunan arasında fark olduğunu gösterir.",
      wrong: [
        "'Benzerlik' demektir; beyan ile gerçek benzeseydi anketlere güvenmemek için neden olmazdı.",
        "'Tutarlılık' anlamına gelir; cümlenin sonundaki güvensizlik sonucuyla çelişir.",
        "",
        "'Bağlılık, sadakat' demektir; kişi ya da kuruma duyulur, iki veri arasında olmaz.",
        "'Kurallara uyma' demektir; 'compliance with' kalıbıyla kullanılır ve iki şey arasındaki farkı anlatmaz."
      ],
      tr: "Hanelerin geri dönüştürdüklerini söyledikleri ile çöplerinde gerçekte bulunanlar arasındaki belirgin uyuşmazlık, yalnızca anketlere güvenilemeyeceğini düşündürüyor.",
      keywords: [["marked","belirgin"],["discrepancy","uyuşmazlık, tutarsızlık"],["household","hane"]],
      tip: "Boşluktan sonraki sonucu ('cannot be trusted') önce oku; hangi durumun bu sonuca yol açacağını sorarak ismin olumlu mu olumsuz mu olduğunu belirle."
    },
    {
      id: "ex04-voc-2",
      exam: "ex04",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 1,
      stem: "Unlike earlier versions, which had to be stored at minus seventy degrees, the new vaccine remains ---- at room temperature for months, making it suitable for remote clinics.",
      options: ["stable","volatile","obsolete","redundant","perishable"],
      answer: 0,
      why: "'Unlike' eski aşıların dondurulma zorunluluğuyla karşıtlık kurar; yeni aşı oda sıcaklığında bozulmadan, yani 'stable' (kararlı) kalmaktadır.",
      wrong: [
        "",
        "'Uçucu, kararsız' demektir; uzak klinikler için uygun olmasının tam tersini anlatır.",
        "'Modası geçmiş, kullanım dışı' demektir; yeni bir aşı için söylenemez.",
        "'Gereksiz, fazlalık' demektir; aşının uygunluğuna gerekçe olamaz.",
        "'Çabuk bozulan' demektir; aylarca saklanabilme bilgisiyle çelişir."
      ],
      tr: "Eksi yetmiş derecede saklanması gereken önceki sürümlerin aksine, yeni aşı oda sıcaklığında aylarca kararlı kalıyor; bu da onu uzak klinikler için uygun kılıyor.",
      keywords: [["stable","kararlı, bozulmayan"],["remote","uzak, ücra"],["suitable for","-e uygun"]],
      tip: "'Unlike / in contrast to' gördüğünde karşılaştırılan özelliğin zıddını ara."
    },
    {
      id: "ex04-voc-3",
      exam: "ex04",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 3,
      stem: "The ice shelf did not collapse all at once but thinned ---- over several decades, which is why the change escaped notice for so long.",
      options: ["conspicuously","abruptly","momentarily","unanimously","imperceptibly"],
      answer: 4,
      why: "Değişimin uzun süre fark edilmemesi ('escaped notice'), incelmenin algılanamayacak kadar yavaş olduğunu gösterir: imperceptibly.",
      wrong: [
        "'Göze çarpar biçimde' demektir; değişikliğin gözden kaçmasıyla çelişir.",
        "'Aniden' demektir; 'not all at once' ve 'over several decades' ifadeleriyle bağdaşmaz.",
        "'Bir anlığına' demektir; onlarca yıl süren bir süreci niteleyemez.",
        "'Oy birliğiyle' demektir; yalnızca insanların verdiği kararlar için kullanılır.",
        ""
      ],
      tr: "Buz sahanlığı birden çökmedi, onlarca yıl boyunca fark edilmeyecek biçimde inceldi; değişikliğin bu kadar uzun süre gözden kaçmasının nedeni budur.",
      keywords: [["ice shelf","buz sahanlığı"],["imperceptibly","fark edilmeden"],["escape notice","gözden kaçmak"]],
      tip: "Zarf sorularında 'which is why' gibi sonuç bildiren bölüm, doğru zarfın adeta tanımını verir."
    },
    {
      id: "ex04-voc-4",
      exam: "ex04",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 2,
      stem: "Wary of giving its approval to untested claims, the medical association declined to ---- the treatment until larger trials had confirmed its safety.",
      options: ["withhold","endorse","prohibit","deplete","undermine"],
      answer: 1,
      why: "'Giving its approval' ifadesi boşluktaki fiilin anlamını verir: endorse = resmen onaylamak, desteklemek. Dernek kanıt gelene kadar onay vermemiştir.",
      wrong: [
        "'Vermemek, esirgemek' demektir; 'declined to withhold' tedaviyi vermeyi kabul etmek olur ve temkinli tutumla çelişir.",
        "",
        "'Yasaklamak' demektir; yasaklamayı reddetmek, onay vermekten çekinen bir kurumun tavrı değildir.",
        "'Tüketmek, azaltmak' demektir; kaynaklar için kullanılır, tedavi için değil.",
        "'Zayıflatmak, baltalamak' demektir; güvenlik kanıtlanana kadar beklemek için neden oluşturmaz."
      ],
      tr: "Sınanmamış iddialara onay vermekten çekinen tıp derneği, daha geniş çaplı deneyler güvenliğini doğrulayana kadar tedaviyi desteklemeyi reddetti.",
      keywords: [["wary of","-den çekinen, temkinli"],["endorse","onaylamak, desteklemek"],["decline to","-meyi reddetmek"]],
      tip: "'Decline, refuse, fail' gibi olumsuz anlamlı fiillerden sonra boşluğu doldururken cümlenin toplam anlamının tersine döndüğünü unutma."
    },
    {
      id: "ex04-voc-5",
      exam: "ex04",
      type: "vocab_q",
      topic: "academic_vocab",
      level: 2,
      stem: "A shortage of trained staff has ---- the museum's efforts to digitise its collection, leaving two-thirds of the items still uncatalogued.",
      options: ["accelerated","commemorated","justified","hampered","duplicated"],
      answer: 3,
      why: "Personel eksikliği olumsuz bir etkendir ve eserlerin üçte ikisi hâlâ kataloglanmamıştır; 'hamper efforts' (çabaları sekteye uğratmak) yerleşik bir eşdizimdir.",
      wrong: [
        "'Hızlandırmak' demektir; personel eksikliğinin ve yarım kalan işin sonucu olamaz.",
        "'Anmak' demektir; önemli olay ve kişiler için kullanılır.",
        "'Haklı çıkarmak' demektir; personel eksikliği dijitalleştirme çabasını haklı çıkarmaz.",
        "",
        "'Tekrarlamak, kopyalamak' demektir; eksiklik bir çabayı kopyalayamaz."
      ],
      tr: "Eğitimli personel eksikliği, müzenin koleksiyonunu dijitalleştirme çabalarını sekteye uğrattı ve eserlerin üçte ikisi hâlâ kataloglanmamış durumda.",
      keywords: [["shortage","eksiklik, kıtlık"],["hamper","engellemek, sekteye uğratmak"],["uncatalogued","kataloglanmamış"]],
      tip: "Özne olumsuzsa (shortage, lack, delay) ve sonuç da olumsuzsa fiil de olumsuz etki bildirmelidir."
    },
    {
      id: "ex04-voc-6",
      exam: "ex04",
      type: "vocab_q",
      topic: "phrasal",
      level: 2,
      stem: "After months of fruitless talks, the two airlines ---- their planned merger, citing regulatory obstacles that neither side could overcome.",
      options: ["took over","called off","brought about","carried out","made up for"],
      answer: 1,
      why: "Görüşmeler sonuçsuz ('fruitless') kalmış ve aşılamayan engeller gösterilmiştir; o hâlde birleşme iptal edilmiştir: call off = iptal etmek.",
      wrong: [
        "'Devralmak' demektir; bir şirket devralınır, planlanan birleşme değil.",
        "",
        "'Yol açmak, gerçekleştirmek' demektir; aşılamayan engeller gerekçe gösterilerek birleşme gerçekleştirilmez.",
        "'Yürütmek, uygulamak' demektir; sonuçsuz görüşmelerle çelişir.",
        "'Telafi etmek' demektir; birleşme telafi edilecek bir kayıp değildir."
      ],
      tr: "Aylar süren sonuçsuz görüşmelerin ardından iki hava yolu şirketi, hiçbir tarafın aşamadığı yasal engelleri gerekçe göstererek planladıkları birleşmeyi iptal etti.",
      keywords: [["fruitless","sonuçsuz"],["call off","iptal etmek"],["merger","birleşme"],["cite","gerekçe göstermek"]],
      tip: "Phrasal verb sorularında 'citing / due to' ile verilen gerekçe eylemin yönünü (iptal mi, uygulama mı) belirler."
    },
    {
      id: "ex04-gr-1",
      exam: "ex04",
      type: "grammar_q",
      topic: "tenses",
      level: 1,
      stem: "By the time the lava finally ---- the coastal road last spring, emergency crews ---- all the residents to higher ground.",
      options: [
        "reaches / had moved",
        "reached / will have moved",
        "had reached / move",
        "was reaching / have moved",
        "reached / had moved"
      ],
      answer: 4,
      why: "'By the time + past simple' yapısında, o andan önce tamamlanmış eylem past perfect ile verilir: lav yola ulaştığında tahliye çoktan bitmişti.",
      wrong: [
        "'Last spring' geçmişte bitmiş bir zamandır; 'reaches' geniş zaman olduğu için uymaz.",
        "Future perfect gelecekteki bir ana kadar tamamlanacak işi anlatır; burada iki olay da geçmiştedir.",
        "İkinci boşluktaki geniş zaman, geçmişte tek sefer olan tahliyeyi anlatamaz.",
        "Present perfect, 'last spring' ile sınırlanan geçmiş bir ana kadar tamamlanan eylem için kullanılamaz.",
        ""
      ],
      tr: "Geçen bahar lav nihayet sahil yoluna ulaştığında, acil durum ekipleri bölge sakinlerinin tümünü daha yüksek yerlere taşımıştı.",
      keywords: [["lava","lav"],["emergency crew","acil durum ekibi"],["resident","sakin"]],
      tip: "By the time + V2 → had V3; by the time + V1 → will have V3."
    },
    {
      id: "ex04-gr-2",
      exam: "ex04",
      type: "grammar_q",
      topic: "modals",
      level: 3,
      stem: "As the fresco contains a pigment that was not manufactured until the early eighteenth century, it ---- by the master to whom it was long attributed, who died in 1668.",
      options: [
        "must have been painted",
        "should not have been painted",
        "cannot have been painted",
        "need not have been painted",
        "may well have been painted"
      ],
      answer: 2,
      why: "Ressam 1668'de ölmüş, pigment ise 18. yüzyılda üretilmiştir. Geçmişe dair olanaksızlık çıkarımı 'cannot have + V3', edilgen hâliyle 'cannot have been painted' ile verilir.",
      wrong: [
        "Güçlü olumlu çıkarımdır; ressamın pigment üretilmeden önce ölmüş olmasıyla çelişir.",
        "'Yapılmamalıydı' diye eleştiri bildirir; burada eleştiri değil mantıksal çıkarım vardır.",
        "",
        "'Yapılmasına gerek yoktu ama yapıldı' demektir; kimin yaptığına dair çıkarım bildirmez.",
        "'Büyük olasılıkla yapılmıştır' demektir; kanıt bunun olanaksız olduğunu gösterir."
      ],
      tr: "Fresk, on sekizinci yüzyılın başlarına kadar üretilmemiş bir pigment içerdiğine göre, uzun süre kendisine atfedilen ve 1668'de ölen usta tarafından yapılmış olamaz.",
      keywords: [["pigment","boya maddesi"],["attribute to","-e atfetmek"],["manufacture","üretmek"]],
      tip: "Tarihleri karşılaştır: olay imkânsızsa 'cannot have V3', neredeyse kesinse 'must have V3'."
    },
    {
      id: "ex04-gr-3",
      exam: "ex04",
      type: "grammar_q",
      topic: "conditionals",
      level: 2,
      stem: "---- the pilot not noticed a faint vibration on the runway, the aircraft would have taken off with a damaged engine.",
      options: ["If","Unless","Were","Had","Should"],
      answer: 3,
      why: "Ana cümledeki 'would have taken off' üçüncü tip koşuldur. 'If' düşünce 'had' başa geçer: Had + özne + (not) + V3.",
      wrong: [
        "'If' ile yardımcı fiil özneden sonra gelmelidir: 'If the pilot had not noticed'. Burada 'had' eksik kalır.",
        "Kendisi olumsuzdur ve ardından tam bir çekimli cümle ister; 'the pilot not noticed' çekimli değildir.",
        "Devrik ikinci tip koşulda kullanılır ve 'to + V1', isim ya da sıfatla devam eder; ardından 'noticed' gelmez.",
        "",
        "Devrik birinci tip koşuldur ve yalın fiil ister (Should the pilot not notice); ana cümledeki 'would have V3' ile de uyuşmaz."
      ],
      tr: "Pilot pistteki hafif titreşimi fark etmemiş olsaydı, uçak hasarlı bir motorla havalanacaktı.",
      keywords: [["faint","hafif, belli belirsiz"],["vibration","titreşim"],["runway","pist"]],
      tip: "Devrik koşullarda boşluktan sonraki fiilin biçimine bak: V3 → Had, V1 → Should, to V1 → Were."
    },
    {
      id: "ex04-gr-4",
      exam: "ex04",
      type: "grammar_q",
      topic: "relatives",
      level: 2,
      stem: "The expedition recruited forty volunteers, only three ---- had ever worked in polar conditions before.",
      options: ["of whom","of which","of them","whose","whom"],
      answer: 0,
      why: "'Sayı/miktar + of whom', insanlardan oluşan bir grubun bir bölümünü niteler: only three of whom = ki onlardan yalnızca üçü.",
      wrong: [
        "",
        "'Which' insan olmayan varlıklar içindir; buradaki öncül 'volunteers' insandır.",
        "Bağlayıcı işlevi yoktur; iki bağımsız cümle yalnızca virgülle bağlanmış olur.",
        "İyelik bildirir ve hemen ardından bir isim gerektirir; burada 'had' fiili gelmektedir.",
        "Tek başına nesne konumundadır; 'only three' ile bütün-parça ilişkisi kurmak için 'of' gerekir."
      ],
      tr: "Keşif ekibine kırk gönüllü alındı; bunlardan yalnızca üçü daha önce kutup koşullarında çalışmıştı.",
      keywords: [["expedition","keşif gezisi/ekibi"],["recruit","işe almak"],["polar","kutup"]],
      tip: "Virgül + miktar ifadesi + boşluk görürsen: insan → of whom, insan dışı → of which."
    },
    {
      id: "ex04-gr-5",
      exam: "ex04",
      type: "grammar_q",
      topic: "conjunctions",
      level: 2,
      stem: "The library is willing to lend even its most fragile manuscripts to other institutions ---- the borrower can guarantee constant temperature and humidity.",
      options: ["unless","lest","whereas","provided that","as though"],
      answer: 3,
      why: "Sabit sıcaklık ve nem güvencesi, ödünç vermenin ön koşuludur: provided that = -mesi koşuluyla.",
      wrong: [
        "'-medikçe' demektir; güvence verildiğinde ödünç vermemek gibi mantıksız bir anlam doğurur.",
        "'-mesin diye' anlamındadır; güvence verilmesinden kaçınıldığını söyler ve 'can' ile kullanılmaz.",
        "İki durumu karşılaştırır; oysa güvence, ödünç vermenin koşuludur.",
        "",
        "'-mış gibi' anlamı verir; ödünç verme ile güvence arasında benzetme yoktur."
      ],
      tr: "Kütüphane, ödünç alan kurumun sabit sıcaklık ve nem güvencesi verebilmesi koşuluyla, en hassas el yazmalarını bile başka kurumlara ödünç vermeye hazırdır.",
      keywords: [["fragile","kırılgan, hassas"],["manuscript","el yazması"],["guarantee","güvence vermek"],["humidity","nem"]],
      tip: "Provided that / as long as = koşul sağlanırsa olur; unless = koşul sağlanmazsa olur."
    },
    {
      id: "ex04-gr-6",
      exam: "ex04",
      type: "grammar_q",
      topic: "prepositions",
      level: 1,
      stem: "Investigators attributed the collapse of the bridge ---- a design flaw that nobody had taken ---- account during construction.",
      options: ["for / into","to / into","to / under","with / on","from / to"],
      answer: 1,
      why: "İki sabit kalıp vardır: 'attribute something to something' (bir şeyi bir nedene bağlamak) ve 'take something into account' (hesaba katmak).",
      wrong: [
        "'Attribute' fiili 'for' ile değil 'to' ile kullanılır.",
        "",
        "'Take under account' diye bir kalıp yoktur; doğrusu 'take into account' olur.",
        "İki edat da kalıplara uymaz; 'on account of' ise farklı bir yapıdır ve 'yüzünden' demektir.",
        "'Attribute from' ve 'take to account' biçiminde kalıplar burada gerekli anlamı vermez."
      ],
      tr: "Araştırmacılar köprünün çökmesini, inşaat sırasında kimsenin hesaba katmadığı bir tasarım kusuruna bağladı.",
      keywords: [["attribute to","-e bağlamak, atfetmek"],["flaw","kusur"],["take into account","hesaba katmak"]],
      tip: "İki boşluklu sorularda emin olduğun kalıptan başla; seçeneklerin yarısı hemen elenir."
    },
    {
      id: "ex04-gr-7",
      exam: "ex04",
      type: "grammar_q",
      topic: "gerund_inf",
      level: 3,
      stem: "Several former ministers have denied ---- in the scandal, but none of them has agreed ---- before the parliamentary inquiry.",
      options: [
        "being involved / to testify",
        "to be involved / to testify",
        "being involved / testifying",
        "involving / to testify",
        "to have been involved / testifying"
      ],
      answer: 0,
      why: "'Deny + V-ing' ve 'agree + to V1' kuralı uygulanır. Bir olaya karışmış olmak 'be involved in' ile verildiğinden gerund edilgendir: being involved.",
      wrong: [
        "",
        "'Deny' mastar almaz; ardından fiil -ing biçiminde gelir.",
        "İlk boşluk doğru olsa da 'agree' ardından 'to + V1' ister.",
        "'Involve' burada 'karışmak' anlamında edilgen olmalıdır; 'denied involving in' nesnesiz ve hatalıdır.",
        "Hem 'deny + to' hem de 'agree + V-ing' hatalı kullanımdır."
      ],
      tr: "Birkaç eski bakan skandala karıştığını reddetti, ancak hiçbiri meclis soruşturmasında ifade vermeyi kabul etmedi.",
      keywords: [["deny","inkâr etmek"],["be involved in","-e karışmak"],["testify","ifade vermek"],["inquiry","soruşturma"]],
      tip: "Fiilin gerund mu infinitive mi aldığına karar verdikten sonra bir de etken-edilgen denetimi yap."
    },
    {
      id: "ex04-gr-8",
      exam: "ex04",
      type: "grammar_q",
      topic: "participles",
      level: 2,
      stem: "---- in amber some forty million years ago, the insect has been preserved in such detail that even the veins of its wings are visible.",
      options: ["Trapping","Having trapped","To trap","It was trapped","Trapped"],
      answer: 4,
      why: "Ortak özne 'the insect' eylemden etkilenmiştir; bu nedenle 'which was trapped' anlamında geçmiş ortaç (V3) kullanılır.",
      wrong: [
        "Etken anlam verir; böcek bir şeyi hapsetmemiş, kendisi hapsolmuştur.",
        "Etken ve nesnesizdir; böceğin başka bir şeyi yakaladığını söyler.",
        "Amaç bildirir ('hapsetmek için'); kırk milyon yıl önce olmuş bir olaya uymaz.",
        "Çekimli bir cümledir; ikinci cümleye bağlaçsız, yalnızca virgülle bağlanamaz.",
        ""
      ],
      tr: "Yaklaşık kırk milyon yıl önce kehribarın içine hapsolan böcek öyle ayrıntılı biçimde korunmuş ki kanatlarının damarları bile görülebiliyor.",
      keywords: [["amber","kehribar"],["preserve","korumak"],["vein","damar"]],
      tip: "Cümle başı ortaçlarda virgülden sonraki özneye sor: yapan mı (V-ing), etkilenen mi (V3)?"
    },
    {
      id: "ex04-gr-9",
      exam: "ex04",
      type: "grammar_q",
      topic: "pronouns_quant",
      level: 2,
      stem: "The two home-testing kits are equally cheap and easy to use, but since ---- is reliable enough to replace a laboratory test, doctors still have to send samples away.",
      options: ["either","both","neither","each","others"],
      answer: 2,
      why: "İki şeyden hiçbirinin yeterli olmadığı anlatılıyor; 'neither' iki öğe için olumsuz anlam taşır ve tekil fiil alır.",
      wrong: [
        "Olumlu cümlede 'ikisinden herhangi biri' demektir; kitlerden biri yeterince güvenilir olsa örnek göndermeye gerek kalmazdı.",
        "Çoğul fiil ister ('both are'); ayrıca anlam olarak da sonuçla çelişir.",
        "",
        "'Her biri güvenilir' anlamı verir; bu, laboratuvara örnek gönderme zorunluluğuyla çelişir.",
        "Çoğuldur ve tekil 'is' ile kullanılmaz; ayrıca metinde başka kit yoktur."
      ],
      tr: "Evde kullanılan iki test kiti de aynı ölçüde ucuz ve kolay kullanımlıdır, ancak hiçbiri laboratuvar testinin yerini alacak kadar güvenilir olmadığından doktorlar hâlâ örnekleri laboratuvara göndermek zorundadır.",
      keywords: [["reliable","güvenilir"],["replace","yerini almak"],["sample","örnek, numune"]],
      tip: "'Two' görünce seçenek kümesi daralır: both (çoğul), either / neither (tekil). Anlamı ise sonuç cümlesi belirler."
    },
    {
      id: "ex04-gr-10",
      exam: "ex04",
      type: "grammar_q",
      topic: "comparisons",
      level: 3,
      stem: "The revised model predicts rainfall far ---- accurately than its predecessor, though it requires nearly twice ---- computing power.",
      options: ["most / so much","much / more","more / as many","as / as much","more / as much"],
      answer: 4,
      why: "'Than' karşılaştırma derecesi ister ve 'far' bunu pekiştirir: far more accurately than. Kat bildirirken 'twice as much + sayılamaz isim (as ...)' kullanılır; ikinci 'as' bölümü bağlamdan anlaşıldığı için düşmüştür.",
      wrong: [
        "'Than' üstünlük derecesi (most) ile kullanılamaz; kat ifadesinden sonra 'so much' gelmez.",
        "'Far much accurately' yapısı hatalıdır; 'than' için 'more' gereklidir.",
        "'Computing power' sayılamaz bir isimdir; 'many' sayılabilir çoğul isimlerle kullanılır.",
        "'As accurately' ardından 'as' ister; cümlede 'than' vardır ve 'far' da bu yapıyı pekiştiremez.",
        ""
      ],
      tr: "Gözden geçirilen model, bir öncekine göre yağışı çok daha doğru tahmin ediyor, ancak öncekinin neredeyse iki katı işlem gücü gerektiriyor.",
      keywords: [["revised","gözden geçirilmiş"],["predecessor","önceki, selef"],["computing power","işlem gücü"]],
      tip: "Kat ifadeleri: twice / three times + as much (sayılamaz) / as many (sayılabilir)."
    },
    {
      id: "ex04-sen-1",
      exam: "ex04",
      type: "sentence",
      topic: "sentence",
      level: 1,
      stem: "Although the painting had been authenticated by two leading experts, ----.",
      options: [
        "it was widely accepted as genuine and sold for a record sum",
        "collectors from several countries competed fiercely to acquire it",
        "the museum was happy to put it on permanent display",
        "its signature matched those on the artist's other works",
        "chemical analysis later showed that it was a forgery"
      ],
      answer: 4,
      why: "'Although' iki tümce arasında karşıtlık kurar: uzmanlar tablonun gerçek olduğunu onaylamıştır, ama analiz sahte olduğunu göstermiştir.",
      wrong: [
        "Uzman onayının doğal sonucudur; 'although' ise beklenmedik bir karşıtlık ister.",
        "Onaylanmış bir tabloya ilgi gösterilmesi beklenen bir durumdur, karşıtlık yoktur.",
        "Onaydan sonra beklenen sonuçtur; 'although' ile çelişen bir bilgi içermez.",
        "Uzmanların görüşünü destekler; karşıtlık kurmaz.",
        ""
      ],
      tr: "Tablonun gerçekliği iki önde gelen uzman tarafından onaylanmış olsa da kimyasal analiz sonradan bunun sahte olduğunu gösterdi.",
      keywords: [["authenticate","gerçekliğini onaylamak"],["forgery","sahte eser"],["leading","önde gelen"]],
      tip: "Although / even though sorularında 'beklenen sonuç' gibi duran seçenekleri ele; doğru cevap beklentiyi bozar."
    },
    {
      id: "ex04-sen-2",
      exam: "ex04",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "Unless the government invests heavily in the electricity grid, ----.",
      options: [
        "power cuts will become a normal part of life in the capital",
        "the network will cope easily with the rising demand for energy",
        "blackouts had already become more common in the capital",
        "households would have paid far less for the power they use",
        "engineers were able to repair the ageing cables in time"
      ],
      answer: 0,
      why: "'Unless + present simple' birinci tip koşuldur ve ana cümlede 'will' bekler. Yatırım yapılmamasının mantıklı sonucu elektrik kesintileridir.",
      wrong: [
        "",
        "Yatırım yapılmazsa şebekenin rahatça dayanması mantıkla çelişir.",
        "Past perfect, 'unless + present' koşulunun sonucu olamaz.",
        "'Would have V3' üçüncü tip koşula aittir; burada birinci tip vardır.",
        "Geçmişte gerçekleşmiş bir olaydır; geleceğe yönelik koşulla uyuşmaz."
      ],
      tr: "Hükûmet elektrik şebekesine büyük yatırım yapmazsa, elektrik kesintileri başkentte yaşamın olağan bir parçası hâline gelecek.",
      keywords: [["invest in","-e yatırım yapmak"],["grid","şebeke"],["power cut","elektrik kesintisi"]],
      tip: "Önce zaman uyumuna göre ele, sonra 'unless'i 'if not' diye çevirip mantığı denetle."
    },
    {
      id: "ex04-sen-3",
      exam: "ex04",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "----, farmers in the ancient Andes were able to grow crops on slopes too steep for ordinary cultivation.",
      options: [
        "Despite having learned to cut level terraces into the mountainsides",
        "Because the old terraces will soon be restored by local communities",
        "Unless they had cut level terraces into the steep mountainsides",
        "By building stone terraces that held soil and moisture in place",
        "So that rainwater could not wash the thin soil off the mountains"
      ],
      answer: 3,
      why: "'By + V-ing' bir sonucun hangi yöntemle elde edildiğini gösterir: taş teraslar kurarak dik yamaçlarda tarım yapabildiler.",
      wrong: [
        "Teras yapmayı bilmek ürün yetiştirmeyi kolaylaştırır; 'despite' ise engel bildirmelidir.",
        "Gelecekteki bir onarım, geçmişteki bir başarının nedeni olamaz.",
        "'Teras yapmamış olsalardı yapabildiler' gibi mantıksız bir anlam çıkar.",
        "",
        "Amaç bildirir; 'ürün yetiştirebildiler' bu amaç için yapılan bir eylem değildir."
      ],
      tr: "Antik And Dağları'ndaki çiftçiler, toprağı ve nemi yerinde tutan taş teraslar yaparak, olağan tarım için fazla dik olan yamaçlarda ürün yetiştirebildiler.",
      keywords: [["terrace","teras"],["slope","yamaç"],["steep","dik"],["moisture","nem"]],
      tip: "Ana cümlede 'were able to' varsa boşlukta çoğu kez yöntem (by + V-ing) ya da neden aranır."
    },
    {
      id: "ex04-sen-4",
      exam: "ex04",
      type: "sentence",
      topic: "sentence",
      level: 3,
      stem: "So sensitive was the new seismograph ----.",
      options: [
        "than any other instrument that was then in use in the country",
        "that it could register the footsteps of a passer-by outside",
        "which was installed in the basement of the observatory",
        "whether or not the ground beneath it was perfectly still",
        "because its needle had been balanced with great care"
      ],
      answer: 1,
      why: "'So + sıfat + be + özne + that ...' vurgu için devrikleştirilmiş 'so ... that' yapısıdır; 'that' sonucu verir.",
      wrong: [
        "'Than' karşılaştırma derecesi (more sensitive) ister; burada 'so' vardır.",
        "",
        "'So + sıfat' yapısı tamamlanmaz; bu, isme ek bilgi veren bir sıfat tümcesidir.",
        "'So' ile başlayan devrik yapının sonuç bölümünü vermez.",
        "'So ... because' biçiminde bir bağlaç çifti yoktur; 'so' sonuç bekler."
      ],
      tr: "Yeni sismograf o kadar hassastı ki dışarıdan geçen birinin ayak seslerini bile kaydedebiliyordu.",
      keywords: [["sensitive","hassas, duyarlı"],["register","kaydetmek, algılamak"],["passer-by","yoldan geçen"]],
      tip: "Cümle 'So + sıfat + fiil' ile başlıyorsa seçeneklerde 'that + sonuç' ara."
    },
    {
      id: "ex04-sen-5",
      exam: "ex04",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "What surprised the researchers most was ----.",
      options: [
        "despite the monkeys' refusal to cooperate with strangers",
        "that the monkeys cooperated even when no reward was offered",
        "so that the monkeys would cooperate in later experiments",
        "as soon as the monkeys had learned to share their food",
        "although the monkeys had cooperated with complete strangers"
      ],
      answer: 1,
      why: "'What ... was' yapısı, şaşırtan şeyin ne olduğunu söyleyen bir isim tümcesi ister: that + cümle.",
      wrong: [
        "'Despite' ile başlayan öbek 'was' fiilinin tamamlayanı olacak bir isim tümcesi oluşturmaz.",
        "",
        "Amaç bildirir; neyin şaşırttığını söylemez.",
        "Zaman bildirir; 'neyin' sorusuna cevap vermez.",
        "Zıtlık tümcesidir; ana cümleyi tamamlayamaz."
      ],
      tr: "Araştırmacıları en çok şaşırtan şey, maymunların hiçbir ödül sunulmadığında bile iş birliği yapmasıydı.",
      keywords: [["cooperate","iş birliği yapmak"],["reward","ödül"]],
      tip: "What-tümcesi + be → boşluk bir isim öbeği ya da that-tümcesi olmalı; zarf tümceleri elenir."
    },
    {
      id: "ex04-sen-6",
      exam: "ex04",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "No sooner had the new banknotes been issued ----.",
      options: [
        "than counterfeit copies began to circulate in the border towns",
        "that shopkeepers refused to accept them from their customers",
        "since the central bank had ordered them to be printed abroad",
        "until the public finally learned to trust the government again",
        "so a great many people went on using the old ones instead"
      ],
      answer: 0,
      why: "'No sooner had + özne + V3 than + past simple' kalıbı 'daha ... yapılır yapılmaz' demektir.",
      wrong: [
        "",
        "'No sooner' yapısının eşi 'that' değil 'than'dir.",
        "Neden bildirir; 'no sooner'ın beklediği ikinci olayı bağlamaz.",
        "'No sooner ... until' biçiminde bir yapı yoktur.",
        "'So' sonuç bildirir ve 'no sooner' ile eşleşmez."
      ],
      tr: "Yeni banknotlar piyasaya sürülür sürülmez sınır kasabalarında sahte kopyalar dolaşmaya başladı.",
      keywords: [["issue","piyasaya sürmek, çıkarmak"],["counterfeit","sahte"],["circulate","dolaşmak"]],
      tip: "Eşleri ezberle: no sooner ... than; hardly / scarcely ... when."
    },
    {
      id: "ex04-sen-7",
      exam: "ex04",
      type: "sentence",
      topic: "sentence",
      level: 3,
      stem: "Much as the musicians admired their new conductor, ----.",
      options: [
        "they looked forward to every single concert he led",
        "they gladly voted to extend his contract",
        "they were eager to follow his instructions",
        "they found his endless rehearsals exhausting",
        "they praised him warmly in every interview"
      ],
      answer: 3,
      why: "'Much as + cümle' burada 'her ne kadar çok ... olsa da' demektir ve 'although' gibi karşıtlık kurar: hayranlardı ama provalar onları tüketiyordu.",
      wrong: [
        "Hayranlıkla aynı yöndedir; 'much as' ise karşıtlık ister.",
        "Hayranlığın beklenen sonucudur, karşıtlık içermez.",
        "Hayranlığı destekler; zıt bir bilgi vermez.",
        "",
        "Övgü, hayranlıkla çelişmez; 'much as' boşa çıkar."
      ],
      tr: "Müzisyenler yeni şeflerine ne kadar hayran olsalar da onun bitmek bilmeyen provalarını yorucu buluyorlardı.",
      keywords: [["conductor","orkestra şefi"],["rehearsal","prova"],["much as","her ne kadar ... olsa da"]],
      tip: "Cümle başındaki 'Much as' benzetme değil çoğunlukla karşıtlık bildirir; 'although' ile değiştirip dene."
    },
    {
      id: "ex04-sen-8",
      exam: "ex04",
      type: "sentence",
      topic: "sentence",
      level: 3,
      stem: "Rather than replacing teachers, ----.",
      options: [
        "parents are often doubtful about the value of new software",
        "teachers should be given more time to plan their lessons",
        "educational software will soon leave them without any work",
        "most of a school's budget is usually spent on their salaries",
        "educational software is at its best when it supports them"
      ],
      answer: 4,
      why: "'Rather than + V-ing' öbeğinin öznesi ana cümlenin öznesidir: öğretmenin yerini alabilecek olan eğitim yazılımıdır. Yazılımın onları desteklemesi de 'yerini almaktansa' karşıtlığını tamamlar.",
      wrong: [
        "Askıda kalan ortaç oluşur: öğretmenlerin yerini alacak olan veliler değildir.",
        "Öğretmenlerin öğretmenlerin yerini alması söz konusu olamaz; özne uyuşmaz.",
        "Özne uygun olsa da anlam 'yerini almaktansa' ifadesiyle çelişir.",
        "Bütçenin bir bölümü öğretmenin yerini alamaz; özne uyuşmaz.",
        ""
      ],
      tr: "Eğitim yazılımları, öğretmenlerin yerini almaktansa onları desteklediğinde en iyi sonucu verir.",
      keywords: [["replace","yerini almak"],["at its best","en iyi hâlinde"],["support","desteklemek"]],
      tip: "Cümle V-ing'li bir öbekle başlıyorsa önce özneyi denetle: o eylemi kim ya da ne yapabilir?"
    },
    {
      id: "ex04-sen-9",
      exam: "ex04",
      type: "sentence",
      topic: "sentence",
      level: 2,
      stem: "Many coral skeletons contain annual growth bands, ----.",
      options: [
        "that allow scientists to establish the exact age of a reef",
        "each of them records the conditions of a single year",
        "which allow scientists to reconstruct past sea temperatures",
        "where scientists have measured them to date the reef",
        "to which scientists can read like the rings of a tree"
      ],
      answer: 2,
      why: "Virgülden sonra 'annual growth bands' öncülünü niteleyen tümce, özne konumundaki 'which' ile kurulur.",
      wrong: [
        "Virgülden sonra gelen, ek bilgi veren sıfat tümcesinde 'that' kullanılmaz.",
        "İki bağımsız cümle yalnızca virgülle bağlanmıştır; 'each of which' olmalıydı.",
        "",
        "'Where' yer bildirir ve 'them' fazladan bir zamir olarak kalır.",
        "'Read' fiili burada 'to' almaz; doğrusu 'which scientists can read' olurdu."
      ],
      tr: "Pek çok mercan iskeleti, bilim insanlarının geçmişteki deniz sıcaklıklarını yeniden hesaplamasına olanak tanıyan yıllık büyüme bantları içerir.",
      keywords: [["coral","mercan"],["skeleton","iskelet"],["reconstruct","yeniden kurmak, oluşturmak"]],
      tip: "Virgül + sıfat tümcesi: 'that' hemen elenir; sonra ilgi zamirinin tümcedeki görevini denetle."
    },
    {
      id: "ex04-sen-10",
      exam: "ex04",
      type: "sentence",
      topic: "sentence",
      level: 1,
      stem: "----, the number of visitors to the national park has more than doubled.",
      options: [
        "When the railway line to the valley was reopened in 2015",
        "As soon as the valley is connected to the railway network",
        "Until a railway line was finally built to the remote valley",
        "By the time the railway line to the valley was reopened",
        "Since the railway line to the valley was reopened in 2015"
      ],
      answer: 4,
      why: "Ana cümledeki present perfect (has doubled), geçmişte başlayıp bugüne uzanan bir dönem ister: Since + past simple.",
      wrong: [
        "Geçmişte belirli bir anı gösterir; ana cümlede past simple gerekirdi.",
        "Gelecekteki bir olaydır; ana cümlede 'will' beklenir.",
        "Geçmişte bitmiş bir sınır koyar; present perfect ile uyuşmaz.",
        "Ana cümlede past perfect (had more than doubled) gerektirir.",
        ""
      ],
      tr: "Vadiye giden demir yolu hattı 2015'te yeniden açıldığından beri millî parkın ziyaretçi sayısı iki katından fazlasına çıktı.",
      keywords: [["railway line","demir yolu hattı"],["reopen","yeniden açmak"],["double","iki katına çıkmak"]],
      tip: "Ana cümlede have/has V3 varsa zaman tümcesinde ilk aday 'since + V2'dir."
    },
    {
      id: "ex04-et-1",
      exam: "ex04",
      type: "en_tr",
      topic: "en_tr",
      level: 3,
      stem: "Had the vaccine not been tested on a sufficiently large group, its rare side effects might have gone unnoticed for years.",
      options: [
        "Aşı yeterince büyük bir grup üzerinde test edilmediği için, nadir yan etkileri yıllarca fark edilmedi.",
        "Aşı yeterince büyük bir grup üzerinde test edilmemiş olsaydı, nadir yan etkileri yıllarca fark edilmeyebilirdi.",
        "Aşı daha büyük bir grup üzerinde test edilmiş olsaydı, nadir yan etkileri yıllar önce fark edilebilirdi.",
        "Aşı yeterince büyük bir grup üzerinde test edilmezse, nadir yan etkileri yıllarca fark edilmeyebilir.",
        "Nadir yan etkileri yıllarca fark edilmeyen aşı, yeterince büyük bir grup üzerinde test edilmemişti."
      ],
      answer: 1,
      why: "'Had ... not been tested' = 'if it had not been tested' (test edilmemiş olsaydı); 'might have gone unnoticed' = fark edilmeyebilirdi. Gerçekte aşı test edilmiş ve etkiler görülmüştür.",
      wrong: [
        "Gerçekleşmemiş koşulu gerçek bir neden-sonuç ilişkisine çevirmiş.",
        "",
        "Koşulun olumsuzluğu kaldırılmış, sonuç da tersine çevrilmiş.",
        "Geçmişe dönük üçüncü tip koşul, geleceğe yönelik gerçek bir koşula dönüştürülmüş.",
        "Varsayımsal durum gerçekleşmiş bir olay gibi aktarılmış."
      ],
      tr: "Aşı yeterince büyük bir grup üzerinde test edilmemiş olsaydı, nadir yan etkileri yıllarca fark edilmeyebilirdi.",
      keywords: [["sufficiently","yeterince"],["side effect","yan etki"],["go unnoticed","fark edilmemek"]],
      tip: "Çeviride önce yapıyı (koşul tipi, olumsuzluk) eşleştir; bu iki denetim çoğu seçeneği eler."
    },
    {
      id: "ex04-et-2",
      exam: "ex04",
      type: "en_tr",
      topic: "en_tr",
      level: 2,
      stem: "Urban planners, who once regarded parks as a luxury, now increasingly treat them as an essential part of a city's defence against extreme heat.",
      options: [
        "Bir zamanlar parkları vazgeçilmez gören şehir plancıları, artık onları giderek daha fazla bir kentin aşırı sıcaklara karşı savunmasında gereksiz bir lüks olarak değerlendiriyor.",
        "Şehir plancıları, bir zamanlar lüks sayılan parkların bir kenti aşırı sıcaklara karşı korumanın tek yolu olduğunu artık giderek daha yüksek sesle savunuyor.",
        "Bir zamanlar parkları lüks olarak gören şehir plancıları, artık onları giderek daha fazla bir kentin aşırı sıcaklara karşı savunmasının vazgeçilmez bir parçası olarak ele alıyor.",
        "Bir zamanlar lüks olarak görülen parkların, bir kentin aşırı sıcaklara karşı savunmasının vazgeçilmez bir parçası olduğu artık şehir plancıları tarafından kanıtlanmıştır.",
        "Parkları hâlâ bir lüks olarak gören şehir plancıları, bir kentin aşırı sıcaklara karşı savunmasında onlara giderek daha az yer veriyor."
      ],
      answer: 2,
      why: "'Who once regarded' = bir zamanlar ... gören; 'now increasingly treat them as' = artık giderek daha fazla ... olarak ele alıyor. Tüm öğeler eksiksiz aktarılmıştır.",
      wrong: [
        "Geçmişteki ve bugünkü görüşler yer değiştirmiş.",
        "'Essential part' (vazgeçilmez parça) 'tek yol' yapılmış; ayrıca 'yüksek sesle savunmak' kaynakta yok.",
        "",
        "Kaynakta kanıtlama değil, bakış açısı değişikliği var.",
        "'Once' (bir zamanlar) 'hâlâ' diye çevrilmiş, sonuç da tersine dönmüş."
      ],
      tr: "Bir zamanlar parkları lüks olarak gören şehir plancıları, artık onları giderek daha fazla bir kentin aşırı sıcaklara karşı savunmasının vazgeçilmez bir parçası olarak ele alıyor.",
      keywords: [["regard as","olarak görmek"],["essential","vazgeçilmez"],["extreme heat","aşırı sıcak"]],
      tip: "Zaman zarflarını (once, now, still) ve derece sözcüklerini (essential, only) tek tek denetle."
    },
    {
      id: "ex04-et-3",
      exam: "ex04",
      type: "en_tr",
      topic: "en_tr",
      level: 3,
      stem: "It was not until the 1960s that geologists generally accepted that the continents move, although the idea had been proposed half a century earlier.",
      options: [
        "Kıtaların hareket ettiği fikri yarım yüzyıl daha önce ortaya atılmış olsa da jeologlar bunu ancak 1960'larda genel olarak kabul etti.",
        "Kıtaların hareket ettiği fikri, jeologlarca genel olarak kabul edilmesinden yarım yüzyıl sonra, 1960'larda yeniden ortaya atıldı.",
        "Kıtaların hareket ettiği fikri yarım yüzyıl daha önce ortaya atıldığı için jeologlar bunu 1960'lardan çok önce kabul etmişti.",
        "Kıtaların hareket ettiği fikri 1960'lara kadar genel olarak kabul görse de jeologlar yarım yüzyıl sonra bundan vazgeçti.",
        "Jeologlar kıtaların hareket ettiğini 1960'larda genel olarak kabul etmişti, ancak bu fikri yarım yüzyıl boyunca açıklayamadılar."
      ],
      answer: 0,
      why: "'It was not until X that ...' = ancak X'te; 'had been proposed half a century earlier' = yarım yüzyıl daha önce ortaya atılmıştı; 'although' = olsa da.",
      wrong: [
        "",
        "Olayların sırası ters çevrilmiş; önce öneri, sonra kabul gelmiştir.",
        "'Although' neden bağlacına, geç kabul ise erken kabule dönüştürülmüş.",
        "'Not until the 1960s' kabulün 1960'larda başladığını söyler, o tarihte bittiğini değil.",
        "Kaynakta açıklayamama yok; fikrin yarım yüzyıl önce önerildiği bilgisi kaybolmuş."
      ],
      tr: "Kıtaların hareket ettiği fikri yarım yüzyıl daha önce ortaya atılmış olsa da jeologlar bunu ancak 1960'larda genel olarak kabul etti.",
      keywords: [["continent","kıta"],["propose","öne sürmek, ortaya atmak"],["not until","ancak ... -de"]],
      tip: "'It was not until ... that' yapısını Türkçeye her zaman olumlu olarak, 'ancak ... -de' ile çevir."
    },
    {
      id: "ex04-te-1",
      exam: "ex04",
      type: "tr_en",
      topic: "tr_en",
      level: 2,
      stem: "Araştırmacılar, mağara duvarlarındaki çizimlerin sanıldığından en az on bin yıl daha eski olabileceğini öne sürüyor.",
      options: [
        "Researchers have proved that the drawings on the cave walls are at least ten thousand years older than previously thought.",
        "Researchers suggest that the drawings on the cave walls may be no more than ten thousand years old, contrary to what was thought.",
        "Researchers used to think that the cave walls were at least ten thousand years older than the drawings on them.",
        "Researchers suggest that the drawings on the cave walls may be at least ten thousand years older than previously thought.",
        "Researchers suggest that the drawings on the cave walls may be almost ten thousand years older than previously thought."
      ],
      answer: 3,
      why: "'Öne sürüyor' = suggest, 'olabileceğini' = may be, 'en az' = at least, 'sanıldığından' = than previously thought.",
      wrong: [
        "'Öne sürüyor' kanıtlamak değildir; ayrıca 'olabileceği' olasılığı kaybolmuş.",
        "'On bin yıl daha eski' yerine 'en fazla on bin yaşında' denmiş.",
        "Karşılaştırılan şey değişmiş; duvarlarla çizimlerin yaşı kıyaslanmış.",
        "",
        "'En az' (at least) yerine 'neredeyse' (almost) kullanılmış; alt sınır anlamı kaybolmuş."
      ],
      tr: "Researchers suggest that the drawings on the cave walls may be at least ten thousand years older than previously thought.",
      keywords: [["öne sürmek","suggest"],["en az","at least"],["sanıldığından","than previously thought"]],
      tip: "Sayı içeren çevirilerde en az / en fazla / neredeyse sözcüklerini ilk denetim noktası yap."
    },
    {
      id: "ex04-te-2",
      exam: "ex04",
      type: "tr_en",
      topic: "tr_en",
      level: 2,
      stem: "Küçük işletmelere sağlanan krediler artırılmazsa, bölgedeki işsizliğin önümüzdeki yıllarda daha da kötüleşmesi bekleniyor.",
      options: [
        "Unemployment in the region is expected to fall in the coming years, provided that the loans given to small businesses are increased.",
        "Unless unemployment in the region worsens further, the loans provided to small businesses are not expected to increase in the coming years.",
        "Unless the loans provided to small businesses are increased, unemployment in the region is expected to worsen further in the coming years.",
        "As the loans provided to small businesses have not been increased, unemployment in the region has worsened further in recent years.",
        "Even if the loans provided to small businesses are increased, unemployment in the region is expected to worsen further in the coming years."
      ],
      answer: 2,
      why: "'Artırılmazsa' = unless ... are increased; 'kötüleşmesi bekleniyor' = is expected to worsen; 'daha da' = further.",
      wrong: [
        "Kötüleşme beklentisi yerine düşüş beklentisi verilmiş; kaynakta bu bilgi yok.",
        "Koşul ile sonuç yer değiştirmiş.",
        "",
        "Geleceğe yönelik koşul, gerçekleşmiş bir neden-sonuca dönüşmüş.",
        "'Even if' (artırılsa bile) koşulun anlamını tersine çevirmiş."
      ],
      tr: "Unless the loans provided to small businesses are increased, unemployment in the region is expected to worsen further in the coming years.",
      keywords: [["kredi","loan"],["işsizlik","unemployment"],["kötüleşmek","worsen"]],
      tip: "'-mazsa' → unless / if not; '-sa bile' → even if. Bu iki yapıyı karıştıran çeldiriciler çok yaygındır."
    },
    {
      id: "ex04-te-3",
      exam: "ex04",
      type: "tr_en",
      topic: "tr_en",
      level: 3,
      stem: "Yapay aydınlatmanın göçmen kuşlar üzerindeki etkileri uzun süredir bilinse de bu konuda bağlayıcı kurallar getiren ülke sayısı yok denecek kadar azdır.",
      options: [
        "Although the effects of artificial lighting on migratory birds have long been known, hardly any countries have introduced binding rules on the matter.",
        "Although the effects of artificial lighting on migratory birds have long been known, a growing number of countries are ignoring the binding rules on the matter.",
        "Because the effects of artificial lighting on migratory birds are hardly known, very few countries have introduced binding rules on the matter.",
        "The effects of artificial lighting on migratory birds have long been known, and quite a few countries have introduced binding rules on the matter.",
        "Although hardly any countries were aware of the effects of artificial lighting on migratory birds, binding rules on the matter were introduced long ago."
      ],
      answer: 0,
      why: "'Uzun süredir bilinse de' = although ... have long been known; 'yok denecek kadar az' = hardly any; 'bağlayıcı kurallar getirmek' = introduce binding rules.",
      wrong: [
        "",
        "Kural getiren ülkelerin azlığı değil, kuralları yok sayan ülkelerin artışı anlatılmış.",
        "'Bilinse de' karşıtlığı neden bağlacına, 'biliniyor' ise 'pek bilinmiyor'a dönüşmüş.",
        "'Quite a few' = epeyce demektir; ayrıca karşıtlık kaybolmuş.",
        "'Uzun süredir' ve 'yok denecek kadar az' yanlış ögelere bağlanmış."
      ],
      tr: "Although the effects of artificial lighting on migratory birds have long been known, hardly any countries have introduced binding rules on the matter.",
      keywords: [["göçmen kuş","migratory bird"],["bağlayıcı","binding"],["yok denecek kadar az","hardly any"]],
      tip: "'Few / hardly any' azlık, 'quite a few' ise çokluk bildirir; miktar ifadelerine özellikle dikkat et."
    },
    {
      id: "ex04-dia-1",
      exam: "ex04",
      type: "dialogue",
      topic: "dialogue",
      level: 1,
      stem: "Elif: I've finally finished the first draft of my thesis, but my supervisor wants it cut by a third.\nMark: That sounds painful. Have you decided what to take out?\nElif: ----\nMark: Good idea. That way readers can still consult the figures without losing the thread of your argument.",
      options: [
        "I'll probably delete all the raw data for good.",
        "Not yet, and I doubt that I'll meet the deadline.",
        "Yes, the whole discussion chapter will have to go.",
        "I've asked the department to find somebody else to supervise me.",
        "I'm thinking of moving the detailed tables to an appendix."
      ],
      answer: 4,
      why: "Mark'ın 'okurlar rakamlara yine de bakabilir' sözü, verilerin silinmeyip ana metnin dışına, eke taşındığını gösterir.",
      wrong: [
        "Veriler tamamen silinirse okurlar onlara artık bakamaz; Mark'ın son sözüyle çelişir.",
        "Mark'ın 'Good idea' demesini gerektirecek bir öneri içermez.",
        "Tartışma bölümünün çıkarılması rakamlara ulaşmayı sağlamaz; akışı da bozar.",
        "Neyin çıkarılacağı sorusuna cevap vermez.",
        ""
      ],
      tr: "Elif: Tezimin ilk taslağını sonunda bitirdim ama danışmanım üçte bir oranında kısaltılmasını istiyor.\nMark: Kulağa zahmetli geliyor. Neyi çıkaracağına karar verdin mi?\nElif: Ayrıntılı tabloları eke taşımayı düşünüyorum.\nMark: İyi fikir. Böylece okurlar savının akışını kaybetmeden rakamlara yine de bakabilir.",
      keywords: [["draft","taslak"],["appendix","ek"],["lose the thread","ipin ucunu kaçırmak"]],
      tip: "Boşluktan sonraki cümledeki 'that way, still' gibi sözcükler, eksik cümlenin sonucunu ele verir."
    },
    {
      id: "ex04-dia-2",
      exam: "ex04",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Deniz: The city council wants to ban cars from the old town.\nKate: I know, and the shopkeepers are furious about it.\nDeniz: ----\nKate: Really? I'd have expected the opposite. How do they explain it?\nDeniz: Apparently, people on foot stop more often and end up spending more.",
      options: [
        "They're right, since most of their customers come by car.",
        "Yet when a nearby town did something similar, sales in the centre went up.",
        "The council ought to consult them before it decides.",
        "I hear the ban will only apply at weekends at first.",
        "Yet when a nearby town did something similar, many shops lost trade."
      ],
      answer: 1,
      why: "Kate şaşırır ve açıklama ister; Deniz yayaların daha çok harcadığını söyler. O hâlde boşlukta satışların arttığı bilgisi olmalıdır.",
      wrong: [
        "Bu görüş Kate'in beklentisiyle aynıdır; 'tam tersini beklerdim' demesi anlamsız kalır.",
        "",
        "Bir öneridir; Kate'in şaşıracağı ve açıklama isteyeceği bir sonuç içermez.",
        "Son satırdaki yayaların daha çok harcaması bu bilgiyi açıklamaz.",
        "Son satırdaki 'daha çok harcıyorlar' açıklamasıyla çelişir."
      ],
      tr: "Deniz: Belediye meclisi eski şehre araç girişini yasaklamak istiyor.\nKate: Biliyorum, esnaf da buna çok öfkeli.\nDeniz: Ama yakındaki bir kasaba benzer bir şey yaptığında merkezdeki satışlar arttı.\nKate: Gerçekten mi? Ben tam tersini beklerdim. Bunu nasıl açıklıyorlar?\nDeniz: Anlaşılan yayalar daha sık duruyor ve sonunda daha çok harcıyor.",
      keywords: [["ban","yasaklamak"],["shopkeeper","esnaf"],["on foot","yaya"]],
      tip: "Yalnızca boşluktan önceki değil, sonraki iki satırı da oku; açıklama cümlesi çoğu zaman anahtardır."
    },
    {
      id: "ex04-dia-3",
      exam: "ex04",
      type: "dialogue",
      topic: "dialogue",
      level: 3,
      stem: "Interviewer: Your team found that bilingual patients develop the symptoms of dementia several years later than others. So does speaking two languages prevent the disease?\nDr Hale: ----\nInterviewer: In other words, the damage is there, but people cope with it for longer?\nDr Hale: Exactly. That is why we speak of a 'reserve' rather than a cure.",
      options: [
        "We can't say, since we were unable to scan their brains.",
        "In a sense, because their brains stay healthy for longer.",
        "Yes, provided that both are learned in early childhood.",
        "Not quite. Their brains deteriorate in much the same way.",
        "No, and the delay turned out to be a statistical error."
      ],
      answer: 3,
      why: "Görüşmeci cevabı 'In other words' ile özetler: hasar vardır ama belirtiler gecikir. Demek ki Dr Hale önleme fikrini reddedip beyinlerin benzer biçimde bozulduğunu söylemiştir.",
      wrong: [
        "Beyin hasarı hakkında bilgi vermez; görüşmecinin 'hasar var' özetine dayanak oluşturmaz.",
        "Hasarın bulunduğu özetiyle çelişir.",
        "Hastalığı önlediğini kabul eder; 'tedavi değil, yedek' sözüyle çelişir.",
        "",
        "Gecikmeyi reddeder; oysa sonraki satırda hastaların daha uzun süre idare ettiği doğrulanır."
      ],
      tr: "Görüşmeci: Ekibiniz iki dilli hastaların bunama belirtilerini diğerlerinden birkaç yıl geç gösterdiğini buldu. O hâlde iki dil konuşmak hastalığı önlüyor mu?\nDr Hale: Tam olarak değil. Beyinleri büyük ölçüde aynı şekilde bozuluyor.\nGörüşmeci: Yani hasar var, ama insanlar onunla daha uzun süre baş edebiliyor, öyle mi?\nDr Hale: Aynen öyle. Bu yüzden tedaviden değil, bir 'yedek'ten söz ediyoruz.",
      keywords: [["dementia","bunama, demans"],["deteriorate","bozulmak, kötüleşmek"],["cope with","ile baş etmek"]],
      tip: "'In other words / So you mean' boşluktaki sözün özetidir; özeti geriye doğru çevirerek cevabı bul."
    },
    {
      id: "ex04-dia-4",
      exam: "ex04",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Ayla: I'm not sure we should buy that second-hand electric car.\nTom: Why not? The price is reasonable, and it has hardly been driven.\nAyla: ----\nTom: Fair point. Let's ask the dealer for a report on its condition before we decide.",
      options: [
        "I know, but I have never really liked that shade of green.",
        "That's just it. Batteries can wear out even when a car stands idle.",
        "Exactly, which is why we ought to sign the papers today.",
        "Even so, I'd rather we used public transport from now on.",
        "True, but the insurance would cost far more than we can really afford."
      ],
      answer: 1,
      why: "Tom'un 'durumu hakkında rapor isteyelim' önerisi, Ayla'nın aracın teknik durumu (batarya) konusunda kaygı belirttiğini gösterir; 'That's just it' az kullanılmış olmasını sorun olarak sunar.",
      wrong: [
        "Renk tercihi, durum raporu istemeyi gerektirmez.",
        "",
        "Ayla'nın ilk satırdaki kararsızlığıyla çelişir; Tom da karar öncesi rapor istemezdi.",
        "Araba almaktan tümüyle vazgeçer; durum raporu bu itiraza cevap olmaz.",
        "Sigorta maliyeti arabanın durumuna ilişkin raporla çözülecek bir sorun değildir."
      ],
      tr: "Ayla: O ikinci el elektrikli arabayı almamız gerektiğinden emin değilim.\nTom: Neden? Fiyatı makul, üstelik neredeyse hiç kullanılmamış.\nAyla: İşte sorun da bu. Araba boş dursa bile bataryası yıpranabilir.\nTom: Haklısın. Karar vermeden önce satıcıdan durumuyla ilgili bir rapor isteyelim.",
      keywords: [["second-hand","ikinci el"],["wear out","yıpranmak"],["idle","boşta, atıl"],["fair point","haklısın"]],
      tip: "'Fair point' kabul edilen bir itiraz bulunduğunu gösterir; ardından önerilen çözüm hangi soruna uyuyorsa cevap odur."
    },
    {
      id: "ex04-dia-5",
      exam: "ex04",
      type: "dialogue",
      topic: "dialogue",
      level: 2,
      stem: "Professor: Your paper argues that the novel was ignored when it first came out. What do you base that on?\nStudent: Mainly on a biography of the author written in the 1950s.\nProfessor: ----\nStudent: I hadn't thought of that. Does the library keep newspapers from that period?\nProfessor: It does, and most of them can be searched online.",
      options: [
        "Shouldn't you quote the biography more fully in your introduction?",
        "Could you find out when that biography was last reprinted?",
        "Didn't the author destroy most of her private letters?",
        "Why not compare it with her later and more successful novels?",
        "Have you checked whether it was reviewed in the press at the time?"
      ],
      answer: 4,
      why: "Öğrenci 'aklıma gelmemişti' deyip o dönemin gazetelerini sorar; profesör romanın basında eleştirisinin çıkıp çıkmadığına bakmasını önermiş olmalıdır.",
      wrong: [
        "Biyografiden alıntı yapmak için dönem gazetelerine gerek yoktur.",
        "Biyografinin baskı tarihi, romanın yayımlandığı dönemin gazeteleriyle ilgili değildir.",
        "Mektuplarla ilgilidir; öğrencinin gazete sorusuna yol açmaz.",
        "Karşılaştırma için romanlar gerekir, gazeteler değil.",
        ""
      ],
      tr: "Profesör: Yazında romanın ilk çıktığında görmezden gelindiğini savunuyorsun. Bunu neye dayandırıyorsun?\nÖğrenci: Esas olarak yazarın 1950'lerde yazılmış bir biyografisine.\nProfesör: O dönemde basında eleştirisi çıkmış mı, baktın mı?\nÖğrenci: Bu aklıma gelmemişti. Kütüphanede o dönemin gazeteleri var mı?\nProfesör: Var, çoğunda çevrim içi arama da yapılabiliyor.",
      keywords: [["biography","biyografi"],["review","eleştiri yazmak"],["the press","basın"]],
      tip: "Boşluktan sonraki soru yeni bir kavram (newspapers) getiriyorsa, o kavram boşluktaki cümleyle başlatılmıştır."
    },
    {
      id: "ex04-res-1",
      exam: "ex04",
      type: "restate",
      topic: "restate",
      level: 1,
      stem: "The results of the survey should be treated with caution, as those who took part were not representative of the population as a whole.",
      options: [
        "Although the participants were not typical of the population as a whole, the findings of the survey are largely reliable.",
        "The survey was designed with such caution that its findings can safely be applied to the entire population.",
        "Since the participants did not reflect the general population, one should be careful about relying on the survey's findings.",
        "The survey ought to be repeated with more participants so that the entire population can be represented.",
        "Those who took part in the survey were warned that its results might not apply to the whole population."
      ],
      answer: 2,
      why: "'Treated with caution' = be careful about relying on; 'not representative of' = did not reflect; neden ilişkisi 'as / since' ile korunmuştur.",
      wrong: [
        "Dikkatli olunması gerektiğini değil, sonuçların güvenilir olduğunu söyler.",
        "'Caution' anketin tasarımına bağlanmış; sonuçların genellenebileceği iddiası asıl cümlenin tersidir.",
        "",
        "Asıl cümlede anketi tekrarlama ya da katılımcı sayısını artırma önerisi yoktur.",
        "Uyarı katılımcılara değil, sonuçları yorumlayanlara yöneliktir."
      ],
      tr: "Katılanlar nüfusun bütününü temsil etmediği için anketin sonuçlarına temkinli yaklaşılmalıdır.",
      keywords: [["with caution","temkinle"],["representative of","-i temsil eden"],["reflect","yansıtmak"]],
      tip: "Yeniden yazma sorularında önce bağlacın türünü (neden, zıtlık, koşul) eşleştir."
    },
    {
      id: "ex04-res-2",
      exam: "ex04",
      type: "restate",
      topic: "restate",
      level: 3,
      stem: "Few composers have exerted so lasting an influence on film music as Bernard Herrmann.",
      options: [
        "No other composer has influenced film music for as long as Bernard Herrmann has.",
        "Bernard Herrmann was influenced by only a small number of other film composers.",
        "Few composers of film music have managed to escape the influence of Bernard Herrmann.",
        "Bernard Herrmann's influence on film music has endured longer than that of most other composers.",
        "Bernard Herrmann is one of the few composers whose influence is limited to film music."
      ],
      answer: 3,
      why: "'Few ... so lasting an influence as X' = X'inki kadar kalıcı etki bırakan besteci azdır; yani onun etkisi çoğu bestecininkinden daha kalıcıdır.",
      wrong: [
        "'Few' azlık bildirir; 'no other' ise hiç kimse demektir ve iddiayı aşırılaştırır.",
        "Etkileyen ile etkilenen yer değiştirmiş.",
        "Başka bestecilerin ondan etkilenme oranını anlatır; etkinin kalıcılığını karşılaştırmaz.",
        "",
        "Etkinin alanını sınırlar; asıl cümlede böyle bir bilgi yoktur."
      ],
      tr: "Film müziği üzerinde Bernard Herrmann kadar kalıcı bir etki bırakmış besteci azdır.",
      keywords: [["exert an influence","etki yapmak"],["lasting","kalıcı"],["endure","sürmek, kalıcı olmak"]],
      tip: "Few ... as X → X çoğundan üstün; no ... as X → X hepsinden üstün. Aradaki farkı koru."
    },
    {
      id: "ex04-res-3",
      exam: "ex04",
      type: "restate",
      topic: "restate",
      level: 2,
      stem: "The new drug relieves the symptoms of the disease, but it does nothing to address the underlying cause.",
      options: [
        "While patients feel better on the new drug, what gives rise to the disease remains untouched.",
        "Since the cause of the disease is not yet understood, the new drug can only ease its symptoms.",
        "The new drug not only eases the symptoms of the disease but also acts on its cause.",
        "The new drug must be taken for longer if it is to remove the cause of the disease.",
        "Because it targets the cause of the disease, the new drug has little effect on the symptoms."
      ],
      answer: 0,
      why: "'Relieves the symptoms' = patients feel better; 'does nothing to address the underlying cause' = what gives rise to the disease remains untouched; 'but' zıtlığı 'while' ile verilmiştir.",
      wrong: [
        "",
        "Asıl cümle nedenin bilinmediğini söylemez; ayrıca zıtlık neden ilişkisine çevrilmiş.",
        "İlacın nedene de etki ettiğini söyler; asıl cümle bunu reddeder.",
        "Asıl cümlede süreyle ilgili bir koşul yoktur.",
        "Etki edilen ile edilmeyen şey yer değiştirmiş."
      ],
      tr: "Yeni ilaç hastalığın belirtilerini hafifletiyor, ancak altta yatan nedeni gidermek için hiçbir şey yapmıyor.",
      keywords: [["relieve","hafifletmek"],["underlying","altta yatan"],["give rise to","yol açmak"]],
      tip: "Asıl cümlede bulunmayan yeni bir neden ya da koşul ekleyen seçenekleri hemen ele."
    },
    {
      id: "ex04-res-4",
      exam: "ex04",
      type: "restate",
      topic: "restate",
      level: 2,
      stem: "Only after the dam had been completed did engineers realise how seriously it would affect fish migration.",
      options: [
        "Engineers completed the dam even though they knew how seriously it would affect fish migration.",
        "Had engineers realised how seriously the dam would affect fish migration, they would not have built it.",
        "Once the dam was finished, engineers found that it affected fish migration less than they had feared.",
        "Engineers did not grasp the scale of the dam's impact on fish migration until it had been built.",
        "Engineers could not complete the dam until they had studied how seriously it would affect fish migration."
      ],
      answer: 3,
      why: "'Only after X did they realise' = 'they did not realise until X'. 'How seriously it would affect' = the scale of the impact.",
      wrong: [
        "Mühendislerin etkiyi önceden bildiğini söyler; asıl cümle tersini anlatır.",
        "Asıl cümlede barajdan vazgeçileceğine dair bir bilgi yoktur.",
        "Etkinin beklenenden az olduğunu söyler; asıl cümle ciddiyetini vurgular.",
        "",
        "Olayların sırası ters çevrilmiş: önce inceleme, sonra tamamlama olmuş."
      ],
      tr: "Mühendisler, barajın balık göçünü ne kadar ciddi biçimde etkileyeceğini ancak baraj tamamlandıktan sonra fark etti.",
      keywords: [["dam","baraj"],["migration","göç"],["grasp","kavramak"]],
      tip: "Only after ↔ not ... until eş değerliği en sık kullanılan yeniden yazma dönüşümlerinden biridir."
    },
    {
      id: "ex04-par-1",
      exam: "ex04",
      type: "paragraph",
      topic: "paragraph",
      level: 2,
      stem: "In a classic study, chess masters and beginners were shown a board for a few seconds and then asked to reconstruct the position from memory. When the pieces came from a real game, the masters placed nearly all of them correctly, whereas the beginners managed only a handful. ----. This suggested that experts do not have better memories in general; rather, they have learned to recognise meaningful patterns. The same appears to be true of musicians and doctors.",
      options: [
        "The masters did just as well when the pieces were placed on the board at random",
        "When the pieces were placed at random, however, the masters lost most of their advantage",
        "Most of the masters, it turned out, had been playing the game since early childhood",
        "The beginners, by contrast, improved steadily when they were given more time",
        "Chess, after all, has long been regarded as a measure of general intelligence"
      ],
      answer: 1,
      why: "Sonraki cümle, ustaların genel olarak daha iyi bir belleğe sahip olmadığı sonucuna varır. Bu ancak rastgele dizilimde üstünlüklerini yitirmeleriyle çıkarılabilir.",
      wrong: [
        "Genel belleklerinin üstün olduğunu gösterirdi; sonraki cümlenin sonucuyla çelişir.",
        "",
        "Yalnızca geçmiş bilgisi verir; 'genel bellekleri daha iyi değil' sonucuna götürmez.",
        "Ustaların belleği hakkında kanıt sunmaz; 'This suggested' boşta kalır.",
        "Deneyin bir bulgusu değildir ve sonraki sonucu desteklemez."
      ],
      tr: "Klasik bir çalışmada satranç ustalarına ve acemilere birkaç saniye bir tahta gösterildi, sonra konumu ezberden yeniden kurmaları istendi. Taşlar gerçek bir oyundan alındığında ustalar neredeyse tümünü doğru yerleştirirken acemiler yalnızca birkaçını yerleştirebildi. Ancak taşlar rastgele dizildiğinde ustalar üstünlüklerinin çoğunu yitirdi. Bu, uzmanların genel olarak daha iyi bir belleğe sahip olmadığını, anlamlı örüntüleri tanımayı öğrendiklerini düşündürdü. Aynı şey müzisyenler ve doktorlar için de geçerli görünüyor.",
      keywords: [["reconstruct","yeniden kurmak"],["at random","rastgele"],["pattern","örüntü"]],
      tip: "Boşluktan sonra 'This suggested / This shows' varsa, boşlukta o sonucu kanıtlayan bulgu olmalıdır."
    },
    {
      id: "ex04-par-2",
      exam: "ex04",
      type: "paragraph",
      topic: "paragraph",
      level: 3,
      stem: "Every flat map of the world distorts reality, because the surface of a sphere cannot be flattened without being stretched. The projection devised by Gerardus Mercator in 1569 preserves angles, which made it invaluable to navigators. ----. Greenland, for example, looks about as large as Africa, although Africa is in fact some fourteen times bigger. Cartographers have therefore proposed a number of alternatives that show relative areas more faithfully.",
      options: [
        "The price of this advantage is that regions far from the equator appear greatly enlarged",
        "It also shows the relative sizes of the continents more accurately than other maps do",
        "Sailors, however, were slow to adopt it and went on using older charts for decades",
        "For this reason, it still forms the basis of many of the maps that we use online",
        "Mercator, who was born in Flanders, was also known as a skilled maker of globes"
      ],
      answer: 0,
      why: "Boşluktan sonraki 'for example', Grönland'ın olduğundan büyük görünmesini örnek verir; demek ki boşlukta kutuplara yakın bölgelerin büyütüldüğü genel yargısı vardır.",
      wrong: [
        "",
        "Grönland örneğiyle ve alternatif arayışıyla doğrudan çelişir.",
        "Grönland'ın büyük görünmesi bu bilginin örneği olamaz.",
        "Yaygın kullanımı anlatır; 'for example' ile gelen bozulma örneğine bağlanmaz.",
        "Kişisel bir ayrıntıdır; ne önceki üstünlüğe ne de sonraki örneğe bağlanır."
      ],
      tr: "Dünyanın her düz haritası gerçeği çarpıtır, çünkü bir kürenin yüzeyi gerilmeden düzleştirilemez. Gerardus Mercator'un 1569'da geliştirdiği izdüşüm açıları korur; bu da onu denizciler için paha biçilmez kılmıştır. Bu üstünlüğün bedeli, ekvatordan uzak bölgelerin çok büyütülmüş görünmesidir. Örneğin Grönland, Afrika kadar büyük görünür; oysa Afrika aslında yaklaşık on dört kat daha büyüktür. Bu nedenle haritacılar, göreli alanları daha doğru gösteren çeşitli alternatifler önermiştir.",
      keywords: [["distort","çarpıtmak"],["projection","izdüşüm, projeksiyon"],["invaluable","paha biçilmez"],["enlarge","büyütmek"]],
      tip: "'For example' cümlesinden geriye git: örneğin hangi genel yargıyı kanıtladığını kendi sözlerinle söyle."
    },
    {
      id: "ex04-par-3",
      exam: "ex04",
      type: "paragraph",
      topic: "paragraph",
      level: 3,
      stem: "Each year, winds carry millions of tonnes of dust from the Sahara across the Atlantic. Some of it comes from the Bodélé Depression in Chad, the bed of an ancient lake rich in phosphorus. The Amazon rainforest, for its part, stands on surprisingly poor soils, from which heavy rain constantly washes nutrients away. Satellite measurements suggest that the phosphorus arriving in the dust is roughly equal to the amount lost to the rivers. ----.",
      options: [
        "This explains why the soils of the Amazon are among the most fertile in the world",
        "The rainforest would therefore lose nothing if the dust were to stop arriving",
        "The ancient lake is consequently expected to fill with water again before long",
        "The dust, in other words, removes more nutrients from the forest than it supplies",
        "One of the driest places on Earth may thus be helping to sustain one of the lushest"
      ],
      answer: 4,
      why: "Paragraf Sahra tozunun Amazon'un yitirdiği fosforu karşıladığını anlatır; bitiş cümlesi bu bağı özetler: kurak bir yer yemyeşil bir ormanı besliyor olabilir.",
      wrong: [
        "Metin Amazon topraklarının şaşırtıcı derecede verimsiz olduğunu söyler.",
        "Toz, kaybı dengeliyorsa gelmemesi besin kaybı demektir; sonuç tersine çevrilmiş.",
        "Metinde gölün yeniden dolmasına ilişkin hiçbir dayanak yoktur.",
        "Toz besin getirir; götüren yağmurdur. Ayrıca miktarların eşit olduğu bilgisiyle çelişir.",
        ""
      ],
      tr: "Rüzgârlar her yıl Sahra'dan Atlantik'in öte yakasına milyonlarca ton toz taşır. Bunun bir bölümü, fosfor bakımından zengin eski bir gölün yatağı olan Çad'daki Bodélé Çukuru'ndan gelir. Amazon yağmur ormanı ise şiddetli yağmurların besinleri sürekli alıp götürdüğü, şaşırtıcı derecede verimsiz topraklar üzerinde durur. Uydu ölçümleri, tozla gelen fosforun nehirlere karışarak yitirilen miktara aşağı yukarı eşit olduğunu düşündürüyor. Böylece Dünya'nın en kurak yerlerinden biri, en gür yerlerinden birinin yaşamasına yardımcı oluyor olabilir.",
      keywords: [["dust","toz"],["nutrient","besin maddesi"],["sustain","yaşatmak, sürdürmek"],["lush","gür, yemyeşil"]],
      tip: "Paragrafın son cümlesi yeni konu açmaz; önceki bilgileri birleştiren ve onlarla çelişmeyen seçeneği ara."
    },
    {
      id: "ex04-par-4",
      exam: "ex04",
      type: "paragraph",
      topic: "paragraph",
      level: 2,
      stem: "----. In the nineteenth century, for instance, most doctors rejected Ignaz Semmelweis's advice to wash their hands before attending births, even though deaths in his ward had fallen dramatically. He could not explain why the practice worked, and his colleagues resented the implication that they themselves were spreading disease. Only after germ theory had gained acceptance was handwashing widely adopted.",
      options: [
        "Medical discoveries are usually adopted as soon as their benefits have been shown",
        "Doctors in the past showed no interest in reducing the number of deaths in childbirth",
        "Sound evidence alone is not always enough to change established practice",
        "Handwashing is one of the oldest hygienic practices known to human civilisation",
        "Germ theory was the work of several scientists rather than a single individual"
      ],
      answer: 2,
      why: "'For instance' ile verilen örnekte kanıt (azalan ölümler) olduğu hâlde uygulama reddedilmiştir; giriş cümlesi bu genel yargıyı vermelidir.",
      wrong: [
        "Semmelweis örneği tam tersini gösterir; yararı görülen uygulama reddedilmiştir.",
        "Aşırı bir genellemedir; metin ilgisizlikten değil, açıklama eksikliği ve gücenmeden söz eder.",
        "",
        "Metin el yıkamanın geç benimsendiğini anlatır; örnek bu yargıyı desteklemez.",
        "Mikrop kuramı yalnızca son cümlede geçer; örnek bunun kanıtı değildir."
      ],
      tr: "Sağlam kanıt tek başına yerleşik uygulamayı değiştirmeye her zaman yetmez. Örneğin on dokuzuncu yüzyılda doktorların çoğu, Ignaz Semmelweis'in doğumlara girmeden önce ellerini yıkamaları yönündeki tavsiyesini, onun koğuşundaki ölümler çarpıcı biçimde düşmüş olmasına karşın reddetti. Semmelweis uygulamanın neden işe yaradığını açıklayamıyordu ve meslektaşları, hastalığı kendilerinin yaydığı imasına güceniyordu. El yıkama ancak mikrop kuramı kabul gördükten sonra yaygın olarak benimsendi.",
      keywords: [["sound","sağlam, güvenilir"],["ward","koğuş"],["resent","gücenmek, içerlemek"],["implication","ima"]],
      tip: "Giriş cümlesi boşsa ikinci cümledeki örneğin neyi kanıtladığını sor; cevap o genellemedir."
    },
    {
      id: "ex04-irr-1",
      exam: "ex04",
      type: "irrelevant",
      topic: "irrelevant",
      level: 1,
      stem: "(I) Octopuses have one of the most unusual nervous systems in the animal kingdom. (II) Of their roughly 500 million neurons, about two-thirds are located in the arms rather than in the brain. (III) Most female octopuses die soon after their eggs have hatched. (IV) As a result of this arrangement, each arm can explore, taste and grasp objects with considerable independence. (V) Even an arm that has been cut off goes on responding to its surroundings for some time.",
      options: ["I","II","III","IV","V"],
      answer: 2,
      why: "Paragraf ahtapotların sinir sistemini ve kolların bağımsızlığını anlatır. III. cümle ise üreme ve ölümle ilgilidir; II ile IV arasındaki 'this arrangement' bağını da koparır.",
      wrong: [
        "Paragrafın konusunu (sıra dışı sinir sistemi) tanıtır.",
        "Sinir sisteminin neden sıra dışı olduğunu açıklar.",
        "",
        "'This arrangement' nöronların kollarda bulunmasına gönderme yapar.",
        "Kolların bağımsızlığını destekleyen bir kanıttır."
      ],
      tr: "(I) Ahtapotlar hayvanlar âleminin en sıra dışı sinir sistemlerinden birine sahiptir. (II) Yaklaşık 500 milyon nöronlarının üçte ikisi kadarı beyinde değil kollarda bulunur. (III) Dişi ahtapotların çoğu, yumurtaları çatladıktan kısa süre sonra ölür. (IV) Bu düzenin sonucu olarak her kol nesneleri hatırı sayılır bir bağımsızlıkla araştırabilir, tadabilir ve kavrayabilir. (V) Kopmuş bir kol bile bir süre çevresine tepki vermeyi sürdürür.",
      keywords: [["neuron","sinir hücresi, nöron"],["grasp","kavramak"],["hatch","yumurtadan çıkmak"]],
      tip: "'This arrangement, such, these' gibi gönderme sözcüklerini izle; araya giren ve bağı koparan cümle fazlalıktır."
    },
    {
      id: "ex04-irr-2",
      exam: "ex04",
      type: "irrelevant",
      topic: "irrelevant",
      level: 3,
      stem: "(I) People tend to feel the pain of losing a sum of money more keenly than the pleasure of gaining the same amount. (II) Psychologists refer to this tendency as loss aversion. (III) It helps to explain why investors often hold on to falling shares for too long, reluctant to turn a loss on paper into a real one. (IV) Share prices also respond to changes in the interest rates set by central banks. (V) The same reluctance can be seen in homeowners who refuse to sell for less than they originally paid.",
      options: ["I","II","III","IV","V"],
      answer: 3,
      why: "Paragraf kayıptan kaçınma eğilimini ve örneklerini anlatır. IV. cümle hisse senedi sözcüğüyle ilgili görünse de faiz oranlarından, yani psikolojik olmayan bir etkenden söz eder.",
      wrong: [
        "Konuyu, yani kaybın kazançtan daha ağır hissedilmesini tanıtır.",
        "I. cümledeki eğilime ad verir.",
        "Kaybetmekten kaçınmanın yatırımcılardaki örneğidir.",
        "",
        "'The same reluctance' III. cümledeki isteksizliğe bağlanan ikinci örnektir."
      ],
      tr: "(I) İnsanlar bir miktar parayı kaybetmenin acısını, aynı miktarı kazanmanın hazzından daha şiddetli hisseder. (II) Psikologlar bu eğilime kayıptan kaçınma adını verir. (III) Bu, yatırımcıların kâğıt üzerindeki bir kaybı gerçeğe dönüştürmekten çekinerek düşen hisseleri neden sıklıkla gereğinden uzun süre elde tuttuğunu açıklamaya yardımcı olur. (IV) Hisse fiyatları merkez bankalarının belirlediği faiz oranlarındaki değişikliklere de tepki verir. (V) Aynı isteksizlik, evlerini aldıkları fiyatın altına satmayı reddeden ev sahiplerinde de görülebilir.",
      keywords: [
        ["keenly","şiddetle, yoğun biçimde"],
        ["loss aversion","kayıptan kaçınma"],
        ["reluctance","isteksizlik"],
        ["share","hisse senedi"]
      ],
      tip: "Ortak bir sözcük (shares) taşıyan cümle tuzak olabilir; sözcüğe değil, paragrafın ana fikrine hizmet edip etmediğine bak."
    },
    {
      id: "ex04-irr-3",
      exam: "ex04",
      type: "irrelevant",
      topic: "irrelevant",
      level: 1,
      stem: "(I) Writing seems to have emerged in Mesopotamia mainly as a tool of administration. (II) The Tigris and the Euphrates, the two great rivers of the region, often flooded in spring. (III) The earliest clay tablets record quantities of grain, livestock and labour rather than poems or prayers. (IV) Only several centuries later did scribes begin to use the same system for letters, laws and literature. (V) What had started as a form of bookkeeping thus became a means of preserving human thought.",
      options: ["I","II","III","IV","V"],
      answer: 1,
      why: "Paragraf yazının muhasebe aracından edebiyat aracına dönüşmesini anlatır. II. cümle aynı bölgeyle ilgili olsa da nehir taşkınlarından söz eder ve yazıyla bağı yoktur.",
      wrong: [
        "Paragrafın ana fikrini verir: yazı yönetim aracı olarak doğmuştur.",
        "",
        "İlk tabletlerin içeriğiyle ana fikri kanıtlar.",
        "Yazının kullanım alanının sonradan genişlediğini anlatır.",
        "Defter tutmadan düşünceyi korumaya geçişi özetleyen sonuç cümlesidir."
      ],
      tr: "(I) Yazı, Mezopotamya'da esas olarak bir yönetim aracı olarak ortaya çıkmış görünüyor. (II) Bölgenin iki büyük nehri olan Dicle ve Fırat ilkbaharda sık sık taşardı. (III) En eski kil tabletler şiir ya da dualar yerine tahıl, hayvan ve iş gücü miktarlarını kaydeder. (IV) Yazıcılar aynı sistemi mektup, yasa ve edebiyat için ancak birkaç yüzyıl sonra kullanmaya başladı. (V) Böylece bir defter tutma biçimi olarak başlayan şey, insan düşüncesini korumanın bir aracına dönüştü.",
      keywords: [
        ["administration","yönetim"],
        ["livestock","çiftlik hayvanları"],
        ["scribe","yazıcı, kâtip"],
        ["bookkeeping","defter tutma, muhasebe"]
      ],
      tip: "Fazla cümleyi bulunca onu çıkarıp paragrafı yeniden oku; akış kesintisizse cevabın doğrudur."
    },
    {
      id: "ex04-irr-4",
      exam: "ex04",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) Fibre-optic cables, which were laid to carry data, can also serve as earthquake sensors. (II) When the ground shakes, the glass fibre is stretched by a minute amount, which alters the way light is scattered inside it. (III) By analysing these changes, researchers can turn a single cable into thousands of measuring points. (IV) The technique is particularly attractive on the seabed, where conventional instruments are costly to install and maintain. (V) Demand for faster internet connections has led many countries to extend their cable networks to rural areas.",
      options: ["I","II","III","IV","V"],
      answer: 4,
      why: "Paragraf fiber kabloların deprem ölçümünde kullanılmasını anlatır. V. cümle aynı kablolardan söz etse de internet talebi ve kırsal ağlarla ilgilidir.",
      wrong: [
        "Konuyu tanıtır: kabloların deprem algılayıcısı olarak kullanılması.",
        "Yöntemin fiziksel temelini açıklar.",
        "'These changes' II. cümledeki ışık değişimine bağlanır.",
        "'The technique' ile yöntemin en yararlı olduğu yeri belirtir.",
        ""
      ],
      tr: "(I) Veri taşımak için döşenen fiber optik kablolar deprem algılayıcısı olarak da kullanılabilir. (II) Yer sarsıldığında cam lif çok küçük bir miktar gerilir ve bu, ışığın içindeki saçılma biçimini değiştirir. (III) Araştırmacılar bu değişiklikleri çözümleyerek tek bir kabloyu binlerce ölçüm noktasına dönüştürebilir. (IV) Teknik, geleneksel aygıtların kurulum ve bakımının pahalı olduğu deniz tabanında özellikle çekicidir. (V) Daha hızlı internet bağlantısı talebi, pek çok ülkenin kablo ağlarını kırsal bölgelere genişletmesine yol açtı.",
      keywords: [["seabed","deniz tabanı"],["minute","çok küçük"],["scatter","saçmak, dağıtmak"],["conventional","geleneksel"]],
      tip: "Son cümle de konu dışı olabilir; son cümlenin gerçekten sonuç ya da devam niteliği taşıyıp taşımadığını denetle."
    },
    {
      id: "ex04-irr-5",
      exam: "ex04",
      type: "irrelevant",
      topic: "irrelevant",
      level: 2,
      stem: "(I) As mountain glaciers shrink, they are releasing objects that have been frozen for thousands of years. (II) Skis, arrows, clothing and even the bodies of travellers have come to light in Norway and the Alps. (III) Ice sheets and glaciers together hold most of the world's fresh water. (IV) Because ice halts decay, such finds often include leather and wood, which rarely survive elsewhere. (V) Once exposed to the air, however, they begin to deteriorate, so archaeologists must hurry to recover them.",
      options: ["I","II","III","IV","V"],
      answer: 2,
      why: "Paragraf eriyen buzullardan çıkan arkeolojik buluntuları anlatır. III. cümle buzullarla ilgili olsa da tatlı su miktarından söz eder ve II ile IV arasındaki 'such finds' bağını koparır.",
      wrong: [
        "Konuyu tanıtır: eriyen buzullardan eski nesnelerin çıkması.",
        "Ortaya çıkan nesnelere örnek verir.",
        "",
        "'Such finds' II. cümledeki buluntulara gönderme yapar.",
        "Buluntuların neden hızla kurtarılması gerektiğini açıklar."
      ],
      tr: "(I) Dağ buzulları küçüldükçe binlerce yıldır donmuş hâlde duran nesneleri açığa çıkarıyor. (II) Norveç'te ve Alpler'de kayaklar, oklar, giysiler ve hatta yolcuların bedenleri gün ışığına çıktı. (III) Buz örtüleri ve buzullar birlikte dünyadaki tatlı suyun çoğunu barındırır. (IV) Buz çürümeyi durdurduğu için bu tür buluntular arasında başka yerlerde nadiren korunan deri ve ahşap da sıklıkla yer alır. (V) Ancak havayla temas ettiklerinde bozulmaya başlarlar; bu nedenle arkeologlar onları kurtarmak için acele etmek zorundadır.",
      keywords: [["glacier","buzul"],["decay","çürüme"],["come to light","gün ışığına çıkmak"],["deteriorate","bozulmak"]],
      tip: "'Such + isim' hangi ismin yerini tutuyorsa o ismi taşıyan cümle hemen önünde olmalıdır."
    }
  ]);
  D.passages = (D.passages || []).concat([
    {
      id: "ex04-cl-1",
      exam: "ex04",
      type: "cloze",
      topic: "cloze",
      level: 2,
      title: "Unwelcome Guests",
      field: "çevre",
      text: "When a plant or animal is introduced to a region outside its natural range, it often fails to survive. A small proportion of newcomers, (1)----, not only establish themselves but also spread at an alarming rate. Freed (2)---- the predators and diseases that once kept their numbers in check, these species can outcompete native wildlife for food and space. The brown tree snake, for instance, (3)---- to the Pacific island of Guam around the end of the Second World War, probably hidden in military cargo, and it has since wiped out most of the island's native forest birds. Such losses can rarely be undone, (4)---- experts regard prevention as far wiser than any later attempt at control. Many countries therefore inspect incoming goods rigorously in order to (5)---- potential invaders before they gain a foothold.",
      tr: "Bir bitki ya da hayvan doğal yayılış alanı dışındaki bir bölgeye getirildiğinde çoğu zaman hayatta kalamaz. Ancak yeni gelenlerin küçük bir bölümü yerleşmekle kalmaz, endişe verici bir hızla da yayılır. Bir zamanlar sayılarını denetim altında tutan avcılardan ve hastalıklardan kurtulan bu türler, yiyecek ve alan için yerli yaban hayatına üstün gelebilir. Örneğin kahverengi ağaç yılanı, İkinci Dünya Savaşı'nın sona erdiği sıralarda, muhtemelen askerî yüklerin içinde gizlenmiş hâlde Pasifik'teki Guam adasına taşınmış ve o zamandan beri adanın yerli orman kuşlarının çoğunu yok etmiştir. Bu tür kayıplar nadiren geri döndürülebilir; uzmanların önlemeyi sonraki her türlü denetim girişiminden çok daha akıllıca görmesinin nedeni budur. Bu nedenle pek çok ülke, olası istilacıları tutunmadan önce yakalamak için gelen malları titizlikle denetler.",
      glossary: [
        ["natural range","doğal yayılış alanı"],
        ["establish oneself","yerleşmek, tutunmak"],
        ["keep in check","denetim altında tutmak"],
        ["outcompete","rekabette üstün gelmek"],
        ["wipe out","yok etmek"],
        ["cargo","yük"],
        ["rigorously","titizlikle"],
        ["gain a foothold","tutunmak, yer edinmek"]
      ],
      questions: [
        {
          id: "ex04-cl-1-1",
          type: "cloze",
          topic: "conjunctions",
          level: 1,
          stem: "(1)",
          options: ["therefore","likewise","however","moreover","in other words"],
          answer: 2,
          why: "İlk cümle yeni türlerin çoğunlukla yaşayamadığını, ikincisi bir bölümünün hızla yayıldığını söyler. Bu karşıtlığı 'however' kurar.",
          wrong: [
            "Sonuç bildirir; çoğunun ölmesi, bir bölümünün hızla yayılmasına yol açmaz.",
            "Benzerlik bildirir; burada başarısız olanlarla başarılı olanlar karşılaştırılmaktadır.",
            "",
            "Aynı yönde bilgi ekler; oysa ikinci cümle ilkinin tersini söyler.",
            "Önceki cümleyi yeniden ifade eder; yayılma, hayatta kalamamanın başka bir anlatımı değildir."
          ],
          tr: "Ancak yeni gelenlerin küçük bir bölümü yerleşmekle kalmaz, endişe verici bir hızla da yayılır.",
          keywords: [["proportion","oran, bölüm"],["alarming","endişe verici"]],
          tip: "İki virgül arasındaki bağlaçta önceki cümleyle ilişkiye bak: zıtlık → however."
        },
        {
          id: "ex04-cl-1-2",
          type: "cloze",
          topic: "prepositions",
          level: 2,
          stem: "(2)",
          options: ["for","with","into","from","against"],
          answer: 3,
          why: "'Free somebody/something from' kalıbı 'bir şeyi olumsuz bir durumdan kurtarmak' demektir; türler avcı ve hastalıklardan kurtulmuştur.",
          wrong: [
            "'Freed for' bir amaç için serbest bırakılmayı anlatır; kurtulunan şeyi göstermez.",
            "Birliktelik bildirir; türler avcılarla birlikte değil, onlardan uzaktadır.",
            "Yön bildirir; avcıların 'içine' serbest kalmak anlamsızdır.",
            "",
            "'Free' fiiliyle kalıp oluşturmaz; karşıtlık ya da korunma bildirir."
          ],
          tr: "Avcılardan ve hastalıklardan kurtulan bu türler yerli yaban hayatına üstün gelebilir.",
          keywords: [["predator","avcı, yırtıcı"],["free from","-den kurtarmak"]],
          tip: "Uzaklaşma bildiren fiiller (free, protect, prevent, separate) çoğunlukla 'from' alır."
        },
        {
          id: "ex04-cl-1-3",
          type: "cloze",
          topic: "passive",
          level: 2,
          stem: "(3)",
          options: ["was transported","transported","has been transported","had transported","is being transported"],
          answer: 0,
          why: "Yılan eylemden etkilenir (edilgen) ve 'around the end of the Second World War' belirli bir geçmiş zamandır: past simple passive.",
          wrong: [
            "",
            "Etken çatıdır; yılan bir şeyi taşımamış, kendisi taşınmıştır.",
            "Çatı doğru olsa da belirli bir geçmiş zaman (savaşın bittiği sıralar) present perfect ile kullanılmaz.",
            "Hem etkendir hem de öncesine gönderme yapılacak başka bir geçmiş olay yoktur.",
            "Şu anda süren bir eylemi anlatır; olay 1940'larda gerçekleşmiştir."
          ],
          tr: "Kahverengi ağaç yılanı İkinci Dünya Savaşı'nın sona erdiği sıralarda Guam'a taşındı.",
          keywords: [["transport","taşımak"],["hidden","gizlenmiş"]],
          tip: "Önce çatıyı (özne yapan mı, etkilenen mi?), sonra zaman ifadesini denetle."
        },
        {
          id: "ex04-cl-1-4",
          type: "cloze",
          topic: "conjunctions",
          level: 2,
          stem: "(4)",
          options: ["unless","which is why","until","as if","in case"],
          answer: 1,
          why: "Kayıpların geri döndürülememesi, önlemenin daha akıllıca görülmesinin nedenidir. 'Which is why' önceki tümceyi neden, sonrasını sonuç yapar.",
          wrong: [
            "Koşul bildirir; kayıpların geri döndürülememesi uzman görüşüne bağlı değildir.",
            "",
            "Zaman sınırı bildirir; uzmanlar böyle düşününce kayıplar geri döndürülebilir hâle gelmez.",
            "Gerçek olmayan bir benzetme kurar; uzmanların görüşü ise gerçektir.",
            "Önlem amacı bildirir; burada önce gerçek bir neden, sonra onun sonucu verilir."
          ],
          tr: "Bu tür kayıplar nadiren geri döndürülebilir; uzmanların önlemeyi çok daha akıllıca görmesinin nedeni budur.",
          keywords: [["undo","geri almak"],["prevention","önleme"]],
          tip: "Which is why = bu yüzden (ardından sonuç); this is because = çünkü (ardından neden)."
        },
        {
          id: "ex04-cl-1-5",
          type: "cloze",
          topic: "academic_vocab",
          level: 3,
          stem: "(5)",
          options: ["intercept","accommodate","cultivate","imitate","compensate"],
          answer: 0,
          why: "Mallar, türler yerleşmeden önce denetlenir; amaç onları yolda yakalayıp durdurmaktır: intercept.",
          wrong: [
            "",
            "'Barındırmak, yer sağlamak' demektir; denetimin amacının tam tersidir.",
            "'Yetiştirmek' demektir; istilacıları çoğaltmak anlamına gelir.",
            "'Taklit etmek' demektir; denetimle ilgisi yoktur.",
            "'Tazmin etmek' demektir; istilacı türlere ödeme yapılması anlamsızdır."
          ],
          tr: "Pek çok ülke, olası istilacıları tutunmadan önce yakalamak için gelen malları titizlikle denetler.",
          keywords: [["intercept","yolda yakalamak, durdurmak"],["invader","istilacı"]],
          tip: "'In order to' ardından gelen fiil, ana cümledeki eylemin mantıklı amacı olmalıdır."
        }
      ]
    },
    {
      id: "ex04-cl-2",
      exam: "ex04",
      type: "cloze",
      topic: "cloze",
      level: 2,
      title: "Working from Anywhere",
      field: "sosyal bilimler",
      text: "Before 2020, working from home was a privilege (1)---- by relatively few employees. The pandemic changed this almost overnight, and many firms were surprised to find that output did not collapse. Several studies have since suggested that hybrid arrangements, under (2)---- staff divide the week between home and office, leave performance largely unchanged while reducing resignations. (3)----, fully remote work appears to carry certain hidden costs. New recruits, in particular, may struggle to (4)---- the informal knowledge that experienced colleagues pass on in corridors rather than in manuals. Managers, for their part, worry that chance conversations, from which new ideas often emerge, (5)---- altogether unless deliberate efforts are made to preserve them. The question facing most companies is thus no longer whether to allow remote work, but how to organise it well.",
      tr: "2020'den önce evden çalışma, görece az sayıda çalışanın yararlandığı bir ayrıcalıktı. Salgın bunu neredeyse bir gecede değiştirdi ve pek çok şirket üretimin çökmediğini görünce şaşırdı. O zamandan beri yapılan çeşitli araştırmalar, personelin haftayı ev ile ofis arasında bölüştürdüğü karma düzenlemelerin istifaları azaltırken performansı büyük ölçüde değiştirmediğini düşündürüyor. Buna karşılık, tamamen uzaktan çalışmanın bazı gizli maliyetleri var gibi görünüyor. Özellikle yeni işe başlayanlar, deneyimli meslektaşların kılavuzlarda değil koridorlarda aktardığı gayriresmî bilgiyi edinmekte zorlanabiliyor. Yöneticiler ise, yeni fikirlerin sıklıkla doğduğu rastlantısal sohbetlerin, korunmaları için bilinçli çaba gösterilmezse tamamen yok olacağından endişe ediyor. Dolayısıyla çoğu şirketin önündeki soru artık uzaktan çalışmaya izin verilip verilmeyeceği değil, bunun nasıl iyi düzenleneceğidir.",
      glossary: [
        ["privilege","ayrıcalık"],
        ["overnight","bir gecede, aniden"],
        ["output","üretim, çıktı"],
        ["hybrid arrangement","karma düzenleme"],
        ["resignation","istifa"],
        ["recruit","yeni çalışan"],
        ["chance (adj.)","rastlantısal"],
        ["deliberate","bilinçli, kasıtlı"]
      ],
      questions: [
        {
          id: "ex04-cl-2-1",
          type: "cloze",
          topic: "participles",
          level: 1,
          stem: "(1)",
          options: ["enjoying","to enjoy","enjoys","enjoyed","having enjoyed"],
          answer: 3,
          why: "'By relatively few employees' edilgen olduğunu gösterir: a privilege (which was) enjoyed by... Kısaltılmış sıfat tümcesinde V3 kullanılır.",
          wrong: [
            "Etken anlam verir; ayrıcalık bir şeyden yararlanmaz, ondan yararlanılır.",
            "Etken mastardır; ardından gelen 'by relatively few employees' ile bağdaşmaz.",
            "Çekimli fiildir; cümlenin zaten 'was' fiili vardır ve bağlayıcı yoktur.",
            "",
            "Etken ortaçtır; 'by' ile verilen yapan kişi edilgen yapı ister."
          ],
          tr: "2020'den önce evden çalışma, görece az sayıda çalışanın yararlandığı bir ayrıcalıktı.",
          keywords: [["enjoy a privilege","ayrıcalıktan yararlanmak"],["relatively","görece"]],
          tip: "İsimden sonraki boşluğu 'by + kişi' izliyorsa neredeyse her zaman V3 (kısaltılmış edilgen) gerekir."
        },
        {
          id: "ex04-cl-2-2",
          type: "cloze",
          topic: "relatives",
          level: 3,
          stem: "(2)",
          options: ["whom","which","that","what","whose"],
          answer: 1,
          why: "'Hybrid arrangements' öncülünü niteleyen edatlı sıfat tümcesi: under which = bu düzenlemeler kapsamında. Edattan sonra nesneler için 'which' gelir.",
          wrong: [
            "İnsanlar için kullanılır; öncül 'arrangements' cansızdır.",
            "",
            "Edattan hemen sonra 'that' ilgi zamiri kullanılamaz.",
            "Öncül alan bir ilgi zamiri değildir; 'the thing which' anlamına gelir.",
            "'Whose staff' birleşince 'divide' fiili öznesiz kalır."
          ],
          tr: "Personelin haftayı ev ile ofis arasında bölüştürdüğü karma düzenlemeler performansı büyük ölçüde değiştirmiyor.",
          keywords: [["arrangement","düzenleme"],["divide between","arasında bölmek"]],
          tip: "Edat + ilgi zamiri: insan → whom, insan dışı → which; that asla gelmez."
        },
        {
          id: "ex04-cl-2-3",
          type: "cloze",
          topic: "conjunctions",
          level: 2,
          stem: "(3)",
          options: ["As a result","For instance","By contrast","Similarly","In other words"],
          answer: 2,
          why: "Karma çalışmanın olumlu sonuçlarının ardından tamamen uzaktan çalışmanın gizli maliyetleri anlatılıyor; iki model karşılaştırılıyor.",
          wrong: [
            "Sonuç bildirir; karma çalışmanın iyi işlemesi tam uzaktan çalışmanın maliyetine yol açmaz.",
            "Örnek verir; gizli maliyet, önceki olumlu bulgunun örneği değildir.",
            "",
            "Benzerlik bildirir; biri olumlu, diğeri olumsuz iki model karşılaştırılıyor.",
            "Aynı fikri yeniden söyler; burada farklı bir çalışma biçimine geçilmiştir."
          ],
          tr: "Buna karşılık, tamamen uzaktan çalışmanın bazı gizli maliyetleri var gibi görünüyor.",
          keywords: [["by contrast","buna karşılık"],["hidden cost","gizli maliyet"]],
          tip: "Cümle başı bağlaçlarda iki cümlenin konusunu ve tonunu (+/−) yan yana yaz."
        },
        {
          id: "ex04-cl-2-4",
          type: "cloze",
          topic: "collocations",
          level: 2,
          stem: "(4)",
          options: ["abandon","conceal","disregard","revoke","acquire"],
          answer: 4,
          why: "Deneyimli meslektaşların aktardığı bilgiyi yeni gelenler 'edinir': 'acquire knowledge' yerleşik eşdizimdir.",
          wrong: [
            "'Terk etmek' demektir; yeni gelenler henüz sahip olmadıkları bilgiyi bırakamaz.",
            "'Gizlemek' demektir; yeni çalışanların sorunu bilgiyi saklamak değildir.",
            "'Göz ardı etmek' demektir; bunu yapmakta zorlanmak bir maliyet sayılmaz.",
            "'Resmen iptal etmek' demektir; izin ve yetkiler için kullanılır, bilgi için değil.",
            ""
          ],
          tr: "Yeni işe başlayanlar bu gayriresmî bilgiyi edinmekte zorlanabilir.",
          keywords: [["acquire","edinmek"],["pass on","aktarmak"]],
          tip: "Knowledge ile sık kullanılan fiiller: acquire, gain, share, apply."
        },
        {
          id: "ex04-cl-2-5",
          type: "cloze",
          topic: "tenses",
          level: 3,
          stem: "(5)",
          options: ["had disappeared","were disappearing","will disappear","have disappeared","would have disappeared"],
          answer: 2,
          why: "'Unless + present simple' birinci tip koşuldur; ana eylem gelecekte olası sonucu bildirir: will disappear.",
          wrong: [
            "Past perfect, 'unless ... are made' geniş zaman koşuluyla uyuşmaz.",
            "Geçmişte süren eylemdir; koşul bugüne ve geleceğe yöneliktir.",
            "",
            "Tamamlanmış bir olayı bildirir; korumak için çaba gösterilmesi koşuluyla çelişir.",
            "Üçüncü tip koşul kalıbıdır ve 'unless ... had been made' gerektirirdi."
          ],
          tr: "Yöneticiler, bilinçli çaba gösterilmezse rastlantısal sohbetlerin tamamen yok olacağından endişe ediyor.",
          keywords: [["altogether","tamamen"],["preserve","korumak"]],
          tip: "Özne ile fiil arasına giren ara tümceyi atla; zamanı 'if/unless' bölümünden çıkar."
        }
      ]
    },
    {
      id: "ex04-rd-1",
      exam: "ex04",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "Ripples in Space-Time",
      field: "fizik",
      text: "When Einstein published his general theory of relativity in 1915, he described gravity not as a force pulling objects together but as a curvature of space and time. The following year he noted that, if this picture was correct, accelerating masses should send ripples through space-time, much as a stone dropped into a pond disturbs its surface. He doubted, however, that so faint an effect would ever be observed, and in the 1930s he even came to question whether such waves existed at all.\n\nIndirect support arrived in the 1970s, when astronomers found that two dense stars orbiting each other were slowly spiralling closer, losing energy at precisely the rate the theory predicted. Direct proof took far longer. In September 2015, two detectors in the United States, some 3,000 kilometres apart, recorded an almost identical signal lasting a fraction of a second. It had been produced by two black holes that merged more than a billion years ago, and it altered the length of the instruments' four-kilometre arms by less than the width of a proton. Because lorries, earthquakes and even waves breaking on a distant shore can shake the equipment far more violently, a signal is taken seriously only if it turns up at widely separated sites at almost the same moment.\n\nWhat makes the achievement significant is less the confirmation of a century-old prediction than the window it has opened. Black holes emit no light, and for most of history astronomers could study only what shines. They can now, in effect, listen to events that no telescope could ever show them.",
      tr: "Einstein 1915'te genel görelilik kuramını yayımladığında, kütle çekimini nesneleri birbirine çeken bir kuvvet olarak değil, uzay ve zamanın eğriliği olarak betimledi. Ertesi yıl, bu tablo doğruysa ivmelenen kütlelerin, gölete atılan bir taşın yüzeyi dalgalandırması gibi, uzay-zamanda dalgacıklar yayması gerektiğini belirtti. Ancak bu kadar zayıf bir etkinin bir gün gözlemlenebileceğinden kuşkuluydu; 1930'larda bu tür dalgaların var olup olmadığını bile sorgular hâle geldi.\n\nDolaylı destek 1970'lerde geldi: gökbilimciler, birbirinin çevresinde dönen iki yoğun yıldızın, tam da kuramın öngördüğü hızda enerji kaybederek sarmal biçimde yavaşça yaklaştığını buldu. Doğrudan kanıt çok daha uzun sürdü. Eylül 2015'te Amerika Birleşik Devletleri'nde birbirinden yaklaşık 3.000 kilometre uzaktaki iki algılayıcı, saniyenin küçük bir bölümü kadar süren neredeyse özdeş bir sinyal kaydetti. Sinyali, bir milyar yıldan daha uzun süre önce birleşen iki kara delik üretmişti ve aygıtların dört kilometrelik kollarının uzunluğunu bir protonun genişliğinden daha az değiştirmişti. Kamyonlar, depremler ve hatta uzak bir kıyıya vuran dalgalar düzeneği çok daha şiddetli sarsabildiği için, bir sinyal ancak birbirinden çok uzak noktalarda neredeyse aynı anda belirirse ciddiye alınır.\n\nBu başarıyı önemli kılan, yüz yıllık bir öngörünün doğrulanmasından çok, açtığı penceredir. Kara delikler ışık yaymaz ve gökbilimciler tarihin büyük bölümünde yalnızca parlayanı inceleyebilmiştir. Artık hiçbir teleskobun onlara gösteremeyeceği olayları âdeta dinleyebiliyorlar.",
      glossary: [
        ["curvature","eğrilik"],
        ["accelerate","ivmelenmek"],
        ["ripple","dalgacık"],
        ["faint","zayıf, belli belirsiz"],
        ["orbit","yörüngede dönmek"],
        ["spiral","sarmal biçimde hareket etmek"],
        ["merge","birleşmek"],
        ["emit","yaymak"],
        ["in effect","âdeta, fiilen"]
      ],
      questions: [
        {
          id: "ex04-rd-1-1",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "It can be inferred from the passage that Einstein ----.",
          options: [
            "abandoned his general theory of relativity during the 1930s",
            "predicted the waves before he had published his general theory",
            "designed an early instrument to search for ripples in space-time",
            "thought that the waves would be observed within a few decades",
            "was not always confident about the waves his own theory implied"
          ],
          answer: 4,
          why: "Birinci paragrafta Einstein'ın dalgaları öngördüğü, ama gözlemlenebileceklerinden kuşku duyduğu ve 1930'larda varlıklarını bile sorguladığı söylenir. Bundan görüşünün hep kesin olmadığı çıkar.",
          wrong: [
            "1930'larda sorguladığı şey kuramın kendisi değil, dalgaların varlığıdır.",
            "Dalgalardan kuram yayımlandıktan bir yıl sonra söz etmiştir.",
            "Metinde Einstein'ın bir aygıt tasarladığına dair hiçbir bilgi yoktur.",
            "Metin bunun tersini söyler: gözlemlenebileceklerinden kuşkuluydu.",
            ""
          ],
          tr: "Parçadan, Einstein'ın kendi kuramının işaret ettiği dalgalardan her zaman emin olmadığı çıkarılabilir.",
          keywords: [["imply","işaret etmek, içermek"],["confident","emin"]],
          tip: "Çıkarım sorularında metindeki iki bilgiyi birleştir; 'neyi sorguladı?' gibi nesne ayrımlarına dikkat et."
        },
        {
          id: "ex04-rd-1-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "According to the passage, the observations made in the 1970s ----.",
          options: [
            "recorded the merging of two dense stars for the first time",
            "showed that stars lose energy faster than the theory predicted",
            "agreed with the theory but did not detect the waves themselves",
            "were rejected because they came from only a single detector",
            "offered direct proof that was later confirmed by two detectors"
          ],
          answer: 2,
          why: "Metin gözlemleri 'indirect support' olarak adlandırır: enerji kaybı kuramla örtüşmüştür, ama 'direct proof' ancak 2015'te gelmiştir.",
          wrong: [
            "Yıldızlar birleşmemiş, yalnızca yavaşça yaklaşmıştır.",
            "Enerji kaybı kuramın öngördüğü hızla tam olarak aynıdır.",
            "",
            "Metinde bu gözlemlerin reddedildiği söylenmez; algılayıcılar 2015'e aittir.",
            "Metin bunları 'indirect support' olarak niteler; doğrudan kanıt 2015'te gelmiştir."
          ],
          tr: "Parçaya göre 1970'lerde yapılan gözlemler kuramla uyuşmuş, ancak dalgaların kendisini saptamamıştır.",
          keywords: [["indirect","dolaylı"],["detect","saptamak"]],
          tip: "Direct / indirect gibi karşıt sıfatlar detay sorularında sıkça tuzak olur; altını çizerek oku."
        },
        {
          id: "ex04-rd-1-3",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The author mentions lorries, earthquakes and breaking waves in order to ----.",
          options: [
            "show that the detectors were built in unsuitable locations",
            "give examples of other natural sources of gravitational waves",
            "suggest that the signal of 2015 may have been a false alarm",
            "explain why a reading from a single site is not relied upon",
            "illustrate how violently black holes collide with each other"
          ],
          answer: 3,
          why: "Cümle 'Because' ile başlar: bu sarsıntılar yüzünden bir sinyal ancak uzak noktalarda aynı anda görülürse ciddiye alınır.",
          wrong: [
            "Yer seçiminin yanlış olduğu yönünde bir eleştiri yoktur.",
            "Bunlar kütle çekim dalgası kaynağı değil, düzeneği sarsan parazitlerdir.",
            "Metin sinyalin iki kara delikten geldiğini kesin olarak bildirir.",
            "",
            "Sarsıntılar kara deliklerle değil, yeryüzündeki gürültüyle ilgilidir."
          ],
          tr: "Yazar kamyonlardan, depremlerden ve kıyıya vuran dalgalardan, tek bir noktadan alınan ölçüme neden güvenilmediğini açıklamak için söz eder.",
          keywords: [["reading","ölçüm değeri"],["rely upon","-e güvenmek"]],
          tip: "'In order to' sorularında örneğin geçtiği cümlenin ana tümcesini oku; amaç oradadır."
        },
        {
          id: "ex04-rd-1-4",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "According to the author, the detection of 2015 matters chiefly because it ----.",
          options: [
            "gave access to events that telescopes cannot reveal",
            "settled a dispute about whether Einstein was right",
            "proved that black holes are more common than thought",
            "made it possible to photograph black holes in detail",
            "showed that conventional telescopes are out of date"
          ],
          answer: 0,
          why: "'Less the confirmation ... than the window it has opened' yapısı asıl önemi ikinci ögeye verir: ışık yaymayan olayların incelenebilmesi.",
          wrong: [
            "",
            "Yazar doğrulamanın daha az önemli olduğunu 'less ... than' yapısıyla belirtir.",
            "Kara deliklerin sayısı ya da yaygınlığı hakkında bilgi yoktur.",
            "Metin olayların görülmesinden değil, âdeta dinlenmesinden söz eder.",
            "Teleskopların modasının geçtiği söylenmez; yalnızca göremeyecekleri olaylar vardır."
          ],
          tr: "Yazara göre 2015'teki saptama, esas olarak teleskopların gösteremediği olaylara erişim sağladığı için önemlidir.",
          keywords: [["access","erişim"],["reveal","ortaya çıkarmak"]],
          tip: "'Less X than Y' = X'ten çok Y; yazarın vurgusu her zaman Y üzerindedir."
        }
      ]
    },
    {
      id: "ex04-rd-2",
      exam: "ex04",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "After Penicillin",
      field: "sağlık",
      text: "The story of penicillin is usually told as a happy accident: in 1928 Alexander Fleming returned from holiday to find that a mould had killed the bacteria on one of his culture plates. The tale is true as far as it goes, yet it leaves out what happened next, which was very little. Fleming found the substance unstable and hard to extract, and his published account attracted scant attention. Only a decade later did a team at Oxford begin to purify enough of it to treat patients, and only when American firms learned to grow the mould in vast tanks did the drug become widely available, towards the end of the Second World War.\n\nIn the golden age that followed, researchers screened soil samples from around the globe and discovered most of the major classes of antibiotics in use today. Then the supply ran dry. Soil microbes kept yielding substances that were already known, and companies turned to more lucrative fields. The economics are unforgiving: a new antibiotic is taken for a week or two rather than for life, and doctors are rightly urged to hold it in reserve so that resistance develops slowly. The very caution that protects patients thus deprives manufacturers of sales.\n\nSome scientists now place their hopes in computers that can sift through millions of molecules in days, and several promising candidates have emerged in this way. Such tools, however, address only half the problem. Unless governments find ways of rewarding firms for drugs that are meant to be used sparingly, the next discovery may, like Fleming's, sit on a shelf.",
      tr: "Penisilinin öyküsü genellikle mutlu bir rastlantı olarak anlatılır: 1928'de Alexander Fleming tatilden döndüğünde, bir küfün kültür kaplarından birindeki bakterileri öldürdüğünü gördü. Öykü anlattığı kadarıyla doğrudur, ama sonrasında olanı, yani neredeyse hiçbir şey olmadığını atlar. Fleming maddeyi kararsız ve elde edilmesi zor buldu; yayımladığı yazı da pek ilgi görmedi. Oxford'daki bir ekip ancak on yıl sonra hastaları tedavi etmeye yetecek kadarını saflaştırmaya başladı; ilaç da ancak Amerikan şirketleri küfü dev tanklarda yetiştirmeyi öğrendiğinde, İkinci Dünya Savaşı'nın sonlarına doğru yaygın olarak bulunabilir hâle geldi.\n\nBunu izleyen altın çağda araştırmacılar dünyanın dört bir yanından toprak örneklerini taradı ve bugün kullanılan başlıca antibiyotik sınıflarının çoğunu keşfetti. Sonra kaynak kurudu. Toprak mikropları hep zaten bilinen maddeleri veriyordu ve şirketler daha kazançlı alanlara yöneldi. İşin ekonomisi acımasızdır: yeni bir antibiyotik ömür boyu değil, bir iki hafta alınır; doktorlardan da direncin yavaş gelişmesi için haklı olarak onu yedekte tutmaları istenir. Böylece hastaları koruyan tedbirin ta kendisi üreticileri satıştan yoksun bırakır.\n\nBazı bilim insanları artık umutlarını milyonlarca molekülü günler içinde eleyebilen bilgisayarlara bağlıyor ve bu yolla umut verici birkaç aday ortaya çıktı. Ancak bu tür araçlar sorunun yalnızca yarısını çözüyor. Hükûmetler, idareli kullanılması amaçlanan ilaçlar için şirketleri ödüllendirmenin yollarını bulmazsa, bir sonraki keşif de Fleming'inki gibi rafta kalabilir.",
      glossary: [
        ["mould","küf"],
        ["scant","çok az, yetersiz"],
        ["purify","saflaştırmak"],
        ["screen","taramak"],
        ["yield","vermek, üretmek"],
        ["lucrative","kazançlı"],
        ["hold in reserve","yedekte tutmak"],
        ["deprive of","-den yoksun bırakmak"],
        ["sift through","eleyerek incelemek"],
        ["sparingly","idareli biçimde"]
      ],
      questions: [
        {
          id: "ex04-rd-2-1",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "What does the author think of the usual account of Fleming's discovery?",
          options: [
            "It was invented later in order to make the scientist famous.",
            "It is accurate but leaves out an important part of the story.",
            "It gives too much credit to the American drug companies.",
            "It describes in detail how penicillin reached the public.",
            "It wrongly suggests that chance played a part in the event."
          ],
          answer: 1,
          why: "'True as far as it goes, yet it leaves out what happened next' ifadesi, öykünün doğru ama eksik olduğunu belirtir.",
          wrong: [
            "Yazar öykünün doğru olduğunu ('true as far as it goes') açıkça söyler.",
            "",
            "Olağan anlatı şirketlerden söz etmez; onları ekleyen yazarın kendisidir.",
            "Yazarın yakındığı şey tam da sonrasının anlatılmamasıdır.",
            "Yazar rastlantı unsurunu reddetmez, öyküyü doğru kabul eder."
          ],
          tr: "Yazar Fleming'in keşfine ilişkin olağan anlatı hakkında ne düşünüyor? Doğrudur ama öykünün önemli bir bölümünü dışarıda bırakır.",
          keywords: [["account","anlatı"],["leave out","dışarıda bırakmak"]],
          tip: "'True as far as it goes, yet ...' kısmi onaydır; cevap hem olumlu hem eleştirel öge içermelidir."
        },
        {
          id: "ex04-rd-2-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The word 'unforgiving' in the second paragraph is closest in meaning to ----.",
          options: ["harsh","unclear","unfamiliar","dishonest","outdated"],
          answer: 0,
          why: "İki noktadan sonra gelen açıklama (kısa kullanım, yedekte tutma, düşük satış) koşulların şirketler için acımasız, yani 'harsh' olduğunu gösterir.",
          wrong: [
            "",
            "Yazar ekonomik nedenleri açıkça sıralar; belirsizlik söz konusu değildir.",
            "Durumun bilinmemesinden değil, üreticiler için zorluğundan söz edilir.",
            "Aldatma ya da sahtekârlık anlatılmaz; nedenler meşrudur.",
            "Koşullar bugün de geçerlidir; eskimişlik anlamı yoktur."
          ],
          tr: "İkinci paragraftaki 'unforgiving' sözcüğü anlamca 'acımasız, sert' sözcüğüne en yakındır.",
          keywords: [["harsh","sert, acımasız"],["unforgiving","acımasız, affetmeyen"]],
          tip: "Sözcükten sonra iki nokta varsa ardından gelen açıklama sözcüğün tanımı gibidir."
        },
        {
          id: "ex04-rd-2-3",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "According to the passage, new antibiotics bring in little money partly because ----.",
          options: [
            "patients have to go on taking them for the rest of their lives",
            "bacteria become resistant to them as soon as they are sold",
            "governments oblige companies to sell them at a low price",
            "doctors are advised to prescribe them only when necessary",
            "they are extracted from soil samples at enormous expense"
          ],
          answer: 3,
          why: "'Doctors are rightly urged to hold it in reserve' ve ardından gelen 'deprives manufacturers of sales' bu nedeni verir; seçenek aynı fikri başka sözcüklerle söyler.",
          wrong: [
            "Metin tersini söyler: ömür boyu değil, bir iki hafta kullanılırlar.",
            "Direncin hemen değil, yavaş gelişmesi için ilaç yedekte tutulur.",
            "Metinde fiyat denetiminden söz edilmez.",
            "",
            "Toprak örnekleri eski keşif yöntemidir; maliyet bilgisi verilmez."
          ],
          tr: "Parçaya göre yeni antibiyotikler az para kazandırır; bunun bir nedeni doktorlara bunları yalnızca gerektiğinde yazmalarının önerilmesidir.",
          keywords: [["prescribe","reçete yazmak"],["bring in","kazandırmak"]],
          tip: "'Partly because' metindeki nedenlerden yalnızca birini sorar; nedenleri numaralandırıp seçeneklerle eşleştir."
        },
        {
          id: "ex04-rd-2-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "By comparing a future discovery to Fleming's in the final sentence, the author implies that ----.",
          options: [
            "computers are bound to repeat the mistakes of early scientists",
            "finding a useful drug is no guarantee that it will be developed",
            "the most valuable discoveries in medicine are made by accident",
            "scientists should publish their results more quickly than he did",
            "new antibiotics will prove as unstable as penicillin once did"
          ],
          answer: 1,
          why: "Fleming'in keşfi yıllarca geliştirilmeden kalmıştı. 'Sit on a shelf' benzetmesi, teşvik olmazsa yeni bir keşfin de aynı biçimde kullanılmadan kalabileceğini ima eder.",
          wrong: [
            "Eleştirilen bilgisayarlar değil, geliştirmeye yönelik teşvikin yokluğudur.",
            "",
            "Karşılaştırma rastlantıyla değil, keşfin rafta kalmasıyla ilgilidir.",
            "Fleming sonuçlarını yayımlamıştır; sorun ilgi görmemesidir.",
            "Kararsızlık Fleming'e özgü bir teknik sorundur; gelecekle ilgili böyle bir iddia yoktur."
          ],
          tr: "Yazar son cümlede gelecekteki bir keşfi Fleming'inkine benzeterek, yararlı bir ilaç bulmanın onun geliştirileceğinin güvencesi olmadığını ima eder.",
          keywords: [["guarantee","güvence"],["sit on a shelf","rafta kalmak"]],
          tip: "Benzetme sorularında iki tarafın ortak yönünü bul; o ortaklık metnin başka bir yerinde zaten anlatılmıştır."
        }
      ]
    },
    {
      id: "ex04-rd-3",
      exam: "ex04",
      type: "reading",
      topic: "reading",
      level: 3,
      title: "What the Pay Gap Measures",
      field: "ekonomi",
      text: "Across the wealthy countries of the OECD, the typical woman working full-time earns roughly a tenth less than the typical man. The figure is often read as the extent to which women are underpaid for the same job. In fact it compares all men with all women, whatever their occupation, and so captures something both broader and harder to remedy. When researchers compare people in the same post at the same firm, the difference shrinks considerably, although it seldom vanishes.\n\nMuch of the remainder can be traced to parenthood. In many countries the earnings of men and women follow similar paths until the birth of a first child, at which point women's fall sharply and rarely recover in full, whereas men's barely change. The Nobel-winning economist Claudia Goldin has drawn attention to what she calls 'greedy jobs': posts in law or finance, say, that pay disproportionately well for long and unpredictable hours. Since someone must be available when a child falls ill, couples often find it profitable for one partner to take such a job and the other to accept a more flexible one. That the latter is usually the woman owes much to social expectation.\n\nIf this account is right, laws demanding equal pay for equal work, necessary though they are, will not by themselves close the gap. What is needed is a change in how work is organised, so that employees can stand in for one another and flexibility no longer carries such a heavy price. American pharmacies have already moved in this direction, and the gap among pharmacists is now among the smallest in any well-paid profession.",
      tr: "OECD'nin zengin ülkelerinde, tam zamanlı çalışan tipik bir kadın tipik bir erkekten kabaca onda bir oranında daha az kazanıyor. Bu rakam çoğu zaman kadınlara aynı iş için ne kadar eksik ödendiğinin ölçüsü olarak okunur. Aslında ise mesleklerine bakmaksızın tüm erkekleri tüm kadınlarla karşılaştırır; dolayısıyla hem daha geniş hem de giderilmesi daha zor bir şeyi yansıtır. Araştırmacılar aynı şirkette aynı görevdeki kişileri karşılaştırdığında fark hatırı sayılır ölçüde küçülür, ama nadiren tümüyle kaybolur.\n\nGeri kalanın büyük bölümü ebeveynliğe bağlanabilir. Pek çok ülkede erkeklerin ve kadınların kazançları ilk çocuğun doğumuna kadar benzer bir yol izler; bu noktada kadınlarınki hızla düşer ve nadiren tümüyle toparlanır, erkeklerinki ise neredeyse hiç değişmez. Nobel ödüllü ekonomist Claudia Goldin, 'açgözlü işler' dediği işlere dikkat çekmiştir: örneğin hukuk ya da finans alanında, uzun ve öngörülemeyen saatler karşılığında orantısız derecede iyi ödeyen görevler. Çocuk hastalandığında birinin müsait olması gerektiğinden, çiftler çoğu zaman eşlerden birinin böyle bir iş, diğerinin ise daha esnek bir iş almasını kazançlı bulur. İkincisinin genellikle kadın olması büyük ölçüde toplumsal beklentilerden kaynaklanır.\n\nBu açıklama doğruysa, eşit işe eşit ücret isteyen yasalar gerekli olmakla birlikte tek başlarına farkı kapatmayacaktır. Gereken, işin düzenlenme biçiminde bir değişikliktir; öyle ki çalışanlar birbirinin yerine geçebilsin ve esneklik artık bu kadar ağır bir bedel taşımasın. Amerikan eczaneleri şimdiden bu yönde ilerlemiştir ve eczacılar arasındaki fark bugün iyi ücretli meslekler arasındaki en küçük farklardan biridir.",
      glossary: [
        ["underpaid","düşük ücret alan"],
        ["remedy","gidermek, çare bulmak"],
        ["shrink","küçülmek"],
        ["vanish","kaybolmak"],
        ["trace to","-e bağlamak, kökenini bulmak"],
        ["disproportionately","orantısız biçimde"],
        ["owe to","-den kaynaklanmak"],
        ["stand in for","yerine geçmek"],
        ["flexible","esnek"]
      ],
      questions: [
        {
          id: "ex04-rd-3-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "According to the passage, the commonly quoted pay gap figure ----.",
          options: [
            "disappears when people in the same post are compared",
            "is based only on couples who have at least one child",
            "is mistaken for a measure of unequal pay for identical work",
            "takes the occupations of men and women into account",
            "exaggerates a problem that has largely been solved"
          ],
          answer: 2,
          why: "'Often read as the extent to which women are underpaid for the same job. In fact ...' bölümü, rakamın yaygın olarak yanlış yorumlandığını gösterir.",
          wrong: [
            "Fark küçülür ama 'seldom vanishes', yani nadiren tümüyle kaybolur.",
            "Rakam tüm kadınlarla tüm erkekleri karşılaştırır.",
            "",
            "Metin 'whatever their occupation' der; meslekler dikkate alınmaz.",
            "Yazar sorunun daha geniş ve giderilmesi daha zor olduğunu söyler."
          ],
          tr: "Parçaya göre sık alıntılanan ücret farkı rakamı, aynı iş için eşitsiz ücretin ölçüsü sanılmaktadır.",
          keywords: [["mistake for","... sanmak"],["identical","aynı, özdeş"]],
          tip: "'Often read as ... In fact ...' kalıbı yaygın yanlış ile gerçeği ayırır; detay soruları bu ayrımı sever."
        },
        {
          id: "ex04-rd-3-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The phrase 'the latter' in the second paragraph refers to ----.",
          options: [
            "the partner with the higher income",
            "the child who needs to be looked after",
            "the economist who studied such couples",
            "the employer who offers flexible hours",
            "the partner with the more flexible job"
          ],
          answer: 4,
          why: "Önceki cümlede iki eş anılır: biri 'such a job' alır, diğeri daha esnek bir işi kabul eder. 'The latter' ikinciyi, yani daha esnek işteki eşi gösterir.",
          wrong: [
            "Yüksek kazanç 'greedy job' alan ilk eşe aittir; 'the latter' ikinci anılandır.",
            "Çocuk, 'one partner ... the other' ikilisinin parçası değildir; ayrıca 'the woman' ile özdeşleşemez.",
            "Ekonomist daha önceki bir cümlede geçer ve bu karşılaştırmanın dışındadır.",
            "Metinde işveren iki ögeden biri olarak anılmaz.",
            ""
          ],
          tr: "İkinci paragraftaki 'the latter' ifadesi, daha esnek işteki eşe gönderme yapar.",
          keywords: [["the latter","ikincisi"],["flexible","esnek"]],
          tip: "The former = ilk anılan, the latter = son anılan. Önceki cümledeki ikiliyi bul ve cevabı yerine koyup oku."
        },
        {
          id: "ex04-rd-3-3",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The author mentions American pharmacists in order to ----.",
          options: [
            "give an example of what Goldin calls a 'greedy job'",
            "prove that equal-pay laws are strictly enforced there",
            "show that reorganising work can narrow the gap",
            "argue that women should avoid careers in law or finance",
            "suggest that small gaps occur only in low-paid work"
          ],
          answer: 2,
          why: "Bir önceki cümle işin düzenlenme biçiminin değişmesi gerektiğini söyler; eczaneler 'already moved in this direction' ile bunun işe yaradığına kanıt olur.",
          wrong: [
            "Açgözlü işlere örnek olarak hukuk ve finans verilir; eczacılık tersine bir örnektir.",
            "Paragraf yasaların tek başına yetmeyeceğini savunur; uygulamadan söz etmez.",
            "",
            "Yazar kadınlara meslek önerisinde bulunmaz.",
            "Eczacılık metinde iyi ücretli bir meslek olarak geçer."
          ],
          tr: "Yazar Amerikalı eczacılardan, işin yeniden düzenlenmesinin farkı daraltabileceğini göstermek için söz eder.",
          keywords: [["narrow","daraltmak"],["profession","meslek"]],
          tip: "Örneğin amacını bulmak için örnekten hemen önceki genel yargıyı oku."
        },
        {
          id: "ex04-rd-3-4",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "Which of the following best expresses the main idea of the passage?",
          options: [
            "Equal-pay laws have failed and ought to be replaced by measures which encourage parents to work longer hours.",
            "Women earn less than men chiefly because employers refuse to hire them for well-paid posts in law and finance.",
            "Once women have returned to work after having a child, their earnings soon catch up with those of their partners.",
            "The difference between men's and women's earnings has been overstated and will vanish without any intervention.",
            "The gap has more to do with the structure of work and family life than with unequal pay for the same job."
          ],
          answer: 4,
          why: "Metin önce farkın 'aynı işe farklı ücret' olmadığını, sonra ebeveynlik ve 'açgözlü işler' ile açıklandığını, en sonunda da işin düzenlenmesinin değişmesi gerektiğini anlatır.",
          wrong: [
            "Yazar yasaları 'necessary' olarak niteler; daha uzun çalışmayı da önermez.",
            "Metin işe alımda ret değil, çiftlerin iş bölümü ve esneklikten söz eder.",
            "Metin kadın kazancının nadiren tümüyle toparlandığını söyler.",
            "Yazar farkın kapanması için işin düzenlenmesinde değişiklik gerektiğini savunur.",
            ""
          ],
          tr: "Parçanın ana fikri: Fark, aynı işe eşitsiz ücretten çok, çalışma ve aile yaşamının yapısıyla ilgilidir.",
          keywords: [["structure","yapı"],["intervention","müdahale"]],
          tip: "Ana fikir seçeneği her paragrafı kapsamalıdır; tek paragrafa uyan ya da aşırı yargı içerenleri ele."
        }
      ]
    },
    {
      id: "ex04-rd-4",
      exam: "ex04",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "The Heat Beneath Our Feet",
      field: "enerji",
      text: "Unlike the wind and the sun, the heat beneath our feet never takes a break. Geothermal power stations, which use underground steam or hot water to drive turbines, can run day and night in all weathers, and Iceland, Kenya and Turkey all draw on them. Even so, geothermal sources supply less than one per cent of the world's electricity. The reason is largely geological: conventional plants need not only high temperatures at accessible depths but also water, and rock permeable enough for it to flow through. This combination is found mainly near the edges of tectonic plates.\n\nEngineers are now trying to dispense with this lucky coincidence. In so-called enhanced systems, water is pumped down a deep well into hot but dry rock, forced through artificially created cracks, and brought back to the surface through a second well. Ironically, many of the drilling techniques were perfected by the oil and gas industry. Costs have been falling as a result, and supporters claim that the method could eventually make geothermal power available almost anywhere.\n\nThe approach is not without risk. Injecting fluid at high pressure can trigger earthquakes, and a project in the Swiss city of Basel was abandoned after tremors in 2006 damaged buildings. Careful monitoring and the choice of sites well away from cities can reduce the danger, though not eliminate it. Deep drilling also remains expensive, and investors must commit large sums before they know how much heat a site will yield. Whether enhanced geothermal energy becomes a pillar of the power supply or a costly niche will therefore depend as much on patient financing as on engineering.",
      tr: "Rüzgârın ve güneşin aksine, ayaklarımızın altındaki ısı hiç mola vermez. Türbinleri çalıştırmak için yer altındaki buharı ya da sıcak suyu kullanan jeotermal santraller her havada gece gündüz çalışabilir; İzlanda, Kenya ve Türkiye'nin hepsi bunlardan yararlanır. Buna karşın jeotermal kaynaklar dünya elektriğinin yüzde birinden azını sağlar. Bunun nedeni büyük ölçüde jeolojiktir: geleneksel santrallerin yalnızca erişilebilir derinliklerde yüksek sıcaklığa değil, suya ve suyun içinden akabileceği kadar geçirgen kayaya da ihtiyacı vardır. Bu birleşim başlıca tektonik levhaların kenarlarında bulunur.\n\nMühendisler şimdi bu şanslı rastlantıya gerek bırakmamaya çalışıyor. Geliştirilmiş denen sistemlerde su, derin bir kuyudan sıcak ama kuru kayanın içine pompalanır, yapay olarak oluşturulmuş çatlaklardan geçirilir ve ikinci bir kuyudan yüzeye geri getirilir. İşin ironik yanı, kullanılan sondaj tekniklerinin çoğunun petrol ve gaz endüstrisi tarafından geliştirilmiş olmasıdır. Bunun sonucunda maliyetler düşmektedir ve destekçiler yöntemin sonunda jeotermal enerjiyi neredeyse her yerde kullanılabilir kılabileceğini öne sürüyor.\n\nYaklaşım risksiz değildir. Yüksek basınçla sıvı basmak depremleri tetikleyebilir; İsviçre'nin Basel kentindeki bir proje, 2006'daki sarsıntıların binalara zarar vermesinin ardından terk edildi. Dikkatli izleme ve şehirlerden uzak yerlerin seçilmesi tehlikeyi azaltabilir, ama ortadan kaldıramaz. Derin sondaj da hâlâ pahalıdır ve yatırımcılar bir sahanın ne kadar ısı vereceğini bilmeden büyük meblağlar bağlamak zorundadır. Dolayısıyla geliştirilmiş jeotermal enerjinin elektrik arzının temel direklerinden biri mi yoksa pahalı bir niş mi olacağı, mühendislik kadar sabırlı finansmana da bağlı olacaktır.",
      glossary: [
        ["draw on","-den yararlanmak"],
        ["accessible","erişilebilir"],
        ["permeable","geçirgen"],
        ["tectonic plate","tektonik levha"],
        ["dispense with","-siz yapmak, gerek duymamak"],
        ["well","kuyu"],
        ["trigger","tetiklemek"],
        ["tremor","sarsıntı"],
        ["yield","vermek, sağlamak"],
        ["pillar","temel direk"]
      ],
      questions: [
        {
          id: "ex04-rd-4-1",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "According to the passage, geothermal energy makes only a small contribution to world electricity mainly because ----.",
          options: [
            "the natural conditions it requires occur in relatively few places",
            "the power stations have to be shut down whenever the weather is bad",
            "most countries are unaware that they possess underground heat",
            "the steam it depends on is quickly used up by the turbines",
            "wind and solar energy have proved more dependable sources"
          ],
          answer: 0,
          why: "'The reason is largely geological' cümlesi, gereken sıcaklık, su ve geçirgen kaya birleşiminin başlıca levha kenarlarında bulunduğunu açıklar.",
          wrong: [
            "",
            "Metin santrallerin her havada gece gündüz çalışabildiğini söyler.",
            "Metinde ülkelerin habersiz olduğuna dair bilgi yoktur.",
            "Buharın tükenmesinden söz edilmez; ısının hiç mola vermediği belirtilir.",
            "Jeotermal, rüzgâr ve güneşten daha kesintisiz bir kaynak olarak sunulur."
          ],
          tr: "Parçaya göre jeotermal enerjinin dünya elektriğine katkısının az olması, gerektirdiği doğal koşulların görece az yerde bulunmasındandır.",
          keywords: [["contribution","katkı"],["occur","bulunmak, meydana gelmek"]],
          tip: "'The reason is ...' metindeki hazır cevaptır; detay sorusunda önce böyle işaret cümlelerini tara."
        },
        {
          id: "ex04-rd-4-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The phrase 'dispense with' in the second paragraph is closest in meaning to ----.",
          options: ["look for","give out","build on","do without","put off"],
          answer: 3,
          why: "Sonraki cümle, kuru kayaya su basılıp yapay çatlaklar açıldığını, yani doğal su ve geçirgenliğe gerek kalmadığını anlatır: dispense with = onsuz yapmak.",
          wrong: [
            "Mühendisler bu rastlantıyı aramıyor; onsuz çalışan bir sistem kuruyor.",
            "'Dispense' tek başına 'dağıtmak' olabilir; ama 'dispense with' farklı anlamdadır.",
            "Rastlantıyı temel alıp geliştirmiyorlar, ona bağımlılıktan kurtulmaya çalışıyorlar.",
            "",
            "'Ertelemek' demektir; bir rastlantının ertelenmesi anlamsızdır."
          ],
          tr: "İkinci paragraftaki 'dispense with' ifadesi anlamca 'onsuz yapmak' ifadesine en yakındır.",
          keywords: [["do without","onsuz idare etmek"],["coincidence","rastlantı"]],
          tip: "Bir fiil edatla kullanılınca anlamı değişebilir; tek başına bildiğin anlamı veren seçeneğe hemen atlama."
        },
        {
          id: "ex04-rd-4-3",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "The author uses the word 'Ironically' because ----.",
          options: [
            "the oil and gas industry has tried to prevent the spread of the new method",
            "a fossil fuel industry has helped to advance a cleaner source of energy",
            "techniques that were designed to cut costs have made drilling more expensive",
            "enhanced systems use far more oil and gas than conventional plants ever did",
            "drilling for oil and gas is safer than drilling for underground heat"
          ],
          answer: 1,
          why: "İroni beklenmedik karşıtlıktır: fosil yakıt endüstrisinin geliştirdiği sondaj teknikleri, ona alternatif olan temiz bir enerji kaynağının önünü açmıştır.",
          wrong: [
            "Metinde engelleme değil, tekniklerin geliştirilmesine katkı anlatılır.",
            "",
            "Metin tersine maliyetlerin düştüğünü söyler.",
            "Sistemlerin petrol ya da gaz tükettiğine dair bilgi yoktur.",
            "Metin iki sondaj türünün güvenliğini karşılaştırmaz."
          ],
          tr: "Yazar 'Ironically' sözcüğünü, fosil yakıt endüstrisi daha temiz bir enerji kaynağının gelişmesine yardım ettiği için kullanır.",
          keywords: [["ironically","ironik biçimde"],["advance","ilerletmek"]],
          tip: "'Ironically, surprisingly, paradoxically' gördüğünde beklenti ile gerçek arasındaki karşıtlığı kendi sözlerinle kur."
        },
        {
          id: "ex04-rd-4-4",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The author's attitude towards enhanced geothermal systems can best be described as ----.",
          options: ["wholly enthusiastic","interested but cautious","openly hostile","amused and dismissive","resigned and pessimistic"],
          answer: 1,
          why: "Yazar yöntemin vaadini de risklerini de anlatır ve 'Whether ... or ...' ile sonucu açık bırakır; bu, ilgili ama temkinli bir tutumdur.",
          wrong: [
            "Son paragraf deprem riskini ve yüksek maliyeti vurgular; coşku koşulsuz değildir.",
            "",
            "Yazar potansiyeli de aktarır; düşmanca bir dil kullanmaz.",
            "Tek bir 'ironically' alay anlamına gelmez; konu ciddiyetle ele alınır.",
            "Yöntemin enerji arzının temel direği olabileceği olasılığı açık bırakılır."
          ],
          tr: "Yazarın geliştirilmiş jeotermal sistemlere yönelik tutumu en iyi 'ilgili ama temkinli' olarak betimlenebilir.",
          keywords: [["attitude","tutum"],["cautious","temkinli"]],
          tip: "Hem yarar hem risk sayılıp sonuç 'whether ... or' ile açık bırakılıyorsa tutum dengeli ya da temkinlidir."
        }
      ]
    },
    {
      id: "ex04-rd-5",
      exam: "ex04",
      type: "reading",
      topic: "reading",
      level: 2,
      title: "Concrete That Heals Itself",
      field: "tarih",
      text: "Modern concrete structures exposed to seawater may start to crumble within decades, whereas Roman harbour walls have stood in the Mediterranean surf for two thousand years. For a long time the difference was put down chiefly to volcanic ash, which Roman builders mixed with lime and lumps of rock. The ash certainly mattered: modern analyses show that seawater seeping through the material encourages the growth of interlocking mineral crystals, which strengthen it.\n\nAnother clue had been hiding in plain sight. Roman concrete is full of small white fragments of lime, which were generally dismissed as evidence of careless mixing. In 2023 a team led by researchers at MIT proposed a different interpretation. The fragments, they argued, formed because the Romans used highly reactive quicklime and mixed it hot. When a crack later opens and water enters, the lime dissolves and then hardens again, sealing the gap before it can spread. To test the idea, the team made blocks with and without quicklime, cracked them and ran water through them. Within two weeks the former had stopped leaking, while the latter never did.\n\nIt would be rash to conclude that the ancients were simply better engineers. Only their most durable work has survived to impress us, and their concrete, which hardened slowly and contained no steel, could not support a modern skyscraper. The real attraction lies elsewhere. Cement production accounts for some eight per cent of global carbon dioxide emissions, and a material that repairs itself would need replacing less often.",
      tr: "Deniz suyuna maruz kalan modern beton yapılar onlarca yıl içinde ufalanmaya başlayabilirken, Roma liman duvarları iki bin yıldır Akdeniz'in dalgaları içinde ayakta duruyor. Uzun süre bu fark esas olarak, Romalı inşaatçıların kireç ve kaya parçalarıyla karıştırdığı volkanik küle bağlandı. Külün kuşkusuz payı vardı: modern çözümlemeler, malzemenin içine sızan deniz suyunun, onu güçlendiren iç içe geçmiş mineral kristallerin büyümesini desteklediğini gösteriyor.\n\nBir başka ipucu ise göz önünde duruyor ama fark edilmiyordu. Roma betonu, genellikle özensiz karıştırmanın kanıtı sayılıp önemsenmeyen küçük beyaz kireç parçalarıyla doludur. 2023'te MIT'deki araştırmacıların önderlik ettiği bir ekip farklı bir yorum önerdi. Onlara göre bu parçalar, Romalılar çok tepkimeli sönmemiş kireç kullanıp onu sıcak karıştırdıkları için oluşmuştu. Sonradan bir çatlak açılıp içeri su girdiğinde kireç çözünür, sonra yeniden sertleşerek boşluğu yayılmadan kapatır. Ekip bu fikri sınamak için sönmemiş kireçli ve kireçsiz bloklar yaptı, bunları çatlattı ve içlerinden su geçirdi. İki hafta içinde sönmemiş kireçli bloklar sızdırmaz hâle geldi, kireçsizler ise sızdırmayı hiç bırakmadı.\n\nEskilerin düpedüz daha iyi mühendisler olduğu sonucuna varmak düşüncesizlik olur. Bizi etkileyecek şekilde günümüze yalnızca en dayanıklı eserleri ulaşmıştır; yavaş sertleşen ve çelik içermeyen betonları da modern bir gökdeleni taşıyamazdı. Asıl çekici yan başka yerdedir. Çimento üretimi küresel karbondioksit salımının yaklaşık yüzde sekizinden sorumludur ve kendini onaran bir malzemenin daha seyrek yenilenmesi gerekir.",
      glossary: [
        ["crumble","ufalanmak"],
        ["surf","kıyıya vuran dalgalar"],
        ["put down to","-e bağlamak"],
        ["lime","kireç"],
        ["seep","sızmak"],
        ["quicklime","sönmemiş kireç"],
        ["dismiss","önemsememek"],
        ["dissolve","çözünmek"],
        ["rash","düşüncesiz, aceleci"],
        ["durable","dayanıklı"],
        ["account for","oluşturmak, -den sorumlu olmak"]
      ],
      questions: [
        {
          id: "ex04-rd-5-1",
          type: "reading",
          topic: "reading",
          level: 1,
          stem: "According to the passage, the white fragments in Roman concrete were long regarded as ----.",
          options: [
            "a sign of poor workmanship",
            "the main source of its strength",
            "pieces of volcanic ash",
            "damage caused by seawater",
            "proof that it had been mixed hot"
          ],
          answer: 0,
          why: "'Generally dismissed as evidence of careless mixing' ifadesi 'özensiz işçilik göstergesi' olarak yeniden söylenmiştir.",
          wrong: [
            "",
            "Dayanıklılık uzun süre başlıca volkanik küle bağlanmıştı.",
            "Parçalar kül değil kireçtir.",
            "Metinde deniz suyunun bu parçaları oluşturduğu söylenmez.",
            "Bu, 2023'te önerilen yeni yorumdur; eski görüş değildir."
          ],
          tr: "Parçaya göre Roma betonundaki beyaz parçalar uzun süre kötü işçiliğin göstergesi sayıldı.",
          keywords: [["workmanship","işçilik"],["regard as","saymak"]],
          tip: "Eski görüş ile yeni görüşü ayır; 'long regarded as' eski görüşü sorar."
        },
        {
          id: "ex04-rd-5-2",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The experiment described in the second paragraph suggests that quicklime ----.",
          options: [
            "prevents cracks from forming in blocks exposed to water",
            "works only when it has been combined with volcanic ash",
            "makes concrete harden more quickly than it otherwise would",
            "enables concrete to close its own cracks when water enters",
            "loses its effect about two weeks after it has been mixed"
          ],
          answer: 3,
          why: "Sönmemiş kireçli bloklar ('the former') su geçirilince iki hafta içinde sızdırmaz olmuş, kireçsizler ise sızdırmayı sürdürmüştür.",
          wrong: [
            "Blokları araştırmacılar çatlatmıştır; kireç çatlamayı önlemez, çatlağı kapatır.",
            "Deneyde külün rolünün sınandığına dair bilgi yoktur.",
            "Sertleşme hızı ölçülmemiştir; Roma betonunun yavaş sertleştiği söylenir.",
            "",
            "İki hafta, etkinin kaybolma değil sızıntının durma süresidir."
          ],
          tr: "İkinci paragrafta anlatılan deney, sönmemiş kirecin su girdiğinde betonun kendi çatlaklarını kapatmasını sağladığını düşündürüyor.",
          keywords: [["enable","olanak sağlamak"],["leak","sızdırmak"]],
          tip: "Deney sorularında iki grubu ve sonucu küçük bir tabloya dök: kireçli → kapandı, kireçsiz → kapanmadı."
        },
        {
          id: "ex04-rd-5-3",
          type: "reading",
          topic: "reading",
          level: 3,
          stem: "It can be understood from the final paragraph that surviving Roman structures ----.",
          options: [
            "are stronger than any building made with modern concrete",
            "owe their long life to steel hidden inside the concrete",
            "prove that ancient engineers knew more than modern ones do",
            "have lasted only because they have been repaired so often",
            "may give too favourable an impression of Roman building"
          ],
          answer: 4,
          why: "'Only their most durable work has survived to impress us' cümlesi, dayanıksız yapıların yok olduğunu, dolayısıyla kalanların genel düzeyi yansıtmadığını ima eder.",
          wrong: [
            "Yazar Roma betonunun modern bir gökdeleni taşıyamayacağını söyler.",
            "Metin Roma betonunun çelik içermediğini açıkça belirtir.",
            "Yazar bu sonuca varmanın düşüncesizlik olacağını söyler.",
            "Metinde insan eliyle onarımdan söz edilmez.",
            ""
          ],
          tr: "Son paragraftan, ayakta kalan Roma yapılarının Roma inşaatçılığı hakkında fazlasıyla olumlu bir izlenim verebileceği anlaşılıyor.",
          keywords: [["favourable","olumlu"],["impression","izlenim"]],
          tip: "'Only X has survived' ifadesi hayatta kalma yanılgısına işaret eder: elimizdeki örnekler tümünü temsil etmeyebilir."
        },
        {
          id: "ex04-rd-5-4",
          type: "reading",
          topic: "reading",
          level: 2,
          stem: "The passage is mainly concerned with ----.",
          options: [
            "how Roman harbours were designed, built and maintained",
            "the environmental damage done by the cement industry",
            "why Roman concrete lasts and what it may offer today",
            "the superiority of ancient over modern engineering",
            "the role of volcanic ash in the strength of concrete"
          ],
          answer: 2,
          why: "Metin önce Roma betonunun dayanıklılığını kül ve kireçle açıklar, sonra bunun bugünkü değerini (daha az yenileme, daha az salım) tartışır.",
          wrong: [
            "Limanlar yalnızca dayanıklılığa örnektir; tasarım ve bakım anlatılmaz.",
            "Salımlar yalnızca son cümlede, güncel yararı göstermek için geçer.",
            "",
            "Yazar tam da bu sonuca karşı uyarır.",
            "Kül yalnızca ilk paragrafta yer alır; metnin tamamını kapsamaz."
          ],
          tr: "Parça esas olarak Roma betonunun neden dayandığını ve bugün neler sunabileceğini ele alır.",
          keywords: [["be concerned with","-i ele almak"],["superiority","üstünlük"]],
          tip: "Konu sorusunda her paragrafı bir sözcükle özetle; yalnızca bir paragrafı anlatan seçenekler fazla dardır."
        }
      ]
    }
  ]);
})(window.YDS_DATA);
