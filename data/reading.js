window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.lessons = (D.lessons || []).concat([
    {
      id: "reading",
      group: "types",
      title: "Okuma (Reading Comprehension)",
      summary: "YDS okuma sorularında ana fikir, detay, çıkarım, gönderim sözcüğü ve yazar tutumu sorularını metne dayanarak, zamanı yöneterek ve tuzaklardan kaçınarak çözme stratejisi.",
      sections: [
        {
          h: "YDS okuma soruları nasıl çalışır?",
          body: "YDS'de genellikle 5 okuma paragrafı vardır ve her birinin ardından 4 soru gelir. Soru türleri sınırlıdır ve kalıpları tanırsan işin yarısı biter:\n**Ana fikir / amaç:** 'The passage is mainly concerned with ----', 'The main purpose of the passage is to ----', 'Which is the best title?' → Metnin tamamını kapsayan, ne çok dar ne çok geniş seçenek doğrudur.\n**Detay:** 'According to the passage, ----' → Cevap metinde açıkça yazar; çoğu zaman eş anlamlı kelimelerle (paraphrase) verilir.\n**Çıkarım:** 'It can be inferred / understood from the passage that ----' → Metinde birebir yazmaz ama metinden **zorunlu olarak** çıkar. Tahmin, yorum veya genel kültür değil; metnin kanıtladığı sonuç.\n**Gönderim (reference):** 'The word \u2018it/they/this/such/the former\u2019 refers to ----' → Zamir genellikle hemen önceki cümledeki bir isme veya fikre geri döner.\n**Bağlamda kelime:** 'The word X is closest in meaning to ----' → Kelimenin sözlükteki ilk anlamı değil, cümledeki anlamı sorulur.\n**Yazar tutumu:** 'The author's attitude can be described as ----' → 'however, nevertheless, should not be dismissed' gibi değerlendirme ifadelerine bak.",
          examples: [
            ["It can be inferred from the passage that the early explanations were inaccurate.", "Parçadan, ilk açıklamaların hatalı olduğu çıkarılabilir."],
            ["According to the passage, most hydrogen is currently produced from natural gas.", "Parçaya göre, hidrojenin çoğu şu anda doğal gazdan üretilmektedir."],
            ["The word 'they' in line 5 refers to the seedlings.", "5. satırdaki 'they' sözcüğü fidelere gönderme yapar."]
          ]
        },
        {
          h: "Adım adım çözüm stratejisi",
          body: "**1. Önce soruları tara (15–20 sn):** Hangi bilgiyi aradığını bil. Detay sorusundaki anahtar kelimeyi (ör. 'slow-wave sleep', 'Guugu Yimithirr') işaretle.\n**2. Metni bir kez, amaçlı oku:** İlk ve son cümle genellikle ana fikri verir. 'However, yet, nevertheless, in contrast' gibi karşıtlık bağlaçları yazarın asıl görüşünü gösterir; burada yavaşla.\n**3. Kanıt cümlesini bul:** Her seçenek için 'Bu metinde nerede yazıyor?' diye sor. Cümlesini gösteremediğin seçeneği işaretleme.\n**4. Eleme yap:** Metinde olmayan (not mentioned), metinle çelişen (contradicts), aşırı genelleyen (too extreme) ve sadece kısmen doğru (partially true) seçenekleri sırayla ele.\n**5. Paraphrase'i tanı:** Doğru seçenek nadiren metindeki kelimeleri aynen kullanır. 'Enrolled automatically… freedom to opt out' → 'included unless they choose to withdraw'.",
          examples: [
            ["However, edge computing is not a complete substitute for the cloud.", "Ancak uç bilişim, bulutun tam bir ikamesi değildir. (However sonrası = yazarın asıl mesajı)"],
            ["Participants who slept recalled significantly more word pairs.", "Uyuyan katılımcılar önemli ölçüde daha fazla kelime çiftini hatırladı. → Paraphrase: 'remembered more of the material'"],
            ["Such limitations do not mean that the method should be dismissed.", "Bu tür sınırlamalar yöntemin göz ardı edilmesi gerektiği anlamına gelmez. (tutum: temkinli destek)"]
          ]
        },
        {
          h: "Zaman yönetimi",
          body: "YDS'de 80 soru 180 dakikadır; okuma bölümü genellikle 43–62. sorulardır (5 paragraf × 4 soru) ve en çok zaman alan bölümdür; ardından 18 soru daha gelir, onlara da süre bırak. Hedef: **soru başına yaklaşık 1,5 dakika**, yani 4 soruluk bir paragraf için toplam 6 dakika.\n• Metni okumaya 2–2,5 dk, her soruya 45–60 sn ayır.\n• Bir soruda 2 dakikayı geçtiysen en olası seçeneği işaretle, yanına not al ve devam et.\n• Ana fikir sorusunu en son çöz: diğer soruları cevaplarken metni zaten anlamış olursun.\n• Detay sorularında metni baştan okuma; anahtar kelimeyi tara (scanning) ve sadece o cümlenin çevresini oku.",
          examples: [
            ["Scan the passage for the key term before reading the whole text.", "Tüm metni okumadan önce anahtar terimi bulmak için metni tara."],
            ["Spend no more than six minutes on a passage with four questions.", "Dört sorulu bir paragrafa altı dakikadan fazla ayırma."]
          ]
        },
        {
          h: "Tuzaklar: aşırı ifadeler ve 'doğru ama metinde yok'",
          body: "**Aşırı/mutlak kelimeler:** always, never, all, every, completely, only, entirely, impossible, certain. Akademik metinler genellikle temkinlidir (may, tend to, often, some, likely). Metin 'often' derken seçenek 'always' diyorsa büyük olasılıkla yanlıştır.\n**Doğru ama metinde yazmıyor:** Genel kültüre göre doğru olan bir seçenek, metinde dayanağı yoksa yanlıştır. Sadece metne göre cevap ver.\n**Kısmen doğru:** Seçeneğin ilk yarısı metinde vardır, ikinci yarısı yoktur veya çelişir. Seçeneği sonuna kadar oku.\n**Kelime avı tuzağı:** Metindeki kelimeleri aynen tekrarlayan seçenek seni çeker ama anlamı bozulmuştur (ör. 'the cortex sends memories back to the hippocampus' – kelimeler doğru, yön ters).\n**Çok dar ana fikir:** Ana fikir sorusunda metnin sadece bir cümlesini anlatan seçenek yanlıştır.",
          examples: [
            ["Choice overload appears to be real but far from universal.", "Seçim aşırı yüklemesi gerçek görünüyor ama evrensel olmaktan çok uzak. → 'Choice overload always occurs' seçeneği aşırı ve yanlış."],
            ["Tardigrades are not indestructible.", "Su ayıları yok edilemez değildir. → 'Tardigrades can survive any condition forever' seçeneği çelişir."],
            ["Some studies suggest that sleep may reorganise memories.", "Bazı çalışmalar uykunun anıları yeniden düzenleyebileceğini ileri sürüyor. → 'may/suggest' temkinli; 'proves' içeren seçenek aşırı."]
          ]
        }
      ],
      tips: [
        "Her seçeneğin kanıt cümlesini metinde parmağınla gösterebilmelisin; gösteremiyorsan o seçenek doğru değildir.",
        "'However, yet, nevertheless, in contrast, rather' sonrasında gelen cümle çoğunlukla yazarın asıl görüşü ve ana fikir sorusunun anahtarıdır.",
        "always, never, all, only, completely gibi mutlak kelimeler içeren seçeneklere şüpheyle yaklaş; akademik metin genellikle may, often, tend to gibi temkinli ifadeler kullanır.",
        "Gönderim sorularında zamirin yerine adayı koyup cümleyi yeniden oku: anlam ve tekil/çoğul uyumu tutuyorsa doğru cevaptır.",
        "Soru başına yaklaşık 1,5 dakika: 4 soruluk paragrafa 6 dakika. Takıldığında işaretle ve geç; okuma bölümünde zaman kaybetmek puanı en çok düşüren hatadır."
      ],
      questions: []
    }
  ]);
  D.passages = (D.passages || []).concat([
    {
      id: "rd-01", type: "reading", topic: "reading", level: 3,
      title: "Why the Sky Is Blue", field: "fizik",
      text: "For centuries, the colour of the daytime sky puzzled natural philosophers, many of whom assumed that it was caused by water vapour or dust suspended in the air. The correct explanation emerged only in the late nineteenth century, when the British physicist Lord Rayleigh demonstrated that the effect arises from the interaction between sunlight and the gas molecules themselves. Sunlight, although it appears white, is composed of a continuous spectrum of wavelengths. When this light enters the atmosphere, it encounters nitrogen and oxygen molecules that are far smaller than the wavelengths of visible light. Under these conditions, the intensity of scattered light is inversely proportional to the fourth power of the wavelength. Consequently, blue light, which has a relatively short wavelength, is scattered several times more strongly than red light and reaches our eyes from every direction of the sky. This raises an obvious question: if violet light has an even shorter wavelength, why does the sky not appear violet? Part of the answer lies in the fact that sunlight contains less violet than blue to begin with, and some violet is absorbed high in the atmosphere. More importantly, the human eye is considerably less sensitive to violet. The same principle accounts for red sunsets. When the sun is near the horizon, its light must travel through a much thicker layer of air, so most of the blue is scattered away before it arrives, leaving the longer red and orange wavelengths to dominate.",
      tr: "Yüzyıllar boyunca gündüz gökyüzünün rengi doğa filozoflarının kafasını karıştırdı; bunların çoğu, rengin havada asılı duran su buharı ya da tozdan kaynaklandığını varsaydı. Doğru açıklama ancak on dokuzuncu yüzyılın sonlarında, İngiliz fizikçi Lord Rayleigh bu etkinin güneş ışığı ile gaz moleküllerinin kendisi arasındaki etkileşimden doğduğunu gösterdiğinde ortaya çıktı. Güneş ışığı beyaz görünse de sürekli bir dalga boyu tayfından oluşur. Bu ışık atmosfere girdiğinde, görünür ışığın dalga boylarından çok daha küçük olan azot ve oksijen molekülleriyle karşılaşır. Bu koşullar altında saçılan ışığın şiddeti dalga boyunun dördüncü kuvvetiyle ters orantılıdır. Sonuç olarak, nispeten kısa dalga boyuna sahip mavi ışık, kırmızı ışıktan birkaç kat daha güçlü saçılır ve gökyüzünün her yönünden gözümüze ulaşır. Bu da açık bir soruyu gündeme getirir: Mor ışığın dalga boyu daha da kısaysa gökyüzü neden mor görünmez? Cevabın bir kısmı, güneş ışığının başlangıçta mavi ışıktan daha az mor içermesinde ve morun bir kısmının atmosferin yüksek katmanlarında soğurulmasında yatar. Daha da önemlisi, insan gözü mora karşı oldukça daha az duyarlıdır. Aynı ilke kırmızı gün batımlarını da açıklar. Güneş ufka yakınken ışığı çok daha kalın bir hava katmanından geçmek zorundadır; bu yüzden mavinin çoğu ışık gelmeden önce saçılıp gider ve geriye daha uzun dalga boylu kırmızı ve turuncu baskın kalır.",
      glossary: [["puzzle","kafasını karıştırmak, şaşırtmak"],["suspended","asılı, askıda"],["emerge","ortaya çıkmak"],["demonstrate","göstermek, kanıtlamak"],["spectrum","tayf, yelpaze"],["wavelength","dalga boyu"],["intensity","şiddet, yoğunluk"],["scatter","saçmak, dağıtmak"],["inversely proportional","ters orantılı"],["absorb","soğurmak, emmek"],["sensitive","duyarlı, hassas"],["dominate","baskın olmak, hâkim olmak"]],
      questions: [
        {
          id: "rd-01-q1", type: "reading", topic: "reading", level: 3,
          stem: "The passage is mainly concerned with ----.",
          options: [
            "the history of disagreements between Lord Rayleigh and other physicists",
            "explaining the physical mechanism that determines the colours we see in the sky",
            "proving that water vapour and dust have no influence on light at all",
            "describing in detail how the human eye perceives different wavelengths",
            "comparing the atmospheres of different planets in the solar system"
          ],
          answer: 1,
          why: "Metin baştan sona gökyüzünün neden mavi olduğunu (moleküllerin kısa dalga boylarını daha güçlü saçması), neden mor olmadığını ve gün batımının neden kırmızı olduğunu açıklıyor. Yani konu, gökyüzü renklerini belirleyen fiziksel mekanizmadır.",
          wrong: [
            "Metinde Rayleigh ile diğer fizikçiler arasında bir tartışmadan söz edilmiyor (not mentioned); sadece önceki filozofların yanlış varsayımı anılıyor.",
            "",
            "Aşırı ifade (too extreme): Metin su buharı ve tozun gökyüzü renginin asıl nedeni olmadığını söylüyor; ışık üzerinde hiç etkileri olmadığını kanıtlamıyor.",
            "Kısmen doğru ama çok dar: Gözün mora duyarlılığı tek bir cümlede, ayrıntıya girilmeden geçiyor; metnin ana konusu bu değil.",
            "Metinde başka gezegenlerin atmosferlerinden hiç söz edilmiyor (not mentioned)."
          ],
          tr: "Parça esas olarak ---- ile ilgilidir. → Gökyüzünde gördüğümüz renkleri belirleyen fiziksel mekanizmayı açıklamak.",
          keywords: [["be concerned with","ile ilgili olmak"],["mechanism","mekanizma, işleyiş"],["determine","belirlemek"]],
          tip: "Ana fikir sorusunda metnin başını, ortasını ve sonunu birlikte kapsayan seçeneği seç; tek bir cümleyi özetleyen seçenek çok dardır."
        },
        {
          id: "rd-01-q2", type: "reading", topic: "reading", level: 2,
          stem: "According to the passage, the intensity of light scattered by atmospheric molecules ----.",
          options: [
            "is exactly the same for all wavelengths of visible light",
            "increases as the wavelength of light becomes longer",
            "depends mainly on the amount of dust in the air",
            "is much greater for shorter wavelengths such as blue",
            "was first measured accurately by natural philosophers centuries ago"
          ],
          answer: 3,
          why: "Metin: 'the intensity of scattered light is inversely proportional to the fourth power of the wavelength. Consequently, blue light, which has a relatively short wavelength, is scattered several times more strongly than red light.' Dalga boyu kısaldıkça saçılma güçlenir.",
          wrong: [
            "Metinle çelişir (contradicts): Saçılma şiddeti dalga boyuna bağlıdır; mavi, kırmızıdan birkaç kat daha güçlü saçılır.",
            "Ters ilişki: 'inversely proportional' ters orantı demektir; dalga boyu uzadıkça saçılma azalır.",
            "Metinle çelişir: Rayleigh etkinin tozdan değil gaz moleküllerinin kendisinden kaynaklandığını gösterdi.",
            "",
            "Metinde yok/çelişir: Eski filozoflar yanlış varsayımlarda bulundu; doğru açıklama 19. yüzyılın sonunda geldi, ölçüm yaptıklarından söz edilmiyor."
          ],
          tr: "Parçaya göre, atmosferdeki moleküllerin saçtığı ışığın şiddeti ----. → Mavi gibi daha kısa dalga boylarında çok daha fazladır.",
          keywords: [["inversely proportional","ters orantılı"],["intensity","şiddet"],["scatter","saçmak"]],
          tip: "'According to the passage' = detay sorusu. Anahtar kelimeyi (intensity) metinde tara ve o cümlenin paraphrase'ini bul."
        },
        {
          id: "rd-01-q3", type: "reading", topic: "reading", level: 3,
          stem: "It can be inferred from the passage that the explanations offered before Rayleigh's work ----.",
          options: [
            "wrongly attributed the colour of the sky to particles in the air rather than to the gas molecules themselves",
            "were based on careful measurements of the wavelengths of sunlight",
            "correctly identified the role of nitrogen and oxygen in scattering light",
            "were accepted by Rayleigh without any significant modification",
            "could also account for the red colour of sunsets"
          ],
          answer: 0,
          why: "Metin, filozofların rengi 'water vapour or dust suspended in the air' ile açıkladığını, 'the correct explanation' ın ise Rayleigh'in 'the gas molecules themselves' ile ilgili açıklaması olduğunu söylüyor. Buradan önceki açıklamaların rengi yanlışlıkla havadaki parçacıklara bağladığı çıkar.",
          wrong: [
            "",
            "Metinde önceki açıklamaların ölçümlere dayandığına dair hiçbir bilgi yok (not mentioned).",
            "Çelişir: Azot ve oksijenin rolü Rayleigh'in açıklamasının parçasıdır; önceki açıklamalar rengi su buharı ve toza bağlıyordu.",
            "Çelişir: Rayleigh yeni ve farklı bir açıklama getirdi ('The correct explanation emerged only…'), eskileri kabul etmedi.",
            "Metinde yok: Gün batımı Rayleigh'in ilkesiyle açıklanıyor; önceki açıklamaların bunu açıklayabildiği söylenmiyor."
          ],
          tr: "Parçadan, Rayleigh'in çalışmasından önce öne sürülen açıklamaların ---- çıkarılabilir. → Gökyüzünün rengini gaz moleküllerinin kendisine değil, yanlışlıkla havadaki parçacıklara bağladığı.",
          keywords: [["attribute to","-e bağlamak, -e atfetmek"],["particle","parçacık"],["assume","varsaymak"]],
          tip: "Çıkarım sorusunda 'many assumed…' ile 'the correct explanation…' gibi karşıtlıkları birleştir: metin açıkça 'yanlıştı' demese bile bu karşıtlık onu kanıtlar."
        },
        {
          id: "rd-01-q4", type: "reading", topic: "reading", level: 2,
          stem: "In the sentence 'This raises an obvious question', the word 'This' refers to the fact that ----.",
          options: [
            "the colour of the daytime sky puzzled natural philosophers",
            "sunlight appears white although it contains many wavelengths",
            "the atmosphere is composed mainly of nitrogen and oxygen",
            "some violet light is absorbed high in the atmosphere",
            "shorter wavelengths are scattered more strongly, which makes the sky look blue"
          ],
          answer: 4,
          why: "'This' hemen önceki cümleye döner: kısa dalga boylu mavinin daha güçlü saçıldığı. Soru da tam bunun üzerine kurulur: 'Mor daha da kısaysa neden gökyüzü mor değil?' Yani soru, 'kısa dalga boyu = daha çok saçılma' fikrinden doğuyor.",
          wrong: [
            "Bu bilgi metnin ilk cümlesinde; 'This' ile arasında birçok cümle var ve mor ışık sorusunu doğuran fikir bu değil.",
            "Beyaz ışığın tayftan oluşması arka plan bilgisi; mor ışıkla ilgili soruyu doğrudan doğuran fikir değil.",
            "Azot ve oksijen yalnızca saçılmanın gerçekleştiği ortam olarak geçiyor; soruyu doğuran şey moleküllerin varlığı değil, kısa dalga boylarının daha çok saçılması.",
            "Bu bilgi 'This' cümlesinden SONRA, sorunun cevabının bir parçası olarak geliyor; gönderim geriye doğru yapılır.",
            ""
          ],
          tr: "'This raises an obvious question' cümlesindeki 'This' sözcüğü ---- gerçeğine gönderme yapar. → Daha kısa dalga boylarının daha güçlü saçıldığı ve bunun gökyüzünü mavi gösterdiği.",
          keywords: [["raise a question","soru doğurmak, gündeme getirmek"],["obvious","açık, belirgin"],["refer to","göndermek, atıfta bulunmak"]],
          tip: "'This/such' çoğu zaman hemen önceki cümlenin TAMAMINA, yani bir fikre gönderme yapar. Sonra gelen bilgiye gönderme yapmaz."
        }
      ]
    },
    {
      id: "rd-02", type: "reading", topic: "reading", level: 2,
      title: "Computing at the Edge", field: "teknoloji",
      text: "Over the past decade, most digital services have relied on cloud computing, in which data collected by devices is sent to large, centralised data centres for processing. While this model offers enormous storage capacity and flexibility, it has a significant drawback: the time required for data to travel to a distant server and back, known as latency. For many everyday tasks, such as streaming a film, a delay of a fraction of a second hardly matters. For applications such as autonomous vehicles or remote surgery, however, even a brief delay could have serious consequences. Edge computing has been developed to address this problem. Rather than transmitting all information to a central facility, edge systems process data close to where it is generated, for instance on a local server in a factory or on the device itself. Only the results, or the data that genuinely require further analysis, are forwarded to the cloud. In addition to reducing latency, this approach lowers the amount of bandwidth consumed and may improve privacy, because sensitive information does not need to leave the premises. Nevertheless, edge computing is not a complete substitute for the cloud. Local devices have limited processing power, and managing thousands of distributed units creates new security and maintenance challenges. For this reason, most experts envisage a hybrid future in which time-critical processing takes place at the edge, while large-scale storage and complex analysis remain in centralised data centres.",
      tr: "Son on yılda dijital hizmetlerin çoğu, cihazların topladığı verilerin işlenmek üzere büyük, merkezî veri merkezlerine gönderildiği bulut bilişime dayandı. Bu model muazzam depolama kapasitesi ve esneklik sunsa da önemli bir sakıncası vardır: Verinin uzaktaki bir sunucuya gidip geri gelmesi için gereken ve gecikme (latency) olarak bilinen süre. Film izlemek gibi pek çok gündelik iş için saniyenin küçük bir kesri kadar gecikmenin neredeyse hiç önemi yoktur. Ancak sürücüsüz araçlar ya da uzaktan cerrahi gibi uygulamalarda kısa bir gecikme bile ciddi sonuçlar doğurabilir. Uç bilişim bu sorunu çözmek için geliştirilmiştir. Uç sistemler tüm bilgiyi merkezî bir tesise iletmek yerine veriyi üretildiği yere yakın bir yerde, örneğin bir fabrikadaki yerel sunucuda ya da cihazın kendisinde işler. Buluta yalnızca sonuçlar ya da gerçekten daha fazla analiz gerektiren veriler iletilir. Bu yaklaşım gecikmeyi azaltmanın yanı sıra kullanılan bant genişliğini de düşürür ve hassas bilgilerin tesisin dışına çıkması gerekmediği için gizliliği artırabilir. Bununla birlikte uç bilişim, bulutun tam bir ikamesi değildir. Yerel cihazların işlem gücü sınırlıdır ve binlerce dağınık birimi yönetmek yeni güvenlik ve bakım sorunları yaratır. Bu nedenle uzmanların çoğu, zaman açısından kritik işlemlerin uçta yapıldığı, büyük ölçekli depolama ve karmaşık analizin ise merkezî veri merkezlerinde kaldığı karma bir gelecek öngörmektedir.",
      glossary: [["rely on","-e dayanmak, güvenmek"],["centralised","merkezî"],["drawback","sakınca, dezavantaj"],["latency","gecikme süresi"],["autonomous","otonom, sürücüsüz"],["address (a problem)","(bir sorunu) ele almak, çözmek"],["transmit","iletmek"],["bandwidth","bant genişliği"],["premises","tesis, bina ve arazisi"],["substitute","ikame, yerine geçen şey"],["distributed","dağıtık, dağınık"],["envisage","öngörmek, tasavvur etmek"]],
      questions: [
        {
          id: "rd-02-q1", type: "reading", topic: "reading", level: 2,
          stem: "Which of the following best expresses the main idea of the passage?",
          options: [
            "Cloud computing has become obsolete because of its high latency.",
            "Autonomous vehicles cannot function without remote surgery technologies.",
            "Edge computing reduces delays by processing data locally, but it is likely to complement rather than replace the cloud.",
            "Centralised data centres are the main cause of privacy problems on the internet.",
            "Streaming services require the fastest network connections available."
          ],
          answer: 2,
          why: "Metin uç bilişimin gecikmeyi azaltmak için veriyi yerelde işlediğini anlatıyor, ardından 'Nevertheless, edge computing is not a complete substitute for the cloud' diyerek karma (hybrid) bir gelecek öngörüyor. Doğru seçenek metnin iki yarısını birlikte özetler.",
          wrong: [
            "Aşırı ve çelişkili: Metin bulutun 'obsolete' (modası geçmiş) olduğunu söylemiyor; aksine depolama ve karmaşık analiz için bulutta kalınacağını belirtiyor.",
            "Anlamsız bağlantı: Sürücüsüz araçlar ve uzaktan cerrahi yalnızca iki ayrı örnek; biri diğerine bağlı değil.",
            "",
            "Metinde yok: Gizlilik yalnızca uç bilişimin olası bir yararı olarak geçiyor; veri merkezlerinin gizlilik sorunlarının ana nedeni olduğu söylenmiyor.",
            "Çelişir: Metin film izlerken kısa gecikmenin 'hardly matters' (neredeyse önemsiz) olduğunu söylüyor."
          ],
          tr: "Aşağıdakilerden hangisi parçanın ana fikrini en iyi ifade eder? → Uç bilişim veriyi yerelde işleyerek gecikmeleri azaltır, ancak muhtemelen bulutun yerini almak yerine onu tamamlayacaktır.",
          keywords: [["complement","tamamlamak"],["replace","yerini almak"],["obsolete","modası geçmiş, kullanılmaz"]],
          tip: "'Nevertheless/However' ile başlayan dönüş cümlesi ana fikrin ikinci yarısıdır. Ana fikir seçeneği hem avantajı hem sınırlamayı içermelidir."
        },
        {
          id: "rd-02-q2", type: "reading", topic: "reading", level: 2,
          stem: "According to the passage, one advantage of edge computing apart from lower latency is that ----.",
          options: [
            "it can reduce the amount of bandwidth that is used",
            "local devices have almost unlimited processing power",
            "it removes all security risks associated with data",
            "it makes large data centres cheaper to build",
            "it allows films to be streamed without any delay"
          ],
          answer: 0,
          why: "Metin: 'In addition to reducing latency, this approach lowers the amount of bandwidth consumed and may improve privacy.' 'lowers the amount of bandwidth consumed' = 'reduce the amount of bandwidth used'.",
          wrong: [
            "",
            "Çelişir: 'Local devices have limited processing power' — yerel cihazların gücü sınırlıdır.",
            "Çelişir ve aşırı: Metin dağınık birimlerin 'new security … challenges' yarattığını söylüyor.",
            "Metinde yok: Veri merkezlerinin inşa maliyetinden hiç söz edilmiyor.",
            "Metinde yok: Film izleme yalnızca gecikmenin önemsiz olduğu bir örnek; uç bilişimin bunu gecikmesiz yaptığı söylenmiyor."
          ],
          tr: "Parçaya göre, uç bilişimin düşük gecikme dışındaki bir avantajı ----. → Kullanılan bant genişliği miktarını azaltabilmesidir.",
          keywords: [["in addition to","-e ek olarak"],["consume","tüketmek"],["advantage","avantaj"]],
          tip: "'In addition to X, Y' yapısında soru 'X dışında' diye soruyorsa cevap Y'dir. Paraphrase'e dikkat: consumed = used, lowers = reduces."
        },
        {
          id: "rd-02-q3", type: "reading", topic: "reading", level: 2,
          stem: "It can be inferred from the passage that edge computing is especially valuable for applications in which ----.",
          options: [
            "very large amounts of data need to be stored permanently",
            "a short delay makes little practical difference",
            "devices have no capacity to process information",
            "all data must be shared with distant servers",
            "decisions must be made almost instantly"
          ],
          answer: 4,
          why: "Metin, kısa bir gecikmenin bile ciddi sonuç doğurabileceği sürücüsüz araç ve uzaktan cerrahi örneklerini verip 'Edge computing has been developed to address this problem' diyor; sonda da 'time-critical processing takes place at the edge' ifadesi var. Demek ki uç bilişim anlık karar gereken uygulamalarda değerlidir.",
          wrong: [
            "Çelişir: 'large-scale storage … remain in centralised data centres' — büyük depolama bulutun işidir.",
            "Çelişir: Gecikmenin önemsiz olduğu işler (film izleme) için uç bilişime özel bir ihtiyaç yok.",
            "Çelişir: Uç bilişim veriyi cihazda veya yerel sunucuda işler; işlem kapasitesi olmayan cihazda bu yapılamaz.",
            "Çelişir: Uç bilişimde verinin tamamı değil, yalnızca sonuçlar ya da gerekli veriler buluta gönderilir.",
            ""
          ],
          tr: "Parçadan, uç bilişimin özellikle ---- uygulamalarda değerli olduğu çıkarılabilir. → Kararların neredeyse anında verilmesi gereken.",
          keywords: [["time-critical","zaman açısından kritik"],["instantly","anında"],["valuable","değerli"]],
          tip: "Çıkarım sorularında metindeki örneklerden genelleme yap: sürücüsüz araç + uzaktan cerrahi → ortak nokta 'anlık tepki gereksinimi'."
        },
        {
          id: "rd-02-q4", type: "reading", topic: "reading", level: 2,
          stem: "The word 'envisage' in the last sentence is closest in meaning to ----.",
          options: ["reject", "foresee", "criticise", "postpone", "measure"],
          answer: 1,
          why: "'most experts envisage a hybrid future' = uzmanlar karma bir gelecek öngörüyor/tasavvur ediyor. 'Foresee' (önceden görmek, öngörmek) aynı anlamı taşır; cümle geleceği tahmin etmekten söz ediyor.",
          wrong: [
            "'Reject' (reddetmek) zıt anlamlıdır; uzmanlar karma geleceği reddetmiyor, bekliyor.",
            "",
            "'Criticise' (eleştirmek) cümlenin olumlu-tarafsız tahmin anlamına uymaz.",
            "'Postpone' (ertelemek) bir geleceği 'ertelemek' bağlamda anlamsızdır.",
            "'Measure' (ölçmek) bir geleceği ölçmek anlamsızdır; cümle bir beklentiyi anlatıyor."
          ],
          tr: "Son cümledeki 'envisage' sözcüğü anlamca ---- sözcüğüne en yakındır. → foresee (öngörmek).",
          keywords: [["envisage","öngörmek, tasavvur etmek"],["foresee","önceden görmek"],["hybrid","karma"]],
          tip: "Bağlamda kelime sorusunda seçeneği kelimenin yerine koyup cümleyi oku: 'most experts foresee a hybrid future' anlamı korunuyor mu?"
        }
      ]
    },
    {
      id: "rd-03", type: "reading", topic: "reading", level: 2,
      title: "How Sleep Builds Memory", field: "sağlık",
      text: "It has long been known that people who are deprived of sleep perform poorly on tests of attention, but research over the last few decades has revealed that sleep also plays an active role in forming long-term memories. During the day, new information is stored temporarily in the hippocampus, a small structure deep within the brain. While we sleep, particularly during the stage known as slow-wave sleep, this information appears to be replayed and gradually transferred to the cortex, where it can be preserved for much longer periods. In one frequently cited type of experiment, participants learn a list of word pairs in the evening and are tested the following morning. Those who have slept normally typically recall significantly more pairs than those who have been kept awake, even when the sleep-deprived group is allowed to rest before the test. Sleep does not merely protect memories, however; it may also reorganise them. Some studies suggest that after a night's sleep, people are more likely to discover hidden rules in a problem they practised the previous day. These findings have practical implications, especially for students. Staying up all night before an examination may provide extra hours for revision, but it is likely to reduce the amount of material that is actually retained. Accordingly, many sleep researchers recommend spreading study sessions over several days and protecting regular, sufficient sleep, rather than relying on last-minute cramming.",
      tr: "Uykusuz bırakılan insanların dikkat testlerinde kötü performans gösterdiği uzun zamandır bilinmektedir; ancak son birkaç on yıldaki araştırmalar, uykunun uzun süreli anıların oluşumunda da etkin bir rol oynadığını ortaya koymuştur. Gün içinde yeni bilgiler, beynin derinlerinde yer alan küçük bir yapı olan hipokampusta geçici olarak depolanır. Biz uyurken, özellikle yavaş dalga uykusu olarak bilinen evrede, bu bilgiler yeniden oynatılıyor ve çok daha uzun süre korunabileceği kortekse yavaş yavaş aktarılıyor gibi görünmektedir. Sıkça alıntılanan bir deney türünde katılımcılar akşam bir kelime çifti listesi öğrenir ve ertesi sabah test edilir. Normal uyuyanlar, uykusuz kalan grubun testten önce dinlenmesine izin verildiğinde bile, uyanık tutulanlara göre genellikle önemli ölçüde daha fazla çifti hatırlar. Ancak uyku anıları yalnızca korumakla kalmaz; onları yeniden düzenleyebilir de. Bazı çalışmalar, bir gece uykusunun ardından insanların önceki gün çalıştıkları bir problemdeki gizli kuralları keşfetme olasılığının daha yüksek olduğunu ileri sürmektedir. Bu bulguların özellikle öğrenciler için pratik sonuçları vardır. Bir sınavdan önce bütün gece uyanık kalmak tekrar için fazladan saat sağlayabilir, ancak gerçekte akılda kalan bilgi miktarını büyük olasılıkla azaltır. Bu nedenle pek çok uyku araştırmacısı, son dakika yoğun çalışmasına güvenmek yerine çalışma oturumlarını birkaç güne yaymayı ve düzenli, yeterli uykuyu korumayı önermektedir.",
      glossary: [["deprive of","-den yoksun bırakmak"],["reveal","ortaya koymak"],["temporarily","geçici olarak"],["transfer","aktarmak"],["preserve","korumak, saklamak"],["cite","alıntılamak, atıfta bulunmak"],["recall","hatırlamak"],["merely","yalnızca, sadece"],["implication","sonuç, çıkarım, etki"],["retain","akılda tutmak, korumak"],["sufficient","yeterli"],["cramming","son dakika ezber çalışması"]],
      questions: [
        {
          id: "rd-03-q1", type: "reading", topic: "reading", level: 2,
          stem: "The passage mainly focuses on ----.",
          options: [
            "the anatomical structure of the hippocampus",
            "the causes of sleep disorders among university students",
            "methods of improving attention during the daytime",
            "the contribution of sleep to the formation and reorganisation of memories",
            "the dangers of resting before an examination"
          ],
          answer: 3,
          why: "İlk cümle 'sleep also plays an active role in forming long-term memories' diyerek konuyu belirliyor; metin sonra aktarım sürecini, kelime çifti deneyini, 'it may also reorganise them' bulgusunu ve öğrencilere yönelik sonucu anlatıyor. Hepsi uykunun bellek oluşumuna ve yeniden düzenlenmesine katkısıyla ilgili.",
          wrong: [
            "Çok dar: Hipokampus yalnızca bilginin geçici depolandığı yer olarak bir cümlede tanıtılıyor; yapısı anlatılmıyor.",
            "Metinde yok: Uyku bozukluklarından ve nedenlerinden söz edilmiyor.",
            "Kısmen/çok dar: Dikkat yalnızca ilk cümlede bilinen bir gerçek olarak geçiyor; metin dikkati geliştirme yöntemleri sunmuyor.",
            "",
            "Çelişir: Metin dinlenmenin tehlikeli olduğunu söylemiyor; aksine yeterli uykuyu öneriyor."
          ],
          tr: "Parça esas olarak ---- üzerinde durmaktadır. → Uykunun anıların oluşumuna ve yeniden düzenlenmesine katkısı.",
          keywords: [["contribution","katkı"],["formation","oluşum"],["reorganisation","yeniden düzenleme"]],
          tip: "İlk cümlede 'but' sonrası gelen bilgi ('sleep also plays an active role…') genellikle metnin asıl konusudur."
        },
        {
          id: "rd-03-q2", type: "reading", topic: "reading", level: 2,
          stem: "According to the passage, during slow-wave sleep ----.",
          options: [
            "the hippocampus stores all new information permanently",
            "newly acquired information seems to be replayed and moved to the cortex",
            "people are unable to form any new memories",
            "the cortex sends memories back to the hippocampus",
            "attention improves more than memory does"
          ],
          answer: 1,
          why: "Metin: 'particularly during the stage known as slow-wave sleep, this information appears to be replayed and gradually transferred to the cortex.' 'appears to' = 'seems to', 'transferred' = 'moved'.",
          wrong: [
            "Çelişir: Hipokampusta depolama 'temporarily' (geçici) yapılır; kalıcı saklama kortekste olur.",
            "",
            "Metinde yok: Yavaş dalga uykusunda yeni anı oluşturulamadığı söylenmiyor; aksine anıların pekiştiği anlatılıyor.",
            "Yön ters (contradicts): Bilgi hipokampustan kortekse aktarılır, tersi değil. Kelimeler metinden alınmış ama anlam bozulmuş.",
            "Metinde yok: Yavaş dalga uykusunda dikkat ile belleğin karşılaştırılması yapılmıyor."
          ],
          tr: "Parçaya göre, yavaş dalga uykusu sırasında ----. → Yeni edinilen bilgiler yeniden oynatılıp kortekse aktarılıyor gibi görünmektedir.",
          keywords: [["slow-wave sleep","yavaş dalga uykusu"],["replay","yeniden oynatmak"],["acquire","edinmek"]],
          tip: "Metindeki kelimeleri aynen tekrar eden ama yönü/ilişkiyi değiştiren seçeneklere ('the cortex sends memories back to the hippocampus' gibi) dikkat: 'kelime avı' tuzağıdır."
        },
        {
          id: "rd-03-q3", type: "reading", topic: "reading", level: 2,
          stem: "It can be inferred from the passage that a student who sleeps well after studying ----.",
          options: [
            "will never need to revise the material again",
            "will certainly discover every hidden rule in a problem",
            "is likely to remember more of what was studied than one who stays awake all night",
            "will have weaker attention the following morning",
            "should avoid spreading study sessions over several days"
          ],
          answer: 2,
          why: "Deneyde normal uyuyanlar 'recall significantly more pairs than those who have been kept awake'; ayrıca gece uyumamanın 'is likely to reduce the amount of material that is actually retained' olduğu söyleniyor. Buradan iyi uyuyan öğrencinin daha fazla hatırlama olasılığının yüksek olduğu çıkar.",
          wrong: [
            "Aşırı ifade (too extreme): 'never need to revise' metinde dayanağı yok; araştırmacılar çalışmayı birkaç güne yaymayı öneriyor.",
            "Aşırı ifade: Metin yalnızca gizli kuralları keşfetme olasılığının 'more likely' olduğunu söylüyor; 'certainly … every' aşırıdır.",
            "",
            "Metinde dayanağı yok: Metne göre dikkati bozan şey uykusuzluktur; iyi uyuyan öğrencinin dikkatinin zayıflayacağı söylenmiyor.",
            "Çelişir: Araştırmacılar 'spreading study sessions over several days' önermektedir."
          ],
          tr: "Parçadan, çalıştıktan sonra iyi uyuyan bir öğrencinin ---- çıkarılabilir. → Bütün gece uyanık kalan birine göre çalıştıklarından daha fazlasını hatırlama olasılığının yüksek olduğu.",
          keywords: [["likely","muhtemel"],["stay awake","uyanık kalmak"],["revise","tekrar etmek, gözden geçirmek"]],
          tip: "Doğru çıkarım seçenekleri çoğunlukla 'likely, may, tend to' gibi temkinli kelimeler içerir; 'never, certainly, every' içerenler genellikle aşırıdır."
        },
        {
          id: "rd-03-q4", type: "reading", topic: "reading", level: 2,
          stem: "The word 'Accordingly' in the last sentence is closest in meaning to ----.",
          options: ["Therefore", "However", "Similarly", "Nevertheless", "Meanwhile"],
          answer: 0,
          why: "Önceki cümle bir neden veriyor (gece uyanık kalmak akılda kalanı azaltır); 'Accordingly' bu nedenin sonucunu (araştırmacıların önerisini) bağlar. Sonuç bildiren 'Therefore' (bu nedenle) aynı işlevdedir.",
          wrong: [
            "",
            "'However' karşıtlık bildirir; öneri önceki cümleyle çelişmiyor, ondan çıkıyor.",
            "'Similarly' benzerlik bildirir; burada benzer ikinci bir örnek değil, bir sonuç var.",
            "'Nevertheless' (yine de) beklenmedik zıtlık bildirir; anlamı tersine çevirir.",
            "'Meanwhile' (bu arada) eş zamanlılık bildirir; neden-sonuç ilişkisini kurmaz."
          ],
          tr: "Son cümledeki 'Accordingly' sözcüğü anlamca ---- sözcüğüne en yakındır. → Therefore (bu nedenle).",
          keywords: [["accordingly","bu nedenle, buna göre"],["therefore","bu yüzden"],["recommend","önermek"]],
          tip: "Bağlaç sorusunda iki cümle arasındaki ilişkiyi belirle: neden→sonuç (therefore, thus, accordingly, consequently), zıtlık (however, nevertheless), ekleme (moreover, furthermore)."
        }
      ]
    },
    {
      id: "rd-04", type: "reading", topic: "reading", level: 2,
      title: "The Promise and Limits of Green Hydrogen", field: "enerji",
      text: "Hydrogen is often described as the fuel of the future because, when it is used in a fuel cell, the only by-product is water. However, the environmental benefit of hydrogen depends entirely on how it is produced. At present, the vast majority of hydrogen is manufactured from natural gas in a process that releases large quantities of carbon dioxide. So-called green hydrogen, by contrast, is produced through electrolysis, in which an electric current splits water into hydrogen and oxygen. If the electricity comes from renewable sources such as wind or solar power, the entire process can be almost free of emissions. Green hydrogen is particularly attractive for sectors that are difficult to electrify directly, including steel manufacturing, long-distance shipping and the production of fertilisers. It could also serve as a means of storing surplus renewable electricity, which might otherwise be wasted on windy or sunny days when supply exceeds demand. Despite these advantages, several obstacles remain. Electrolysis is still considerably more expensive than conventional production, and a substantial share of the original energy is lost when electricity is converted into hydrogen and back again. Furthermore, hydrogen is difficult to transport because it is extremely light and must be compressed or cooled to very low temperatures. Such limitations do not mean that green hydrogen should be dismissed; rather, they suggest that it should be used selectively, in applications where cheaper and more efficient alternatives, such as batteries or direct electrification, are not available.",
      tr: "Hidrojen sıklıkla geleceğin yakıtı olarak tanımlanır, çünkü bir yakıt hücresinde kullanıldığında tek yan ürünü sudur. Ancak hidrojenin çevresel yararı tamamen nasıl üretildiğine bağlıdır. Şu anda hidrojenin büyük çoğunluğu, büyük miktarda karbondioksit salan bir süreçle doğal gazdan üretilmektedir. Buna karşılık yeşil hidrojen olarak adlandırılan hidrojen, bir elektrik akımının suyu hidrojen ve oksijene ayırdığı elektroliz yoluyla üretilir. Elektrik rüzgâr ya da güneş enerjisi gibi yenilenebilir kaynaklardan geliyorsa sürecin tamamı neredeyse emisyonsuz olabilir. Yeşil hidrojen özellikle çelik üretimi, uzun mesafeli deniz taşımacılığı ve gübre üretimi gibi doğrudan elektriğe geçirilmesi zor sektörler için caziptir. Ayrıca arzın talebi aştığı rüzgârlı ya da güneşli günlerde aksi hâlde boşa gidebilecek fazla yenilenebilir elektriği depolamanın bir aracı olarak da hizmet edebilir. Bu avantajlara rağmen birkaç engel varlığını sürdürmektedir. Elektroliz hâlâ geleneksel üretimden oldukça pahalıdır ve elektrik hidrojene, sonra tekrar elektriğe dönüştürülürken başlangıçtaki enerjinin önemli bir kısmı kaybolur. Dahası, hidrojen son derece hafif olduğu ve sıkıştırılması ya da çok düşük sıcaklıklara soğutulması gerektiği için taşınması zordur. Bu tür sınırlamalar yeşil hidrojenin göz ardı edilmesi gerektiği anlamına gelmez; aksine, piller ya da doğrudan elektrifikasyon gibi daha ucuz ve verimli alternatiflerin bulunmadığı uygulamalarda seçici olarak kullanılması gerektiğini düşündürür.",
      glossary: [["by-product","yan ürün"],["manufacture","üretmek, imal etmek"],["release","salmak, açığa çıkarmak"],["electrolysis","elektroliz"],["renewable","yenilenebilir"],["emission","salım, emisyon"],["surplus","fazla, artık"],["exceed","aşmak"],["obstacle","engel"],["substantial","önemli, kayda değer"],["dismiss","göz ardı etmek, reddetmek"],["selectively","seçici biçimde"]],
      questions: [
        {
          id: "rd-04-q1", type: "reading", topic: "reading", level: 2,
          stem: "The passage is mainly about ----.",
          options: [
            "the potential and the limitations of producing hydrogen with renewable electricity",
            "why natural gas remains the cleanest source of hydrogen",
            "the technical design of modern fuel cells",
            "the replacement of batteries by hydrogen in all vehicles",
            "the history of electrolysis as a laboratory technique"
          ],
          answer: 0,
          why: "Metnin ilk yarısı yeşil hidrojenin avantajlarını (emisyonsuz üretim, zor sektörler, enerji depolama), 'Despite these advantages, several obstacles remain' sonrası ise engellerini (maliyet, enerji kaybı, taşıma) anlatıyor. Doğru seçenek iki yarıyı birlikte kapsar.",
          wrong: [
            "",
            "Çelişir: Doğal gazdan üretim 'releases large quantities of carbon dioxide'; temiz kaynak olarak sunulmuyor.",
            "Metinde yok: Yakıt hücresi yalnızca bir kez anılıyor; tasarımı anlatılmıyor.",
            "Çelişir ve aşırı: Yazar hidrojenin piller gibi daha verimli alternatiflerin olmadığı yerlerde kullanılmasını öneriyor; pillerin her yerde yerini alacağını söylemiyor.",
            "Metinde yok: Elektrolizin tarihinden söz edilmiyor; yalnızca ne olduğu bir cümlede açıklanıyor."
          ],
          tr: "Parça esas olarak ---- hakkındadır. → Yenilenebilir elektrikle hidrojen üretiminin potansiyeli ve sınırlamaları.",
          keywords: [["potential","potansiyel"],["limitation","sınırlama"],["renewable electricity","yenilenebilir elektrik"]],
          tip: "Metin 'Despite these advantages…' ile ikiye bölünüyorsa ana fikir seçeneği hem avantajları hem dezavantajları içermelidir."
        },
        {
          id: "rd-04-q2", type: "reading", topic: "reading", level: 2,
          stem: "According to the passage, most of the hydrogen produced today ----.",
          options: [
            "comes from the electrolysis of sea water",
            "is used to store surplus solar power",
            "is generated without any carbon emissions",
            "is transported in liquid form across oceans",
            "is made from natural gas in a process that releases a lot of carbon dioxide"
          ],
          answer: 4,
          why: "Metin: 'At present, the vast majority of hydrogen is manufactured from natural gas in a process that releases large quantities of carbon dioxide.' 'At present' = 'today', 'the vast majority' = 'most'.",
          wrong: [
            "Çelişir: Elektroliz yeşil hidrojenin üretim yöntemidir ve 'by contrast' ile çoğunluktan ayrılıyor; deniz suyundan da söz edilmiyor.",
            "Metinde yok: Depolama yeşil hidrojenin olası bir kullanımı ('could also serve'); bugünkü hidrojenin çoğunun bu amaçla kullanıldığı söylenmiyor.",
            "Çelişir: Bugünkü üretim büyük miktarda karbondioksit salıyor.",
            "Metinde yok: Hidrojenin taşınmasının zor olduğu söyleniyor ama okyanuslar boyunca sıvı hâlde taşındığına dair bilgi yok.",
            ""
          ],
          tr: "Parçaya göre, bugün üretilen hidrojenin çoğu ----. → Çok miktarda karbondioksit salan bir süreçle doğal gazdan üretilmektedir.",
          keywords: [["the vast majority","büyük çoğunluk"],["at present","şu anda"],["carbon dioxide","karbondioksit"]],
          tip: "Detay sorusunda soru kökündeki zaman ifadesi (today) metindeki eş anlamlısını (at present) bulmanı sağlar."
        },
        {
          id: "rd-04-q3", type: "reading", topic: "reading", level: 2,
          stem: "It can be inferred from the passage that green hydrogen would be a poor choice when ----.",
          options: [
            "steel must be produced with fewer emissions",
            "renewable electricity production exceeds demand",
            "cargo ships must travel very long distances",
            "a task can be performed more cheaply and efficiently by using electricity directly",
            "fertilisers are manufactured on a large scale"
          ],
          answer: 3,
          why: "Son cümle yeşil hidrojenin 'in applications where cheaper and more efficient alternatives, such as batteries or direct electrification, are not available' kullanılması gerektiğini söylüyor. Demek ki doğrudan elektrik kullanımı daha ucuz ve verimliyse hidrojen kötü bir seçimdir.",
          wrong: [
            "Çelişir: Çelik üretimi yeşil hidrojenin 'particularly attractive' olduğu sektörler arasında sayılıyor.",
            "Çelişir: Arzın talebi aştığı durumlarda fazla elektriği depolamak hidrojenin bir avantajı olarak gösteriliyor.",
            "Çelişir: Uzun mesafeli deniz taşımacılığı uygun sektörler arasında.",
            "",
            "Çelişir: Gübre üretimi de yeşil hidrojenin cazip olduğu alanlardan biri."
          ],
          tr: "Parçadan, yeşil hidrojenin ---- kötü bir seçim olacağı çıkarılabilir. → Bir iş doğrudan elektrik kullanılarak daha ucuz ve verimli yapılabildiğinde.",
          keywords: [["poor choice","kötü seçim"],["direct electrification","doğrudan elektrifikasyon"],["efficient","verimli"]],
          tip: "'Should be used selectively, where X is not available' cümlesi tersinden okunabilir: X mevcutsa kullanılmamalı. Çıkarım sorularında bu tür ters çevirmeler sık sorulur."
        },
        {
          id: "rd-04-q4", type: "reading", topic: "reading", level: 2,
          stem: "The author's attitude towards green hydrogen can best be described as ----.",
          options: ["enthusiastic and uncritical", "completely dismissive", "cautiously supportive", "entirely indifferent", "openly hostile"],
          answer: 2,
          why: "Yazar avantajları kabul ediyor, engelleri açıkça sıralıyor ve sonunda 'Such limitations do not mean that green hydrogen should be dismissed; rather, … it should be used selectively' diyor. Bu, temkinli bir destektir.",
          wrong: [
            "Yazar maliyet, enerji kaybı ve taşıma sorunlarını vurguladığı için eleştirisiz bir coşku söz konusu değil.",
            "Çelişir: Yazar açıkça 'should not be dismissed' (göz ardı edilmemeli) diyor.",
            "",
            "Yazar kayıtsız değil; hidrojenin nerede kullanılması gerektiği konusunda net bir görüş bildiriyor.",
            "Düşmanca bir tutum yok; yazar avantajları da kabul ediyor ve seçici kullanımı destekliyor."
          ],
          tr: "Yazarın yeşil hidrojene yönelik tutumu en iyi ---- olarak tanımlanabilir. → temkinli biçimde destekleyici.",
          keywords: [["attitude","tutum"],["cautiously","temkinli biçimde"],["dismissive","küçümseyen, reddeden"]],
          tip: "Tutum sorusunda son cümleye ve 'should, rather, do not mean' gibi değerlendirme ifadelerine bak. Akademik yazarlar nadiren uç (tamamen olumlu/olumsuz) tutum alır."
        }
      ]
    },
    {
      id: "rd-05", type: "reading", topic: "reading", level: 2,
      title: "Mangroves: Guardians of the Coast", field: "çevre",
      text: "Mangroves are salt-tolerant trees that grow along tropical and subtropical coastlines, where land meets sea. For a long time, they were regarded as unproductive swamps, and large areas were cleared to make room for shrimp farms, ports and tourist resorts. Scientists now recognise, however, that mangrove forests provide a remarkable range of services. Their dense, tangled roots slow down incoming waves and trap sediment, which helps to protect coastal communities from storms and erosion. The same roots create sheltered nurseries in which many species of fish and shellfish spend the early stages of their lives, so the health of local fisheries often depends on nearby mangroves. In addition, these forests are exceptionally effective at storing carbon. Because their waterlogged soils contain little oxygen, dead plant material decomposes very slowly, allowing carbon to accumulate in the ground for centuries. Per hectare, mangroves can store several times more carbon than many tropical forests on land. When they are destroyed, this stored carbon may be released into the atmosphere. Encouragingly, restoration projects in several countries have shown that mangroves can recover if the natural flow of tidal water is re-established. Yet planting alone is not always successful; in some projects, seedlings were placed in locations where they could not survive, and most of them died within a few years. Experts therefore stress that restoration must be based on a careful understanding of local hydrology.",
      tr: "Mangrovlar, karanın denizle buluştuğu tropik ve subtropik kıyılar boyunca yetişen, tuza dayanıklı ağaçlardır. Uzun süre verimsiz bataklıklar olarak görüldüler ve karides çiftliklerine, limanlara ve tatil tesislerine yer açmak için geniş alanları temizlendi. Ancak bilim insanları artık mangrov ormanlarının dikkate değer çeşitlilikte hizmet sağladığını kabul etmektedir. Sık ve iç içe geçmiş kökleri gelen dalgaları yavaşlatır ve tortuyu tutar; bu da kıyı topluluklarını fırtınalardan ve erozyondan korumaya yardımcı olur. Aynı kökler, birçok balık ve kabuklu deniz canlısı türünün yaşamlarının ilk evrelerini geçirdiği korunaklı yuvalar oluşturur; bu yüzden yerel balıkçılığın sağlığı çoğu zaman yakındaki mangrovlara bağlıdır. Buna ek olarak, bu ormanlar karbon depolamada son derece etkilidir. Su doygun toprakları az oksijen içerdiğinden ölü bitki materyali çok yavaş ayrışır ve karbonun yüzyıllarca toprakta birikmesine olanak tanır. Hektar başına mangrovlar, karadaki pek çok tropik ormandan birkaç kat daha fazla karbon depolayabilir. Yok edildiklerinde bu depolanmış karbon atmosfere salınabilir. Umut verici bir şekilde, birçok ülkedeki restorasyon projeleri, gelgit suyunun doğal akışı yeniden sağlanırsa mangrovların toparlanabileceğini göstermiştir. Yine de yalnızca dikim yapmak her zaman başarılı olmaz; bazı projelerde fideler yaşayamayacakları yerlere dikilmiş ve çoğu birkaç yıl içinde ölmüştür. Bu nedenle uzmanlar, restorasyonun yerel hidrolojinin dikkatli bir şekilde anlaşılmasına dayanması gerektiğini vurgulamaktadır.",
      glossary: [["salt-tolerant","tuza dayanıklı"],["regard as","olarak görmek"],["swamp","bataklık"],["tangled","iç içe geçmiş, karmakarışık"],["sediment","tortu, çökelti"],["erosion","aşınma, erozyon"],["waterlogged","suya doymuş"],["decompose","ayrışmak, çürümek"],["accumulate","birikmek"],["restoration","restorasyon, eski hâline getirme"],["tidal","gelgitle ilgili"],["seedling","fide"]],
      questions: [
        {
          id: "rd-05-q1", type: "reading", topic: "reading", level: 2,
          stem: "Which of the following would be the most suitable title for the passage?",
          options: [
            "Shrimp Farming as a Source of Coastal Income",
            "Why Mangrove Restoration Always Fails",
            "The Decomposition of Plant Material in Tropical Forests",
            "Tourism and the Development of Tropical Ports",
            "Mangroves: Undervalued Ecosystems with Multiple Benefits"
          ],
          answer: 4,
          why: "Metin mangrovların uzun süre 'unproductive swamps' olarak görüldüğünü (değeri bilinmedi), ama kıyı koruması, balıkçılık ve karbon depolama gibi pek çok hizmet sunduğunu anlatıyor. Doğru seçenek hem 'undervalued' hem 'multiple benefits' fikrini kapsıyor.",
          wrong: [
            "Karides çiftlikleri yalnızca mangrovların temizlenme nedenlerinden biri olarak geçiyor; metnin konusu değil.",
            "Aşırı ve çelişkili: Metin bazı projelerin başarılı olduğunu ('mangroves can recover') söylüyor; 'always fails' yanlış.",
            "Çok dar: Ayrışma yalnızca karbon depolamayı açıklayan bir ayrıntı.",
            "Turizm ve limanlar yalnızca bir kez, temizleme nedeni olarak anılıyor.",
            ""
          ],
          tr: "Aşağıdakilerden hangisi parça için en uygun başlık olur? → Mangrovlar: Çok Sayıda Yararı Olan, Değeri Bilinmemiş Ekosistemler.",
          keywords: [["undervalued","değeri bilinmemiş, hafife alınmış"],["ecosystem","ekosistem"],["multiple","çok sayıda"]],
          tip: "Başlık sorusu bir ana fikir sorusudur: metnin tamamını kapsayan, ne çok dar ne çok geniş başlığı seç; 'always' gibi mutlak ifadeleri ele."
        },
        {
          id: "rd-05-q2", type: "reading", topic: "reading", level: 2,
          stem: "According to the passage, carbon accumulates in mangrove soils because ----.",
          options: [
            "mangroves grow faster than any other type of tree",
            "tidal water carries carbon in from the open sea",
            "the lack of oxygen in waterlogged soil slows down decomposition",
            "fish and shellfish deposit organic matter among the roots",
            "restoration projects add carbon to the ground"
          ],
          answer: 2,
          why: "Metin: 'Because their waterlogged soils contain little oxygen, dead plant material decomposes very slowly, allowing carbon to accumulate in the ground for centuries.' Neden 'because' ile açıkça veriliyor.",
          wrong: [
            "Metinde yok: Mangrovların büyüme hızından söz edilmiyor.",
            "Metinde yok: Gelgit suyu restorasyonla ilgili olarak anılıyor; karbon taşıdığı söylenmiyor.",
            "",
            "Metinde yok: Balıklar ve kabuklular köklerde barınır; organik madde bıraktıkları ve bunun karbon birikimini sağladığı söylenmiyor.",
            "Metinde yok: Restorasyon projelerinin toprağa karbon eklediğine dair bilgi yok."
          ],
          tr: "Parçaya göre, mangrov topraklarında karbon birikir çünkü ----. → Suya doymuş topraktaki oksijen eksikliği ayrışmayı yavaşlatır.",
          keywords: [["lack of","eksikliği"],["slow down","yavaşlatmak"],["decomposition","ayrışma"]],
          tip: "Soru 'because' ile neden soruyorsa metinde 'because, since, as, due to' gibi neden bağlaçlarını ara."
        },
        {
          id: "rd-05-q3", type: "reading", topic: "reading", level: 2,
          stem: "It can be inferred from the passage that clearing mangroves to build shrimp farms ----.",
          options: [
            "has no effect on the amount of carbon in the atmosphere",
            "may harm local fisheries as well as add to carbon emissions",
            "improves the protection of nearby coastal communities",
            "is the only reason why mangrove forests have declined",
            "has now been banned in all tropical countries"
          ],
          answer: 1,
          why: "Metin 'the health of local fisheries often depends on nearby mangroves' ve 'When they are destroyed, this stored carbon may be released into the atmosphere' diyor. İki bilgi birleştirildiğinde mangrovları temizlemenin balıkçılığa zarar verebileceği ve karbon salımını artırabileceği çıkar.",
          wrong: [
            "Çelişir: Mangrovlar yok edildiğinde depolanmış karbon atmosfere salınabilir.",
            "",
            "Çelişir: Kökler kıyı topluluklarını fırtına ve erozyondan korur; temizlik bu korumayı azaltır.",
            "Aşırı (too extreme): Limanlar ve tatil tesisleri de temizleme nedenleri olarak sayılıyor; 'the only reason' yanlış.",
            "Metinde yok: Herhangi bir yasaktan söz edilmiyor."
          ],
          tr: "Parçadan, karides çiftlikleri kurmak için mangrovları temizlemenin ---- çıkarılabilir. → Karbon salımını artırmanın yanı sıra yerel balıkçılığa da zarar verebileceği.",
          keywords: [["clear","(arazi) temizlemek, açmak"],["fishery","balıkçılık"],["as well as","-in yanı sıra"]],
          tip: "Çıkarım soruları sık sık metnin farklı yerlerindeki iki bilgiyi birleştirmeni ister; tek cümleye bakıp karar verme."
        },
        {
          id: "rd-05-q4", type: "reading", topic: "reading", level: 2,
          stem: "In the sentence '… and most of them died within a few years', the word 'them' refers to ----.",
          options: ["restoration projects", "locations", "several countries", "seedlings", "coastal communities"],
          answer: 3,
          why: "Cümle: 'in some projects, seedlings were placed in locations where they could not survive, and most of them died within a few years.' Ölebilen (die) ve yaşayamayan şey fidelerdir; 'them' = seedlings.",
          wrong: [
            "Projeler 'ölmez'; ayrıca cümlede 'in some projects' ifadesi zaten projelerin bir kısmından söz ediyor.",
            "Yerler (locations) ölmez; fideler bu yerlere dikilmiştir.",
            "Ülkeler önceki cümlede geçiyor ve 'die' fiiliyle anlamca uyuşmuyor.",
            "",
            "Kıyı toplulukları bu cümlede hiç geçmiyor; gönderim yakındaki uygun isme yapılır."
          ],
          tr: "'… and most of them died within a few years' cümlesindeki 'them' sözcüğü ---- gönderme yapar. → fidelere (seedlings).",
          keywords: [["seedling","fide"],["survive","hayatta kalmak"],["refer to","göndermek"]],
          tip: "Gönderim sorusunda adayı zamirin yerine koy: 'most of the seedlings died' mantıklı, 'most of the locations died' anlamsız."
        }
      ]
    },
    {
      id: "rd-06", type: "reading", topic: "reading", level: 3,
      title: "The Strength of Weak Ties", field: "sosyal bilimler",
      text: "In 1973, the American sociologist Mark Granovetter published a paper with a seemingly paradoxical title: 'The Strength of Weak Ties'. Granovetter distinguished between strong ties, such as those with close friends and family members, and weak ties, such as those with acquaintances whom we meet only occasionally. Intuitively, one might expect strong ties to be more useful, since close friends are more motivated to help us. Yet when Granovetter interviewed people who had recently changed jobs, he found that many of them had heard about their new positions through acquaintances rather than through close friends. His explanation was structural. The members of a tightly knit group tend to know the same people and to share the same information; consequently, what one close friend knows, we are likely to know already. Acquaintances, on the other hand, move in different social circles and therefore act as bridges to information that would otherwise be inaccessible. This insight has since been applied to a wide range of phenomena, from the spread of innovations to the diffusion of rumours on social media. A large-scale study of a professional networking site, published decades later, lent further support to the theory, although it also indicated that ties of moderate strength, rather than the very weakest ones, were the most beneficial for finding employment. Granovetter's argument does not imply that close relationships are unimportant; strong ties remain crucial for emotional support and trust. Rather, it highlights that different kinds of relationships perform different functions.",
      tr: "1973'te Amerikalı sosyolog Mark Granovetter, görünüşte paradoksal başlıklı bir makale yayımladı: 'Zayıf Bağların Gücü'. Granovetter, yakın arkadaşlar ve aile üyeleriyle olanlar gibi güçlü bağlar ile yalnızca ara sıra karşılaştığımız tanıdıklarla olanlar gibi zayıf bağlar arasında ayrım yaptı. Sezgisel olarak güçlü bağların daha yararlı olması beklenebilir, çünkü yakın arkadaşlar bize yardım etmeye daha isteklidir. Oysa Granovetter yakın zamanda iş değiştirmiş kişilerle görüştüğünde, birçoğunun yeni pozisyonlarını yakın arkadaşlardan değil tanıdıklardan duyduğunu buldu. Açıklaması yapısaldı. Sıkı bağlı bir grubun üyeleri aynı insanları tanıma ve aynı bilgileri paylaşma eğilimindedir; dolayısıyla bir yakın arkadaşın bildiğini muhtemelen biz de zaten biliriz. Öte yandan tanıdıklar farklı sosyal çevrelerde dolaşır ve bu nedenle aksi hâlde erişilemeyecek bilgilere köprü görevi görür. Bu kavrayış o zamandan beri yeniliklerin yayılmasından sosyal medyada söylentilerin dağılmasına kadar çok çeşitli olgulara uygulanmıştır. On yıllar sonra yayımlanan, bir profesyonel ağ sitesine ilişkin büyük ölçekli bir çalışma kurama ek destek sağladı; ancak bu çalışma iş bulmada en yararlı olanların en zayıf bağlar değil, orta güçteki bağlar olduğunu da gösterdi. Granovetter'in argümanı yakın ilişkilerin önemsiz olduğu anlamına gelmez; güçlü bağlar duygusal destek ve güven için hâlâ hayati önemdedir. Aksine, farklı ilişki türlerinin farklı işlevler gördüğünü vurgular.",
      glossary: [["seemingly","görünüşte"],["paradoxical","paradoksal, çelişkili görünen"],["distinguish between","arasında ayrım yapmak"],["acquaintance","tanıdık"],["intuitively","sezgisel olarak"],["tightly knit","sıkı bağlı, kenetlenmiş"],["inaccessible","erişilemez"],["insight","kavrayış, içgörü"],["phenomenon (pl. phenomena)","olgu"],["diffusion","yayılma"],["moderate","orta, ılımlı"],["imply","ima etmek, anlamına gelmek"]],
      questions: [
        {
          id: "rd-06-q1", type: "reading", topic: "reading", level: 3,
          stem: "The primary purpose of the passage is to ----.",
          options: [
            "criticise Granovetter for ignoring the role of close friends",
            "explain why acquaintances can provide access to valuable new information",
            "describe the history of professional networking websites",
            "argue that strong ties have become useless in modern society",
            "compare employment rates in different countries"
          ],
          answer: 1,
          why: "Metin Granovetter'in bulgusunu (iş haberlerinin tanıdıklardan gelmesi) ve yapısal açıklamasını ('Acquaintances … act as bridges to information that would otherwise be inaccessible') merkeze alıyor; sonraki cümleler bu fikrin uygulamaları ve sınırları. Amaç, tanıdıkların neden değerli yeni bilgiye erişim sağladığını açıklamak.",
          wrong: [
            "Çelişir: Yazar Granovetter'i eleştirmiyor; ayrıca 'does not imply that close relationships are unimportant' diyerek onun yakın ilişkileri göz ardı etmediğini belirtiyor.",
            "",
            "Çok dar/metinde yok: Profesyonel ağ sitesi yalnızca kuramı destekleyen bir çalışmanın konusu; sitelerin tarihi anlatılmıyor.",
            "Çelişir ve aşırı: 'strong ties remain crucial for emotional support and trust'.",
            "Metinde yok: Ülkeler arası istihdam oranlarından söz edilmiyor."
          ],
          tr: "Parçanın temel amacı ----. → Tanıdıkların neden değerli yeni bilgilere erişim sağlayabildiğini açıklamaktır.",
          keywords: [["primary purpose","temel amaç"],["access","erişim"],["acquaintance","tanıdık"]],
          tip: "Amaç sorusunda fiile dikkat: explain/describe/argue/criticise. Yazar tarafsız açıklıyorsa 'criticise' ya da 'argue that … useless' gibi güçlü fiiller yanlıştır."
        },
        {
          id: "rd-06-q2", type: "reading", topic: "reading", level: 2,
          stem: "According to the passage, Granovetter's interviews showed that many people who had changed jobs ----.",
          options: [
            "had learned about their new positions from people they did not know well",
            "had been helped mostly by members of their own families",
            "preferred to work alongside their close friends",
            "had found their jobs through social media platforms",
            "had no social connections of any kind"
          ],
          answer: 0,
          why: "Metin: 'many of them had heard about their new positions through acquaintances rather than through close friends.' Acquaintances = 'people they did not know well' (ara sıra görülen tanıdıklar).",
          wrong: [
            "",
            "Çelişir: Haberler yakın çevreden (aile, yakın arkadaş) değil tanıdıklardan gelmişti.",
            "Metinde yok: İnsanların kiminle çalışmayı tercih ettiği sorulmamış.",
            "Metinde yok: Sosyal medya, kuramın sonradan uygulandığı bir alan olarak geçiyor; 1973'teki görüşmelerle ilgisi yok.",
            "Çelişir: Kişiler işlerini tanıdıklar aracılığıyla, yani sosyal bağlar sayesinde buldu."
          ],
          tr: "Parçaya göre Granovetter'in görüşmeleri, iş değiştiren birçok kişinin ---- gösterdi. → Yeni pozisyonlarını iyi tanımadıkları kişilerden öğrendiğini.",
          keywords: [["position","pozisyon, iş"],["rather than","-den ziyade, yerine"],["interview","görüşme yapmak"]],
          tip: "Akademik metinde tanımlanan terim (weak ties = acquaintances) seçeneklerde açıklamasıyla (people they did not know well) karşına çıkar."
        },
        {
          id: "rd-06-q3", type: "reading", topic: "reading", level: 3,
          stem: "It can be inferred from the passage that a person whose friends all know one another ----.",
          options: [
            "will receive more emotional support than anyone else",
            "is certain to find a new job quickly",
            "has more weak ties than strong ties",
            "may have limited access to information from outside the group",
            "will never spread rumours on social media"
          ],
          answer: 3,
          why: "Metin sıkı bağlı grupların 'tend to know the same people and to share the same information' olduğunu, dışarıdan bilgiye ise farklı çevrelerde dolaşan tanıdıklar sayesinde ulaşıldığını söylüyor. Tüm arkadaşları birbirini tanıyan biri (sıkı bağlı grup) dış bilgiye sınırlı erişime sahip olabilir.",
          wrong: [
            "Aşırı ve metinde yok: Güçlü bağlar duygusal destek için önemlidir ama 'herkesten fazla destek' kıyası metinde yok.",
            "Çelişir: Metne göre iş haberleri genellikle grup dışındaki tanıdıklardan gelir; böyle biri için kolay iş bulmak beklenmez, 'certain' da aşırıdır.",
            "Metinde yok/ilgisiz: Birbirini tanıyan arkadaş grubu güçlü bağları anlatır; zayıf bağ sayısı hakkında bilgi verilmez.",
            "",
            "Metinde yok ve aşırı: Söylentilerin yayılması yalnızca kuramın uygulama alanı olarak anılıyor."
          ],
          tr: "Parçadan, tüm arkadaşları birbirini tanıyan bir kişinin ---- çıkarılabilir. → Grup dışından gelen bilgilere sınırlı erişimi olabileceği.",
          keywords: [["limited access","sınırlı erişim"],["one another","birbirini"],["share","paylaşmak"]],
          tip: "Çıkarım sorusunda yeni bir durum (friends all know one another) verilir; bunu metindeki kavramla (tightly knit group) eşleştir ve metnin o kavram için söylediğini uygula."
        },
        {
          id: "rd-06-q4", type: "reading", topic: "reading", level: 2,
          stem: "The phrase 'lent further support to' in the passage is closest in meaning to ----.",
          options: ["raised doubts about", "borrowed ideas from", "completely replaced", "financially sponsored", "provided additional evidence for"],
          answer: 4,
          why: "'A large-scale study … lent further support to the theory' = çalışma kurama ek destek sağladı, yani kuramı destekleyen ek kanıt sundu. Cümlenin devamındaki 'although it also indicated…' de çalışmanın kuramı genel olarak doğruladığını gösterir.",
          wrong: [
            "'Raised doubts about' (şüphe uyandırdı) zıt anlamlıdır.",
            "'Lend' burada 'ödünç vermek' değil 'katmak, sağlamak' anlamında; 'borrowed ideas from' (fikir ödünç aldı) kelime tuzağıdır.",
            "Çalışma kuramın yerini almadı, onu destekledi ve küçük bir düzeltme getirdi.",
            "Mali sponsorluktan söz edilmiyor; 'support' burada bilimsel destek anlamında.",
            ""
          ],
          tr: "Parçadaki 'lent further support to' ifadesi anlamca ---- ifadesine en yakındır. → provided additional evidence for (için ek kanıt sağladı).",
          keywords: [["lend support to","desteklemek, destek sağlamak"],["further","ek, daha fazla"],["evidence","kanıt"]],
          tip: "Deyimsel ifadelerde kelimelerin tek tek sözlük anlamına (lend = ödünç vermek) takılma; cümlenin bütün anlamına göre karar ver."
        }
      ]
    },
    {
      id: "rd-07", type: "reading", topic: "reading", level: 2,
      title: "When More Choice Means Less", field: "psikoloji",
      text: "Common sense suggests that having more options is always desirable: the greater the number of alternatives, the more likely we are to find one that perfectly suits our needs. Yet psychologists have identified a phenomenon known as choice overload, in which an abundance of options leads to worse outcomes. In a well-known field experiment, shoppers in a supermarket were offered samples of jam from either a large display of two dozen varieties or a small display of only six. Although the large display attracted more visitors, people who saw the small selection were considerably more likely to actually buy a jar. Several explanations have been proposed. Comparing many alternatives requires considerable mental effort, and when the effort becomes too great, people may postpone the decision or avoid it entirely. Moreover, a large set of options raises expectations; having rejected so many possibilities, people may later wonder whether one of them would have been better, which reduces their satisfaction. It is important to note, however, that later research has produced mixed results. Some studies have failed to replicate the original effect, and a review of dozens of experiments concluded that choice overload occurs only under certain conditions, for example when the options are difficult to compare or when people do not have clear preferences. Thus, the phenomenon appears to be real but far from universal. For designers of websites, menus and public services, the practical lesson is not simply to reduce options, but to organise them in ways that make comparison easier.",
      tr: "Sağduyu, daha fazla seçeneğe sahip olmanın her zaman arzu edilir olduğunu söyler: Alternatiflerin sayısı ne kadar fazlaysa ihtiyaçlarımıza tam uyan birini bulma olasılığımız o kadar yüksektir. Oysa psikologlar, seçenek bolluğunun daha kötü sonuçlara yol açtığı ve seçim aşırı yüklemesi olarak bilinen bir olgu tespit etmiştir. Tanınmış bir saha deneyinde, bir süpermarketteki alışveriş yapanlara ya yirmi dört çeşitlik büyük bir stanttan ya da yalnızca altı çeşitlik küçük bir stanttan reçel örnekleri sunuldu. Büyük stant daha fazla ziyaretçi çekmesine rağmen, küçük seçkiyi görenlerin gerçekten bir kavanoz satın alma olasılığı çok daha yüksekti. Birkaç açıklama önerilmiştir. Çok sayıda alternatifi karşılaştırmak ciddi zihinsel çaba gerektirir ve çaba çok büyüdüğünde insanlar kararı erteleyebilir ya da tamamen kaçınabilir. Dahası, geniş bir seçenek kümesi beklentileri yükseltir; bu kadar çok olasılığı reddettikten sonra insanlar daha sonra bunlardan birinin daha iyi olup olmayacağını merak edebilir, bu da memnuniyetlerini azaltır. Ancak sonraki araştırmaların karışık sonuçlar verdiğini belirtmek önemlidir. Bazı çalışmalar özgün etkiyi tekrarlayamamıştır ve onlarca deneyi inceleyen bir derleme, seçim aşırı yüklemesinin yalnızca belirli koşullarda, örneğin seçeneklerin karşılaştırılması zor olduğunda ya da insanların net tercihleri olmadığında ortaya çıktığı sonucuna varmıştır. Dolayısıyla bu olgu gerçek görünmekle birlikte evrensel olmaktan çok uzaktır. Web siteleri, menüler ve kamu hizmetleri tasarlayanlar için pratik ders, seçenekleri yalnızca azaltmak değil, onları karşılaştırmayı kolaylaştıracak biçimde düzenlemektir.",
      glossary: [["desirable","arzu edilir"],["abundance","bolluk"],["outcome","sonuç"],["variety","çeşit"],["considerably","önemli ölçüde"],["postpone","ertelemek"],["expectation","beklenti"],["satisfaction","memnuniyet"],["replicate","(deneyi) tekrarlayıp aynı sonucu elde etmek"],["review","derleme, inceleme"],["preference","tercih"],["universal","evrensel"]],
      questions: [
        {
          id: "rd-07-q1", type: "reading", topic: "reading", level: 2,
          stem: "The passage is mainly concerned with ----.",
          options: [
            "the marketing strategies of supermarkets that sell jam",
            "proving that more choice always makes people happier",
            "a phenomenon in which too many options can hinder decisions, and the limits of this effect",
            "the reasons why scientific experiments are rarely replicated",
            "how website designers can increase their profits"
          ],
          answer: 2,
          why: "Metin seçim aşırı yüklemesini tanımlıyor ('an abundance of options leads to worse outcomes'), reçel deneyi ve açıklamalarla destekliyor, ardından 'later research has produced mixed results … far from universal' diyerek etkinin sınırlarını belirtiyor. Doğru seçenek her iki kısmı da kapsar.",
          wrong: [
            "Çok dar: Reçel deneyi yalnızca olguyu gösteren bir örnek; süpermarketlerin pazarlama stratejileri konu değil.",
            "Çelişir: Metin 'daha fazla seçenek her zaman iyidir' sağduyusuna karşı çıkıyor.",
            "",
            "Çok dar/aşırı: Bazı çalışmaların etkiyi tekrarlayamadığı söyleniyor ama deneylerin genel olarak neden nadiren tekrarlandığı konu değil.",
            "Metinde yok: Tasarımcılar için pratik ders veriliyor ama kâr artışından söz edilmiyor."
          ],
          tr: "Parça esas olarak ---- ile ilgilidir. → Çok fazla seçeneğin kararları zorlaştırabildiği bir olgu ve bu etkinin sınırları.",
          keywords: [["hinder","engellemek, zorlaştırmak"],["phenomenon","olgu"],["limit","sınır"]],
          tip: "'Yet' ile başlayan ikinci cümle sağduyuya karşı çıkan ana fikri, 'however' ile başlayan dönüş ise onun sınırlarını verir; ana fikir ikisini de içerir."
        },
        {
          id: "rd-07-q2", type: "reading", topic: "reading", level: 2,
          stem: "According to the passage, in the jam experiment ----.",
          options: [
            "the small display attracted more visitors than the large one",
            "shoppers bought equally from both displays",
            "the display with twenty-four varieties led to the most purchases",
            "most shoppers refused to taste the samples",
            "people who saw fewer varieties were more likely to make a purchase"
          ],
          answer: 4,
          why: "Metin: 'Although the large display attracted more visitors, people who saw the small selection were considerably more likely to actually buy a jar.' Küçük seçki = fewer varieties, buy a jar = make a purchase.",
          wrong: [
            "Çelişir: Daha fazla ziyaretçiyi büyük stant çekti.",
            "Çelişir: Küçük stanttakilerin satın alma olasılığı 'considerably' daha yüksekti.",
            "Çelişir: Yirmi dört çeşit (two dozen) daha çok ziyaretçi çekti ama daha az satışa yol açtı.",
            "Metinde yok: Örnekleri tatmayı reddeden müşterilerden söz edilmiyor.",
            ""
          ],
          tr: "Parçaya göre reçel deneyinde ----. → Daha az çeşit görenlerin satın alma olasılığı daha yüksekti.",
          keywords: [["display","stant, sergi"],["two dozen","yirmi dört"],["purchase","satın alma"]],
          tip: "'Although X, Y' cümlelerinde X ile Y'yi karıştıran seçenekler ('the small display attracted more visitors' gibi) hazırlanır; hangi bilginin hangi gruba ait olduğunu dikkatle eşleştir."
        },
        {
          id: "rd-07-q3", type: "reading", topic: "reading", level: 2,
          stem: "It can be inferred from the passage that choice overload is less likely to occur when ----.",
          options: [
            "people already know clearly what they want",
            "the available options are very difficult to compare",
            "the number of alternatives increases sharply",
            "expectations about the outcome are very high",
            "a decision requires great mental effort"
          ],
          answer: 0,
          why: "Derleme, etkinin 'when people do not have clear preferences' gibi koşullarda ortaya çıktığını söylüyor. Tersinden, insanlar ne istediklerini net biliyorsa (clear preferences) etkinin görülme olasılığı daha düşüktür.",
          wrong: [
            "",
            "Çelişir: Seçeneklerin karşılaştırılmasının zor olması etkiyi ortaya çıkaran koşullardan biridir.",
            "Çelişir: Olgu seçenek bolluğundan kaynaklanır; seçenek sayısındaki artış etkiyi azaltmaz.",
            "Çelişir: Yüksek beklentiler memnuniyeti azaltan açıklamalardan biri olarak sunuluyor.",
            "Çelişir: Büyük zihinsel çaba insanları kararı ertelemeye iten bir neden olarak gösteriliyor."
          ],
          tr: "Parçadan, seçim aşırı yüklemesinin ---- ortaya çıkma olasılığının daha düşük olduğu çıkarılabilir. → İnsanlar ne istediklerini zaten net olarak bildiklerinde.",
          keywords: [["clear preferences","net tercihler"],["occur","ortaya çıkmak, meydana gelmek"],["less likely","daha az olası"]],
          tip: "'Less likely' soran çıkarım sorularında metinde etkiyi ARTIRAN koşulları bul ve tersini seç; diğer seçenekler genellikle o koşulların kendisidir."
        },
        {
          id: "rd-07-q4", type: "reading", topic: "reading", level: 2,
          stem: "The word 'Thus' in the sentence 'Thus, the phenomenon appears to be real but far from universal' could best be replaced by ----.",
          options: ["Nevertheless", "Consequently", "Similarly", "Instead", "Otherwise"],
          answer: 1,
          why: "'Thus' önceki cümledeki bulgulardan (bazı çalışmalar etkiyi bulamadı, etki yalnızca belirli koşullarda görülüyor) bir sonuç çıkarıyor. Sonuç bildiren 'Consequently' (sonuç olarak) aynı işlevi görür.",
          wrong: [
            "'Nevertheless' (yine de) zıtlık bildirir; cümle önceki bulgularla çelişmiyor, onları özetliyor.",
            "",
            "'Similarly' (benzer şekilde) yeni ve benzer bir örnek eklerken kullanılır; burada bir sonuç var.",
            "'Instead' (bunun yerine) bir şeyin yerine başka bir şeyi koyar; anlam ilişkisi uymuyor.",
            "'Otherwise' (aksi hâlde) koşul/olasılık bildirir; cümlenin sonuç anlamını bozar."
          ],
          tr: "'Thus, the phenomenon appears to be real but far from universal' cümlesindeki 'Thus' sözcüğünün yerine en iyi ---- getirilebilir. → Consequently (sonuç olarak).",
          keywords: [["thus","dolayısıyla, böylece"],["consequently","sonuç olarak"],["far from","-den çok uzak, hiç de … değil"]],
          tip: "Thus, hence, therefore, consequently, as a result, accordingly → hepsi sonuç bağlacıdır ve YDS'de birbirinin yerine kullanılır."
        }
      ]
    },
    {
      id: "rd-08", type: "reading", topic: "reading", level: 2,
      title: "Tardigrades: Masters of Survival", field: "biyoloji",
      text: "Tardigrades, often called water bears, are microscopic animals that rarely exceed a millimetre in length. They live in a wide variety of habitats, from mountain tops to the deep sea, but they are most commonly found in the thin film of water that covers mosses and lichens. What makes them famous among biologists is their extraordinary ability to survive conditions that would kill almost any other animal. When their surroundings dry out, many tardigrades enter a state called cryptobiosis. They pull in their legs, lose nearly all the water in their bodies and curl into a compact shape known as a tun. In this condition their metabolism slows to an almost undetectable level, and they can endure extreme cold, intense radiation and even the vacuum of space for a limited period. When water becomes available again, they rehydrate and resume normal activity, sometimes within hours. Researchers have discovered that part of this resilience depends on special proteins. Some of these form a glass-like matrix inside cells as the animal dries, protecting delicate structures from damage, while another protein appears to shield DNA from radiation. It should be stressed that tardigrades are not indestructible; in their active state they are fairly vulnerable, and they cannot survive extreme conditions indefinitely. Nonetheless, the mechanisms they employ have attracted attention from medical researchers, who hope that similar proteins might one day be used to preserve vaccines or other biological materials without refrigeration.",
      tr: "Genellikle su ayıları olarak adlandırılan tardigradlar, boyları nadiren bir milimetreyi aşan mikroskobik hayvanlardır. Dağ zirvelerinden derin denizlere kadar çok çeşitli yaşam alanlarında yaşarlar, ancak en çok yosunları ve likenleri kaplayan ince su tabakasında bulunurlar. Onları biyologlar arasında ünlü yapan şey, neredeyse diğer tüm hayvanları öldürecek koşullarda hayatta kalma konusundaki olağanüstü yetenekleridir. Çevreleri kuruduğunda pek çok tardigrad kriptobiyoz adı verilen bir duruma girer. Bacaklarını içeri çeker, vücutlarındaki suyun neredeyse tamamını kaybeder ve 'tun' olarak bilinen kompakt bir şekle büzülürler. Bu durumda metabolizmaları neredeyse saptanamayacak bir düzeye yavaşlar ve sınırlı bir süre için aşırı soğuğa, yoğun radyasyona ve hatta uzay boşluğuna dayanabilirler. Su yeniden mevcut olduğunda, bazen birkaç saat içinde, yeniden su alıp normal faaliyetlerine dönerler. Araştırmacılar bu dayanıklılığın bir kısmının özel proteinlere bağlı olduğunu keşfetmiştir. Bunların bir kısmı hayvan kururken hücrelerin içinde cam benzeri bir matris oluşturarak hassas yapıları hasardan korur; başka bir protein ise DNA'yı radyasyondan koruyor gibi görünmektedir. Tardigradların yok edilemez olmadığını vurgulamak gerekir; aktif durumdayken oldukça savunmasızdırlar ve aşırı koşullarda süresiz olarak hayatta kalamazlar. Yine de kullandıkları mekanizmalar, benzer proteinlerin bir gün aşıları ya da diğer biyolojik materyalleri soğutma olmadan korumak için kullanılabileceğini uman tıp araştırmacılarının dikkatini çekmiştir.",
      glossary: [["microscopic","mikroskobik"],["exceed","aşmak"],["habitat","yaşam alanı"],["extraordinary","olağanüstü"],["undetectable","saptanamaz"],["endure","dayanmak, katlanmak"],["resume","yeniden başlamak, devam etmek"],["resilience","dayanıklılık, direnç"],["delicate","hassas, narin"],["shield","korumak, kalkan olmak"],["vulnerable","savunmasız, korunmasız"],["indefinitely","süresiz olarak"]],
      questions: [
        {
          id: "rd-08-q1", type: "reading", topic: "reading", level: 2,
          stem: "The passage mainly discusses ----.",
          options: [
            "the evolutionary origin of tardigrades",
            "the role of tardigrades in moss and lichen ecosystems",
            "the reasons why vaccines need to be refrigerated",
            "how tardigrades survive harsh conditions and why this interests scientists",
            "experiments that have sent various animals into space"
          ],
          answer: 3,
          why: "Metin tardigradları tanıtıyor, kriptobiyoz ile aşırı koşullara nasıl dayandıklarını ve bunu sağlayan proteinleri anlatıyor, sonda da tıp araştırmacılarının ilgisini ('have attracted attention from medical researchers') belirtiyor. Doğru seçenek bunların hepsini kapsar.",
          wrong: [
            "Metinde yok: Tardigradların evrimsel kökeninden söz edilmiyor.",
            "Çok dar: Yosun ve likenler yalnızca en sık bulundukları yer olarak geçiyor; ekosistemdeki rolleri anlatılmıyor.",
            "Metinde yok: Aşılar yalnızca olası bir uygulama olarak son cümlede geçiyor; soğutma gerekçeleri açıklanmıyor.",
            "",
            "Çok dar/metinde yok: Uzay boşluğuna dayanabildikleri söyleniyor ama hayvanları uzaya gönderen deneyler anlatılmıyor."
          ],
          tr: "Parça esas olarak ---- tartışmaktadır. → Tardigradların zorlu koşullarda nasıl hayatta kaldığını ve bunun bilim insanlarının neden ilgisini çektiğini.",
          keywords: [["harsh conditions","zorlu koşullar"],["survive","hayatta kalmak"],["interest","ilgisini çekmek"]],
          tip: "Metnin son cümlesi bir 'neden önemli' bilgisi veriyorsa (tıbbi uygulama), ana fikir seçeneği bunu da yansıtabilir."
        },
        {
          id: "rd-08-q2", type: "reading", topic: "reading", level: 2,
          stem: "According to the passage, when tardigrades enter cryptobiosis, they ----.",
          options: [
            "increase their metabolic rate in order to generate heat",
            "absorb large amounts of water from their surroundings",
            "lose almost all their body water and curl into a compact shape",
            "become permanently immune to every kind of damage",
            "migrate from mosses to the deep sea"
          ],
          answer: 2,
          why: "Metin: 'They pull in their legs, lose nearly all the water in their bodies and curl into a compact shape known as a tun.' 'nearly all' = 'almost all'.",
          wrong: [
            "Çelişir: Metabolizma 'slows to an almost undetectable level' — artmaz, neredeyse durur.",
            "Çelişir: Kriptobiyoza kuruma sırasında girerler ve su kaybederler; su alma (rehydrate) bu durumdan çıkarken olur.",
            "",
            "Aşırı ve çelişkili: Aşırı koşullara yalnızca 'for a limited period' dayanırlar ve 'not indestructible' oldukları vurgulanıyor.",
            "Metinde yok: Derin deniz yalnızca yaşam alanlarından biri; kriptobiyozda göç ettikleri söylenmiyor."
          ],
          tr: "Parçaya göre tardigradlar kriptobiyoza girdiklerinde ----. → Vücut sularının neredeyse tamamını kaybeder ve kompakt bir şekle büzülürler.",
          keywords: [["cryptobiosis","kriptobiyoz (askıya alınmış yaşam)"],["compact","sıkışık, küçük hacimli"],["curl into","büzülerek … şekline girmek"]],
          tip: "'permanently, every, completely' içeren seçenekleri metinde 'limited period, not indestructible' gibi sınırlayıcı ifadelerle karşılaştır."
        },
        {
          id: "rd-08-q3", type: "reading", topic: "reading", level: 2,
          stem: "It can be inferred from the passage that a tardigrade is most likely to be harmed by extreme conditions when ----.",
          options: [
            "it has curled into a tun",
            "its metabolism has almost stopped",
            "its cells contain a protective glass-like matrix",
            "it has recently lost most of its body water",
            "it is active and its body contains normal amounts of water"
          ],
          answer: 4,
          why: "Metin 'in their active state they are fairly vulnerable' diyor; dayanıklılık ise kuruyup kriptobiyoza girdiklerinde ortaya çıkıyor. Dolayısıyla aktif ve suyu normal düzeyde olan bir tardigrad aşırı koşullardan en çok zarar görecek olandır.",
          wrong: [
            "Çelişir: Tun şekli, aşırı koşullara dayanabildikleri kriptobiyoz durumudur.",
            "Çelişir: Metabolizmanın neredeyse durması kriptobiyozun özelliğidir; bu durumda dayanıklıdırlar.",
            "Çelişir: Cam benzeri matris hassas yapıları hasardan korur.",
            "Çelişir: Suyun çoğunu kaybetmek kriptobiyoza girmenin parçasıdır ve dayanıklılığı artırır.",
            ""
          ],
          tr: "Parçadan, bir tardigradın aşırı koşullardan en çok ---- zarar görebileceği çıkarılabilir. → Aktif olduğunda ve vücudunda normal miktarda su bulunduğunda.",
          keywords: [["vulnerable","savunmasız"],["active state","aktif durum"],["harm","zarar vermek"]],
          tip: "Metinde 'It should be stressed that…' gibi vurgu ifadeleri genellikle bir çıkarım sorusunun kaynağıdır; bu cümleleri özellikle dikkatli oku."
        },
        {
          id: "rd-08-q4", type: "reading", topic: "reading", level: 2,
          stem: "In the sentence 'Some of these form a glass-like matrix inside cells', the word 'these' refers to ----.",
          options: ["special proteins", "researchers", "cells", "tardigrades", "delicate structures"],
          answer: 0,
          why: "Önceki cümle: 'part of this resilience depends on special proteins.' Ardından 'Some of these form a glass-like matrix…, while another protein…' geliyor; 'another protein' ifadesi de 'these' in proteinler olduğunu doğruluyor.",
          wrong: [
            "",
            "Araştırmacılar hücrelerin içinde matris oluşturmaz; anlamca uyumsuz.",
            "Matris hücrelerin 'içinde' oluşur; hücreler kendi içlerinde matris oluşturan özne değildir ve 'cells' kelimesi 'these' ten sonra geliyor.",
            "Cümlenin devamında 'as the animal dries' ile hayvan ayrıca anılıyor; matrisi oluşturan şey hayvanın tamamı değil, proteinlerdir.",
            "Hassas yapılar matrisin KORUDUĞU şeylerdir; matrisi oluşturan değil."
          ],
          tr: "'Some of these form a glass-like matrix inside cells' cümlesindeki 'these' sözcüğü ---- gönderme yapar. → özel proteinlere.",
          keywords: [["matrix","matris, ağ yapı"],["protein","protein"],["refer to","göndermek"]],
          tip: "Gönderim sorusunda cümlenin devamındaki ipuçlarına da bak: 'while another protein…' ifadesi 'some of these' in proteinler olduğunu kanıtlar."
        }
      ]
    },
    {
      id: "rd-09", type: "reading", topic: "reading", level: 3,
      title: "The Power of Defaults", field: "ekonomi",
      text: "Traditional economic theory assumes that individuals make rational decisions that maximise their long-term welfare. If this were entirely true, the way in which a choice is presented should have little influence on the outcome. Evidence from retirement savings schemes, however, suggests otherwise. In many companies, employees were once required to actively sign up if they wished to contribute part of their salary to a pension plan. Participation rates under such systems were often disappointingly low, even among workers who stated that saving for retirement was important to them. When some firms changed the default so that employees were enrolled automatically, while retaining the freedom to opt out at any time, participation rose dramatically. Behavioural economists attribute this effect to several factors, including inertia, the tendency to postpone decisions that seem complex, and the perception that the default option represents an implicit recommendation. Such findings helped to popularise the concept of the 'nudge', a change in the design of choices that steers behaviour without restricting options or significantly altering financial incentives. Governments in several countries have since adopted automatic enrolment on a national scale. Critics, nevertheless, have raised two concerns. First, they argue that nudges can be paternalistic, since policymakers decide which outcome is desirable on behalf of citizens. Second, automatic enrolment tends to anchor many people at the default contribution rate, which may be lower than what they would need for a comfortable retirement. These objections do not invalidate the approach, but they indicate that defaults must be chosen with care.",
      tr: "Geleneksel iktisat kuramı, bireylerin uzun vadeli refahlarını en üst düzeye çıkaran rasyonel kararlar verdiğini varsayar. Bu tamamen doğru olsaydı, bir seçimin sunuluş biçiminin sonuç üzerinde çok az etkisi olması gerekirdi. Ancak emeklilik tasarrufu programlarından elde edilen kanıtlar aksini düşündürmektedir. Birçok şirkette çalışanların, maaşlarının bir kısmını bir emeklilik planına yatırmak istiyorlarsa bir zamanlar aktif olarak kaydolmaları gerekiyordu. Bu tür sistemlerde katılım oranları, emeklilik için tasarruf etmenin kendileri için önemli olduğunu belirten çalışanlar arasında bile çoğu zaman hayal kırıklığı yaratacak kadar düşüktü. Bazı firmalar varsayılan seçeneği, çalışanlar istedikleri zaman ayrılma özgürlüğünü koruyarak otomatik olarak kaydedilecek şekilde değiştirdiğinde, katılım çarpıcı biçimde arttı. Davranışsal iktisatçılar bu etkiyi atalet, karmaşık görünen kararları erteleme eğilimi ve varsayılan seçeneğin örtük bir tavsiyeyi temsil ettiği algısı gibi birkaç etkene bağlar. Bu tür bulgular, seçenekleri kısıtlamadan ya da mali teşvikleri önemli ölçüde değiştirmeden davranışı yönlendiren, seçimlerin tasarımındaki bir değişiklik olan 'dürtme' (nudge) kavramının yaygınlaşmasına yardımcı oldu. O zamandan beri birçok ülkede hükümetler otomatik kaydı ulusal ölçekte benimsemiştir. Bununla birlikte eleştirmenler iki endişe dile getirmiştir. Birincisi, politika yapıcılar hangi sonucun arzu edilir olduğuna vatandaşlar adına karar verdiği için dürtmelerin babacan (paternalist) olabileceğini savunurlar. İkincisi, otomatik kayıt pek çok kişiyi, rahat bir emeklilik için ihtiyaç duyacaklarından daha düşük olabilecek varsayılan katkı oranına sabitleme eğilimindedir. Bu itirazlar yaklaşımı geçersiz kılmaz, ancak varsayılanların özenle seçilmesi gerektiğini gösterir.",
      glossary: [["assume","varsaymak"],["maximise","en üst düzeye çıkarmak"],["welfare","refah"],["retirement","emeklilik"],["enrol","kaydetmek, kaydolmak"],["opt out","katılmamayı seçmek, ayrılmak"],["attribute to","-e bağlamak"],["inertia","atalet, eylemsizlik"],["implicit","örtük, dolaylı"],["incentive","teşvik"],["paternalistic","babacan, vesayetçi"],["invalidate","geçersiz kılmak"]],
      questions: [
        {
          id: "rd-09-q1", type: "reading", topic: "reading", level: 3,
          stem: "Which of the following best summarises the passage?",
          options: [
            "Changing the default option in pension schemes can greatly increase participation, although the approach raises some concerns.",
            "Employees generally prefer to make all financial decisions without any guidance.",
            "Automatic enrolment has failed in every country that has adopted it.",
            "Traditional economic theory fully explains why people save for retirement.",
            "Financial incentives are the only effective way to encourage saving."
          ],
          answer: 0,
          why: "Metnin ana akışı: varsayılanı otomatik kayda çevirmek katılımı 'rose dramatically' biçimde artırdı → 'nudge' kavramı → eleştirmenlerin iki endişesi → 'defaults must be chosen with care'. Doğru seçenek hem etkiyi hem endişeleri özetliyor.",
          wrong: [
            "",
            "Metinde yok/çelişir: Çalışanların yönlendirmesiz karar vermeyi tercih ettiği söylenmiyor; aksine varsayılanı örtük tavsiye olarak algıladıkları belirtiliyor.",
            "Çelişir ve aşırı: Metin otomatik kaydın katılımı artırdığını ve birçok hükümetin benimsediğini söylüyor; başarısızlıktan söz etmiyor.",
            "Çelişir: Emeklilik verileri 'suggests otherwise' — geleneksel kuramın yetersiz kaldığını gösteriyor.",
            "Çelişir: Nudge mali teşvikleri önemli ölçüde değiştirmeden işe yarıyor; 'the only effective way' yanlış."
          ],
          tr: "Aşağıdakilerden hangisi parçayı en iyi özetler? → Emeklilik planlarında varsayılan seçeneği değiştirmek katılımı büyük ölçüde artırabilir, ancak bu yaklaşım bazı endişelere yol açmaktadır.",
          keywords: [["default option","varsayılan seçenek"],["participation","katılım"],["raise concerns","endişelere yol açmak"]],
          tip: "Özet sorusunda 'although/but' içeren dengeli seçenek, metin de 'however/nevertheless' ile iki yönlü ilerliyorsa genellikle doğrudur."
        },
        {
          id: "rd-09-q2", type: "reading", topic: "reading", level: 2,
          stem: "According to the passage, under automatic enrolment schemes, employees ----.",
          options: [
            "are forbidden from leaving the pension plan",
            "must pay higher taxes on their salaries",
            "receive much larger financial rewards for saving",
            "are included in the plan unless they choose to withdraw",
            "are required to choose their own contribution rate"
          ],
          answer: 3,
          why: "Metin: 'employees were enrolled automatically, while retaining the freedom to opt out at any time.' Yani istemedikleri sürece plandadırlar: 'included … unless they choose to withdraw'.",
          wrong: [
            "Çelişir: Çalışanlar 'the freedom to opt out at any time' hakkını korur.",
            "Metinde yok: Vergiden hiç söz edilmiyor.",
            "Çelişir: Nudge 'without … significantly altering financial incentives' işler; büyük ödüller yok.",
            "",
            "Çelişir: Otomatik kayıt insanları 'default contribution rate' de sabitleme eğilimindedir; oranı kendilerinin seçmesi zorunlu değil."
          ],
          tr: "Parçaya göre, otomatik kayıt sistemlerinde çalışanlar ----. → Ayrılmayı seçmedikleri sürece plana dahil edilirler.",
          keywords: [["opt out","ayrılmayı seçmek"],["withdraw","çekilmek, ayrılmak"],["unless","-medikçe, -mediği sürece"]],
          tip: "'opt out' = 'choose to withdraw/leave'. YDS'de doğru seçenek metindeki ifadeyi neredeyse her zaman başka kelimelerle verir."
        },
        {
          id: "rd-09-q3", type: "reading", topic: "reading", level: 3,
          stem: "It can be inferred from the passage that the low participation rates in systems requiring employees to sign up ----.",
          options: [
            "reflected employees' belief that saving for retirement was unimportant",
            "did not necessarily reflect what employees actually wanted",
            "were caused mainly by unusually low salaries",
            "were higher than those achieved under automatic enrolment",
            "were welcomed by behavioural economists"
          ],
          answer: 1,
          why: "Katılım 'even among workers who stated that saving for retirement was important to them' düşüktü ve bu durum atalet, ertelemek gibi etkenlere bağlanıyor. Demek ki düşük katılım çalışanların gerçek isteklerini yansıtmıyordu.",
          wrong: [
            "Çelişir: Tasarrufun önemli olduğunu söyleyen çalışanlar arasında bile katılım düşüktü.",
            "",
            "Metinde yok: Düşük maaşlardan söz edilmiyor; neden olarak atalet ve erteleme gösteriliyor.",
            "Çelişir: Otomatik kayıtla katılım 'rose dramatically'; yani daha önceki oranlar daha düşüktü.",
            "Metinde yok: İktisatçılar bu durumu açıklıyor; memnuniyetle karşıladıklarına dair bilgi yok."
          ],
          tr: "Parçadan, çalışanların kaydolmasını gerektiren sistemlerdeki düşük katılım oranlarının ---- çıkarılabilir. → Çalışanların gerçekte ne istediğini her zaman yansıtmadığı.",
          keywords: [["not necessarily","illa ki değil, zorunlu olarak değil"],["reflect","yansıtmak"],["sign up","kaydolmak"]],
          tip: "'even among …' ifadesi beklentiye aykırı bir durumu gösterir ve çoğu zaman çıkarım sorusunun anahtarıdır."
        },
        {
          id: "rd-09-q4", type: "reading", topic: "reading", level: 3,
          stem: "The word 'inertia' in the passage is closest in meaning to ----.",
          options: [
            "a strong sense of curiosity",
            "a habit of generosity",
            "a tendency to remain inactive or unchanged",
            "a process of careful calculation",
            "a source of strong motivation"
          ],
          answer: 2,
          why: "'inertia', 'the tendency to postpone decisions' ile yan yana sayılıyor ve otomatik kaydın neden işe yaradığını açıklıyor: insanlar mevcut durumu değiştirmek için harekete geçmez. Bu, 'hareketsiz ya da değişmeden kalma eğilimi' demektir.",
          wrong: [
            "Merak (curiosity) insanları harekete geçirir; varsayılanda kalmayı açıklamaz.",
            "Cömertlik (generosity) bağlamla ilgisizdir.",
            "",
            "Dikkatli hesaplama rasyonel karar vermeye yakındır; metin ise etkinin rasyonel olmayan nedenlerini sayıyor.",
            "Güçlü motivasyon zıt anlamlıdır; atalet harekete geçmemeyi anlatır."
          ],
          tr: "Parçadaki 'inertia' sözcüğü anlamca ---- ifadesine en yakındır. → hareketsiz ya da değişmeden kalma eğilimi.",
          keywords: [["inertia","atalet, eylemsizlik"],["tendency","eğilim"],["inactive","hareketsiz"]],
          tip: "Bilmediğin bir kelime bir listede sayılıyorsa (including X, Y and Z), yanındaki kelimelerin anlamı ve paragrafın mantığı tahmin etmeni sağlar."
        }
      ]
    },
    {
      id: "rd-10", type: "reading", topic: "reading", level: 2,
      title: "The Printing Revolution Reconsidered", field: "tarih",
      text: "The introduction of movable-type printing in Europe by Johannes Gutenberg around 1450 is frequently described as one of the turning points of human history. Before this innovation, books in Europe were copied by hand, usually by scribes working in monasteries, and a single volume could take months to complete. As a result, books were expensive and relatively rare. Gutenberg's press, which combined reusable metal type with oil-based ink and a modified wine press, made it possible to produce hundreds of identical copies in a fraction of the time. Within fifty years, printing workshops had spread to more than two hundred European towns, and millions of books were in circulation. The consequences were far-reaching. Printed texts allowed scholars in different cities to work from identical versions of the same work, which made it easier to compare results and correct errors. Pamphlets spread religious and political ideas with unprecedented speed, contributing to the success of the Protestant Reformation. Nevertheless, historians warn against exaggerating the speed of these changes. Literacy rates remained low for centuries, so most people continued to encounter printed ideas indirectly, by hearing texts read aloud. It is also worth remembering that printing with movable type had been developed earlier in East Asia, notably in China and Korea, although the complexity of their writing systems limited its impact there. Gutenberg's achievement, then, lay less in inventing an entirely new idea than in creating a system that was efficient enough to transform European society.",
      tr: "Hareketli harflerle baskının Avrupa'da 1450 civarında Johannes Gutenberg tarafından başlatılması sıklıkla insanlık tarihinin dönüm noktalarından biri olarak tanımlanır. Bu yenilikten önce Avrupa'da kitaplar genellikle manastırlarda çalışan kâtipler tarafından elle kopyalanırdı ve tek bir ciltin tamamlanması aylar sürebilirdi. Bunun sonucunda kitaplar pahalı ve nispeten nadirdi. Yeniden kullanılabilir metal harfleri yağ bazlı mürekkep ve uyarlanmış bir şarap presiyle birleştiren Gutenberg'in matbaası, yüzlerce özdeş kopyayı çok daha kısa sürede üretmeyi mümkün kıldı. Elli yıl içinde matbaa atölyeleri iki yüzden fazla Avrupa kentine yayılmış ve milyonlarca kitap dolaşıma girmişti. Sonuçları geniş kapsamlıydı. Basılı metinler, farklı kentlerdeki akademisyenlerin aynı eserin özdeş versiyonları üzerinde çalışmasına olanak verdi; bu da sonuçları karşılaştırmayı ve hataları düzeltmeyi kolaylaştırdı. Broşürler dinî ve siyasi fikirleri benzeri görülmemiş bir hızla yayarak Protestan Reformu'nun başarısına katkıda bulundu. Bununla birlikte tarihçiler, bu değişimlerin hızını abartmaya karşı uyarıda bulunur. Okuryazarlık oranları yüzyıllarca düşük kaldı; bu yüzden insanların çoğu basılı fikirlerle dolaylı olarak, metinlerin yüksek sesle okunmasını dinleyerek karşılaşmaya devam etti. Hareketli harflerle baskının daha önce Doğu Asya'da, özellikle Çin ve Kore'de geliştirilmiş olduğunu da hatırlamakta yarar var; ancak oradaki yazı sistemlerinin karmaşıklığı etkisini sınırlamıştı. Öyleyse Gutenberg'in başarısı tamamen yeni bir fikir icat etmekten çok, Avrupa toplumunu dönüştürecek kadar verimli bir sistem yaratmasında yatıyordu.",
      glossary: [["movable type","hareketli harf (matbaa)"],["turning point","dönüm noktası"],["scribe","kâtip, yazıcı"],["monastery","manastır"],["volume","cilt"],["identical","özdeş, aynı"],["circulation","dolaşım"],["far-reaching","geniş kapsamlı"],["unprecedented","benzeri görülmemiş"],["exaggerate","abartmak"],["literacy","okuryazarlık"],["encounter","karşılaşmak"]],
      questions: [
        {
          id: "rd-10-q1", type: "reading", topic: "reading", level: 2,
          stem: "The passage is mainly about ----.",
          options: [
            "the life and education of Johannes Gutenberg",
            "the decline of monasteries in medieval Europe",
            "the writing systems used in China and Korea",
            "the causes of low literacy in early modern Europe",
            "the impact of Gutenberg's printing press and a balanced view of its significance"
          ],
          answer: 4,
          why: "Metin matbaanın etkilerini (kitapların yayılması, bilimsel karşılaştırma, Reformasyon) anlatıyor, sonra 'Nevertheless, historians warn against exaggerating…' diyerek okuryazarlık ve Doğu Asya örnekleriyle dengeli bir değerlendirme yapıyor. Doğru seçenek her ikisini de kapsar.",
          wrong: [
            "Metinde yok: Gutenberg'in hayatı ve eğitimi anlatılmıyor.",
            "Metinde yok: Manastırlar yalnızca kitapların eskiden kopyalandığı yer olarak geçiyor; gerilemeleri anlatılmıyor.",
            "Çok dar: Çin ve Kore yazı sistemleri yalnızca bir cümlede, matbaanın oradaki sınırlı etkisini açıklamak için anılıyor.",
            "Çok dar: Düşük okuryazarlık, değişimin hızını abartmamak gerektiğini gösteren bir ayrıntı; nedenleri tartışılmıyor.",
            ""
          ],
          tr: "Parça esas olarak ---- hakkındadır. → Gutenberg matbaasının etkisi ve öneminin dengeli bir değerlendirmesi.",
          keywords: [["impact","etki"],["balanced","dengeli"],["significance","önem"]],
          tip: "Metin bir görüşü sunup ardından 'historians warn against exaggerating' gibi bir düzeltme yapıyorsa, ana fikir seçeneğinde 'balanced/reconsidered' gibi bir ifade arayabilirsin."
        },
        {
          id: "rd-10-q2", type: "reading", topic: "reading", level: 2,
          stem: "According to the passage, one effect of printing on scholarship was that ----.",
          options: [
            "scholars no longer needed to read texts aloud",
            "researchers in different cities could work from the same versions of texts",
            "monasteries immediately stopped producing books",
            "errors in scholarly texts became impossible",
            "scholars were obliged to learn East Asian languages"
          ],
          answer: 1,
          why: "Metin: 'Printed texts allowed scholars in different cities to work from identical versions of the same work, which made it easier to compare results and correct errors.' 'identical versions' = 'the same versions'.",
          wrong: [
            "Metinde yok: Yüksek sesle okuma, okuryazar olmayan halkın fikirlerle tanışma yolu olarak anılıyor; akademisyenlerle ilgili değil.",
            "",
            "Metinde yok: Manastırların kitap üretimini bıraktığından söz edilmiyor.",
            "Aşırı (too extreme): Metin hataları düzeltmenin 'easier' hâle geldiğini söylüyor; hataların imkânsızlaştığını değil.",
            "Metinde yok: Doğu Asya dillerini öğrenme zorunluluğu yok."
          ],
          tr: "Parçaya göre matbaanın akademik çalışmalar üzerindeki etkilerinden biri ----. → Farklı kentlerdeki araştırmacıların metinlerin aynı versiyonları üzerinde çalışabilmesiydi.",
          keywords: [["scholarship","akademik çalışma, bilim"],["version","versiyon, nüsha"],["correct errors","hataları düzeltmek"]],
          tip: "'easier' gibi karşılaştırmalı ifadeleri 'impossible/always' gibi mutlak ifadelere çeviren seçenekler aşırıdır."
        },
        {
          id: "rd-10-q3", type: "reading", topic: "reading", level: 2,
          stem: "It can be inferred from the passage that in the period after Gutenberg's invention, ----.",
          options: [
            "most Europeans were able to read printed books by themselves",
            "books became even more expensive than before",
            "people who could not read might still be exposed to printed ideas",
            "printing spread to fewer than twenty European towns",
            "pamphlets had little influence on religious debates"
          ],
          answer: 2,
          why: "Metin: 'Literacy rates remained low for centuries, so most people continued to encounter printed ideas indirectly, by hearing texts read aloud.' Okuma bilmeyenler bile basılı fikirlerle dinleyerek karşılaşabiliyordu.",
          wrong: [
            "Çelişir: Okuryazarlık oranları yüzyıllarca düşük kaldı.",
            "Metinde yok/mantığa aykırı: Matbaa öncesi kitaplar pahalıydı; matbaa çok sayıda kopyayı hızla üretmeyi mümkün kıldı, kitapların pahalılaştığına dair bilgi yok.",
            "",
            "Çelişir: Elli yıl içinde atölyeler 'more than two hundred European towns' a yayıldı.",
            "Çelişir: Broşürler fikirleri benzeri görülmemiş hızla yaydı ve Reformasyonun başarısına katkıda bulundu."
          ],
          tr: "Parçadan, Gutenberg'in icadından sonraki dönemde ---- çıkarılabilir. → Okuma bilmeyen insanların da basılı fikirlerle karşılaşabildiği.",
          keywords: [["be exposed to","-e maruz kalmak, ile karşılaşmak"],["indirectly","dolaylı olarak"],["read aloud","yüksek sesle okumak"]],
          tip: "'so' ile bağlanan cümlelerde sonuç kısmı (most people encountered ideas indirectly) çıkarım sorularında sıkça paraphrase edilir."
        },
        {
          id: "rd-10-q4", type: "reading", topic: "reading", level: 2,
          stem: "The author's view of Gutenberg's achievement can best be described as ----.",
          options: [
            "dismissive, since the idea had already existed elsewhere",
            "exaggerated, presenting it as the sole cause of the Reformation",
            "uninterested in its social consequences",
            "appreciative but balanced, emphasising efficiency rather than originality",
            "hostile, blaming it for the persistence of low literacy"
          ],
          answer: 3,
          why: "Yazar matbaanın 'far-reaching' sonuçlarını kabul ediyor ama abartıya karşı uyarıyor ve son cümlede 'Gutenberg's achievement … lay less in inventing an entirely new idea than in creating a system that was efficient enough to transform European society' diyor: takdirkâr ama dengeli, özgünlükten çok verimliliği vurgulayan bir görüş.",
          wrong: [
            "Çelişir: Yazar fikrin Doğu Asya'da daha önce var olduğunu belirtse de başarıyı küçümsemiyor; Avrupa toplumunu dönüştürdüğünü söylüyor.",
            "Çelişir: Yazar abartmaya karşı uyarıyor; broşürlerin Reformasyona yalnızca 'contributing' (katkıda bulunduğunu) söylüyor, tek neden demiyor.",
            "Çelişir: Yazar toplumsal sonuçları (Reformasyon, akademik çalışma, okuryazarlık) ayrıntılı olarak tartışıyor.",
            "",
            "Çelişir: Düşük okuryazarlık matbaanın etkisini sınırlayan bir etken olarak anılıyor; matbaa bunun için suçlanmıyor."
          ],
          tr: "Yazarın Gutenberg'in başarısına ilişkin görüşü en iyi ---- olarak tanımlanabilir. → Takdirkâr ama dengeli; özgünlükten çok verimliliği vurgulayan.",
          keywords: [["appreciative","takdirkâr"],["originality","özgünlük"],["efficiency","verimlilik"]],
          tip: "'less X than Y' yapısı 'X'ten çok Y' demektir; yazarın asıl vurgusu Y'dedir. Tutum sorularında bu tür yapılar belirleyicidir."
        }
      ]
    },
    {
      id: "rd-11", type: "reading", topic: "reading", level: 3,
      title: "Does Language Shape Thought?", field: "dilbilim",
      text: "Does the language we speak shape the way we think? This question, often associated with the linguists Edward Sapir and Benjamin Lee Whorf, has provoked heated debate for nearly a century. In its strongest form, sometimes called linguistic determinism, the hypothesis claims that language strictly limits thought, so that speakers cannot conceive of distinctions their language does not express. This version is now rejected by most researchers, not least because people regularly invent new words for new concepts and can translate ideas between languages. A weaker version, however, has received considerable empirical support. It holds that language can influence habitual patterns of attention and memory. Speakers of some Australian Aboriginal languages, such as Guugu Yimithirr, describe locations using cardinal directions rather than terms like 'left' and 'right', saying, for instance, that a cup is to the north of a plate. Studies indicate that these speakers maintain a remarkably accurate sense of direction, even in unfamiliar surroundings. Similarly, speakers of languages which make an obligatory distinction between light blue and dark blue, such as Russian, have been shown to discriminate between these shades slightly faster than English speakers. Such effects, however, are usually modest and can be reduced when participants perform a demanding verbal task at the same time, which suggests that language influences perception partly through ongoing verbal processing. The current consensus, therefore, is that language does not imprison thought but may guide it in subtle ways.",
      tr: "Konuştuğumuz dil düşünme biçimimizi şekillendirir mi? Genellikle dilbilimciler Edward Sapir ve Benjamin Lee Whorf ile ilişkilendirilen bu soru, yaklaşık bir yüzyıldır hararetli tartışmalara yol açmaktadır. Bazen dilsel belirlenimcilik olarak adlandırılan en güçlü biçiminde hipotez, dilin düşünceyi katı biçimde sınırladığını, öyle ki konuşucuların dillerinin ifade etmediği ayrımları kavrayamayacağını ileri sürer. Bu versiyon, özellikle insanlar yeni kavramlar için düzenli olarak yeni kelimeler icat ettiği ve fikirleri diller arasında çevirebildiği için, bugün araştırmacıların çoğu tarafından reddedilmektedir. Ancak daha zayıf bir versiyon önemli ölçüde deneysel destek görmüştür. Bu versiyona göre dil, alışkanlık hâline gelmiş dikkat ve bellek örüntülerini etkileyebilir. Guugu Yimithirr gibi bazı Avustralya Aborjin dillerinin konuşucuları, konumları 'sol' ve 'sağ' gibi terimler yerine ana yönleri kullanarak tarif eder; örneğin bir fincanın bir tabağın kuzeyinde olduğunu söylerler. Çalışmalar, bu konuşucuların alışık olmadıkları ortamlarda bile dikkat çekici derecede doğru bir yön duygusunu koruduğunu göstermektedir. Benzer şekilde, Rusça gibi açık mavi ile koyu mavi arasında zorunlu bir ayrım yapan dillerin konuşucularının bu tonları İngilizce konuşuculardan biraz daha hızlı ayırt ettiği gösterilmiştir. Ancak bu tür etkiler genellikle küçüktür ve katılımcılar aynı anda zorlu bir sözel görev yaptığında azalabilir; bu da dilin algıyı kısmen süregiden sözel işlemleme yoluyla etkilediğini düşündürür. Bu nedenle mevcut uzlaşı, dilin düşünceyi hapsetmediği, ancak onu ince yollarla yönlendirebileceği yönündedir.",
      glossary: [["provoke","yol açmak, kışkırtmak"],["hypothesis","hipotez, varsayım"],["determinism","belirlenimcilik"],["conceive of","kavramak, tasavvur etmek"],["empirical","deneysel, gözleme dayalı"],["habitual","alışılmış, alışkanlık hâline gelmiş"],["cardinal directions","ana yönler (kuzey, güney, doğu, batı)"],["obligatory","zorunlu"],["discriminate between","arasında ayrım yapmak"],["modest","küçük, ılımlı"],["consensus","uzlaşı, fikir birliği"],["subtle","ince, belli belirsiz"]],
      questions: [
        {
          id: "rd-11-q1", type: "reading", topic: "reading", level: 3,
          stem: "The passage mainly argues that ----.",
          options: [
            "language strictly determines what people are able to think",
            "Russian speakers perceive far more colours than English speakers",
            "although language does not limit thought absolutely, it can influence it in subtle ways",
            "Aboriginal languages are more advanced than European languages",
            "translation between languages is essentially impossible"
          ],
          answer: 2,
          why: "Metin güçlü versiyonun reddedildiğini, zayıf versiyonun ise desteklendiğini anlatıyor ve 'language does not imprison thought but may guide it in subtle ways' sonucuyla bitiyor. Doğru seçenek bu sonucun paraphrase'idir.",
          wrong: [
            "Çelişir: Bu, metnin 'now rejected by most researchers' dediği güçlü versiyondur.",
            "Aşırı: Rusça konuşucular iki mavi tonunu yalnızca 'slightly faster' ayırt ediyor; 'far more colours' algıladıkları söylenmiyor.",
            "",
            "Metinde yok: Dillerin üstünlüğü karşılaştırılmıyor.",
            "Çelişir: İnsanların 'can translate ideas between languages' olduğu, güçlü versiyonu çürüten kanıt olarak sunuluyor."
          ],
          tr: "Parça esas olarak ---- savunmaktadır. → Dil düşünceyi mutlak olarak sınırlamasa da onu ince yollarla etkileyebilir.",
          keywords: [["absolutely","kesinlikle, mutlak olarak"],["influence","etkilemek"],["subtle","ince"]],
          tip: "Metin 'therefore/the current consensus' ile bir sonuçla bitiyorsa ana fikir sorusunun cevabı çoğunlukla bu cümlenin paraphrase'idir."
        },
        {
          id: "rd-11-q2", type: "reading", topic: "reading", level: 2,
          stem: "According to the passage, speakers of Guugu Yimithirr ----.",
          options: [
            "are unable to distinguish between light and dark blue",
            "frequently lose their way in unfamiliar places",
            "use the words for 'left' and 'right' more often than English speakers",
            "describe the positions of objects in terms of compass directions",
            "reject the idea that language influences thought"
          ],
          answer: 3,
          why: "Metin: 'describe locations using cardinal directions rather than terms like left and right, saying, for instance, that a cup is to the north of a plate.' Cardinal directions = compass directions (kuzey, güney vb.).",
          wrong: [
            "Metinde yok: Mavi tonları Rusça konuşucularla ilgili örnekte geçiyor.",
            "Çelişir: 'maintain a remarkably accurate sense of direction, even in unfamiliar surroundings'.",
            "Çelişir: Sol/sağ yerine ana yönleri kullanırlar ('rather than').",
            "",
            "Metinde yok: Konuşucuların hipotez hakkındaki görüşleri sorulmuyor; onlar araştırmanın konusudur."
          ],
          tr: "Parçaya göre Guugu Yimithirr konuşucuları ----. → Nesnelerin konumlarını pusula yönleriyle tarif ederler.",
          keywords: [["cardinal directions","ana yönler"],["compass","pusula"],["location","konum"]],
          tip: "Özel isimler (Guugu Yimithirr) taramayı kolaylaştırır: ismi bul, yalnızca o cümleyi ve bir sonrakini dikkatle oku."
        },
        {
          id: "rd-11-q3", type: "reading", topic: "reading", level: 3,
          stem: "It can be inferred from the passage that if Russian speakers perform a difficult verbal task while comparing shades of blue, ----.",
          options: [
            "their advantage in distinguishing the shades is likely to decrease",
            "they will no longer be able to see the colour blue at all",
            "they will discriminate the shades much faster than before",
            "English speakers will lose their ability to name colours",
            "the effect of language on perception will become stronger"
          ],
          answer: 0,
          why: "Metin bu etkilerin 'can be reduced when participants perform a demanding verbal task at the same time' olduğunu söylüyor. Rusça konuşucuların ton ayırt etmedeki küçük üstünlüğü de bu etkilerden biridir; dolayısıyla sözel görev sırasında azalması beklenir.",
          wrong: [
            "",
            "Aşırı ve metinde yok: Etkinin azalması mavi rengi görememek anlamına gelmez.",
            "Çelişir: Sözel görev etkiyi artırmaz, azaltır.",
            "Metinde yok: Deney Rusça konuşucularla ilgili; İngilizce konuşucuların renk adlandırma yeteneğinden söz edilmiyor.",
            "Çelişir: Etki 'can be reduced' — güçlenmez, zayıflar."
          ],
          tr: "Parçadan, Rusça konuşanlar mavi tonlarını karşılaştırırken zor bir sözel görev yaparlarsa ---- çıkarılabilir. → Tonları ayırt etmedeki üstünlüklerinin muhtemelen azalacağı.",
          keywords: [["demanding","zorlu, yorucu"],["verbal task","sözel görev"],["decrease","azalmak"]],
          tip: "Çıkarım sorusu metindeki genel kuralı (such effects can be reduced…) somut bir örneğe (Russian speakers) uygulamanı isteyebilir."
        },
        {
          id: "rd-11-q4", type: "reading", topic: "reading", level: 2,
          stem: "The phrase 'This version' in the passage refers to ----.",
          options: [
            "the weaker form of the hypothesis",
            "the translation of ideas between languages",
            "research on spatial orientation",
            "the current consensus among linguists",
            "the strong claim that language strictly limits thought"
          ],
          answer: 4,
          why: "Önceki cümle hipotezin 'strongest form'unu, yani dilin düşünceyi 'strictly limits' ettiği iddiasını anlatıyor. 'This version is now rejected…' bu güçlü versiyona döner; hemen ardından 'A weaker version, however…' ile karşıtı tanıtılıyor.",
          wrong: [
            "Zayıf versiyon 'This version' dan SONRA ve 'however' ile karşıt olarak tanıtılıyor; ayrıca reddedilen değil desteklenen versiyondur.",
            "Çeviri, güçlü versiyonun reddedilme NEDENİ olarak geçiyor; bir 'versiyon' değil.",
            "Mekânsal yönelim araştırması metnin ilerisinde, zayıf versiyonu destekleyen bir örnek.",
            "Uzlaşı metnin son cümlesinde; gönderim geriye doğru yapılır.",
            ""
          ],
          tr: "Parçadaki 'This version' ifadesi ---- gönderme yapar. → dilin düşünceyi katı biçimde sınırladığı yönündeki güçlü iddiaya.",
          keywords: [["version","versiyon, biçim"],["strictly","katı biçimde"],["reject","reddetmek"]],
          tip: "'This + isim' (this version, this view, this approach) hemen önceki cümlede anlatılan kavrama döner; sonra gelen 'however' cümlesi genellikle onun karşıtıdır."
        }
      ]
    },
    {
      id: "rd-12", type: "reading", topic: "reading", level: 2,
      title: "Finding Worlds in the Shadows", field: "uzay",
      text: "Until the 1990s, astronomers could only speculate about whether planets existed around stars other than the Sun. Today, more than five thousand such worlds, known as exoplanets, have been confirmed, and the majority of them were discovered using a technique called the transit method. The principle is simple. When a planet passes directly between its star and an observer, it blocks a tiny fraction of the star's light, causing a slight, temporary dip in brightness. By measuring how much the light decreases, astronomers can estimate the size of the planet relative to its star, and by timing how often the dip recurs, they can determine the length of the planet's orbit. Space telescopes such as Kepler and TESS have monitored hundreds of thousands of stars in this way. The method does have limitations, however. A transit can only be observed if the planet's orbit is aligned almost exactly with our line of sight, which means that most planetary systems remain invisible to this technique. In addition, other phenomena, such as pairs of stars eclipsing each other, can produce similar dips, so candidates must be confirmed by independent observations. Despite these drawbacks, transits offer a further advantage: when starlight passes through a planet's atmosphere during a transit, certain wavelengths are absorbed by the gases present. Analysing this light allows scientists to identify molecules such as water vapour or carbon dioxide, an essential step in the search for potentially habitable worlds.",
      tr: "1990'lara kadar gökbilimciler Güneş dışındaki yıldızların çevresinde gezegen olup olmadığı konusunda yalnızca tahmin yürütebiliyordu. Bugün ötegezegen olarak bilinen bu tür dünyalardan beş binden fazlası doğrulanmıştır ve bunların çoğunluğu geçiş yöntemi adı verilen bir teknikle keşfedilmiştir. İlke basittir. Bir gezegen yıldızı ile bir gözlemci arasından tam olarak geçtiğinde, yıldızın ışığının küçük bir kısmını engelleyerek parlaklıkta hafif ve geçici bir düşüşe neden olur. Gökbilimciler ışığın ne kadar azaldığını ölçerek gezegenin yıldızına göre büyüklüğünü tahmin edebilir, düşüşün ne sıklıkla yinelendiğini zamanlayarak da gezegenin yörünge süresini belirleyebilir. Kepler ve TESS gibi uzay teleskopları yüz binlerce yıldızı bu şekilde izlemiştir. Ancak yöntemin sınırlamaları da vardır. Bir geçiş ancak gezegenin yörüngesi bizim görüş hattımızla neredeyse tam olarak hizalıysa gözlemlenebilir; bu da gezegen sistemlerinin çoğunun bu teknik için görünmez kaldığı anlamına gelir. Ayrıca birbirini örten yıldız çiftleri gibi başka olgular da benzer düşüşler oluşturabilir; bu yüzden adayların bağımsız gözlemlerle doğrulanması gerekir. Bu sakıncalara rağmen geçişler ek bir avantaj sunar: Bir geçiş sırasında yıldız ışığı gezegenin atmosferinden geçtiğinde, belirli dalga boyları orada bulunan gazlar tarafından soğurulur. Bu ışığı analiz etmek, bilim insanlarının su buharı ya da karbondioksit gibi molekülleri belirlemesine olanak tanır; bu da potansiyel olarak yaşanabilir dünyaların aranmasında temel bir adımdır.",
      glossary: [["speculate","tahmin yürütmek, spekülasyon yapmak"],["confirm","doğrulamak"],["transit","geçiş (gezegenin yıldız önünden geçmesi)"],["fraction","küçük bir kısım, kesir"],["temporary","geçici"],["recur","yinelenmek, tekrar etmek"],["orbit","yörünge"],["monitor","izlemek"],["align","hizalamak"],["eclipse","örtmek, tutulma"],["candidate","aday"],["habitable","yaşanabilir"]],
      questions: [
        {
          id: "rd-12-q1", type: "reading", topic: "reading", level: 2,
          stem: "The passage is mainly concerned with ----.",
          options: [
            "the history of the Kepler space telescope",
            "how the transit method is used to detect and study exoplanets",
            "proving that life exists on planets outside the solar system",
            "the reasons why pairs of stars eclipse each other",
            "the processes by which planetary systems form"
          ],
          answer: 1,
          why: "Metin geçiş yönteminin ilkesini, ölçtüğü şeyleri, sınırlamalarını ve atmosfer analizi avantajını anlatıyor. Hepsi 'geçiş yönteminin ötegezegenleri bulmak ve incelemek için nasıl kullanıldığı' başlığı altında toplanır.",
          wrong: [
            "Çok dar: Kepler yalnızca bir örnek teleskop olarak tek cümlede anılıyor.",
            "",
            "Aşırı ve metinde yok: Metin yalnızca 'potentially habitable worlds' aramasından söz ediyor; yaşamın varlığını kanıtlamıyor.",
            "Çok dar: Örten yıldız çiftleri yalnızca yanıltıcı sinyallere bir örnek; nedenleri açıklanmıyor.",
            "Metinde yok: Gezegen sistemlerinin oluşumundan söz edilmiyor."
          ],
          tr: "Parça esas olarak ---- ile ilgilidir. → Geçiş yönteminin ötegezegenleri saptamak ve incelemek için nasıl kullanıldığı.",
          keywords: [["detect","saptamak"],["exoplanet","ötegezegen"],["method","yöntem"]],
          tip: "'prove' içeren ana fikir seçenekleri, metin 'potentially, may, search for' gibi temkinli ifadeler kullanıyorsa aşırıdır."
        },
        {
          id: "rd-12-q2", type: "reading", topic: "reading", level: 2,
          stem: "According to the passage, measuring how often a star's brightness dips allows astronomers to determine ----.",
          options: [
            "the surface temperature of the planet",
            "the chemical composition of the planet's atmosphere",
            "the size of the planet relative to its star",
            "the distance between the star and the Earth",
            "how long the planet takes to complete one orbit"
          ],
          answer: 4,
          why: "Metin: 'by timing how often the dip recurs, they can determine the length of the planet's orbit.' 'length of the orbit' burada yörünge süresi, yani gezegenin bir turu ne kadar sürede tamamladığıdır.",
          wrong: [
            "Metinde yok: Gezegenin sıcaklığından söz edilmiyor.",
            "Yanlış eşleştirme: Atmosfer bileşimi düşüşün sıklığından değil, atmosferden geçen ışığın analizinden bulunur.",
            "Yanlış eşleştirme: Büyüklük, ışığın NE KADAR azaldığından ('how much the light decreases') tahmin edilir, ne sıklıkla azaldığından değil.",
            "Metinde yok: Yıldızın Dünya'ya uzaklığından söz edilmiyor.",
            ""
          ],
          tr: "Parçaya göre bir yıldızın parlaklığının ne sıklıkla düştüğünü ölçmek, gökbilimcilerin ---- belirlemesine olanak tanır. → gezegenin bir yörüngeyi ne kadar sürede tamamladığını.",
          keywords: [["recur","yinelenmek"],["orbit","yörünge"],["brightness","parlaklık"]],
          tip: "Metin iki ölçümü iki sonuçla eşleştiriyorsa (how much → size, how often → orbit), çeldiriciler bunları çaprazlar. Eşleşmeyi metinde tek tek kontrol et."
        },
        {
          id: "rd-12-q3", type: "reading", topic: "reading", level: 2,
          stem: "It can be inferred from the passage that the exoplanets discovered by the transit method ----.",
          options: [
            "include every planet that orbits nearby stars",
            "have become fewer since the launch of TESS",
            "are fewer than those found by all other methods combined",
            "represent only a portion of the planets that actually exist",
            "have all been confirmed without further observations"
          ],
          answer: 3,
          why: "Metin 'most planetary systems remain invisible to this technique' diyor, çünkü geçiş yalnızca yörünge görüş hattımızla hizalıysa görülebilir. Buradan bu yöntemle bulunan gezegenlerin var olan gezegenlerin yalnızca bir kısmı olduğu çıkar.",
          wrong: [
            "Çelişir: Gezegen sistemlerinin çoğu bu teknikle görülemez.",
            "Metinde yok: TESS'in fırlatılmasından sonra keşiflerin azaldığına dair bilgi yok.",
            "Çelişir: Ötegezegenlerin 'the majority' si bu yöntemle bulundu; yani bu yöntemle bulunanlar diğer yöntemlerin toplamından fazladır.",
            "",
            "Çelişir: 'candidates must be confirmed by independent observations'."
          ],
          tr: "Parçadan, geçiş yöntemiyle keşfedilen ötegezegenlerin ---- çıkarılabilir. → Gerçekte var olan gezegenlerin yalnızca bir kısmını temsil ettiği.",
          keywords: [["portion","kısım, pay"],["invisible","görünmez"],["represent","temsil etmek"]],
          tip: "'which means that…' ile başlayan yan cümleler genellikle bir sonucu verir ve çıkarım sorusunun kanıtıdır."
        },
        {
          id: "rd-12-q4", type: "reading", topic: "reading", level: 2,
          stem: "The phrase 'Despite these drawbacks' in the passage introduces ----.",
          options: [
            "a benefit of the method that is presented in contrast to its limitations",
            "a further limitation of the transit method",
            "an example of stars eclipsing each other",
            "a summary of the history of astronomy",
            "a reason why the method should be abandoned"
          ],
          answer: 0,
          why: "'these drawbacks' önceki iki sınırlamaya (hizalanma zorunluluğu, yanıltıcı düşüşler) döner; 'Despite' zıtlık bildirir ve ardından 'transits offer a further advantage' (atmosfer analizi) gelir. Yani ifade, sınırlamalara karşıt olarak bir yararı tanıtır.",
          wrong: [
            "",
            "Çelişir: 'Despite' sonrası bir sınırlama değil, 'advantage' geliyor.",
            "Örten yıldızlar ÖNCEKİ cümlede, sınırlamalardan biri olarak anıldı; bu ifade yeni bir örneğe geçmiyor.",
            "Metinde yok: Ardından astronomi tarihinin özeti gelmiyor.",
            "Çelişir: 'Despite' yöntemi savunmak için kullanılıyor; yöntemin bırakılması önerilmiyor."
          ],
          tr: "Parçadaki 'Despite these drawbacks' ifadesi ---- tanıtır. → Yöntemin sınırlamalarına karşıt olarak sunulan bir yararını.",
          keywords: [["despite","-e rağmen"],["drawback","sakınca"],["in contrast to","-in aksine, -e karşıt olarak"]],
          tip: "Despite / in spite of / although / even though → zıtlık. Ardından gelen bilgi, önceki bilginin beklentisinin tersidir (sakınca → avantaj)."
        }
      ]
    }
  ]);
})(window.YDS_DATA);
