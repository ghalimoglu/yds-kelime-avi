// Ders derinleştirme: tenses, passive, modals, conditionals, relatives, noun_clauses, adverbial
window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.more = (D.more || []).concat([

    /* ------------------------------------------------------------ TENSES */
    {
      id: "tenses",
      sections: [
        {
          h: "Durum fiilleri (stative verbs): continuous yapılmayan fiiller",
          body: `Bazı fiiller eylem değil **durum** bildirir; normalde continuous yapılmaz:
• Bilgi/düşünce: **know, believe, understand, realise, recognise**
• Sahiplik/içerik: **own, belong to, contain, consist of, include, possess**
• Görünüş/ilişki: **seem, resemble, depend on, matter, deserve, involve**
Türkçede "içeriyor, benziyor" deriz; bu yüzden **is containing ✗, is resembling ✗** kulağa doğru gelebilir. Doğrusu: **contains, resembles**.
**Dikkat:** yasak olan **be + V-ing** yüklemidir. Kısaltılmış cümlecikte ya da isim-fiil olarak -ing gelebilir: a solution **containing** salt.
Süre belirtilse bile **have known** denir, **have been knowing ✗** denmez.
**Anlam değişince -ing olur:**
• **think** (kanısında olmak) → think that … / **be thinking of** (düşünmekte, planlamakta olmak)
• **have** (sahip olmak) → has a branch / **be having** (yaşamak, geçirmek: having difficulty)
• **appear** (gibi görünmek) → appears stable / **be appearing** (sahneye, ekrana çıkmak)
• **see** (görmek) → sees / **be seeing** (biriyle görüşmek)`,
          examples: [
            ["The mineral contains small amounts of iron, which gives it a reddish colour.", "Mineral az miktarda demir içerir; bu da ona kırmızımsı bir renk verir."],
            ["Physicians have known about the condition for more than a century.", "Hekimler bu hastalığı bir yüzyıldan uzun süredir biliyor."],
            ["The institute has three research stations in the Arctic.", "Enstitünün Arktik'te üç araştırma istasyonu var."],
            ["Many small firms are having difficulty adapting to the new regulations.", "Pek çok küçük firma yeni düzenlemelere uyum sağlamakta zorlanıyor."],
            ["The board is thinking of relocating the archive to a safer building.", "Yönetim kurulu arşivi daha güvenli bir binaya taşımayı düşünüyor."]
          ]
        },
        {
          h: "'for + süre' her zaman present perfect midir?",
          body: `Hayır. **for** yalnızca süreyi söyler; zamanı belirleyen, sürecin **bitip bitmediğidir**.
• Süreç bitti → **V2**: She **lived** in Vienna **for** ten years (artık orada yaşamıyor).
• Süreç sürüyor → **have/has V3** ya da **have been V-ing**: She **has lived** in Vienna for ten years (hâlâ orada).
• Geçmişteki bir ana kadar sürdü → **had V3 / had been V-ing**.
**Türkçe tuzağı:** "2015'ten beri çalışıyor" cümlesindeki "-yor" yüzünden **is working since 2015 ✗** yazılır. Doğrusu: **has been working since 2015**.
**Simple mı, continuous mu?**
• Kaç tane / ne kadar tamamlandı → **have V3**: have published **twelve** papers.
• Eylemin kendisi ve süresi → **have been V-ing**: have been writing **all morning**.
**Ölmüş kişiler:** Einstein **has published ✗** → Einstein **published**. Etkisi süren eseri özne olursa perfect olabilir: His work **has influenced** generations.`,
          examples: [
            ["The philosopher taught at the university for twenty years before retiring in 1998.", "Filozof, 1998'de emekli olmadan önce üniversitede yirmi yıl ders verdi."],
            ["The laboratory has been working on this problem for twenty years, and a solution now seems close.", "Laboratuvar yirmi yıldır bu sorun üzerinde çalışıyor ve artık bir çözüm yakın görünüyor."],
            ["The group has published twelve papers on coral diseases so far.", "Grup, mercan hastalıkları üzerine şimdiye kadar on iki makale yayımladı."],
            ["The empire lasted for more than six centuries.", "İmparatorluk altı yüzyıldan uzun sürdü."],
            ["Darwin's ideas have shaped modern biology in countless ways.", "Darwin'in fikirleri modern biyolojiyi sayısız biçimde şekillendirmiştir."]
          ]
        },
        {
          h: "Geçmişteki gelecek ve geçmiş alışkanlık: would, was going to, used to",
          body: `**Geçmişten bakınca gelecek** (future in the past):
• **would V1**: "-ecekti / -ecekmiş": They predicted that the price **would fall**.
• **was/were going to V1**: niyet vardı, çoğu kez gerçekleşmedi.
• **was/were about to V1**: tam yapmak üzereydi (+ **when** V2).
• **was/were to V1**: tarih anlatımında "daha sonra …-ecekti": a discovery that **was to change** medicine.
**Geçmiş alışkanlık:**
• **used to V1**: eskiden yapardı ya da eskiden öyleydi; artık değil. Hem eylem hem durum.
• **would V1**: eskiden sık sık yapardı. Yalnızca **eylem**; durum fiiliyle olmaz: The lake **would be ✗ / used to be** much larger.
**Karıştırma:** used to V1 (eskiden yapardı) / **be used to V-ing** (alışkın olmak) / **be used to V1** (… için kullanılmak).`,
          examples: [
            ["In 1950, few economists believed that the country would become an industrial power.", "1950'de çok az iktisatçı ülkenin bir sanayi gücü olacağına inanıyordu."],
            ["The probe was about to land when it lost contact with the control centre.", "Uzay aracı tam inmek üzereyken kontrol merkeziyle bağlantısını kaybetti."],
            ["As a young assistant, he made an observation that was to transform the whole field.", "Genç bir asistanken, daha sonra bütün alanı dönüştürecek bir gözlem yaptı."],
            ["This desert used to be a fertile plain with several rivers.", "Bu çöl eskiden, içinden birkaç nehir geçen verimli bir ovaydı."],
            ["Before the invention of the clock, people would judge the time by the position of the sun.", "Saatin icadından önce insanlar zamanı güneşin konumuna bakarak tahmin ederdi."],
            ["The organisers were going to hold the congress in Rome, but they moved it online.", "Düzenleyiciler kongreyi Roma'da yapacaktı ama çevrim içine taşıdılar."]
          ]
        },
        {
          h: "Adım adım çözüm: iki boşluklu zaman sorusu",
          body: `**Soru:** By the time conservation work finally ---- in 2005, the wall paintings ---- for decades because of moisture.
• has begun / deteriorated
• began / had been deteriorating
• begins / had deteriorated
• began / have been deteriorating
• had begun / will have deteriorated
**1. Zaman ipucunu bul:** **in 2005** bitmiş, belirli bir zamandır → ilk boşluk **V2**.
**2. Ele:** "has begun", in 2005 ile kullanılmaz. "begins" 2005 için olmaz. "had begun / will have deteriorated" çiftinde geleceğe ait "will have", 2005 ile uyuşmaz.
**3. Kalan iki seçenek:** ikisi de "began" ile başlıyor. Şimdi ikinci boşluğa bak.
**4. İkinci ipucu:** **by the time + V2** ve **for decades** → 2005'ten **önce** başlayıp o ana kadar süren olay → **had been V-ing**.
**5. Son eleme:** "have been deteriorating" süreci 2005'e değil **bugüne** bağlar; elenir.
**Cevap:** began / had been deteriorating.
**Çeviri:** Koruma çalışmaları 2005'te nihayet başladığında, duvar resimleri nem yüzünden onlarca yıldır bozulmaktaydı.
Aynı mantıkla kurulmuş cümleler aşağıda:`,
          examples: [
            ["By the time the law was passed in 1974, factories had been polluting the river for years.", "Yasa 1974'te çıktığında fabrikalar nehri yıllardır kirletmekteydi."],
            ["When the museum bought the painting in 1988, it had already changed hands four times.", "Müze tabloyu 1988'de satın aldığında tablo çoktan dört kez el değiştirmişti."],
            ["By the time the satellite reaches its orbit, it will have travelled more than a million kilometres.", "Uydu yörüngesine ulaştığında bir milyon kilometreden fazla yol almış olacak."],
            ["The company, which had been losing money since 2010, finally closed in 2016.", "2010'dan beri zarar etmekte olan şirket nihayet 2016'da kapandı."]
          ]
        }
      ],
      tips: [
        "YDS'de contain, belong, consist, know, seem gibi durum fiillerinin 'be V-ing' hâlini gördüğün seçeneğe şüpheyle yaklaş; süre verilse bile bu fiillerde have V3 beklenir.",
        "YDS'de 'for + süre' tek başına yeterli ipucu değildir: sürecin bittiğini gösteren bir ifade (before retiring, until 1998) varsa simple past ara.",
        "YDS'de since'i geçmiş bir ana bağlayan cümlelerde (had been … since 2010, finally closed in 2016) present perfect değil past perfect gerekir: ana olayın zamanına bak.",
        "YDS'de rakam ya da miktar (twelve papers, four times) tamamlanmışlığı gösterir; continuous yerine simple perfect biçimi öne al."
      ]
    },

    /* ----------------------------------------------------------- PASSIVE */
    {
      id: "passive",
      sections: [
        {
          h: "İki nesneli fiiller ve edatlı fiiller pasif olunca",
          body: `**give, offer, award, grant, teach, show, send** iki nesne alır (kime + ne). Bu yüzden iki pasifi vardır:
• The team **was awarded** a grant. (ekibe ödenek verildi)
• A grant **was awarded to** the team. (ödenek ekibe verildi)
**Tuzak:** "Boşluktan sonra nesne varsa aktiftir" kuralı burada çalışmaz. **was awarded a grant** pasiftir ama arkasında isim vardır. Kendine sor: özne **veren** mi, **alan** mı?
**Edatlı ve parçacıklı fiillerde (phrasal verb) edat/parçacık düşmez:**
**deal with** → be dealt with · **refer to** → be referred to (as) · **account for** → be accounted for · **rely on** → be relied on · **carry out** → be carried out · **look after** → be looked after
Problem **was dealt ✗** → was dealt **with**.
Edattan sonra eylemi yapan gelirse iki edat yan yana durur: was dealt **with by** the court.`,
          examples: [
            ["In 1911, Marie Curie was awarded the Nobel Prize in Chemistry.", "1911'de Marie Curie'ye Nobel Kimya Ödülü verildi."],
            ["Participants were given detailed instructions before the test.", "Katılımcılara testten önce ayrıntılı talimatlar verildi."],
            ["The period is often referred to as the golden age of astronomy.", "Bu dönem sıklıkla astronominin altın çağı olarak anılır."],
            ["Complaints about the software were dealt with by a separate unit.", "Yazılımla ilgili şikâyetler ayrı bir birim tarafından ele alındı."],
            ["Nearly half of the variation can be accounted for by genetic factors.", "Farklılığın neredeyse yarısı genetik etkenlerle açıklanabilir."]
          ]
        },
        {
          h: "Pasif + edat: her zaman 'by' değil",
          body: `**by** = eylemi yapan ya da neden olan. **with** = kullanılan araç/malzeme.
The samples were cut **by** a technician **with** a laser.
**known** dört edatla gelir:
• **known for** (bir özelliğiyle) · **known as** (… adıyla/olarak) · **known to** (… tarafından bilinen, birine tanıdık) · **known by** (… ile tanınan, … adıyla bilinen)
**made of / made from:** **of** → malzeme hâlâ fark edilir (made of stone); **from** → malzeme değişmiştir (paper is made from wood).
**Sabit kalıplar:** be **associated with**, be **composed of**, be **based on**, be **covered with/in**, be **equipped with**, be **exposed to**, be **attributed to**, be **involved in**, be **derived from**, be **confined to**.
**Türkçe tuzağı:** "-den oluşur" → **is consisted of ✗**. Doğrusu **consists of** (aktif) ya da **is composed of** (pasif).
**comprise** aktif kullanılır: The archive **comprises** 400 letters. (**is comprised of** de yaygındır ama resmî dilde eleştirilir.)`,
          examples: [
            ["The region is known for its hot springs and unusual rock formations.", "Bölge, sıcak su kaynakları ve sıra dışı kaya oluşumlarıyla tanınır."],
            ["The decline in bird numbers has been attributed to the loss of wetlands.", "Kuş sayısındaki düşüş sulak alanların kaybına bağlanmıştır."],
            ["The Earth's atmosphere is composed mainly of nitrogen and oxygen.", "Dünya'nın atmosferi başlıca azot ve oksijenden oluşur."],
            ["Workers who are exposed to loud noise for years may suffer hearing loss.", "Yıllarca yüksek gürültüye maruz kalan işçiler işitme kaybı yaşayabilir."],
            ["The surface of the statue is covered with a thin layer of copper.", "Heykelin yüzeyi ince bir bakır tabakasıyla kaplıdır."],
            ["Glass is made from sand that is melted at very high temperatures.", "Cam, çok yüksek sıcaklıklarda eritilen kumdan yapılır."]
          ]
        },
        {
          h: "Pasif mastar ve pasif -ing: to be V3, being V3",
          body: `Fiil **to V1** istiyorsa pasifi **to be V3**, **V-ing** istiyorsa pasifi **being V3** olur.
• **expect, need, want, refuse, seem** → **to be V3**
• **avoid, risk, resent** ve **edatlar** → **being V3**: without **being noticed**
• Daha önce olmuşsa: **to have been V3 / having been V3**
**make, see, hear, observe:** aktifte yalın fiil, pasifte **to** gelir:
They **made** him **repeat** it. → He **was made to repeat** it.
**see, hear, observe** süren eylemde -ing alır, pasifte de korur: He **was seen leaving** the building.
**let** bu kalıpta pasif yapılmaz; yerine **be allowed to V1** kullanılır.
**need / require + V-ing** pasif anlam taşır:
The roof **needs repairing** = **needs to be repaired** (onarılması gerekiyor).
**needs to repair ✗** çatının kendisi bir şeyi onaracakmış gibi olur.
**Türkçe tuzağı:** "test edilmeden" → without **testing** değil, özne test edilen şeyse without **being tested**.`,
          examples: [
            ["The new species managed to live near the city for decades without being noticed.", "Yeni tür, onlarca yıl fark edilmeden kentin yakınında yaşamayı başardı."],
            ["Whistle-blowers often risk being dismissed from their jobs.", "Usulsüzlükleri ifşa edenler çoğu kez işten çıkarılma riskini göze alır."],
            ["Prisoners were made to work in the mines for up to fourteen hours a day.", "Mahkûmlar madenlerde günde on dört saate kadar çalıştırılıyordu."],
            ["Some of the older instruments need replacing before the next expedition.", "Eski aletlerden bazılarının bir sonraki keşif gezisinden önce değiştirilmesi gerekiyor."],
            ["The final report is expected to be released in early spring.", "Nihai raporun ilkbaharın başında yayımlanması bekleniyor."],
            ["Visitors are not allowed to photograph the original documents.", "Ziyaretçilerin özgün belgelerin fotoğrafını çekmesine izin verilmiyor."]
          ]
        },
        {
          h: "Adım adım çözüm: rise / raise tuzağı",
          body: `**Soru:** Global demand for lithium ---- sharply since electric vehicles ---- on a large scale.
• has been risen / were produced
• has risen / began to be produced
• has raised / began to produce
• rose / have been producing
• had risen / are produced
**1. Zaman:** ana cümle + **since + geçmiş olay** → ana cümlede **have/has V3**. "rose" ve "had risen" elenir.
**2. Fiilin türü:** **rise** (yükselmek) nesne almaz, **pasif olmaz** → "has been risen" elenir.
**3. raise** (yükseltmek) **nesne ister**. Boşluktan sonra nesne değil **sharply** var → "has raised" elenir.
**4. İkinci boşluğu doğrula:** araçlar üretmez, **üretilir** → **to be produced**.
**Cevap:** has risen / began to be produced.
**Çeviri:** Elektrikli araçlar büyük ölçekte üretilmeye başladığından beri küresel lityum talebi keskin biçimde arttı.
**Benzer çiftler (nesnesiz / nesneli):**
**rise–rose–risen / raise–raised–raised** · **lie–lay–lain** (uzanmak, bulunmak) / **lay–laid–laid** (koymak, yumurtlamak) · **fall–fell–fallen / fell–felled–felled** (ağaç kesmek)
**İki türlü kullanılan fiiller:** **increase, change, open, break, develop, improve**. "Prices increased" de "Prices were increased" de doğrudur; ikincisinde birinin **bilerek artırdığı** anlamı vardır.`,
          examples: [
            ["Sea levels have risen by more than twenty centimetres since 1900.", "Deniz seviyeleri 1900'den bu yana yirmi santimetreden fazla yükseldi."],
            ["The retirement age was raised to sixty-seven after a long debate.", "Emeklilik yaşı uzun bir tartışmanın ardından altmış yediye yükseltildi."],
            ["The ruins lie at the bottom of a deep lake.", "Kalıntılar derin bir gölün dibinde bulunuyor."],
            ["Sea turtles lay their eggs on the beach where they were born.", "Deniz kaplumbağaları yumurtalarını doğdukları kumsala bırakır."],
            ["Public attitudes have changed considerably over the last generation.", "Toplumun tutumu son bir kuşak içinde epeyce değişti."]
          ]
        }
      ],
      tips: [
        "YDS'de 'was given / was awarded / was offered + isim' kalıbını tanı: boşluktan sonra isim var diye pasif seçeneği hemen eleme.",
        "YDS'de edatlı fiilin pasifinde edatın yerinde olup olmadığını kontrol et: referred to as, dealt with, relied on.",
        "YDS'de edattan sonra (without, by, after) özne eylemden etkileniyorsa 'being V3' ara.",
        "YDS'de rise/raise ve lie/lay çiftinde boşluktan sonrasına bak: rise ve lie nesne almaz, pasif de olmaz; raise ve lay nesne ister ya da pasif kullanılır."
      ]
    },

    /* ------------------------------------------------------------ MODALS */
    {
      id: "modals",
      sections: [
        {
          h: "Modal gibi çalışan kalıplar: be to, be supposed to, be bound to",
          body: `• **be to V1**: resmî plan ya da talimat: The summit **is to take** place in May. (Zirve mayısta yapılacak.)
• **be supposed to V1**: beklenen, gereken şey. **was supposed to** → yapılması gerekiyordu, çoğu kez **olmadı**.
• **be bound to V1 / be certain to V1**: olması neredeyse kesin.
• **be likely to V1**: muhtemelen olacak. **be unlikely to**: pek olası değil.
• **be due to V1**: takvime göre olması bekleniyor. (**due to + isim** = nedeniyle; karıştırma!)
• **be able to**, modaldan sonra yeteneği verir: **will be able to**, **might be able to** (might can ✗).
**İki modal yan yana gelmez:** will can ✗, must can ✗, should must ✗.
**Güç sırası:** is bound to > is likely to > may > might > is unlikely to > can't.`,
          examples: [
            ["The two countries are to sign a new water agreement next month.", "İki ülke önümüzdeki ay yeni bir su anlaşması imzalayacak."],
            ["The bridge was supposed to open in 2019, but work is still going on.", "Köprünün 2019'da açılması gerekiyordu ama çalışmalar hâlâ sürüyor."],
            ["A policy that ignores local needs is bound to fail.", "Yerel ihtiyaçları göz ardı eden bir politika başarısız olmaya mahkûmdur."],
            ["Children who are read to regularly are more likely to succeed at school.", "Kendilerine düzenli olarak kitap okunan çocukların okulda başarılı olma olasılığı daha yüksektir."],
            ["The spacecraft is due to reach Jupiter in the early 2030s.", "Uzay aracının Jüpiter'e 2030'ların başında ulaşması bekleniyor."],
            ["With faster computers, meteorologists will be able to make more accurate forecasts.", "Daha hızlı bilgisayarlarla meteorologlar daha isabetli tahminler yapabilecek."]
          ]
        },
        {
          h: "Türkçeden modala: -malıydı, -mış olmalı, zorunda kaldı",
          body: `Türk öğrenciler en çok bu ekleri karıştırır:
• **-mış olmalı** → **must have V3** (çıkarım)
• **-malıydı** (ama yapmadı) → **should have V3** (eleştiri)
• **-mak zorunda kaldı / zorundaydı** → **had to V1** (gerçek zorunluluk, yapıldı)
• **-mış olabilir** → **may / might / could have V3**
• **-abilirdi** (ama yapmadı) → **could have V3**
• **-abildi** → **was able to V1 / managed to V1**
• **-mış olamaz** → **can't / couldn't have V3**
**Kritik nokta:** zorunluluk bildiren **must**'ın geçmişi **must have değil, had to**'dur.
They **had to cancel** the flight. (iptal etmek zorunda kaldılar)
They **must have cancelled** the flight. (iptal etmiş olmalılar)
**Olumsuzda:** **didn't have to** (gerekmedi) ≠ **couldn't** (yapamadı / izni yoktu).
**could have V3** iki anlama gelebilir; "but they chose not to" varsa kaçırılmış fırsat, "we cannot be sure" varsa olasılıktır.`,
          examples: [
            ["Owing to the strike, the airline had to cancel more than two hundred flights.", "Grev nedeniyle havayolu şirketi iki yüzden fazla uçuşu iptal etmek zorunda kaldı."],
            ["The streets are wet, so it must have rained during the night.", "Sokaklar ıslak; gece yağmur yağmış olmalı."],
            ["The government could have accepted the offer, but it chose to continue the negotiations.", "Hükûmet teklifi kabul edebilirdi ama müzakereleri sürdürmeyi seçti."],
            ["Someone could have altered the records, but there is no evidence of this.", "Biri kayıtları değiştirmiş olabilir ama buna dair bir kanıt yok."],
            ["Thanks to the new vaccine, travellers did not have to stay in quarantine.", "Yeni aşı sayesinde yolcuların karantinada kalması gerekmedi."]
          ]
        },
        {
          h: "İnce anlamlar: can / may, beklenti should'u, may well, might as well",
          body: `**can ile may:** **can** genel, kuramsal olasılıktır (olabilir, zaman zaman olur). **may / might / could** belirli bir durum için tahmindir.
Winters here **can** be severe. (genel) / It **may** snow tomorrow. (belirli; **can snow tomorrow ✗**)
**should = beklenti:** "normalde öyle olması gerekir". The results **should be** ready by Friday.
**should have V3 (by now)**: "şimdiye kadar olmuş olması gerekir": The parcel **should have arrived** by now.
**Kalıplar:**
• **may well V1**: pekâlâ …-ebilir (güçlü olasılık)
• **might/may as well V1**: …-se de olur, bari … (daha iyi seçenek yok)
• **may … but …**: "olabilir ama": ödün verme. The method **may** be cheap, **but** it is unreliable.
• **cannot … too + sıfat**: ne kadar … olsa azdır: You **cannot be too careful**.
**Süren eylem için çıkarım:** **must be V-ing** (şu anda yapıyor olmalı), **must have been V-ing** (o sırada yapıyor olmalıydı).
**must have been V-ing** (aktif) ile **must have been V3** (pasif) farkına dikkat.`,
          examples: [
            ["Even mild infections can be dangerous for newborn babies.", "Hafif enfeksiyonlar bile yeni doğan bebekler için tehlikeli olabilir."],
            ["The discovery may well lead to cheaper batteries within a few years.", "Bu keşif birkaç yıl içinde pekâlâ daha ucuz pillere yol açabilir."],
            ["The repairs are simple, so the system should be working again by tonight.", "Onarımlar basit; dolayısıyla sistemin bu akşama kadar yeniden çalışıyor olması gerekir."],
            ["The theory may sound attractive, but it lacks solid evidence.", "Kuram kulağa çekici gelebilir ama sağlam kanıttan yoksundur."],
            ["The victims must have been sleeping when the earthquake struck.", "Deprem vurduğunda kurbanlar uyuyor olmalıydı."],
            ["Researchers cannot be too careful when handling personal data.", "Araştırmacılar kişisel verilerle çalışırken ne kadar dikkatli olsalar azdır."]
          ]
        },
        {
          h: "Adım adım çözüm: kanıttan modala",
          body: `**Soru:** The excavation team found no traces of fire on the walls, so the building ---- by the blaze that destroyed the rest of the city in 1204.
• must have been affected
• should have been affected
• can't have been affected
• needn't have affected
• may not affect
**1. Zaman:** **in 1204** → olay geçmişte → **modal + have V3**. "may not affect" elenir.
**2. Çatı:** bina yangından **etkilenir**, arkada **by** var → pasif: **have been V3**. "needn't have affected" elenir.
**3. Kanıt:** "**no traces of fire**" (hiç yangın izi yok) + **so** (bu yüzden) → **olumsuz ve güçlü** çıkarım gerekir.
**4. Kalanları sına:** "must have been affected" kanıtın **tersini** söyler. "should have been affected" etkilenmesi gerektiği anlamına gelir; "so" ile verilen sonuca uymaz.
**Cevap:** can't have been affected.
**Çeviri:** Kazı ekibi duvarlarda hiç yangın izi bulamadı; dolayısıyla bina, 1204'te kentin geri kalanını yok eden yangından etkilenmiş olamaz.
**Kısa yol:** zaman → çatı → kanıtın yönü (olumlu/olumsuz) → kanıtın gücü (kesin/belirsiz).`,
          examples: [
            ["The letter mentions the 1910 election, so it can't have been written before that year.", "Mektupta 1910 seçiminden söz ediliyor; dolayısıyla o yıldan önce yazılmış olamaz."],
            ["The tools show heavy wear, so they must have been used for a long time.", "Aletlerde belirgin aşınma var; uzun süre kullanılmış olmalılar."],
            ["The cause is still unknown; the fire might have been started by lightning.", "Neden hâlâ bilinmiyor; yangını yıldırım başlatmış olabilir."],
            ["The error was obvious, and it should have been corrected before publication.", "Hata barizdi ve yayımlanmadan önce düzeltilmeliydi."]
          ]
        }
      ],
      tips: [
        "YDS'de geçmişte gerçekten yaşanmış bir zorunluluk (owing to the strike, because of the storm) varsa must have V3 değil had to V1 ara.",
        "YDS'de 'was supposed to … but …' kalıbı beklentinin gerçekleşmediğini gösterir; but'tan sonra gerçek durum gelir.",
        "YDS okuma ve yakın anlam sorularında olasılık derecesini koru: 'is likely to' ile 'is bound to' aynı şey değildir; may içeren cümle will ile karşılanamaz.",
        "YDS'de must have been'den sonra V-ing mi V3 mü geleceğine özneye bakarak karar ver: özne yapıyorsa V-ing, etkileniyorsa V3."
      ]
    },

    /* ------------------------------------------------------ CONDITIONALS */
    {
      id: "conditionals",
      sections: [
        {
          h: "Kalıbın dışına çıkan if cümleleri",
          body: `Gerçek metinlerde if cümlesi dört türe tam uymayabilir. Hepsi doğrudur:
• **if + present perfect / continuous**: If the patient **has taken** aspirin, surgery may be delayed.
• **if + V2, V2** (geçmişte genel gerçek: "-ince, -dığında"): If a miner **fell** ill, he **received** no pay. Burada if ≈ whenever; **hayalî değildir**.
• **if + can / must / have to**: If the drug **can** be produced cheaply, …
• **if + should V1**: "olur da …-ecek olursa" (düşük olasılık).
• **if + were to V1**: "…-ecek olsa" (varsayım).
**if + will ne zaman olur?** Rica ya da **istekli olma** anlamında: If you **will** wait a moment, … Sıradan gelecek koşulunda **kullanılmaz**: if it **will rain** ✗ → if it **rains**.
**Kısaltılmış if:** özne + be düşer:
**if necessary, if possible, if so** (öyleyse), **if not** (değilse), **if any** (varsa), **if + V3** (if left untreated).
**little, if any**: varsa bile çok az. **rarely, if ever**: hemen hemen hiç.`,
          examples: [
            ["If the wound has become infected, antibiotics may be required.", "Yara enfekte olmuşsa antibiyotik gerekebilir."],
            ["In the nineteenth century, if a harvest failed, whole villages went hungry.", "On dokuzuncu yüzyılda hasat kötü gittiğinde bütün köyler aç kalırdı."],
            ["If the bees were to disappear, many crops would fail.", "Arılar yok olacak olsa pek çok ürün yetişmezdi."],
            ["If left untreated, the disease can cause permanent blindness.", "Tedavi edilmezse hastalık kalıcı körlüğe yol açabilir."],
            ["There is little, if any, difference between the two versions of the text.", "Metnin iki sürümü arasında fark, varsa bile, çok azdır."]
          ]
        },
        {
          h: "Karışan ikililer: only if / if only, even if / even though, in case / if",
          body: `**only if** = ancak … olursa (tek şart). **if only** = keşke.
**Only if** cümle başındaysa **ana cümle devrik** olur: Only if both sides agree **will the treaty** take effect.
**even if** = …-se bile (gerçek olup olmadığı belli değil ya da varsayım). **even though** = …-diği hâlde (**gerçek**).
**if** = koşul: Call us **if** it breaks. (bozulunca ara) **in case** = önlem: Take our number **in case** it breaks. (bozulur diye önceden al)
**in case of + isim** = … durumunda: In case of fire, use the stairs.
**unless** zaten olumsuzluk taşır; "-mezse" demek için ikinci bir olumsuz ekleme: çalışmazsan → unless you **don't study ✗** → unless you **study**.
**whether or not** = …-se de …-mese de: sonuç değişmez.
**as long as** iki anlamlıdır: "-diği sürece" (süre) ve "yeter ki" (şart).
**Hızlı test:** cümleyi "ancak ve ancak" ile oku → **only if**. "Sonuç yine aynı" ise → **even if / whether or not**.`,
          examples: [
            ["Only if the two sides compromise will the talks succeed.", "Görüşmeler ancak iki taraf da ödün verirse başarılı olur."],
            ["Even if emissions stopped today, temperatures would remain high for centuries.", "Emisyonlar bugün dursa bile sıcaklıklar yüzyıllarca yüksek kalırdı."],
            ["Even though the vaccine is free, many families do not use it.", "Aşı ücretsiz olduğu hâlde birçok aile ondan yararlanmıyor."],
            ["Hikers should carry a map in case their phones lose signal.", "Yürüyüşçüler, telefonları çekmeyebilir diye yanlarında harita taşımalıdır."],
            ["The tax must be paid whether or not the company makes a profit.", "Şirket kâr etse de etmese de vergi ödenmelidir."]
          ]
        },
        {
          h: "Gizli koşullar: if yok ama would have V3 var",
          body: `Koşul bazen bir isim öbeğinde ya da bağlaçta saklıdır. **would (have)** görürsen "hangi şartla?" diye sor:
• **With / Without + isim**: **With** more time, we **would have finished**.
• **isim öbeği özne**: **A larger sample would have produced** clearer results. (= If the sample had been larger …)
• **otherwise**: The dam was reinforced; **otherwise**, it **would have collapsed**. (güçlendirildi, çökmedi)
• **If it were not for + isim** (şimdi: … olmasa) / **If it had not been for + isim** (geçmiş: … olmasaydı)
• Devriği: **Were it not for … / Had it not been for …**
**Gerçeği ters çevir:** Type 3 ve şimdiki zamana ait Type 2 **gerçeğin tersini** söyler (geleceğe ait Type 2 ise yalnızca **düşük olasılık** bildirir). Yakın anlam sorularında bunu kullan:
If the alarm **had worked**, lives **would have been saved**. → Gerçek: Alarm **çalışmadı**, insanlar **kurtarılamadı**.
Gerçeğe aykırı koşullarda kural: koşulda olumlu → gerçekte olumsuz; koşulda olumsuz → gerçekte olumlu.`,
          examples: [
            ["Had it not been for the monks, many ancient texts would have been lost.", "Keşişler olmasaydı birçok eski metin yitip giderdi."],
            ["If it were not for the greenhouse effect, the Earth would be a frozen planet.", "Sera etkisi olmasa Dünya donmuş bir gezegen olurdu."],
            ["With better planning, the project would have cost far less.", "Daha iyi bir planlamayla proje çok daha ucuza mal olurdu."],
            ["A second trial would have revealed the side effects much earlier.", "İkinci bir deneme yan etkileri çok daha erken ortaya çıkarırdı."],
            ["The crew acted quickly; otherwise, the fire would have reached the fuel tanks.", "Mürettebat hızlı davrandı; aksi hâlde yangın yakıt tanklarına ulaşırdı."]
          ]
        },
        {
          h: "Adım adım çözüm: devrik ve karma koşul bir arada",
          body: `**Soru:** ---- the drainage system before the storm season, the historic centre ---- under water now.
• Should the council renew / would not have been
• If the council renewed / will not be
• Unless the council had renewed / would not be
• Had the council renewed / would not be
• Were the council to renew / had not been
**1. Zaman ipuçları:** ilk parçada **before the storm season** (geçti) → geçmiş koşul → **had V3**. İkinci parçada **now** → şimdiki sonuç → **would + V1**.
**2. İlk boşluğu tara:** had V3 taşıyan iki seçenek var: "Unless … had renewed" ve "Had … renewed" (devrik: if düşmüş).
**3. Kalanları ele:** "renewed / will not be" karışımı koşul düzenine uymaz; "would not have been" **now** ile çelişir; "had not been" ise sonuç cümlesi kalıbı değildir (would yok).
**4. Mantık:** "Unless … renewed" = yenilemeseydi. "Yenilemeseydi şimdi su altında **olmazdı**" mantıksızdır; elenir.
**Cevap:** Had the council renewed / would not be.
**Çeviri:** Belediye, fırtına mevsiminden önce drenaj sistemini yenilemiş olsaydı tarihî merkez şu anda su altında olmazdı.
**Gerçek:** Yenilemedi, merkez şimdi su altında.`,
          examples: [
            ["Had the forest been protected, these animals would still be living here today.", "Orman korunmuş olsaydı bu hayvanlar bugün hâlâ burada yaşıyor olurdu."],
            ["Had the reactor been built elsewhere, the city would not be facing this risk now.", "Reaktör başka bir yere yapılmış olsaydı kent şimdi bu riskle karşı karşıya olmazdı."],
            ["Should the pump fail, a second one will start automatically.", "Pompa arızalanırsa ikincisi otomatik olarak devreye girer."],
            ["Were the company to lower its prices, it would attract younger customers.", "Şirket fiyatlarını düşürecek olsa daha genç müşterileri çekerdi."]
          ]
        }
      ],
      tips: [
        "YDS yakın anlam sorularında 'If … had V3, … would have V3' cümlesini gerçeğe çevir: koşul da sonuç da gerçekleşmemiştir.",
        "YDS'de cümle 'Only if / Only when / Only after' ile başlıyorsa ana cümlede devrik yapı (will the treaty, did they) ara.",
        "YDS'de 'Unless' içeren seçeneği işaretlemeden önce yanında ikinci bir olumsuzluk olup olmadığına bak; çift olumsuz genelde mantığı bozar.",
        "YDS'de if + V2, V2 gördüğünde hemen hayalî sanma: 'in the nineteenth century' gibi bir ifade varsa geçmişteki genel bir gerçektir."
      ]
    },

    /* --------------------------------------------------------- RELATIVES */
    {
      id: "relatives",
      sections: [
        {
          h: "Kısaltılmış ilgi cümlecikleri ve ana fiili bulma",
          body: `İlgi zamiri (varsa **be** ile birlikte) düşer ve cümlecik kısalabilir:
• **Aktif → V-ing**: people **living** near airports (= who live)
• **Pasif → V3**: a law **passed** in 1920 (= which was passed)
• **Süren pasif → being V3**: the bridge **being built** (= which is being built)
• **the first / last / only / superlative + isim + to V1**: the first person **to reach** the pole (pasif: **to be V3**)
• **isim + sıfat öbeği**: the data **available** to us, the genes **responsible** for the disease
**Büyük tuzak:** düzenli fiillerde V2 ile V3 aynı görünür. "The samples **collected** in 1990 **were** lost" cümlesinde ana fiil **were**, "collected" yalnızca kısaltmadır.
**Kural:** bir cümlede **tek bir ana fiil** olur (bağlaç yoksa). Boşluktan sonra zaten çekimli bir ana fiil varsa boşluğa **ikinci çekimli fiil gelmez**; V-ing, V3 ya da ilgi zamiri + fiil gelir.
**Kısalmayan durum:** ilgi zamiri **nesne** ise V-ing kısaltması yapılmaz: the book **which I bought** → **the book buying ✗**. Burada yalnızca zamir düşebilir: the book **I bought**.`,
          examples: [
            ["People living near busy roads are more likely to develop asthma.", "İşlek yolların yakınında yaşayan insanların astıma yakalanma olasılığı daha yüksektir."],
            ["The letters discovered in the attic shed new light on the poet's life.", "Tavan arasında bulunan mektuplar şairin yaşamına yeni bir ışık tuttu."],
            ["Valentina Tereshkova was the first woman to travel into space.", "Valentina Tereşkova uzaya çıkan ilk kadındı."],
            ["The last manuscript to be found was also the most valuable.", "Bulunan son el yazması aynı zamanda en değerli olanıydı."],
            ["The tunnel being built under the bay will shorten the journey by an hour.", "Körfezin altına inşa edilmekte olan tünel yolculuğu bir saat kısaltacak."],
            ["Scientists have identified the gene responsible for the disorder.", "Bilim insanları bozukluktan sorumlu geni belirledi."]
          ]
        },
        {
          h: "Türk öğrencilerin sık yaptığı dört hata",
          body: `**1. Çift nesne/özne:** İlgi zamiri zaten nesnedir; **it / them** tekrar edilmez.
the article **which I read it ✗** → the article **which I read**
**2. Zamir düşürmede karışıklık:** İlgi zamiri **nesne** ise düşebilir: the method (**which/that**) they used. **Özne** ise düşmez: the method **that** works (the method works ✗ cümlecik olmaz).
Virgüllü cümlecikte ve **edat + which** yapısında da düşmez.
Edat sona kalırsa **which/who(m)**, **that** ya da **hiçbir şey** gelebilir: the topic (that) she spoke **about**.
**3. all / everything / something / the only thing + what ✗** → **that** (ya da nesneyse boş): **everything (that)** we know. **what** kendinden önce isim istemez.
Superlative ve **the only**'den sonra da **that** tercih edilir: the best method **that** exists. İnsan için **who** da doğrudur: the only person **who** knows.
**4. Fiil uyumu:** fiil, zamirin **gönderme yaptığı isme** uyar.
**one of the + çoğul + who/that + çoğul fiil**: one of the drugs that **are** used
**the only one of … that + tekil fiil**: the only one of the drugs that **is** safe`,
          examples: [
            ["The method they used was both slow and expensive.", "Kullandıkları yöntem hem yavaş hem de pahalıydı."],
            ["Everything that is known about the tribe comes from a single traveller's diary.", "Kabile hakkında bilinen her şey tek bir gezginin günlüğüne dayanır."],
            ["Malaria is one of the diseases that are spread by mosquitoes.", "Sıtma, sivrisineklerin yaydığı hastalıklardan biridir."],
            ["She is the only one of the applicants who speaks Arabic.", "Başvuranlar arasında Arapça konuşan tek kişi odur."],
            ["The issue the delegates argued about was never resolved.", "Delegelerin üzerinde tartıştığı mesele hiçbir zaman çözülmedi."]
          ]
        },
        {
          h: "İleri kalıplar: in which case, by which time, as",
          body: `**which** bazen bir ismin önünde sıfat gibi durur ve önceki **cümledeki duruma ya da zamana** bağlanır:
• **, in which case + cümle**: ki bu durumda
• **, by which time + cümle**: ki o zamana kadar (fiil genelde **had V3** ya da **will have V3**)
• **, at which point + cümle**: ki o anda
Bunlardan sonra **tam cümle** gelir; yalın **which**'ten sonra ise **eksik** cümle gelir.
**as** da ilgi zamiri olabilir ("-diği gibi"):
• **As was expected / As is well known**, … → cümle **başına** gelebilir; **which cümle başına bu görevle gelemez**.
• **the same … as**: aynı … (-diği): the same results **as** we obtained
• **such … as**: such data **as** are available (mevcut olan veriler)
**the way**'den sonra **how ✗**: the way **how** it works ✗ → **the way (that / in which)** it works ya da yalnızca **how** it works.`,
          examples: [
            ["The test may be positive, in which case further examination is needed.", "Test pozitif çıkabilir; bu durumda ileri tetkik gerekir."],
            ["Help arrived two days later, by which time most of the crops had been destroyed.", "Yardım iki gün sonra geldi; o zamana kadar ürünlerin çoğu yok olmuştu."],
            ["As was predicted by the model, rainfall declined sharply in the south.", "Modelin öngördüğü gibi güneyde yağışlar keskin biçimde azaldı."],
            ["The second group reported the same symptoms as the first group had described.", "İkinci grup, birinci grubun tarif ettiği belirtilerin aynısını bildirdi."],
            ["Digital tools have changed the way in which historians work.", "Dijital araçlar tarihçilerin çalışma biçimini değiştirdi."]
          ]
        },
        {
          h: "Adım adım çözüm: iki boşluklu ilgi cümleciği",
          body: `**Soru:** The research team developed a model ---- the spread of the disease could be predicted, ---- helped the authorities to use their resources more efficiently.
• which / that
• by which / which
• whose / what
• where / it
• for whom / which
**1. İlk boşluktan sonrası tam mı?** "the spread of the disease could be predicted" → özne var, fiil pasif, eksik öğe yok → **tam cümle**. Yalın "which" elenir.
**2. whose** çıplak isim ister; "whose **the** spread" olmaz → elenir. **whom** insan içindir; model insan değildir → elenir.
**3. Edatı bul:** hastalığın yayılması model **aracılığıyla** tahmin edilir → predict **by (means of)** a model → **by which**.
**4. İkinci boşluk:** virgül + **helped** (çekimli fiil) → özne görevinde ve önceki durumu anlatan bir zamir gerekir → **, which**.
**5. it / that / what neden olmaz?** **it** iki cümleyi bağlaçsız birleştirir; **that** virgülle ayrılan (tanımlayıcı olmayan) cümlecikte kullanılmaz; **what** önceki cümleye gönderme yapmaz.
**Cevap:** by which / which.
**Çeviri:** Araştırma ekibi, hastalığın yayılmasının tahmin edilebildiği bir model geliştirdi; bu da yetkililerin kaynaklarını daha verimli kullanmasına yardımcı oldu.`,
          examples: [
            ["Engineers designed a system by which waste heat could be turned into electricity.", "Mühendisler, atık ısının elektriğe dönüştürülebildiği bir sistem tasarladı."],
            ["The museum extended its opening hours, which attracted more visitors.", "Müze açık kalma saatlerini uzattı; bu da daha çok ziyaretçi çekti."],
            ["The speed at which languages disappear has increased in recent decades.", "Dillerin yok olma hızı son yıllarda arttı."],
            ["The country to which most of the refugees fled had limited resources.", "Mültecilerin çoğunun kaçtığı ülkenin kaynakları sınırlıydı."]
          ]
        }
      ],
      tips: [
        "YDS'de boşluğa çekimli fiil koymadan önce cümlenin ana fiilini ara: ana fiil zaten varsa V-ing, V3 ya da ilgi zamirli seçenek gerekir.",
        "YDS'de 'the first / the last / the only + isim + ----' gördüğünde 'to V1' ya da pasifse 'to be V3' seçeneğine bak.",
        "YDS'de ', in which case' ve ', by which time' ifadelerinden sonra tam cümle gelir; yalın ', which' ise özne ya da nesne eksiği ister.",
        "YDS'de all, everything, something, the only thing sözlerinden sonra what içeren seçeneği ele; that ara."
      ]
    },

    /* ------------------------------------------------------ NOUN CLAUSES */
    {
      id: "noun_clauses",
      sections: [
        {
          h: "İki farklı 'that': isim cümleciği mi, ilgi cümleciği mi?",
          body: `İkisi de isimden sonra gelir ama görevleri farklıdır:
• **the claim that the drug is safe** → that'ten sonra **tam cümle**; iddianın **içeriğini** söyler (isim cümleciği). Yerine **which gelemez**.
• **the claim that he made** → made'in nesnesi eksik; **hangi** iddia olduğunu söyler (ilgi cümleciği). Yerine **which gelebilir**.
**that + tam cümle alan isimler:** **fact, claim, idea, belief, evidence, hope, fear, possibility, assumption, hypothesis, conclusion, view, likelihood**.
**Belirsizlik bildiren isimler:** **question / issue (of) whether**, **doubt (about) whether**.
**Dikkat:** olumsuz doubt kesinlik verir: **There is no doubt that …** (whether değil).
İsim ile that arasına başka öğe girebilir: **Evidence** has emerged **that** the site was abandoned. (evidence that)`,
          examples: [
            ["The claim that the treatment has no side effects has been challenged.", "Tedavinin hiçbir yan etkisi olmadığı iddiasına karşı çıkıldı."],
            ["The claim that the company made in its report turned out to be false.", "Şirketin raporunda öne sürdüğü iddianın yanlış olduğu ortaya çıktı."],
            ["There is no doubt that human activity is changing the climate.", "İnsan etkinliğinin iklimi değiştirdiğine şüphe yok."],
            ["The question of whether animals have emotions still divides scholars.", "Hayvanların duyguları olup olmadığı sorusu akademisyenleri hâlâ ikiye bölüyor."],
            ["Evidence has emerged that the settlement was suddenly abandoned.", "Yerleşimin aniden terk edildiğine dair kanıtlar ortaya çıktı."]
          ]
        },
        {
          h: "suggest ve insist'in iki yüzü; fiil + kişi + that",
          body: `**suggest** ve **insist** her zaman yalın fiil istemez. Anlama bak:
• **suggest = önermek** → V1: He suggested that the plan **be** changed.
• **suggest = göstermek, düşündürmek** (özne çoğu kez **data, findings, evidence**) → **normal zaman**: The data suggest that the glacier **is** shrinking.
• **insist = ısrarla istemek** → V1: They insisted that he **resign**.
• **insist = ısrarla söylemek, iddia etmek** → **normal zaman**: He insisted that he **was** innocent.
**Kişi alan ve almayan fiiller:**
• **Kişi + that**: **tell, inform, convince, persuade, remind, assure, warn, notify** → informed **the public that …** (**warn** kişisiz de kullanılır: Experts **warn that** …)
• **(to kişi) + that**: **say, explain, suggest, admit, announce, point out** → explained **to us that …** (**explained us ✗**)
**Türkçe tuzağı:** "bize söyledi ki" → **said us ✗** → **told us** / **said to us**.
Pasifte de kişi özne olur: Residents **were informed that** …`,
          examples: [
            ["The findings suggest that the disease is spreading faster than expected.", "Bulgular, hastalığın beklenenden daha hızlı yayıldığını gösteriyor."],
            ["The adviser suggested that the tax be introduced gradually.", "Danışman, verginin kademeli olarak getirilmesini önerdi."],
            ["The captain insisted that he had followed all the safety rules.", "Kaptan, bütün güvenlik kurallarına uyduğunu ısrarla söyledi."],
            ["The guide explained to the visitors that the frescoes were extremely fragile.", "Rehber, ziyaretçilere fresklerin son derece hassas olduğunu açıkladı."],
            ["Residents were informed that the water was unsafe to drink.", "Bölge sakinlerine suyun içilmeye uygun olmadığı bildirildi."]
          ]
        },
        {
          h: "Boş 'it', wh- + to V1 ve özel 'that' kalıpları",
          body: `**1. Boş nesne it:** make, find, consider, think + **it** + sıfat/isim + **that / to V1**. Asıl nesne sondadır:
The report **makes it clear that** … (**makes clear it that ✗**)
Kalıplar: **take it for granted that**, **find it difficult to**, **make it possible to**.
**2. Soru kelimesi + to V1:** özne aynıysa ya da genelse kısalır: know **how to use**, decide **which to choose**, **whether to stay**. (**if to ✗, why to ✗** bu kısaltmada kullanılmaz.)
**3. how / what farkı:** **how + sıfat/zarf** (how serious it is), **what + isim** (what effect it has).
**4. The reason … is that:** The reason (why) it failed **is that** … Resmî dilde **the reason is because** kalıbından kaçınılır.
**5. Edattan sonra that gelmez;** istisna: **in that** (şu bakımdan ki), **except that** (şu dışında). Diğer edatlarda araya **the fact** girer: **despite the fact that**, **due to the fact that**.`,
          examples: [
            ["The new microscope makes it possible to observe living cells in detail.", "Yeni mikroskop canlı hücreleri ayrıntılı biçimde gözlemlemeyi mümkün kılıyor."],
            ["We often take it for granted that clean water will always be available.", "Temiz suyun her zaman bulunacağına çoğu kez kesin gözüyle bakarız."],
            ["Many patients do not know how to interpret the results of genetic tests.", "Pek çok hasta genetik testlerin sonuçlarını nasıl yorumlayacağını bilmiyor."],
            ["The reason the experiment failed is that the temperature was too low.", "Deneyin başarısız olmasının nedeni sıcaklığın çok düşük olmasıdır."],
            ["Bats are unusual in that they are the only mammals capable of true flight.", "Yarasalar, gerçek anlamda uçabilen tek memeli olmaları bakımından sıra dışıdır."],
            ["The survey shows how serious the shortage of teachers has become.", "Anket, öğretmen açığının ne kadar ciddi bir hâl aldığını gösteriyor."]
          ]
        },
        {
          h: "Adım adım çözüm: iki isim cümlecikli cümle",
          body: `**Soru:** ---- the committee failed to explain was ---- the trial had been stopped so early.
• That / what
• What / why
• Whether / that
• Why / what
• What / which
**1. İskeleti çıkar:** [---- the committee failed to explain] **was** [---- the trial had been stopped so early]. Özne de tümleç de isim cümleciğidir.
**2. İlk parça eksik mi?** **explain** nesne ister ve nesnesi yok → **eksik** → **What**. "That, Whether, Why" eksiği dolduramaz; elenir.
**3. İkinci parça eksik mi?** "the trial had been stopped so early" → **tam**. Demek ki özne/nesne yerine geçen **what** gelmez. **which** ise belli seçenekler arasından "hangisi"ni sorar ve burada bir isim ister (which trial) → elenir.
**4. Anlam:** açıklanamayan şey bir **nedendir** → **why**.
**Cevap:** What / why.
**Çeviri:** Komitenin açıklayamadığı şey, denemenin neden bu kadar erken durdurulduğuydu.
**Akış:** ana fiili bul → cümlecikleri köşeli paranteze al → eksik/tam testi → anlam testi.`,
          examples: [
            ["What the report does not mention is how the money was spent.", "Raporun değinmediği şey, paranın nasıl harcandığıdır."],
            ["What makes the discovery important is that it challenges a long-held belief.", "Bu keşfi önemli kılan, uzun süredir benimsenen bir inancı sarsmasıdır."],
            ["What remains unclear is whether the change is permanent.", "Belirsizliğini koruyan şey, değişikliğin kalıcı olup olmadığıdır."],
            ["How the stones were transported is a question that has never been answered.", "Taşların nasıl taşındığı hiç yanıtlanmamış bir sorudur."]
          ]
        }
      ],
      tips: [
        "YDS'de özne 'data, findings, results, evidence' ise suggest 'göstermek' demektir; yalın fiil değil, normal çekimli fiil ara.",
        "YDS'de 'isim + that' yapısında that yerine which koymayı dene: cümle tamsa which olmaz, bu bir isim cümleciğidir.",
        "YDS'de 'make / find / consider + ---- + sıfat + that/to' boşluğuna it gelir; this, that ya da what gelmez.",
        "YDS'de explain, say, suggest fiillerinden hemen sonra kişi nesnesi (us, him, them) gelmez; tell, inform, remind, convince ise kişi ister."
      ]
    },

    /* --------------------------------------------------------- ADVERBIAL */
    {
      id: "adverbial",
      sections: [
        {
          h: "İleri zıtlık kalıpları: however + sıfat, no matter, much as",
          body: `**Ne kadar … olursa olsun:**
• **However + sıfat/zarf + özne + fiil**: **However careful** they are, …
• **No matter how + sıfat/zarf + özne + fiil**: aynı anlam
• **Whatever / No matter what + özne + fiil**: ne … olursa olsun
• **Whoever, wherever, whenever** da aynı mantıkla "kim/nerede/ne zaman … olursa olsun" der.
**"Ancak" anlamındaki however ile karıştırma:** **; however,** virgül alır ve iki ayrı cümle arasında geçiş kurar; **However careful** ise hemen sıfata yapışır.
**Sıfatı başa çekme:** **sıfat/zarf + as / though + özne + fiil**: **Strange as it may seem**, … (= although it may seem strange). Burada **although kullanılmaz**: strange although ✗.
**Much as + özne + fiil**: her ne kadar çok … -se de: **Much as** I admire her work, …
**while cümle başında** çoğu kez "-e karşın": **While** the plan is costly, it is necessary.
**Türkçe tuzağı:** "… olmasına rağmen, ama …" kalıbı çevrilmez: **Although …, but … ✗**. Tek bağlaç yeter.`,
          examples: [
            ["However small the dose is, the substance can trigger an allergic reaction.", "Doz ne kadar küçük olursa olsun madde alerjik tepkiyi tetikleyebilir."],
            ["No matter how often the experiment was repeated, the outcome was the same.", "Deney ne kadar sık tekrarlanırsa tekrarlansın sonuç aynıydı."],
            ["Strange as it may seem, some plants thrive in polluted soil.", "Tuhaf görünse de bazı bitkiler kirli toprakta çok iyi gelişir."],
            ["Whatever the critics say, the exhibition has attracted record crowds.", "Eleştirmenler ne derse desin sergi rekor sayıda ziyaretçi çekti."],
            ["Much as voters disliked the tax, they accepted that it was necessary.", "Seçmenler vergiden hiç hoşlanmasa da onun gerekli olduğunu kabul etti."],
            ["While the new material is lighter than steel, it is not as strong.", "Yeni malzeme çelikten hafif olmakla birlikte onun kadar sağlam değildir."]
          ]
        },
        {
          h: "Çok anlamlı bağlaçlar: since, as, while, once, when",
          body: `Aynı bağlaç farklı ilişkiler kurar. Zamanlara ve anlama bakarak ayır:
• **since**: **-den beri** (ana cümlede genelde have V3) / **-dığı için** (zaman sınırı yok)
• **as**: **-ken** / **-dığı için** / **-dikçe** (as it grows older) / **-dığı gibi** (as we expected)
• **while**: **-ken** (süren eylem) / **oysa, -e karşın** (karşılaştırma)
• **once**: **-ınca, bir kez … -dı mı** (bağlaç) / **bir zamanlar** (zarf)
• **when**: **-dığında** / **oysa, -ken** (beklenenin tersi)
**Az bilinen zaman bağlaçları:** **the moment / the instant** (-er … -mez), **every time / each time** (her -dığında), **the last time** (son -dığında).
Bunların arkasına ayrıca **when eklenmez**: the moment when it starts → bağlaç olarak **the moment it starts**.
**Test:** since yerine **because** koy; anlam bozulmuyorsa sebeptir.
**until / by the time:** **until** eylemin **o ana kadar sürdüğünü**, **by the time** ise o an geldiğinde bir şeyin **çoktan gerçekleşmiş** (ya da bir süredir sürmekte) olduğunu anlatır.`,
          examples: [
            ["Since the region has no rivers, farmers depend on groundwater.", "Bölgede nehir olmadığı için çiftçiler yer altı suyuna bağımlıdır."],
            ["As the population ages, the demand for health care increases.", "Nüfus yaşlandıkça sağlık hizmetlerine talep artar."],
            ["Once the bacteria enter the bloodstream, the infection spreads rapidly.", "Bakteriler kan dolaşımına girince enfeksiyon hızla yayılır."],
            ["The moment the door is opened, the alarm goes off.", "Kapı açılır açılmaz alarm çalar."],
            ["Every time the valve is opened, a small amount of gas escapes.", "Vana her açıldığında az miktarda gaz sızar."],
            ["The guards stayed at their posts until the last visitor had left.", "Görevliler son ziyaretçi ayrılana kadar yerlerinde kaldı."]
          ]
        },
        {
          h: "Resmî bağlaçlar: lest, insofar as, given that; 'so … that' devriği",
          body: `**Olumsuz amaç (…-mesin diye):**
• **lest + özne + (should) V1**: olumsuzluk **içindedir**, ayrıca not eklenmez: lest it **be** forgotten
• **for fear (that) + özne + might/would/should V1**: … korkusuyla
• **so that … not** ve **so as not to V1 / in order not to V1**
**Ölçü ve sınır:**
• **insofar as / to the extent that**: -diği ölçüde · **given that / seeing that**: -dığı göz önüne alınırsa
**so that: amaç mı, sonuç mu?** Modal (can, could, will, would) varsa genelde **amaç**. **Virgül + so that** ve modalsız geçmiş zaman varsa **sonuç** ("öyle ki").
**Devrik sonuç:** **So + sıfat + be + özne + that** ve **Such + be + isim + that**:
**So severe was** the drought **that** … / **Such was** the force of the blast **that** …
**so/such içinde a/an:** **such a complex problem** = **so complex a problem** (so a complex ✗).`,
          examples: [
            ["The documents were locked away lest they fall into the wrong hands.", "Belgeler yanlış ellere geçmesin diye kilit altına alındı."],
            ["Many workers remained silent for fear that they might lose their jobs.", "Pek çok işçi, işini kaybedebileceği korkusuyla sessiz kaldı."],
            ["The theory is useful insofar as it explains everyday behaviour.", "Kuram, gündelik davranışları açıkladığı ölçüde yararlıdır."],
            ["Given that the sample was small, the results should be treated with caution.", "Örneklemin küçük olduğu göz önüne alınırsa sonuçlara ihtiyatla yaklaşılmalıdır."],
            ["So severe was the drought that entire herds were lost.", "Kuraklık o kadar şiddetliydi ki sürüler bütünüyle telef oldu."],
            ["Such was the force of the explosion that windows broke ten kilometres away.", "Patlamanın gücü öyle büyüktü ki on kilometre ötede camlar kırıldı."]
          ]
        },
        {
          h: "Adım adım çözüm: yapı + anlam ile bağlaç seçme",
          body: `**Soru:** ---- convincing the early results may seem, the trial must be repeated ---- chance findings be mistaken for real effects.
• Although / so that
• Despite / in case
• However / lest
• Whatever / unless
• So / that
**1. İlk boşluktan sonraki yapı:** sıfat (**convincing**) + özne + fiil → sıfat başa çekilmiş. Bunu kuran **However + sıfat**'tır.
**2. Yapıyla ele:** **Although** özne + fiil ister (Although the results may seem convincing). **Despite** isim öbeği ister. **Whatever** sıfatla değil, isimle ya da tek başına gelir. **So + sıfat** ise devrik yapı ve **that** ister; burada devriklik yok.
**3. İkinci boşluğu doğrula:** ardından "findings **be** mistaken" geliyor: **yalın be**. Bu, **lest**'in izidir. so that, in case, unless normal çekimli fiil ister.
**4. Anlam:** "yanılgı **olmasın diye** deneme tekrarlanmalı" → olumsuz amaç → lest.
**Cevap:** However / lest.
**Çeviri:** İlk sonuçlar ne kadar ikna edici görünürse görünsün, rastlantısal bulgular gerçek etki sanılmasın diye deneme tekrarlanmalıdır.
**Akış:** boşluktan sonraki **yapı** (isim mi, sıfat mı, tam cümle mi) → fiilin **biçimi** → en son **anlam**.`,
          examples: [
            ["However promising a drug appears, it must pass strict safety tests.", "Bir ilaç ne kadar umut verici görünürse görünsün sıkı güvenlik testlerinden geçmek zorundadır."],
            ["The names of the volunteers were removed lest their privacy be violated.", "Gönüllülerin gizliliği ihlal edilmesin diye adları çıkarıldı."],
            ["No matter how carefully the data are collected, some errors are inevitable.", "Veriler ne kadar özenle toplanırsa toplansın bazı hatalar kaçınılmazdır."],
            ["Convincing as the argument sounds, it rests on a single case study.", "Sav kulağa ikna edici gelse de tek bir vaka çalışmasına dayanıyor."]
          ]
        }
      ],
      tips: [
        "YDS'de boşluktan hemen sonra sıfat + özne + fiil geliyorsa 'However' ya da 'No matter how' ara; although ve despite bu dizilişi kuramaz.",
        "YDS'de bağlaçtan sonra beklenmedik bir yalın fiil (be, fall, lose) görürsen lest seçeneğini kontrol et.",
        "YDS'de since ve as gördüğünde önce 'çünkü' anlamını dene, sonra zamana bak: ana cümlede have V3 varsa since büyük olasılıkla '-den beri' demektir.",
        "YDS çeviri sorularında 'So + sıfat + was …' ve 'Such was …' devrik yapılarını 'o kadar … ki' diye çevir; 'böyleydi' diye bırakan seçenek genelde yanlıştır."
      ]
    }

  ]);
})(window.YDS_DATA);
