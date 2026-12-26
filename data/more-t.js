// Ders derinleştirme: soru tipleri ve kelime dersleri
window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.more = (D.more || []).concat([
    {
      id: "vocab_q",
      sections: [
        {
          h: "Görünüşü benzeyen kelimeler",
          body: `Yazılışı yakın kelimeler hızlı okurken karışır. Şu ikilileri yan yana öğren:
• **adopt** (benimsemek) – **adapt** (uyum sağlamak, uyarlamak)
• **sensible** (mantıklı) – **sensitive** (duyarlı, hassas)
• **considerable** (hatırı sayılır, önemli) – **considerate** (düşünceli)
• **successive** (art arda gelen) – **successful** (başarılı)
• **principal** (başlıca) – **principle** (ilke)
• **eligible** (şartları taşıyan) – **legible** (okunaklı)
Türkçe konuşanların tipik hatası: **sensible** kelimesini 'hassas' sanmak. Yazılışı 'sense' (duyu) kelimesini çağrıştırır ve yanıltır; 'hassas' anlamı **sensitive** ile verilir.`,
          examples: [
            ["The ministry adopted a new policy on food safety.", "Bakanlık gıda güvenliği konusunda yeni bir politika benimsedi."],
            ["Some insects have adapted to extremely dry conditions.", "Bazı böcekler aşırı kuru koşullara uyum sağlamıştır."],
            ["The device is sensitive to very small changes in pressure.", "Cihaz, basınçtaki çok küçük değişimlere duyarlıdır."],
            ["It would be sensible to repeat the test before publishing the results.", "Sonuçları yayımlamadan önce testi tekrarlamak mantıklı olur."],
            ["The country suffered three successive years of drought.", "Ülke art arda üç yıl kuraklık yaşadı."],
            ["Only graduates under the age of thirty are eligible for the scholarship.", "Bu bursa yalnızca otuz yaşın altındaki mezunlar başvurabilir."]
          ]
        },
        {
          h: "Çözümlü örnek: ipucundan cevaba",
          body: `**Soru:** The commission ---- the early reports as unreliable because they were based on only a handful of interviews.
Seçenekler: praised · compiled · dismissed · anticipated · revised
**1. Tonu bul.** 'Unreliable' ve 'only a handful' olumsuzdur. Komisyon raporlara olumsuz bakıyor. **praised** (övdü) elenir.
**2. Kalıba bak.** Boşluktan sonra 'nesne + **as** + sıfat' var. Bu kalıp 'öyle görmek, öyle saymak' anlamlı bir fiil ister.
**3. Kalıba uymayanları ele.** **compiled** (derledi), **anticipated** (öngördü) ve **revised** (gözden geçirip düzeltti) bu cümlede 'as unreliable' ile anlamlı bir bütün kurmaz.
**4. Yerine koy.** **dismiss sth as** = bir şeyi '... diyerek ciddiye almamak'.
Cevap: **dismissed**.
Aynı kalıpla gelen diğer fiiller: **regard** sth as, **describe** sth as, **view** sth as, **recognise** sth as.`,
          examples: [
            ["The commission dismissed the early reports as unreliable.", "Komisyon ilk raporları güvenilmez bularak dikkate almadı."],
            ["The editor compiled the reports into a single volume.", "Editör raporları tek bir ciltte derledi."],
            ["Few economists had anticipated the sudden fall in prices.", "Fiyatlardaki ani düşüşü çok az ekonomist öngörmüştü."],
            ["The authors revised the final chapter after receiving criticism.", "Yazarlar eleştiri aldıktan sonra son bölümü gözden geçirip düzelttiler."],
            ["The theory is now widely regarded as outdated.", "Kuram artık yaygın olarak modası geçmiş kabul ediliyor."]
          ]
        }
      ],
      tips: [
        "Benzer yazılan iki kelimeyi seçeneklerde yan yana görürsen acele etme; harf harf oku.",
        "Elediğin kelimenin hangi cümlede doğru olacağını düşün: hem elemeyi kesinleştirir hem kelimeyi öğretir.",
        "Boşluktan sonra 'nesne + as' varsa regard, view, describe, dismiss, recognise gibi fiilleri ara."
      ]
    },
    {
      id: "grammar_q",
      sections: [
        {
          h: "Türkçe düşünmenin yol açtığı hatalar",
          body: `Bu çeldiriciler Türkçeye çevrilince doğru gibi gelir. Kalıbı İngilizcesiyle ezberle:
• **is depend on** ✗ → **depends on** ya da **is dependent on**. 'Depend' fiildir, 'be' istemez.
• **are agree** ✗ → **agree**. Türkçede 'aynı fikirde **olmak**' deriz ama İngilizcede 'agree' tek başına fiildir.
• **there is exist** ✗ → **there is** ya da **exists**. İkisi birlikte kullanılmaz.
• **caused that prices rose** ✗ → **caused prices to rise**: cause + nesne + **to V**.
• **too much expensive** ✗ → **too expensive** ya da **much too expensive**. 'Too much' sayılamayan isimle gelir: too much water.
• **one of the main reason** ✗ → **one of the main reasons**: 'one of the' + **çoğul isim** + tekil fiil.
• **the same with** ✗ → **the same as**.
• **The nature is under threat** ✗ → **Nature is under threat**. Genel anlamdaki nature, society, life gibi isimler **the** almaz. Ama 'of' ile belirlenirse alır: **the nature of** the problem.`,
          examples: [
            ["The success of the project depends on long-term funding.", "Projenin başarısı uzun vadeli finansmana bağlıdır."],
            ["Most experts agree that the current system is inadequate.", "Uzmanların çoğu, mevcut sistemin yetersiz olduğu konusunda hemfikirdir."],
            ["The drought caused food prices to rise sharply.", "Kuraklık, gıda fiyatlarının keskin biçimde yükselmesine neden oldu."],
            ["The equipment is much too expensive for small laboratories.", "Ekipman, küçük laboratuvarlar için fazlasıyla pahalıdır."],
            ["One of the main reasons for the decline is the loss of habitat.", "Azalmanın başlıca nedenlerinden biri yaşam alanı kaybıdır."],
            ["The results were almost the same as those of the earlier study.", "Sonuçlar, önceki çalışmanınkilerle neredeyse aynıydı."]
          ]
        },
        {
          h: "Çözümlü örnek: uzun özne ve çift boşluk",
          body: `**Soru:** The number of patients ---- to the new clinic ---- steadily since it opened in 2019.
Seçenekler:
• admitting / have risen
• were admitted / rose
• admitted / has risen
• to admit / rises
• admitted / have risen
**1. İkinci boşluktan başla.** 'Since it opened in 2019' present perfect ister. **rose** ve **rises** elenir.
**2. Gerçek özneyi bul.** Özne 'patients' değil, **the number**'dır: **the number of** + çoğul isim + **tekil fiil**. **have risen** içeren iki seçenek elenir.
**3. Sağlamasını yap.** Hastalar kabul **edilir**: 'patients who were admitted' kısalınca **patients admitted** olur.
Cevap: **admitted / has risen**.
Dikkat: **a number of** (birkaç, birçok) + çoğul isim + **çoğul fiil** alır.`,
          examples: [
            ["The number of patients admitted to the new clinic has risen steadily since it opened in 2019.", "Yeni kliniğe kabul edilen hastaların sayısı, klinik 2019'da açıldığından beri düzenli olarak arttı."],
            ["A number of patients have complained about the long waiting times.", "Birçok hasta uzun bekleme sürelerinden şikâyet etti."],
            ["The quality of the images taken by these satellites is improving.", "Bu uyduların çektiği görüntülerin kalitesi artıyor."],
            ["Each of the methods described above has its own weaknesses.", "Yukarıda anlatılan yöntemlerin her birinin kendine özgü zayıflıkları vardır."],
            ["One of the reasons for the delay was a lack of funding.", "Gecikmenin nedenlerinden biri finansman eksikliğiydi."]
          ]
        }
      ],
      tips: [
        "Özne ile fiil arasına giren 'of ..., described by ..., who ...' parçalarını parmağınla kapat; fiili asıl isimle eşleştir.",
        "one of the gördüğünde iki şeyi denetle: ardındaki isim çoğul, cümlenin fiili tekil olmalı.",
        "Seçeneği Türkçeye çevirip 'kulağa doğru geliyor' deme; fiilin İngilizcede hangi yapıyı istediğini kontrol et."
      ]
    },
    {
      id: "cloze",
      sections: [
        {
          h: "Aynı anlam, farklı yapı: bağlacın türü",
          body: `Seçeneklerde anlamı uyan iki üç bağlaç olabilir. O zaman **noktalamaya ve arkadan gelen yapıya** bak:
**1. Yan cümle bağlacı** + özne + fiil: although, because, whereas, so that
**2. Edat** + isim / V-ing: despite, because of, due to, unlike
**3. Geçiş ifadesi**: iki **bağımsız** cümleyi anlamca bağlar; önünde nokta ya da noktalı virgül, arkasında genellikle virgül olur: however, therefore, moreover, instead
Zıtlık: **although** it rained / **despite** the rain / It rained. **However,** ...
Neden: **because** it rained / **because of** the rain / It rained. **Therefore,** ... (sonuç)
Tipik hata: '..., **however** they failed' yazıp iki cümleyi yalnızca virgülle bağlamak. Virgülden sonra **but**, noktadan sonra **However,** gelir.`,
          examples: [
            ["Although the vaccine is cheap, it is difficult to transport.", "Aşı ucuz olmasına rağmen taşınması zordur."],
            ["Despite its low price, the vaccine is difficult to transport.", "Düşük fiyatına rağmen aşının taşınması zordur."],
            ["The vaccine is cheap; however, it is difficult to transport.", "Aşı ucuzdur; ancak taşınması zordur."],
            ["The harvest failed because of a late frost.", "Geç gelen don yüzünden hasat kötü geçti."],
            ["The factory did not close. Instead, it began to produce medical equipment.", "Fabrika kapanmadı. Onun yerine tıbbi ekipman üretmeye başladı."]
          ]
        },
        {
          h: "Çözümlü örnek: üç boşluklu mini paragraf",
          body: `**Metin:** Concrete is the most widely used building material in the world. (1)----, its production has a serious drawback: making cement, its key ingredient, (2)---- for roughly eight per cent of global carbon emissions. Engineers are therefore testing mixtures in (3)---- part of the cement is replaced with industrial waste.
**(1)** Although · However · Therefore · Similarly · For instance
Önce olumlu bir bilgi, sonra 'drawback' (sakınca) var: **zıtlık**. Although yan cümle kurar ve virgülle ayrılmaz. → **However**
**(2)** account · accounting · accounts · are accounted · have accounted
Özne 'cement' ya da 'ingredient' değil, **making cement**'tir. V-ing özne **tekildir**; genel gerçek geniş zaman ister. → **accounts**
**(3)** that · where · which · whose · what
İlgi zamiri olan **that** edattan sonra gelmez. 'Mixtures' ismini niteleyen yapı **in which**'tir. → **which**`,
          examples: [
            ["However, its production has a serious drawback.", "Ancak üretiminin ciddi bir sakıncası vardır."],
            ["Making cement accounts for roughly eight per cent of global carbon emissions.", "Çimento üretimi, küresel karbon salımının kabaca yüzde sekizini oluşturur."],
            ["Engineers are testing mixtures in which part of the cement is replaced with industrial waste.", "Mühendisler, çimentonun bir kısmının yerine endüstriyel atık konulan karışımları test ediyor."],
            ["Heating old buildings consumes a great deal of energy.", "Eski binaları ısıtmak çok fazla enerji tüketir."],
            ["The conditions under which the samples were stored are unknown.", "Örneklerin hangi koşullarda saklandığı bilinmiyor."]
          ]
        }
      ],
      tips: [
        "Bağlaç boşluğunda önce arkasına bak: tam cümle mi, isim mi, yoksa virgül mü? Sonra anlamı düşün.",
        "Boşluktan önce edat varsa (in, under, by) ilgi zamiri olarak which ya da whom ara; that elenir. (Tek istisna bağlaç olan in that: '-ması bakımından'.)",
        "Özne bir eylemse (making cement) fiil tekildir; aradaki çoğul isme aldanma. V-ing sıfatsa fiil isme uyar: growing cities need ..."
      ]
    },
    {
      id: "sentence",
      sections: [
        {
          h: "Boşluk cümlenin başındaysa",
          body: `Verilen kısım cümlenin **ikinci yarısıysa** ipucu sağdadır. Önce boşluğun hemen ardına bak:
• **----, which + fiil**: boşlukta ana cümle gerekir. 'Which' ya son ismi ya da **bütün cümleyi** niteler ('bu da ...').
• **---- because / unless / although ...**: boşlukta ana cümle gerekir; yönü bağlaç söyler.
• **----, özne + have V3**: boşlukta 'since + geçmiş zaman' gibi bir **başlangıç noktası** olabilir.
• **----, they / it + fiil**: zamirin gösterdiği ismi boşlukta ara; tekil-çoğul uymalı.
• **---- that ...**: solda **so, such, so little** gibi bir derece ifadesi ya da 'it is clear' gibi bir giriş olabilir.
Tipik hata: '----,' gördüğünde bağlaçsız tam bir cümle seçmek. Sağ taraf zaten ana cümleyse iki bağımsız cümle yalnızca virgülle bağlanamaz; boşlukta **yan cümle ya da öbek** olmalıdır.`,
          examples: [
            ["The river has changed its course several times, which makes old maps unreliable.", "Nehir yatağını birkaç kez değiştirmiştir; bu da eski haritaları güvenilmez kılar."],
            ["Farmers will not plant the new crop unless the government guarantees a fair price.", "Hükümet adil bir fiyat garanti etmedikçe çiftçiler yeni ürünü ekmeyecek."],
            ["Since the dam was built, the fish population has fallen sharply.", "Baraj yapıldığından beri balık nüfusu keskin biçimde azaldı."],
            ["Because these plants store water in their leaves, they can survive long droughts.", "Bu bitkiler yapraklarında su depoladıkları için uzun kuraklıklara dayanabilir."],
            ["So little rain fell that year that the harvest failed completely.", "O yıl o kadar az yağmur yağdı ki hiç ürün alınamadı."]
          ]
        },
        {
          h: "Çözümlü örnek: beş seçenek, beş filtre",
          body: `**Soru:** Although early computers filled entire rooms, ----.
Seçenekler:
• they will soon be replaced by smaller machines
• so engineers had to install special cooling systems
• because the transistor had not yet been invented
• they had far less processing power than a modern phone
• they were operated by trained specialists
**1. Ana cümle var mı?** 'Although' yan cümledir; boşluk **bağımsız ana cümle** ister. 'because ...' ikinci bir yan cümledir, elenir.
**2. Bağlaç çakışıyor mu?** 'Although ..., so ...' olmaz, elenir.
**3. Zaman uyuyor mu?** 'Filled' geçmiştir; ilk bilgisayarlar için 'will soon be replaced' mantıksızdır, elenir.
**4. Zıtlık var mı?** 'Uzmanlarca çalıştırılıyordu' oda büyüklüğüyle çelişmez, elenir.
**5. Kalan:** kocaman **ama** güçsüz. Beklentiyi bozan tek seçenek budur.
Cevap: **they had far less processing power than a modern phone**.`,
          examples: [
            ["Although early computers filled entire rooms, they had far less processing power than a modern phone.", "İlk bilgisayarlar koca odaları doldursa da işlem güçleri modern bir telefonunkinden çok daha azdı."],
            ["Early computers produced so much heat that engineers had to install special cooling systems.", "İlk bilgisayarlar o kadar çok ısı üretiyordu ki mühendisler özel soğutma sistemleri kurmak zorunda kaldı."],
            ["Early computers were enormous because the transistor had not yet been invented.", "Transistör henüz icat edilmediği için ilk bilgisayarlar devasaydı."],
            ["As early computers were difficult to use, they were operated by trained specialists.", "İlk bilgisayarların kullanımı zor olduğu için onları eğitimli uzmanlar çalıştırıyordu."]
          ]
        }
      ],
      tips: [
        "Önce parçaları say: verilen kısım yan cümleyse boşlukta mutlaka bir ana cümle olmalı.",
        "Although sorusunda kendine sor: 'İlk kısmı okuyan biri bunu duyunca şaşırır mı?' Şaşırmıyorsa zıtlık yoktur.",
        "Boşluk baştaysa önce sağ tarafı çöz: ana cümle mi, yan cümle mi? Boşluk eksik olan parçayı tamamlar."
      ]
    },
    {
      id: "en_tr",
      sections: [
        {
          h: "Uzun cümleyi bloklara böl",
          body: `İngilizcede niteleyen kısım isimden **sonra**, Türkçede isimden **önce** gelir. Bu yüzden isim öbeğini **sondan başa** çevir:
the results // of the study // **conducted** in Norway → Norveç'te **yapılan** çalışmanın sonuçları
**Kısaltılmış yapılar** yüklem sanılmamalı:
• isim + **V3** → '-ilen, -ilmiş' (the method **used** = kullanılan yöntem)
• isim + **V-ing** → '-en, -an' (people **living** there = orada yaşayan insanlar)
• isim + **to V** → '-ecek, -ması gereken' (a problem **to solve** = çözülecek bir sorun); ama the first / last / only + isim + **to V** → '-en, -an' (the first country **to ban** it = onu yasaklayan ilk ülke)
Gerçek yüklemi bulmak için şunu sor: Hangi fiil öznenin **asıl eylemini** söylüyor? 'has, was, will' ve '-s' kolay ipucudur; '-ed' ise hem V2 hem V3 olabilir. İki '-ed' varsa ve ilki beklenen nesnesini almamışsa ilki niteleyendir.
Tipik hata: 'The drug tested last year failed' cümlesinde **tested** kelimesini yüklem sanıp 'İlaç geçen yıl test etti' demek.`,
          examples: [
            ["The drug tested last year failed to reduce blood pressure.", "Geçen yıl test edilen ilaç kan basıncını düşürmeyi başaramadı."],
            ["The results of the study conducted in Norway surprised many educators.", "Norveç'te yapılan çalışmanın sonuçları pek çok eğitimciyi şaşırttı."],
            ["People living near the airport are more likely to suffer from sleep problems.", "Havaalanının yakınında yaşayan insanların uyku sorunu yaşama olasılığı daha yüksektir."],
            ["It was the first country to ban the use of lead in paint.", "Boyada kurşun kullanımını yasaklayan ilk ülkeydi."],
            ["The factors that determine how quickly a language disappears are not fully understood.", "Bir dilin ne kadar hızlı yok olacağını belirleyen etkenler tam olarak anlaşılmış değildir."]
          ]
        },
        {
          h: "Çözümlü örnek: beş çeviriyi karşılaştır",
          body: `**Cümle:** Not until the 1990s did researchers realise that the chemicals used in the factory had contaminated the local water supply.
**İskelet:** Not until ... did ... realise = 'ancak ... fark etti'. **used** → 'kullanılan'. **had contaminated** → kirlenme, fark etmeden önce.
**1.** Araştırmacılar, fabrikada kullanılan kimyasalların yerel su kaynağını kirlettiğini **1990'lara kadar biliyordu**. ✗ Anlam ters: o zamana kadar bilmiyorlardı.
**2.** Fabrikada kullanılan kimyasalların yerel su kaynağını 1990'larda **kirletmeye başladığı** fark edildi. ✗ 1990'lar kirlenmenin değil, fark etmenin zamanı.
**3.** Araştırmacılar, fabrikada kullanılan **yerel suyun** kimyasallarla kirlendiğini ancak 1990'larda fark etti. ✗ 'Used' suyu değil kimyasalları niteliyor.
**4.** Araştırmacılar, fabrikada kullanılan kimyasalların yerel su kaynağını **kirletebileceğini** ancak 1990'larda fark etti. ✗ Olasılık yok, gerçekleşmiş olay var.
**5.** Araştırmacılar, fabrikada kullanılan kimyasalların yerel su kaynağını **kirlettiğini ancak 1990'larda** fark etti. ✓
Ders: Her yanlış seçenek **tek bir öğeyi** bozdu: yön, zaman, niteleme, kiplik.`,
          examples: [
            ["Not until the 1990s did researchers realise that the chemicals used in the factory had contaminated the local water supply.", "Araştırmacılar, fabrikada kullanılan kimyasalların yerel su kaynağını kirlettiğini ancak 1990'larda fark etti."],
            ["Local people had continued to use the water until the contamination was discovered.", "Kirlilik ortaya çıkana kadar yöre halkı suyu kullanmaya devam etmişti."],
            ["Researchers realised that the chemicals could contaminate the water supply.", "Araştırmacılar, kimyasalların su kaynağını kirletebileceğini fark etti."],
            ["Only after the accident were the safety rules changed.", "Güvenlik kuralları ancak kazadan sonra değiştirildi."]
          ]
        }
      ],
      tips: [
        "Not until, only after, only when görünce Türkçede 'ancak' kelimesini ara.",
        "'-en, -ilen' sıfat-fiilinin hangi ismi nitelediğini her seçenekte kontrol et; çeldirici bu ismi değiştirebilir.",
        "Bir zaman ifadesinin hangi fiile ait olduğunu sor: olayın zamanı mı, fark edilmesinin zamanı mı?"
      ]
    },
    {
      id: "tr_en",
      sections: [
        {
          h: "Türkçe eklerin İngilizce karşılıkları",
          body: `Türkçede ekle verilen anlam İngilizcede ayrı bir **yapı** ister:
• **-en / -an** (özneyi niteler) → who / which / that + fiil ya da V-ing: 'direnç gösteren bakteriler' = bacteria **that resist**
• **-dığı** (nesneyi niteler) → which + özne + fiil: 'bilim insanlarının kullandığı yöntem' = the method (**which**) **scientists use**
• **-erek / -arak** (yöntem) → **by V-ing**
• **-meden / -madan** → **without V-ing**; '-meden önce' → **before**
• **-mektense** → **rather than**
• **-dikçe** → **as** + cümle ya da the more ..., the more ...
• **-dığı söylenmektedir** → **is said to** V / **to have** V3
Tipik hata: ilgi cümlesinde zamiri tekrar etmek: 'the method which scientists use **it**' ✗. 'Which' zaten nesnedir.`,
          examples: [
            ["The method which scientists use today was developed in the 1960s.", "Bilim insanlarının bugün kullandığı yöntem 1960'larda geliştirildi."],
            ["The company reduced its costs by using recycled materials.", "Şirket, geri dönüştürülmüş malzeme kullanarak maliyetlerini düşürdü."],
            ["The device can measure blood sugar without breaking the skin.", "Cihaz, deriyi delmeden kan şekerini ölçebilir."],
            ["The city decided to restore the old station rather than build a new one.", "Kent, yeni bir istasyon yapmaktansa eskisini restore etmeye karar verdi."],
            ["As the temperature rises, the ice becomes thinner.", "Sıcaklık arttıkça buz incelir."],
            ["The temple is said to have been destroyed by an earthquake.", "Tapınağın bir depremde yıkıldığı söylenmektedir."]
          ]
        },
        {
          h: "Çözümlü örnek: yüklemden başla",
          body: `**Cümle:** Bölgede yapılan son araştırmalar, nüfus artışının sanıldığı kadar hızlı olmadığını ortaya koymuştur.
**1. Yüklem:** 'ortaya koymuştur' → **have revealed**. Gelecek zamanlı ya da olumsuz ana fiilli seçenek elenir.
**2. Özne:** 'bölgede yapılan son araştırmalar' → recent studies **conducted** in the region.
**3. Kilit öğe:** 'sanıldığı **kadar** hızlı **olmadığını**' → **not as rapid as** it was thought to be.
Seçenekler:
• Recent studies conducted in the region **will reveal whether** population growth is rapid. ✗ zaman
• Recent studies conducted in the region **have not revealed** how rapid population growth is. ✗ olumsuzluk yanlış fiilde
• Recent studies conducted in the region have revealed that population growth is **more rapid than** it was thought to be. ✗ karşılaştırma ters
• **It is thought that** recent studies conducted in the region have revealed rapid population growth. ✗ 'sanmak' yanlış yere bağlanmış
• Recent studies conducted in the region have revealed that population growth is **not as rapid as** it was thought to be. ✓`,
          examples: [
            ["Recent studies conducted in the region have revealed that population growth is not as rapid as it was thought to be.", "Bölgede yapılan son araştırmalar, nüfus artışının sanıldığı kadar hızlı olmadığını ortaya koymuştur."],
            ["The treatment proved more effective than doctors had expected.", "Tedavi, doktorların beklediğinden daha etkili çıktı."],
            ["The damage was not as serious as the first reports had suggested.", "Hasar, ilk raporların düşündürdüğü kadar ciddi değildi."],
            ["The study did not reveal why the population had declined.", "Çalışma, nüfusun neden azaldığını ortaya koymadı."]
          ]
        }
      ],
      tips: [
        "Türkçe cümlede '-ma/-me' ya da 'değil' hangi fiile aitse İngilizcede de o fiil olumsuz olmalı.",
        "'-erek' çoğu zaman by V-ing ile karşılanır; ama iki eylem aynı anda oluyorsa yalnızca V-ing yeterlidir.",
        "'-dığı söylenmekte / sanılmakta' görünce is said to, is thought to kalıbını ara; eylem geçmişteyse to have V3 gelir."
      ]
    },
    {
      id: "reading",
      sections: [
        {
          h: "Bu kimin görüşü? Yazar mı, aktarılan kişi mi?",
          body: `Metindeki her cümle yazarın görüşü değildir. Çeldirici, **aktarılan** bir görüşü yazara mal edebilir.
**Aktarım işaretleri:** critics argue, some economists claim, it was once believed, supporters maintain
**Yazarın kendi sesi:** in fact, clearly, unfortunately, it is worth noting, this view overlooks
**Eski görüş → yeni bulgu:** 'was long thought to' ve 'was assumed to' ardından çoğu zaman bir düzeltme gelir.
**Mesafe koyan kelimeler:** so-called, supposedly, allegedly. Yazar bilgiye tam katılmadığını sezdirir.
**Tutum kelimeleri:** critical (eleştirel), sceptical (şüpheci), cautious (temkinli), supportive (destekleyici), indifferent (kayıtsız), objective (tarafsız)
Tipik hata: **critical** kelimesini bu soruda 'kritik, önemli' diye çevirmek. Burada 'eleştirel' demektir.`,
          examples: [
            ["Critics argue that the tax would harm small businesses.", "Eleştirenler, verginin küçük işletmelere zarar vereceğini savunuyor."],
            ["This view, however, overlooks the long-term benefits of the tax.", "Ancak bu görüş, verginin uzun vadeli yararlarını gözden kaçırıyor."],
            ["The disease was long thought to be caused by stress.", "Uzun süre hastalığa stresin yol açtığı düşünülmüştü."],
            ["The so-called miracle diet has little scientific support.", "Sözde mucize diyetin bilimsel dayanağı çok zayıf."],
            ["The author is sceptical about the claims made by the manufacturers.", "Yazar, üreticilerin öne sürdüğü iddialara şüpheyle yaklaşıyor."]
          ]
        },
        {
          h: "Çözümlü örnek: kanıt cümlesiyle eleme",
          body: `**Metin:** For decades, forests were managed by putting out every fire as quickly as possible. Critics of this approach point out that small, regular fires remove dry plants which would otherwise fuel far larger blazes. Controlled burning, however, is not without risk: smoke may harm nearby communities, and sudden winds can spread the flames. It is therefore most suitable where weather conditions can be closely monitored.
**Soru:** It can be understood from the passage that controlled burning ----.
• should be used in every forest → 'Every' aşırı; metin 'most suitable where ...' diyor. ✗
• was the usual method of forest management for decades → O yöntem yangını hemen **söndürmekti**. Çelişir. ✗
• has no effect on people living nearby → 'Smoke may harm nearby communities.' Çelişir. ✗
• costs less than fighting large fires → Maliyetten söz edilmiyor. ✗
• carries less risk when the weather can be watched carefully → **Son cümle** + rüzgâr riski. ✓
Doğru seçenek kelimeleri değiştirdi: closely monitored → **watched carefully**.`,
          examples: [
            ["Small, regular fires remove dry plants which would otherwise fuel far larger blazes.", "Küçük ve düzenli yangınlar, aksi hâlde çok daha büyük yangınları besleyecek kuru bitkileri ortadan kaldırır."],
            ["Controlled burning, however, is not without risk.", "Ancak kontrollü yakma risksiz değildir."],
            ["It is most suitable where weather conditions can be closely monitored.", "En çok, hava koşullarının yakından izlenebildiği yerlere uygundur."],
            ["Controlled burning carries less risk when the weather can be watched carefully.", "Kontrollü yakma, hava dikkatle izlenebildiğinde daha az risk taşır."]
          ]
        }
      ],
      tips: [
        "Yazarın tutumu sorulduğunda critics, supporters, some experts ile başlayan cümleleri ayrı tut; onlar yazarın görüşü olmayabilir.",
        "'not without risk' ya da 'not uncommon' gibi çift olumsuzlar olumlu anlam verir: riskli, yaygın.",
        "otherwise gördüğünde 'bu yapılmasaydı ne olurdu?' diye sor; çıkarım soruları burayı sever."
      ]
    },
    {
      id: "dialogue",
      sections: [
        {
          h: "Kısa cevaplar ve nazik ifadeler",
          body: `Kısa cevap Türkçedeki 'evet / hayır' gibi çalışmayabilir:
• **Would you mind** V-ing? → **Not at all** = 'Tabii, yaparım'. 'No' burada **kabul** demektir. **Would you mind if I** ...? sorusunda ise 'Not at all' = 'Tabii, buyurun' (izin).
• Olumsuz soruya **Yes** = eylem **doğru**: 'Haven't you eaten?' – 'Yes, I have.' (Yedim.)
• **So do I** = ben de (olumluya katılma); **Neither do I** = ben de (olumsuza katılma).
• **I'm afraid so / not** = maalesef öyle / maalesef değil (korkmakla ilgisi yok).
• **I wish I could, but ...** = nazik ret.
• **Actually, ...** = beklentiyi düzeltme ('aslında'; 'şu anda' değil).
• **I'd rather you didn't** = yapmamanı tercih ederim (nazik hayır).
• **You can say that again** = çok haklısın (tekrar isteme değil).`,
          examples: [
            ["A: Would you mind checking these figures?\nB: Not at all. I'll do it this afternoon.", "A: Şu rakamları kontrol eder misin?\nB: Tabii. Bugün öğleden sonra yaparım."],
            ["A: I don't trust these survey results.\nB: Neither do I. The sample is far too small.", "A: Bu anket sonuçlarına güvenmiyorum.\nB: Ben de. Örneklem fazlasıyla küçük."],
            ["A: Has the conference been cancelled?\nB: I'm afraid so.", "A: Konferans iptal mi edildi?\nB: Maalesef evet."],
            ["A: Could you join us in the field next week?\nB: I wish I could, but I have to finish my report.", "A: Gelecek hafta sahada bize katılabilir misin?\nB: Keşke katılabilsem ama raporumu bitirmem gerekiyor."],
            ["A: You must be new to this laboratory.\nB: Actually, I've worked here for six years.", "A: Bu laboratuvarda yeni olmalısınız.\nB: Aslında altı yıldır burada çalışıyorum."],
            ["A: This software is incredibly slow.\nB: You can say that again!", "A: Bu yazılım inanılmaz yavaş.\nB: Çok haklısın!"]
          ]
        },
        {
          h: "Çözümlü örnek: 'Not entirely' neye cevap?",
          body: `**Diyalog:**
Dr Hale: The hospital is planning to use software to read X-rays.
Dr Moss: ----
Dr Hale: Not entirely. A radiologist will still check every result.
**1. Sonraki satır:** 'Not entirely' = 'tam olarak değil'. Boşlukta **evet-hayır türünde bir soru ya da iddia** olmalı.
**2. Açıklama:** 'Radyolog **yine de** (still) kontrol edecek.' Demek ki boşlukta **insanın devre dışı kalması** söylenmiş.
**3. Eleme:**
• When will the software be installed? → Tarih ister. ✗
• How much will the hospital pay for it? → Miktar ister. ✗
• Why don't radiologists trust the software? → Neden ister. ✗
• I've heard that the old X-ray machines have been sold. → Radyoloğun kontrolüyle ilgisiz. ✗
• So human specialists will no longer be needed? → 'Not entirely' bunu düzeltir. ✓`,
          examples: [
            ["A: So human specialists will no longer be needed?\nB: Not entirely. A radiologist will still check every result.", "A: Yani artık insan uzmanlara gerek kalmayacak mı?\nB: Tam olarak öyle değil. Her sonucu yine bir radyolog kontrol edecek."],
            ["A: When will the software be installed?\nB: Some time in March, I believe.", "A: Yazılım ne zaman kurulacak?\nB: Sanırım mart ayı içinde."],
            ["A: Why don't radiologists trust the software?\nB: Because it sometimes misses small fractures.", "A: Radyologlar yazılıma neden güvenmiyor?\nB: Çünkü bazen küçük kırıkları gözden kaçırıyor."],
            ["A: Is the system completely reliable?\nB: Not quite, but it is improving quickly.", "A: Sistem tamamen güvenilir mi?\nB: Tam sayılmaz ama hızla gelişiyor."]
          ]
        }
      ],
      tips: [
        "Would you mind sorusunda 'Not at all' kabul, 'Yes, I would' ise rettir; Türkçe mantığıyla okuma.",
        "still, anymore, already, yet gibi küçük kelimeler boşlukta hangi varsayımın geçtiğini gösterir.",
        "Olumsuz cümleye katılırken Neither, olumluya katılırken So kullanılır; yardımcı fiil önceki cümleyle uyumlu olmalı."
      ]
    },
    {
      id: "restate",
      sections: [
        {
          h: "Anlamı gizleyen kalıplar",
          body: `Bu kalıplar kelime kelime çevrilince yanlış anlaşılır:
• **not so much A as B** = A'dan çok B
• **anything but** = hiç de ... değil; **nothing but** = yalnızca
• **all but** + sıfat / fiil = neredeyse; ama **all but** + sayı / isim = '... hariç hepsi' (all but two = ikisi hariç hepsi)
• **no fewer than** 50 = en az 50, tam 50 (sayının çokluğunu vurgular); **no more than** 50 = yalnızca 50
• **cannot have V3** = yapmış olamaz (güçlü olumsuz çıkarım)
• **should have V3** = yapmalıydı, ama yapmadı. Beklenti de bildirebilir: they **should have arrived** by now = şimdiye varmış olmaları gerekir
• **needn't have V3** = yaptı, ama gerek yoktu; **didn't need to V** = gerek yoktu (yapıp yapmadığı belirsiz)
• **not uncommon** = oldukça yaygın
Tipik hata: **anything but** ifadesini 'her şey' sanıp cümleyi olumlu okumak.`,
          examples: [
            ["The problem is not so much a lack of money as a lack of planning.", "Sorun para eksikliğinden çok planlama eksikliğidir."],
            ["The solution was anything but simple.", "Çözüm hiç de basit değildi."],
            ["By 1900, the species had all but disappeared.", "1900'e gelindiğinde tür neredeyse yok olmuştu."],
            ["No fewer than forty countries signed the agreement.", "Anlaşmayı tam kırk ülke imzaladı."],
            ["The letter cannot have been written before 1850.", "Mektup 1850'den önce yazılmış olamaz."],
            ["The team needn't have repeated the test, as the first result was correct.", "İlk sonuç doğru olduğu için ekibin testi tekrarlamasına gerek yoktu (ama tekrarladı)."]
          ]
        },
        {
          h: "Çözümlü örnek: 'hardly any' tuzağı",
          body: `**Cümle:** Hardly any of the patients who received the vaccine developed serious symptoms.
**1. Anahtarlar:** **hardly any** = neredeyse hiç. **who received the vaccine** = aşılananlar. **serious** = ağır.
**2. Seçenekleri sına:**
• None of the vaccinated patients showed any symptoms. ✗ 'Neredeyse hiç' → 'hiç' oldu; 'ağır' da düştü.
• Most of the patients who developed serious symptoms had been vaccinated. ✗ Oran ters kuruldu: hastaların çoğu aşılıydı diyor.
• Patients with serious symptoms found it hard to get the vaccine. ✗ **hard** (zor) ile **hardly** (neredeyse hiç) karıştırıldı.
• Some patients had developed serious symptoms before they were vaccinated. ✗ Zaman sırası eklendi, miktar değişti.
• Almost none of the vaccinated patients became seriously ill. ✓
**3. Eşleştir:** hardly any → **almost none**; developed serious symptoms → **became seriously ill**.`,
          examples: [
            ["Hardly any of the patients who received the vaccine developed serious symptoms.", "Aşı olan hastaların neredeyse hiçbirinde ağır belirtiler gelişmedi."],
            ["Almost none of the vaccinated patients became seriously ill.", "Aşılanan hastaların neredeyse hiçbiri ağır hasta olmadı."],
            ["The staff worked hard to vaccinate everyone in the village.", "Görevliler köydeki herkesi aşılamak için çok çalıştı."],
            ["The staff could hardly believe the results.", "Görevliler sonuçlara inanmakta güçlük çekti."],
            ["Seldom do such storms reach the northern coast.", "Bu tür fırtınalar kuzey kıyısına nadiren ulaşır."]
          ]
        }
      ],
      tips: [
        "hardly, scarcely, seldom, rarely olumsuz anlam taşır; cümlede not olmasa bile olumsuz düşün. barely ise 'ucu ucuna' da olabilir: barely survived = güçlükle de olsa hayatta kaldı.",
        "'Most of A are B' ile 'Most of B are A' aynı şey değildir; of kelimesinden sonraki gruba dikkat et.",
        "should have ve needn't have gibi yapılarda önce şunu sor: eylem gerçekte oldu mu, olmadı mı?"
      ]
    },
    {
      id: "paragraph",
      sections: [
        {
          h: "Eski bilgiden yeni bilgiye",
          body: `İyi bir paragrafta cümle genellikle **bilinen** bilgiyle başlar, **yeni** bilgiyle biter. Yeni bilgi sonraki cümlede 'bilinen' olur.
Bu zinciri gösteren küçük işaretler:
• **a → the**: 'a new method' ilk kez tanıtır, 'the method' onu yeniden anar.
• **Tam ad → kısa ad**: önce 'Marie Curie', sonra 'Curie' ya da 'she'.
• **Ayrıntı → özet isim**: this process, this trend, such measures, these findings
• **another, a further, also** → daha önce en az **bir tane** anılmış olmalı.
• **the former / the latter** → önce **iki** şey anılmış olmalı.
Seçeneğin tekil-çoğul durumunu da sına: sonraki cümle **These** ile başlıyorsa boşlukta çoğunlukla çoğul bir isim ya da birden çok olgu bulunur.`,
          examples: [
            ["Archaeologists have found a small bronze tablet. The tablet contains a list of names.", "Arkeologlar küçük bir bronz tablet buldu. Tablette bir isim listesi yer alıyor."],
            ["Water enters the rock, freezes and expands. This process gradually breaks the rock apart.", "Su kayaya girer, donar ve genleşir. Bu süreç kayayı yavaş yavaş parçalar."],
            ["High rents are one cause of the problem. Another is the shortage of land.", "Yüksek kiralar sorunun bir nedenidir. Bir diğeri ise arsa sıkıntısıdır."],
            ["Both wind and coal are used in the region. The former is cleaner, but the latter is more predictable.", "Bölgede hem rüzgâr hem kömür kullanılıyor. İlki daha temizdir ama ikincisi daha öngörülebilirdir."],
            ["The city closed several streets to cars and widened the pavements. Such measures were unpopular at first.", "Kent birkaç caddeyi araçlara kapattı ve kaldırımları genişletti. Bu tür önlemler başta pek sevilmedi."]
          ]
        },
        {
          h: "Çözümlü örnek: ortadaki köprü cümle",
          body: `**Paragraf:** Many cities are planting trees along busy streets. The most obvious benefit is shade, which lowers temperatures in summer. ---- Their roots, for instance, absorb rainwater and reduce the pressure on drainage systems. For these reasons, urban trees are increasingly regarded as part of a city's infrastructure.
**1. Öncesi:** birinci yarar, gölge.
**2. Sonrası:** 'Their roots, **for instance**' başka bir yarara örnek veriyor. **Their** ağaçları göstermeli.
**3. Görev:** Boşluk 'gölgeden başka yararlar da var' diyen bir **köprü** olmalı.
• However, trees are expensive to plant and maintain. ✗ Ardından sakınca örneği gelirdi; kök örneği ise yarar.
• Drainage systems in many cities are over a century old. ✗ 'Their roots' sistemlere gider, anlamsız olur.
• As a result, city summers have become hotter. ✗ 'Lowers temperatures' ile çelişir.
• Streets with many shops tend to attract more visitors. ✗ Yeni konu; 'their' caddeleri ya da ziyaretçileri gösterir, anlamsız olur.
• Yet the advantages of these trees go beyond cooling. ✓`,
          examples: [
            ["Yet the advantages of these trees go beyond cooling.", "Ancak bu ağaçların yararları serinletmenin ötesine geçer."],
            ["Their roots, for instance, absorb rainwater and reduce the pressure on drainage systems.", "Örneğin kökleri yağmur suyunu emer ve drenaj sistemlerinin üzerindeki baskıyı azaltır."],
            ["However, trees are expensive to plant and maintain. Watering alone can cost a city millions each year.", "Ancak ağaç dikmek ve bakımını yapmak pahalıdır. Yalnızca sulama bir kente her yıl milyonlara mal olabilir."],
            ["The effects of noise are not limited to hearing loss. It may also raise blood pressure.", "Gürültünün etkileri işitme kaybıyla sınırlı değildir. Kan basıncını da yükseltebilir."]
          ]
        }
      ],
      tips: [
        "Boşluktan sonraki 'for instance' cümlesi neyin örneği? Boşluk o genel fikri söylemelidir.",
        "go beyond, not limited to, not the only gibi ifadeler bir maddeden diğerine geçiş yapan köprü cümlelerin işaretidir.",
        "Seçenekte another, also, the latter varsa önceki cümlelerde karşılığını bulamadığın anda ele."
      ]
    },
    {
      id: "irrelevant",
      sections: [
        {
          h: "Odak nasıl kayar? Beş kayma türü",
          body: `Paragrafın odağını tek satırda yaz: **[konu] + [hangi yönü]**. Örnek: 'arılar + yön bulma'.
Bozan cümle konuyu tutar ama **yönü** değiştirir:
**1. Yön kayması:** arıların yön bulması → bal üretimi
**2. Grup kayması:** çocuklarda uyku → yaşlılarda uyku
**3. Zaman kayması:** bugünkü kullanım → icat edildiği dönem
**4. Aşama kayması:** hastalığın nedenleri → tedavi maliyeti
**5. Ölçek kayması:** tek bir kentin sorunu → dünya geneli istatistiği
Dikkat: **However** ile başlayan her cümle bozan cümle değildir. Karşıt fikir de **aynı odakta** olabilir.
Dikkat: **örnek** veren cümle özel görünür ama ait olduğu genel cümleyi destekliyorsa akışa uyar.`,
          examples: [
            ["Honeybees use the position of the sun to find their way.", "Bal arıları yollarını bulmak için güneşin konumundan yararlanır. (Odak: yön bulma)"],
            ["Honey has been used as a natural remedy for centuries.", "Bal yüzyıllardır doğal bir ilaç olarak kullanılmaktadır. (Yön kayması: konu yakın ama yön bulmayla ilgisi yok)"],
            ["On cloudy days, however, they rely on patterns of light in the sky.", "Ancak bulutlu günlerde gökyüzündeki ışık desenlerinden yararlanırlar. (However var ama odak aynı: uyumlu)"],
            ["Teenagers need more sleep than their school timetable allows.", "Ergenler, okul programlarının izin verdiğinden daha çok uykuya ihtiyaç duyar. (Odak: ergenler)"],
            ["Older adults tend to wake up several times during the night.", "Yaşlı yetişkinler gece boyunca birkaç kez uyanma eğilimindedir. (Grup kayması)"]
          ]
        },
        {
          h: "Çözümlü örnek: iki şüpheli arasında karar",
          body: `**Paragraf:**
(I) Bilingual children often mix two languages within a single sentence.
(II) This habit was long regarded as a sign of confusion.
(III) Recent studies, however, suggest that it requires considerable control over both languages.
(IV) Many schools now offer foreign language lessons from an early age.
(V) Children who mix languages, for example, rarely break the grammar rules of either one.
**1. Odak:** iki dilli çocuklar + dilleri **karıştırma** alışkanlığı.
**2. Zincir:** 'This habit' (II) → (I). 'it' (III) → bu alışkanlık. 'for example' (V) → **kontrol** fikri, yani (III).
**3. Şüpheliler:** (III) 'however' ile yön değiştiriyor, (IV) okullardan söz ediyor.
**4. Çıkarma testi:** (III) çıkarsa (V)'teki örnek dayanaksız kalır. (IV) çıkarsa (III) ile (V) doğrudan birleşir.
Cevap: **(IV)**. 'Language' ve 'early age' kelimeleri uyuyor, ama okul dersi karıştırma alışkanlığıyla ilgili değil.`,
          examples: [
            ["This habit was long regarded as a sign of confusion.", "Bu alışkanlık uzun süre kafa karışıklığının bir belirtisi sayıldı."],
            ["Recent studies suggest that it requires considerable control over both languages.", "Son çalışmalar, bunun iki dile de önemli ölçüde hâkim olmayı gerektirdiğini düşündürüyor."],
            ["Children who mix languages, for example, rarely break the grammar rules of either one.", "Örneğin dilleri karıştıran çocuklar, iki dilin de dil bilgisi kurallarını nadiren bozar."],
            ["Many schools now offer foreign language lessons from an early age.", "Birçok okul artık erken yaştan itibaren yabancı dil dersi veriyor. (Bozan cümle)"]
          ]
        }
      ],
      tips: [
        "Odağı 'konu + yön' olarak iki parçada yaz; bozan cümle genellikle yalnızca ilk parçayı tutar.",
        "İki şüpheli kaldıysa ikisini de sırayla çıkar: çıkınca başka bir cümle dayanaksız kalıyorsa o cümle paragrafa aittir.",
        "for example ve this ile başlayan cümlenin hangi cümleye bağlandığını ok çizerek göster."
      ]
    },
    {
      id: "academic_vocab",
      sections: [
        {
          h: "Aktarma fiilleri: kesinlik derecesi",
          body: `Akademik metin 'said' yerine **tutum gösteren** fiiller kullanır:
**Temkinli:** suggest, imply (düşündürmek, ima etmek); **indicate** biraz daha güçlüdür (göstermek, işaret etmek)
**Savunma:** argue, contend, maintain, assert (savunmak, öne sürmek)
**Kesin:** demonstrate, establish, confirm (göstermek, kanıtlarla ortaya koymak, doğrulamak)
**Kabullenme:** acknowledge, concede (kabul etmek; concede = istemeden kabul etmek)
**Karşı çıkma:** challenge, question, reject, refute (refute = çürütmek)
Tipik hatalar:
• **mention about** ✗ → **mention** sth
• **emphasise on** ✗ → **emphasise** sth, ama **place emphasis on** sth
• **explain me** ✗ → **explain** sth **to** me
• 'maintain' yalnızca 'sürdürmek' değildir: **maintain that** = savunmak.`,
          examples: [
            ["The authors contend that the policy has failed.", "Yazarlar, politikanın başarısız olduğunu savunuyor."],
            ["Some historians maintain that the city was never conquered.", "Bazı tarihçiler kentin hiçbir zaman fethedilmediğini savunur."],
            ["The company finally conceded that its product was unsafe.", "Şirket sonunda ürününün güvenli olmadığını kabul etmek zorunda kaldı."],
            ["Later experiments refuted the original hypothesis.", "Sonraki deneyler ilk hipotezi çürüttü."],
            ["The report emphasises the importance of early diagnosis.", "Rapor, erken tanının önemini vurguluyor."],
            ["The review places particular emphasis on patient safety.", "İnceleme, hasta güvenliğine özel bir vurgu yapıyor."]
          ]
        },
        {
          h: "Karıştırılan akademik fiil çiftleri",
          body: `Türkçe karşılıkları yakın, kullanımları farklıdır:
• **imply** (konuşan ya da veri ima eder) – **infer** (dinleyen ya da okuyan sonuç çıkarır)
• **ensure** sth (garantiye almak) – **assure** sb (birine güvence vermek)
• **prevent** sth (olmasını önlemek) – **avoid** sth (uzak durmak, kaçınmak)
• **comprise** + parçalar – **consist of** + parçalar – **be composed of** + parçalar (hepsi '-den oluşmak'). **consist** edilgen olmaz: 'is consisted of' ✗. **be comprised of** yaygındır ama resmî yazıda bazılarınca yanlış sayılır
• **contribute to** (katkıda bulunmak) – **attribute** sth **to** (bir şeyi ... nedenine bağlamak)
• **lack** sth (fiil, edatsız) – **a lack of** sth (isim)
**Mini soru:** Doctors ---- the outbreak to contaminated water.
contributed / attributed / ensured? Kalıp 'nesne + **to** + neden' ve anlam 'kaynağını ... olarak görmek' → **attributed**. 'Contribute' burada salgına bir şey 'katmak' gibi mantıksız bir anlam verirdi.`,
          examples: [
            ["The figures imply that the economy is slowing down.", "Rakamlar ekonominin yavaşladığını ima ediyor."],
            ["Readers may infer from the figures that the economy is slowing down.", "Okurlar, rakamlardan ekonominin yavaşladığı sonucunu çıkarabilir."],
            ["The minister assured the public that the water was safe.", "Bakan, suyun güvenli olduğu konusunda halka güvence verdi."],
            ["Regular maintenance prevents accidents.", "Düzenli bakım kazaları önler."],
            ["Doctors attributed the outbreak to contaminated water.", "Doktorlar salgını kirlenmiş suya bağladı."],
            ["Many rural hospitals lack basic equipment.", "Pek çok kırsal hastane temel ekipmandan yoksundur."]
          ]
        }
      ],
      tips: [
        "Aktarma fiilini öğrenirken yanına kesinlik derecesini yaz: suggest (düşük), argue (savunma), demonstrate (yüksek).",
        "Fiilin nesnesi insan mı, durum mu? assure insanı, ensure durumu alır.",
        "consist of ve lack edilgen kullanılmaz; seçenekte is consisted of görürsen hemen ele."
      ]
    },
    {
      id: "phrasal",
      sections: [
        {
          h: "Ayrılan ve ayrılmayan fiiller",
          body: `**Ayrılabilen:** nesne araya girebilir: carry out **the plan** / carry **the plan** out
Nesne **zamirse** araya girmek zorundadır: carry **it** out ✓ – carry out **it** ✗
**Ayrılmayan:** nesne hep sonda kalır: look into **it** ✓ – look **it** into ✗ (look into, cope with, account for, get over)
**Nesne almayan:** break down (bozulmak), come about (meydana gelmek), turn up (çıkagelmek) → bu anlamlarda edilgen yapılmaz.
**Edilgende parçacık kalır:** The test was **carried out**. Parçacığı düşüren seçenek yanlıştır.
**İsme dönüşenler** (sırası değişebilir!):
• break down → a **breakdown** (arıza, çöküş)
• break out → an **outbreak** (salgın, patlak verme)
• set back → a **setback** (aksilik)
• come out → an **outcome** (sonuç)
• draw back → a **drawback** (sakınca) — isim, fiilden farklı bir anlam kazanmıştır`,
          examples: [
            ["The plan was risky, but the engineers carried it out successfully.", "Plan riskliydi ama mühendisler onu başarıyla uyguladı."],
            ["The complaint is serious, and the authorities are looking into it.", "Şikâyet ciddi ve yetkililer onu araştırıyor."],
            ["All possible causes were ruled out one by one.", "Olası bütün nedenler tek tek elendi."],
            ["The loss of the satellite was a major setback for the programme.", "Uydunun kaybı program için büyük bir aksilikti."],
            ["The outcome of the trial surprised even the researchers.", "Denemenin sonucu araştırmacıları bile şaşırttı."],
            ["An outbreak of measles was reported in two schools.", "İki okulda kızamık salgını bildirildi."]
          ]
        },
        {
          h: "Bir fiil, dört parçacık: break ve çözümlü örnek",
          body: `**break down**: bozulmak; (görüşme) çıkmaza girmek; parçalara ayırmak
**break out**: (savaş, yangın, hastalık) aniden başlamak
**break up**: dağılmak, parçalanmak; ayrılmak
**break into**: zorla girmek
**Soru:** Negotiations between the two companies ---- when neither side agreed to lower its demands.
Seçenekler: broke out · set up · broke down · brought about · broke into
**1. Nesne var mı?** Boşluktan hemen sonra 'when' geliyor, nesne yok. Nesne isteyen **set up**, **brought about** ve **broke into** elenir.
**2. Anlam:** 'Hiçbir taraf talebini düşürmedi' → görüşmeler **başarısız** oldu. **broke out** 'patlak verdi' demektir; bir olayın bitişini değil, genellikle olumsuz bir olayın **başlangıcını** anlatır.
Cevap: **broke down**.
Ders: Önce **nesne testi**, sonra anlam.`,
          examples: [
            ["Negotiations between the two companies broke down when neither side agreed to lower its demands.", "İki taraf da taleplerini düşürmeyi kabul etmeyince şirketler arasındaki görüşmeler çıkmaza girdi."],
            ["A fire broke out in the laboratory shortly after midnight.", "Gece yarısından kısa süre sonra laboratuvarda yangın çıktı."],
            ["The sea ice began to break up earlier than usual.", "Deniz buzu her zamankinden erken parçalanmaya başladı."],
            ["Enzymes break down food into smaller molecules.", "Enzimler besinleri daha küçük moleküllere ayırır."],
            ["Hackers broke into the bank's computer system.", "Bilgisayar korsanları bankanın bilgisayar sistemine sızdı."]
          ]
        }
      ],
      tips: [
        "Boşluktan sonra nesne yoksa nesne isteyen phrasal verb'leri hemen ele.",
        "Zamir nesne varsa yerini kontrol et: carry it out, ama look into it.",
        "'Patlak vermek' anlamındaki break out genellikle savaş, yangın, salgın, kavga gibi istenmeyen olaylarla kullanılır."
      ]
    },
    {
      id: "collocations",
      sections: [
        {
          h: "İsmin edatı: in mi, of mu, to mu?",
          body: `Türkçedeki '-in' eki hep **of** ile karşılanmaz. İsmin kendi edatını öğren:
**Değişim isimleri** (increase, rise, decrease, fall, change)
• **in** → değişen şey: an increase **in** prices
• **of** → miktar: an increase **of** 5%. 'Yerine başkası gelme' anlamındaki **a change of** government / plan bu kuralın dışındadır.
• fiille **by** → fark: prices increased **by** 5%
**Neden isimleri**: the **cause of** the fire – the **reason for** the delay. Ama 'gerekçe, sebep' anlamında **cause for** concern (endişe sebebi) denir.
**Zarar ve etki**: **damage to** the lungs – an **influence on** behaviour
**İhtiyaç ve eksiklik**: a **need for** reform – a **lack of** sleep
**Seçenek ve ilişki**: an **alternative to** plastic – a **link between** A **and** B
Tipik hatalar: 'increase **of** prices' ✗, 'the reason **of** the delay' ✗, 'damage **of** the lungs' ✗ (zarar gören şey için **to** gerekir).`,
          examples: [
            ["The country has seen a dramatic increase in food prices.", "Ülkede gıda fiyatlarında çarpıcı bir artış yaşandı."],
            ["An increase of 3% was recorded in the first quarter.", "İlk çeyrekte %3'lük bir artış kaydedildi."],
            ["The reason for the delay has not been explained.", "Gecikmenin nedeni açıklanmadı."],
            ["The cause of the fire is still under investigation.", "Yangının nedeni hâlâ araştırılıyor."],
            ["Smoking causes serious damage to the lungs.", "Sigara akciğerlere ciddi zarar verir."],
            ["Researchers found a link between air pollution and heart disease.", "Araştırmacılar hava kirliliği ile kalp hastalığı arasında bir bağlantı buldu."]
          ]
        },
        {
          h: "Zarf + sıfat / V3 eşdizimleri ve çözümlü örnek",
          body: `Bu zarflar her sıfatla ya da V3 ile kullanılmaz:
• **heavily** dependent / polluted / criticised
• **severely** damaged / injured / limited
• **strongly** opposed / influenced / recommended
• **densely** populated · **sparsely** populated
• **poorly** understood / paid / designed
• **closely** monitored / linked · **readily** available
**Soru:** Although the disease was first described in 1906, its causes are still ---- understood.
Seçenekler: bitterly · densely · poorly · strictly · heavily
**1. Yön:** 'Although' + 'still' → uzun zaman geçmiş **ama** bilgi hâlâ az.
**2. Eşdizim:** bitterly cold, densely populated, strictly forbidden, heavily polluted. Hiçbiri 'understood' ile kullanılmaz.
Cevap: **poorly understood** = yeterince anlaşılmamış.`,
          examples: [
            ["Although the disease was first described in 1906, its causes are still poorly understood.", "Hastalık ilk kez 1906'da tanımlanmış olsa da nedenleri hâlâ yeterince anlaşılmamıştır."],
            ["The region is heavily dependent on tourism.", "Bölge büyük ölçüde turizme bağımlıdır."],
            ["The old bridge was severely damaged in the storm.", "Eski köprü fırtınada ağır hasar gördü."],
            ["Bangladesh is one of the most densely populated countries in the world.", "Bangladeş dünyanın nüfus yoğunluğu en yüksek ülkelerinden biridir."],
            ["The patients were closely monitored for two weeks.", "Hastalar iki hafta boyunca yakından izlendi."],
            ["Most residents were strongly opposed to the airport project.", "Bölge sakinlerinin çoğu havaalanı projesine şiddetle karşıydı."]
          ]
        }
      ],
      tips: [
        "Artış ve azalış isimlerinde in değişen şeyi, of miktarı gösterir; fiilden sonra miktar by ile gelir.",
        "the cause of the fire ama the reason for the delay: iki kelimenin edatını birlikte ezberle.",
        "Zarf sorusunda her seçeneğin en bilinen eşini söyle (densely populated gibi); boşluktaki eşi tutmayan elenir."
      ]
    },
    {
      id: "syn_ant",
      sections: [
        {
          h: "Olumlu, olumsuz, nötr: kelimenin tonu",
          body: `Aynı temel anlamı taşıyan kelimelerin **tonu** farklı olabilir:
• ünlü: **renowned** (+, saygın) – **well-known** (nötr) – **notorious** (–, kötü şöhretli)
• kararlı: **determined** (+) – **stubborn** (–, inatçı)
• kendine güvenen: **confident** (+) – **arrogant** (–, kibirli)
• sonuç: **result / outcome** (nötr) – **consequence** (çoğunlukla olumsuz)
• neden olmak: **bring about** (nötr) – **cause** (çoğunlukla olumsuz şeylerle)
• ucuz: **inexpensive** (nötr) – **cheap** (kalitesiz anlamı taşıyabilir)
Tipik hata: **notorious** kelimesini yalnızca 'ünlü' diye ezberlemek. Cümlede ödül, övgü ya da başarı varsa genellikle uymaz.
YDS'de kullanımı: önce cümlenin tonunu belirle, sonra **tonu uymayan eş anlamlıyı** ele.`,
          examples: [
            ["The university is renowned for its medical school.", "Üniversite, tıp fakültesiyle ün kazanmış saygın bir kurumdur."],
            ["The river is notorious for its sudden floods.", "Nehir ani taşkınlarıyla kötü bir üne sahiptir."],
            ["She was determined to finish the experiment on time.", "Deneyi zamanında bitirmeye kararlıydı."],
            ["His stubborn refusal to accept the evidence damaged his career.", "Kanıtı kabul etmeyi inatla reddetmesi kariyerine zarar verdi."],
            ["The spill had disastrous consequences for the fishing industry.", "Sızıntının balıkçılık sektörü için feci sonuçları oldu."]
          ]
        },
        {
          h: "Çözümlü örnek: zıtlık ekseni kur",
          body: `**Soru:** Whereas the original law was remarkably lenient towards polluters, the amended version is far more ----.
Seçenekler: tolerant · stringent · generous · obscure · outdated
**1. Sinyal:** **Whereas** → iki yarı zıt olmalı.
**2. Ekseni bul:** Zıtlık 'yasa' hakkında ama hangi yönüyle? **lenient** (hoşgörülü, yumuşak) → eksen **sertlik derecesi**.
**3. Aynı yöndekileri ele:** **tolerant** ve **generous** lenient ile yakın anlamlı. ✗
**4. Eksen dışındakileri ele:** **obscure** (anlaşılması güç) ve **outdated** (eskimiş) olumsuzdur, ama sertlikle ilgisi yoktur. ✗
Cevap: **stringent** (katı, sıkı) = strict = rigorous.
Tipik hata: 'zıt' deyince **herhangi bir olumsuz kelimeyi** seçmek. Zıt anlam **aynı eksende** olmalıdır: lenient ↔ stringent, clear ↔ obscure, modern ↔ outdated.`,
          examples: [
            ["Whereas the original law was remarkably lenient towards polluters, the amended version is far more stringent.", "İlk yasa çevreyi kirletenlere karşı dikkat çekici ölçüde hoşgörülüyken değiştirilmiş hâli çok daha katıdır."],
            ["While the introduction is clear, the final chapter is rather obscure.", "Giriş bölümü açık olsa da son bölüm oldukça anlaşılmazdır."],
            ["Unlike the modern equipment in the new wing, the devices in the old wing are outdated.", "Yeni kanattaki modern ekipmanın aksine eski kanattaki cihazlar eskimiştir."],
            ["The first round of tests was superficial, but the second was thorough.", "Testlerin ilk aşaması yüzeyseldi ama ikincisi kapsamlıydı."]
          ]
        }
      ],
      tips: [
        "Kelime kartına + / – / nötr işareti koy; eş anlamlılar arasında seçim yaptıran çoğu zaman tondur.",
        "Zıt anlam ararken önce ekseni adlandır (sertlik, açıklık, süre, miktar); eksen dışı olumsuz kelime çeldiricidir.",
        "lenient ↔ stringent, superficial ↔ thorough, clear ↔ obscure çiftlerini listene ekle."
      ]
    },
    {
      id: "word_formation",
      sections: [
        {
          h: "-ly tuzakları: hard ile hardly aynı değil",
          body: `Bazı zarflar iki biçimlidir ve anlamları farklıdır:
• **hard** (çok, sıkı) – **hardly** (neredeyse hiç; güçlükle)
• **late** (geç) – **lately** (son zamanlarda)
• **near** (yakında) – **nearly** (neredeyse)
• **high** (yükseğe) – **highly** (son derece)
• **close** (yakına) – **closely** (dikkatle, yakından)
• **short** (birden: stop short = birden durmak) – **shortly** (kısa süre sonra)
**-ly ile biten ama sıfat olanlar:** costly (pahalı), timely (yerinde, zamanında), likely (olası), deadly (ölümcül), orderly (düzenli), elderly (yaşlı)
Bunlar isim niteler: a **timely** warning. (**likely** zarf da olabilir: It will very **likely** fail.)
Tipik hata: 'He worked **hardly**' ✗ 'Çok çalıştı' demek için **worked hard** gerekir.
**fast** hem sıfat hem zarftır; 'fastly' diye bir kelime yoktur.`,
          examples: [
            ["The team worked hard to meet the deadline.", "Ekip son teslim tarihine yetişmek için sıkı çalıştı."],
            ["There is hardly any water left in the reservoir.", "Baraj gölünde neredeyse hiç su kalmamış."],
            ["Nearly half of the samples were contaminated.", "Örneklerin neredeyse yarısı kirlenmişti."],
            ["A timely warning saved hundreds of lives.", "Zamanında yapılan bir uyarı yüzlerce hayat kurtardı."],
            ["The error turned out to be extremely costly.", "Hatanın son derece pahalıya patladığı ortaya çıktı."],
            ["The disease has become less common lately.", "Hastalık son zamanlarda daha seyrek görülür oldu."]
          ]
        },
        {
          h: "Aynı kök, farklı sıfat ve çözümlü örnek",
          body: `Sözcük türünü bulmak bazen yetmez; aynı kökten **iki sıfat ya da iki isim** çıkabilir:
• **reliable** (güvenilir) – **reliant on** (bağımlı)
• **reliability** (güvenilirlik) – **reliance on** (bağımlılık)
• **respectful** (saygılı) – **respectable** (saygın) – **respective** (her birinin kendi)
• **interesting** (ilgi uyandıran) – **interested** (ilgi duyan)
• **confusing** (kafa karıştıran) – **confused** (kafası karışık)
**Soru:** Critics question the ---- of the data because the sample was too small.
Seçenekler: reliable · reliance · reliability · reliably · rely
**1. Tür:** the + ---- + of → **isim**. reliable, reliably ve rely elenir.
**2. İki isim kaldı.** **reliance** 'bağımlılık'tır ve **on** ister. Örneklem küçükse sorgulanan şey verinin **güvenilirliğidir**.
Cevap: **reliability**.`,
          examples: [
            ["Critics question the reliability of the data because the sample was too small.", "Örneklem çok küçük olduğu için eleştirenler verilerin güvenilirliğini sorguluyor."],
            ["The island is heavily reliant on imported fuel.", "Ada, ithal yakıta büyük ölçüde bağımlıdır."],
            ["The two scientists returned to their respective countries.", "İki bilim insanı kendi ülkelerine döndü."],
            ["The instructions were so confusing that many users gave up.", "Talimatlar o kadar kafa karıştırıcıydı ki birçok kullanıcı vazgeçti."],
            ["Many users were confused by the instructions.", "Birçok kullanıcının kafası talimatlar yüzünden karıştı."]
          ]
        }
      ],
      tips: [
        "-ly gördüğünde otomatik olarak zarf deme: costly, timely, deadly, orderly sıfattır.",
        "Duyguyu uyandıran şey -ing, duyguyu yaşayan kişi -ed alır: a confusing text, confused readers.",
        "Aynı türden iki seçenek kaldığında edata bak: reliance on, reliability of."
      ]
    },
    {
      id: "context_meaning",
      sections: [
        {
          h: "Yazılışı aynı, türü farklı kelimeler",
          body: `Kelimenin türü değişince anlamı da değişebilir. Türü **komşu kelimeler** gösterir:
• **novel**: roman (isim) – yeni, alışılmadık (sıfat)
• **object**: nesne (isim) – **object to** itiraz etmek (fiil)
• **conduct**: davranış (isim) – yürütmek; (ısı, elektrik) iletmek (fiil)
• **minute**: dakika (isim) – çok küçük (sıfat)
• **state**: devlet; durum (isim) – belirtmek (fiil)
• **bear**: ayı (isim) – taşımak, katlanmak (fiil)
• **mean**: ortalama (isim, sıfat) – anlamına gelmek (fiil); **means**: araç, yol
• **content**: içerik (isim) – hoşnut (sıfat)
Hızlı test (çoğu zaman işe yarar): önünde the / a, arkasında fiil → **isim**. İsimden önce, a / the'dan sonra → **sıfat**. Özneden sonra, nesneden önce → **fiil**.
Tipik hata: 'a novel approach' ifadesini 'roman yaklaşımı' diye anlamak.`,
          examples: [
            ["The engineers proposed a novel approach to storing energy.", "Mühendisler enerji depolamaya yeni bir yaklaşım önerdi."],
            ["Local residents objected to the construction of the dam.", "Yöre sakinleri barajın yapımına itiraz etti."],
            ["Copper conducts electricity better than iron.", "Bakır, elektriği demirden daha iyi iletir."],
            ["Minute particles of plastic were found in the drinking water.", "İçme suyunda çok küçük plastik parçacıklar bulundu."],
            ["The report states that the building was unsafe.", "Rapor, binanın güvenli olmadığını belirtiyor."],
            ["Radio was once the main means of communication at sea.", "Telsiz, bir zamanlar denizdeki başlıca iletişim aracıydı."]
          ]
        },
        {
          h: "Bilinmeyen kelimeyi çözmek: dört ipucu türü",
          body: `**1. Tanım:** or, that is, known as, iki çizgi arası → kelime hemen açıklanır.
**2. Örnek:** such as, including → örneklerden genel anlama git.
**3. Zıtlık:** but, unlike, once ... now → bildiğin tarafın tersini al.
**4. Neden-sonuç:** so ... that, because, iki nokta (:) → sonuçtan anlamı çıkar.
**Çözümlü örnek:** The once busy port had become **moribund**: no ships docked there, most warehouses were empty, and the last shipping office was about to close.
Soru: 'moribund' is closest in meaning to ----.
Seçenekler: crowded · heavily guarded · close to its end · recently built · badly polluted
**Zıtlık:** 'once busy' → artık canlı değil. **crowded** elenir.
**Açıklama (:):** gemi yok, depolar boş, son ofis kapanıyor → liman **son günlerini** yaşıyor.
Güvenlik, yapım tarihi ve kirlilik hakkında **hiç kanıt yok**. Kalan üç çeldirici elenir.
Cevap: **close to its end** (can çekişen).`,
          examples: [
            ["The once busy port had become moribund: no ships docked there and most warehouses were empty.", "Bir zamanların işlek limanı can çekişir hâle gelmişti: oraya hiç gemi yanaşmıyordu ve depoların çoğu boştu."],
            ["Many of these animals are nocturnal, that is, active at night.", "Bu hayvanların çoğu gececildir, yani geceleri etkindir."],
            ["Cereals such as wheat, barley and rye were the staple food of the region.", "Buğday, arpa ve çavdar gibi tahıllar bölgenin temel gıdasıydı."],
            ["Unlike his talkative brother, the inventor was a taciturn man.", "Konuşkan kardeşinin aksine mucit, az konuşan bir adamdı."],
            ["The rock is so brittle that it breaks at the slightest touch.", "Kaya o kadar kırılgandır ki en hafif dokunuşta kırılır."]
          ]
        }
      ],
      tips: [
        "means, minute, object, novel, content gibi kelimeleri kartına iki türüyle birlikte yaz: minute (isim) dakika, minute (sıfat) çok küçük.",
        "İki nokta (:) ve that is çoğu zaman bilinmeyen kelimenin açıklamasını verir; oradan başla.",
        "Yakın anlam sorusunda her seçenek için cümlede kanıt ara; kanıtı olmayan seçenek mantıklı görünse de elenir."
      ]
    }
  ]);
})(window.YDS_DATA);
