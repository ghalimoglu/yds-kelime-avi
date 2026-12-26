// Ek dil bilgisi alıştırmaları: 14 konu × 5 soru.
// Sorular özgündür; gerçek ÖSYM sorusu değildir.
window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.questions = (D.questions || []).concat([

    // ── tenses ──
    {
      id: "pr4-tenses-1", type: "grammar_q", topic: "tenses", level: 2,
      stem: "The lake bed is now completely exposed; this is only the second time since records began that the water ---- altogether.",
      options: ["had disappeared", "was disappearing", "has disappeared", "would disappear", "will disappear"],
      answer: 2,
      why: "'This is the first/second time that…' kalıbında ana fiil present (is) ise yan cümlede present perfect kullanılır: has disappeared.",
      wrong: ["Past perfect, ana cümle 'It was the second time…' olsaydı gelirdi; burada 'this is' var.", "Past continuous süren bir eylemi anlatır; bu kalıpta kaçıncı kez gerçekleştiği söylenen olay present perfect ister.", "", "'Would' geçmişten bakılan bir geleceği ya da varsayımı anlatır; olay ise şu an gerçekleşmiş durumda.", "Göl tabanı şu an açıkta olduğuna göre su çoktan çekilmiştir; gelecek zaman bununla çelişir."],
      tr: "Göl tabanı şu anda tamamen açıkta; bu, kayıtlar tutulmaya başlandığından beri suyun yalnızca ikinci kez tümüyle yok oluşu.",
      keywords: [["exposed", "açıkta, ortaya çıkmış"], ["since records began", "kayıtlar başladığından beri"], ["altogether", "tümüyle"]],
      tip: "This is the first/second time + have/has V3; It was the first/second time + had V3."
    },
    {
      id: "pr4-tenses-2", type: "grammar_q", topic: "tenses", level: 3,
      stem: "By the time the mission ---- next December, the probe ---- the planet for exactly ten years.",
      options: ["ends / will have been orbiting", "will end / has been orbiting", "ended / had been orbiting", "has ended / is orbiting", "is ending / orbited"],
      answer: 0,
      why: "'By the time' yan cümlesinde gelecek anlamı present simple ile verilir (ends). Gelecekteki o ana kadar sürmüş olacak eylemin süresi (for exactly ten years) future perfect continuous ile anlatılır.",
      wrong: ["", "Zaman yan cümlesinde 'will' kullanılmaz; ayrıca 'has been orbiting' bugüne kadarki süreyi anlatır, gelecek aralığa kadarkini değil.", "Bu çift geçmişteki bir an için uygundur; 'next December' ise geleceği gösterir.", "'Is orbiting' süre bildiren 'for exactly ten years' ile kullanılmaz; süre için perfect bir yapı gerekir.", "'Orbited' bitmiş bir geçmiş eylemdir; gelecek aralıkta tamamlanacak süreyi anlatamaz."],
      tr: "Görev önümüzdeki aralıkta sona erdiğinde, sonda gezegenin yörüngesinde tam on yıldır dönüyor olacak.",
      keywords: [["mission", "görev"], ["probe", "uzay sondası"], ["orbit", "yörüngesinde dönmek"]],
      tip: "By the time + V1 (gelecek) + 'for + süre' → will have been V-ing."
    },
    {
      id: "pr4-tenses-3", type: "grammar_q", topic: "tenses", level: 2,
      stem: "When the physicist published his equation in 1928, few of his colleagues suspected that it ---- to the discovery of antimatter four years later.",
      options: ["will lead", "has led", "leads", "had led", "would lead"],
      answer: 4,
      why: "Geçmişteki bir andan bakıldığında henüz gerçekleşmemiş olay 'future in the past' ile, yani 'would + V1' ile anlatılır. Ana fiil 'suspected' ve 'four years later' ipucudur.",
      wrong: ["Ana cümle geçmişte (suspected) olduğu için 'will' zaman uyumuyla 'would' olur.", "Present perfect bugünle bağ kurar; 'four years later' geçmişte belirli bir noktadır.", "Geniş zaman, 1928'den dört yıl sonra gerçekleşen tek bir olayı anlatamaz.", "Past perfect olayın 1928'den önce olduğunu söylerdi; oysa keşif dört yıl sonradır.", ""],
      tr: "Fizikçi denklemini 1928'de yayımladığında, meslektaşlarından pek azı bunun dört yıl sonra antimaddenin keşfine yol açacağını tahmin etmişti.",
      keywords: [["suspect", "tahmin etmek, şüphelenmek"], ["lead to", "yol açmak"], ["antimatter", "antimadde"]],
      tip: "Geçmişteki bir anın geleceği → would + V1 (… -ecekti)."
    },
    {
      id: "pr4-tenses-4", type: "grammar_q", topic: "tenses", level: 2,
      stem: "So far this season, the botanists ---- four previously unrecorded orchid species, and the survey still has three weeks to run.",
      options: ["have been discovering", "have discovered", "had discovered", "were discovering", "discover"],
      answer: 1,
      why: "'So far' present perfect ister. Tamamlanmış sonuçların sayısı (four species) verildiğinde simple biçim kullanılır: have discovered.",
      wrong: ["Continuous biçim eylemin sürecini ve süresini vurgular; kaç tane tamamlandığı söyleniyorsa kullanılmaz.", "", "Past perfect geçmişte başka bir olaydan öncesini anlatır; çalışma ise hâlâ sürüyor (still has).", "Past continuous, 'so far' ile ve sayılı, tamamlanmış sonuçlarla uyuşmaz.", "Geniş zaman, sezon başından bugüne elde edilen sonucu anlatamaz."],
      tr: "Botanikçiler bu sezon şimdiye kadar daha önce kaydedilmemiş dört orkide türü keşfetti ve araştırmanın bitmesine daha üç hafta var.",
      keywords: [["so far", "şimdiye kadar"], ["previously unrecorded", "daha önce kaydedilmemiş"], ["survey", "alan araştırması"]],
      tip: "Kaç tane/kaç kez → have V3; ne kadar süredir → have been V-ing."
    },
    {
      id: "pr4-tenses-5", type: "grammar_q", topic: "tenses", level: 2,
      stem: "Most geneticists ---- that the trait is inherited, but at present they ---- whether a single gene is responsible for it.",
      options: ["are believing / investigate", "have been believing / investigated", "believed / had investigated", "believe / are investigating", "had believed / were investigating"],
      answer: 3,
      why: "'Believe' durum (stative) fiilidir ve simple biçimde kullanılır. 'At present' ise şu sıralar süren eylemi gösterir: are investigating.",
      wrong: ["'Believe' görüş bildirirken continuous olmaz; 'at present' de süren eylem için continuous ister.", "Durum fiili 'believe' perfect continuous da almaz; 'investigated' ise 'at present' ile çelişir.", "'Had investigated' geçmişten önceki bir eylemdir; 'at present' ile kullanılamaz.", "", "Past continuous geçmişte süren eylemi anlatır; 'at present' şimdiki zamanı gösterir."],
      tr: "Genetikçilerin çoğu özelliğin kalıtsal olduğuna inanıyor, ancak şu sıralar bundan tek bir genin sorumlu olup olmadığını araştırıyorlar.",
      keywords: [["trait", "özellik"], ["inherited", "kalıtsal"], ["at present", "şu anda"]],
      tip: "believe, know, contain, belong, seem gibi durum fiilleri -ing almaz; at present + eylem fiili → am/is/are V-ing."
    },

    // ── passive ──
    {
      id: "pr4-passive-1", type: "grammar_q", topic: "passive", level: 3,
      stem: "Beneath the icy crust of Europa, one of Jupiter's moons, there ---- a vast ocean of liquid water.",
      options: ["thinks to be", "is thought to be", "is thought being", "has thought to be", "is thinking to be"],
      answer: 1,
      why: "Kişisiz pasif, 'there' ile de kurulur: there is thought/believed/said to be + isim (… olduğu düşünülüyor).",
      wrong: ["'There' düşünme eylemini yapamaz; fiil edilgen olmalıdır.", "", "'Is thought' yapısından sonra -ing değil 'to + V1' gelir.", "'Has thought' etkendir; düşünen kişi cümlede olmadığı için edilgen gerekir.", "'Is thinking' etken ve süren bir eylemdir; 'there' öznesiyle anlamsızdır."],
      tr: "Jüpiter'in uydularından biri olan Europa'nın buzlu kabuğunun altında uçsuz bucaksız bir sıvı su okyanusu olduğu düşünülüyor.",
      keywords: [["crust", "kabuk"], ["vast", "uçsuz bucaksız"], ["liquid", "sıvı"]],
      tip: "There is thought / believed / reported to be … = 'olduğu düşünülüyor / sanılıyor / bildiriliyor'."
    },
    {
      id: "pr4-passive-2", type: "grammar_q", topic: "passive", level: 2,
      stem: "In many textile mills of the early nineteenth century, children ---- work for up to fourteen hours a day.",
      options: ["were made", "made to", "were let to", "were made to", "have made to"],
      answer: 3,
      why: "'Make somebody do' etkenken yalın fiil alır; edilgene çevrilince 'to' geri gelir: be made to do (zorla yaptırılmak).",
      wrong: ["Edilgen 'be made' yapısından sonra 'to' gereklidir; yalın 'work' gelemez.", "Etken 'make', çocukları zorlayan değil zorlayan kişi konumuna koyar; ayrıca nesnesi eksiktir.", "'Let' bu biçimde edilgen yapılmaz; onun yerine 'be allowed to' kullanılır.", "", "Hem etkendir hem de 19. yüzyıl gibi bitmiş bir dönem için present perfect kullanılmaz."],
      tr: "19. yüzyıl başlarındaki birçok tekstil fabrikasında çocuklar günde on dört saate kadar çalıştırılıyordu.",
      keywords: [["textile mill", "tekstil fabrikası"], ["be made to do", "zorla yaptırılmak"], ["up to", "-e kadar"]],
      tip: "make sb do → be made TO do; see sb do → be seen TO do."
    },
    {
      id: "pr4-passive-3", type: "grammar_q", topic: "passive", level: 2,
      stem: "The mirrors of the old telescope are covered in dust and urgently need ----.",
      options: ["cleaning", "to clean", "being cleaned", "be cleaned", "to be cleaning"],
      answer: 0,
      why: "'Need' cansız bir özneyle edilgen anlam verdiğinde iki yapı alır: need + V-ing ya da need to be + V3. Seçeneklerde yalnızca 'cleaning' doğrudur.",
      wrong: ["", "'Need to clean' aynaların bir şeyi temizlemesi gerektiği anlamına gelir; nesne de yoktur.", "Edilgen anlam zaten V-ing ile verilir; 'need being V3' yapısı yoktur.", "Tam fiil olan 'need' ile kullanıldığında 'to' gerekir: need to be cleaned.", "Etken ve sürerlik bildiren bir yapıdır; aynalar temizleme işini yapamaz."],
      tr: "Eski teleskobun aynaları tozla kaplı ve acilen temizlenmesi gerekiyor.",
      keywords: [["mirror", "ayna"], ["be covered in", "ile kaplı olmak"], ["urgently", "acilen"]],
      tip: "Nesne + need/require + V-ing = need to be V3 (edilgen anlam)."
    },
    {
      id: "pr4-passive-4", type: "grammar_q", topic: "passive", level: 3,
      stem: "The prize, which ---- jointly to two chemists last year, ---- of as the highest honour in the discipline.",
      options: ["awarded / often thinks", "was awarded / is often thinking", "has been awarded / often thought", "had awarded / was often thought", "was awarded / is often thought"],
      answer: 4,
      why: "Ödül verilen şeydir ve 'last year' bitmiş zamandır: was awarded. 'Think of X as Y' edilgende edatını korur: is thought of as.",
      wrong: ["Ödül kendisi ödül veremez ve düşünemez; iki fiil de edilgen olmalıdır.", "İkinci fiil etkendir; ödül bir şey düşünemez, 'olarak görülür'.", "'Last year' present perfect ile kullanılmaz; ikinci boşlukta da yardımcı fiil eksiktir.", "'Had awarded' etkendir; ödülün kimlere verildiği söylendiği için edilgen gerekir.", ""],
      tr: "Geçen yıl iki kimyagere ortaklaşa verilen ödül, çoğu zaman bu disiplindeki en büyük onur olarak görülür.",
      keywords: [["award", "(ödül) vermek"], ["jointly", "ortaklaşa"], ["honour", "onur, şeref"]],
      tip: "Edatlı fiiller edilgende edatını kaybetmez: be thought of as, be referred to as, be relied on."
    },
    {
      id: "pr4-passive-5", type: "grammar_q", topic: "passive", level: 2,
      stem: "In the early twentieth century, several whale species narrowly escaped ---- to extinction.",
      options: ["hunting", "to be hunted", "being hunted", "having hunted", "to hunt"],
      answer: 2,
      why: "'Escape' fiilinden sonra gerund gelir. Balinalar avlayan değil avlanandır, bu yüzden edilgen gerund gerekir: being hunted.",
      wrong: ["Etken gerund balinaların avlandığını değil, avcılık yaptığını söyler.", "'Escape' bu anlamda 'to + V1' değil V-ing alır.", "", "Biçim olarak gerund olsa da etkendir; avlayan balinalar değildir.", "Hem mastar biçimi hem de etken anlam yanlıştır."],
      tr: "20. yüzyılın başlarında birkaç balina türü, soyu tükenene kadar avlanmaktan kıl payı kurtuldu.",
      keywords: [["narrowly escape", "kıl payı kurtulmak"], ["extinction", "soyun tükenmesi"], ["hunt", "avlamak"]],
      tip: "avoid, escape, risk, resent + being V3 = '-ilmekten kaçınmak / kurtulmak…'."
    },

    // ── modals ──
    {
      id: "pr4-modals-1", type: "grammar_q", topic: "modals", level: 2,
      stem: "Rock paintings of hippos and cattle indicate that the Sahara ---- a green savannah before its climate shifted several thousand years ago.",
      options: ["would be", "must be", "was used to being", "ought to be", "used to be"],
      answer: 4,
      why: "Geçmişte geçerli olup artık sürmeyen bir durum 'used to + V1' ile anlatılır. 'Be' gibi durum fiillerinde geçmiş alışkanlık bildiren 'would' kullanılmaz.",
      wrong: ["'Would' geçmişte tekrarlanan eylemleri anlatır; 'be' gibi süregelen durumlar için kullanılmaz.", "'Must be' şu ana dair çıkarımdır; geçmiş için 'must have been' gerekirdi.", "'Be used to V-ing' 'alışkın olmak' demektir; çöl bir şeye alışkın olamaz.", "'Ought to be' tavsiye ya da beklenti bildirir; geçmişteki bir gerçeği anlatmaz.", ""],
      tr: "Su aygırı ve sığır betimleyen kaya resimleri, iklimi birkaç bin yıl önce değişmeden önce Sahra'nın yeşil bir savan olduğunu gösteriyor.",
      keywords: [["rock painting", "kaya resmi"], ["cattle", "sığır"], ["shift", "değişmek, kaymak"]],
      tip: "Geçmiş durum (be, have, know, live) → used to; geçmişte tekrarlanan eylem → used to / would."
    },
    {
      id: "pr4-modals-2", type: "grammar_q", topic: "modals", level: 1,
      stem: "Although the storm had damaged the main antenna, the crew ---- contact with the base the following morning, and the mission went ahead as planned.",
      options: ["must restore", "needn't have restored", "were able to restore", "would rather restore", "had better restore"],
      answer: 2,
      why: "Geçmişte belirli bir durumda güçlüğe rağmen başarılan tek bir eylem 'was/were able to' ile anlatılır. Görevin planlandığı gibi sürmesi başarıyı doğrular.",
      wrong: ["'Must restore' şimdiki zorunluluktur; 'the following morning' ile anlatılan geçmiş olaya uymaz.", "'Needn't have V3' gereksiz yere yapılmış eylemi anlatır; oysa temas kurmak görev için gerekliydi.", "", "'Would rather' tercih bildirir; cümle bir tercihi değil başarılan işi anlatıyor.", "'Had better' şimdi ya da gelecek için güçlü öğüttür, geçmişteki başarıyı anlatmaz."],
      tr: "Fırtına ana anteni hasara uğratmış olsa da mürettebat ertesi sabah üsle teması yeniden kurabildi ve görev planlandığı gibi devam etti.",
      keywords: [["crew", "mürettebat"], ["restore contact", "teması yeniden kurmak"], ["go ahead", "ilerlemek, devam etmek"]],
      tip: "Genel geçmiş yetenek → could; tek seferlik başarı → was/were able to, managed to."
    },
    {
      id: "pr4-modals-3", type: "grammar_q", topic: "modals", level: 3,
      stem: "The instruments are recording continuous tremors, so magma ---- towards the surface; the authorities ---- wait any longer before evacuating the villages.",
      options: ["can't be rising / should", "must be rising / had better not", "must have risen / need", "may be rising / have to", "should rise / would rather"],
      answer: 1,
      why: "Şu anki kanıta (are recording) dayanarak süren bir eylem için güçlü çıkarım 'must be V-ing' ile yapılır. 'Any longer' olumsuzluk ister: had better not wait.",
      wrong: ["Sürekli sarsıntılar magmanın yükseldiğini gösterir; 'can't be' kanıtla çelişir ve 'any longer' olumlu 'should' ile kullanılmaz.", "", "Yalın fiille kullanılan 'need' olumlu düz cümlede yer almaz; 'any longer' de olumsuz bir yapı ister.", "'Any longer' olumlu 'have to wait' ile kullanılmaz; anlam da uyarının tersine döner.", "'Would rather' olumludur; 'any longer' ile uyuşmaz ve tehlike karşısında bekleme tercihi mantıksızdır."],
      tr: "Aletler kesintisiz sarsıntılar kaydediyor, dolayısıyla magma yüzeye doğru yükseliyor olmalı; yetkililer köyleri tahliye etmek için daha fazla beklemese iyi olur.",
      keywords: [["tremor", "sarsıntı"], ["evacuate", "tahliye etmek"], ["the authorities", "yetkililer"]],
      tip: "Şu an süren eyleme dair güçlü çıkarım → must be V-ing; any longer → olumsuz yapı ara."
    },
    {
      id: "pr4-modals-4", type: "grammar_q", topic: "modals", level: 2,
      stem: "The blood samples ---- at minus eighty degrees, but a technician left them on the bench overnight, and they had to be discarded.",
      options: ["must have been kept", "had better be kept", "needn't have been kept", "were supposed to be kept", "can be kept"],
      answer: 3,
      why: "'Was/were supposed to' beklenen ama gerçekleşmeyen durumu anlatır. 'But' sonrasında kurala uyulmadığı görülüyor.",
      wrong: ["'Must have been kept' örneklerin soğukta tutulduğu sonucunu çıkarır; tezgâhta bırakılmaları bununla çelişir.", "'Had better' şimdiye/geleceğe dönük öğüttür; örnekler ise geçmişte zaten atılmıştır.", "'Needn't have been kept' soğukta gereksiz yere tutulduklarını söyler; oysa soğukta tutulmadıkları için bozulmuşlardır.", "", "'Can be kept' genel olanak bildirir; geçmişte ihlal edilen kuralı anlatmaz."],
      tr: "Kan örneklerinin eksi seksen derecede saklanması gerekiyordu, ancak bir teknisyen onları gece boyunca tezgâhta bıraktı ve örneklerin atılması gerekti.",
      keywords: [["bench", "laboratuvar tezgâhı"], ["overnight", "gece boyunca"], ["discard", "atmak, elden çıkarmak"]],
      tip: "was/were supposed to + but … = '-mesi gerekiyordu ama (olmadı)'."
    },
    {
      id: "pr4-modals-5", type: "grammar_q", topic: "modals", level: 3,
      stem: "The patient responded so well to medication that she ---- surgery, and the operation planned for May was cancelled.",
      options: ["didn't need to undergo", "needn't have undergone", "must have undergone", "had to undergo", "had better undergo"],
      answer: 0,
      why: "'Didn't need to V1' gerek olmadığı için yapılmayan eylemi anlatabilir. Ameliyat iptal edildiğine göre eylem gerçekleşmemiştir.",
      wrong: ["", "'Needn't have V3' eylemin gereksiz yere YAPILDIĞINI söyler; oysa ameliyat iptal edilmiştir.", "'Must have undergone' ameliyatın yapıldığı çıkarımıdır; iptal bilgisiyle çelişir.", "'Had to' zorunluluk bildirir; tedaviye iyi yanıt ve iptal bunun tersini gösterir.", "'Had better' ameliyat olmasını öğütler; hem zamana hem de iyileşme bilgisine aykırıdır."],
      tr: "Hasta ilaca o kadar iyi yanıt verdi ki ameliyat olmasına gerek kalmadı ve mayısta planlanan operasyon iptal edildi.",
      keywords: [["respond to", "yanıt vermek"], ["undergo surgery", "ameliyat olmak"], ["cancel", "iptal etmek"]],
      tip: "needn't have V3 = gerek yoktu ama yapıldı; didn't need to V1 = gerek yoktu (çoğu kez yapılmadı)."
    },

    // ── conditionals ──
    {
      id: "pr4-conditionals-1", type: "grammar_q", topic: "conditionals", level: 3,
      stem: "Conservationists now wish that the forest ---- decades ago; if only the authorities ---- a little more attention to it today!",
      options: ["had been protected / paid", "was protected / have paid", "has been protected / had paid", "would be protected / will pay", "were protected / pay"],
      answer: 0,
      why: "Geçmişe yönelik pişmanlık: wish + past perfect (decades ago → had been protected). Şimdiki duruma yönelik dilek: if only + simple past (today → paid).",
      wrong: ["", "'Wish' geçmiş için bir adım geri gider (had V3); 'if only' şimdiki dilekte present perfect almaz.", "'Decades ago' present perfect ile kullanılmaz; 'today' için de past perfect uygun değildir.", "'Would' geçmişe yönelik dilek bildirmez; 'if only' şimdiki dilekte 'will' almaz.", "Geçmişe dönük dilekte past perfect gerekir; gerçek dışı dilekte 'pay' (present) de kullanılamaz."],
      tr: "Doğa korumacılar şimdi ormanın onlarca yıl önce koruma altına alınmış olmasını diliyor; keşke yetkililer bugün ona biraz daha fazla ilgi gösterse!",
      keywords: [["conservationist", "doğa korumacı"], ["pay attention to", "ilgi göstermek"], ["decades ago", "onlarca yıl önce"]],
      tip: "wish / if only: şimdi → V2, geçmiş → had V3, başkasından beklenen değişiklik → would."
    },
    {
      id: "pr4-conditionals-2", type: "grammar_q", topic: "conditionals", level: 2,
      stem: "---- all greenhouse gas emissions ceased tomorrow, sea levels would go on rising for centuries because the oceans warm very slowly.",
      options: ["Provided that", "As though", "But for", "Only if", "Even if"],
      answer: 4,
      why: "'Even if' koşul gerçekleşse bile sonucun değişmeyeceğini söyler: emisyonlar dursa bile deniz seviyesi yükselmeyi sürdürür.",
      wrong: ["'Provided that' (yeter ki) emisyonların durmasını yükselmenin şartı yapar; bu mantıksızdır.", "'As though' (sanki) benzetme kurar; ana cümleyle koşul ilişkisi sağlamaz.", "'But for' isim öbeği alır; ardından tam cümle gelemez.", "'Only if' başa gelince ana cümle devrik olur; ayrıca anlam da tersine döner.", ""],
      tr: "Bütün sera gazı emisyonları yarın dursa bile, okyanuslar çok yavaş ısındığı için deniz seviyeleri yüzyıllarca yükselmeye devam ederdi.",
      keywords: [["cease", "durmak, sona ermek"], ["greenhouse gas", "sera gazı"], ["go on V-ing", "-meye devam etmek"]],
      tip: "Koşul gerçekleşse de sonuç aynı kalıyorsa → even if."
    },
    {
      id: "pr4-conditionals-3", type: "grammar_q", topic: "conditionals", level: 3,
      stem: "The fossil leaf is so perfectly preserved that it looks as if it ---- from the tree only yesterday, although it is in fact fifty million years old.",
      options: ["has fallen", "would fall", "falls", "had fallen", "will have fallen"],
      answer: 3,
      why: "'As if' gerçek dışı bir geçmiş durumu anlatırken past perfect alır. 'Only yesterday' geçmişi, 'although it is in fact…' ise gerçek dışılığı gösterir.",
      wrong: ["'Yesterday' present perfect ile kullanılmaz.", "'Would fall' geleceğe dönük varsayımdır; 'yesterday' ile uyuşmaz.", "Geniş zaman 'yesterday' ile kullanılamaz.", "", "Future perfect, dün gerçekleşmiş gibi görünen bir olaya uygun değildir."],
      tr: "Yaprak fosili o kadar kusursuz korunmuş ki aslında elli milyon yaşında olmasına rağmen ağaçtan daha dün düşmüş gibi görünüyor.",
      keywords: [["preserve", "korumak"], ["as if", "sanki, -mış gibi"], ["in fact", "aslında"]],
      tip: "as if/as though: şimdiye dair gerçek dışı → V2; geçmişe dair gerçek dışı → had V3."
    },
    {
      id: "pr4-conditionals-4", type: "grammar_q", topic: "conditionals", level: 2,
      stem: "With drug-resistant infections spreading rapidly, it is high time policymakers ---- the threat as seriously as they take a pandemic.",
      options: ["will take", "have taken", "took", "had taken", "to take"],
      answer: 2,
      why: "'It is (high/about) time + özne' yapısından sonra şimdi yapılması gereken eylem simple past ile verilir: took (anlam geçmiş değildir).",
      wrong: ["'It is high time' ardından 'will' kullanılmaz.", "Present perfect bu kalıpta yer almaz; gecikmiş eylem V2 ile anlatılır.", "", "Past perfect bu yapıda kullanılmaz; beklenen eylem şimdiye aittir.", "Mastar kullanmak için 'for' gerekirdi: it is time for policymakers to take."],
      tr: "İlaca dirençli enfeksiyonlar hızla yayılırken, politika yapıcıların bu tehdidi bir pandemi kadar ciddiye almasının zamanı çoktan geldi.",
      keywords: [["drug-resistant", "ilaca dirençli"], ["policymaker", "politika yapıcı"], ["take seriously", "ciddiye almak"]],
      tip: "It's (high) time + özne + V2; It's time for + özne + to V1."
    },
    {
      id: "pr4-conditionals-5", type: "grammar_q", topic: "conditionals", level: 3,
      stem: "---- the Greenland ice sheet to melt entirely, global sea levels ---- by about seven metres.",
      options: ["Should / will rise", "Were / would rise", "If / would rise", "Had / would have risen", "Unless / will rise"],
      answer: 1,
      why: "'If … were to V1' yapısının devriği 'Were + özne + to V1' biçimindedir ve ana cümlede would + V1 gelir.",
      wrong: ["Devrik 'should' yalın fiil ister: Should the ice sheet melt; 'to melt' ile kullanılmaz.", "", "'If' ile tam çekimli fiil gerekir: If the ice sheet were to melt; 'to melt' tek başına yetmez.", "Devrik 'had' V3 ister: Had the ice sheet melted; 'to melt' ile kullanılamaz.", "'Unless' çekimli fiil ister ve 'erimedikçe' anlamı mantığı tersine çevirir."],
      tr: "Grönland buz tabakası tamamen eriyecek olsa, küresel deniz seviyeleri yaklaşık yedi metre yükselirdi.",
      keywords: [["ice sheet", "buz tabakası"], ["entirely", "tamamen"], ["rise by", "… kadar yükselmek"]],
      tip: "Should + özne + V1 / Were + özne + to V1 / Had + özne + V3: özneden sonraki biçim hangi devrik yapı olduğunu söyler."
    },

    // ── relatives ──
    {
      id: "pr4-relatives-1", type: "grammar_q", topic: "relatives", level: 2,
      stem: "In 1963, the Soviet cosmonaut Valentina Tereshkova became the first woman ---- into space.",
      options: ["travelled", "whom travelled", "which travelled", "to travel", "to be travelled"],
      answer: 3,
      why: "'The first / last / only + isim' yapısından sonra ilgi cümlesi 'to + V1' ile kısaltılır: the first woman to travel = who travelled.",
      wrong: ["Çekimli fiil için önünde 'who' gerekir; V3 olarak alınırsa da edilgen anlam uygun değildir.", "'Whom' nesne konumundadır; burada 'travelled' fiilinin öznesi gereklidir.", "'Which' insanlar için kullanılmaz.", "", "Edilgen mastar yanlıştır; kadın yolculuğu yapan kişidir."],
      tr: "1963'te Sovyet kozmonot Valentina Tereşkova uzaya giden ilk kadın oldu.",
      keywords: [["cosmonaut", "kozmonot"], ["become", "olmak"], ["the first … to", "-en ilk"]],
      tip: "the first/second/last/only + isim + to V1 = '-en ilk/son/tek'."
    },
    {
      id: "pr4-relatives-2", type: "grammar_q", topic: "relatives", level: 3,
      stem: "The enzyme the researchers ---- appears to slow down the ageing of muscle tissue.",
      options: ["are interested in it", "are interested in", "are interested", "in which are interested", "are interested in which"],
      answer: 1,
      why: "Nesne konumundaki ilgi zamiri (which/that) düşebilir; edat ise sonda kalır: the enzyme (which) the researchers are interested in.",
      wrong: ["'It' fazladır; edatın nesnesi zaten 'the enzyme' sözcüğüdür ve zamirle tekrarlanmaz.", "", "'Interested in' edatı düşürülemez; edat olmadan 'the enzyme' ile bağ kurulmaz.", "'In which' özneden önce gelmelidir: the enzyme in which the researchers are interested.", "İlgi zamiri cümleciğin sonuna konulamaz; başta yer alır ya da düşer."],
      tr: "Araştırmacıların ilgilendiği enzim, kas dokusunun yaşlanmasını yavaşlatıyor gibi görünüyor.",
      keywords: [["enzyme", "enzim"], ["ageing", "yaşlanma"], ["muscle tissue", "kas dokusu"]],
      tip: "İsim + özne + fiil … edat: araya gizlenmiş which/that düşün, sonda it/them arama."
    },
    {
      id: "pr4-relatives-3", type: "grammar_q", topic: "relatives", level: 2,
      stem: "The new space telescope uses the same type of mirror ---- was fitted to its highly successful predecessor.",
      options: ["than", "what", "as", "whose", "where"],
      answer: 2,
      why: "'The same … as' kalıbında 'as' ilgi zamiri görevi görür ve ardından gelen fiilin öznesi olabilir: the same type … as was fitted.",
      wrong: ["'Than' karşılaştırma dereceleriyle (more, -er) ve 'other' ile kullanılır, 'the same' ile değil.", "'What' kendinden önce bir isim almaz; burada 'mirror' vardır.", "", "'Whose' iyelik bildirir ve ardından isim ister; burada doğrudan fiil var.", "'Where' yer bildirir ve ardından özne ister; burada özne eksiktir."],
      tr: "Yeni uzay teleskobu, son derece başarılı olan önceki modele takılan aynayla aynı tip aynayı kullanıyor.",
      keywords: [["fit", "takmak, monte etmek"], ["predecessor", "önceki model, selef"], ["mirror", "ayna"]],
      tip: "the same … as; such … as: 'as' burada ilgi zamiri gibi davranır."
    },
    {
      id: "pr4-relatives-4", type: "grammar_q", topic: "relatives", level: 3,
      stem: "The observatory, the dome ---- was badly damaged in last winter's storm, is expected to reopen to visitors in May.",
      options: ["of which", "whose", "which", "of that", "where"],
      answer: 0,
      why: "İyelik iki biçimde kurulur: 'whose dome' ya da 'the dome of which'. İsimden önce 'the' bulunup boşluk isimden sonra geldiği için 'of which' gerekir.",
      wrong: ["", "'Whose' isimden önce ve 'the' olmadan kullanılır: whose dome.", "Tek başına 'which' gözlemevi ile kubbe arasındaki iyelik ilişkisini kuramaz.", "Edattan sonra ilgi zamiri olarak 'that' kullanılmaz.", "'Where' yer zarfıdır ve ardından tam cümle ister; burada kubbenin kime ait olduğu belirtilmelidir."],
      tr: "Kubbesi geçen kışki fırtınada ağır hasar gören gözlemevinin mayısta ziyaretçilere yeniden açılması bekleniyor.",
      keywords: [["observatory", "gözlemevi"], ["dome", "kubbe"], ["reopen", "yeniden açılmak"]],
      tip: "whose + isim = the + isim + of which."
    },
    {
      id: "pr4-relatives-5", type: "grammar_q", topic: "relatives", level: 2,
      stem: "The physicist ---- the award was presented has donated the money to the institute ---- she began her career.",
      options: ["whom / which", "to who / in that", "whose / where", "which / in which", "to whom / where"],
      answer: 4,
      why: "'Present something to somebody' yapısında 'to' korunur ve edattan sonra kişi için 'whom' gelir. 'She began her career' tam cümle olduğundan yer için 'where' uygundur.",
      wrong: ["İlk boşlukta 'to' eksiktir; ikinci boşlukta 'which' için de 'at' gerekir, çünkü sonraki cümle tamdır.", "Edattan hemen sonra 'who' değil 'whom' gelir; 'in that' de ilgi yapısı değildir.", "'Whose' ardından 'the' almadan isim ister; 'whose the award' kurulamaz.", "'Which' kişi için kullanılmaz ve 'to' edatı eksik kalır.", ""],
      tr: "Ödülün takdim edildiği fizikçi, parayı kariyerine başladığı enstitüye bağışladı.",
      keywords: [["present an award to", "-e ödül takdim etmek"], ["donate", "bağışlamak"], ["institute", "enstitü"]],
      tip: "Edat + ilgi zamiri: kişi → whom, nesne → which (asla who/that)."
    },

    // ── noun_clauses ──
    {
      id: "pr4-noun_clauses-1", type: "grammar_q", topic: "noun_clauses", level: 1,
      stem: "Because the surviving records contradict one another, historians still cannot agree on how long ----.",
      options: ["did the siege last", "lasted the siege", "the siege lasted", "was the siege lasted", "did last the siege"],
      answer: 2,
      why: "Dolaylı soruda (isim cümleciğinde) düz cümle sırası kullanılır: soru sözcüğü + özne + fiil → how long the siege lasted.",
      wrong: ["Yardımcı fiille devrik yapı yalnızca doğrudan sorularda kullanılır.", "Fiil özneden önce gelemez; isim cümleciğinde özne + fiil sırası gerekir.", "", "'Last' (sürmek) edilgen yapılamaz; ayrıca devrik sıra yanlıştır.", "Hem 'did' gereksizdir hem de özne fiilden sonra kalmıştır."],
      tr: "Günümüze ulaşan kayıtlar birbiriyle çeliştiği için tarihçiler kuşatmanın ne kadar sürdüğü konusunda hâlâ anlaşamıyor.",
      keywords: [["siege", "kuşatma"], ["contradict", "çelişmek"], ["surviving", "günümüze ulaşan"]],
      tip: "Cümle içindeki soruda do/does/did ve devrik yapı yoktur."
    },
    {
      id: "pr4-noun_clauses-2", type: "grammar_q", topic: "noun_clauses", level: 2,
      stem: "Volunteers in the nutrition study were free to follow ---- of the three diets suited their lifestyle best.",
      options: ["whichever", "whatever", "whoever", "that", "how"],
      answer: 0,
      why: "Sınırlı sayıda seçenek arasından (of the three diets) 'hangisi olursa' anlamı 'whichever' ile verilir; 'whichever of + çoğul isim' yapısı kurulur.",
      wrong: ["", "'Whatever' sınırsız seçenek için kullanılır ve 'of the three' ile kurulmaz.", "'Whoever' yalnızca kişiler içindir; diyetler için kullanılamaz.", "'That' burada 'of the three diets' öbeğine bağlanıp özne görevi göremez.", "'How' yöntem bildirir; 'suited' fiilinin öznesi olamaz."],
      tr: "Beslenme çalışmasındaki gönüllüler, üç diyetten yaşam tarzlarına en çok uyanı izlemekte serbestti.",
      keywords: [["volunteer", "gönüllü"], ["suit", "uymak, uygun olmak"], ["be free to", "-mekte serbest olmak"]],
      tip: "Belirli seçenekler içinden → whichever (of); sınırsız → whatever."
    },
    {
      id: "pr4-noun_clauses-3", type: "grammar_q", topic: "noun_clauses", level: 2,
      stem: "A notice on the laboratory wall explains ---- in the event of a chemical spill.",
      options: ["what do", "that to do", "how to do", "what doing", "what to do"],
      answer: 4,
      why: "Soru sözcüğü + 'to + V1' isim cümleciğinin kısaltılmış biçimidir. 'Do' fiilinin nesnesi 'what' ile karşılanır: what to do (ne yapılacağı).",
      wrong: ["Kısaltılmış yapıda 'to' gerekir; 'what do' eksiktir.", "'That' ile 'to + V1' kısaltması yapılmaz.", "'How to do' ardından bir nesne ister (how to do it); burada nesne yoktur.", "Soru sözcüğünden sonra bu yapıda V-ing değil 'to + V1' gelir.", ""],
      tr: "Laboratuvar duvarındaki bir uyarı, kimyasal dökülmesi durumunda ne yapılacağını açıklıyor.",
      keywords: [["notice", "duyuru, uyarı yazısı"], ["spill", "dökülme, sızıntı"], ["in the event of", "… durumunda"]],
      tip: "what to do (nesne = what) ama how to do IT (nesne ayrıca gerekir)."
    },
    {
      id: "pr4-noun_clauses-4", type: "grammar_q", topic: "noun_clauses", level: 2,
      stem: "---- many critics of the climate model fail to recognise is ---- it was never intended to predict the weather on a particular day.",
      options: ["That / what", "What / that", "Which / that", "What / which", "It / that"],
      answer: 1,
      why: "'What + özne + fiil + is + that…' vurgu yapısıdır (pseudo-cleft). 'Recognise' fiilinin nesnesi eksik olduğundan 'What', ikinci bölüm tam cümle olduğundan 'that' gelir.",
      wrong: ["'That' nesne boşluğunu dolduramaz; 'what' da ardından eksik öğe ister, oysa ikinci cümle tamdır.", "", "'Which' belirli bir isme ya da seçenek kümesine gönderme yapar; burada ikisi de yoktur.", "İkinci bölüm eksiksiz bir cümledir; 'which' için bir öğe eksik olmalıydı.", "'It' ile 'many critics' yan yana iki özne oluşturur ve cümle kurulamaz."],
      tr: "İklim modelini eleştiren pek çok kişinin fark edemediği şey, modelin hiçbir zaman belirli bir gündeki hava durumunu tahmin etmek için tasarlanmamış olduğudur.",
      keywords: [["critic", "eleştirmen"], ["recognise", "fark etmek"], ["be intended to", "amacıyla tasarlanmak"]],
      tip: "Sonrasında öğe eksik → what; tam cümle → that."
    },
    {
      id: "pr4-noun_clauses-5", type: "grammar_q", topic: "noun_clauses", level: 2,
      stem: "---- the two languages share hundreds of basic words strongly suggests that they developed from a common ancestor.",
      options: ["What", "Which", "Whether", "That", "Since"],
      answer: 3,
      why: "Cümlenin öznesi bütün bir isim cümleciğidir ('… paylaşıyor olması'). İçindeki cümle tam ve kesin bir gerçek olduğundan 'That' ile başlar; fiili tekildir (suggests).",
      wrong: ["'What' ardından eksik öğeli cümle ister; 'the two languages share hundreds of basic words' tamdır.", "'Which' burada seçim ya da ilgi bildirecek bir öğeye dayanmaz.", "'Whether' (olup olmadığı) belirsizlik bildirir; belirsiz bir durum kanıt olarak 'suggests' ile kullanılamaz.", "", "'Since' zarf cümleciği kurar; o zaman 'suggests' fiili öznesiz kalır."],
      tr: "İki dilin yüzlerce temel sözcüğü paylaşıyor olması, ortak bir atadan geliştiklerine güçlü biçimde işaret ediyor.",
      keywords: [["share", "paylaşmak"], ["common ancestor", "ortak ata"], ["suggest", "işaret etmek"]],
      tip: "Cümle başı + tam cümle + tekil fiil → That (… olması / … olduğu)."
    },

    // ── adverbial ──
    {
      id: "pr4-adverbial-1", type: "grammar_q", topic: "adverbial", level: 2,
      stem: "---- sophisticated an algorithm may be, it cannot compensate for inaccurate or incomplete data.",
      options: ["Whatever", "However", "Although", "Such", "Even though"],
      answer: 1,
      why: "'However + sıfat + özne + fiil' = 'ne kadar … olursa olsun' (no matter how).",
      wrong: ["'Whatever' sıfatla değil isimle kullanılır ya da tek başına durur.", "", "'Although' ardından özne + fiil gelir; sıfat öne alınamaz.", "'Such' isim öbeğiyle kullanılır ve 'that' bağlacını bekler.", "'Even though' da düz cümle ister: even though an algorithm may be sophisticated."],
      tr: "Bir algoritma ne kadar gelişmiş olursa olsun, hatalı ya da eksik verileri telafi edemez.",
      keywords: [["sophisticated", "gelişmiş, karmaşık"], ["compensate for", "telafi etmek"], ["inaccurate", "hatalı"]],
      tip: "However + sıfat/zarf = No matter how; Whatever = No matter what."
    },
    {
      id: "pr4-adverbial-2", type: "grammar_q", topic: "adverbial", level: 2,
      stem: "The eruption threw ---- vast quantities of ash into the atmosphere ---- average temperatures fell across the globe.",
      options: ["so / that", "such / as", "too / that", "such / that", "so / as"],
      answer: 3,
      why: "Sıfat + isim (vast quantities) önünde 'such' kullanılır ve sonuç 'that' ile bağlanır: such vast quantities … that.",
      wrong: ["'So' isimsiz sıfat/zarftan ya da many/much/few/little'dan önce gelir; 'so vast quantities' denmez.", "'Such … as' örnekleme yapar ve ardından tam bir sonuç cümlesi almaz.", "'Too' 'to + V1' ile kullanılır; 'that' ile sonuç cümlesi kurmaz.", "", "'So … as' eşitlik/karşılaştırma yapısıdır; sonuç cümlesi bağlamaz."],
      tr: "Patlama atmosfere o kadar büyük miktarda kül püskürttü ki dünya genelinde ortalama sıcaklıklar düştü.",
      keywords: [["eruption", "(yanardağ) patlaması"], ["ash", "kül"], ["quantity", "miktar"]],
      tip: "so + sıfat + that; such + (a/an) + sıfat + isim + that."
    },
    {
      id: "pr4-adverbial-3", type: "grammar_q", topic: "adverbial", level: 3,
      stem: "---- as the theory may seem at first sight, it has yet to be confirmed by independent experiments.",
      options: ["Convincing", "Convincingly", "Convince", "To convince", "Convinced"],
      answer: 0,
      why: "'Sıfat + as + özne + fiil' yapısı 'although' anlamı verir: Convincing as it may seem = Although it may seem convincing. 'Seem' sıfat ister; ikna eden teoridir.",
      wrong: ["", "'Seem' bağlayıcı fiildir; tamamlayıcısı zarf değil sıfat olmalıdır.", "Yalın fiil 'seem' fiilinin tamamlayıcısı olamaz.", "Mastar bu devrik zıtlık yapısında sıfatın yerini tutmaz.", "'Convinced' 'ikna olmuş' demektir ve kişiler için kullanılır; teori ikna olmaz."],
      tr: "Teori ilk bakışta ne kadar inandırıcı görünse de bağımsız deneylerle henüz doğrulanmamıştır.",
      keywords: [["convincing", "inandırıcı"], ["at first sight", "ilk bakışta"], ["have yet to", "henüz -memiş olmak"]],
      tip: "Sıfat + as/though + özne + be/seem = zıtlık (… olsa da)."
    },
    {
      id: "pr4-adverbial-4", type: "grammar_q", topic: "adverbial", level: 3,
      stem: "Hardly ---- the excavation ---- torrential rain flooded the entire site.",
      options: ["the team had begun / when", "did the team begin / than", "had the team begun / that", "has the team begun / until", "had the team begun / when"],
      answer: 4,
      why: "'Hardly' başa gelince cümle devrik olur ve ikinci bölüm 'when' ile bağlanır: Hardly had + özne + V3 … when + V2.",
      wrong: ["'Hardly' başa geldiğinde yardımcı fiil özneden önce gelmelidir.", "İlk eylem için past perfect gerekir; 'than' de 'hardly' ile değil 'no sooner' ile kullanılır.", "İkinci bölümü 'that' bağlamaz; 'hardly … when' kalıbı gerekir.", "Geçmiş anlatımda (flooded) present perfect kullanılmaz; 'until' da kalıba uymaz.", ""],
      tr: "Ekip kazıya henüz başlamıştı ki sağanak yağmur bütün alanı su altında bıraktı.",
      keywords: [["excavation", "kazı"], ["torrential rain", "sağanak yağmur"], ["flood", "su altında bırakmak"]],
      tip: "Hardly/Scarcely had … when; No sooner had … than."
    },
    {
      id: "pr4-adverbial-5", type: "grammar_q", topic: "adverbial", level: 1,
      stem: "---- the new satellite is fully operational, meteorologists can at last track storms in real time instead of waiting hours for data.",
      options: ["So that", "Even though", "Now that", "As though", "Whereas"],
      answer: 2,
      why: "'Now that' yeni oluşan bir durumu sebep olarak sunar (artık … -diğine göre). 'At last' ipucudur.",
      wrong: ["'So that' amaç bildirir; uydunun çalışması meteorologların izleme yapmasının amacı değildir.", "'Even though' zıtlık kurar; oysa ikinci cümle birincinin beklenen sonucudur.", "", "'As though' gerçek dışı benzetme yapar; burada gerçek bir sebep var.", "'Whereas' iki farklı durumu karşılaştırır; burada karşıtlık yoktur."],
      tr: "Yeni uydu artık tam olarak çalıştığına göre meteorologlar verileri saatlerce beklemek yerine fırtınaları nihayet gerçek zamanlı izleyebiliyor.",
      keywords: [["operational", "çalışır durumda"], ["track", "izlemek, takip etmek"], ["at last", "nihayet"]],
      tip: "Yeni gerçekleşmiş durum + sonucu → now that (artık … -diğine göre)."
    },

    // ── conjunctions ──
    {
      id: "pr4-conjunctions-1", type: "grammar_q", topic: "conjunctions", level: 3,
      stem: "Not only ---- the severity of symptoms, but it also ---- the spread of the virus within households.",
      options: ["the vaccine reduces / limits", "does the vaccine reduces / limit", "the vaccine does reduce / limiting", "has the vaccine reduced / limit", "does the vaccine reduce / limits"],
      answer: 4,
      why: "'Not only' cümle başında olduğunda ilk cümle devrik kurulur (does + özne + V1). İkinci cümle düzdür ve 'it' öznesine uygun 'limits' gelir.",
      wrong: ["'Not only' başa geldiği için devrik yapı gerekir; düz sıra yanlıştır.", "'Does' varken fiil yalın olmalıdır; ikinci bölümde de 'it' ile 'limits' gerekir.", "Devrik yapı kurulmamıştır ve 'limiting' çekimli fiil değildir.", "İlk bölüm devrik olsa da 'it … limit' özne-fiil uyumunu bozar.", ""],
      tr: "Aşı yalnızca belirtilerin şiddetini azaltmakla kalmıyor, aynı zamanda virüsün ev içinde yayılmasını da sınırlıyor.",
      keywords: [["severity", "şiddet, ciddiyet"], ["limit", "sınırlamak"], ["household", "hane, ev halkı"]],
      tip: "Not only + yardımcı fiil + özne + fiil, but + özne + also + fiil."
    },
    {
      id: "pr4-conjunctions-2", type: "grammar_q", topic: "conjunctions", level: 2,
      stem: "Viruses are fundamentally different from bacteria ---- they cannot reproduce outside a living host cell.",
      options: ["so that", "in case", "in that", "as though", "even though"],
      answer: 2,
      why: "'In that' bir yargının hangi açıdan geçerli olduğunu açıklar: 'şu bakımdan ki / -mesi bakımından'.",
      wrong: ["'So that' amaç ya da sonuç bildirir; çoğalamamak farklı olmanın amacı değildir.", "'In case' önlem bildirir (… ihtimaline karşı); burada önlem yoktur.", "", "'As though' gerçek dışı benzetme yapar; cümle ise gerçek bir farkı açıklar.", "'Even though' zıtlık bildirir; ikinci cümle farkla çelişmez, onu açıklar."],
      tr: "Virüsler, canlı bir konak hücrenin dışında çoğalamamaları bakımından bakterilerden temelde farklıdır.",
      keywords: [["fundamentally", "temelde"], ["reproduce", "çoğalmak"], ["host cell", "konak hücre"]],
      tip: "different/similar/unusual … + in that + cümle = '… bakımından'."
    },
    {
      id: "pr4-conjunctions-3", type: "grammar_q", topic: "conjunctions", level: 3,
      stem: "The prototype generates barely enough electricity to power a small lamp, ---- an entire household.",
      options: ["as well as", "let alone", "such as", "owing to", "except for"],
      answer: 1,
      why: "'Let alone' olumsuz ya da olumsuza yakın (barely) ifadeden sonra 'bırakın …-i' anlamı verir; daha zor olan öğeyi ekler.",
      wrong: ["'As well as' ikisinin de başarıldığını söyler; 'barely enough' bununla çelişir.", "", "'Such as' örnek verir; ev, küçük lambanın örneği değildir.", "'Owing to' sebep bildirir; bir ev bu yetersizliğin sebebi değildir.", "'Except for' istisna bildirir; öncesinde istisna yapılacak genel bir grup yoktur."],
      tr: "Prototip, bırakın koca bir evi, küçük bir lambayı çalıştırmaya ancak yetecek kadar elektrik üretiyor.",
      keywords: [["prototype", "ilk örnek, prototip"], ["barely", "ancak, zar zor"], ["power", "enerji sağlamak"]],
      tip: "Olumsuz/barely/hardly + kolay öğe, let alone + zor öğe."
    },
    {
      id: "pr4-conjunctions-4", type: "grammar_q", topic: "conjunctions", level: 1,
      stem: "Desert plants have evolved remarkable ways of storing water. The giant saguaro cactus, ----, can hold hundreds of litres in its pleated stem.",
      options: ["otherwise", "nevertheless", "by contrast", "for instance", "on the contrary"],
      answer: 3,
      why: "İlk cümledeki genel yargı (çöl bitkileri su depolar) ikinci cümlede bir bitkiyle örneklendirilir: for instance.",
      wrong: ["'Otherwise' (aksi takdirde) koşul bildirir; ikinci cümle bir koşulun sonucu değildir.", "'Nevertheless' zıtlık kurar; kaktüs ilk cümleyi doğrular.", "'By contrast' karşıt bir durum ister; kaktüs de su depolayan bir çöl bitkisidir.", "", "'On the contrary' öncekini reddeder; burada önceki yargı destekleniyor."],
      tr: "Çöl bitkileri su depolamak için dikkate değer yöntemler geliştirmiştir. Örneğin dev saguaro kaktüsü, kıvrımlı gövdesinde yüzlerce litre su tutabilir.",
      keywords: [["evolve", "evrimleşerek geliştirmek"], ["store", "depolamak"], ["stem", "gövde, sap"]],
      tip: "Genel yargı → özel örnek: for instance / for example."
    },
    {
      id: "pr4-conjunctions-5", type: "grammar_q", topic: "conjunctions", level: 2,
      stem: "---- the new alloy weighs far less than steel, it is every bit as durable; ----, aircraft manufacturers are eager to adopt it.",
      options: ["Although / consequently", "Because / nevertheless", "Unless / moreover", "Whereas / by contrast", "As if / otherwise"],
      answer: 0,
      why: "Hafif olması ile çelik kadar dayanıklı olması arasında beklenti karşıtlığı vardır (Although). Üreticilerin istekli olması ise bunun sonucudur (consequently).",
      wrong: ["", "Hafiflik dayanıklılığın sebebi değildir; üreticilerin ilgisi de beklenmedik değil, doğal sonuçtur.", "'Unless' koşul kurar; oysa alaşımın hafifliği bir gerçektir.", "'By contrast' karşıt bir durum bekler; üreticilerin isteği olumlu özelliklerin sonucudur.", "'As if' gerçek dışılık bildirir; 'otherwise' (aksi takdirde) de anlamca uymaz."],
      tr: "Yeni alaşım çelikten çok daha hafif olmasına rağmen en az onun kadar dayanıklıdır; bu nedenle uçak üreticileri onu benimsemeye can atıyor.",
      keywords: [["alloy", "alaşım"], ["durable", "dayanıklı"], ["adopt", "benimsemek"]],
      tip: "İki boşluklu bağlaç sorusunda her boşluğu ayrı ayrı yönle: zıtlık mı, sonuç mu?"
    },

    // ── prepositions ──
    {
      id: "pr4-prepositions-1", type: "grammar_q", topic: "prepositions", level: 2,
      stem: "Long-term exposure ---- fine airborne particles has been closely associated ---- a higher risk of heart disease.",
      options: ["to / with", "with / to", "of / by", "to / for", "for / with"],
      answer: 0,
      why: "'Exposure to' (-e maruz kalma) ve 'be associated with' (ile ilişkilendirilmek) sabit edatlı kullanımlardır.",
      wrong: ["", "Edatlar yer değiştirmiştir: 'exposure with' ve 'associated to' standart kullanım değildir.", "'Exposure' maruz kalınan şeyle 'to' alır; 'associated' da 'by' ile değil 'with' ile kullanılır.", "İlk edat doğru olsa da 'associated for' denmez.", "İkinci edat doğru olsa da 'exposure for' maruz kalınan etkeni belirtmez."],
      tr: "Havadaki ince parçacıklara uzun süre maruz kalmak, daha yüksek kalp hastalığı riskiyle yakından ilişkilendirilmiştir.",
      keywords: [["exposure to", "-e maruz kalma"], ["airborne", "havada bulunan"], ["be associated with", "ile ilişkilendirilmek"]],
      tip: "exposure to, associated with, linked to, connected with: isim/sıfatı edatıyla ezberle."
    },
    {
      id: "pr4-prepositions-2", type: "grammar_q", topic: "prepositions", level: 1,
      stem: "The trade restrictions, first introduced in 1801, stayed in force ---- the entire nineteenth century and were lifted only in 1902.",
      options: ["since", "among", "until", "towards", "throughout"],
      answer: 4,
      why: "'Throughout' bir sürenin başından sonuna kadar anlamı verir ve 'the entire century' ile uyumludur.",
      wrong: ["'Since' bir başlangıç noktası ister ve perfect zamanla kullanılır; 'stayed' simple past'tır.", "'Among' ikiden çok kişi ya da şey arasında demektir; süre bildirmez.", "'Until' bir bitiş noktası ister; 'the entire nineteenth century' ise bir süredir.", "'Towards' '-e doğru' demektir; bütün bir yüzyıl boyunca süren durumu anlatmaz.", ""],
      tr: "İlk olarak 1801'de getirilen ticaret kısıtlamaları bütün 19. yüzyıl boyunca yürürlükte kaldı ve ancak 1902'de kaldırıldı.",
      keywords: [["restriction", "kısıtlama"], ["in force", "yürürlükte"], ["lift", "(yasağı) kaldırmak"]],
      tip: "Sürenin tamamı → throughout; başlangıç → since; bitiş → until."
    },
    {
      id: "pr4-prepositions-3", type: "grammar_q", topic: "prepositions", level: 2,
      stem: "With fewer than fifty individuals left in the wild, the leopard is ---- extinction and requires immediate protection.",
      options: ["in the course of", "at the expense of", "by virtue of", "on the verge of", "in favour of"],
      answer: 3,
      why: "'On the verge of' = '-in eşiğinde'. Doğada elliden az birey kalması ve acil koruma ihtiyacı bunu gösterir.",
      wrong: ["'In the course of' 'sırasında, süresince' demektir; bir türün yok olmaya yakınlığını anlatmaz.", "'At the expense of' 'pahasına' demektir; burada bir bedel ilişkisi yoktur.", "'By virtue of' 'sayesinde' demektir ve sebep bildirir.", "", "'In favour of' 'lehinde' demektir; leopar yok oluşu destekleyemez."],
      tr: "Doğada elliden az birey kaldığı için leopar, soyunun tükenmesinin eşiğindedir ve acil korumaya ihtiyaç duymaktadır.",
      keywords: [["in the wild", "doğada, yaban hayatta"], ["extinction", "soyun tükenmesi"], ["immediate", "acil"]],
      tip: "on the verge of / on the brink of + isim / V-ing = '-in eşiğinde'."
    },
    {
      id: "pr4-prepositions-4", type: "grammar_q", topic: "prepositions", level: 2,
      stem: "Since the start of the industrial era, average global temperatures have risen ---- more than one degree Celsius.",
      options: ["with", "at", "by", "on", "from"],
      answer: 2,
      why: "Artış ya da azalışın miktarı 'by' ile belirtilir: rise/fall/increase by + miktar.",
      wrong: ["'With' artışa eşlik eden bir etkeni gösterebilir ama değişim miktarını belirtmez.", "'At' belirli bir düzeyi ya da oranı gösterir (at 20 degrees), fark miktarını değil.", "", "'On' bu fiille değişim miktarı bildirmez.", "'From' başlangıç değerini gösterir ve bir 'to' bekler; burada verilen farkın kendisidir."],
      tr: "Sanayi çağının başlangıcından bu yana ortalama küresel sıcaklıklar bir santigrat dereceden fazla arttı.",
      keywords: [["industrial era", "sanayi çağı"], ["average", "ortalama"], ["rise by", "… kadar artmak"]],
      tip: "rise BY 5 = 5 birim arttı; rise TO 5 = 5'e yükseldi."
    },
    {
      id: "pr4-prepositions-5", type: "grammar_q", topic: "prepositions", level: 2,
      stem: "Some bacteria are resistant ---- several antibiotics at once and are capable ---- passing this trait on to other species.",
      options: ["with / of", "to / of", "to / for", "from / in", "by / to"],
      answer: 1,
      why: "'Resistant to' (-e dirençli) ve 'capable of + V-ing' (-ebilen) sabit sıfat + edat birliktelikleridir.",
      wrong: ["'Resistant with' denmez; dirençli olunan şey 'to' ile verilir.", "", "İlk edat doğru olsa da 'capable' 'for' ile değil 'of' ile kullanılır.", "'Resistant from' ve 'capable in + V-ing' kullanımları yanlıştır.", "'Resistant by' yanlıştır; 'capable' da 'to' almaz (able to ile karıştırma)."],
      tr: "Bazı bakteriler aynı anda birkaç antibiyotiğe dirençlidir ve bu özelliği başka türlere aktarabilir.",
      keywords: [["resistant to", "-e dirençli"], ["capable of", "-ebilen, yetenekli"], ["pass on", "aktarmak"]],
      tip: "able to V1 ama capable of V-ing; resistant / immune / vulnerable to."
    },

    // ── gerund_inf ──
    {
      id: "pr4-gerund_inf-1", type: "grammar_q", topic: "gerund_inf", level: 1,
      stem: "It is no use ---- an elaborate statistical model if the data fed into it are unreliable.",
      options: ["build", "built", "being built", "building", "having been built"],
      answer: 3,
      why: "'It is no use / no good' kalıbından sonra V-ing gelir: … -menin faydası yok.",
      wrong: ["Yalın fiil bu kalıptan sonra kullanılamaz.", "V3 bu kalıpta yer almaz; ayrıca 'an elaborate model' nesnesini alamaz.", "Edilgendir ve nesne alamaz; oysa ardından 'an elaborate model' nesnesi geliyor.", "", "Edilgen perfect gerund da nesne alamaz ve gereksiz yere öncelik bildirir."],
      tr: "İçine girilen veriler güvenilmezse ayrıntılı bir istatistiksel model kurmanın hiçbir faydası yoktur.",
      keywords: [["elaborate", "ayrıntılı, karmaşık"], ["feed into", "(veri) girmek"], ["unreliable", "güvenilmez"]],
      tip: "it's no use, there's no point in, be worth, can't help, be busy + V-ing."
    },
    {
      id: "pr4-gerund_inf-2", type: "grammar_q", topic: "gerund_inf", level: 2,
      stem: "The intense heat made the metal ----, which allowed the engineers ---- it without causing any cracks.",
      options: ["to soften / reshape", "soften / to reshape", "softening / reshaping", "softened / reshape", "soften / reshaping"],
      answer: 1,
      why: "'Make + nesne' yalın fiil alır (made the metal soften); 'allow + nesne' ise 'to + V1' alır (allowed the engineers to reshape).",
      wrong: ["Etken 'make' yapısında 'to' kullanılmaz; 'allow somebody' ise 'to' ister.", "", "'Make + nesne' ardından V-ing gelmez; 'allow somebody' da V-ing almaz.", "Metal yumuşayan taraftır, yalın fiil gerekir; 'allow somebody' yalın fiil almaz.", "İlk boşluk doğru olsa da 'allow + kişi' ardından 'to + V1' gerekir."],
      tr: "Yoğun ısı metalin yumuşamasına yol açtı; bu da mühendislerin onu hiç çatlatmadan yeniden biçimlendirmesine olanak verdi.",
      keywords: [["soften", "yumuşamak"], ["reshape", "yeniden biçimlendirmek"], ["crack", "çatlak"]],
      tip: "make/let + nesne + V1; allow/enable/cause/force + nesne + to V1."
    },
    {
      id: "pr4-gerund_inf-3", type: "grammar_q", topic: "gerund_inf", level: 3,
      stem: "Switching to organic farming usually means ---- lower yields at first, but the farmers we interviewed do not mean ---- the method.",
      options: ["to accept / abandoning", "accepting / abandoning", "accepting / to abandon", "to accept / to abandon", "accept / to abandon"],
      answer: 2,
      why: "'Mean + V-ing' = 'anlamına gelmek, gerektirmek'; 'mean + to V1' = 'niyetinde olmak'. İlkinde özne bir durum, ikincisinde niyet sahibi kişilerdir.",
      wrong: ["İki anlam yer değiştirmiştir: bir uygulama niyet edemez, çiftçiler için de niyet anlamı gerekir.", "İlk boşluk doğru olsa da niyet bildiren 'mean' 'to + V1' ister.", "", "İkinci boşluk doğru olsa da 'anlamına gelmek' için V-ing gerekir.", "'Mean' fiilinden sonra yalın fiil kullanılamaz."],
      tr: "Organik tarıma geçmek genellikle başlangıçta daha düşük verimi kabullenmek anlamına gelir, ancak görüştüğümüz çiftçilerin bu yöntemi bırakmaya niyeti yok.",
      keywords: [["switch to", "-e geçmek"], ["yield", "verim"], ["abandon", "bırakmak, terk etmek"]],
      tip: "mean V-ing = gerektirmek; mean to V1 = niyet etmek."
    },
    {
      id: "pr4-gerund_inf-4", type: "grammar_q", topic: "gerund_inf", level: 2,
      stem: "Over the past decade, the foundation has devoted most of its budget ---- vaccines for neglected tropical diseases.",
      options: ["to developing", "to develop", "developing", "to be developed", "to have developed"],
      answer: 0,
      why: "'Devote something to' yapısındaki 'to' edattır; ardından isim ya da V-ing gelir: to developing vaccines.",
      wrong: ["", "Buradaki 'to' mastar eki değil edattır; yalın fiil gelemez.", "'Devote' ayrılan şeyin amacını 'to' edatıyla ister; edat eksik kalmıştır.", "'To' edatından sonra mastar gelmez; edilgen yapı da 'vaccines' nesnesini alamaz.", "Mastar biçimi 'devote … to' edatıyla uyuşmaz."],
      tr: "Vakıf son on yılda bütçesinin büyük bölümünü ihmal edilmiş tropikal hastalıklara karşı aşı geliştirmeye ayırdı.",
      keywords: [["foundation", "vakıf"], ["devote to", "-e ayırmak, adamak"], ["neglected", "ihmal edilmiş"]],
      tip: "to edatı + V-ing: devoted to, committed to, look forward to, object to, in addition to."
    },
    {
      id: "pr4-gerund_inf-5", type: "grammar_q", topic: "gerund_inf", level: 2,
      stem: "The papyrus fragments are far too fragile ---- without specialised equipment.",
      options: ["handling", "being handled", "handle", "to be handling", "to be handled"],
      answer: 4,
      why: "'Too + sıfat + to V1' = '-emeyecek kadar'. Parçalar ellenen şey olduğundan edilgen mastar uygundur: to be handled.",
      wrong: ["'Too + sıfat' ardından gerund değil 'to + V1' gelir.", "Edilgen anlam uygun olsa da biçim mastar olmalıdır.", "Mastarın 'to' eki eksiktir.", "Etken ve sürerlik bildirir; papirüs parçaları bir şeyi elleyemez.", ""],
      tr: "Papirüs parçaları, özel ekipman olmadan ellenemeyecek kadar kırılgandır.",
      keywords: [["fragment", "parça"], ["fragile", "kırılgan"], ["handle", "ellemek, tutmak"]],
      tip: "too + sıfat + to V1 (olumsuz sonuç); sıfat + enough + to V1 (olumlu sonuç)."
    },

    // ── participles ──
    {
      id: "pr4-participles-1", type: "grammar_q", topic: "participles", level: 2,
      stem: "---- in airtight containers for several decades, the seeds were still able to germinate when they were finally planted.",
      options: ["Having stored", "Storing", "Having been stored", "To store", "To be stored"],
      answer: 2,
      why: "Tohumlar saklanan şeydir ve saklama ana eylemden öncedir: edilgen + öncelik → Having been + V3.",
      wrong: ["Etkendir; tohumların bir şeyi sakladığı anlamına gelir.", "Etkendir ve öncelik bildirmez; saklayan tohumlar değildir.", "", "Amaç bildiren etken mastardır; tohumlar bu eylemi yapamaz.", "'Saklanmak için' amaç bildirir; oysa onlarca yıl süren, tamamlanmış bir durum anlatılıyor."],
      tr: "Onlarca yıl hava geçirmez kaplarda saklanmış olan tohumlar, sonunda ekildiklerinde hâlâ filizlenebiliyordu.",
      keywords: [["airtight", "hava geçirmez"], ["container", "kap"], ["germinate", "filizlenmek"]],
      tip: "Önce olan + edilgen → Having been V3; önce olan + etken → Having V3."
    },
    {
      id: "pr4-participles-2", type: "grammar_q", topic: "participles", level: 3,
      stem: "Their funding ---- before the final season, the archaeologists had no choice but to abandon the site.",
      options: ["having run out", "ran out", "had run out", "to run out", "having been run out"],
      answer: 0,
      why: "Öznesi ana cümleden farklı olan kısaltma (absolute construction): isim + V-ing / having V3, ana cümle. 'Their funding having run out' = ödenekleri tükendiği için.",
      wrong: ["", "Çekimli fiil kullanılırsa iki tam cümle yalnızca virgülle bağlanmış olur; bağlaç gerekir.", "Past perfect de çekimli fiildir; 'because' gibi bir bağlaç olmadan bu yapı kurulamaz.", "Mastar önceden gerçekleşmiş bir sebebi anlatamaz.", "'Run out' (tükenmek) nesnesiz fiildir ve bu anlamda edilgen yapılamaz."],
      tr: "Son sezondan önce ödenekleri tükendiği için arkeologların alanı terk etmekten başka çaresi kalmadı.",
      keywords: [["funding", "ödenek, fon"], ["run out", "tükenmek"], ["have no choice but to", "-mekten başka çaresi olmamak"]],
      tip: "Virgülden önce bağlaç yoksa ve özne farklıysa çekimsiz fiil (V-ing / having V3) ara."
    },
    {
      id: "pr4-participles-3", type: "grammar_q", topic: "participles", level: 3,
      stem: "With global demand for copper ---- and many of the oldest mines now ----, prices are likely to climb further.",
      options: ["risen / exhausting", "rises / exhausted", "to rise / exhaust", "rising / exhausting", "rising / exhausted"],
      answer: 4,
      why: "'With + isim + participle' eşlik eden durumu anlatır. Talep artmaktadır (etken: rising); madenler ise tüketilmiştir (edilgen: exhausted).",
      wrong: ["'Rise' için süren etken durum V-ing ister; madenler de tüketen değil tükenendir.", "'With + isim' ardından çekimli fiil (rises) gelemez.", "'To rise' süren durumu anlatmaz; 'exhaust' yalın biçimi de yapıya uymaz.", "İlk boşluk doğru olsa da 'exhausting' etkendir; madenler tüketilen taraftır.", ""],
      tr: "Küresel bakır talebi artarken ve en eski madenlerin çoğu artık tükenmişken fiyatların daha da yükselmesi muhtemel.",
      keywords: [["copper", "bakır"], ["exhausted", "tükenmiş"], ["climb", "yükselmek"]],
      tip: "with + isim + V-ing (etken) / V3 (edilgen)."
    },
    {
      id: "pr4-participles-4", type: "grammar_q", topic: "participles", level: 1,
      stem: "The outcome of the trial was ----; even the most experienced clinicians were left ---- by the patients' sudden relapse.",
      options: ["disappointed / puzzled", "disappointing / puzzled", "disappointing / puzzling", "disappointed / puzzling", "disappoint / puzzled"],
      answer: 1,
      why: "Duyguyu uyandıran şey -ing (disappointing outcome), duyguyu yaşayan kişi -ed (puzzled clinicians) alır.",
      wrong: ["Sonuç hayal kırıklığını hissedemez; hayal kırıklığı yaratır, bu yüzden -ing gerekir.", "", "Klinisyenler şaşkınlığı yaşayan kişilerdir ve ardından 'by' gelir; -ed gerekir.", "İki sıfat da ters kullanılmıştır: sonuç etkiler, kişiler etkilenir.", "'Was' fiilinden sonra yalın fiil gelemez; sıfat gerekir."],
      tr: "Denemenin sonucu hayal kırıklığı yarattı; en deneyimli klinisyenler bile hastalarda hastalığın aniden nüksetmesi karşısında şaşkına döndü.",
      keywords: [["outcome", "sonuç"], ["clinician", "klinisyen"], ["relapse", "hastalığın nüksetmesi"]],
      tip: "Etkileyen → V-ing; etkilenen → V-ed."
    },
    {
      id: "pr4-participles-5", type: "grammar_q", topic: "participles", level: 2,
      stem: "A massive landslide crashed into the reservoir, ---- a wave that swept away several villages downstream.",
      options: ["generated", "being generated", "to be generated", "generating", "having been generated"],
      answer: 3,
      why: "Virgülden sonra V-ing, önceki olayın doğrudan sonucunu anlatır: …, generating a wave = and this generated a wave.",
      wrong: ["Çekimli fiil olarak kullanılması için 'and' ya da 'which' gerekirdi; V3 olarak da nesne alamaz.", "Edilgendir ve 'a wave' nesnesini alamaz; dalgayı oluşturan heyelandır.", "Edilgen mastar nesne alamaz ve sonuç ilişkisi kurmaz.", "", "Edilgendir ve öncelik bildirir; dalga ise heyelanın sonucudur."],
      tr: "Devasa bir heyelan baraj gölüne çarptı ve aşağı havzadaki birkaç köyü silip süpüren bir dalga oluşturdu.",
      keywords: [["landslide", "heyelan"], ["reservoir", "baraj gölü"], ["sweep away", "silip süpürmek"]],
      tip: "Cümle, + V-ing (causing, making, generating…) = 've böylece … -dı'."
    },

    // ── pronouns_quant ──
    {
      id: "pr4-pronouns_quant-1", type: "grammar_q", topic: "pronouns_quant", level: 2,
      stem: "Of the three candidate vaccines, one was abandoned at an early stage, ---- is still being tested, and ---- has already been licensed.",
      options: ["other / another", "another / the other", "the other / others", "others / the other", "another / other"],
      answer: 1,
      why: "Üç öğe sayılırken: one … another (kalan ikiden biri) … the other (geriye kalan son tek). İki fiil de tekildir (is, has).",
      wrong: ["'Other' tekil isim yerine tek başına kullanılamaz; son kalan öğe de belirli olmalıdır.", "", "Geriye iki aşı varken 'the other' denemez; 'others' ise 'has' ile uyuşmaz.", "'Others' çoğuldur; 'is' fiiliyle kullanılamaz.", "İlk boşluk doğru olsa da 'other' tek başına özne olamaz; 'the other' gerekir."],
      tr: "Üç aday aşıdan biri erken aşamada bırakıldı, bir diğeri hâlâ test ediliyor, sonuncusu ise çoktan ruhsat aldı.",
      keywords: [["candidate", "aday"], ["abandon", "bırakmak"], ["license", "ruhsat vermek"]],
      tip: "İki öğe: one … the other; üç öğe: one … another … the other; belirsiz çoğul: some … others."
    },
    {
      id: "pr4-pronouns_quant-2", type: "grammar_q", topic: "pronouns_quant", level: 1,
      stem: "Extracting aluminium from its ore requires ---- electricity, which is why recycling the metal makes economic sense.",
      options: ["a great many", "a large number of", "quite a few", "a great deal of", "several"],
      answer: 3,
      why: "'Electricity' sayılamaz bir isimdir; büyük miktar için 'a great deal of' kullanılır.",
      wrong: ["'A great many' yalnızca sayılabilen çoğul isimlerle kullanılır.", "'A large number of' sayılabilen çoğul isim ister.", "'Quite a few' (epeyce) sayılabilen çoğul isimlerle kullanılır.", "", "'Several' sayılabilen çoğul isim ister."],
      tr: "Alüminyumu cevherinden çıkarmak büyük miktarda elektrik gerektirir; bu yüzden metali geri dönüştürmek ekonomik açıdan mantıklıdır.",
      keywords: [["extract", "çıkarmak, elde etmek"], ["ore", "cevher"], ["make sense", "mantıklı olmak"]],
      tip: "Sayılamaz: a great deal of, an amount of, much; sayılabilen: a number of, many, several, few."
    },
    {
      id: "pr4-pronouns_quant-3", type: "grammar_q", topic: "pronouns_quant", level: 1,
      stem: "---- of the information stored on the damaged drive could be recovered, so the researchers had to start again from scratch.",
      options: ["None", "No", "Neither", "Every", "Few"],
      answer: 0,
      why: "'None of + the + isim' hem sayılabilen hem sayılamayan isimlerle kullanılır. Her şeye baştan başlanması hiçbir bilginin kurtarılamadığını gösterir.",
      wrong: ["", "'No' doğrudan isimden önce gelir (no information); 'of' ile kullanılmaz.", "'Neither' iki sayılabilen öğe için kullanılır; 'information' sayılamaz.", "'Every' 'of' ile kullanılamaz; ayrıca anlam da ters olur.", "'Few' sayılabilen çoğul isim ister; 'information' için 'little' gerekirdi."],
      tr: "Hasarlı sürücüde saklanan bilgilerin hiçbiri kurtarılamadı; bu yüzden araştırmacılar sıfırdan başlamak zorunda kaldı.",
      keywords: [["drive", "(bellek) sürücü"], ["recover", "kurtarmak, geri almak"], ["from scratch", "sıfırdan"]],
      tip: "no + isim; none of + the/my/these + isim."
    },
    {
      id: "pr4-pronouns_quant-4", type: "grammar_q", topic: "pronouns_quant", level: 2,
      stem: "Almost ---- complex organisms on Earth rely, directly or indirectly, on energy captured from sunlight.",
      options: ["most", "every", "whole", "much", "all"],
      answer: 4,
      why: "'Almost' ile çoğul isim önünde 'all' kullanılır: almost all organisms (neredeyse bütün).",
      wrong: ["'Almost most' denmez; 'almost' tam bir niceliğe (all, every, no) yaklaşır.", "'Every' tekil isimle kullanılır; 'organisms' çoğuldur.", "'Whole' tekil isimle ve belirleyiciyle kullanılır: the whole organism.", "'Much' sayılamayan isimlerle kullanılır; 'organisms' sayılabilir çoğuldur.", ""],
      tr: "Dünya'daki karmaşık organizmaların neredeyse tamamı, doğrudan ya da dolaylı olarak güneş ışığından yakalanan enerjiye bağımlıdır.",
      keywords: [["complex", "karmaşık"], ["rely on", "-e dayanmak, bağımlı olmak"], ["capture", "yakalamak"]],
      tip: "almost all + çoğul; almost every + tekil; most + çoğul (almost olmadan)."
    },
    {
      id: "pr4-pronouns_quant-5", type: "grammar_q", topic: "pronouns_quant", level: 3,
      stem: "The two proteins are completely inactive on their own: they must bind to ---- because ---- can function alone.",
      options: ["each other / both", "themselves / either", "each other / neither", "another / each", "one other / every"],
      answer: 2,
      why: "İki öğe arasındaki karşılıklılık 'each other' ile, iki öğenin ikisinin de olmaması 'neither' ile anlatılır (inactive on their own → hiçbiri tek başına çalışamaz).",
      wrong: ["'Both can function alone' ilk cümledeki 'inactive on their own' ile çelişir.", "'Themselves' karşılıklılığı değil kendine yönelmeyi anlatır; 'either' da çalışabildiklerini söyleyerek çelişki yaratır.", "", "'Another' üçüncü bir protein düşündürür; 'each can function alone' da ilk cümleyle çelişir.", "Karşılıklılık 'one other' ile değil 'each other / one another' ile kurulur; 'every' tek başına özne olamaz."],
      tr: "İki protein tek başına tamamen etkisizdir: ikisinden hiçbiri yalnız başına işlev göremediği için birbirlerine bağlanmaları gerekir.",
      keywords: [["inactive", "etkisiz"], ["bind to", "-e bağlanmak"], ["function", "işlev görmek"]],
      tip: "İki öğe: both / either / neither; üç ve üstü: all / any / none."
    },

    // ── comparisons ──
    {
      id: "pr4-comparisons-1", type: "grammar_q", topic: "comparisons", level: 2,
      stem: "Under identical conditions, the improved variety yielded twice ---- grain per hectare ---- the traditional one.",
      options: ["as many / as", "as much / than", "so much / than", "much / as", "as much / as"],
      answer: 4,
      why: "Kat ifadesi: twice + as + miktar + isim + as. 'Grain' burada sayılamaz olduğundan 'much' gelir.",
      wrong: ["'Grain' (tahıl) burada sayılamaz isimdir; 'many' ile kullanılamaz.", "'As much' yapısı 'than' ile değil ikinci bir 'as' ile tamamlanır.", "'Twice' ardından 'so' kullanılmaz; 'than' de bu yapıya uymaz.", "İlk 'as' eksiktir; 'twice much' denmez.", ""],
      tr: "Aynı koşullar altında geliştirilmiş çeşit, hektar başına geleneksel çeşidin iki katı tahıl verdi.",
      keywords: [["identical", "özdeş, aynı"], ["variety", "(bitki) çeşit"], ["yield", "ürün vermek"]],
      tip: "twice / three times + as much (sayılamaz) / as many (çoğul) + isim + as."
    },
    {
      id: "pr4-comparisons-2", type: "grammar_q", topic: "comparisons", level: 3,
      stem: "Of the two landing sites under consideration, the northern one was judged ---- because of its steep slopes, so the southern one was selected.",
      options: ["the most dangerous", "more dangerous than", "the more dangerous", "as dangerous as", "the dangerous"],
      answer: 2,
      why: "'Of the two' ile yalnızca iki öğe karşılaştırılırken 'the + comparative' kullanılır: the more dangerous (ikisinden daha tehlikeli olanı).",
      wrong: ["Superlative üç ya da daha fazla öğe için kullanılır; burada iki alan vardır.", "'Than' ardından karşılaştırılan öğe gerekir; burada 'because of' geliyor.", "", "İkinci 'as' ardından bir öğe gerekir; ayrıca eşitlik olsa güneydekinin seçilme gerekçesi kalmazdı.", "'Of the two' derece bildiren bir yapı ister; yalın sıfat karşılaştırma kurmaz."],
      tr: "Değerlendirilen iki iniş alanından kuzeydeki, dik yamaçları nedeniyle daha tehlikeli bulundu; bu yüzden güneydeki seçildi.",
      keywords: [["landing site", "iniş alanı"], ["steep", "dik"], ["slope", "yamaç, eğim"]],
      tip: "of the two → the + comparative; of the three/all → the + superlative."
    },
    {
      id: "pr4-comparisons-3", type: "grammar_q", topic: "comparisons", level: 1,
      stem: "As sea ice retreats a little further every summer, Arctic shipping routes are becoming ---- accessible to commercial vessels.",
      options: ["the more and more", "more and more", "most and most", "as more as", "much and more"],
      answer: 1,
      why: "Giderek artan değişim 'comparative + and + comparative' ile verilir: more and more accessible (giderek daha erişilebilir).",
      wrong: ["Bu ikili yapı 'the' almaz; 'the more …, the more …' farklı bir kalıptır.", "", "Superlative tekrarıyla böyle bir yapı kurulmaz.", "'As … as' arasına comparative değil yalın sıfat girer.", "'And' ile iki aynı comparative bağlanır; 'much' comparative değildir."],
      tr: "Deniz buzu her yaz biraz daha geri çekildikçe Arktik deniz yolları ticari gemiler için giderek daha erişilebilir hâle geliyor.",
      keywords: [["retreat", "geri çekilmek"], ["shipping route", "deniz taşımacılığı rotası"], ["vessel", "gemi"]],
      tip: "faster and faster / more and more + uzun sıfat = 'giderek daha …'."
    },
    {
      id: "pr4-comparisons-4", type: "grammar_q", topic: "comparisons", level: 3,
      stem: "Impressive as they are, today's solar cells are nowhere near ---- the theoretical limit would allow.",
      options: ["more efficient than", "most efficient as", "so efficient than", "as efficient as", "efficient as"],
      answer: 3,
      why: "'Nowhere near as + sıfat + as' = '… kadar olmaktan çok uzak'. Eşitlik yapısının güçlü olumsuzudur.",
      wrong: ["'Nowhere near' comparative ile değil 'as … as' ile kullanılır.", "Superlative 'as' ile tamamlanmaz; eşitlik yapısında yalın sıfat kullanılır.", "'So … than' diye bir yapı yoktur; 'as/so' ikinci 'as' ile tamamlanır.", "", "İlk 'as' eksiktir; 'nowhere near as efficient as' gerekir."],
      tr: "Ne kadar etkileyici olsalar da günümüzün güneş hücreleri, kuramsal sınırın izin vereceği verimliliğin çok gerisindedir.",
      keywords: [["solar cell", "güneş hücresi"], ["nowhere near", "… olmaktan çok uzak"], ["theoretical", "kuramsal"]],
      tip: "as … as güçlendiricileri: just, nearly, nowhere near, not nearly, every bit."
    },
    {
      id: "pr4-comparisons-5", type: "grammar_q", topic: "comparisons", level: 2,
      stem: "The images from the new scanner are far superior ---- those produced by older models, and they can be obtained in ---- time.",
      options: ["to / less", "than / less", "to / fewer", "than / fewer", "from / least"],
      answer: 0,
      why: "'Superior, inferior, senior, junior, prior' Latince kökenli karşılaştırma sıfatlarıdır ve 'than' yerine 'to' alır. 'Time' sayılamaz olduğundan 'less' kullanılır.",
      wrong: ["", "'Superior' zaten karşılaştırma bildirir ama 'than' ile değil 'to' ile kullanılır.", "'Fewer' sayılabilen çoğul isimlerle kullanılır; süre anlamındaki 'time' sayılamaz.", "İki boşluk da yanlıştır: 'superior' 'to' ister, 'time' ise 'less' ister.", "'Superior from' denmez; superlative 'least' de 'the' ister ve karşılaştırmaya uymaz."],
      tr: "Yeni tarayıcıdan elde edilen görüntüler eski modellerin ürettiklerinden çok daha üstün ve daha kısa sürede elde edilebiliyor.",
      keywords: [["superior to", "-den üstün"], ["scanner", "tarayıcı"], ["obtain", "elde etmek"]],
      tip: "superior / inferior / prior / preferable + to (than değil)."
    },

    // ── parallel ──
    {
      id: "pr4-parallel-1", type: "grammar_q", topic: "parallel", level: 1,
      stem: "An ideal insulation material for spacecraft must be lightweight, flexible and ----.",
      options: ["durable", "durably", "durability", "it is durable", "being durable"],
      answer: 0,
      why: "'Must be' fiiline bağlı sıralamada bütün öğeler sıfat olmalıdır: lightweight, flexible and durable.",
      wrong: ["", "Zarf, 'be' fiilinin tamamlayıcısı olamaz ve sıfatlarla paralel değildir.", "İsimdir; sıfat sıralamasını bozar.", "Tam cümledir; iki sıfatın yanına cümle eklenemez.", "Gerund öbeği sıfatlarla paralel değildir; 'must be being' yapısı da oluşur."],
      tr: "Uzay araçları için ideal bir yalıtım malzemesi hafif, esnek ve dayanıklı olmalıdır.",
      keywords: [["insulation", "yalıtım"], ["flexible", "esnek"], ["durable", "dayanıklı"]],
      tip: "Sıralamada ilk iki öğenin türüne bak (sıfat, sıfat → sıfat)."
    },
    {
      id: "pr4-parallel-2", type: "grammar_q", topic: "parallel", level: 3,
      stem: "According to the economist, the famine was caused not so much by a shortage of food ---- its unequal distribution.",
      options: ["than by", "or by", "nor by", "as because", "as by"],
      answer: 4,
      why: "'Not so much X as Y' (X'ten çok Y) kalıbında iki taraf aynı biçimde olmalıdır: by a shortage … as by its unequal distribution.",
      wrong: ["'So much' 'than' ile değil 'as' ile tamamlanır.", "'Or' bu kalıbı tamamlamaz; 'X'ten çok Y' anlamı kurulmaz.", "'Nor' 'neither' ile eşleşir; 'not so much' ile kullanılmaz.", "'As' doğru olsa da 'because' cümle ister; ilk taraftaki 'by + isim' ile paralel değildir.", ""],
      tr: "İktisatçıya göre kıtlığa, gıda yetersizliğinden çok gıdanın eşitsiz dağılımı neden oldu.",
      keywords: [["famine", "kıtlık"], ["shortage", "yetersizlik"], ["distribution", "dağılım"]],
      tip: "not so much + X + as + Y: X ve Y aynı yapıda (by … as by …)."
    },
    {
      id: "pr4-parallel-3", type: "grammar_q", topic: "parallel", level: 2,
      stem: "The programme aims to prevent chronic diseases rather than ---- them, and to educate patients instead of simply ---- drugs.",
      options: ["treating / prescribe", "treats / to prescribe", "treated / prescribed", "treat / prescribing", "treat / prescribe"],
      answer: 3,
      why: "'Rather than' paralellik ister: to prevent … rather than treat. 'Instead of' ise edattır ve V-ing alır: instead of prescribing.",
      wrong: ["'Instead of' edatından sonra yalın fiil gelemez.", "Çekimli 'treats' 'to prevent' ile paralel değildir; edattan sonra da mastar gelmez.", "V3 biçimleri 'to prevent' mastarıyla paralel olmaz ve 'them' nesnesini açıklayamaz.", "", "İlk boşluk doğru olsa da 'instead of' ardından V-ing gerekir."],
      tr: "Program, kronik hastalıkları tedavi etmekten ziyade önlemeyi ve yalnızca ilaç yazmak yerine hastaları eğitmeyi amaçlıyor.",
      keywords: [["chronic", "kronik"], ["prescribe", "(ilaç) yazmak"], ["rather than", "-den ziyade"]],
      tip: "to V1 … rather than V1; instead of + V-ing."
    },
    {
      id: "pr4-parallel-4", type: "grammar_q", topic: "parallel", level: 2,
      stem: "To prevent decay, plant specimens can be either ---- in liquid nitrogen or ---- between sheets of absorbent paper.",
      options: ["frozen / drying", "freezing / dried", "frozen / dried", "freeze / dry", "to freeze / drying"],
      answer: 2,
      why: "'Either … or' iki tarafında aynı biçim ister. 'Can be' ardından edilgen anlam gerektiği için ikisi de V3 olur: frozen / dried.",
      wrong: ["İkinci öğe V-ing olduğu için ilk öğeyle paralel değildir.", "İlk öğe V-ing, ikincisi V3'tür; paralellik bozulmuştur ve örnekler dondurma işini yapmaz.", "", "'Can be' ardından yalın fiil gelemez.", "İki öğe hem birbirine paralel değildir hem de edilgen anlamı vermez."],
      tr: "Bitki örnekleri çürümeyi önlemek için ya sıvı azotta dondurulabilir ya da emici kâğıt tabakaları arasında kurutulabilir.",
      keywords: [["decay", "çürüme"], ["specimen", "örnek, numune"], ["absorbent", "emici"]],
      tip: "either'dan hemen sonraki biçim = or'dan hemen sonraki biçim."
    },
    {
      id: "pr4-parallel-5", type: "grammar_q", topic: "parallel", level: 2,
      stem: "The report draws attention to the rapid loss of wetlands, the decline of pollinating insects and ----.",
      options: ["invasive species are spreading", "the spread of invasive species", "to spread invasive species", "spread invasive species", "because invasive species are spreading"],
      answer: 1,
      why: "Sıralama 'the + isim + of …' öbeklerinden oluşur: the loss of…, the decline of…, the spread of….",
      wrong: ["Tam cümledir; isim öbekleriyle sıralanamaz ve 'to' edatının nesnesi olamaz.", "", "Mastar öbeği isim öbekleriyle paralel değildir; ayrıca yayma eylemini amaç gibi gösterir.", "Fiil öbeğidir; 'the loss' ve 'the decline' ile paralel değildir.", "Sebep cümleciğidir; isim öbekleri sıralamasına eklenemez."],
      tr: "Rapor, sulak alanların hızla yok olmasına, tozlaştırıcı böceklerin azalmasına ve istilacı türlerin yayılmasına dikkat çekiyor.",
      keywords: [["wetland", "sulak alan"], ["pollinate", "tozlaştırmak"], ["invasive species", "istilacı tür"]],
      tip: "the + isim + of …, the + isim + of … and → yine the + isim + of …."
    }
  ]);
})(window.YDS_DATA);
