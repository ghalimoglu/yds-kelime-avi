// Dil bilgisi dersleri 1: tenses, passive, modals, conditionals, relatives, noun_clauses
// Sorular özgündür; gerçek ÖSYM sorusu değildir.
window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.lessons = (D.lessons || []).concat([

    // ───────────────────────── TENSES ─────────────────────────
    {
      id: "tenses",
      group: "grammar",
      title: "Tenses (Zamanlar)",
      summary: "YDS'de zaman sorularını cümledeki zaman ifadelerinden (since, by the time, over the past…) ve yan cümle–ana cümle uyumundan çözmeyi öğrenirsin.",
      sections: [
        {
          h: "Present Perfect mi, Simple Past mı?",
          body: "**Present perfect (have/has V3)** geçmişte başlayıp etkisi ya da süresi bugüne uzanan durumlar içindir. İpuçları: **since, for, so far, up to now, recently, lately, over/in the past/last ... years, in recent years, to date**.\n**Simple past (V2)** geçmişte bitmiş, zamanı belli olaylar içindir. İpuçları: **ago, in 1990, last year, yesterday, in the 19th century, when he was young**.\n**since + geçmiş zaman cümlesi**: Since the project started, we have collected ... (since'ten sonra V2, ana cümlede present perfect).",
          examples: [
            ["Over the past decade, the price of solar panels has fallen by almost 90 percent.", "Son on yılda güneş panellerinin fiyatı neredeyse yüzde 90 düştü."],
            ["The first vaccine was developed by Edward Jenner in 1796.", "İlk aşı 1796'da Edward Jenner tarafından geliştirildi."],
            ["Since the telescope was launched, it has transformed our view of the early universe.", "Teleskop fırlatıldığından beri evrenin ilk dönemlerine bakışımızı değiştirdi."]
          ]
        },
        {
          h: "Past Perfect ve 'by the time' kalıbı",
          body: "**Past perfect (had V3)** geçmişteki bir olaydan daha önce tamamlanmış olayı anlatır.\n**By the time + V2 → ana cümle had V3** (… olduğunda çoktan …mıştı).\n**By the time + V1 (present) → ana cümle will have V3** (… olduğunda …mış olacak).\n**before / after / when / until / as soon as** ile de past perfect sık kullanılır: After the samples had been collected, they were sent to the lab.\n**It was not until / only after** gibi kalıplarda olayların sırası önemlidir.",
          examples: [
            ["By the time the firefighters arrived, the chemical leak had spread to the river.", "İtfaiyeciler vardığında kimyasal sızıntı nehre yayılmıştı."],
            ["By the time the next generation of reactors is built, current designs will have become obsolete.", "Yeni nesil reaktörler inşa edildiğinde mevcut tasarımlar demode olmuş olacak."],
            ["The patient had already recovered before the test results came back.", "Test sonuçları gelmeden önce hasta çoktan iyileşmişti."]
          ]
        },
        {
          h: "Gelecek zaman ve zaman bağlaçları",
          body: "**when, as soon as, until, before, after, once, by the time** ile kurulan zaman yan cümlesinde gelecek anlamı için **will kullanılmaz**; **present simple** ya da **present perfect** kullanılır. Ana cümlede will / be going to / emir / modal olur.\n**Future perfect (will have V3)**: belirli bir gelecek zamandan önce tamamlanacak eylem. İpucu: **by 2050, by the end of this century, by the time + V1**.\n**Future continuous (will be V-ing)**: gelecekte belli bir anda sürüyor olacak eylem.",
          examples: [
            ["The drug will not be marketed until it has passed all clinical trials.", "İlaç bütün klinik denemeleri geçene kadar piyasaya sürülmeyecek."],
            ["By 2040, electric vehicles will have replaced most petrol cars in Europe.", "2040'a kadar elektrikli araçlar Avrupa'daki benzinli araçların çoğunun yerini almış olacak."],
            ["As soon as the data arrive, the team will start the analysis.", "Veriler gelir gelmez ekip analize başlayacak."]
          ]
        },
        {
          h: "Continuous ve Perfect Continuous",
          body: "**Past continuous (was/were V-ing)** geçmişte süren bir eylemi anlatır; araya giren kısa olay ise simple past ile verilir: **While/As + was V-ing, ... V2**.\n**Present perfect continuous (have been V-ing)**: geçmişte başlayıp hâlâ süren eylemin **süresini** vurgular (for/since ile).\n**Past perfect continuous (had been V-ing)**: geçmişteki bir andan önce bir süredir devam etmekte olan eylem: They **had been working** for ten hours **when** the system crashed.",
          examples: [
            ["While the geologists were drilling the ice core, a sudden storm forced them to stop.", "Jeologlar buz karotu delerken ani bir fırtına onları durmaya zorladı."],
            ["Researchers have been monitoring the volcano since 2015.", "Araştırmacılar 2015'ten beri yanardağı izliyorlar."],
            ["The participants had been fasting for twelve hours when their blood samples were taken.", "Kan örnekleri alındığında katılımcılar on iki saattir aç bekliyorlardı."]
          ]
        },
        {
          h: "Zaman uyumu (sequence of tenses)",
          body: "Ana cümle geçmişteyse yan cümle de genellikle geçmişe kayar: Scientists **believed** that the Earth **was** flat.\nAncak bilimsel genel gerçekler present kalabilir: Galileo showed that the Earth **moves** around the Sun.\n**It is the first/second time + have V3**; **It was the first time + had V3**.\nYDS'de iki boşluklu sorularda önce zaman ifadesini bul, sonra iki parçanın birbiriyle uyumlu olup olmadığını kontrol et.",
          examples: [
            ["It was the first time the researchers had observed such behaviour in wild dolphins.", "Araştırmacıların vahşi yunuslarda böyle bir davranışı ilk kez gözlemleyişiydi."],
            ["Early physicians thought that diseases were caused by bad air.", "İlk dönem hekimler hastalıkların kötü havadan kaynaklandığını düşünüyordu."]
          ]
        }
      ],
      tips: [
        "YDS'de zaman sorusunda önce cümledeki zaman zarfını ara: since/for/over the past → present perfect; ago/in 1990 → simple past.",
        "YDS'de 'By the time + V2' görürsen ana cümlede had V3; 'By the time + V1' görürsen will have V3 ipucunu kullan.",
        "YDS'de when/until/as soon as/before ile kurulan yan cümlede will içeren seçenekleri hemen ele.",
        "YDS'de iki boşluklu zaman sorularında önce kesin olan boşluğu (genellikle zaman zarfına yakın olanı) çöz, sonra kalan seçenekleri kontrol et.",
        "YDS'de aktif/pasif farkını da gözden kaçırma: özne eylemi yapamıyorsa (data, samples, the bridge) pasif seçenek doğru olabilir."
      ],
      questions: [
        {
          id: "gr1-tenses-01", type: "grammar_q", topic: "tenses", level: 1,
          stem: "Since the invention of the microscope, scientists ---- thousands of previously unknown microorganisms.",
          options: ["have identified", "identified", "had identified", "are identifying", "will identify"],
          answer: 0,
          why: "'Since + geçmişteki bir başlangıç noktası' eylemin geçmişte başlayıp bugüne kadar sürdüğünü gösterir; bu yüzden present perfect (have identified) gerekir.",
          wrong: ["", "Simple past bitmiş ve zamanı belli eylem içindir; 'since' ile bugüne uzanan süre anlatılamaz.", "Past perfect için geçmişte ikinci bir referans olay gerekir; cümlede yok ve 'since' bugüne bağlar.", "Present continuous 'since' ile kullanılmaz; süreklilik için 'have been identifying' gerekirdi.", "Gelecek zaman, geçmişten bugüne uzanan 'since' ifadesiyle uyuşmaz."],
          tr: "Mikroskobun icadından bu yana bilim insanları daha önce bilinmeyen binlerce mikroorganizmayı tanımladı.",
          keywords: [["invention", "icat"], ["identify", "tanımlamak, saptamak"], ["previously", "daha önce"], ["microorganism", "mikroorganizma"]],
          tip: "since + nokta / for + süre → ana cümlede present perfect."
        },
        {
          id: "gr1-tenses-02", type: "grammar_q", topic: "tenses", level: 1,
          stem: "Christiaan Barnard ---- the world's first successful human heart transplant in 1967.",
          options: ["has performed", "performed", "had performed", "has been performing", "would perform"],
          answer: 1,
          why: "'in 1967' geçmişte bitmiş, zamanı belli bir olayı gösterir; bu yüzden simple past (performed) kullanılır.",
          wrong: ["Present perfect, 'in 1967' gibi kesin geçmiş zaman ifadesiyle kullanılmaz.", "", "Past perfect için 1967'den sonra gerçekleşen ikinci bir geçmiş olay gerekirdi; cümlede yok.", "Present perfect continuous bugüne uzanan süreç anlatır; 1967'de bitmiş bir olaya uymaz.", "'would perform' geçmişteki gelecek ya da koşul anlamı taşır; burada gerçekleşmiş bir olay anlatılıyor."],
          tr: "Christiaan Barnard dünyanın ilk başarılı insan kalp naklini 1967'de gerçekleştirdi.",
          keywords: [["perform", "gerçekleştirmek"], ["transplant", "nakil"], ["successful", "başarılı"]],
          tip: "Belirli geçmiş zaman (in 1967, ago, last year) → simple past."
        },
        {
          id: "gr1-tenses-03", type: "grammar_q", topic: "tenses", level: 2,
          stem: "By the time the vaccine became widely available, the virus ---- to more than forty countries.",
          options: ["has spread", "spreads", "had spread", "will have spread", "is spreading"],
          answer: 2,
          why: "'By the time + simple past (became)' kalıbında ana cümledeki eylem daha önce tamamlanmıştır; bu yüzden past perfect (had spread) gerekir.",
          wrong: ["Present perfect bugüne bağlanır; 'became' ile kurulan geçmiş referansa uymaz.", "Geniş zaman genel gerçek anlatır; geçmişteki bir ana göre tamamlanmış eylemi veremez.", "", "Future perfect 'by the time + present' ile kullanılır; burada yan cümle geçmiş zamandadır.", "Present continuous şu an süren eylemi anlatır; geçmiş zaman yan cümlesiyle uyuşmaz."],
          tr: "Aşı yaygın olarak erişilebilir hâle geldiğinde virüs kırktan fazla ülkeye yayılmıştı.",
          keywords: [["widely available", "yaygın olarak erişilebilir"], ["spread", "yayılmak"], ["by the time", "…dığında, …e kadar"]],
          tip: "By the time + V2 → had V3."
        },
        {
          id: "gr1-tenses-04", type: "grammar_q", topic: "tenses", level: 2,
          stem: "The researchers will not publish their findings until an independent laboratory ---- the data.",
          options: ["will verify", "would verify", "had verified", "verifies", "verified"],
          answer: 3,
          why: "'until' bir zaman bağlacıdır; ana cümle gelecek zamanda (will not publish) olduğunda zaman yan cümlesinde will kullanılmaz, present simple (verifies) gelir.",
          wrong: ["Zaman bağlaçlarından (until, when, before) sonra gelecek anlamı için will kullanılmaz.", "'would' geçmişteki gelecek/koşul anlamı verir; ana cümledeki 'will' ile uyuşmaz.", "Past perfect geçmişe ait bir sıralama gösterir; gelecekle ilgili bu cümleye uymaz.", "", "Simple past, ana cümledeki gelecek zamanla (will not publish) zaman uyumunu bozar."],
          tr: "Araştırmacılar, bağımsız bir laboratuvar verileri doğrulayana kadar bulgularını yayımlamayacak.",
          keywords: [["publish", "yayımlamak"], ["findings", "bulgular"], ["independent", "bağımsız"], ["verify", "doğrulamak"]],
          tip: "Gelecek anlamlı zaman yan cümlesi (until/when/as soon as) → present simple veya present perfect; will yok."
        },
        {
          id: "gr1-tenses-05", type: "grammar_q", topic: "tenses", level: 2,
          stem: "According to some projections, by 2050 global energy demand ---- by nearly fifty percent compared with 2020 levels.",
          options: ["increased", "has increased", "had increased", "is increasing", "will have increased"],
          answer: 4,
          why: "'by 2050' gelecekteki bir zaman noktasına kadar tamamlanacak eylemi gösterir; bu yüzden future perfect (will have increased) gerekir.",
          wrong: ["Simple past geçmiş içindir; 2050 gelecekteki bir tarihtir.", "Present perfect bugüne kadar olanı anlatır; 'by 2050' ile uyuşmaz.", "Past perfect geçmişteki bir andan önceki eylem içindir; gelecek tarihle kullanılmaz.", "Present continuous şu anki süreci anlatır; 'by 2050' gibi tamamlanma noktası gerektiren ifadeyle uyuşmaz.", ""],
          tr: "Bazı öngörülere göre 2050'ye kadar küresel enerji talebi 2020 seviyelerine kıyasla yaklaşık yüzde elli artmış olacak.",
          keywords: [["projection", "öngörü, tahmin"], ["demand", "talep"], ["compared with", "…e kıyasla"]],
          tip: "by + gelecek tarih → will have V3."
        },
        {
          id: "gr1-tenses-06", type: "grammar_q", topic: "tenses", level: 1,
          stem: "While the astronomers ---- the faint signal, a power outage interrupted the observation.",
          options: ["have analysed", "were analysing", "had been analysed", "analyse", "will be analysing"],
          answer: 1,
          why: "'While' geçmişte süren uzun eylemi, 'interrupted' ise araya giren kısa olayı gösterir; süren eylem past continuous (were analysing) ile verilir.",
          wrong: ["Present perfect, geçmişte araya giren olayla (interrupted) zaman uyumu sağlamaz.", "", "Pasif yapı anlamsızdır; analizi yapan gökbilimcilerdir, ayrıca 'signal' nesnesi zaten var.", "Geniş zaman, geçmiş zamandaki ana cümleyle uyuşmaz.", "Future continuous gelecek içindir; ana cümle geçmiştedir."],
          tr: "Gökbilimciler zayıf sinyali analiz ederken bir elektrik kesintisi gözlemi yarıda kesti.",
          keywords: [["faint", "zayıf, belli belirsiz"], ["power outage", "elektrik kesintisi"], ["interrupt", "kesintiye uğratmak"]],
          tip: "While/As + was/were V-ing, … V2 (süren eylem + araya giren olay)."
        },
        {
          id: "gr1-tenses-07", type: "grammar_q", topic: "tenses", level: 2,
          stem: "Over the past two decades, the cost of sequencing a human genome ---- dramatically, making personalised medicine increasingly feasible.",
          options: ["fell", "had fallen", "was falling", "has fallen", "would fall"],
          answer: 3,
          why: "'Over the past two decades' geçmişten bugüne uzanan bir süreyi anlatır; bu ifade present perfect (has fallen) ister.",
          wrong: ["Simple past bitmiş zaman dilimi ister; 'over the past two decades' bugüne kadar uzanır.", "Past perfect için geçmişte bir referans an gerekir; süre bugüne uzandığı için uymaz.", "Past continuous geçmişteki belli bir anda süren eylemdir; bugüne uzanan süreyle uyuşmaz.", "", "'would fall' koşul ya da geçmişteki gelecek anlamı verir; gerçekleşmiş bir düşüş anlatılıyor."],
          tr: "Son yirmi yılda bir insan genomunu dizilemenin maliyeti çarpıcı biçimde düştü ve bu durum kişiselleştirilmiş tıbbı giderek daha uygulanabilir kıldı.",
          keywords: [["sequence", "dizilemek"], ["genome", "genom"], ["dramatically", "çarpıcı biçimde"], ["feasible", "uygulanabilir"]],
          tip: "over/in the past/last + süre → present perfect."
        },
        {
          id: "gr1-tenses-08", type: "grammar_q", topic: "tenses", level: 3,
          stem: "Ever since the satellite ---- into orbit, it ---- valuable data on the thickness of polar ice.",
          options: ["was launched / has been providing", "has been launched / provided", "had been launched / provides", "is launched / had provided", "was being launched / will provide"],
          answer: 0,
          why: "'(Ever) since + simple past' kalıbında since'ten sonra geçmişteki başlangıç olayı (was launched), ana cümlede ise bugüne kadar süren eylem (has been providing) gelir.",
          wrong: ["", "Since'ten sonra present perfect gelmez; ana cümlede simple past de bugüne uzanan süreyi veremez.", "Since'ten sonra past perfect kullanılmaz; ana cümledeki geniş zaman da 'since' ile uyuşmaz.", "'is launched' geniş zamandır ve başlangıç noktası veremez; 'had provided' bugüne bağlanmaz.", "Since'ten sonra süren eylem (was being launched) başlangıç noktası olamaz; gelecek zaman 'since' ile uyuşmaz."],
          tr: "Uydu yörüngeye fırlatıldığından beri kutup buzunun kalınlığına ilişkin değerli veriler sağlıyor.",
          keywords: [["launch", "fırlatmak"], ["orbit", "yörünge"], ["thickness", "kalınlık"], ["polar", "kutupsal"]],
          tip: "since + V2 (başlangıç) → ana cümle have V3 / have been V-ing."
        },
        {
          id: "gr1-tenses-09", type: "grammar_q", topic: "tenses", level: 3,
          stem: "The patients ---- the experimental drug for six months when the researchers noticed an unexpected side effect.",
          options: ["have been taking", "are taking", "will have taken", "take", "had been taking"],
          answer: 4,
          why: "Geçmişteki bir andan (noticed) önce belli bir süredir (for six months) devam etmekte olan eylem past perfect continuous (had been taking) ile anlatılır.",
          wrong: ["Present perfect continuous bugüne uzanır; 'noticed' geçmiş referansıyla uyuşmaz.", "Present continuous geçmiş zamanlı yan cümleyle ve 'for six months' ile uyuşmaz.", "Future perfect gelecek içindir; olay geçmişte yaşanmıştır.", "Geniş zaman hem 'for six months' hem de geçmiş zamanlı yan cümleyle uyumsuzdur.", ""],
          tr: "Araştırmacılar beklenmedik bir yan etki fark ettiğinde hastalar deneysel ilacı altı aydır kullanıyordu.",
          keywords: [["experimental", "deneysel"], ["side effect", "yan etki"], ["unexpected", "beklenmedik"]],
          tip: "for + süre … when + V2 → had been V-ing."
        },
        {
          id: "gr1-tenses-10", type: "grammar_q", topic: "tenses", level: 3,
          stem: "It was not until the 1920s that astronomers ---- that the Milky Way ---- only one of countless galaxies in the universe.",
          options: ["have realised / is", "realise / had been", "realised / was", "had realised / will be", "were realising / has been"],
          answer: 2,
          why: "'It was not until the 1920s that…' geçmişte belirli bir zamanı vurgular; bu yüzden simple past (realised) gelir ve zaman uyumu gereği yan cümle de geçmişe kayar (was).",
          wrong: ["Present perfect, 'the 1920s' gibi belirli geçmiş zamanla kullanılmaz.", "Geniş zaman 'It was not until' yapısıyla uyumsuzdur; 'had been' de ana fiil ile sıralamayı bozar.", "", "Bu yapıda past perfect gereksizdir ve 'will be' geçmişteki farkındalıkla uyuşmaz.", "Past continuous 'fark etmek' (realise) gibi durum fiiliyle kullanılmaz; 'has been' zaman uyumunu bozar."],
          tr: "Gökbilimciler Samanyolu'nun evrendeki sayısız galaksiden yalnızca biri olduğunu ancak 1920'lerde fark etti.",
          keywords: [["It was not until … that", "ancak … -de/-ince"], ["realise", "fark etmek"], ["countless", "sayısız"]],
          tip: "It was not until + geçmiş zaman + that + V2: 'ancak o zaman …dı'."
        }
      ]
    },

    // ───────────────────────── PASSIVE ─────────────────────────
    {
      id: "passive",
      group: "grammar",
      title: "Passive Voice (Edilgen Yapı)",
      summary: "Akademik metinlerde çok sık görülen edilgen yapıyı tüm zamanlarda, modallarla ve 'It is believed that' gibi kalıplarla tanımayı öğrenirsin.",
      sections: [
        {
          h: "Temel kural: be + V3",
          body: "Edilgen yapıda eylemi yapan değil, eylemden etkilenen öne çıkar. Formül: **uygun zamanda be + V3**.\nis/are done · was/were done · has/have been done · had been done · will be done · will have been done.\nKendine sor: **Özne eylemi kendisi yapabilir mi?** 'The samples ---- ' → örnekler kendini analiz edemez, pasif gerekir. Boşluktan sonra **nesne** varsa genelde aktif, **by** varsa pasif düşün.",
          examples: [
            ["The samples were stored at −80°C to prevent degradation.", "Örnekler bozulmayı önlemek için −80°C'de saklandı."],
            ["More than 2,000 new species have been described in the Amazon since 1999.", "1999'dan beri Amazon'da 2.000'den fazla yeni tür tanımlandı."],
            ["The results will be published in a peer-reviewed journal next year.", "Sonuçlar gelecek yıl hakemli bir dergide yayımlanacak."]
          ]
        },
        {
          h: "Modallarla ve perfect yapılarla pasif",
          body: "**modal + be + V3**: must be checked, can be used, should be avoided.\n**modal + have been + V3** (geçmişe yönelik): should have been tested (test edilmeliydi ama edilmedi), must have been built (inşa edilmiş olmalı), can't have been written (yazılmış olamaz).\n**will have been + V3**: By 2030, the plant will have been closed.",
          examples: [
            ["Antibiotics should not be prescribed for viral infections.", "Antibiyotikler viral enfeksiyonlar için reçete edilmemelidir."],
            ["The bridge should have been inspected before it was reopened to traffic.", "Köprü trafiğe yeniden açılmadan önce denetlenmeliydi."],
            ["These cave paintings must have been made at least 40,000 years ago.", "Bu mağara resimleri en az 40.000 yıl önce yapılmış olmalı."]
          ]
        },
        {
          h: "Continuous pasif: being + V3",
          body: "**is/are being done**: şu anda yapılmakta olan. **was/were being done**: geçmişte yapılmaktaydı.\nPerfect continuous pasif (has been being done) neredeyse hiç kullanılmaz; YDS'de karşına çıkarsa çeldiricidir.\nİpuçları: currently, at present, at the moment, still → is being V3.",
          examples: [
            ["A new treatment for Alzheimer's disease is currently being tested on volunteers.", "Alzheimer hastalığı için yeni bir tedavi şu anda gönüllüler üzerinde test ediliyor."],
            ["While the dam was being built, several villages were relocated.", "Baraj inşa edilirken birkaç köy yeniden yerleştirildi."]
          ]
        },
        {
          h: "Kişisiz pasif: It is believed that / is believed to",
          body: "say, believe, think, report, know, estimate, consider gibi fiillerle iki kalıp kurulur:\n**It is + V3 + that + cümle**: It is estimated that 8 million tons of plastic enter the oceans every year.\n**Özne + is + V3 + to V1** (eşzamanlı) / **to have V3** (daha önce) / **to have been V3** (daha önce + pasif):\nThe temple **is thought to have been built** in the 5th century.",
          examples: [
            ["It is widely believed that sleep plays a key role in memory consolidation.", "Uykunun bellek pekiştirmede kilit rol oynadığına yaygın olarak inanılmaktadır."],
            ["The disease is known to affect mainly older adults.", "Hastalığın esas olarak yaşlı yetişkinleri etkilediği bilinmektedir."],
            ["The manuscript is said to have been lost during the war.", "El yazmasının savaş sırasında kaybolduğu söylenmektedir."]
          ]
        },
        {
          h: "Ettirgen yapı (have/get something done)",
          body: "Bir işi başkasına yaptırmak: **have + nesne + V3** / **get + nesne + V3**.\nThe hospital had its equipment checked. (Hastane ekipmanını kontrol ettirdi.)\nAktif karşılığı: **have + kişi + V1**, **get + kişi + to V1**: They had a technician check the equipment. / They got a technician to check it.",
          examples: [
            ["The university had its laboratories renovated last summer.", "Üniversite geçen yaz laboratuvarlarını yeniletti."],
            ["Farmers should get their soil tested regularly.", "Çiftçiler topraklarını düzenli olarak test ettirmeli."]
          ]
        },
        {
          h: "Pasif olamayan fiiller",
          body: "Nesne almayan (geçişsiz) fiiller pasif yapılamaz: **occur, happen, take place, emerge, appear, arise, exist, consist of, belong to, remain, die, collapse (çoğu bağlamda), result in**.\n'Earthquakes **are occurred**' gibi seçenekler YDS'de klasik çeldiricidir. Doğrusu: Earthquakes **occur**.",
          examples: [
            ["The accident occurred because of human error.", "Kaza insan hatası nedeniyle meydana geldi."],
            ["New strains of the virus emerged in several regions.", "Virüsün yeni türleri birkaç bölgede ortaya çıktı."]
          ]
        }
      ],
      tips: [
        "YDS'de boşluktan sonra nesne yoksa ve özne eylemi kendisi yapamıyorsa pasif seçeneklere yönel.",
        "YDS'de occur, happen, emerge, consist of, belong to gibi geçişsiz fiillerin pasif hâli her zaman çeldiricidir.",
        "YDS'de 'is thought/said/believed + ----' boşluğunda olay geçmişte ve özne etkilenen ise 'to have been V3' ara.",
        "YDS'de 'should have been V3' = yapılmalıydı ama yapılmadı (eleştiri); 'must have been V3' = yapılmış olmalı (çıkarım).",
        "YDS'de zaman ve çatı birlikte sorulur: önce zaman ifadesine göre zamanı, sonra özneye göre aktif/pasifi seç."
      ],
      questions: [
        {
          id: "gr1-passive-01", type: "grammar_q", topic: "passive", level: 1,
          stem: "Penicillin ---- by Alexander Fleming in 1928, an event that transformed modern medicine.",
          options: ["discovered", "has discovered", "was discovered", "has been discovered", "had discovered"],
          answer: 2,
          why: "Penisilin keşfi yapan değil, keşfedilen şeydir ve 'by Alexander Fleming' eylemi yapanı verir; 'in 1928' geçmiş zaman ister → was discovered.",
          wrong: ["Aktif yapı penisilinin bir şeyi keşfettiğini söyler; anlamsızdır.", "Hem aktif hem de 'in 1928' ile uyumsuz present perfecttir.", "", "Present perfect pasif 'in 1928' gibi belirli geçmiş zamanla kullanılmaz.", "Aktif past perfecttir; penisilin keşfeden olamaz."],
          tr: "Penisilin 1928'de Alexander Fleming tarafından keşfedildi; bu, modern tıbbı dönüştüren bir olaydı.",
          keywords: [["discover", "keşfetmek"], ["transform", "dönüştürmek"], ["event", "olay"]],
          tip: "Özne eylemden etkileniyorsa + by + kişi → pasif; zamanı zaman ifadesi belirler."
        },
        {
          id: "gr1-passive-02", type: "grammar_q", topic: "passive", level: 1,
          stem: "Currently, a new malaria vaccine ---- in several African countries with promising early results.",
          options: ["is being tested", "is testing", "has tested", "was tested", "tests"],
          answer: 0,
          why: "'Currently' şu anda süren bir eylemi gösterir ve aşı test eden değil test edilendir → present continuous pasif (is being tested).",
          wrong: ["", "Aktif yapı aşının bir şeyi test ettiğini söyler; anlamsızdır.", "Aktif present perfecttir; hem çatı hem 'currently' ile uyumsuzdur.", "Geçmiş zaman 'currently' (şu anda) ile çelişir.", "Aktif geniş zamandır; aşı test eden olamaz."],
          tr: "Şu anda yeni bir sıtma aşısı birkaç Afrika ülkesinde umut verici ilk sonuçlarla test ediliyor.",
          keywords: [["currently", "şu anda"], ["malaria", "sıtma"], ["promising", "umut verici"]],
          tip: "currently / at present + etkilenen özne → is/are being V3."
        },
        {
          id: "gr1-passive-03", type: "grammar_q", topic: "passive", level: 2,
          stem: "The results of the experiment must ---- carefully before any conclusions are drawn.",
          options: ["analyse", "be analysing", "have analysed", "analysed", "be analysed"],
          answer: 4,
          why: "Sonuçlar analiz eden değil analiz edilendir; modaldan sonra pasif 'be + V3' gelir → must be analysed.",
          wrong: ["Aktif yapı sonuçların bir şeyi analiz ettiğini söyler; ayrıca nesne yoktur.", "Aktif continuous yapıdır; sonuçlar analiz eden olamaz.", "'must have analysed' geçmişe yönelik aktif çıkarımdır; hem çatı hem anlam uymaz.", "Modaldan sonra V3 tek başına gelemez; 'be' eksiktir.", ""],
          tr: "Herhangi bir sonuca varılmadan önce deneyin sonuçları dikkatle analiz edilmelidir.",
          keywords: [["conclusion", "sonuç, yargı"], ["draw a conclusion", "sonuç çıkarmak"], ["carefully", "dikkatle"]],
          tip: "modal + be + V3 = modal pasif."
        },
        {
          id: "gr1-passive-04", type: "grammar_q", topic: "passive", level: 2,
          stem: "Since the 1970s, more than half of the world's wetlands ---- for agriculture and urban development.",
          options: ["drained", "have been drained", "had drained", "are draining", "were being drained"],
          answer: 1,
          why: "'Since the 1970s' present perfect ister; sulak alanlar kurutan değil kurutulan olduğu için pasif gerekir → have been drained.",
          wrong: ["Simple past 'since' ile uyumsuzdur; ayrıca aktif okunursa anlam bozulur.", "", "Aktif past perfecttir; sulak alanlar bir şeyi kurutmaz ve 'since' bugüne bağlar.", "Aktif continuous yapı; sulak alanlar kurutan konumunda olamaz.", "Past continuous pasif bugüne uzanan 'since' süresiyle uyuşmaz."],
          tr: "1970'lerden bu yana dünyadaki sulak alanların yarısından fazlası tarım ve kentsel gelişim için kurutuldu.",
          keywords: [["wetland", "sulak alan"], ["drain", "kurutmak, suyunu boşaltmak"], ["urban development", "kentsel gelişim"]],
          tip: "since + etkilenen özne → have/has been V3."
        },
        {
          id: "gr1-passive-05", type: "grammar_q", topic: "passive", level: 3,
          stem: "The ancient manuscript is thought ---- in the twelfth century by an unknown scribe.",
          options: ["to write", "having written", "to be writing", "to have been written", "being written"],
          answer: 3,
          why: "'is thought + to …' kalıbında olay düşünme anından önce (12. yüzyılda) gerçekleştiği için perfect infinitive, el yazması yazılan olduğu için pasif gerekir → to have been written.",
          wrong: ["Aktif ve eşzamanlı infinitive; el yazması yazan olamaz ve olay geçmiştedir.", "'is thought' sonrasında V-ing gelmez; ayrıca aktiftir.", "Aktif continuous infinitive; hem çatı hem zaman uyumsuz.", "", "'is thought' kalıbı to-infinitive ister; V-ing kullanılmaz."],
          tr: "Eski el yazmasının on ikinci yüzyılda bilinmeyen bir kâtip tarafından yazıldığı düşünülmektedir.",
          keywords: [["manuscript", "el yazması"], ["scribe", "kâtip"], ["ancient", "antik, eski"]],
          tip: "is believed/thought/said + to have been V3 = geçmişte …ildiği düşünülüyor."
        },
        {
          id: "gr1-passive-06", type: "grammar_q", topic: "passive", level: 2,
          stem: "Most scientists agree that the extinction of the dinosaurs ---- by a massive asteroid impact about 66 million years ago.",
          options: ["was probably caused", "has probably caused", "probably caused", "had probably been causing", "is probably causing"],
          answer: 0,
          why: "Yok oluş, asteroit çarpmasının neden olduğu şeydir (by a massive asteroid impact); '66 million years ago' geçmiş zaman ister → was (probably) caused.",
          wrong: ["", "Aktif present perfect; 'ago' ile kullanılmaz ve yok oluş neden olan değildir.", "Aktif yapıda 'by' ile eylemi yapanı veremezsin; yok oluş neden olan konumuna düşer.", "Aktif past perfect continuous; çatı da zaman da uymaz.", "Aktif present continuous; 'ago' ile çelişir."],
          tr: "Bilim insanlarının çoğu, dinozorların yok oluşuna muhtemelen yaklaşık 66 milyon yıl önceki büyük bir asteroit çarpmasının neden olduğu konusunda hemfikirdir.",
          keywords: [["extinction", "yok oluş, nesli tükenme"], ["impact", "çarpma, etki"], ["massive", "devasa"]],
          tip: "Boşluktan sonra 'by + eylemi yapan' varsa pasif seç."
        },
        {
          id: "gr1-passive-07", type: "grammar_q", topic: "passive", level: 3,
          stem: "The engineers admitted that the structural defects ---- during the routine inspection, but nobody noticed them at the time.",
          options: ["should have detected", "must be detected", "should have been detected", "had detected", "can be detected"],
          answer: 2,
          why: "Kusurlar tespit eden değil tespit edilendir (pasif); 'but nobody noticed them' yapılması gerekenin yapılmadığını gösterir → should have been detected (tespit edilmeliydi ama edilmedi).",
          wrong: ["Aktif yapı kusurların bir şeyi tespit etmesi gerektiğini söyler; nesne de yoktur.", "Şimdiki/gelecek zorunluluk bildirir; geçmişteki denetimle (admitted, at the time) uyuşmaz.", "", "Aktif yapı; kusurlar tespit eden olamaz, ayrıca 'nobody noticed' ile çelişir.", "Genel olasılık bildirir; geçmişteki kaçırılmış bir fırsatı anlatmaz."],
          tr: "Mühendisler, yapısal kusurların rutin denetim sırasında tespit edilmesi gerektiğini ama o zaman kimsenin onları fark etmediğini kabul etti.",
          keywords: [["admit", "kabul etmek, itiraf etmek"], ["structural defect", "yapısal kusur"], ["inspection", "denetim"], ["detect", "tespit etmek"]],
          tip: "should have been V3 = yapılmalıydı ama yapılmadı (pasif eleştiri)."
        },
        {
          id: "gr1-passive-08", type: "grammar_q", topic: "passive", level: 1,
          stem: "Earthquakes ---- when stress accumulated along a fault is suddenly released.",
          options: ["are occurred", "have been occurred", "were occurring", "are being occurred", "occur"],
          answer: 4,
          why: "'occur' geçişsiz bir fiildir, pasif yapılamaz; genel bilimsel gerçek anlatıldığı için geniş zaman kullanılır → occur.",
          wrong: ["'occur' geçişsiz olduğu için pasif (are occurred) yapılamaz.", "Geçişsiz fiil pasif olamaz; ayrıca present perfect genel gerçeğe uymaz.", "Past continuous genel bilimsel gerçeği anlatamaz; yan cümle de geniş zamandadır.", "Geçişsiz fiil pasif continuous olamaz.", ""],
          tr: "Depremler, bir fay boyunca biriken gerilim aniden serbest kaldığında meydana gelir.",
          keywords: [["occur", "meydana gelmek"], ["accumulate", "birikmek"], ["fault", "fay"], ["release", "serbest bırakmak"]],
          tip: "occur, happen, emerge, take place → asla pasif olmaz."
        },
        {
          id: "gr1-passive-09", type: "grammar_q", topic: "passive", level: 3,
          stem: "By the end of the next decade, most coal-fired power plants in the region ---- by renewable energy facilities.",
          options: ["will replace", "have been replaced", "would have replaced", "will have been replaced", "are replacing"],
          answer: 3,
          why: "'By the end of the next decade' gelecekte bir noktaya kadar tamamlanacak eylemi; 'by renewable energy facilities' pasifi gösterir → future perfect pasif (will have been replaced).",
          wrong: ["Aktif yapı santrallerin bir şeyin yerini alacağını söyler; 'by + eylemi yapan' ile uyuşmaz.", "Present perfect gelecek tarihle (next decade) kullanılmaz.", "Aktif ve koşul anlamlı yapı; hem çatı hem anlam uymaz.", "", "Aktif present continuous; çatı ve 'by the end of' ifadesiyle uyumsuz."],
          tr: "Önümüzdeki on yılın sonuna kadar bölgedeki kömürle çalışan santrallerin çoğunun yerini yenilenebilir enerji tesisleri almış olacak.",
          keywords: [["coal-fired", "kömürle çalışan"], ["power plant", "elektrik santrali"], ["facility", "tesis"], ["replace", "yerini almak"]],
          tip: "by + gelecek zaman + etkilenen özne → will have been V3."
        },
        {
          id: "gr1-passive-10", type: "grammar_q", topic: "passive", level: 2,
          stem: "To avoid any bias, the researchers had their samples ---- by an independent laboratory.",
          options: ["analyse", "analysed", "to analyse", "analysing", "be analysed"],
          answer: 1,
          why: "Ettirgen yapıda 'have + nesne + V3' kullanılır; araştırmacılar örneklerini bağımsız bir laboratuvara analiz ettirmiştir → analysed.",
          wrong: ["'have + nesne + V1' kalıbında nesne kişi olmalıdır (had the lab analyse); örnekler analiz eden olamaz.", "", "'have' ettirgen yapısında to-infinitive kullanılmaz.", "'have + nesne + V-ing' örneklerin analiz yaptığı anlamına gelir; anlamsızdır.", "'have + nesne' sonrasında 'be V3' gelmez; doğru biçim yalın V3'tür."],
          tr: "Herhangi bir yanlılığı önlemek için araştırmacılar örneklerini bağımsız bir laboratuvara analiz ettirdi.",
          keywords: [["bias", "yanlılık, önyargı"], ["sample", "örnek, numune"], ["independent", "bağımsız"]],
          tip: "have/get + nesne + V3 = bir işi başkasına yaptırmak."
        }
      ]
    },

    // ───────────────────────── MODALS ─────────────────────────
    {
      id: "modals",
      group: "grammar",
      title: "Modal Verbs (Kip Belirteçleri)",
      summary: "Yetenek, zorunluluk, tavsiye ve özellikle geçmişe yönelik çıkarım (must have / can't have / should have / needn't have) bildiren modalları anlam ipuçlarıyla seçmeyi öğrenirsin.",
      sections: [
        {
          h: "Yetenek ve olasılık: can, could, may, might, be able to",
          body: "**can / be able to**: yetenek. Geçmişte genel yetenek **could**, belirli bir başarı **was able to / managed to**.\n**may / might / could**: olasılık (belki). might daha zayıftır.\n**may/might/could have V3**: geçmişte belki olmuştur.\n**could have V3** ayrıca 'yapabilirdi ama yapmadı' anlamı taşır.",
          examples: [
            ["Some bacteria can survive in extremely hot environments.", "Bazı bakteriler aşırı sıcak ortamlarda hayatta kalabilir."],
            ["Despite the storm, the crew was able to reach the research station.", "Fırtınaya rağmen mürettebat araştırma istasyonuna ulaşmayı başardı."],
            ["The new policy may reduce traffic congestion in city centres.", "Yeni politika şehir merkezlerindeki trafik sıkışıklığını azaltabilir."]
          ]
        },
        {
          h: "Zorunluluk ve tavsiye: must, have to, should, ought to, had better",
          body: "**must**: konuşanın hissettiği güçlü zorunluluk; **have to**: dış kural.\n**mustn't** = yasak (yapmamalısın); **don't have to / needn't** = gerek yok (yapmasan da olur). Bu ikisini karıştırma!\n**should / ought to**: tavsiye. **had better (not) V1**: aksi hâlde kötü sonuç olur uyarısı.",
          examples: [
            ["Laboratory staff must wear protective goggles at all times.", "Laboratuvar personeli her zaman koruyucu gözlük takmalıdır."],
            ["Participants don't have to answer every question in the survey.", "Katılımcıların anketteki her soruyu yanıtlaması gerekmez."],
            ["Patients with diabetes should monitor their blood sugar regularly.", "Diyabet hastaları kan şekerlerini düzenli olarak izlemelidir."]
          ]
        },
        {
          h: "Şimdiye yönelik çıkarım: must / can't / may",
          body: "Kanıta dayalı tahmin:\n**must + V1 / must be**: kesinlikle öyle olmalı (güçlü olumlu çıkarım).\n**can't / couldn't + V1**: öyle olamaz (güçlü olumsuz çıkarım). Olumsuz çıkarımda **mustn't kullanılmaz**.\n**may / might / could**: belki öyledir.\nCümlenin devamındaki kanıta dikkat et: 'The lights are off; they must be away.'",
          examples: [
            ["The readings are identical every time; the sensor must be faulty.", "Ölçümler her seferinde aynı; sensör arızalı olmalı."],
            ["This rock can't be volcanic; it contains marine fossils.", "Bu kaya volkanik olamaz; deniz fosilleri içeriyor."]
          ]
        },
        {
          h: "Geçmişe yönelik modal perfect: must have, can't have, may have",
          body: "**must have V3**: geçmişte kesin öyle olmuş olmalı.\n**can't / couldn't have V3**: geçmişte öyle olmuş olamaz.\n**may / might / could have V3**: belki öyle olmuştur (kesin değil).\nKanıt geçmişe aitse (yesterday, last night, millions of years ago) modal + have V3 gerekir.",
          examples: [
            ["The dinosaurs must have lived in a warm climate, judging by the plant fossils found nearby.", "Yakında bulunan bitki fosillerine bakılırsa dinozorlar sıcak bir iklimde yaşamış olmalı."],
            ["The ancient Egyptians can't have used iron tools to build the earliest pyramids; iron was unknown to them then.", "Eski Mısırlılar ilk piramitleri yapmak için demir alet kullanmış olamaz; o dönemde demiri bilmiyorlardı."],
            ["The signal might have come from a distant galaxy, but more data are needed.", "Sinyal uzak bir galaksiden gelmiş olabilir, ancak daha fazla veri gerekiyor."]
          ]
        },
        {
          h: "Eleştiri ve gereksizlik: should have, needn't have, didn't need to",
          body: "**should / ought to have V3**: yapılmalıydı ama yapılmadı (eleştiri, pişmanlık). **shouldn't have V3**: yapılmamalıydı ama yapıldı.\n**needn't have V3**: yapıldı ama gereksizdi.\n**didn't need to V1**: gerek yoktu (genelde yapılmadı).\n**could have V3**: yapabilirdi ama yapmadı.",
          examples: [
            ["The authorities should have warned the public about the risk much earlier.", "Yetkililer halkı risk konusunda çok daha önce uyarmalıydı."],
            ["We needn't have brought extra batteries; the station had plenty.", "Fazladan pil getirmemize gerek yokmuş; istasyonda bolca vardı."],
            ["The team could have finished the project on time if they had received the funding.", "Ekip fonu alsaydı projeyi zamanında bitirebilirdi."]
          ]
        }
      ],
      tips: [
        "YDS'de modal sorularında cümlenin devamındaki kanıta bak: kanıt kesinse must/can't, belirsizse may/might/could.",
        "YDS'de olay geçmişteyse (ago, last year, at that time) modal + have V3 içeren seçenekleri öne al.",
        "YDS'de 'but they didn't / instead' gibi ifadeler should have V3; 'it turned out to be unnecessary' gibi ifadeler needn't have V3 ipucudur.",
        "YDS'de mustn't (yasak) ile don't have to / needn't (gerek yok) farkı sık sorulur; bağlamdaki izin/esneklik ifadesine dikkat et.",
        "YDS'de olumsuz çıkarım için 'mustn't have' diye bir yapı yoktur; doğrusu can't/couldn't have V3."
      ],
      questions: [
        {
          id: "gr1-modals-01", type: "grammar_q", topic: "modals", level: 1,
          stem: "Patients with high blood pressure ---- avoid foods rich in sodium, as excessive salt intake worsens the condition.",
          options: ["can't", "needn't", "mustn't", "should", "would"],
          answer: 3,
          why: "Cümle bir sağlık tavsiyesi veriyor ve gerekçesi (as excessive salt intake worsens the condition) açıkça belirtilmiş; tavsiye için 'should' kullanılır.",
          wrong: ["'can't' yetersizlik/imkânsızlık bildirir; hastaların tuzlu yiyeceklerden kaçınamayacağını söylemek gerekçeyle çelişir.", "'needn't' gereksizlik bildirir; tuzun durumu kötüleştirmesi gerekçesiyle çelişir.", "'mustn't avoid' kaçınmayı yasaklar; tuzun zararlı olduğu gerekçesiyle tamamen çelişir.", "", "'would' koşul/alışkanlık bildirir; bağlamda koşul ya da geçmiş alışkanlık yoktur."],
          tr: "Yüksek tansiyonu olan hastalar sodyumdan zengin yiyeceklerden kaçınmalıdır, çünkü aşırı tuz tüketimi durumu kötüleştirir.",
          keywords: [["blood pressure", "kan basıncı, tansiyon"], ["sodium", "sodyum"], ["intake", "alım, tüketim"], ["worsen", "kötüleştirmek"]],
          tip: "Gerekçeli tavsiye → should / ought to."
        },
        {
          id: "gr1-modals-02", type: "grammar_q", topic: "modals", level: 1,
          stem: "The fossil is so well preserved that it ---- be very old; experts estimate its age at only a few thousand years.",
          options: ["must", "can't", "should", "has to", "would"],
          answer: 1,
          why: "Fosilin çok iyi korunmuş olması ve uzmanların yaşını sadece birkaç bin yıl olarak tahmin etmesi, 'çok eski olamaz' şeklinde güçlü olumsuz çıkarımı gösterir → can't.",
          wrong: ["'must be very old' uzmanların düşük yaş tahminiyle çelişir.", "", "'should' tavsiye ya da beklenti bildirir; kanıta dayalı olumsuz çıkarım için uygun değildir.", "'has to be very old' güçlü olumlu çıkarımdır; birkaç bin yıllık tahminle çelişir.", "'would' koşul bildirir; burada koşul yoktur."],
          tr: "Fosil o kadar iyi korunmuş ki çok eski olamaz; uzmanlar yaşını yalnızca birkaç bin yıl olarak tahmin ediyor.",
          keywords: [["fossil", "fosil"], ["well preserved", "iyi korunmuş"], ["estimate", "tahmin etmek"]],
          tip: "Güçlü olumsuz çıkarım = can't / couldn't (mustn't değil)."
        },
        {
          id: "gr1-modals-03", type: "grammar_q", topic: "modals", level: 2,
          stem: "The laboratory is dark and all the doors are locked; the technicians ---- home already.",
          options: ["should go", "can't have gone", "need to go", "would go", "must have gone"],
          answer: 4,
          why: "Laboratuvarın karanlık ve kapıların kilitli olması, teknisyenlerin çoktan eve gittiğine dair güçlü kanıttır; geçmişe yönelik güçlü olumlu çıkarım 'must have gone' ile yapılır.",
          wrong: ["'should go' tavsiyedir; 'already' ve kanıta dayalı çıkarımla uyuşmaz.", "'can't have gone' kanıtla çelişir; ışıklar kapalı ve kapılar kilitliyse gitmiş olmaları beklenir.", "'need to go' gereklilik bildirir; çıkarım değildir ve 'already' ile uyuşmaz.", "'would go' koşul/alışkanlık bildirir; kanıta dayalı çıkarım değildir.", ""],
          tr: "Laboratuvar karanlık ve bütün kapılar kilitli; teknisyenler çoktan eve gitmiş olmalı.",
          keywords: [["technician", "teknisyen"], ["locked", "kilitli"], ["already", "çoktan"]],
          tip: "Geçmişe yönelik güçlü kanıt → must have V3."
        },
        {
          id: "gr1-modals-04", type: "grammar_q", topic: "modals", level: 2,
          stem: "The team ---- so much equipment to the field station; when they unpacked it all, they realised that most of the items were already available there.",
          options: ["needn't have carried", "mustn't carry", "can't have carried", "had better carry", "should carry"],
          answer: 0,
          why: "Ekip ekipmanı taşımış ama ekipmanın çoğunun zaten orada olduğu anlaşılmış; yapılmış ama gereksiz olan eylem 'needn't have V3' ile anlatılır.",
          wrong: ["", "'mustn't carry' şimdiki/gelecek bir yasaktır; geçmişte yapılmış gereksiz bir eylemi anlatmaz.", "'can't have carried' taşımış olamazlar çıkarımıdır; oysa 'when they unpacked it all' ekipmanı gerçekten taşıdıklarını gösterir.", "'had better carry' uyarı/tavsiyedir ve 'realised' ile geçmişe ait bağlamla uyuşmaz.", "'should carry' tavsiyedir; ekipmanın orada olması gerekçesiyle çelişir."],
          tip: "needn't have V3 = yaptın ama gerek yokmuş.",
          tr: "Ekibin saha istasyonuna o kadar çok ekipman taşımasına gerek yokmuş; hepsini açtıklarında malzemelerin çoğunun zaten orada mevcut olduğunu fark ettiler.",
          keywords: [["equipment", "ekipman"], ["field station", "saha istasyonu"], ["unpack", "(eşyayı) açmak, boşaltmak"]]
        },
        {
          id: "gr1-modals-05", type: "grammar_q", topic: "modals", level: 3,
          stem: "The ancient city ---- by a volcanic eruption, but archaeologists have not yet found any layer of ash to support this hypothesis.",
          options: ["must have been destroyed", "can't have been destroyed", "may have been destroyed", "should have been destroyed", "needn't have been destroyed"],
          answer: 2,
          why: "Volkanik patlama bir hipotez olarak sunuluyor ve henüz kanıt bulunmamış; kesin olmayan geçmiş olasılık 'may have been V3' ile ifade edilir.",
          wrong: ["'must have been' kesin çıkarımdır; kanıt bulunmadığını söyleyen 'but' ile çelişir.", "'can't have been' hipotezi reddeder; oysa 'this hypothesis' ifadesi yıkımın hâlâ olası bir açıklama olduğunu gösterir.", "", "'should have been destroyed' 'yıkılmalıydı' anlamı taşır; mantıksızdır.", "'needn't have been destroyed' gereksizlik bildirir; bağlamla ilgisizdir."],
          tr: "Antik kent volkanik bir patlamayla yıkılmış olabilir, ancak arkeologlar bu hipotezi destekleyecek herhangi bir kül tabakası henüz bulamadı.",
          keywords: [["eruption", "patlama, püskürme"], ["layer", "tabaka"], ["hypothesis", "hipotez"], ["archaeologist", "arkeolog"]],
          tip: "Kanıtı olmayan geçmiş olasılık → may/might/could have V3."
        },
        {
          id: "gr1-modals-06", type: "grammar_q", topic: "modals", level: 2,
          stem: "Given the clear warning signs, the authorities ---- the area much earlier; instead, they waited until the floodwaters reached the town.",
          options: ["must evacuate", "should have evacuated", "can't have evacuated", "may evacuate", "would rather evacuate"],
          answer: 1,
          why: "'instead, they waited' yapılması gerekenin yapılmadığını gösterir; geçmişe yönelik eleştiri 'should have V3' ile yapılır.",
          wrong: ["'must evacuate' şimdiki/gelecek zorunluluktur; geçmişteki bir hatayı anlatmaz.", "", "'can't have evacuated' bir çıkarımdır; cümle eleştiri içerir ve 'much earlier' ile uyuşmaz.", "'may evacuate' gelecekteki olasılıktır; geçmiş olaylarla uyuşmaz.", "'would rather' tercih bildirir; eleştiri anlamı vermez ve zaman uyumsuzdur."],
          tr: "Açık uyarı işaretleri göz önüne alındığında yetkililer bölgeyi çok daha erken tahliye etmeliydi; bunun yerine sel suları kasabaya ulaşana kadar beklediler.",
          keywords: [["warning sign", "uyarı işareti"], ["evacuate", "tahliye etmek"], ["floodwater", "sel suyu"], ["instead", "bunun yerine"]],
          tip: "…; instead / but they didn't → should have V3."
        },
        {
          id: "gr1-modals-07", type: "grammar_q", topic: "modals", level: 1,
          stem: "Without modern refrigeration, early explorers ---- keep fresh food for long voyages, so they relied on salted meat.",
          options: ["mustn't", "needn't", "shouldn't", "had better not", "couldn't"],
          answer: 4,
          why: "Modern soğutma olmadığı için kâşifler taze yiyeceği saklayamıyordu; geçmişteki yetersizlik 'couldn't' ile anlatılır ve 'so they relied on salted meat' bunu doğrular.",
          wrong: ["'mustn't' yasak bildirir; taze yiyecek saklamak yasak değildi, imkânsızdı.", "'needn't' gerek yok anlamı verir; tuzlu ete mecbur kalmalarıyla çelişir.", "'shouldn't' tavsiye bildirir; cümle bir imkânsızlığı anlatıyor.", "'had better not' uyarıdır; geçmişteki bir imkânsızlığı ifade etmez.", ""],
          tr: "Modern soğutma olmadan ilk kâşifler uzun yolculuklar için taze yiyecek saklayamıyordu, bu yüzden tuzlanmış ete güveniyorlardı.",
          keywords: [["refrigeration", "soğutma"], ["explorer", "kâşif"], ["voyage", "deniz yolculuğu"], ["rely on", "güvenmek, dayanmak"]],
          tip: "Geçmişte genel yetersizlik → couldn't / wasn't able to."
        },
        {
          id: "gr1-modals-08", type: "grammar_q", topic: "modals", level: 3,
          stem: "It is unlikely that the signal came from an alien civilisation; it ---- caused by interference from a nearby satellite.",
          options: ["can't have been", "needn't have been", "might have been", "would rather have been", "ought not to have been"],
          answer: 2,
          why: "Sinyalin uzaylılardan gelmesi olası görülmüyor ve alternatif bir açıklama öneriliyor; geçmişe yönelik olasılık 'might have been' ile ifade edilir.",
          wrong: ["'can't have been' alternatif açıklamayı da reddeder; cümle bir olasılık sunuyor.", "'needn't have been' gereksizlik bildirir; sinyalin nedeni hakkındaki tahminle ilgisizdir.", "", "'would rather' tercih bildirir; sinyal için tercih anlamı saçmadır.", "'ought not to have been' eleştiri bildirir; bir nedene dair tahminle uyuşmaz."],
          tr: "Sinyalin uzaylı bir uygarlıktan gelmiş olması pek olası değil; yakındaki bir uydunun yol açtığı parazitten kaynaklanmış olabilir.",
          keywords: [["unlikely", "olası olmayan"], ["civilisation", "uygarlık"], ["interference", "parazit, girişim"], ["satellite", "uydu"]],
          tip: "Alternatif bir açıklama öneriliyorsa → may/might/could have V3."
        },
        {
          id: "gr1-modals-09", type: "grammar_q", topic: "modals", level: 2,
          stem: "Students ---- submit their reports in person; they ---- send them by e-mail if they prefer.",
          options: ["don't have to / can", "mustn't / have to", "can't / must", "have to / needn't", "should / mustn't"],
          answer: 0,
          why: "'if they prefer' öğrencilere seçim hakkı tanındığını gösterir: elden teslim zorunlu değildir (don't have to) ve e-postayla gönderebilirler (can).",
          wrong: ["", "Elden teslim yasaksa (mustn't) e-posta zorunlu olur; 'if they prefer' tercih anlamıyla çelişir.", "'can't / must' zorunluluk bildirir; 'if they prefer' ifadesindeki seçimle çelişir.", "Elden teslim zorunluysa e-postayla gönderme seçeneği anlamsızlaşır; 'needn't … if they prefer' de mantıksızdır.", "'mustn't … if they prefer' tercih edilen bir şeyin yasaklanması olur; mantıksızdır."],
          tr: "Öğrencilerin raporlarını elden teslim etmeleri gerekmiyor; isterlerse e-postayla gönderebilirler.",
          keywords: [["submit", "teslim etmek, sunmak"], ["in person", "bizzat, elden"], ["prefer", "tercih etmek"]],
          tip: "don't have to = gerek yok (seçim var); mustn't = yasak."
        },
        {
          id: "gr1-modals-10", type: "grammar_q", topic: "modals", level: 3,
          stem: "The data from the 1998 survey ---- reliable, because the instruments used at that time were later found to be faulty.",
          options: ["must have been", "should have been", "needn't have been", "can't have been", "would have been"],
          answer: 3,
          why: "Ölçüm aletlerinin arızalı olduğu sonradan anlaşıldığı için 1998 verilerinin güvenilir olmuş olması imkânsızdır; geçmişe yönelik güçlü olumsuz çıkarım 'can't have been' ile yapılır.",
          wrong: ["'must have been reliable' arızalı aletler gerekçesiyle çelişir.", "'should have been' beklenti/eleştiri bildirir; 'because … faulty' bir çıkarım gerekçesidir.", "'needn't have been' gereksizlik bildirir; verinin güvenilirliğiyle anlamca uyuşmaz.", "", "'would have been' bir koşul gerektirir; cümlede koşul yoktur."],
          tr: "1998 anketinin verileri güvenilir olmuş olamaz, çünkü o dönemde kullanılan aletlerin daha sonra arızalı olduğu anlaşıldı.",
          keywords: [["survey", "anket, araştırma"], ["reliable", "güvenilir"], ["instrument", "ölçüm aleti"], ["faulty", "arızalı, kusurlu"]],
          tip: "Geçmişe yönelik güçlü olumsuz kanıt → can't/couldn't have V3."
        }
      ]
    },

    // ───────────────────────── CONDITIONALS ─────────────────────────
    {
      id: "conditionals",
      group: "grammar",
      title: "Conditionals (Koşul Cümleleri)",
      summary: "If cümlelerinin dört türünü, karma koşulları, 'Had I known' gibi devrik yapıları ve unless/provided that/otherwise/but for bağlaçlarını ayırt etmeyi öğrenirsin.",
      sections: [
        {
          h: "Dört temel tür",
          body: "**Type 0** (genel gerçek): If + V1, V1 → If you heat ice, it melts.\n**Type 1** (gerçek olasılık): If + V1, will/can/may + V1.\n**Type 2** (şimdi/gelecek için hayalî): If + V2 (were), would/could/might + V1.\n**Type 3** (geçmiş için hayalî): If + had V3, would/could/might have V3.\nİf cümlesinde **will/would kullanılmaz** (kibar rica hariç).",
          examples: [
            ["If oxygen levels drop below a certain point, fish begin to die.", "Oksijen seviyeleri belli bir noktanın altına düşerse balıklar ölmeye başlar."],
            ["If the government invested more in public transport, air pollution would decrease.", "Hükümet toplu taşımaya daha fazla yatırım yapsa hava kirliliği azalırdı."],
            ["If the engineers had tested the software properly, the launch would not have failed.", "Mühendisler yazılımı düzgün test etmiş olsaydı fırlatma başarısız olmazdı."]
          ]
        },
        {
          h: "Karma koşullar (mixed conditionals)",
          body: "Neden ve sonuç farklı zamanlardaysa türler karışır:\n**Geçmiş neden → şimdiki sonuç**: If + had V3, would + V1 (now/today).\nIf the forests had not been cleared, the region **would not suffer** floods **today**.\n**Şimdiki/genel durum → geçmiş sonuç**: If + V2, would have V3.\nIf she **were** more careful, she **wouldn't have made** that mistake.\nİpucu: **now, today, still, at present** gibi zaman ifadelerine bak.",
          examples: [
            ["If antibiotics had not been discovered, many common infections would still be deadly today.", "Antibiyotikler keşfedilmemiş olsaydı pek çok yaygın enfeksiyon bugün hâlâ ölümcül olurdu."],
            ["If the materials were less expensive, the company would have adopted the technology years ago.", "Malzemeler daha ucuz olsaydı şirket bu teknolojiyi yıllar önce benimsemiş olurdu."]
          ]
        },
        {
          h: "Devrik koşul (inversion): Should / Were / Had",
          body: "Resmî dilde 'if' düşer ve yardımcı fiil başa gelir:\n**Type 1 → Should + özne + V1**: Should you need help, call us.\n**Type 2 → Were + özne + to V1 / Were + özne + …**: Were the ice caps to melt, sea levels would rise.\n**Type 3 → Had + özne + V3**: Had I known, I would have told you.\nOlumsuzda kısaltma yapılmaz: **Had they not** acted (Hadn't they ✗).",
          examples: [
            ["Should the symptoms persist, patients are advised to consult a doctor.", "Belirtiler devam ederse hastaların bir doktora danışmaları önerilir."],
            ["Were global temperatures to rise by 4°C, many coastal cities would be flooded.", "Küresel sıcaklıklar 4°C artacak olsa pek çok kıyı kenti sular altında kalırdı."],
            ["Had the researchers not repeated the experiment, the error would never have been noticed.", "Araştırmacılar deneyi tekrarlamasaydı hata asla fark edilmezdi."]
          ]
        },
        {
          h: "Koşul bağlaçları: unless, provided that, otherwise, in case, but for",
          body: "**unless** = if … not (…medikçe). Unless it rains = If it doesn't rain.\n**provided/providing (that), as long as, on condition that** = yalnızca … şartıyla.\n**even if** = …se bile. **in case** = …olur diye/olasılığına karşı (önlem).\n**otherwise / or else** = aksi hâlde (iki cümle arasında, genelde '; otherwise,').\n**but for / without + isim** = … olmasaydı / olmasa: But for his help, we would have failed.\n**suppose/supposing (that), assuming (that), in the event that** de koşul bildirir.",
          examples: [
            ["The treatment is effective provided that it is started within 48 hours.", "Tedavi, 48 saat içinde başlanması şartıyla etkilidir."],
            ["Unless emissions are cut sharply, global warming will exceed 2°C.", "Emisyonlar keskin biçimde azaltılmazsa küresel ısınma 2°C'yi aşacak."],
            ["The samples must be frozen immediately; otherwise, the proteins will degrade.", "Örnekler hemen dondurulmalı; aksi hâlde proteinler bozulur."]
          ]
        },
        {
          h: "wish / if only / as if / it's time",
          body: "**wish / if only + V2**: şimdiki duruma pişmanlık; **+ had V3**: geçmişe pişmanlık; **+ would V1**: başkasının davranışına şikâyet.\n**as if / as though + V2 / had V3**: sanki (gerçek dışı).\n**It's (high) time + özne + V2**: artık …manın zamanı geldi.\n**would rather + özne + V2**: başkasının yapmasını tercih etme.",
          examples: [
            ["Many scientists wish governments had acted on climate warnings decades ago.", "Pek çok bilim insanı, keşke hükümetler iklim uyarılarını onlarca yıl önce dikkate alıp harekete geçmiş olsaydı diyor."],
            ["It is high time we reduced our dependence on fossil fuels.", "Fosil yakıtlara bağımlılığımızı azaltmamızın zamanı çoktan geldi."]
          ]
        }
      ],
      tips: [
        "YDS'de koşul sorusunda önce ana cümlenin yapısına bak: would have V3 varsa if kısmında had V3 ara (ya da devrik 'Had + özne + V3').",
        "YDS'de 'today, now, still' görürsen karma koşulu düşün: If + had V3 … would + V1.",
        "YDS'de cümle boşlukla başlıyor ve virgülden sonra ana cümle geliyorsa devrik seçenekleri kontrol et: ana cümlede would have V3 → Had; would + V1 → Were; will / emir / geniş zaman → Should.",
        "YDS'de 'unless' = 'if not'; anlamı ters çevirdiği için cümleyi 'eğer … mezse' diye okuyup mantığı sına.",
        "YDS'de 'otherwise' iki ayrı cümleyi bağlar ve önceki cümle genelde bir zorunluluk/tavsiye içerir (must, should, need to)."
      ],
      questions: [
        {
          id: "gr1-conditionals-01", type: "grammar_q", topic: "conditionals", level: 1,
          stem: "If pure water is heated to 100°C at sea level, it ----.",
          options: ["would boil", "boiled", "had boiled", "will have boiled", "boils"],
          answer: 4,
          why: "Değişmeyen bilimsel bir gerçek anlatılıyor; sıfırıncı tip koşulda her iki tarafta geniş zaman kullanılır → boils.",
          wrong: ["'would boil' hayalî (2. tip) koşul içindir; burada gerçek bir bilimsel olgu var.", "Geçmiş zaman, if kısmındaki geniş zamanla ve genel gerçekle uyuşmaz.", "Past perfect geçmişteki bir andan önceyi anlatır; genel gerçeğe uymaz.", "Future perfect gelecekteki bir noktaya kadar tamamlanmayı anlatır; genel gerçekle uyuşmaz.", ""],
          tr: "Saf su deniz seviyesinde 100°C'ye kadar ısıtılırsa kaynar.",
          keywords: [["pure", "saf"], ["heat", "ısıtmak"], ["boil", "kaynamak"], ["sea level", "deniz seviyesi"]],
          tip: "Genel/bilimsel gerçek → If + V1, V1 (Type 0)."
        },
        {
          id: "gr1-conditionals-02", type: "grammar_q", topic: "conditionals", level: 1,
          stem: "If the government ---- more in renewable energy, carbon emissions would fall significantly.",
          options: ["invests", "will invest", "invested", "has invested", "would invest"],
          answer: 2,
          why: "Ana cümlede 'would fall' var; bu ikinci tip (şimdi/gelecek için hayalî) koşuldur ve if kısmında simple past gerekir → invested.",
          wrong: ["Geniş zaman birinci tip koşul kurar; ana cümle 'will' isterdi.", "If kısmında gelecek anlamı için 'will' kullanılmaz.", "", "Present perfect ikinci tip koşulun if kısmında kullanılmaz; ana cümledeki 'would' ile uyuşmaz.", "If kısmında 'would' kullanılmaz; ikinci tip koşulda V2 gerekir."],
          tr: "Hükümet yenilenebilir enerjiye daha fazla yatırım yapsa karbon emisyonları önemli ölçüde düşerdi.",
          keywords: [["invest", "yatırım yapmak"], ["renewable energy", "yenilenebilir enerji"], ["emission", "salım, emisyon"], ["significantly", "önemli ölçüde"]],
          tip: "would + V1 ↔ If + V2 (Type 2)."
        },
        {
          id: "gr1-conditionals-03", type: "grammar_q", topic: "conditionals", level: 1,
          stem: "If the researchers had used a larger sample last year, their results ---- more reliable.",
          options: ["would have been", "will be", "are", "had been", "will have been"],
          answer: 0,
          why: "If kısmında 'had used' ve 'last year' geçmişe ait gerçekleşmemiş bir durumu gösterir; üçüncü tip koşulda ana cümle 'would have V3' olur → would have been.",
          wrong: ["", "'will be' birinci tip koşula aittir; 'had used' ile uyuşmaz.", "Geniş zaman, geçmişe ait hayalî koşulun sonucunu veremez.", "Ana cümlede 'had been' kullanılmaz; koşulun sonucu modal (would) gerektirir.", "'will have been' gelecekteki tamamlanmayı anlatır; geçmişe dair hayalî koşulla uyuşmaz."],
          tr: "Araştırmacılar geçen yıl daha büyük bir örneklem kullanmış olsaydı sonuçları daha güvenilir olurdu.",
          keywords: [["sample", "örneklem"], ["reliable", "güvenilir"], ["result", "sonuç"]],
          tip: "If + had V3 → would/could/might have V3 (Type 3)."
        },
        {
          id: "gr1-conditionals-04", type: "grammar_q", topic: "conditionals", level: 2,
          stem: "If the early settlers had not cleared the forests, the region ---- such severe soil erosion today.",
          options: ["would not have suffered", "will not suffer", "did not suffer", "would not suffer", "had not suffered"],
          answer: 3,
          why: "Neden geçmişte (had not cleared), sonuç ise bugündedir (today); bu karma koşulda ana cümle 'would + V1' olur → would not suffer.",
          wrong: ["'would not have suffered' geçmişteki bir sonucu anlatır; 'today' ile çelişir.", "Birinci tip sonuç (will) 'had not cleared' ile uyuşmaz.", "Simple past koşulun sonucunu veremez; modal gerekir.", "", "Ana cümlede past perfect kullanılmaz ve 'today' ile çelişir."],
          tr: "İlk yerleşimciler ormanları temizlememiş olsaydı bölge bugün bu kadar ciddi toprak erozyonu yaşamazdı.",
          keywords: [["settler", "yerleşimci"], ["clear forests", "ormanları temizlemek/açmak"], ["soil erosion", "toprak erozyonu"], ["severe", "ciddi"]],
          tip: "If + had V3 … today/now → would + V1 (karma koşul)."
        },
        {
          id: "gr1-conditionals-05", type: "grammar_q", topic: "conditionals", level: 2,
          stem: "The new vaccine will be approved for public use ---- it successfully passes the final phase of clinical trials.",
          options: ["unless", "provided that", "otherwise", "even if", "in case"],
          answer: 1,
          why: "Aşının onaylanması, son aşamayı başarıyla geçmesi şartına bağlıdır; 'yalnızca … şartıyla' anlamını 'provided that' verir.",
          wrong: ["'unless' = if not; 'başarıyla geçmezse onaylanacak' anlamı mantıksızdır.", "", "'otherwise' (aksi hâlde) iki cümle arasında kullanılır ve anlamca burada koşul kurmaz.", "'even if' (…se bile) başarı ile onay arasındaki neden-sonuç ilişkisini bozar.", "'in case' önlem bildirir (…olur diye); onay için şart anlamı vermez."],
          tr: "Yeni aşı, klinik denemelerin son aşamasını başarıyla geçmesi şartıyla halkın kullanımına onaylanacak.",
          keywords: [["approve", "onaylamak"], ["phase", "aşama, evre"], ["clinical trial", "klinik deneme"]],
          tip: "provided/providing (that) = as long as = yalnızca … şartıyla."
        },
        {
          id: "gr1-conditionals-06", type: "grammar_q", topic: "conditionals", level: 3,
          stem: "---- the scientists' warnings earlier, the city would have been far better prepared for the hurricane.",
          options: ["Should officials heed", "If officials heed", "Had officials heeded", "Were officials to heed", "Unless officials had heeded"],
          answer: 2,
          why: "Ana cümlede 'would have been' üçüncü tip koşulu gösterir; 'If officials had heeded' cümlesinin devrik biçimi 'Had officials heeded' olur.",
          wrong: ["'Should' ile kurulan devrik yapı birinci tip koşuldur; 'would have been' ile uyuşmaz.", "'If + V1' birinci tip koşuldur; ana cümle 'will' isterdi.", "", "'Were … to V1' ikinci tip devrik koşuldur; geçmişe dair 'would have been' ile uyuşmaz.", "'Unless' anlamı tersine çevirir: 'uyarılara uymasalardı daha hazırlıklı olurlardı' mantıksızdır."],
          tr: "Yetkililer bilim insanlarının uyarılarına daha önce kulak vermiş olsaydı kent kasırgaya çok daha iyi hazırlanmış olurdu.",
          keywords: [["heed", "dikkate almak, kulak vermek"], ["warning", "uyarı"], ["prepared", "hazırlıklı"], ["hurricane", "kasırga"]],
          tip: "Had + özne + V3, … would have V3 (Type 3 devrik)."
        },
        {
          id: "gr1-conditionals-07", type: "grammar_q", topic: "conditionals", level: 2,
          stem: "Patients must complete the full course of antibiotics; ----, the bacteria may develop resistance to the drug.",
          options: ["otherwise", "provided that", "as long as", "unless", "in case"],
          answer: 0,
          why: "Noktalı virgülden sonra ayrı bir cümle başlıyor ve 'tedaviyi tamamlamazlarsa' anlamı gerekiyor; iki cümleyi 'aksi hâlde' anlamıyla bağlayan 'otherwise' kullanılır.",
          wrong: ["", "'provided that' bir yan cümle başlatır ve virgülle yalnız bırakılamaz; anlamca da 'şartıyla direnç gelişir' mantıksızdır.", "'as long as' da yan cümle bağlacıdır; burada tek başına kullanılamaz ve anlam bozulur.", "'unless' bir yan cümle başlatmalıdır; ', unless, the bacteria…' yapısı dil bilgisi bakımından bozuktur.", "'in case' önlem bildirir ve yan cümle başlatır; burada 'aksi takdirde' anlamı gerekir."],
          tr: "Hastalar antibiyotik kürünü tam olarak tamamlamalıdır; aksi hâlde bakteriler ilaca karşı direnç geliştirebilir.",
          keywords: [["course of antibiotics", "antibiyotik kürü"], ["resistance", "direnç"], ["develop", "geliştirmek"]],
          tip: "Zorunluluk/tavsiye cümlesi + ; otherwise, + olumsuz sonuç."
        },
        {
          id: "gr1-conditionals-08", type: "grammar_q", topic: "conditionals", level: 2,
          stem: "---- the invention of the printing press, scientific knowledge would have spread far more slowly in Renaissance Europe.",
          options: ["Unless", "Provided that", "As long as", "Even if", "But for"],
          answer: 4,
          why: "Boşluktan sonra bir isim öbeği (the invention of the printing press) geliyor ve 'matbaanın icadı olmasaydı' anlamı gerekiyor; isimle kullanılan koşul edatı 'but for'dur.",
          wrong: ["'Unless' bir cümle (özne + yüklem) ister; isim öbeğiyle kullanılmaz.", "'Provided that' bir cümle ister; ayrıca 'şartıyla' anlamı uymaz.", "'As long as' bir cümle ister ve anlam 'olmasaydı' değil 'olduğu sürece' olur.", "'Even if' bir cümle ister; anlam da mantığa uymaz.", ""],
          tr: "Matbaanın icadı olmasaydı bilimsel bilgi Rönesans Avrupası'nda çok daha yavaş yayılırdı.",
          keywords: [["printing press", "matbaa"], ["invention", "icat"], ["spread", "yayılmak"]],
          tip: "But for / Without + isim = … olmasaydı (would have V3 ile)."
        },
        {
          id: "gr1-conditionals-09", type: "grammar_q", topic: "conditionals", level: 3,
          stem: "---- any unusual side effects occur during the trial, participants are instructed to contact the research team immediately.",
          options: ["Had", "Should", "Were", "Unless", "Otherwise"],
          answer: 1,
          why: "Ana cümle şimdiki/genel bir talimat veriyor ve boşluktan sonra yalın fiil (occur) geliyor; birinci tip koşulun devrik hâli 'Should + özne + V1' olur.",
          wrong: ["'Had' ile devrik yapı V3 ister (Had … occurred) ve üçüncü tip koşuldur; burada fiil yalın hâldedir.", "", "'Were' ile devrik yapı 'to V1' ya da sıfat/isim ister; 'Were side effects occur' bozuktur.", "'Unless' anlamı tersine çevirir: 'yan etki olmazsa ekibi arayın' mantıksızdır.", "'Otherwise' iki ayrı cümleyi bağlar; cümle başında koşul yan cümlesi kuramaz."],
          tr: "Deneme sırasında olağan dışı yan etkiler ortaya çıkarsa katılımcılardan derhal araştırma ekibiyle iletişime geçmeleri istenmektedir.",
          keywords: [["side effect", "yan etki"], ["trial", "deneme"], ["instruct", "talimat vermek"], ["immediately", "derhal"]],
          tip: "Should + özne + V1 = If + özne + V1 (Type 1 devrik)."
        },
        {
          id: "gr1-conditionals-10", type: "grammar_q", topic: "conditionals", level: 3,
          stem: "If the space probe ---- by the solar storm last year, it ---- data from the outer planets right now.",
          options: ["was not damaged / will send", "is not damaged / would have sent", "has not been damaged / sent", "had not been damaged / would be sending", "were not damaged / had sent"],
          answer: 3,
          why: "Neden geçmişte (last year → had not been damaged), sonuç şu andadır (right now → would be sending); bu bir karma koşuldur.",
          wrong: ["Simple past + will birinci tip koşulda bile kullanılmaz; 'last year' ile gerçek dışı geçmiş anlatılamaz.", "'is not damaged' 'last year' ile çelişir; 'would have sent' de 'right now' ile uyuşmaz.", "Present perfect 'last year' ile kullanılmaz; 'sent' koşulun sonucunu veremez.", "", "'were not damaged' şimdiki zamana ait hayalî durumdur ve 'last year' ile çelişir; ana cümlede 'had sent' kullanılmaz."],
          tr: "Uzay sondası geçen yıl güneş fırtınasından zarar görmemiş olsaydı şu anda dış gezegenlerden veri gönderiyor olurdu.",
          keywords: [["space probe", "uzay sondası"], ["solar storm", "güneş fırtınası"], ["outer planets", "dış gezegenler"]],
          tip: "Geçmiş neden + şimdiki sonuç → If + had V3, would (be V-ing) + V1."
        }
      ]
    },

    // ───────────────────────── RELATIVES ─────────────────────────
    {
      id: "relatives",
      group: "grammar",
      title: "Relative Clauses (Sıfat Cümlecikleri)",
      summary: "who, which, whose, whom, where, when ve 'preposition + which/whom', 'most of which' gibi yapıları cümledeki boşluğun işlevine göre seçmeyi öğrenirsin.",
      sections: [
        {
          h: "Temel ilgi zamirleri",
          body: "**who**: insan (özne). **whom**: insan (nesne, edattan sonra). **which**: şey/hayvan. **that**: insan ya da şey (yalnızca tanımlayıcı cümlede). **whose**: sahiplik (+ isim): the scientist **whose** theory …\nKısa test: Boşluktan sonra **fiil** geliyorsa özne gerekir (who/which/that); **özne + fiil** geliyorsa nesne (whom/which/that) ya da **where/when** gibi zarf; **isim + fiil** geliyorsa çoğu zaman **whose**.",
          examples: [
            ["Scientists who study volcanoes are called volcanologists.", "Yanardağları inceleyen bilim insanlarına volkanolog denir."],
            ["The enzyme which breaks down lactose is called lactase.", "Laktozu parçalayan enzime laktaz denir."],
            ["Rosalind Franklin, whose X-ray images revealed the structure of DNA, died at the age of 37.", "Röntgen görüntüleri DNA'nın yapısını ortaya koyan Rosalind Franklin 37 yaşında öldü."]
          ]
        },
        {
          h: "Tanımlayıcı ve tanımlayıcı olmayan cümlecikler",
          body: "**Tanımlayıcı (defining)**: hangi kişi/şey olduğunu belirler; virgül yoktur, **that** kullanılabilir.\n**Tanımlayıcı olmayan (non-defining)**: ek bilgi verir; virgül arasında yazılır, **that kullanılamaz**.\n**, which** tüm bir cümleye de gönderme yapabilir: The drug worked quickly, **which** surprised the doctors. (Bu durum doktorları şaşırttı.) Burada 'that', 'what' ya da 'it' kullanılamaz.",
          examples: [
            ["The Amazon, which produces about 20 percent of the world's river discharge into the oceans, is under threat.", "Okyanuslara akan dünya nehir suyunun yaklaşık yüzde 20'sini sağlayan Amazon tehdit altında."],
            ["Global temperatures rose sharply in the 1990s, which alarmed many climatologists.", "Küresel sıcaklıklar 1990'larda keskin biçimde arttı ve bu durum pek çok iklimbilimciyi endişelendirdi."]
          ]
        },
        {
          h: "Edat + whom / which",
          body: "Resmî dilde edat ilgi zamirinin önüne gelir: the method **by which**, the conditions **under which**, the colleague **with whom**, the period **during which**, the extent **to which**.\nEdattan sonra **who ve that kullanılmaz** (with who ✗, in that ✗).\nEdatı fiil/isim belirler: depend **on** → the factors **on which** it depends; the temperature **at which** water boils.\n**where = in/at which**, **when = during/in which**, **why = for which** (the reason why).",
          examples: [
            ["The temperature at which a substance melts is called its melting point.", "Bir maddenin eridiği sıcaklığa erime noktası denir."],
            ["The conditions under which the experiment was carried out were carefully controlled.", "Deneyin yürütüldüğü koşullar dikkatle kontrol edildi."],
            ["The professor with whom she collaborated won a major international award.", "Birlikte çalıştığı profesör önemli bir uluslararası ödül kazandı."]
          ]
        },
        {
          h: "Miktar + of whom / of which",
          body: "**some / many / most / all / none / both / neither / half / two of + whom (insan) / which (şey)**.\nThe study involved 300 patients, **most of whom** were over 60.\nBurada **them** kullanılırsa iki ayrı cümle virgülle birleşmiş olur ve bu dil bilgisi hatasıdır (… patients, most of them were ✗; bağlaç ya da noktalı virgül gerekir).\n**the + isim + of which / whose + isim**: the house, the roof of which (= whose roof) was damaged.",
          examples: [
            ["The team collected 50 rock samples, several of which contained traces of gold.", "Ekip 50 kaya örneği topladı; bunların birkaçı altın izleri içeriyordu."],
            ["The survey included 1,200 adults, none of whom had received the vaccine.", "Ankete 1.200 yetişkin katıldı; bunların hiçbiri aşı olmamıştı."]
          ]
        },
        {
          h: "where, when, why, whereby",
          body: "**where**: yer (+ tam cümle): the lab **where** the virus was isolated.\n**when**: zaman (+ tam cümle): the year **when** the war ended.\n**whereby** = by which (ki onunla, aracılığıyla): a process **whereby** plants convert light into energy.\nDikkat: Boşluktan sonra **eksik cümle** (özne/nesnesi olmayan) varsa which/that; **tam cümle** varsa where/when.\nthe city **which** I visited (visit'in nesnesi eksik) / the city **where** I was born (tam cümle).",
          examples: [
            ["The region where the meteorite fell is now a protected area.", "Göktaşının düştüğü bölge artık koruma altındaki bir alan."],
            ["Photosynthesis is a process whereby plants convert sunlight into chemical energy.", "Fotosentez, bitkilerin güneş ışığını kimyasal enerjiye dönüştürdüğü bir süreçtir."]
          ]
        }
      ],
      tips: [
        "YDS'de boşluktan sonra ne geldiğine bak: fiil → who/which; isim + fiil → whose; tam cümle → where/when/edat + which.",
        "YDS'de virgülden sonra 'that' içeren seçenekleri ele; tanımlayıcı olmayan cümlecikte 'that' kullanılmaz.",
        "YDS'de 'most/some/none of ----' boşluğunda insan için whom, şey için which; 'them/it' içeren seçenek genellikle çeldiricidir.",
        "YDS'de edat + which sorularında edatı cümledeki fiilin ya da ismin istediği edata göre seç (depend on → on which, at a temperature → at which).",
        "YDS'de cümlenin tamamına gönderme yapan ', which …' yapısını tanı: önceki olayın tamamını 'bu durum' diye işaret eder."
      ],
      questions: [
        {
          id: "gr1-relatives-01", type: "grammar_q", topic: "relatives", level: 1,
          stem: "Marie Curie, ---- pioneering research on radioactivity earned her two Nobel Prizes, was born in Warsaw in 1867.",
          options: ["who", "whose", "which", "whom", "that"],
          answer: 1,
          why: "Boşluktan sonra bir isim (research) ve fiil (earned) geliyor; araştırma Marie Curie'ye ait olduğundan sahiplik bildiren 'whose' gerekir.",
          wrong: ["'who' özne görevindedir ve hemen ardından fiil ister; burada önce isim (research) geliyor.", "", "'which' insan için kullanılmaz ve sahiplik bildirmez.", "'whom' nesne görevindedir; ardından isim + fiil gelen sahiplik yapısını kuramaz.", "Virgüllü (tanımlayıcı olmayan) cümlecikte 'that' kullanılmaz; ayrıca sahiplik bildirmez."],
          tr: "Radyoaktivite üzerine öncü araştırmaları ona iki Nobel Ödülü kazandıran Marie Curie, 1867'de Varşova'da doğdu.",
          keywords: [["pioneering", "öncü"], ["radioactivity", "radyoaktivite"], ["earn", "kazandırmak, kazanmak"]],
          tip: "Boşluk + isim + fiil (sahiplik) → whose."
        },
        {
          id: "gr1-relatives-02", type: "grammar_q", topic: "relatives", level: 1,
          stem: "The laboratory ---- the experiments were conducted has recently been renovated with modern equipment.",
          options: ["which", "whom", "whose", "where", "what"],
          answer: 3,
          why: "Boşluktan sonra eksiksiz bir cümle (the experiments were conducted) geliyor ve öncül bir yer (laboratory); yer bildiren 'where' (= in which) gerekir.",
          wrong: ["'which' eksik öğesi olan bir cümle ister; burada cümle tamdır ('in which' olsaydı olurdu).", "'whom' insanlar için nesne zamiridir; laboratuvar bir yerdir.", "'whose' ardından gelen isimle sahiplik bildirir; 'the laboratory whose the experiments' bozuktur.", "", "'what' ilgi zamiri olarak öncül isimden sonra kullanılmaz."],
          tr: "Deneylerin yapıldığı laboratuvar yakın zamanda modern ekipmanlarla yenilendi.",
          keywords: [["conduct", "yürütmek, yapmak"], ["renovate", "yenilemek"], ["equipment", "ekipman"]],
          tip: "Yer + tam cümle → where (= in/at which)."
        },
        {
          id: "gr1-relatives-03", type: "grammar_q", topic: "relatives", level: 1,
          stem: "Scientists ---- study the movement of tectonic plates can now predict some volcanic eruptions with greater accuracy.",
          options: ["who", "whom", "whose", "which", "where"],
          answer: 0,
          why: "Öncül insan (scientists) ve boşluktan hemen sonra fiil (study) geliyor; özne görevindeki insan ilgi zamiri 'who' kullanılır.",
          wrong: ["", "'whom' nesne zamiridir; ardından doğrudan fiil gelemez.", "'whose' ardından isim ister (whose research); burada fiil geliyor.", "'which' insanlar için kullanılmaz.", "'where' yer bildirir ve tam cümle ister; burada özne eksiktir."],
          tr: "Tektonik levhaların hareketini inceleyen bilim insanları artık bazı volkanik patlamaları daha yüksek doğrulukla tahmin edebiliyor.",
          keywords: [["tectonic plate", "tektonik levha"], ["predict", "tahmin etmek, öngörmek"], ["accuracy", "doğruluk, kesinlik"]],
          tip: "İnsan + boşluk + fiil → who / that."
        },
        {
          id: "gr1-relatives-04", type: "grammar_q", topic: "relatives", level: 2,
          stem: "The sleep study involved 500 adult participants, most of ---- reported sleeping fewer than six hours a night.",
          options: ["who", "them", "which", "whose", "whom"],
          answer: 4,
          why: "'most of + ilgi zamiri' yapısında insanlar için edattan sonra 'whom' kullanılır: most of whom (bunların çoğu).",
          wrong: ["Edattan (of) sonra 'who' kullanılmaz; 'whom' gerekir.", "'them' kullanılırsa iki bağımsız cümle yalnızca virgülle birleşmiş olur; bağlaç olmadan dil bilgisi bakımından hatalıdır.", "'which' şeyler için kullanılır; katılımcılar insandır.", "'whose' ardından isim ister; 'most of whose reported' bozuktur.", ""],
          tr: "Uyku araştırmasına 500 yetişkin katılımcı katıldı; bunların çoğu gecede altı saatten az uyuduğunu bildirdi.",
          keywords: [["participant", "katılımcı"], ["involve", "içermek, kapsamak"], ["report", "bildirmek"]],
          tip: "most/some/none of + whom (insan) / which (şey)."
        },
        {
          id: "gr1-relatives-05", type: "grammar_q", topic: "relatives", level: 2,
          stem: "The temperature at ---- seawater freezes depends largely on the amount of salt dissolved in it.",
          options: ["where", "that", "which", "whom", "when"],
          answer: 2,
          why: "Edattan (at) sonra şeyler için yalnızca 'which' kullanılabilir: the temperature at which (…dığı sıcaklık).",
          wrong: ["'where' edattan sonra kullanılmaz ve sıcaklık bir yer değildir.", "Edattan sonra 'that' kullanılmaz.", "", "'whom' insanlar içindir; sıcaklık bir şeydir.", "'when' edattan sonra kullanılmaz ve sıcaklık bir zaman değildir."],
          tr: "Deniz suyunun donduğu sıcaklık büyük ölçüde içinde çözünmüş tuz miktarına bağlıdır.",
          keywords: [["freeze", "donmak"], ["depend on", "…e bağlı olmak"], ["dissolve", "çözünmek, çözmek"]],
          tip: "Edat + which (şey) / edat + whom (insan); edattan sonra that/who olmaz."
        },
        {
          id: "gr1-relatives-06", type: "grammar_q", topic: "relatives", level: 2,
          stem: "The new drug reduced the patients' symptoms within a week, ---- surprised even the researchers who had developed it.",
          options: ["which", "that", "what", "who", "it"],
          answer: 0,
          why: "Boşluk, önceki cümlenin tamamına (ilacın bir haftada belirtileri azaltması) gönderme yapıyor; bunu virgülden sonra yalnızca 'which' yapabilir.",
          wrong: ["", "Virgülden sonra (tanımlayıcı olmayan cümlecik) 'that' kullanılmaz.", "'what' bir öncüle bağlanan ilgi zamiri değildir; virgülden sonra cümleye gönderme yapamaz.", "'who' insanlar içindir; burada bir olaya gönderme yapılıyor.", "'it' kullanılırsa iki bağımsız cümle bağlaçsız virgülle birleşir; dil bilgisi bakımından bozuktur."],
          tr: "Yeni ilaç hastaların belirtilerini bir hafta içinde azalttı; bu durum onu geliştiren araştırmacıları bile şaşırttı.",
          keywords: [["symptom", "belirti"], ["reduce", "azaltmak"], ["develop", "geliştirmek"]],
          tip: "', which' = 've bu durum' (önceki cümlenin tamamı)."
        },
        {
          id: "gr1-relatives-07", type: "grammar_q", topic: "relatives", level: 2,
          stem: "The eighteenth century was a period ---- many of the fundamental laws of chemistry were formulated.",
          options: ["which", "whose", "whom", "during which", "at where"],
          answer: 3,
          why: "Boşluktan sonra tam bir cümle (many of the laws were formulated) geliyor ve öncül bir zaman dilimi (period); 'süresince/döneminde' anlamı 'during which' ile verilir.",
          wrong: ["'which' tek başına eksik öğeli bir cümle ister; burada cümle tamdır.", "'whose' ardından gelen isimle sahiplik kurar; 'a period whose many of…' bozuktur.", "'whom' insanlar içindir.", "", "'at where' diye bir yapı yoktur; edattan sonra 'where' kullanılmaz."],
          tr: "On sekizinci yüzyıl, kimyanın temel yasalarının çoğunun formüle edildiği bir dönemdi.",
          keywords: [["fundamental", "temel"], ["formulate", "formüle etmek"], ["period", "dönem"]],
          tip: "Zaman dilimi + tam cümle → when / during which / in which."
        },
        {
          id: "gr1-relatives-08", type: "grammar_q", topic: "relatives", level: 3,
          stem: "The theory, ---- supporting evidence has been accumulating for decades, is now accepted by most physicists.",
          options: ["which", "for which", "of whom", "in that", "whom"],
          answer: 1,
          why: "Boşluktan sonra tam bir cümle (supporting evidence has been accumulating) var; 'kuram için kanıt birikmesi' anlamı 'evidence for the theory' bağlantısından gelir → for which.",
          wrong: ["'which' tek başına eksik öğeli cümle ister; burada cümle zaten tamdır.", "", "'whom' insanlar içindir; kuram bir şeydir.", "Edattan sonra 'that' kullanılmaz; 'in that' ayrıca 'çünkü' anlamında bir bağlaçtır.", "'whom' insanlar için nesne zamiridir ve burada cümle tamdır."],
          tr: "Destekleyici kanıtları onlarca yıldır birikmekte olan bu kuram artık fizikçilerin çoğu tarafından kabul görmektedir.",
          keywords: [["evidence for", "…e ilişkin kanıt"], ["accumulate", "birikmek"], ["physicist", "fizikçi"]],
          tip: "Tam cümle + şey öncülü → edat + which; edatı anlam ve kalıp belirler (evidence for)."
        },
        {
          id: "gr1-relatives-09", type: "grammar_q", topic: "relatives", level: 3,
          stem: "The mechanism ---- cells repair damaged DNA was first described in detail in the 1970s.",
          options: ["whose", "which", "in where", "that", "by which"],
          answer: 4,
          why: "Boşluktan sonra tam bir cümle (cells repair damaged DNA) var; 'hücrelerin DNA'yı onarmasını sağlayan mekanizma' anlamı 'by which' (= whereby) ile verilir.",
          wrong: ["'whose' sahiplik bildirir; 'mekanizmanın hücreleri' anlamı saçmadır.", "'which' eksik öğeli bir cümle ister; 'repair' nesnesini (DNA) zaten almıştır.", "'in where' diye bir yapı yoktur.", "'that' de eksik öğeli bir cümle ister; burada cümle tamdır.", ""],
          tr: "Hücrelerin hasarlı DNA'yı onardığı mekanizma ilk kez 1970'lerde ayrıntılı olarak tanımlandı.",
          keywords: [["mechanism", "mekanizma"], ["repair", "onarmak"], ["damaged", "hasarlı"]],
          tip: "the method/process/mechanism + by which (= whereby) + tam cümle."
        },
        {
          id: "gr1-relatives-10", type: "grammar_q", topic: "relatives", level: 3,
          stem: "The volunteers, ---- had any prior experience with the software, ---- to complete the task within ten minutes.",
          options: ["none of them / were asked", "who none / asked", "none of whom / were asked", "of whom none / asking", "whom none / had asked"],
          answer: 2,
          why: "Virgüller arasındaki cümlecik gönüllülere ek bilgi verir: 'none of whom' (hiçbiri). Ana cümlede gönüllüler görevi tamamlamaları istenen kişilerdir; bu yüzden pasif 'were asked' gerekir.",
          wrong: ["'none of them' bir ilgi cümleciği kurmaz; cümle iki bağımsız yargıya bölünür ve dil bilgisi bozulur.", "'who none' bozuk bir yapıdır; ayrıca aktif 'asked' gönüllülerin birilerine sormasını anlatır, nesne de yoktur.", "", "'asking' çekimli fiil değildir; ana cümlenin yüklemi eksik kalır.", "'whom none' bozuk bir yapıdır; 'had asked' aktif olduğu için gönüllüleri soran konumuna koyar."],
          tr: "Hiçbirinin yazılımla ilgili önceden deneyimi olmayan gönüllülerden görevi on dakika içinde tamamlamaları istendi.",
          keywords: [["volunteer", "gönüllü"], ["prior experience", "önceki deneyim"], ["complete", "tamamlamak"]],
          tip: "İki boşlukta önce ilgi zamirini, sonra ana yüklemin çatısını kontrol et."
        }
      ]
    },

    // ───────────────────────── NOUN CLAUSES ─────────────────────────
    {
      id: "noun_clauses",
      group: "grammar",
      title: "Noun Clauses (İsim Cümlecikleri)",
      summary: "that, what, whether, how, why ile kurulan isim cümleciklerini, soru kelimesinden sonra düz cümle sırasını ve suggest/insist sonrası yalın fiil (subjunctive) kullanımını öğrenirsin.",
      sections: [
        {
          h: "that ile kurulan isim cümlecikleri",
          body: "**that + tam cümle**: bir bilgiyi/olguyu isim gibi kullanır. Nesne olarak: Studies show **that** … ; özne olarak: **That** the Earth is round is obvious. (Genelde **It is clear that …** tercih edilir.)\n**The fact / idea / belief / evidence that + tam cümle**: The fact **that** bees are declining worries farmers.\n'that'ten sonra cümle **eksiksiz** olmalıdır; eksik öğe varsa 'what' düşün.",
          examples: [
            ["Recent research suggests that bilingual children develop stronger problem-solving skills.", "Son araştırmalar iki dilli çocukların daha güçlü problem çözme becerileri geliştirdiğini gösteriyor."],
            ["It is widely accepted that smoking increases the risk of lung cancer.", "Sigaranın akciğer kanseri riskini artırdığı yaygın olarak kabul edilmektedir."],
            ["The fact that the ice sheets are melting faster than predicted alarms scientists.", "Buz tabakalarının öngörülenden hızlı erimesi bilim insanlarını endişelendiriyor."]
          ]
        },
        {
          h: "what ile that farkı",
          body: "**what** = the thing(s) which (…an şey). Kendi cümlesinde **özne ya da nesne görevi** görür, bu yüzden ardından gelen cümle **eksik**tir.\n**What** surprised us **was** the speed. (surprised fiilinin öznesi yok → what)\nWe know **that** the drug works. (cümle tam → that)\n**What** cümleciği özne olduğunda fiil genellikle tekildir: What we need **is** more data.",
          examples: [
            ["What the researchers discovered changed our understanding of memory.", "Araştırmacıların keşfettiği şey bellek anlayışımızı değiştirdi."],
            ["The study confirmed what many doctors had long suspected.", "Çalışma pek çok doktorun uzun zamandır şüphelendiği şeyi doğruladı."]
          ]
        },
        {
          h: "Soru kelimeli isim cümlecikleri: düz sıra",
          body: "**how, why, when, where, which, who, how much** ile kurulan isim cümleciğinde **soru sırası değil, düz cümle sırası** kullanılır:\nScientists don't know **how birds navigate**. (how do birds navigate ✗)\nCan you tell me **where the lab is**? (where is the lab ✗)\nBu yapı sıkça **understand, explain, determine, investigate, predict, it is unclear** gibi ifadelerden sonra gelir.",
          examples: [
            ["It is still unclear why some people are more resistant to the virus than others.", "Bazı insanların virüse neden diğerlerinden daha dirençli olduğu hâlâ belirsiz."],
            ["The study aims to determine how much water these crops actually need.", "Çalışma bu ürünlerin gerçekte ne kadar suya ihtiyaç duyduğunu belirlemeyi amaçlıyor."]
          ]
        },
        {
          h: "whether / if",
          body: "**whether (or not) / if** = …ip …mediği. Belirsizlik ve evet/hayır seçimi bildirir: doubt, wonder, ask, investigate, it is not known.\n**Yalnızca whether kullanılır**: cümle başında özne olarak (**Whether** it works remains to be seen), edattan sonra (depends **on whether**), to-infinitive önünde (**whether to** continue), 'or not' hemen ardından (**whether or not**).\n**remains to be seen, is uncertain, is debatable** gibi ifadeler belirsizlik istediğinden whether ile kullanılır.",
          examples: [
            ["Whether the new treatment is safe for children has not yet been established.", "Yeni tedavinin çocuklar için güvenli olup olmadığı henüz kesinleşmedi."],
            ["The success of the project depends on whether the funding is renewed.", "Projenin başarısı fonun yenilenip yenilenmeyeceğine bağlı."],
            ["Researchers are investigating if the gene is linked to the disease.", "Araştırmacılar genin hastalıkla bağlantılı olup olmadığını araştırıyor."]
          ]
        },
        {
          h: "Subjunctive: suggest, insist, recommend + (that) + özne + V1",
          body: "**suggest, recommend, insist, demand, require, propose, request, ask** ve **It is essential / vital / important / necessary / crucial that** ifadelerinden sonra, öznenin kişisi ne olursa olsun **yalın fiil (V1)** kullanılır; **should + V1** da olur.\nThe panel recommended that the plant **reduce** its emissions. (reduces değil)\nPasif: It is vital that the samples **be kept** cold.\nOlumsuz: They insisted that he **not leave**.",
          examples: [
            ["The doctor recommended that the patient avoid strenuous exercise for a month.", "Doktor hastanın bir ay boyunca yorucu egzersizden kaçınmasını önerdi."],
            ["It is essential that all data be backed up before the system is updated.", "Sistem güncellenmeden önce bütün verilerin yedeklenmesi şarttır."],
            ["The committee insisted that the study be repeated with a larger sample.", "Komite çalışmanın daha büyük bir örneklemle tekrarlanmasında ısrar etti."]
          ]
        },
        {
          h: "whoever, whatever, whichever",
          body: "**whoever** = anyone who (her kim … ise); **whatever** = anything that; **whichever** = belirli seçenekler arasından hangisi … ise (genelde + isim: whichever method).\nBunlar isim cümleciği kurar ve kendi cümlelerinde özne/nesne görevindedir: The prize goes to **whoever** finds the solution.",
          examples: [
            ["The grant will be awarded to whoever submits the most innovative proposal.", "Hibe, en yenilikçi öneriyi sunan kişiye verilecek."],
            ["Patients can choose whichever treatment suits their lifestyle best.", "Hastalar yaşam tarzlarına en uygun hangi tedavi ise onu seçebilir."]
          ]
        }
      ],
      tips: [
        "YDS'de boşluktan sonraki cümle tamsa that/whether/how/why; özne ya da nesnesi eksikse what/whoever/whatever düşün.",
        "YDS'de edattan sonra (on, about, of) ya da cümle başında özne olarak 'if' değil 'whether' kullanılır.",
        "YDS'de soru kelimesiyle başlayan isim cümleciğinde 'do/does/did' ya da devrik sıra içeren seçenekleri ele.",
        "YDS'de suggest/recommend/insist/It is essential that görürsen yalın fiil (V1) ya da 'be V3' içeren subjunctive seçeneğini seç.",
        "YDS'de 'remains to be seen / is still debated / is unclear' ifadeleri belirsizlik bildirir; whether veya soru kelimesi ile kurulan seçeneğe yönel."
      ],
      questions: [
        {
          id: "gr1-noun_clauses-01", type: "grammar_q", topic: "noun_clauses", level: 1,
          stem: "Recent studies have shown ---- exercising regularly improves memory in older adults.",
          options: ["that", "what", "which", "whose", "where"],
          answer: 0,
          why: "'have shown' fiilinin nesnesi eksiksiz bir cümledir (exercising regularly improves memory); bir olguyu aktaran isim cümleciği 'that' ile kurulur.",
          wrong: ["", "'what' ardından eksik öğeli cümle ister; burada cümle tamdır.", "'which' isim cümleciğinde 'hangi' anlamı verir ve ardından isim ister ya da eksik öğenin yerini tutar; burada cümle tamdır.", "'whose' ardından gelen isimle sahiplik bildirir; anlam ve yapı bozulur.", "'where' yer bildirir; çalışmaların gösterdiği bir olgu anlatılıyor."],
          tr: "Son çalışmalar düzenli egzersiz yapmanın yaşlı yetişkinlerde belleği geliştirdiğini göstermiştir.",
          keywords: [["recent", "son, yakın zamanlı"], ["exercise regularly", "düzenli egzersiz yapmak"], ["improve", "geliştirmek, iyileştirmek"]],
          tip: "show/suggest/reveal + that + tam cümle."
        },
        {
          id: "gr1-noun_clauses-02", type: "grammar_q", topic: "noun_clauses", level: 1,
          stem: "Scientists still do not fully understand ---- these migratory birds navigate across thousands of kilometres.",
          options: ["what", "whom", "how", "which", "whose"],
          answer: 2,
          why: "Boşluktan sonra tam bir cümle var ve 'kuşların nasıl yön bulduğu' anlamı gerekiyor; yöntem bildiren 'how' kullanılır.",
          wrong: ["'what' ardından eksik öğeli cümle ister; 'navigate' burada nesne almaz ve cümle tamdır.", "'whom' insan nesnesi bildiren bir zamirdir; cümlede eksik bir nesne yoktur ve anlam kurulmaz.", "", "'which' ardından yalın isim (which route) ya da öncül ister; 'these' ile başlayan tam cümleden önce kullanılamaz.", "'whose' sahiplik bildirir; anlamsız olur."],
          tr: "Bilim insanları bu göçmen kuşların binlerce kilometre boyunca nasıl yön bulduğunu hâlâ tam olarak anlamış değil.",
          keywords: [["migratory", "göçmen"], ["navigate", "yön bulmak"], ["fully", "tamamen"]],
          tip: "understand/explain/determine + how/why + düz cümle sırası."
        },
        {
          id: "gr1-noun_clauses-03", type: "grammar_q", topic: "noun_clauses", level: 2,
          stem: "---- the new treatment is more effective than the existing one remains to be seen.",
          options: ["That", "What", "Which", "If", "Whether"],
          answer: 4,
          why: "'remains to be seen' (henüz belli değil) belirsizlik bildirir ve isim cümleciği cümlenin öznesidir; cümle başında özne olarak 'if' değil 'whether' kullanılır.",
          wrong: ["'That' kesin bir olgu sunar; 'remains to be seen' belirsizlik ifadesiyle anlamca çelişir.", "'What' ardından eksik öğeli cümle ister; burada cümle tamdır.", "'Which' ardından isim ya da öncül gerektirir; burada ikisi de yok.", "'If' isim cümleciği olarak cümle başında özne görevinde kullanılmaz.", ""],
          tr: "Yeni tedavinin mevcut tedaviden daha etkili olup olmadığı henüz belli değil.",
          keywords: [["remain to be seen", "henüz belli olmamak"], ["effective", "etkili"], ["existing", "mevcut"]],
          tip: "Cümle başında özne / edattan sonra → whether (if değil)."
        },
        {
          id: "gr1-noun_clauses-04", type: "grammar_q", topic: "noun_clauses", level: 2,
          stem: "The environmental panel recommended that the factory ---- its carbon emissions by at least 40 percent before 2030.",
          options: ["reducing", "reduce", "to reduce", "would have reduced", "had reduced"],
          answer: 1,
          why: "'recommend that' yapısından sonra subjunctive kullanılır: özne ne olursa olsun yalın fiil (V1) gelir → reduce.",
          wrong: ["'that'ten sonra çekimli bir fiil gerekir; V-ing yüklem olamaz.", "", "'that' cümleciğinde to-infinitive yüklem olamaz.", "Koşul anlamlı 'would have V3' bir öneriyi ifade etmez ve 'before 2030' ile çelişir.", "Past perfect geçmişte tamamlanmış eylem bildirir; gelecekteki bir hedefle (before 2030) çelişir."],
          tr: "Çevre paneli fabrikanın 2030'dan önce karbon emisyonlarını en az yüzde 40 azaltmasını önerdi.",
          keywords: [["panel", "kurul, panel"], ["recommend", "önermek, tavsiye etmek"], ["emission", "salım"]],
          tip: "suggest/recommend/insist/demand + that + özne + V1 (veya should V1)."
        },
        {
          id: "gr1-noun_clauses-05", type: "grammar_q", topic: "noun_clauses", level: 1,
          stem: "---- surprised the researchers most was the speed at which the bacteria adapted to the antibiotic.",
          options: ["That", "Which", "It", "What", "Whether"],
          answer: 3,
          why: "'surprised' fiilinin öznesi eksiktir ve tüm boşluklu kısım 'was' fiilinin öznesidir; 'araştırmacıları en çok şaşırtan şey' anlamını 'What' verir.",
          wrong: ["'That' ardından tam cümle ister; burada 'surprised' fiilinin öznesi yok.", "'Which' öncül ister ya da isimle kullanılır; cümle başında 'şey' anlamı vermez.", "'It' ile iki çekimli fiil (surprised, was) bağlaçsız yan yana gelir; cümle bozulur.", "", "'Whether' tam cümle ve belirsizlik ister; burada özne eksik ve kesin bir olgu var."],
          tr: "Araştırmacıları en çok şaşırtan şey, bakterilerin antibiyotiğe uyum sağlama hızıydı.",
          keywords: [["surprise", "şaşırtmak"], ["adapt", "uyum sağlamak"], ["antibiotic", "antibiyotik"]],
          tip: "Eksik öğeli cümle + isim görevi → what (= the thing that)."
        },
        {
          id: "gr1-noun_clauses-06", type: "grammar_q", topic: "noun_clauses", level: 2,
          stem: "The current debate centres on ---- the genetically modified crops grown today pose a long-term risk to biodiversity.",
          options: ["that", "if", "what", "which", "whether"],
          answer: 4,
          why: "Edattan (on) sonra gelen ve 'risk oluşturup oluşturmadığı' belirsizliğini anlatan isim cümleciği yalnızca 'whether' ile kurulabilir.",
          wrong: ["Edattan sonra 'that' ile isim cümleciği kurulmaz; ayrıca tartışma konusu bir belirsizliktir.", "Edattan sonra 'if' kullanılmaz; 'whether' gerekir.", "'what' eksik öğeli cümle ister; 'pose a risk' cümlesi tamdır.", "'which' burada ardından yalın bir isim ister (which crops); 'the' ile başlayan tam cümleden önce kullanılamaz.", ""],
          tr: "Güncel tartışma, bugün yetiştirilen genetiği değiştirilmiş ürünlerin biyolojik çeşitlilik için uzun vadeli bir risk oluşturup oluşturmadığı üzerinde yoğunlaşıyor.",
          keywords: [["centre on", "…e odaklanmak"], ["genetically modified", "genetiği değiştirilmiş"], ["pose a risk", "risk oluşturmak"], ["biodiversity", "biyolojik çeşitlilik"]],
          tip: "Edat + whether (if değil)."
        },
        {
          id: "gr1-noun_clauses-07", type: "grammar_q", topic: "noun_clauses", level: 2,
          stem: "It is essential that every blood sample ---- at a constant temperature until it reaches the laboratory.",
          options: ["is keeping", "be kept", "was kept", "keeps", "will keep"],
          answer: 1,
          why: "'It is essential that' yapısından sonra subjunctive (yalın fiil) kullanılır; örnek saklanan şey olduğu için pasif 'be kept' gerekir.",
          wrong: ["Aktif continuous yapı örneğin bir şeyi saklıyor olduğunu söyler; hem çatı hem subjunctive kuralı bozulur.", "", "Geçmiş zaman, şimdiki/genel zorunluluk bildiren 'It is essential' ile uyuşmaz.", "Aktif yapı örneğin bir şeyi sakladığını söyler; anlamsızdır.", "Aktif gelecek zaman; örnek saklayan olamaz ve subjunctive kuralına uymaz."],
          tr: "Her kan örneğinin laboratuvara ulaşana kadar sabit bir sıcaklıkta tutulması şarttır.",
          keywords: [["essential", "zorunlu, şart"], ["constant", "sabit"], ["blood sample", "kan örneği"]],
          tip: "It is essential/vital/crucial that + özne + V1 / be V3."
        },
        {
          id: "gr1-noun_clauses-08", type: "grammar_q", topic: "noun_clauses", level: 3,
          stem: "The fact ---- many species are migrating towards the poles suggests ---- climate change is already reshaping ecosystems.",
          options: ["what / that", "which / what", "whether / which", "that / that", "if / whether"],
          answer: 3,
          why: "'The fact that + tam cümle' kalıbı olgunun içeriğini verir; 'suggests' fiilinden sonra da tam bir cümle olgu olarak aktarıldığı için 'that' gelir.",
          wrong: ["'The fact what' diye bir kalıp yoktur; 'what' eksik öğeli cümle ister.", "'The fact which …' ilgi cümleciği olur ve eksik öğe ister; 'suggests what' de tam cümleyle kullanılmaz.", "'The fact whether' anlamca çelişir (olgu kesindir); 'suggests which' bozuktur.", "", "'The fact if' kalıbı yoktur; 'suggests whether' bir olguyu aktaramaz."],
          tr: "Pek çok türün kutuplara doğru göç ediyor olması, iklim değişikliğinin ekosistemleri şimdiden yeniden şekillendirdiğini gösteriyor.",
          keywords: [["the fact that", "…olduğu gerçeği"], ["migrate", "göç etmek"], ["reshape", "yeniden şekillendirmek"], ["ecosystem", "ekosistem"]],
          tip: "The fact/idea/evidence + that + tam cümle."
        },
        {
          id: "gr1-noun_clauses-09", type: "grammar_q", topic: "noun_clauses", level: 3,
          stem: "No one can say with certainty ---- the global population will reach its peak, but most demographers expect this to happen in the 2080s.",
          options: ["when", "what", "which", "whom", "how much"],
          answer: 0,
          why: "Boşluktan sonra tam bir cümle var ve devamındaki 'in the 2080s' bilinmeyenin bir zaman olduğunu gösterir; 'nüfusun ne zaman zirveye ulaşacağı' anlamı 'when' ile verilir.",
          wrong: ["", "'what' eksik öğeli cümle ister; 'reach its peak' cümlesi tamdır.", "'which' ardından isim ya da öncül ister; burada ikisi de yok.", "'whom' insan nesnesi bildirir; cümlede eksik nesne yoktur.", "'how much' miktar sorar; zirveye ulaşmanın zamanı (2080'ler) sorulduğu için anlam uymaz."],
          tr: "Kimse küresel nüfusun ne zaman zirveye ulaşacağını kesin olarak söyleyemez, ancak demografların çoğu bunun 2080'lerde gerçekleşmesini bekliyor.",
          keywords: [["with certainty", "kesin olarak"], ["peak", "zirve"], ["demographer", "demograf, nüfusbilimci"]],
          tip: "Cümlenin devamındaki bilgi (tarih, yer, neden) hangi soru kelimesinin gerektiğini gösterir."
        },
        {
          id: "gr1-noun_clauses-10", type: "grammar_q", topic: "noun_clauses", level: 3,
          stem: "The international prize will be awarded to ---- develops the most efficient method of storing solar energy.",
          options: ["who", "whom", "whoever", "whichever", "anyone"],
          answer: 2,
          why: "Edattan (to) sonra hem edatın nesnesi hem de 'develops' fiilinin öznesi olacak bir yapı gerekir; 'her kim … ise' anlamını 'whoever' (= anyone who) verir.",
          wrong: ["'who' bir öncül ister (the person who); edattan sonra tek başına bu görevi göremez.", "'whom' nesne zamiridir; 'develops' fiilinin öznesi olamaz.", "", "'whichever' belirli seçenekler arasında seçim bildirir ve genelde isimle kullanılır (whichever team); kişi için uygun değildir.", "'anyone develops' yapısında ilgi zamiri (who) eksiktir; iki fiil bağlanamaz."],
          tr: "Uluslararası ödül, güneş enerjisini depolamanın en verimli yöntemini geliştiren kişiye verilecek.",
          keywords: [["award", "ödüllendirmek, vermek"], ["efficient", "verimli"], ["store", "depolamak"]],
          tip: "whoever = anyone who; whatever = anything that."
        }
      ]
    }

  ]);
})(window.YDS_DATA);
