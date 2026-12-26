// pr1.js — ek alıştırma: diyalog, anlamca en yakın cümle, paragraf tamamlama, anlam bütünlüğünü bozan cümle (16'şar).
// Özgün içeriktir; ÖSYM sorusu değildir.
window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.questions = (D.questions || []).concat([
    {
      id: "pr1-dl-1", type: "dialogue", topic: "dialogue", level: 2,
      stem: "Deniz: The journal has rejected my article, even though both reviewers liked the research question.\nLaura: That's disappointing. Did the editor explain the decision?\nDeniz: ----\nLaura: Then it may be worth collecting more data before you submit it elsewhere.",
      options: [
        "Yes, she felt that the topic fell outside the scope of the journal.",
        "No, and she hasn't replied to any of the e-mails I've sent her since.",
        "Yes, she thought that the introduction was confusing and badly organised.",
        "Yes, she said the sample was too small to support my conclusions.",
        "Yes, she told me that both reviewers were leading experts in the field."
      ],
      answer: 3,
      why: "Laura'nın \"Then ... collecting more data\" önerisi, sorunun veri yetersizliği olduğunu gösterir. Bunu yalnızca örneklemin küçük olduğunu söyleyen cümle karşılar.",
      wrong: [
        "Konu dergiye uymuyorsa çözüm daha fazla veri toplamak değil, başka dergi seçmektir.",
        "Gerekçe bilinmiyorsa Laura \"o hâlde daha fazla veri topla\" sonucuna varamaz.",
        "Giriş bölümünün kötü yazılmış olması veri toplamayı değil, metni yeniden yazmayı gerektirir.",
        "",
        "Hakemlerin uzmanlığı ret kararını açıklamaz ve sonraki öneriye zemin hazırlamaz."
      ],
      tr: "Deniz: İki hakem de araştırma sorusunu beğendiği hâlde dergi makalemi reddetti.\nLaura: Bu üzücü. Editör kararını açıkladı mı?\nDeniz: Evet, örneklemin vardığım sonuçları desteklemek için fazla küçük olduğunu söyledi.\nLaura: O hâlde başka bir yere göndermeden önce daha fazla veri toplamaya değebilir.",
      keywords: [["reviewer","hakem, değerlendiren kişi"],["sample","örneklem"],["submit","göndermek, sunmak"]],
      tip: "\"Then ...\" ile başlayan öneri, boşluktaki soruna çözümdür: çözümden soruna geri git."
    },
    {
      id: "pr1-dl-2", type: "dialogue", topic: "dialogue", level: 2,
      stem: "Curator: A museum in Lisbon has agreed to return the bronze statues taken from our region a century ago.\nJournalist: Will they be displayed here as soon as they arrive?\nCurator: ----\nJournalist: So visitors may have to wait until next year to see them.",
      options: [
        "Not immediately; they'll have to be restored first, which could take many months.",
        "Certainly; the gallery has been ready for them since the beginning of last month.",
        "Yes, and we expect a record number of visitors at the opening later this week.",
        "Actually, the museum in Lisbon has always insisted on keeping them permanently.",
        "No, they're going to be sold to a private collector as soon as they get here."
      ],
      answer: 0,
      why: "Gazetecinin \"So visitors may have to wait\" çıkarımı bir gecikmeye tepkidir. Restorasyonun aylar süreceği bilgisi hem soruyu yanıtlar hem bu gecikmeyi açıklar.",
      wrong: [
        "",
        "Galeri hazırsa ve heykeller hemen sergilenecekse ziyaretçilerin beklemesi gerekmez.",
        "Açılış bu haftaysa \"gelecek yıla kadar beklemek\" çelişkili olur.",
        "İlk satırda müzenin heykelleri iade etmeyi kabul ettiği söyleniyor; bununla çelişir.",
        "Özel koleksiyoncuya satılacaklarsa ziyaretçiler onları gelecek yıl da göremez."
      ],
      tr: "Küratör: Lizbon'daki bir müze, bölgemizden yüz yıl önce alınan bronz heykelleri iade etmeyi kabul etti.\nGazeteci: Gelir gelmez burada sergilenecekler mi?\nKüratör: Hemen değil; önce restore edilmeleri gerekecek, bu da aylar sürebilir.\nGazeteci: Yani ziyaretçiler onları görmek için gelecek yıla kadar beklemek zorunda kalabilir.",
      keywords: [["curator","küratör"],["restore","restore etmek, onarmak"],["display","sergilemek"]],
      tip: "\"So ...\" ile başlayan satır bir çıkarımdır; boşluk bu çıkarımın dayanağını vermelidir."
    },
    {
      id: "pr1-dl-3", type: "dialogue", topic: "dialogue", level: 3,
      stem: "Doctor: We now carry out nearly a third of our consultations by video.\nVisitor: ----\nDoctor: Quite the opposite, in fact. Patients over seventy have been among the keenest users.",
      options: [
        "That must have saved your elderly patients a great many tiring journeys.",
        "How much has the clinic had to spend on equipment for these calls?",
        "Your older patients must be absolutely delighted with this arrangement.",
        "Which of your departments was the first to introduce the new system?",
        "I suppose older people must be finding it hard to adapt to that."
      ],
      answer: 4,
      why: "\"Quite the opposite\" boşluktaki yargının tersinin geçerli olduğunu bildirir. Yaşlılar en istekli kullanıcılarsa, ziyaretçi onların uyum sağlamakta zorlandığını sanmış olmalıdır.",
      wrong: [
        "Bu olumlu bir tahmindir; \"tam tersi\" denirse yaşlıların istekli kullanıcı olmasıyla bağ kopar.",
        "Miktar soran bir soruya \"tam tersi\" diye yanıt verilemez.",
        "Doktorun ikinci cümlesi bunu doğrular; oysa \"Quite the opposite\" karşı çıkıldığını gösterir.",
        "Hangi bölüm olduğunu soran bir soruya \"tam tersi\" yanıtı uymaz.",
        ""
      ],
      tr: "Doktor: Artık muayenelerimizin neredeyse üçte birini görüntülü yapıyoruz.\nZiyaretçi: Sanırım yaşlılar buna uyum sağlamakta zorlanıyordur.\nDoktor: Aslında tam tersi. Yetmiş yaş üstü hastalar en istekli kullanıcılar arasında.",
      keywords: [["consultation","muayene, danışma"],["adapt to","-e uyum sağlamak"],["keen","istekli, hevesli"]],
      tip: "\"Quite the opposite / On the contrary\" görünce boşlukta, sonraki cümlenin ters anlamlısını ara."
    },
    {
      id: "pr1-dl-4", type: "dialogue", topic: "dialogue", level: 2,
      stem: "Student: My survey shows that pet owners are happier, so I'll conclude that pets make people happy.\nSupervisor: ----\nStudent: You mean that happier people might simply be more likely to get a pet in the first place?\nSupervisor: Exactly. You'd need to follow the same people over time to find out.",
      options: [
        "Excellent; that is precisely the kind of claim your data allow you to make.",
        "Be careful; the relationship could just as well run in the other direction.",
        "You should also have asked your participants what kind of animals they owned.",
        "Fine, but don't forget to mention that keeping a pet can be very expensive.",
        "I'm afraid your sample is too small to represent the population as a whole."
      ],
      answer: 1,
      why: "Öğrenci \"You mean that ...\" ile danışmanın sözünü açıyor: belki mutluluk hayvan sahibi olmaya yol açıyordur. Bu, ilişkinin ters yönde de olabileceği uyarısının açılımıdır.",
      wrong: [
        "Danışman sonucu onaylasaydı öğrenci ters yönde bir açıklama dile getirmezdi.",
        "",
        "Hayvan türü, neden-sonuç yönüyle ilgili \"You mean that ...\" yorumunu doğurmaz.",
        "Maliyet konusu, mutlu insanların hayvan edinmeye daha yatkın olmasıyla ilgisizdir.",
        "Örneklem büyüklüğü başka bir sorundur; öğrencinin yorumu ilişkinin yönüyle ilgilidir."
      ],
      tr: "Öğrenci: Anketim evcil hayvan sahiplerinin daha mutlu olduğunu gösteriyor; bu yüzden hayvanların insanları mutlu ettiği sonucuna varacağım.\nDanışman: Dikkatli ol; ilişki pekâlâ ters yönde de işliyor olabilir.\nÖğrenci: Yani daha mutlu insanların zaten evcil hayvan edinme olasılığı daha yüksek olabilir mi diyorsunuz?\nDanışman: Aynen. Bunu anlamak için aynı kişileri zaman içinde izlemen gerekir.",
      keywords: [["conclude","sonucuna varmak"],["in the first place","zaten, en başta"],["supervisor","danışman"]],
      tip: "\"You mean ...?\" boşluktaki cümlenin başka sözlerle açıklamasıdır; aynı fikri genel biçimde veren seçeneği bul."
    },
    {
      id: "pr1-dl-5", type: "dialogue", topic: "dialogue", level: 2,
      stem: "Mia: Our company wants staff to take the train instead of flying on routes under 600 kilometres.\nBurak: Doesn't that mean wasting half a day every time?\nMia: ----\nBurak: I hadn't thought of that. With check-in and security, flying probably isn't any faster after all.",
      options: [
        "Perhaps, but the company is willing to accept that for environmental reasons.",
        "Yes, which is why most of my colleagues are strongly opposed to the new rule.",
        "Not if you count the time you spend getting to the airport and waiting there.",
        "It might, although you can at least enjoy the scenery along the way.",
        "No, because train tickets are considerably cheaper than they used to be."
      ],
      answer: 2,
      why: "Burak son satırda check-in ve güvenlik süresini hesaba katıyor. Bunu aklına getiren, havaalanına gitme ve bekleme süresinden söz eden cümledir.",
      wrong: [
        "Çevresel gerekçe zaman kaybını kabul eder; Burak'ın \"uçmak daha hızlı değil\" sonucuna götürmez.",
        "Zaman kaybını doğrular; Burak'ın fikrini değiştirmesini açıklamaz.",
        "",
        "Manzara, havaalanındaki işlemlerin süresiyle ilgili sonuca bağlanmaz.",
        "Bilet fiyatı, zamanla ilgili soruyu yanıtlamaz."
      ],
      tr: "Mia: Şirketimiz 600 kilometrenin altındaki hatlarda personelin uçak yerine trene binmesini istiyor.\nBurak: Bu, her seferinde yarım günü boşa harcamak demek değil mi?\nMia: Havaalanına gitmek ve orada beklemek için harcadığın zamanı sayarsan değil.\nBurak: Bunu düşünmemiştim. Check-in ve güvenlik de hesaba katılınca uçmak muhtemelen hiç de daha hızlı değil.",
      keywords: [["staff","personel"],["route","güzergâh, hat"],["after all","sonuçta, aslında"]],
      tip: "\"I hadn't thought of that\" yeni bir bakış açısına tepkidir; ardından gelen ayrıntı bu bakış açısını ele verir."
    },
    {
      id: "pr1-dl-6", type: "dialogue", topic: "dialogue", level: 1,
      stem: "Parent: My daughter is two and mixes Turkish and English words in the same sentence. Should I use only one language with her?\nTherapist: There's no need. Mixing is perfectly normal at that age.\nParent: ----\nTherapist: Usually by about four, though it varies from child to child.",
      options: [
        "When do children generally learn to keep the two languages apart?",
        "How many languages is a child able to learn at the same time?",
        "Why do children combine words from two different languages like this?",
        "Would it help her if I read stories to her in both languages every night?",
        "How often do you think I should bring her in for a check-up?"
      ],
      answer: 0,
      why: "\"Usually by about four\" bir yaş/zaman bildirir; bu yüzden boşlukta \"When\" sorusu olmalıdır. İki dili ayırmayı ne zaman öğrendikleri, karıştırma konusunu da sürdürür.",
      wrong: [
        "",
        "Sayı soran bir soruya \"genellikle dört yaşına kadar\" yanıtı verilmez.",
        "Neden sorusu bir yaş bilgisiyle yanıtlanmaz.",
        "Evet/hayır sorusudur; yanıt ise bir zaman bildiriyor.",
        "Sıklık sorusuna \"by about four\" (dört yaş civarına kadar) denemez."
      ],
      tr: "Ebeveyn: Kızım iki yaşında ve aynı cümlede Türkçe ve İngilizce sözcükleri karıştırıyor. Onunla yalnızca tek dil mi kullanmalıyım?\nTerapist: Gerek yok. O yaşta karıştırmak son derece normal.\nEbeveyn: Çocuklar genellikle iki dili birbirinden ayırmayı ne zaman öğrenir?\nTerapist: Çocuktan çocuğa değişse de genellikle dört yaş civarına kadar.",
      keywords: [["keep apart","ayrı tutmak"],["vary","değişmek"],["perfectly normal","son derece normal"]],
      tip: "Sonraki satır zaman, sayı ya da neden veriyorsa boşluktaki soru sözcüğünü buradan çıkar."
    },
    {
      id: "pr1-dl-7", type: "dialogue", topic: "dialogue", level: 2,
      stem: "Analyst: Since we moved to an open-plan office, face-to-face conversations have actually dropped.\nManager: That's odd. Wasn't the whole point to encourage people to talk to each other?\nAnalyst: ----\nManager: Then perhaps we should provide a few small rooms where they won't be overheard.",
      options: [
        "It was, and the latest figures show that it has worked extremely well.",
        "No, the main aim was to cut the amount of money we were spending on rent.",
        "It was, but the new chairs are far less comfortable.",
        "It was, but people feel they have no privacy, so they send messages instead.",
        "It was, but several members of the team have been on leave since the move."
      ],
      answer: 3,
      why: "Yönetici \"where they won't be overheard\" diyerek mahremiyet sorununa çözüm öneriyor. Sorunu dile getiren, çalışanların mahremiyet bulamayıp mesajlaştığını söyleyen cümledir.",
      wrong: [
        "Analist ilk satırda konuşmaların azaldığını söyledi; \"çok işe yaradı\" bununla çelişir.",
        "Kira tasarrufu, duyulmadan konuşulacak odalar önerisine yol açmaz.",
        "Sandalye sorunu, başkalarınca duyulmama ihtiyacıyla ilgisizdir.",
        "",
        "İzinli çalışanlar sorunu, küçük odalar sağlanarak çözülmez."
      ],
      tr: "Analist: Açık ofise geçtiğimizden beri yüz yüze konuşmalar aslında azaldı.\nYönetici: Bu tuhaf. Asıl amaç insanları birbiriyle konuşmaya teşvik etmek değil miydi?\nAnalist: Öyleydi ama insanlar mahremiyetleri olmadığını hissediyor, bu yüzden konuşmak yerine mesaj gönderiyorlar.\nYönetici: O hâlde belki de söylediklerinin duyulmayacağı birkaç küçük oda sağlamalıyız.",
      keywords: [["open-plan office","açık ofis"],["privacy","mahremiyet"],["overhear","kulak misafiri olmak"]],
      tip: "Önerilen çözümdeki anahtar sözcüğü (overheard) sorunun adıyla (privacy) eşleştir."
    },
    {
      id: "pr1-dl-8", type: "dialogue", topic: "dialogue", level: 3,
      stem: "Reporter: The volcano has been rumbling for weeks. Why haven't the villages been evacuated yet?\nGeologist: ----\nReporter: But wouldn't it be safer to move people out anyway, just in case?\nGeologist: Perhaps, but if nothing happens, they may well ignore the next warning.",
      options: [
        "Actually, the last of the residents were taken to safety yesterday evening.",
        "They will be; the first buses are due to start moving people out tonight.",
        "Because we are now certain that a major eruption will begin within hours.",
        "Volcanic soil is extremely fertile, which is why people settled there at all.",
        "Because the signs we are recording don't yet point to an imminent eruption."
      ],
      answer: 4,
      why: "\"Anyway, just in case\" (yine de, ne olur ne olmaz) ifadesi, jeoloğun tehlikenin henüz yakın görünmediğini söylediğini gösterir. Bu aynı zamanda \"Why\" sorusunu yanıtlar.",
      wrong: [
        "Herkes tahliye edildiyse \"yine de insanları çıkarmak\" önerisi anlamsız olur.",
        "Tahliye bu gece başlayacaksa muhabirin itirazına gerek kalmaz.",
        "Patlama kesinse bu, tahliye etmemenin gerekçesi olamaz.",
        "Toprağın verimliliği, tahliyenin neden yapılmadığını açıklamaz.",
        ""
      ],
      tr: "Muhabir: Yanardağ haftalardır gürlüyor. Köyler neden hâlâ tahliye edilmedi?\nJeolog: Çünkü kaydettiğimiz belirtiler henüz yakın bir patlamaya işaret etmiyor.\nMuhabir: Ama ne olur ne olmaz, insanları yine de çıkarmak daha güvenli olmaz mı?\nJeolog: Belki, ama hiçbir şey olmazsa bir sonraki uyarıyı pekâlâ göz ardı edebilirler.",
      keywords: [["evacuate","tahliye etmek"],["imminent","çok yakın, eli kulağında"],["eruption","patlama (yanardağ)"],["just in case","ne olur ne olmaz"]],
      tip: "\"But ... anyway\" bir gerekçeye itirazdır; boşlukta o gerekçe bulunmalıdır."
    },
    {
      id: "pr1-dl-9", type: "dialogue", topic: "dialogue", level: 2,
      stem: "Engineer: The new desalination plant will supply fresh water to half the city.\nResident: That sounds wonderful. Are there any drawbacks?\nEngineer: ----\nResident: Couldn't you run it on solar power, then?",
      options: [
        "The very salty waste water it produces can harm marine life near the coast.",
        "The main one is that the process consumes an enormous amount of energy.",
        "None at all, as the plant already gets all its electricity from solar panels.",
        "Construction has taken two years longer than we had originally planned.",
        "Some people complain that the water has a slightly unusual taste."
      ],
      answer: 1,
      why: "Sakinin \"Couldn't you run it on solar power, then?\" önerisi, sorunun enerji tüketimi olduğunu gösterir; \"drawbacks\" sorusunu da bu dezavantaj yanıtlar.",
      wrong: [
        "Tuzlu atık su sorunu güneş enerjisi kullanılarak çözülmez.",
        "",
        "Tesis zaten güneş enerjisi kullanıyorsa son satırdaki öneri anlamsızdır.",
        "İnşaatın gecikmesi, enerji kaynağıyla ilgili öneriye bağlanmaz.",
        "Tat sorunu, güneş enerjisi önerisini doğurmaz."
      ],
      tr: "Mühendis: Yeni tuzdan arındırma tesisi şehrin yarısına tatlı su sağlayacak.\nSakin: Kulağa harika geliyor. Dezavantajları var mı?\nMühendis: Başlıcası, sürecin muazzam miktarda enerji tüketmesi.\nSakin: O hâlde tesisi güneş enerjisiyle çalıştıramaz mısınız?",
      keywords: [["desalination plant","tuzdan arındırma tesisi"],["drawback","dezavantaj, sakınca"],["consume","tüketmek"]],
      tip: "Birden çok seçenek soruyu yanıtlıyorsa kararı boşluktan sonraki satır verir."
    },
    {
      id: "pr1-dl-10", type: "dialogue", topic: "dialogue", level: 2,
      stem: "Zeynep: I always choose products labelled \"natural\", since they're bound to be healthier.\nTom: ----\nZeynep: Really? So a snack full of sugar could still carry that label?\nTom: It could, so you're better off reading the list of ingredients.",
      options: [
        "So do I; such products have to meet very strict nutritional standards.",
        "They tend to cost more than ordinary products, though.",
        "You're right, because foods of that kind never contain any added sugar.",
        "That word isn't strictly regulated, so it tells you very little.",
        "I do most of my shopping online, so I hardly ever look at the packaging."
      ],
      answer: 3,
      why: "Zeynep şaşırıp şekerli bir ürünün de bu etiketi taşıyabileceği sonucunu çıkarıyor. Bu çıkarım, sözcüğün sıkı biçimde denetlenmediği bilgisine dayanır.",
      wrong: [
        "Sıkı standart varsa şeker dolu bir ürünün bu etiketi taşıması beklenmez.",
        "Fiyat bilgisi, Zeynep'in etiketle ilgili şaşkınlığını açıklamaz.",
        "Şeker içermediklerini söylemek, Tom'un son satırdaki \"It could\" yanıtıyla çelişir.",
        "",
        "Alışveriş alışkanlığı, \"So a snack full of sugar ...\" çıkarımına yol açmaz."
      ],
      tr: "Zeynep: Hep \"doğal\" etiketli ürünleri seçerim, çünkü daha sağlıklı oldukları kesin.\nTom: O sözcük sıkı biçimde denetlenmiyor, bu yüzden sana pek az şey söyler.\nZeynep: Gerçekten mi? Yani şeker dolu bir atıştırmalık da o etiketi taşıyabilir mi?\nTom: Taşıyabilir; o yüzden içindekiler listesini okuman daha iyi olur.",
      keywords: [["be bound to","-mesi kesin olmak"],["regulate","düzenlemek, denetlemek"],["ingredient","içerik, malzeme"],["be better off","daha iyi olmak"]],
      tip: "\"Really? So ...\" hem şaşkınlık hem çıkarımdır; boşluk beklenmedik bir bilgi içermelidir."
    },
    {
      id: "pr1-dl-11", type: "dialogue", topic: "dialogue", level: 2,
      stem: "Student: Why did you leave the wooden ship on the seabed instead of raising it?\nArchaeologist: ----\nStudent: So the cold, oxygen-poor water has actually been protecting it all these years?\nArchaeologist: That's right. We can study it there with underwater cameras.",
      options: [
        "Because we were unable to find enough money for such a large operation.",
        "Because strong currents had already destroyed most of what was left of it.",
        "Because the timber would start to decay as soon as it was exposed to air.",
        "Because its cargo had been removed by treasure hunters a long time ago.",
        "Because the local authorities wanted to keep its exact location a secret."
      ],
      answer: 2,
      why: "Öğrenci, soğuk ve oksijeni az suyun gemiyi koruduğu sonucunu çıkarıyor. Bu ancak ahşabın havayla temas edince çürümeye başlayacağı söylenirse mantıklıdır.",
      wrong: [
        "Para eksikliği, suyun gemiyi koruduğu çıkarımına götürmez.",
        "Gemi büyük ölçüde yok olduysa suyun onu koruduğu söylenemez.",
        "",
        "Yükün çalınması, suyun koruyucu etkisiyle ilgisizdir.",
        "Konumun gizliliği, öğrencinin \"So the water has been protecting it\" sonucuna bağlanmaz."
      ],
      tr: "Öğrenci: Ahşap gemiyi neden çıkarmak yerine deniz tabanında bıraktınız?\nArkeolog: Çünkü kereste havayla temas eder etmez çürümeye başlardı.\nÖğrenci: Yani soğuk ve oksijeni az su onca yıldır aslında onu koruyormuş, öyle mi?\nArkeolog: Doğru. Onu orada su altı kameralarıyla inceleyebiliyoruz.",
      keywords: [["seabed","deniz tabanı"],["timber","kereste, ahşap"],["decay","çürümek"],["expose","maruz bırakmak"]],
      tip: "Tüm seçenekler \"Because\" ile başlıyorsa ayırt edici ipucu sonraki satırın içeriğidir."
    },
    {
      id: "pr1-dl-12", type: "dialogue", topic: "dialogue", level: 3,
      stem: "Law student: The witness sounded completely certain, so the jury is bound to believe her.\nProfessor: Perhaps, but certainty isn't the same as accuracy.\nLaw student: ----\nProfessor: Yes. In one experiment, participants confidently described a broken headlight that had never existed.",
      options: [
        "Is there any evidence that people can be sure of things they never saw?",
        "So should the court always trust a witness who appears to be confident?",
        "How long does it normally take a jury to reach a decision of this kind?",
        "Was the witness standing far away from the car when the accident happened?",
        "Who is responsible for choosing the members of the jury in such cases?"
      ],
      answer: 0,
      why: "Profesör \"Yes\" deyip bir deney sonucu aktarıyor: insanlar var olmayan bir şeyi emin biçimde anlatmış. Bu, kanıt isteyen evet/hayır sorusunun yanıtıdır.",
      wrong: [
        "",
        "\"Evet\" yanıtı, profesörün kesinliğin doğruluk olmadığı uyarısıyla çelişirdi.",
        "Süre soran bir soru \"Yes\" ile yanıtlanamaz.",
        "Deney örneği, tanığın kazadaki konumuyla ilgili bir soruyu yanıtlamaz.",
        "\"Who\" sorusuna \"Yes\" yanıtı verilmez."
      ],
      tr: "Hukuk öğrencisi: Tanık son derece emin konuşuyordu, bu yüzden jüri ona mutlaka inanır.\nProfesör: Belki, ama emin olmak doğru olmakla aynı şey değildir.\nHukuk öğrencisi: İnsanların hiç görmedikleri şeylerden emin olabildiğine dair kanıt var mı?\nProfesör: Evet. Bir deneyde katılımcılar, hiç var olmamış kırık bir farı kendilerinden emin biçimde tarif ettiler.",
      keywords: [["witness","tanık"],["accuracy","doğruluk"],["evidence","kanıt"],["headlight","far"]],
      tip: "\"Yes\" yanıtı \"Wh-\" sorularını eler; ardından gelen örnek de sorunun konusunu belirler."
    },
    {
      id: "pr1-dl-13", type: "dialogue", topic: "dialogue", level: 1,
      stem: "Architect: We printed the walls of this house in less than two days.\nReporter: Impressive! Does that mean a family could move in by the end of the week?\nArchitect: ----\nReporter: I see. So the printing is only a small part of the whole process.",
      options: [
        "Yes, everything, including the furniture, will be in place by Friday evening.",
        "Unfortunately, the family has decided to buy a flat in the city centre instead.",
        "No, because many people still find printed walls less attractive than brick ones.",
        "Possibly, as the printer works just as well at night as it does during the day.",
        "I'm afraid not; the wiring, plumbing and roof still have to be done by hand."
      ],
      answer: 4,
      why: "Muhabir baskının sürecin yalnızca küçük bir bölümü olduğunu anlıyor. Demek ki mimar, geriye kalan işlerden (elektrik, tesisat, çatı) söz etmiştir.",
      wrong: [
        "Her şey cumaya hazırsa baskının sürecin küçük bir parçası olduğu sonucu çıkmaz.",
        "Ailenin kararı, yapım sürecinin aşamaları hakkında bilgi vermez.",
        "Görünüm tercihi, sürecin geri kalanıyla ilgili çıkarımı desteklemez.",
        "Yazıcının gece çalışması baskının süresiyle ilgilidir, öteki aşamalarla değil.",
        ""
      ],
      tr: "Mimar: Bu evin duvarlarını iki günden kısa sürede yazdırdık.\nMuhabir: Etkileyici! Bu, bir ailenin hafta sonuna kadar taşınabileceği anlamına mı geliyor?\nMimar: Korkarım hayır; elektrik, su tesisatı ve çatı hâlâ elle yapılmak zorunda.\nMuhabir: Anladım. Yani baskı, tüm sürecin yalnızca küçük bir parçası.",
      keywords: [["wiring","elektrik tesisatı"],["plumbing","su tesisatı"],["process","süreç"]],
      tip: "\"I see. So ...\" boşlukta verilen bilginin özetidir; özetin ayrıntısını ara."
    },
    {
      id: "pr1-dl-14", type: "dialogue", topic: "dialogue", level: 2,
      stem: "Ines: I've repeated that famous memory experiment three times, and I never get the original result.\nOnur: Perhaps you did something differently.\nInes: ----\nOnur: In that case, the original finding may simply have been a matter of chance.",
      options: [
        "You may be right, as I had to leave out one of the stages each time.",
        "I did; my participants were all much older than the ones they had tested.",
        "That's why I've decided to change my thesis topic.",
        "I doubt it; I followed the published procedure down to the last detail.",
        "The authors of the original study have won several awards for their work."
      ],
      answer: 3,
      why: "Onur \"In that case\" diyerek kusuru özgün bulguda arıyor. Bunun için Ines'in yöntemi harfiyen uyguladığını, yani farkın kendisinden kaynaklanmadığını söylemesi gerekir.",
      wrong: [
        "Yöntem değiştiyse farkın nedeni bellidir; özgün bulguya tesadüf demek için dayanak kalmaz.",
        "Farklı katılımcı grubu sonucu açıklar; \"o hâlde bulgu tesadüftü\" sonucu çıkmaz.",
        "Konu değiştirmek, özgün bulgunun güvenilirliğiyle ilgili sonuca götürmez.",
        "",
        "Ödüller Onur'un tahminini yanıtlamaz ve bulgunun tesadüf olduğunu düşündürmez."
      ],
      tr: "Ines: O ünlü bellek deneyini üç kez tekrarladım ve özgün sonucu bir türlü elde edemiyorum.\nOnur: Belki bir şeyi farklı yaptın.\nInes: Sanmıyorum; yayımlanan yöntemi en ince ayrıntısına kadar izledim.\nOnur: O hâlde özgün bulgu yalnızca tesadüf eseri olabilir.",
      keywords: [["finding","bulgu"],["procedure","yöntem, işlem"],["a matter of chance","tesadüf eseri"],["down to the last detail","en ince ayrıntısına kadar"]],
      tip: "\"In that case\" koşulludur: \"bu doğruysa\" diye oku ve hangi bilginin bu sonucu doğurduğunu sor."
    },
    {
      id: "pr1-dl-15", type: "dialogue", topic: "dialogue", level: 3,
      stem: "Lecturer: I'm thinking of recording all my lectures and putting them online.\nColleague: Aren't you afraid that students will stop coming to class?\nLecturer: ----\nColleague: That's surprising. What do they use the recordings for, then?\nLecturer: Mostly for revising before exams.",
      options: [
        "Yes, because that is exactly what happened when the history department tried it.",
        "I was, until I learned that attendance hardly changed in departments that did so.",
        "A little, but I could always make attendance compulsory if numbers began to fall.",
        "I am, so I've finally decided that it would be better not to go ahead with the idea.",
        "No, as I haven't yet worked out how the recording equipment is supposed to be used."
      ],
      answer: 1,
      why: "Meslektaşı devamsızlık bekliyordu; \"That's surprising\" bu beklentinin boşa çıktığını gösterir. \"They\" ise kayıtları hâlihazırda kullanan bölümlerdeki öğrencilerdir.",
      wrong: [
        "Meslektaşı zaten bunu bekliyordu; beklentisi doğrulanınca \"şaşırtıcı\" demez.",
        "",
        "Bu bir plandır; öğrencilerin kayıtları şu an ne için kullandığı sorusuna zemin oluşturmaz.",
        "Fikirden vazgeçildiyse \"kayıtları ne için kullanıyorlar?\" sorusu anlamsız kalır.",
        "Cihazı kullanmayı bilmemek, öğrencilerin derse gelmesi kaygısını yanıtlamaz."
      ],
      tr: "Öğretim görevlisi: Bütün derslerimi kaydedip internete koymayı düşünüyorum.\nMeslektaş: Öğrencilerin derse gelmeyi bırakmasından korkmuyor musun?\nÖğretim görevlisi: Korkuyordum, ta ki bunu yapan bölümlerde devamın neredeyse hiç değişmediğini öğrenene kadar.\nMeslektaş: Bu şaşırtıcı. O hâlde kayıtları ne için kullanıyorlar?\nÖğretim görevlisi: Çoğunlukla sınavlardan önce tekrar yapmak için.",
      keywords: [["attendance","derse devam"],["hardly","neredeyse hiç"],["revise","(sınava) tekrar yapmak"]],
      tip: "\"That's surprising\" konuşmacının önceki beklentisinin tersini duyduğunu gösterir."
    },
    {
      id: "pr1-dl-16", type: "dialogue", topic: "dialogue", level: 2,
      stem: "Ranger: Since wolves returned to the park, young trees along the river have begun to recover.\nVisitor: ----\nRanger: Indirectly. They keep the deer on the move, so the shoots no longer get eaten.",
      options: [
        "How can a predator possibly have an effect on trees?",
        "When exactly were the wolves brought back to this area?",
        "Do the wolves ever attack people who camp in the park?",
        "Which species of tree grow best on the banks of the river?",
        "Aren't local farmers worried about losing sheep to the wolves?"
      ],
      answer: 0,
      why: "\"Indirectly\" bir etkinin nasıl gerçekleştiğini anlatır; devamında kurt-geyik-filiz zinciri açıklanıyor. Bu, bir yırtıcının ağaçları nasıl etkileyebildiği sorusunun yanıtıdır.",
      wrong: [
        "",
        "Zaman sorusuna \"dolaylı olarak\" diye yanıt verilmez.",
        "Geyiklerle ilgili açıklama, insanlara saldırı sorusunu yanıtlamaz.",
        "Tür soran bir soruya \"Indirectly\" yanıtı uymaz.",
        "Çiftçilerin kaygısı, geyikler ve filizlerle ilgili açıklamaya bağlanmaz."
      ],
      tr: "Korucu: Kurtlar parka döndüğünden beri nehir boyundaki genç ağaçlar toparlanmaya başladı.\nZiyaretçi: Bir yırtıcının ağaçlar üzerinde nasıl etkisi olabilir ki?\nKorucu: Dolaylı olarak. Geyikleri sürekli hareket hâlinde tutuyorlar, böylece filizler artık yenmiyor.",
      keywords: [["predator","yırtıcı"],["shoot","filiz, sürgün"],["recover","toparlanmak, iyileşmek"],["indirectly","dolaylı olarak"]],
      tip: "Tek sözcüklük zarf yanıtları (Indirectly, Gradually) çoğunlukla \"How ...?\" sorusuna aittir."
    },
    {
      id: "pr1-rs-1", type: "restate", topic: "restate", level: 2,
      stem: "Hardly had the vaccine been approved when rumours about its side effects began to circulate.",
      options: [
        "The vaccine was almost refused approval because of rumours about its side effects.",
        "Rumours about the vaccine's side effects started to spread as soon as it received approval.",
        "Rumours about the vaccine's side effects had been circulating long before it was approved.",
        "Once the vaccine had been approved, rumours about its side effects gradually died down.",
        "The vaccine was approved in spite of the rumours that had spread about its side effects."
      ],
      answer: 1,
      why: "\"Hardly had ... when ...\" iki olayın hemen art arda gerçekleştiğini bildirir; \"as soon as\" aynı sırayı ve yakınlığı korur.",
      wrong: [
        "\"Hardly\" burada \"neredeyse onaylanmadı\" değil, \"onaylanır onaylanmaz\" demektir; ayrıca nedensellik eklenmiş.",
        "",
        "Olayların sırası tersine çevrilmiş: söylentiler onaydan sonra başladı.",
        "\"Died down\" (yatıştı), \"began to circulate\" (yayılmaya başladı) ile zıttır.",
        "Söylentiler onaydan önce varmış gibi gösterilmiş ve zıtlık eklenmiş."
      ],
      tr: "Aşı onaylanır onaylanmaz yan etkileriyle ilgili söylentiler dolaşmaya başladı.",
      keywords: [["approve","onaylamak"],["side effect","yan etki"],["circulate","dolaşmak, yayılmak"]],
      tip: "Hardly/Scarcely ... when = No sooner ... than = as soon as."
    },
    {
      id: "pr1-rs-2", type: "restate", topic: "restate", level: 3,
      stem: "Were it not for the gravitational pull of the Moon, ocean tides would be considerably weaker.",
      options: [
        "The Moon's gravitational pull makes ocean tides weaker than they would otherwise be.",
        "If the Moon's gravitational pull weakened, ocean tides would disappear altogether.",
        "Ocean tides are so strong that they affect the gravitational pull of the Moon.",
        "Ocean tides used to be weaker because the Moon's pull was not so strong in the past.",
        "Ocean tides owe much of their strength to the Moon's gravitational pull."
      ],
      answer: 4,
      why: "\"Were it not for X\" = \"X olmasaydı\". Ay'ın çekimi olmasa gelgitler çok daha zayıf olacağına göre, güçlerinin büyük bölümünü ona borçludurlar (owe ... to).",
      wrong: [
        "Etki tersine çevrilmiş: Ay'ın çekimi gelgitleri zayıflatmaz, güçlendirir.",
        "Asıl cümle gelgitlerin yok olacağını değil, daha zayıf olacağını söylüyor.",
        "Neden ile sonuç yer değiştirmiş.",
        "Geçmişe ait bir bilgi uydurulmuş; asıl cümle şimdiki duruma ait varsayımdır.",
        ""
      ],
      tr: "Ay'ın kütle çekimi olmasaydı okyanus gelgitleri çok daha zayıf olurdu.",
      keywords: [["gravitational pull","kütle çekimi"],["tide","gelgit"],["owe something to","bir şeyi -e borçlu olmak"]],
      tip: "Were it not for / If it were not for X → X gerçekte var ve sonucu sağlıyor."
    },
    {
      id: "pr1-rs-3", type: "restate", topic: "restate", level: 2,
      stem: "The report is thought to have been altered before it was submitted to the committee.",
      options: [
        "It is believed that someone changed the report before the committee received it.",
        "The committee is thought to have altered the report before passing it on to others.",
        "It is known for certain that the report was changed before it was submitted.",
        "It is thought that the report should be altered before the committee receives it.",
        "It was believed that the committee had received the report in its original form."
      ],
      answer: 0,
      why: "\"Is thought to have been altered\" = \"It is believed that ... changed\": hem kanı ifadesi hem geçmişteki edilgen eylem korunmuş.",
      wrong: [
        "",
        "Değişikliği komite yapmış gibi gösterilmiş; asıl cümlede rapor komiteye sunulmadan önce değişti.",
        "\"Is thought\" bir kanıdır; \"known for certain\" kesinlik bildirir.",
        "Geçmişte olduğu düşünülen olay, bir öneriye dönüştürülmüş.",
        "Raporun değişmediği söyleniyor; asıl cümlenin tersi."
      ],
      tr: "Raporun komiteye sunulmadan önce değiştirildiği düşünülüyor.",
      keywords: [["alter","değiştirmek"],["submit","sunmak"],["committee","komite, kurul"]],
      tip: "is thought to have V3 = It is thought that ... V2. Kesinlik derecesini mutlaka karşılaştır."
    },
    {
      id: "pr1-rs-4", type: "restate", topic: "restate", level: 2,
      stem: "There is no point in expanding the road network unless public transport is improved as well.",
      options: [
        "Public transport cannot be improved unless the road network is expanded first.",
        "Now that the road network has been expanded, improving public transport is pointless.",
        "It makes more sense to improve public transport than to expand the road network.",
        "Expanding the road network will be worthwhile only if public transport is also improved.",
        "Even if public transport is improved, expanding the road network will be of no use."
      ],
      answer: 3,
      why: "\"No point ... unless\" (-medikçe anlamı yok) = \"worthwhile only if\" (ancak -rse değer). Koşul da sonuç da aynı kalmış.",
      wrong: [
        "Koşul ile sonuç yer değiştirmiş.",
        "Yolların genişletildiği ve toplu taşımanın gereksiz olduğu söyleniyor; ikisi de asıl cümlede yok.",
        "İkisi arasında tercih yapılmış; asıl cümle ikisinin birlikte yapılmasını istiyor.",
        "",
        "Asıl cümleye göre toplu taşıma iyileşirse yol genişletmenin anlamı vardır."
      ],
      tr: "Toplu taşıma da iyileştirilmedikçe yol ağını genişletmenin bir anlamı yok.",
      keywords: [["there is no point in","-menin anlamı yok"],["expand","genişletmek"],["worthwhile","zahmete değer"]],
      tip: "Olumsuz + unless = olumlu + only if."
    },
    {
      id: "pr1-rs-5", type: "restate", topic: "restate", level: 2,
      stem: "Many historians attribute the empire's collapse to economic decline rather than to foreign invasion.",
      options: [
        "Many historians claim that it was foreign invasion that caused the empire's economic decline.",
        "Many historians believe that economic decline and foreign invasion were equally responsible for the empire's collapse.",
        "In the view of many historians, economic decline, not foreign invasion, brought about the empire's collapse.",
        "According to many historians, the empire's collapse resulted in economic decline and, eventually, in foreign invasion.",
        "Few historians accept that economic decline contributed to the collapse of the empire."
      ],
      answer: 2,
      why: "\"Attribute X to Y rather than to Z\": X'in nedeni Z değil Y'dir. \"Y, not Z, brought about X\" aynı ilişkiyi kurar.",
      wrong: [
        "İstila ile ekonomik gerileme arasında asıl cümlede olmayan bir neden-sonuç kurulmuş.",
        "\"Rather than\" istilayı dışlar; burada iki neden eşit sayılmış.",
        "",
        "Neden ve sonuç ters çevrilmiş.",
        "\"Many\" yerine \"few\" gelmiş ve görüş tersine dönmüş."
      ],
      tr: "Birçok tarihçi imparatorluğun çöküşünü yabancı istilasından ziyade ekonomik gerilemeye bağlar.",
      keywords: [["attribute to","-e bağlamak, atfetmek"],["collapse","çöküş"],["decline","gerileme"],["bring about","yol açmak"]],
      tip: "attribute SONUÇ to NEDEN: önce sonucu, sonra nedeni işaretle, seçeneklerde yönü denetle."
    },
    {
      id: "pr1-rs-6", type: "restate", topic: "restate", level: 1,
      stem: "The results were too inconsistent for the researchers to draw any firm conclusions.",
      options: [
        "Although the results were inconsistent, the researchers managed to reach firm conclusions.",
        "The researchers' conclusions were not consistent with the results that they had obtained.",
        "The results were consistent enough for the researchers to draw some firm conclusions.",
        "The researchers refused to publish the inconsistent results they had obtained.",
        "Because the results varied so much, the researchers could not conclude anything with certainty."
      ],
      answer: 4,
      why: "\"Too inconsistent ... to draw\" = o kadar tutarsız ki sonuç çıkaramadılar. Neden (değişkenlik) ve sonuç (kesin yargıya varamama) korunmuş.",
      wrong: [
        "\"Too ... to\" sonucun gerçekleşmediğini bildirir; burada kesin sonuca varıldığı söyleniyor.",
        "Tutarsızlık sonuçların kendi arasındaydı, varılan yargı ile sonuçlar arasında değil.",
        "\"Too inconsistent\" ile \"consistent enough\" zıt anlamlıdır.",
        "Yayımlamayı reddetme bilgisi asıl cümlede yok.",
        ""
      ],
      tr: "Sonuçlar, araştırmacıların kesin bir yargıya varamayacağı kadar tutarsızdı.",
      keywords: [["inconsistent","tutarsız"],["draw a conclusion","sonuç çıkarmak"],["firm","kesin, sağlam"]],
      tip: "too + sıfat + to V = so + sıfat + that ... cannot/could not V."
    },
    {
      id: "pr1-rs-7", type: "restate", topic: "restate", level: 3,
      stem: "Employees needn't have attended the seminar, as all the material was available online.",
      options: [
        "Employees went to the seminar unnecessarily, since everything could be found online.",
        "Employees were not allowed to attend the seminar, as all the material was available online.",
        "Employees did not go to the seminar, since they were able to find all the material online.",
        "Employees should have attended the seminar, even though most of the material was available online.",
        "Employees must have attended the seminar, since they knew all the material that was available online."
      ],
      answer: 0,
      why: "\"Needn't have V3\": eylem yapıldı ama gerekli değildi. Doğru cümle hem gittiklerini (went) hem bunun gereksiz olduğunu (unnecessarily) verir.",
      wrong: [
        "",
        "\"Needn't have\" yasak değil, gereksizlik bildirir.",
        "\"Needn't have attended\" katıldıklarını gösterir; burada katılmadıkları söyleniyor.",
        "\"Should have\" katılmadıkları için pişmanlık/eleştiri bildirir; anlam tersine döner.",
        "\"Must have\" bir çıkarımdır; gereksizlik anlamı kaybolmuş."
      ],
      tr: "Tüm materyal çevrim içi erişilebilir olduğundan çalışanların seminere katılmasına gerek yoktu (ama katıldılar).",
      keywords: [["attend","katılmak"],["available","erişilebilir, mevcut"],["unnecessarily","gereksiz yere"]],
      tip: "needn't have V3 = yapıldı ama gereksizdi; didn't need to V = gerek yoktu (yapılıp yapılmadığı belirsiz)."
    },
    {
      id: "pr1-rs-8", type: "restate", topic: "restate", level: 2,
      stem: "The drug can relieve the symptoms, but under no circumstances does it cure the underlying disease.",
      options: [
        "Under certain circumstances, the drug can cure the disease as well as relieve its symptoms.",
        "While the drug may ease the symptoms, it never eliminates the disease that causes them.",
        "The drug neither relieves the symptoms nor cures the disease that lies behind them.",
        "The drug should not be given to patients until the cause of their symptoms has been found.",
        "The drug cures the underlying disease, although the symptoms may persist for some time."
      ],
      answer: 1,
      why: "\"But\" zıtlığı \"while\" ile, \"under no circumstances\" ise \"never\" ile karşılanmış; \"relieve/ease\" ve \"cure/eliminate\" da eşleşir.",
      wrong: [
        "\"Under no circumstances\" (hiçbir koşulda) \"certain circumstances\" yapılmış.",
        "",
        "Belirtileri hafiflettiği bilgisi yok sayılmış.",
        "Asıl cümlede olmayan bir tavsiye eklenmiş.",
        "İyileştirme ve belirti bilgisi yer değiştirmiş."
      ],
      tr: "İlaç belirtileri hafifletebilir, ancak altta yatan hastalığı hiçbir koşulda iyileştirmez.",
      keywords: [["relieve","hafifletmek"],["underlying","altta yatan"],["under no circumstances","hiçbir koşulda"],["eliminate","ortadan kaldırmak"]],
      tip: "Olumsuz zarf öbeği başa gelince devrik yapı oluşur: under no circumstances does it ... = it never ..."
    },
    {
      id: "pr1-rs-9", type: "restate", topic: "restate", level: 2,
      stem: "Only by cooperating internationally can countries tackle the problem of ocean pollution.",
      options: [
        "International cooperation is just one of the ways in which countries can tackle ocean pollution.",
        "Only countries that suffer from ocean pollution are willing to cooperate internationally.",
        "By cooperating internationally, countries have managed to reduce ocean pollution.",
        "Countries have no way of dealing with ocean pollution other than international cooperation.",
        "Unless ocean pollution is tackled, countries will not be able to cooperate internationally."
      ],
      answer: 3,
      why: "\"Only by V-ing can ...\" = \"... dışında yolu yok\". \"No way ... other than\" aynı tekilliği bildirir.",
      wrong: [
        "Asıl cümle tek yol olduğunu söylüyor; burada yollardan biri sayılmış.",
        "\"Only\" yöntemi değil ülkeleri niteliyor; anlam değişmiş.",
        "Gerekli koşul, gerçekleşmiş bir başarıya dönüştürülmüş.",
        "",
        "Koşul ile sonuç yer değiştirmiş."
      ],
      tr: "Ülkeler okyanus kirliliği sorununu ancak uluslararası iş birliği yaparak çözebilir.",
      keywords: [["tackle","(sorunla) uğraşmak, çözmeye çalışmak"],["cooperate","iş birliği yapmak"],["other than","-den başka"]],
      tip: "\"Only\" cümlede neyi sınırlıyor? Seçeneklerde sınırlanan öğenin değişmediğini denetle."
    },
    {
      id: "pr1-rs-10", type: "restate", topic: "restate", level: 1,
      stem: "The manuscript was so badly damaged that only a handful of its pages could be read.",
      options: [
        "Apart from a handful of pages, the manuscript had suffered hardly any damage.",
        "Although the manuscript was badly damaged, most of its pages could still be read.",
        "The manuscript was damaged because only a handful of people knew how to handle it.",
        "The manuscript was so badly damaged that not a single page of it could be read.",
        "Because of the severe damage to the manuscript, most of its pages were illegible."
      ],
      answer: 4,
      why: "Yalnızca birkaç sayfa okunabiliyorsa çoğu okunaksızdır (illegible). \"So ... that\" neden-sonucu da \"because of\" ile korunmuş.",
      wrong: [
        "Asıl cümlede hasar ağırdır; burada neredeyse hiç yok.",
        "Yalnızca birkaç sayfa okunabiliyordu, çoğu değil.",
        "Hasar için uydurma bir neden verilmiş.",
        "Asıl cümlede birkaç sayfa okunabiliyor; \"not a single page\" aşırıya kaçıyor.",
        ""
      ],
      tr: "El yazması o kadar kötü hasar görmüştü ki yalnızca birkaç sayfası okunabiliyordu.",
      keywords: [["manuscript","el yazması"],["a handful of","bir avuç, birkaç"],["illegible","okunaksız"],["severe","ağır, şiddetli"]],
      tip: "Miktarı ters yüzünden ifade etme sık kullanılır: only a few could = most could not."
    },
    {
      id: "pr1-rs-11", type: "restate", topic: "restate", level: 2,
      stem: "Whatever preventive care may cost, it is far cheaper than treating advanced disease.",
      options: [
        "Preventive care costs almost as much as treating a disease that has reached an advanced stage.",
        "Because treating advanced disease is so costly, few people can afford to pay for preventive care.",
        "However expensive preventive care may be, treating a disease at an advanced stage costs much more.",
        "No matter how much is spent on preventive care, some diseases will always reach an advanced stage.",
        "Preventive care is far more expensive than treating a disease that has reached an advanced stage."
      ],
      answer: 2,
      why: "\"Whatever ... may cost\" = \"however expensive ... may be\"; \"X, Y'den çok daha ucuz\" = \"Y, X'ten çok daha pahalı\".",
      wrong: [
        "\"Far cheaper\" büyük bir fark bildirir; burada maliyetler neredeyse eşit.",
        "Kimin karşılayabildiği ve bu nedensellik asıl cümlede yok.",
        "",
        "Maliyet karşılaştırması kaybolmuş, yerine yeni bir iddia gelmiş.",
        "Karşılaştırma tersine çevrilmiş."
      ],
      tr: "Koruyucu bakımın maliyeti ne olursa olsun, ilerlemiş hastalığı tedavi etmekten çok daha ucuzdur.",
      keywords: [["preventive care","koruyucu bakım"],["advanced","ilerlemiş"],["treat","tedavi etmek"]],
      tip: "X is cheaper than Y = Y costs more than X; önce iki tarafı belirle, sonra yönü denetle."
    },
    {
      id: "pr1-rs-12", type: "restate", topic: "restate", level: 1,
      stem: "The minister denied having been informed of the safety problems at the plant.",
      options: [
        "The minister refused to inform anyone about the safety problems at the plant.",
        "The minister admitted that he had been told about the safety problems at the plant.",
        "The minister claimed that there had never been any safety problems at the plant.",
        "The minister said that nobody had told him about the safety problems at the plant.",
        "The minister regretted that he had ignored the warnings about safety at the plant."
      ],
      answer: 3,
      why: "\"Denied having been informed\" = kendisine bilgi verildiğini inkâr etti; yani kimsenin ona söylemediğini öne sürdü.",
      wrong: [
        "\"Deny\" (inkâr etmek) ile \"refuse\" (reddetmek) karıştırılmış; bilgilendiren kişi de değişmiş.",
        "\"Admit\" (kabul etmek) \"deny\" fiilinin tersidir.",
        "Bakan sorunların varlığını değil, kendisine bilgi verildiğini inkâr ediyor.",
        "",
        "Pişmanlık ve uyarıları göz ardı etme bilgisi asıl cümlede yok."
      ],
      tr: "Bakan, tesisteki güvenlik sorunları hakkında bilgilendirildiğini inkâr etti.",
      keywords: [["deny","inkâr etmek"],["inform of","hakkında bilgilendirmek"],["plant","tesis, fabrika"]],
      tip: "deny having been V3 = said that he had not been V3. Neyin inkâr edildiğine dikkat et."
    },
    {
      id: "pr1-rs-13", type: "restate", topic: "restate", level: 3,
      stem: "Fossil evidence suggests that the species may have survived far longer than was previously assumed.",
      options: [
        "Judging by fossils, it is possible that the species died out much later than had been thought.",
        "Fossils have proved beyond doubt that the species survived much longer than was once assumed.",
        "It was once assumed that the species had survived longer than fossil evidence now suggests.",
        "Fossils suggest that the species may have first appeared much earlier than had been believed.",
        "The species may have survived to this day, although no fossil evidence has been found so far."
      ],
      answer: 0,
      why: "\"Survived far longer\" = \"died out much later\". \"Suggests ... may have\" düzeyindeki olasılık da \"it is possible\" ile korunmuş.",
      wrong: [
        "",
        "\"Suggests ... may have\" olasılıktır; \"proved beyond doubt\" kesinliktir.",
        "Karşılaştırma ters: eski varsayım daha kısa süreydi.",
        "Türün ne kadar hayatta kaldığı değil, ne zaman ortaya çıktığı anlatılıyor.",
        "Fosil kanıtı bulunmadığı söyleniyor; oysa asıl cümle fosil kanıtına dayanıyor. Türün bugün hâlâ yaşıyor olabileceği de uydurma bir bilgidir."
      ],
      tr: "Fosil kanıtları, türün daha önce varsayılandan çok daha uzun süre hayatta kalmış olabileceğini düşündürüyor.",
      keywords: [["evidence","kanıt"],["survive","hayatta kalmak"],["assume","varsaymak"],["die out","soyu tükenmek"]],
      tip: "Kesinlik derecesini tart: suggest/may ≠ prove/certain."
    },
    {
      id: "pr1-rs-14", type: "restate", topic: "restate", level: 2,
      stem: "Not only did the new law fail to reduce unemployment, but it also discouraged foreign investment.",
      options: [
        "The new law discouraged foreign investment, but it did reduce unemployment to some extent.",
        "The new law did not succeed in lowering unemployment, and it put foreign investors off as well.",
        "The new law failed to reduce unemployment because it discouraged foreign investment.",
        "The new law was designed to reduce both unemployment and foreign investment.",
        "The new law neither reduced unemployment nor had any effect on foreign investors."
      ],
      answer: 1,
      why: "\"Not only ... but also\" iki olumsuz sonucu toplar; \"did not succeed ... and ... as well\" aynı iki sonucu yan yana verir. \"Put off\" = caydırmak.",
      wrong: [
        "İşsizliğin azaldığı söyleniyor; oysa \"fail to reduce\".",
        "",
        "İki ayrı sonuç arasında asıl cümlede olmayan bir nedensellik kurulmuş.",
        "Sonuçlar, yasanın amacı gibi sunulmuş.",
        "Yatırımcıları olumsuz etkilediği bilgisi yok edilmiş."
      ],
      tr: "Yeni yasa işsizliği azaltamamakla kalmadı, yabancı yatırımı da caydırdı.",
      keywords: [["fail to","-meyi başaramamak"],["discourage","caydırmak"],["put off","vazgeçirmek, soğutmak"],["investment","yatırım"]],
      tip: "not only ... but also = and ... as well; araya \"because\" ekleyen seçeneklerden kaçın."
    },
    {
      id: "pr1-rs-15", type: "restate", topic: "restate", level: 2,
      stem: "It is high time the city replaced its ageing water pipes.",
      options: [
        "The city renewed its old water pipes just in time.",
        "Replacing its old water pipes will take the city a long time.",
        "The city's water pipes are not old enough to need replacing yet.",
        "The city used to replace its water pipes more often than it does now.",
        "The renewal of the city's old water pipes is overdue."
      ],
      answer: 4,
      why: "\"It is high time + past simple\" bir işin zamanının geldiğini, hatta geçtiğini bildirir; \"overdue\" (gecikmiş) tam olarak bunu anlatır.",
      wrong: [
        "Borular henüz değiştirilmedi; \"it is high time + past\" gerçekleşmemiş bir gerekliliktir.",
        "İşin ne kadar süreceği değil, zamanının çoktan geldiği söyleniyor.",
        "Asıl cümle boruların eskidiğini ve değişmesi gerektiğini söylüyor.",
        "Geçmişteki sıklıkla ilgili bir karşılaştırma uydurulmuş.",
        ""
      ],
      tr: "Şehrin eskiyen su borularını değiştirmesinin zamanı geldi de geçiyor.",
      keywords: [["it is high time","zamanı geldi de geçiyor"],["ageing","eskiyen, yaşlanan"],["overdue","gecikmiş"]],
      tip: "It is high time + V2: biçim geçmiş, anlam şimdiki gereklilik."
    },
    {
      id: "pr1-rs-16", type: "restate", topic: "restate", level: 2,
      stem: "Of all the factors examined, none influenced students' success as strongly as regular attendance.",
      options: [
        "None of the factors examined, including regular attendance, strongly influenced students' success.",
        "Regular attendance was the only factor examined that influenced students' success at all.",
        "Regular attendance had a greater effect on students' success than any other factor studied.",
        "Regular attendance influenced students' success just as strongly as the other factors examined.",
        "Students who were already successful attended classes more regularly than any other group."
      ],
      answer: 2,
      why: "\"None ... as strongly as X\" en üstünlük bildirir: X en güçlü etkendir. \"Greater than any other\" aynı üstünlüğü verir.",
      wrong: [
        "Devam en güçlü etkendi; burada onun da güçlü bir etkisi olmadığı söyleniyor.",
        "Öteki etkenlerin de etkisi olabilir; asıl cümle yalnızca daha zayıf olduklarını söylüyor.",
        "",
        "Eşitlik kurulmuş; oysa hiçbiri devam kadar güçlü değildi.",
        "Etkenlerin karşılaştırması kaybolmuş, öğrenciler karşılaştırılmış."
      ],
      tr: "İncelenen tüm etkenler arasında hiçbiri öğrencilerin başarısını düzenli devam kadar güçlü etkilemedi.",
      keywords: [["factor","etken"],["influence","etkilemek"],["attendance","devam, katılım"]],
      tip: "none/nothing ... as ... as X = X ... than any other = X the most ..."
    },
    {
      id: "pr1-pc-1", type: "paragraph", topic: "paragraph", level: 3,
      stem: "Concrete is the most widely used building material in the world. The cement that holds it together, however, is responsible for around eight percent of global carbon dioxide emissions. ---- This is why simply switching to renewable electricity would not solve the problem entirely. Researchers are therefore testing alternatives made from volcanic ash and industrial waste, which require far less limestone.",
      options: [
        "Almost all of this comes from the electricity that is needed to run the cement plants.",
        "Roman builders used a kind of concrete that has survived in some harbours to this day.",
        "More than half of this comes not from burning fuel but from the chemical breakdown of limestone.",
        "Demand for concrete is expected to go on rising as cities in Asia and Africa expand.",
        "Concrete structures are also known to be more resistant to fire than wooden ones."
      ],
      answer: 2,
      why: "\"This is why ... renewable electricity would not solve the problem\" bir neden ister: salımın çoğu yakıttan değil kireçtaşının kimyasal ayrışmasından geliyorsa temiz elektrik yetmez.",
      wrong: [
        "Salımın neredeyse tamamı elektrikten gelseydi yenilenebilir elektriğe geçmek sorunu büyük ölçüde çözerdi; sonraki cümleyle çelişir.",
        "Tarihsel bilgi, \"This is why\" ifadesine neden oluşturmaz.",
        "",
        "Talep artışı, yenilenebilir elektriğin neden yetersiz kalacağını açıklamaz.",
        "Yangın dayanımı emisyon konusundan sapar."
      ],
      tr: "Beton dünyada en yaygın kullanılan yapı malzemesidir. Ancak onu bir arada tutan çimento, küresel karbondioksit salımının yaklaşık yüzde sekizinden sorumludur. Bunun yarıdan fazlası yakıt yakılmasından değil, kireçtaşının kimyasal olarak ayrışmasından kaynaklanır. Yalnızca yenilenebilir elektriğe geçmenin sorunu tamamen çözmeyecek olmasının nedeni budur. Bu yüzden araştırmacılar, çok daha az kireçtaşı gerektiren, volkanik kül ve sanayi atığından yapılmış alternatifleri deniyor.",
      keywords: [["cement","çimento"],["emission","salım, emisyon"],["limestone","kireçtaşı"],["breakdown","ayrışma"]],
      tip: "Boşluktan sonra \"This is why\" varsa, boşluktaki cümleyi \"... bu yüzden ...\" diye bağlayıp dene."
    },
    {
      id: "pr1-pc-2", type: "paragraph", topic: "paragraph", level: 2,
      stem: "---- In several trials, patients given sugar pills reported less pain even though they had received no active medicine. Brain scans indicate that the expectation of relief can trigger the release of the body's own painkilling chemicals. The effect also tends to be stronger when the doctor appears confident and caring.",
      options: [
        "Modern painkillers work much faster than older ones.",
        "Pills that contain only sugar make no difference to the way patients feel.",
        "New medicines have to be tested on large numbers of volunteers before they are approved.",
        "Many patients do not take their medicine in the way that their doctor has recommended.",
        "What patients believe about a treatment can change how they actually feel."
      ],
      answer: 4,
      why: "Örnekler (şeker hapı, beklentinin salgılattığı kimyasallar, güven veren doktor) hep inancın bedensel etkisini gösterir; konu cümlesi bunu genel olarak söylemelidir.",
      wrong: [
        "Paragraf ağrı kesicilerin gelişimini değil, beklentinin etkisini anlatıyor.",
        "Şeker hapı alanların daha az ağrı bildirmesiyle çelişir.",
        "İlaç onay süreci, sonraki cümlelerdeki beklenti etkisini tanıtmaz.",
        "İlacı yanlış kullanma, paragrafın konusu değildir.",
        ""
      ],
      tr: "Hastaların bir tedavi hakkında inandıkları, gerçekte nasıl hissettiklerini değiştirebilir. Çeşitli deneylerde şeker hapı verilen hastalar, hiçbir etkin ilaç almadıkları hâlde daha az ağrı bildirdi. Beyin taramaları, rahatlama beklentisinin vücudun kendi ağrı kesici kimyasallarının salınmasını tetikleyebildiğini gösteriyor. Etki, doktor kendinden emin ve ilgili göründüğünde de daha güçlü olma eğilimindedir.",
      keywords: [["trial","deneme, klinik deney"],["expectation","beklenti"],["trigger","tetiklemek"],["release","salınma"]],
      tip: "Baştaki boşluk için bütün örneklerin ortak paydasını bul: konu cümlesi hepsini kapsar."
    },
    {
      id: "pr1-pc-3", type: "paragraph", topic: "paragraph", level: 2,
      stem: "When the first large schools for deaf children opened in Nicaragua in the late 1970s, the pupils had no common language. Teachers concentrated on spoken Spanish and lip-reading, with little success. In the playground, however, the children began combining the gestures they used at home. Younger pupils who joined later turned these gestures into a system with consistent grammatical rules. ----",
      options: [
        "As a result, nearly all of the pupils soon became fluent speakers of Spanish.",
        "Linguists thus had a rare opportunity to observe the birth of a new language.",
        "This shows that children can acquire a language only if adults teach it to them.",
        "Spanish is spoken today by hundreds of millions of people.",
        "Schools of this kind had existed in parts of Europe since the eighteenth century."
      ],
      answer: 1,
      why: "Jestlerin tutarlı dil bilgisi olan bir sisteme dönüşmesi yeni bir dilin doğmasıdır; \"thus\" ile gelen cümle bu gelişmeyi sonuca bağlar.",
      wrong: [
        "İspanyolca öğretiminin pek başarılı olmadığı söylenmişti; çelişir.",
        "",
        "Çocuklar sistemi kendileri kurdu; paragraf bunun tersini gösteriyor.",
        "İspanyolcanın yaygınlığı, işaret dilinin doğuşunu anlatan akıştan sapar.",
        "Avrupa'daki okulların tarihi, anlatılan gelişmeyi sonuca bağlamaz."
      ],
      tr: "Nikaragua'da 1970'lerin sonunda işitme engelli çocuklar için ilk büyük okullar açıldığında öğrencilerin ortak bir dili yoktu. Öğretmenler konuşulan İspanyolcaya ve dudak okumaya ağırlık verdi, ama pek başarılı olamadı. Oysa bahçede çocuklar evde kullandıkları jestleri birleştirmeye başladı. Sonradan katılan daha küçük öğrenciler bu jestleri tutarlı dil bilgisi kuralları olan bir sisteme dönüştürdü. Böylece dil bilimciler yeni bir dilin doğuşunu gözlemlemek için ender bir fırsat yakaladı.",
      keywords: [["deaf","işitme engelli"],["gesture","jest, el hareketi"],["consistent","tutarlı"],["linguist","dil bilimci"]],
      tip: "Sondaki boşlukta paragrafın bütün gelişmesini özetleyen cümleyi seç; \"only, nearly all\" gibi aşırı ifadelere dikkat et."
    },
    {
      id: "pr1-pc-4", type: "paragraph", topic: "paragraph", level: 3,
      stem: "In the summer of 1858, the smell of sewage in the River Thames became so unbearable that Parliament could hardly work. Many people at the time believed that foul air itself caused diseases such as cholera. ---- Although the reasoning behind the project was partly mistaken, its results were impressive. By keeping waste away from the drinking water, the new tunnels helped to end cholera epidemics in London.",
      options: [
        "Politicians therefore quickly agreed to pay for a vast network of sewers.",
        "Politicians decided, however, that the smell was harmless and took no action.",
        "Goods had been carried on the river for centuries.",
        "Several well-known doctors left London that year to work in other European cities.",
        "The population of London had more than doubled since the beginning of the century."
      ],
      answer: 0,
      why: "Sonraki cümledeki \"the project\" ve \"the new tunnels\" boşlukta tanıtılmış olmalıdır: kanalizasyon ağı. \"Therefore\" da kötü hava inancıyla bağ kurar.",
      wrong: [
        "",
        "Önlem alınmadıysa sonraki cümledeki \"the project\" ve \"the new tunnels\" karşılıksız kalır.",
        "Nehir taşımacılığı, sözü edilen projeyi tanıtmaz.",
        "Doktorların gitmesi \"the project\" ifadesine bağlanmaz.",
        "Nüfus artışı arka plan bilgisidir; ardından gelen projeyi tanıtmaz."
      ],
      tr: "1858 yazında Thames Nehri'ndeki lağım kokusu öyle dayanılmaz hâle geldi ki Parlamento güçlükle çalışabildi. O dönemde birçok kişi kolera gibi hastalıklara kötü havanın kendisinin yol açtığına inanıyordu. Bu nedenle siyasetçiler geniş bir kanalizasyon ağının parasını ödemeyi çabucak kabul etti. Projenin ardındaki mantık kısmen hatalı olsa da sonuçları etkileyiciydi. Yeni tüneller atıkları içme suyundan uzak tutarak Londra'daki kolera salgınlarının sona ermesine yardımcı oldu.",
      keywords: [["sewage","lağım suyu"],["unbearable","dayanılmaz"],["foul","pis, kötü kokulu"],["epidemic","salgın"],["sewer","kanalizasyon"]],
      tip: "\"The + isim\" (the project) daha önce tanıtılmış bir şeye gönderir; tanıtım boşluktaysa seçenekte onu ara."
    },
    {
      id: "pr1-pc-5", type: "paragraph", topic: "paragraph", level: 2,
      stem: "Bats hunt in the dark by producing high-pitched calls and listening for the echoes. Many moths, however, are far from defenceless. ---- On hearing an approaching bat, they fold their wings and drop suddenly, or fly in unpredictable loops. Certain tiger moths go even further, producing clicks of their own that can confuse the attacker.",
      options: [
        "Most of them are completely unable to detect the sounds that bats make.",
        "They are strongly attracted to artificial light, which disturbs their behaviour.",
        "A single bat may eat several hundred insects in the course of one night.",
        "Some species have evolved ears that are sensitive to exactly these calls.",
        "Their caterpillars feed mainly on the leaves of trees."
      ],
      answer: 3,
      why: "Önceki cümle güvelerin savunmasız olmadığını, sonraki ise yarasayı duyunca ne yaptıklarını söylüyor. Aradaki halka, bu çağrıları duyan kulaklardır; \"these calls\" da ilk cümleye bağlanır.",
      wrong: [
        "Hemen ardından \"On hearing an approaching bat\" geliyor; duyamadıkları söylenemez.",
        "Yapay ışık, yarasalara karşı savunmayla ilgili değildir.",
        "Yarasanın beslenmesi, güvelerin savunması anlatılırken akışı bozar; \"they\" de karşılıksız kalır.",
        "",
        "Tırtılların beslenmesi savunma konusundan sapar."
      ],
      tr: "Yarasalar karanlıkta tiz sesler çıkarıp yankılarını dinleyerek avlanır. Ancak pek çok güve hiç de savunmasız değildir. Bazı türler tam da bu çağrılara duyarlı kulaklar geliştirmiştir. Yaklaşan bir yarasayı duyunca kanatlarını kapatıp aniden düşer ya da kestirilemez halkalar çizerek uçarlar. Bazı kaplan güveleri daha da ileri gider, saldırganın kafasını karıştırabilen kendi tıkırtılarını çıkarır.",
      keywords: [["high-pitched","tiz"],["defenceless","savunmasız"],["evolve","evrimleşerek geliştirmek"],["sensitive to","-e duyarlı"]],
      tip: "Sonraki cümle bir ön koşul varsayıyorsa (duymak → kulak), boşluk o ön koşulu sağlar."
    },
    {
      id: "pr1-pc-6", type: "paragraph", topic: "paragraph", level: 2,
      stem: "Economists once assumed that people weigh up every option carefully before making a choice. Studies of pension schemes suggest otherwise. When employees have to sign up themselves, many never get round to it. When they are enrolled automatically but remain free to leave, the great majority stay in. ----",
      options: [
        "Clearly, employees study every scheme closely before deciding whether to join.",
        "Pension funds usually invest in both shares and bonds.",
        "Automatic enrolment has therefore caused most employees to leave their schemes.",
        "In many countries, meanwhile, the official retirement age has been raised.",
        "The option that requires no action, it seems, has a powerful pull on us."
      ],
      answer: 4,
      why: "İki durumda da insanlar hiçbir şey yapmamanın sonucunu kabul ediyor: başvurmuyor ya da ayrılmıyorlar. Sonuç cümlesi, eylem gerektirmeyen seçeneğin çekiciliğini söyler.",
      wrong: [
        "\"Studies suggest otherwise\" denerek bu varsayım zaten çürütüldü.",
        "Fonların yatırımı, karar verme davranışıyla ilgili değildir.",
        "Büyük çoğunluğun sistemde kaldığı bilgisiyle çelişir.",
        "Emeklilik yaşı yeni bir konudur ve bulguları sonuca bağlamaz.",
        ""
      ],
      tr: "Ekonomistler bir zamanlar insanların seçim yapmadan önce her seçeneği dikkatle tarttığını varsayardı. Emeklilik planlarıyla ilgili çalışmalar ise aksini düşündürüyor. Çalışanların kendilerinin kaydolması gerektiğinde birçoğu bunu bir türlü yapmıyor. Otomatik kaydedilip ayrılmakta serbest bırakıldıklarında ise büyük çoğunluğu kalıyor. Görünüşe göre eylem gerektirmeyen seçeneğin üzerimizde güçlü bir çekimi var.",
      keywords: [["weigh up","tartmak, ölçüp biçmek"],["pension scheme","emeklilik planı"],["enrol","kaydetmek"],["get round to","-e fırsat bulmak, el atmak"]],
      tip: "Karşılaştırılan iki durumun ortak dersini sor: sonuç cümlesi ikisini birden açıklar."
    },
    {
      id: "pr1-pc-7", type: "paragraph", topic: "paragraph", level: 2,
      stem: "---- Sunlight cannot reach these depths, so there are no plants for animals to feed on. Instead, bacteria obtain energy from chemicals in the hot water flowing out of cracks in the seabed. Giant tube worms, crabs and mussels all depend on these bacteria, directly or indirectly.",
      options: [
        "Coastal waters are home to the majority of the fish that are caught for human consumption.",
        "The deep ocean floor is a cold and lifeless desert in which no animal can possibly survive.",
        "The discovery of rich animal communities around deep-sea vents in 1977 astonished biologists.",
        "Modern submarines are able to remain under water for several months at a time.",
        "Hot water from beneath the ground is increasingly being used to heat homes and offices."
      ],
      answer: 2,
      why: "\"These depths\" ve deniz tabanındaki sıcak su, derin deniz bacalarının önceden tanıtılmasını gerektirir. Geri kalan cümleler oradaki yaşamın neden şaşırtıcı olduğunu açıklar.",
      wrong: [
        "Kıyı suları derin değildir; \"these depths\" karşılıksız kalır.",
        "Paragraf orada solucan, yengeç ve midye yaşadığını söylüyor; çelişir.",
        "",
        "Denizaltılar, ışıksız ortamda yaşayan canlılar konusunu tanıtmaz.",
        "Jeotermal ısıtma, deniz canlıları konusuyla ilgisizdir."
      ],
      tr: "1977'de derin deniz bacalarının çevresinde zengin hayvan topluluklarının keşfedilmesi biyologları hayrete düşürdü. Güneş ışığı bu derinliklere ulaşamaz, bu yüzden hayvanların beslenebileceği bitki yoktur. Bunun yerine bakteriler, deniz tabanındaki çatlaklardan çıkan sıcak sudaki kimyasallardan enerji elde eder. Dev tüp solucanları, yengeçler ve midyeler doğrudan ya da dolaylı olarak bu bakterilere bağımlıdır.",
      keywords: [["vent","baca, çıkış ağzı"],["crack","çatlak"],["seabed","deniz tabanı"],["mussel","midye"],["astonish","hayrete düşürmek"]],
      tip: "İkinci cümledeki \"these + isim\" ilk cümlede tanıtılmış olmalıdır; hangi seçenek onu tanıtıyor?"
    },
    {
      id: "pr1-pc-8", type: "paragraph", topic: "paragraph", level: 2,
      stem: "For centuries, scholars could copy Egyptian hieroglyphs but not read them. The Rosetta Stone, found in 1799, carried the same decree in three scripts, one of which was ancient Greek. ---- By comparing the royal names in the different versions, Champollion worked out that some hieroglyphs represented sounds. His breakthrough, announced in 1822, opened up three thousand years of written history.",
      options: [
        "As Greek was well understood, it offered a key to the other two versions.",
        "None of these scripts, however, could be read by anyone living at that time.",
        "The stone itself is made of a dark and very hard rock.",
        "Papyrus, by contrast, was light and could easily be carried over long distances.",
        "Most Egyptians in ancient times lived in small villages along the River Nile."
      ],
      answer: 0,
      why: "Önceki cümle yazılardan birinin Yunanca olduğunu, sonraki ise karşılaştırma yapıldığını söylüyor. Yunancanın bilinmesi karşılaştırmayı mümkün kılan halkadır.",
      wrong: [
        "",
        "Hiçbiri okunamasaydı metinleri karşılaştırıp çözmek mümkün olmazdı.",
        "Taşın malzemesi, yazının nasıl çözüldüğünü anlatan akıştan sapar.",
        "Papirüs, üç yazıyla ilgili bilgi ile karşılaştırma yöntemi arasında köprü kurmaz.",
        "Yerleşim bilgisi yazının çözülmesiyle ilgisizdir."
      ],
      tr: "Yüzyıllar boyunca bilginler Mısır hiyerogliflerini kopyalayabiliyor ama okuyamıyordu. 1799'da bulunan Rosetta Taşı aynı fermanı, biri eski Yunanca olmak üzere üç yazıyla taşıyordu. Yunanca iyi bilindiğinden öteki iki metin için bir anahtar sunuyordu. Champollion farklı metinlerdeki kraliyet adlarını karşılaştırarak bazı hiyerogliflerin sesleri temsil ettiğini ortaya çıkardı. 1822'de duyurduğu bu atılım, üç bin yıllık yazılı tarihin kapılarını açtı.",
      keywords: [["decree","ferman, kararname"],["script","yazı sistemi"],["breakthrough","atılım, çığır açan buluş"],["work out","çözmek, bulmak"]],
      tip: "Boşluktan önce verilen ayrıntı (one of which was Greek) çoğu kez boşlukta kullanılır."
    },
    {
      id: "pr1-pc-9", type: "paragraph", topic: "paragraph", level: 1,
      stem: "Fire is usually seen as the enemy of forests. ---- The cones of some pines, for instance, are sealed with resin and release their seeds only when they are heated. Fire also clears away dense undergrowth, giving young plants access to light. For these reasons, foresters in some regions now light small, carefully controlled fires.",
      options: [
        "Every year, it destroys huge areas of woodland and countless habitats.",
        "Even a small fire can therefore do permanent damage to woodland.",
        "The majority of forest fires are started by careless human beings.",
        "Certain trees, however, actually need it in order to reproduce.",
        "Modern satellites make it possible to detect one within minutes."
      ],
      answer: 3,
      why: "\"For instance\" ile verilen örnek, ısınınca tohum bırakan çamlardır; yani boşlukta bazı ağaçların üremek için ateşe ihtiyaç duyduğu söylenmelidir. \"However\" da ilk cümleyle zıtlığı kurar.",
      wrong: [
        "Yangının zararını sürdürür; oysa \"for instance\" ile gelen örnek yararını gösterir.",
        "Ormancıların küçük yangınları bilerek çıkarmasıyla çelişir.",
        "Yangınların çıkış nedeni, kozalak örneğiyle desteklenmez.",
        "",
        "Uydu ile tespit, ardından gelen tohum örneğine bağlanmaz."
      ],
      tr: "Yangın genellikle ormanların düşmanı olarak görülür. Oysa bazı ağaçların üremek için aslında ona ihtiyacı vardır. Örneğin bazı çamların kozalakları reçineyle mühürlüdür ve tohumlarını yalnızca ısındıklarında bırakır. Yangın ayrıca sık çalılıkları temizleyerek genç bitkilerin ışığa ulaşmasını sağlar. Bu nedenlerle bazı bölgelerde ormancılar artık küçük, dikkatle denetlenen yangınlar çıkarıyor.",
      keywords: [["cone","kozalak"],["resin","reçine"],["undergrowth","çalılık, orman altı bitkisi"],["reproduce","üremek"]],
      tip: "\"For instance\" görünce örneğin neyi kanıtladığını sor; boşluk o genel yargıdır."
    },
    {
      id: "pr1-pc-10", type: "paragraph", topic: "paragraph", level: 2,
      stem: "In a series of experiments, students took notes on a lecture either by hand or on a laptop. Those with laptops wrote down far more, often copying the lecturer's words exactly. Those writing by hand could not keep up, so they had to select and rephrase the main ideas. When their grasp of the concepts was tested, the handwriting group did better. ----",
      options: [
        "The more notes students take, in other words, the better they understand a lecture.",
        "Processing information, it appears, matters more than recording a lot of it.",
        "Laptops have become much lighter and cheaper in recent years.",
        "Lecturers, for their part, are often unaware that they are speaking too quickly.",
        "This explains why the students with laptops were more successful in the test."
      ],
      answer: 1,
      why: "Elle yazanlar az ama seçip yeniden ifade ederek not aldı ve kavramları daha iyi anladı. Çıkan ders: bilgiyi işlemek, çok kaydetmekten önemlidir.",
      wrong: [
        "Daha çok not alan dizüstü grubu daha başarısızdı; çelişir.",
        "",
        "Bilgisayarların fiyatı deneyin sonucuna bağlanmaz.",
        "Öğretim görevlilerinin hızı, iki grubun karşılaştırmasını sonuca bağlamaz.",
        "Testte daha başarılı olan grup elle yazanlardı."
      ],
      tr: "Bir dizi deneyde öğrenciler bir derste ya elle ya da dizüstü bilgisayarla not aldı. Bilgisayar kullananlar çok daha fazla şey yazdı ve çoğu kez öğretim görevlisinin sözlerini aynen kopyaladı. Elle yazanlar yetişemediğinden ana fikirleri seçip yeniden ifade etmek zorunda kaldı. Kavramları ne kadar anladıkları sınandığında elle yazan grup daha başarılı oldu. Görünüşe göre bilgiyi işlemek, çok miktarda bilgi kaydetmekten daha önemli.",
      keywords: [["rephrase","başka sözlerle ifade etmek"],["keep up","yetişmek, ayak uydurmak"],["grasp","kavrayış"],["process","işlemek"]],
      tip: "Deney paragraflarında son cümle bulgunun yorumudur; hangi grubun kazandığını yanlış veren seçeneği ele."
    },
    {
      id: "pr1-pc-11", type: "paragraph", topic: "paragraph", level: 2,
      stem: "Whales rely on sound to find food, locate mates and stay in touch over long distances. Over the past century, however, shipping has made the oceans far noisier. ---- This appears to cost them extra energy, and it may still not be enough for them to be heard. Making ships travel more slowly, which reduces engine and propeller noise, is one of the simplest remedies.",
      options: [
        "Fortunately, whales do not seem to be disturbed by the noise around them.",
        "Most countries agreed to stop hunting whales commercially during the 1980s.",
        "Some species are able to stay under water for more than an hour at a time.",
        "The great majority of the goods traded in the world are transported by sea.",
        "Some of these animals have begun to call more loudly in order to cope."
      ],
      answer: 4,
      why: "\"This appears to cost them extra energy ... not be enough for them to be heard\" balinaların duyulmak için yaptığı bir şeye gönderir: daha yüksek sesle çağırmak.",
      wrong: [
        "Fazladan enerji harcamaları ve duyulamamaları söylenirken bu çelişir.",
        "Balina avı yasağı gürültü konusundan sapar; \"This ... cost them extra energy\" ile bağlanmaz.",
        "Dalış süresi, duyulmaya çalışma fikrini hazırlamaz.",
        "Deniz ticareti bilgisi, \"them\" ile gösterilen balinaların davranışını açıklamaz.",
        ""
      ],
      tr: "Balinalar yiyecek bulmak, eşlerinin yerini saptamak ve uzun mesafelerde iletişimde kalmak için sese dayanır. Ancak geçen yüzyılda deniz taşımacılığı okyanusları çok daha gürültülü hâle getirdi. Bu hayvanların bazıları bununla baş etmek için daha yüksek sesle çağrı yapmaya başladı. Bu, onlara fazladan enerji harcatıyor gibi görünüyor ve yine de duyulmaları için yeterli olmayabilir. Gemilerin daha yavaş gitmesini sağlamak, motor ve pervane gürültüsünü azalttığı için en basit çözümlerden biridir.",
      keywords: [["rely on","-e dayanmak, bel bağlamak"],["mate","eş"],["cope","baş etmek"],["propeller","pervane"],["remedy","çare"]],
      tip: "\"This\" zamirinin yerine her seçeneği koy: hangisi \"enerjiye mal olur\" ve \"yeterli olmayabilir\"?"
    },
    {
      id: "pr1-pc-12", type: "paragraph", topic: "paragraph", level: 2,
      stem: "---- Before its introduction, dock workers had to load sacks, barrels and crates one by one, and a ship could spend a week or more in port. Standard boxes that could be moved straight from ship to truck reduced this to a matter of hours. As transport costs fell, it became profitable to manufacture goods thousands of kilometres away from the customer.",
      options: [
        "Few inventions have changed world trade as much as the metal shipping container.",
        "The steamship made it possible to cross the Atlantic in little more than a week.",
        "Working in a port has always been regarded as a dangerous and badly paid occupation.",
        "The shipping container has had surprisingly little effect on the global economy.",
        "Air transport is the fastest way of delivering goods, but it is also the most expensive."
      ],
      answer: 0,
      why: "\"Its introduction\" ve \"standard boxes\" konteyneri gösterir; paragraf da ticareti nasıl değiştirdiğini anlatır. Konu cümlesi hem nesneyi hem büyük etkiyi vermelidir.",
      wrong: [
        "",
        "Sonraki cümleler standart kutulardan söz ediyor; buharlı gemi bunu tanıtmaz.",
        "Tehlikeli iş yargısı, bir buluşun getirdiği değişimi tanıtmaz; \"its introduction\" karşılıksız kalır.",
        "Maliyetlerin düşmesi ve üretimin uzağa taşınması büyük bir etkidir; çelişir.",
        "Hava taşımacılığı, limanlardaki yükleme süreciyle ilgisizdir."
      ],
      tr: "Dünya ticaretini metal nakliye konteyneri kadar değiştiren pek az buluş vardır. Kullanıma girmesinden önce liman işçileri çuvalları, fıçıları ve sandıkları tek tek yüklemek zorundaydı ve bir gemi limanda bir hafta ya da daha uzun kalabiliyordu. Gemiden doğrudan kamyona aktarılabilen standart kutular bu süreyi birkaç saate indirdi. Taşıma maliyetleri düştükçe malları müşteriden binlerce kilometre uzakta üretmek kârlı hâle geldi.",
      keywords: [["crate","sandık, kasa"],["barrel","fıçı"],["dock worker","liman işçisi"],["profitable","kârlı"]],
      tip: "İkinci cümledeki \"its\" kimi gösteriyor? Konu cümlesi bu adı içermeli ve sonraki kanıtlarla aynı yönde olmalı."
    },
    {
      id: "pr1-pc-13", type: "paragraph", topic: "paragraph", level: 2,
      stem: "Machine translation used to depend on rules written by linguists. ---- By analysing millions of sentences and their translations, these programs learn which expressions tend to correspond to one another. The results are far more fluent, but fluency can be misleading. A sentence may read perfectly while saying something quite different from the original.",
      options: [
        "Rules of this kind still form the basis of all the translation programs in use today.",
        "Professional translators are usually paid according to the number of words they translate.",
        "Today's systems, by contrast, discover patterns for themselves in huge collections of text.",
        "Linguists estimate that about seven thousand languages are spoken in the world.",
        "Human translators consequently lost their jobs within just a few years."
      ],
      answer: 2,
      why: "\"Used to\" bir geçiş bekletir, \"these programs ... By analysing millions of sentences\" ise yeni sistemleri açıklar. Boşluk bugünkü, örüntüleri kendisi bulan sistemleri tanıtmalıdır.",
      wrong: [
        "\"Used to depend\" bu dönemin kapandığını gösterir; ayrıca sonraki cümledeki öğrenme yöntemiyle çelişir.",
        "Çevirmenlerin ücreti, \"these programs\" ifadesine bağlanmaz.",
        "",
        "Dil sayısı, programların çalışma biçimiyle ilgisizdir.",
        "Paragraf işsizlikten söz etmiyor; \"these programs\" da karşılıksız kalır."
      ],
      tr: "Makine çevirisi eskiden dil bilimcilerin yazdığı kurallara dayanırdı. Bugünün sistemleri ise dev metin derlemlerindeki örüntüleri kendileri keşfediyor. Bu programlar milyonlarca cümleyi ve çevirilerini çözümleyerek hangi ifadelerin birbirine karşılık gelme eğiliminde olduğunu öğreniyor. Sonuçlar çok daha akıcı, ama akıcılık yanıltıcı olabilir. Bir cümle kusursuz okunurken özgün metinden oldukça farklı bir şey söylüyor olabilir.",
      keywords: [["correspond to","-e karşılık gelmek"],["fluent","akıcı"],["misleading","yanıltıcı"],["pattern","örüntü"]],
      tip: "\"Used to\" ile başlayan paragrafta çoğu kez \"today / by contrast\" ile karşıtlık gelir."
    },
    {
      id: "pr1-pc-14", type: "paragraph", topic: "paragraph", level: 2,
      stem: "In 1935, around a hundred cane toads were brought to Australia to control beetles that were damaging sugar cane. The adult beetles, however, lived high on the plants, out of the toads' reach. Instead, the toads fed on native insects and multiplied rapidly. Their poisonous skin also killed many of the animals that tried to eat them. ----",
      options: [
        "Farmers were thus finally freed from the beetles that threatened their crops.",
        "Sugar cane grows best in warm regions that receive plenty of rain.",
        "Toads have drier and rougher skin than frogs.",
        "The cure, in short, turned out to be worse than the disease.",
        "The toads consequently disappeared from the continent within a few years."
      ],
      answer: 3,
      why: "Böceklere karşı getirilen kurbağalar işe yaramadığı gibi yerli hayvanlara zarar verdi. \"Çare hastalıktan beter çıktı\" deyimi bu tabloyu özetler; \"in short\" da özet işaretidir.",
      wrong: [
        "Kurbağalar böceklere ulaşamadı; sorun çözülmüş olamaz.",
        "Şeker kamışının yetişme koşulları, anlatılan başarısızlığı özetlemez.",
        "Biyolojik tanım bilgisi, girişimin sonuçlarını bağlamaz.",
        "",
        "Hızla çoğaldıkları söylendi; ortadan kaybolmaları çelişir."
      ],
      tr: "1935'te şeker kamışına zarar veren böcekleri kontrol altına almak için Avustralya'ya yüz kadar kamış kurbağası getirildi. Ancak yetişkin böcekler bitkilerin üst kısımlarında, kurbağaların erişemeyeceği yerde yaşıyordu. Kurbağalar bunun yerine yerli böceklerle beslendi ve hızla çoğaldı. Zehirli derileri de onları yemeye çalışan birçok hayvanı öldürdü. Kısacası çare, hastalıktan beter çıktı.",
      keywords: [["cane toad","kamış kurbağası"],["beetle","kın kanatlı böcek"],["native","yerli"],["multiply","çoğalmak"],["turn out","sonuçta ... çıkmak"]],
      tip: "\"In short\" özet ister; mecazlı özet cümlesini paragraftaki olaylarla tek tek eşleştir."
    },
    {
      id: "pr1-pc-15", type: "paragraph", topic: "paragraph", level: 3,
      stem: "Most planets outside our solar system are too faint and distant to be seen directly. Astronomers therefore look for the effects that they have on the stars they orbit. ---- If this dimming is repeated at regular intervals, an orbiting planet is the most likely explanation. The amount of light that is blocked also reveals how large the planet is.",
      options: [
        "A planet's gravity, for example, makes its star move very slightly back and forth.",
        "When a planet passes in front of its star, the star's brightness falls slightly.",
        "Some of the planets found so far may well have conditions that are suitable for life.",
        "The nearest star to our own Sun is more than four light years away from us.",
        "New telescopes have made it easy to photograph these planets in great detail."
      ],
      answer: 1,
      why: "\"This dimming\" (bu kararma) ifadesinin karşılığı boşlukta olmalıdır: gezegen önünden geçince yıldızın parlaklığı biraz düşer.",
      wrong: [
        "Yıldızın sallanması da gerçek bir etkidir, ama \"this dimming\" (bu kararma) ona gönderme yapamaz.",
        "",
        "Yaşam olasılığı, sözü edilen kararmayı tanıtmaz.",
        "Uzaklık bilgisi, \"this dimming\" ifadesine karşılık vermez.",
        "Çoğunun doğrudan görülemeyecek kadar sönük olmasıyla çelişir."
      ],
      tr: "Güneş sistemimizin dışındaki gezegenlerin çoğu doğrudan görülemeyecek kadar sönük ve uzaktır. Bu yüzden gök bilimciler, çevresinde döndükleri yıldızlar üzerindeki etkilerini arar. Bir gezegen yıldızının önünden geçtiğinde yıldızın parlaklığı biraz düşer. Bu kararma düzenli aralıklarla yineleniyorsa en olası açıklama yörüngede dönen bir gezegendir. Engellenen ışık miktarı gezegenin ne kadar büyük olduğunu da ortaya koyar.",
      keywords: [["faint","sönük"],["orbit","yörüngesinde dönmek"],["dimming","kararma, parlaklığın azalması"],["interval","aralık"]],
      tip: "\"This + isim\" en güçlü ipucudur; konusu yakın seçenekler arasında isme tam karşılık vereni seç."
    },
    {
      id: "pr1-pc-16", type: "paragraph", topic: "paragraph", level: 2,
      stem: "---- In one experiment, volunteers who had first copied numbers out of a telephone directory went on to think of more uses for a plastic cup than those who had started the creative task straight away. Psychologists believe that a dull activity leaves the mind free to wander and to make unusual connections. Filling every spare minute with a smartphone may therefore come at a cost.",
      options: [
        "Creativity is a gift that circumstances can do nothing to change.",
        "Dull work makes people perform badly in creative tasks.",
        "Most repetitive office jobs have been taken over by machines.",
        "Smartphones have given people new ways of being creative.",
        "Unpleasant as it is, boredom may have a useful side."
      ],
      answer: 4,
      why: "Deney, sıkıcı bir işin ardından yaratıcılığın arttığını gösteriyor; son cümle de boş anları doldurmanın bedelinden söz ediyor. Konu cümlesi can sıkıntısının yararlı yönünü bildirmelidir.",
      wrong: [
        "Deney, önceki etkinliğin yaratıcılığı etkilediğini gösteriyor; çelişir.",
        "Sıkıcı işi yapan grup daha çok fikir üretti; bulgunun tersi.",
        "Otomasyon, sıkılmanın zihne etkisini anlatan paragrafı tanıtmaz.",
        "Son cümle telefonla her boşluğu doldurmanın bedeli olduğunu söylüyor; ters yönde.",
        ""
      ],
      tr: "Can sıkıntısı ne kadar nahoş olsa da yararlı bir yanı olabilir. Bir deneyde önce telefon rehberinden numara kopyalayan gönüllüler, plastik bir bardak için, yaratıcı göreve hemen başlayanlardan daha çok kullanım alanı düşündü. Psikologlar, sıkıcı bir etkinliğin zihni serbestçe dolaşmaya ve alışılmadık bağlantılar kurmaya açık bıraktığına inanıyor. Bu nedenle her boş dakikayı akıllı telefonla doldurmanın bir bedeli olabilir.",
      keywords: [["boredom","can sıkıntısı"],["dull","sıkıcı"],["wander","(zihin) dalıp gitmek, dolaşmak"],["come at a cost","bedeli olmak"]],
      tip: "Konu cümlesini ararken son cümleyi de oku: baş ve son çoğunlukla aynı fikri taşır."
    },
    {
      id: "pr1-ir-1", type: "irrelevant", topic: "irrelevant", level: 1,
      stem: "(I) Honey is one of the few foods that can last for centuries without spoiling. (II) Its low water content makes it almost impossible for bacteria to grow in it. (III) A single hive may contain as many as fifty thousand bees in summer. (IV) Honey is also acidic, which creates a further obstacle for micro-organisms. (V) As long as the jar is kept tightly closed, therefore, it remains safe to eat almost indefinitely.",
      options: ["I","II","III","IV","V"],
      answer: 2,
      why: "Paragraf balın neden bozulmadığını açıklıyor. (III) kovandaki arı sayısını veriyor; bal ile ilişkili görünse de dayanıklılık konusuna katkısı yok ve (II) ile (IV) arasındaki neden sıralamasını kesiyor.",
      wrong: [
        "Konu cümlesi: balın bozulmadan kalabildiğini tanıtır.",
        "İlk nedeni (düşük su oranı) verir; \"its\" balı gösterir.",
        "",
        "\"Also\" ile ikinci nedeni (asitlik) ekler.",
        "\"Therefore\" ile verilen nedenleri sonuca bağlar."
      ],
      tr: "(I) Bal, yüzyıllarca bozulmadan kalabilen az sayıdaki yiyecekten biridir. (II) Düşük su oranı, bakterilerin içinde çoğalmasını neredeyse imkânsız kılar. (III) Tek bir kovanda yazın elli bin kadar arı bulunabilir. (IV) Bal ayrıca asitlidir; bu da mikroorganizmalar için ek bir engel oluşturur. (V) Bu nedenle kavanozu sıkıca kapalı tutulduğu sürece neredeyse sonsuza dek güvenle yenebilir.",
      keywords: [["spoil","bozulmak"],["hive","kovan"],["acidic","asitli"],["indefinitely","süresiz olarak"]],
      tip: "\"Also\" hangi bilgiye ekleme yapıyor? Araya giren ve listeye ait olmayan cümleyi çıkar."
    },
    {
      id: "pr1-ir-2", type: "irrelevant", topic: "irrelevant", level: 2,
      stem: "(I) People tend to remember the first and last items on a list better than those in the middle. (II) Memory loss in old age may be an early sign of a more serious illness. (III) The first items are thought to be repeated mentally more often, so they pass into long-term memory. (IV) The last ones, on the other hand, are still present in short-term memory when recall begins. (V) If there is a delay before the test, this advantage of the final items disappears.",
      options: ["I","II","III","IV","V"],
      answer: 1,
      why: "Paragraf listedeki sıranın hatırlamaya etkisini anlatıyor. (II) yaşlılıkta bellek kaybından söz ediyor; bellek sözcüğü ortak olsa da liste öğeleriyle bağı yok. (III) doğrudan (I)'i açıklıyor.",
      wrong: [
        "Konu cümlesi: listenin başı ve sonunun daha iyi hatırlandığını söyler.",
        "",
        "Baştaki öğelerin neden hatırlandığını açıklar.",
        "\"The last ones, on the other hand\" ile son öğelere geçer.",
        "\"This advantage\" ile son öğelerin üstünlüğüne gönderir."
      ],
      tr: "(I) İnsanlar bir listenin ilk ve son öğelerini ortadakilerden daha iyi hatırlama eğilimindedir. (II) Yaşlılıkta bellek kaybı daha ciddi bir hastalığın erken belirtisi olabilir. (III) İlk öğelerin zihinde daha sık yinelendiği, bu yüzden uzun süreli belleğe geçtiği düşünülüyor. (IV) Son öğeler ise hatırlama başladığında hâlâ kısa süreli bellektedir. (V) Testten önce bir gecikme olursa son öğelerin bu üstünlüğü ortadan kalkar.",
      keywords: [["item","öğe, madde"],["recall","hatırlama"],["delay","gecikme"],["mentally","zihinsel olarak"]],
      tip: "Ortak sözcük (memory) aldatıcı olabilir; cümlenin aynı soruya mı hizmet ettiğine bak."
    },
    {
      id: "pr1-ir-3", type: "irrelevant", topic: "irrelevant", level: 2,
      stem: "(I) Much of Venice stands on wooden piles that were driven into the mud of its lagoon. (II) One might expect this timber to have rotted away within a few decades. (III) Beneath the water and mud, however, there is too little oxygen for most of the organisms that destroy wood. (IV) The city's famous carnival attracts visitors from all over the world every winter. (V) As a result, many of the original piles are still supporting buildings after several hundred years.",
      options: ["I","II","III","IV","V"],
      answer: 3,
      why: "Paragraf Venedik'in ahşap temellerinin neden çürümediğini açıklıyor. (IV) karnavaldan söz ediyor; aynı kentle ilgili olsa da (III)'teki neden ile (V)'teki sonucun arasına giriyor.",
      wrong: [
        "Konu cümlesi: kentin ahşap kazıklar üzerinde durduğunu tanıtır.",
        "\"This timber\" ile kazıklara bağlanır ve beklentiyi verir.",
        "\"However\" ile beklentinin neden gerçekleşmediğini açıklar.",
        "",
        "\"As a result\" ile oksijen azlığının sonucunu bildirir."
      ],
      tr: "(I) Venedik'in büyük bölümü, lagünün çamuruna çakılmış ahşap kazıklar üzerinde durur. (II) Bu kerestenin birkaç on yıl içinde çürüyüp gitmiş olması beklenebilir. (III) Oysa suyun ve çamurun altında, ahşabı yok eden organizmaların çoğu için yeterli oksijen yoktur. (IV) Kentin ünlü karnavalı her kış dünyanın dört bir yanından ziyaretçi çeker. (V) Sonuç olarak özgün kazıkların birçoğu yüzlerce yıl sonra hâlâ binaları taşımaktadır.",
      keywords: [["pile","kazık"],["rot","çürümek"],["lagoon","lagün, denizkulağı"],["support","taşımak, desteklemek"]],
      tip: "\"As a result\" cümlesini aday cümleye bağla: karnaval, kazıkların sağlam kalmasına neden olabilir mi?"
    },
    {
      id: "pr1-ir-4", type: "irrelevant", topic: "irrelevant", level: 2,
      stem: "(I) The potato was first cultivated in the Andes thousands of years ago. (II) Spanish ships brought it to Europe in the sixteenth century, but many people were unwilling to eat it. (III) Some even blamed the unfamiliar plant for diseases such as leprosy. (IV) Only after repeated grain shortages did Europeans come to value it as a cheap and reliable food. (V) Rice, by contrast, needs large amounts of water and is usually grown in flooded fields.",
      options: ["I","II","III","IV","V"],
      answer: 4,
      why: "Paragraf patatesin kökenini ve Avrupa'da kabul edilişini zaman sırasıyla anlatıyor. (V) pirincin yetiştirilme koşullarına geçiyor; \"by contrast\" bağlacı var ama öncesinde patatesin yetiştirilme koşullarına ilişkin, karşılaştırılacak bir bilgi yok.",
      wrong: [
        "Konu cümlesi: patatesin kökenini verir.",
        "\"It\" ile patatesi sürdürür, Avrupa'ya gelişini anlatır.",
        "\"Some even\" ile (II)'deki isteksizliği örnekler.",
        "Patatesin sonunda nasıl benimsendiğini anlatarak süreci tamamlar.",
        ""
      ],
      tr: "(I) Patates ilk kez binlerce yıl önce And Dağları'nda yetiştirildi. (II) İspanyol gemileri onu on altıncı yüzyılda Avrupa'ya getirdi, ama birçok kişi yemeye isteksizdi. (III) Hatta bazıları cüzzam gibi hastalıklar için bu yabancı bitkiyi suçladı. (IV) Avrupalılar ancak yinelenen tahıl kıtlıklarından sonra onu ucuz ve güvenilir bir besin olarak değerli görmeye başladı. (V) Buna karşılık pirinç çok miktarda su ister ve genellikle su basmış tarlalarda yetiştirilir.",
      keywords: [["cultivate","yetiştirmek"],["unwilling","isteksiz"],["shortage","kıtlık"],["leprosy","cüzzam"]],
      tip: "Bağlaç (by contrast) bir cümleyi otomatik olarak uygun yapmaz; karşılaştırılan şeyin metinde bulunup bulunmadığına bak."
    },
    {
      id: "pr1-ir-5", type: "irrelevant", topic: "irrelevant", level: 2,
      stem: "(I) Optical fibres carry information as pulses of light along very thin strands of glass. (II) Glass was already being made in Mesopotamia more than four thousand years ago. (III) The light remains inside the strand because it is reflected again and again off the inner walls. (IV) Since so little of it is lost on the way, signals can travel great distances before they need to be boosted. (V) This makes fibres far more suitable than copper wires for long-distance communication.",
      options: ["I","II","III","IV","V"],
      answer: 1,
      why: "Paragraf optik fiberlerin nasıl çalıştığını ve neden üstün olduğunu anlatıyor. (II) camın tarihine sapıyor; \"glass\" sözcüğü ortak olsa da ışığın iletimiyle ilgisi yok.",
      wrong: [
        "Konu cümlesi: optik fiberin ne yaptığını tanıtır.",
        "",
        "\"The light\" ve \"the strand\" ile (I)'e bağlanır, çalışma ilkesini açıklar.",
        "\"It\" ile ışığı sürdürür, kaybın azlığını anlatır.",
        "\"This\" ile (IV)'teki özelliğin yararını belirtir."
      ],
      tr: "(I) Optik fiberler bilgiyi, çok ince cam teller boyunca ışık darbeleri olarak taşır. (II) Cam, dört bin yılı aşkın bir süre önce Mezopotamya'da zaten üretiliyordu. (III) Işık, iç duvarlardan tekrar tekrar yansıdığı için telin içinde kalır. (IV) Yolda çok azı kaybolduğundan sinyaller güçlendirilmeleri gerekmeden uzun mesafeler katedebilir. (V) Bu, fiberleri uzun mesafeli iletişim için bakır tellerden çok daha uygun kılar.",
      keywords: [["optical fibre","optik fiber"],["strand","tel, lif"],["reflect","yansıtmak"],["boost","güçlendirmek"]],
      tip: "(III)'teki \"the light\" ve \"the strand\" doğrudan (I)'e bağlanıyorsa aradaki cümle şüphelidir."
    },
    {
      id: "pr1-ir-6", type: "irrelevant", topic: "irrelevant", level: 2,
      stem: "(I) The more people witness an emergency, the less likely any one of them is to help. (II) Psychologists explain this partly by the fact that responsibility is felt to be shared. (III) Emergency telephone numbers differ from one country to another. (IV) People also look to those around them for guidance, and if nobody reacts, they assume that nothing is wrong. (V) Asking one particular person for help is therefore more effective than shouting to a whole crowd.",
      options: ["I","II","III","IV","V"],
      answer: 2,
      why: "Paragraf kalabalıkta neden az kişinin yardım ettiğini açıklıyor. (III) acil telefon numaralarının ülkeye göre değiştiğini söylüyor; davranışın nedenleriyle ilgisi yok ve (II) ile (IV) arasındaki sıralamayı bozuyor.",
      wrong: [
        "Konu cümlesi: tanık sayısı arttıkça yardım olasılığının düştüğünü söyler.",
        "\"This\" ile olguya gönderir, ilk açıklamayı verir.",
        "",
        "\"Also\" ile ikinci açıklamayı ekler.",
        "\"Therefore\" ile iki açıklamadan pratik bir sonuç çıkarır."
      ],
      tr: "(I) Bir acil duruma ne kadar çok kişi tanık olursa, herhangi birinin yardım etme olasılığı o kadar düşer. (II) Psikologlar bunu kısmen sorumluluğun paylaşıldığının hissedilmesiyle açıklar. (III) Acil durum telefon numaraları ülkeden ülkeye değişir. (IV) İnsanlar ayrıca ne yapacaklarını anlamak için çevrelerindekilere bakar ve kimse tepki vermezse bir sorun olmadığını varsayar. (V) Bu yüzden belirli bir kişiden yardım istemek, bütün bir kalabalığa bağırmaktan daha etkilidir.",
      keywords: [["witness","tanık olmak"],["emergency","acil durum"],["guidance","yol gösterme, rehberlik"],["assume","varsaymak"]],
      tip: "\"Partly ... also\" iki neden bekletir; aralarına giren ve neden olmayan cümleyi ara."
    },
    {
      id: "pr1-ir-7", type: "irrelevant", topic: "irrelevant", level: 2,
      stem: "(I) A number of historic cities have begun to limit the flow of tourists. (II) Crowded streets, rising rents and overloaded services have made daily life hard for residents. (III) Some have introduced an entry fee for day visitors, while others have banned large cruise ships. (IV) Until the age of flight, sea travel was the only way of crossing the oceans. (V) Officials hope that such measures will ease the pressure without destroying the local economy.",
      options: ["I","II","III","IV","V"],
      answer: 3,
      why: "Paragraf tarihî kentlerin aşırı turizme karşı önlemlerini anlatıyor. (IV) deniz yolculuğunun geçmişinden söz ediyor; gemi sözcüğüyle (III)'e yakın görünse de önlemlerle ilgisi yok. \"Such measures\" doğrudan (III)'e bağlanır.",
      wrong: [
        "Konu cümlesi: kentlerin turist akışını sınırladığını bildirir.",
        "Sınırlamanın nedenlerini sıralar.",
        "\"Some ... others\" ile alınan önlemleri örnekler.",
        "",
        "\"Such measures\" ile (III)'teki önlemlere gönderir."
      ],
      tr: "(I) Bir dizi tarihî kent turist akışını sınırlamaya başladı. (II) Kalabalık sokaklar, artan kiralar ve aşırı yüklenen hizmetler, sakinler için günlük yaşamı zorlaştırdı. (III) Bazıları günübirlik ziyaretçilere giriş ücreti getirirken bazıları büyük yolcu gemilerini yasakladı. (IV) Uçuş çağına kadar okyanusları aşmanın tek yolu deniz yolculuğuydu. (V) Yetkililer bu tür önlemlerin yerel ekonomiyi yok etmeden baskıyı hafifleteceğini umuyor.",
      keywords: [["resident","sakin, oturan kişi"],["measure","önlem"],["ease","hafifletmek"],["overloaded","aşırı yüklenmiş"]],
      tip: "\"Such measures\" gibi göndermelerin karşılığı hemen önceki cümlede olmalıdır; değilse araya bozan cümle girmiştir."
    },
    {
      id: "pr1-ir-8", type: "irrelevant", topic: "irrelevant", level: 3,
      stem: "(I) Hospitals today use advanced imaging techniques to detect diseases at an early stage. (II) In the 1840s, the Hungarian doctor Ignaz Semmelweis noticed that many women in his Vienna clinic were dying after childbirth. (III) He suspected that doctors were carrying infectious material on their hands from the autopsy room. (IV) When he made them wash their hands in a chlorine solution, the death rate fell dramatically. (V) Even so, most of his colleagues rejected his ideas, which were widely accepted only after his death.",
      options: ["I","II","III","IV","V"],
      answer: 0,
      why: "(II)–(V) Semmelweis'ın gözlemini, varsayımını, uygulamasını ve gördüğü tepkiyi zaman sırasıyla anlatıyor. (I) günümüzdeki görüntüleme yöntemlerinden söz ediyor; tıp alanı ortak olsa da hiçbir cümle ona bağlanmıyor.",
      wrong: [
        "",
        "Asıl giriş cümlesi: kişiyi, dönemi ve sorunu tanıtır.",
        "\"He\" ile Semmelweis'a bağlanır, kuşkusunu anlatır.",
        "Kuşkuya dayalı uygulamayı ve sonucunu verir.",
        "\"Even so\" ile başarıya karşın reddedilmesini anlatır."
      ],
      tr: "(I) Günümüzde hastaneler hastalıkları erken evrede saptamak için gelişmiş görüntüleme teknikleri kullanıyor. (II) 1840'larda Macar doktor Ignaz Semmelweis, Viyana'daki kliniğinde birçok kadının doğumdan sonra öldüğünü fark etti. (III) Doktorların otopsi odasından ellerinde bulaşıcı madde taşıdığından kuşkulandı. (IV) Onlara ellerini klorlu bir çözeltide yıkattığında ölüm oranı çarpıcı biçimde düştü. (V) Yine de meslektaşlarının çoğu fikirlerini reddetti; bu fikirler ancak ölümünden sonra yaygın kabul gördü.",
      keywords: [["imaging","görüntüleme"],["infectious","bulaşıcı"],["autopsy","otopsi"],["dramatically","çarpıcı biçimde"]],
      tip: "İlk cümle de bozan cümle olabilir: (II) tek başına bir giriş gibi duruyorsa (I)'in gerekli olup olmadığını sına."
    },
    {
      id: "pr1-ir-9", type: "irrelevant", topic: "irrelevant", level: 2,
      stem: "(I) Geckos can run up smooth walls and even across ceilings. (II) Their feet are not covered with glue, nor do they work like suction cups. (III) Instead, each toe carries many thousands of microscopic hairs that cling to surfaces through weak forces between molecules. (IV) Inspired by this, engineers have designed reusable tapes and robots that can climb glass. (V) Most species of gecko are active at night and feed mainly on insects.",
      options: ["I","II","III","IV","V"],
      answer: 4,
      why: "Paragraf gekoların nasıl tutunduğunu ve bunun mühendislere nasıl esin verdiğini anlatıyor. (V) aynı hayvanla ilgili olsa da gece etkinliği ve beslenmeden söz ederek tutunma konusundan ayrılıyor.",
      wrong: [
        "Konu cümlesi: gekoların tırmanma yeteneğini tanıtır.",
        "Akla gelen yanlış açıklamaları eler; \"their\" gekoları gösterir.",
        "\"Instead\" ile gerçek açıklamayı verir.",
        "\"Inspired by this\" ile bu düzeneğin teknolojiye uygulanmasını anlatır.",
        ""
      ],
      tr: "(I) Gekolar pürüzsüz duvarlarda yukarı, hatta tavanlarda bile koşabilir. (II) Ayakları yapışkanla kaplı değildir, vantuz gibi de çalışmaz. (III) Bunun yerine her parmakta, moleküller arasındaki zayıf kuvvetlerle yüzeylere tutunan binlerce mikroskobik kıl bulunur. (IV) Bundan esinlenen mühendisler, yeniden kullanılabilir bantlar ve cama tırmanabilen robotlar tasarladı. (V) Geko türlerinin çoğu geceleri etkindir ve çoğunlukla böceklerle beslenir.",
      keywords: [["cling to","-e tutunmak, yapışmak"],["suction cup","vantuz"],["reusable","yeniden kullanılabilir"],["inspire","esin vermek"]],
      tip: "Aynı hayvandan söz etmek yetmez; paragrafın dar konusunu (nasıl tutunur?) belirle."
    },
    {
      id: "pr1-ir-10", type: "irrelevant", topic: "irrelevant", level: 3,
      stem: "(I) Linguists predict that as many as half of the world's languages may disappear by the end of this century. (II) Adults usually find it harder than children to master the pronunciation of a foreign language. (III) A language is generally lost when parents stop passing it on, often in the hope of improving their children's economic prospects. (IV) With it may vanish songs, stories and detailed knowledge of local plants and animals. (V) To prevent this, some communities are recording elderly speakers and opening nursery schools in their own languages.",
      options: ["I","II","III","IV","V"],
      answer: 1,
      why: "Paragraf dillerin yok oluşunu, nedenini, sonuçlarını ve önlemleri işliyor. (II) yetişkinlerin yabancı dilde telaffuz güçlüğünden söz ediyor; dil konusu ortak olsa da dillerin kaybolmasıyla ilgisi yok.",
      wrong: [
        "Konu cümlesi: dillerin yok olma tehlikesini tanıtır.",
        "",
        "Dillerin neden kaybolduğunu açıklar.",
        "\"With it\" ile kaybolan dile gönderir, sonuçları sayar.",
        "\"To prevent this\" ile alınan önlemleri verir."
      ],
      tr: "(I) Dil bilimciler, dünyadaki dillerin yarısına varan bölümünün bu yüzyılın sonuna kadar yok olabileceğini öngörüyor. (II) Yetişkinler bir yabancı dilin telaffuzunda ustalaşmayı genellikle çocuklardan daha zor bulur. (III) Bir dil genellikle ebeveynler, çoğu kez çocuklarının ekonomik olanaklarını iyileştirme umuduyla, onu aktarmayı bıraktığında kaybolur. (IV) Onunla birlikte şarkılar, öyküler ve yerel bitki ve hayvanlara ilişkin ayrıntılı bilgiler de yok olabilir. (V) Bunu önlemek için bazı topluluklar yaşlı konuşurları kaydediyor ve kendi dillerinde anaokulları açıyor.",
      keywords: [["vanish","yok olmak"],["pass on","aktarmak"],["prospects","gelecek olanakları"],["predict","öngörmek"]],
      tip: "Sorun → neden → sonuç → çözüm dizisini kur; diziye girmeyen cümle bozandır."
    },
    {
      id: "pr1-ir-11", type: "irrelevant", topic: "irrelevant", level: 2,
      stem: "(I) Every year, winds carry millions of tonnes of dust from the Sahara across the Atlantic. (II) Part of it falls on the Amazon rainforest, thousands of kilometres away. (III) The River Amazon contains more species of fish than any other river on Earth. (IV) The dust contains phosphorus, a nutrient that is constantly washed out of the forest's soils by rain. (V) In this way, one of the driest places on the planet helps to feed one of the greenest.",
      options: ["I","II","III","IV","V"],
      answer: 2,
      why: "Paragraf Sahra tozunun Amazon ormanını nasıl beslediğini anlatıyor. (III) nehirdeki balık türlerinden söz ediyor; Amazon adı ortak olsa da tozla ilgili cümlelerin arasına giriyor.",
      wrong: [
        "Konu cümlesi: Sahra tozunun taşınmasını tanıtır.",
        "\"Part of it\" ile tozun Amazon'a düştüğünü söyler.",
        "",
        "\"The dust\" ile (II)'yi sürdürür, tozun yararını açıklar.",
        "\"In this way\" ile Sahra ve Amazon arasındaki bağı özetler."
      ],
      tr: "(I) Her yıl rüzgârlar Sahra'dan Atlantik'in ötesine milyonlarca ton toz taşır. (II) Bunun bir bölümü binlerce kilometre uzaktaki Amazon yağmur ormanına düşer. (III) Amazon Nehri, yeryüzündeki başka her nehirden daha çok balık türü barındırır. (IV) Toz, yağmurun orman topraklarından sürekli yıkayıp götürdüğü bir besin olan fosforu içerir. (V) Böylece gezegenin en kurak yerlerinden biri, en yeşil yerlerinden birini beslemeye yardım eder.",
      keywords: [["dust","toz"],["nutrient","besin maddesi"],["phosphorus","fosfor"],["soil","toprak"]],
      tip: "Özel ad (Amazon) tekrarına aldanma; anahtar kavramın (dust) sürdüğü zinciri izle."
    },
    {
      id: "pr1-ir-12", type: "irrelevant", topic: "irrelevant", level: 1,
      stem: "(I) Many people use the same password for several accounts because it is easier to remember. (II) If just one of these sites is hacked, however, criminals can try the stolen password on all the others. (III) Security experts therefore recommend having a different password for each account. (IV) The average person now spends several hours a day looking at a screen. (V) They also advise users to add a second step, such as a code sent to their phone.",
      options: ["I","II","III","IV","V"],
      answer: 3,
      why: "Paragraf parola güvenliğini ve uzman önerilerini anlatıyor. (IV) ekran süresinden söz ediyor; (V)'teki \"They\" ise uzmanları gösterdiği için doğrudan (III)'e bağlanmalıdır.",
      wrong: [
        "Konu cümlesi: aynı parolayı kullanma alışkanlığını tanıtır.",
        "\"However\" ile bu alışkanlığın tehlikesini açıklar.",
        "\"Therefore\" ile uzmanların ilk önerisini verir.",
        "",
        "\"They also advise\" ile uzmanlara gönderir, ikinci öneriyi ekler."
      ],
      tr: "(I) Birçok kişi, hatırlaması daha kolay olduğu için birkaç hesapta aynı parolayı kullanır. (II) Ancak bu sitelerden yalnızca biri bile ele geçirilirse suçlular çalınan parolayı ötekilerin hepsinde deneyebilir. (III) Bu yüzden güvenlik uzmanları her hesap için farklı bir parola önerir. (IV) Ortalama bir insan artık günde birkaç saatini ekrana bakarak geçiriyor. (V) Ayrıca kullanıcılara, telefonlarına gönderilen bir kod gibi ikinci bir adım eklemelerini tavsiye ediyorlar.",
      keywords: [["account","hesap"],["hack","(sisteme) izinsiz girmek"],["recommend","önermek"],["advise","tavsiye etmek"]],
      tip: "Çoğul \"They\" zamirini önceki cümlede ara; karşılığı yoksa bir önceki cümle fazladır."
    },
    {
      id: "pr1-ir-13", type: "irrelevant", topic: "irrelevant", level: 2,
      stem: "(I) Roman engineers supplied cities with water through channels that could be dozens of kilometres long. (II) The system was driven by gravity, so the channel had to slope gently downwards all the way. (III) Where a valley lay in its path, builders often carried the water across on high stone arches. (IV) Remarkably, all this precision was achieved with very simple measuring instruments. (V) Roman law had a lasting influence on the legal systems of many European countries.",
      options: ["I","II","III","IV","V"],
      answer: 4,
      why: "Paragraf Roma su kanallarının mühendisliğini anlatıyor. (V) Roma hukukuna geçiyor; uygarlık ortak olsa da su sistemiyle ilgisi yok.",
      wrong: [
        "Konu cümlesi: Romalıların su kanallarını tanıtır.",
        "\"The system\" ile kanallara bağlanır, çalışma ilkesini verir.",
        "\"Its path\" ile kanalın izlediği yolu sürdürür.",
        "\"All this precision\" ile önceki teknik başarıya gönderir.",
        ""
      ],
      tr: "(I) Romalı mühendisler kentlere, onlarca kilometre uzunluğa ulaşabilen kanallarla su sağlardı. (II) Sistem yer çekimiyle çalışıyordu, bu yüzden kanalın yol boyunca hafifçe aşağı eğimli olması gerekiyordu. (III) Yoluna bir vadi çıktığında inşaatçılar suyu çoğu kez yüksek taş kemerler üzerinden karşıya geçirirdi. (IV) Dikkat çekici olan, tüm bu hassasiyetin çok basit ölçüm aletleriyle sağlanmasıydı. (V) Roma hukukunun birçok Avrupa ülkesinin hukuk sistemi üzerinde kalıcı bir etkisi oldu.",
      keywords: [["slope","eğimli olmak"],["arch","kemer"],["precision","hassasiyet"],["lasting","kalıcı"]],
      tip: "Aynı uygarlık, farklı konu: son cümlenin gerçekten sonuç mu yoksa yeni bir başlık mı olduğunu sor."
    },
    {
      id: "pr1-ir-14", type: "irrelevant", topic: "irrelevant", level: 2,
      stem: "(I) When judging whether a price is fair, shoppers rely heavily on the first figure they see. (II) A coat reduced from 300 to 150 dollars, for example, looks like a bargain even if it was never worth more. (III) Coats that are made of wool tend to be warmer than those made of cotton. (IV) This tendency, known as anchoring, affects experts as well as ordinary buyers. (V) In one study, estate agents valued the same house differently depending on the asking price they had been shown.",
      options: ["I","II","III","IV","V"],
      answer: 2,
      why: "Paragraf fiyat yargılarında çıpalama eğilimini anlatıyor. (III) yünlü ve pamuklu paltoların sıcaklığını karşılaştırıyor; palto sözcüğü (II)'den geliyor ama orada yalnızca örnekti. \"This tendency\" de (III)'e gönderemez.",
      wrong: [
        "Konu cümlesi: ilk görülen rakamın etkisini tanıtır.",
        "\"For example\" ile somut bir örnek verir.",
        "",
        "\"This tendency\" ile ilk rakama dayanma eğilimine gönderir ve adını koyar.",
        "Uzmanların da etkilendiğini bir çalışmayla kanıtlar."
      ],
      tr: "(I) Bir fiyatın makul olup olmadığına karar verirken alışverişçiler büyük ölçüde gördükleri ilk rakama dayanır. (II) Örneğin 300 dolardan 150 dolara indirilen bir palto, hiçbir zaman daha fazla etmemiş olsa bile kelepir gibi görünür. (III) Yünden yapılan paltolar pamuktan yapılanlardan daha sıcak tutma eğilimindedir. (IV) Çıpalama olarak bilinen bu eğilim, sıradan alıcılar kadar uzmanları da etkiler. (V) Bir çalışmada emlakçılar, kendilerine gösterilen satış fiyatına göre aynı eve farklı değerler biçti.",
      keywords: [["bargain","kelepir"],["anchoring","çıpalama"],["estate agent","emlakçı"],["value","değer biçmek"]],
      tip: "Örnekteki bir ayrıntıyı (coat) konu hâline getiren cümle tipik bozandır."
    },
    {
      id: "pr1-ir-15", type: "irrelevant", topic: "irrelevant", level: 1,
      stem: "(I) Listening to loud music through headphones can damage your hearing permanently. (II) The first portable music players went on sale in the late 1970s. (III) Tiny hair cells in the inner ear turn vibrations into nerve signals, and too much noise destroys them. (IV) Unlike skin cells, they do not grow back once they have been lost. (V) Doctors therefore advise people to keep the volume low and to take regular breaks.",
      options: ["I","II","III","IV","V"],
      answer: 1,
      why: "Paragraf yüksek sesin kulağa verdiği kalıcı zararı açıklıyor. (II) taşınabilir müzik çalarların piyasaya çıkışından söz ediyor; bu tarihsel bilgi zararla neden-sonuç zincirinde yer almıyor.",
      wrong: [
        "Konu cümlesi: yüksek sesin işitmeye zararını bildirir.",
        "",
        "Zararın nasıl oluştuğunu açıklar.",
        "\"They\" ile tüylü hücrelere gönderir, hasarın neden kalıcı olduğunu söyler.",
        "\"Therefore\" ile doktorların önerisini sonuca bağlar."
      ],
      tr: "(I) Kulaklıkla yüksek sesli müzik dinlemek işitmenize kalıcı zarar verebilir. (II) İlk taşınabilir müzik çalarlar 1970'lerin sonunda satışa çıktı. (III) İç kulaktaki küçücük tüylü hücreler titreşimleri sinir sinyallerine dönüştürür ve aşırı gürültü onları yok eder. (IV) Deri hücrelerinin tersine, bir kez kaybedildiklerinde yeniden oluşmazlar. (V) Bu yüzden doktorlar sesi kısık tutmayı ve düzenli ara vermeyi önerir.",
      keywords: [["permanently","kalıcı olarak"],["vibration","titreşim"],["inner ear","iç kulak"],["volume","ses düzeyi"]],
      tip: "Neden-sonuç zincirini kur; zincire halka olmayan tarih bilgisi bozandır."
    },
    {
      id: "pr1-ir-16", type: "irrelevant", topic: "irrelevant", level: 3,
      stem: "(I) Many large cities have invested heavily in new underground railway lines. (II) Green roofs are covered with soil and living plants rather than tiles or metal. (III) They absorb rainwater, which reduces the risk of flooding after heavy storms. (IV) They also insulate the rooms below, keeping them cooler in summer and warmer in winter. (V) Their main disadvantage is weight, since not every building is strong enough to support them.",
      options: ["I","II","III","IV","V"],
      answer: 0,
      why: "(II)–(V) yeşil çatıların tanımını, yararlarını ve sakıncasını veriyor; bütün \"they/their\" sözcükleri (II)'ye bağlanıyor. (I) metro yatırımlarından söz ediyor; kent konusu ortak görünse de hiçbir cümle onu sürdürmüyor.",
      wrong: [
        "",
        "Asıl konu cümlesi: yeşil çatıları tanımlar.",
        "\"They\" ile yeşil çatılara bağlanır, ilk yararı verir.",
        "\"They also\" ile ikinci yararı ekler.",
        "\"Their main disadvantage\" ile yararlardan sakıncaya geçer."
      ],
      tr: "(I) Birçok büyük kent yeni metro hatlarına büyük yatırım yaptı. (II) Yeşil çatılar kiremit ya da metal yerine toprak ve canlı bitkilerle kaplıdır. (III) Yağmur suyunu emerler; bu da şiddetli fırtınalardan sonra sel riskini azaltır. (IV) Ayrıca alttaki odaları yalıtarak yazın daha serin, kışın daha sıcak tutarlar. (V) Başlıca sakıncaları ağırlıktır, çünkü her bina onları taşıyacak kadar sağlam değildir.",
      keywords: [["absorb","emmek"],["insulate","yalıtmak"],["flooding","su baskını, sel"],["disadvantage","sakınca"]],
      tip: "Bir tanım cümlesi (II)'de geliyorsa (I)'in ona hazırlık yapıp yapmadığını denetle."
    }
  ]);
})(window.YDS_DATA);
