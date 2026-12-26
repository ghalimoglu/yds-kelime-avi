// Ders derinleştirme: bağlaçlar, edatlar, gerund/infinitive, participle, zamir-miktar, karşılaştırma, paralellik
window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.more = (D.more || []).concat([

    /* ==================== CONJUNCTIONS ==================== */
    {
      id: "conjunctions",
      sections: [
        {
          h: "Sebep, açıklama, gerekçe, kaçınma: given that, in that, on the grounds that, lest",
          body: `**given that / seeing that** + cümle: … olduğu göz önüne alınırsa, madem ki.
**given** + isim: … göz önüne alındığında (given **the risks**).
**in that** + cümle: şu bakımdan ki. Sebepten çok, önceki yargının **hangi yönden** doğru olduğunu açıklar.
**on the grounds that** + cümle / **on the grounds of** + isim: … gerekçesiyle. Karar, ret ve itiraz cümlelerinde sık geçer.
**lest** + özne + **(should) V1**: … -mesin diye. Zaten olumsuzdur; ardından 'not' gelmez.
Ayırma sorusu: Boşluktan sonraki kısım bir **gerekçe** mi, bir **açıklama** mı, yoksa **kaçınılan** bir sonuç mu?`,
          examples: [
            ["Given that the region receives little rain, the choice of crop is crucial.", "Bölgenin az yağış aldığı göz önüne alınırsa ürün seçimi çok önemlidir."],
            ["Given the limited budget, the results are impressive.", "Kısıtlı bütçe göz önüne alındığında sonuçlar etkileyici."],
            ["The two languages are similar in that both place the verb at the end of the sentence.", "İki dil, her ikisinin de fiili cümlenin sonuna koyması bakımından benzerdir."],
            ["The proposal was rejected on the grounds that it would harm local wildlife.", "Öneri, yerel yaban hayatına zarar vereceği gerekçesiyle reddedildi."],
            ["The manuscripts are kept in dim light lest the ink fade.", "Mürekkep solmasın diye el yazmaları loş ışıkta saklanıyor."]
          ]
        },
        {
          h: "Karışan geçiş ifadeleri: on the contrary, by contrast, instead, otherwise",
          body: `**on the contrary**: tam tersine. Önceki yargıyı **reddeder ve düzeltir**; önünde çoğu zaman olumsuz bir cümle vardır.
**by contrast / in contrast**: buna karşılık. **İki farklı şeyi** karşılaştırır, hiçbirini reddetmez.
**on the other hand**: öte yandan. Aynı konunun **öbür yönünü** gösterir.
**instead**: bunun yerine. Yapılmayan işin yerine **yapılanı** söyler.
**otherwise**: aksi takdirde. Önceki öneri yerine gelmezse ne olacağını söyler; ardından çoğu zaman **may, will, would** gelir.
**albeit**: … olsa da. Bugünkü kullanımda genellikle tam cümle değil, **sıfat, zarf ya da kısa öbek** alır: albeit slowly. Geçiş zarfı değil, bağlaçtır.`,
          examples: [
            ["The reform did not reduce inequality; on the contrary, it widened the gap.", "Reform eşitsizliği azaltmadı; tam tersine uçurumu büyüttü."],
            ["Coastal towns are thriving; by contrast, inland villages are losing population.", "Kıyı kentleri gelişiyor; buna karşılık iç kesimlerdeki köyler nüfus kaybediyor."],
            ["The researchers did not rely on surveys; instead, they observed behaviour directly.", "Araştırmacılar anketlere dayanmadı; bunun yerine davranışı doğrudan gözlemledi."],
            ["The samples must be kept cold; otherwise, the proteins will break down.", "Numuneler soğuk tutulmalıdır; aksi takdirde proteinler parçalanır."],
            ["The economy is recovering, albeit slowly.", "Ekonomi, yavaş da olsa toparlanıyor."]
          ]
        },
        {
          h: "Türkçe düşünmekten doğan bağlaç hataları",
          body: `**1.** Although … , **but** … ✗ → İki cümleye **tek bağlaç** yeter. Although varsa 'but' silinir.
**2.** despite **of** ✗ → **despite** ya da **in spite of**.
**3.** because of **it was late** ✗ → because of **the delay** / because **it was late**.
**4.** The test failed, **therefore** it was repeated ✗ → Virgül iki cümleyi bağlamaya yetmez: **; therefore,** ya da **, so**.
**5.** unless you **don't** … ✗ → unless 'if … not' demektir, olumsuzluk içindedir: **unless you register** (kaydolmazsan). Anlam gerçekten olumsuz koşul istiyorsa not gelebilir: unless you **do not mind** the noise.
**6.** **even if** / **even though** karışması: **even though** gerçek bir durumu (-dığı hâlde), **even if** varsayımı ya da olasılığı (-se bile) anlatır. **even** tek başına cümle bağlamaz.`,
          examples: [
            ["Although the sample was small, the findings attracted wide attention.", "Örneklem küçük olmasına rağmen bulgular geniş ilgi gördü."],
            ["Even though the bridge had been inspected, it collapsed.", "Köprü denetlenmiş olduğu hâlde çöktü."],
            ["Even if emissions stopped today, sea levels would continue to rise.", "Emisyonlar bugün dursa bile deniz seviyeleri yükselmeye devam eder."],
            ["The first test failed, so the procedure was repeated.", "İlk test başarısız oldu, bu yüzden işlem tekrarlandı."],
            ["Access will be denied unless users confirm their identity.", "Kullanıcılar kimliklerini doğrulamadıkça erişim reddedilecektir."]
          ]
        },
        {
          h: "Çözümlü örnek: noktalı virgülden sonraki boşluk",
          body: `**Soru:** The new alloy is much lighter than steel; ----, it is far too expensive to be used in mass production.
**Seçenekler:** nevertheless / consequently / whereas / on the contrary / despite
**1. adım – Yapı:** Boşluğun önünde noktalı virgül, ardında virgül ve tam cümle var. Buraya **geçiş zarfı** gerekir.
**2. adım – Yapıdan ele:** **despite** isim öbeği ister; **whereas** iki cümleyi doğrudan bağlar, ardına virgül almaz. İkisi de elenir.
**3. adım – Anlam:** Hafif olması **olumlu**, çok pahalı olması **olumsuz**. İlişki zıtlıktır; sonuç bildiren **consequently** elenir.
**4. adım – İnce ayrım:** **on the contrary** ilk yargıyı reddeder. Oysa alaşım gerçekten hafiftir, reddedilen bir şey yoktur; elenir.
**Cevap: nevertheless.** İlk yargı doğru kalır, beklenmeyen bir yön eklenir.`,
          examples: [
            ["The new alloy is much lighter than steel; nevertheless, it is far too expensive to be used in mass production.", "Yeni alaşım çelikten çok daha hafiftir; yine de seri üretimde kullanılamayacak kadar pahalıdır."],
            ["The new alloy is much lighter than steel; consequently, aircraft built with it use less fuel.", "Yeni alaşım çelikten çok daha hafiftir; dolayısıyla onunla üretilen uçaklar daha az yakıt harcar."],
            ["The new alloy is not heavier than steel; on the contrary, it weighs about half as much.", "Yeni alaşım çelikten ağır değildir; tam tersine, ağırlığı çeliğin yaklaşık yarısı kadardır."],
            ["The new alloy is light, whereas steel is heavy but inexpensive.", "Yeni alaşım hafiftir, oysa çelik ağır ama ucuzdur."]
          ]
        }
      ],
      tips: [
        "Noktalama ipucudur: '; ---- ,' arasına geçiş zarfı (however, therefore, otherwise) gelir; although, whereas, because gelmez.",
        "Sıfat + as + özne + be kalıbı zıtlık bildirir: Complex as it is, the theory is widely used (Karmaşık olmasına rağmen kuram yaygın olarak kullanılıyor).",
        "However + sıfat/zarf + özne + fiil 'ne kadar … olursa olsun' demektir: However careful they are, errors occur. Bu 'however' geçiş zarfı değildir, ardından hemen virgül gelmez.",
        "Boşluğa seçeneği koymadan önce iki cümleyi '+' ve '-' diye işaretle: işaretler farklıysa önce zıtlık, aynıysa ekleme ya da sonuç ara. Bu bir ön elemedir: olumsuz bir neden olumlu bir sonuç da doğurabilir, kararı anlam verir."
      ]
    },

    /* ==================== PREPOSITIONS ==================== */
    {
      id: "prepositions",
      sections: [
        {
          h: "Zaman edatları: by / until, during / for, within / over",
          body: `**by** + zaman: en geç o ana kadar **tamamlanır** (son tarih). **until** + zaman: o ana kadar **sürer**.
Türkçede ikisi de '-e kadar' olduğu için karışır. Sor: Eylem **bir kez bitiyor** mu (by), **devam ediyor** mu (until)?
**not … until**: ancak … -ince/-de. Olumsuz cümlede kısa süreli eylemler de until alır: The results **did not arrive until** Friday (Sonuçlar ancak cuma günü geldi).
**during** + olay/dönem adı: **ne zaman?** (during the war). **for** + süre: **ne kadar?** (for six years).
**within** + süre: bu süre dolmadan, … içinde. **in** + süre: … sonra ya da … sürede (in two hours).
**over** + dönem: … boyunca, zaman içinde yayılan değişim (over the past decade).
**throughout** + dönem: başından sonuna kadar. **since** + başlangıç noktası: -den beri.`,
          examples: [
            ["All applications must be submitted by 15 May.", "Tüm başvurular en geç 15 Mayıs'a kadar yapılmalıdır."],
            ["The museum will remain closed until the end of June.", "Müze haziran sonuna kadar kapalı kalacak."],
            ["Many paintings were hidden during the war.", "Savaş sırasında birçok tablo saklandı."],
            ["The volcano had been silent for six centuries.", "Yanardağ altı yüzyıldır sessizdi."],
            ["The wound should be treated within six hours.", "Yaraya altı saat içinde müdahale edilmelidir."],
            ["The population has doubled over the past thirty years.", "Nüfus son otuz yılda iki katına çıktı."]
          ]
        },
        {
          h: "Aynı kelime, farklı edat, farklı anlam",
          body: `**concerned about**: -den endişeli / **concerned with**: ile ilgili, konusu … olan.
**differ from**: -den farklı olmak / **differ in**: … bakımından farklılaşmak.
**consist of**: -den oluşmak / **consist in**: temeli, özü -de yatmak (resmî).
**familiar with** + konu: -i bilen, -e aşina / **familiar to** + kişi: -e tanıdık gelen.
**agree with** + kişi/görüş, **agree to** + öneri (razı olmak), **agree on** + ortak karar.
**increase in** + artan şey / **increase of** + miktar / fiil olarak **increase by** + miktar (kadar), **increase to** + varılan düzey (-e).
**responsible for** + iş / **responsible to** + kişi, kurum (hesap verilen makam).`,
          examples: [
            ["Doctors are concerned about the rapid spread of the infection.", "Doktorlar enfeksiyonun hızla yayılmasından endişeli."],
            ["The second chapter is concerned with the origins of writing.", "İkinci bölüm yazının kökenlerini konu alıyor."],
            ["Both sides agreed to the proposal but could not agree on a date.", "İki taraf da öneriyi kabul etti ancak bir tarih üzerinde anlaşamadı."],
            ["Energy use rose by 20 per cent between the two surveys.", "Enerji kullanımı iki araştırma arasında yüzde 20 arttı."],
            ["The unemployment rate fell to 6 per cent last year.", "İşsizlik oranı geçen yıl yüzde 6'ya düştü."],
            ["The symptoms are familiar to most doctors.", "Belirtiler çoğu doktora tanıdık gelir."]
          ]
        },
        {
          h: "Türkçe ekin aldattığı yerler: edat var mı, yok mu?",
          body: `**Edat ALMAYAN fiiller** (Türkçesi -e, -den, ile, hakkında dedirtir):
discuss (about ✗) → **discuss the issue**; reach (to ✗) → **reach a conclusion**; affect (on ✗) → **affect health**; approach (to ✗) → **approach the problem**; enter (to ✗) → **enter the cell**; lack (of ✗) → **lack evidence**; resemble (to ✗) → **resemble a wave**.
İstisna: enter 'anlaşma, görüşme başlatmak' anlamında **into** alır: **enter into an agreement**.
**Aynı kökün ismi edat alır:** a discussion **about/of**, an effect **on**, an approach **to**, a lack **of**, a resemblance **to**.
**Edatıyla birlikte ezberlenecek fiiller:** **suffer from** (-den muzdarip olmak, hastalık), **participate in** (-e katılmak), **succeed in** (-de başarılı olmak), **insist on** (-de ısrar etmek), **interfere with** (-i olumsuz etkilemek, bozmak; **interfere in**: -e karışmak), **rob sb of sth** (birinden bir şeyi çalmak).`,
          examples: [
            ["The committee discussed the ethical aspects of the trial.", "Komite, deneyin etik yönlerini tartıştı."],
            ["Lack of sleep affects memory, and its effect on mood is even greater.", "Uykusuzluk belleği etkiler; ruh hâli üzerindeki etkisi ise daha da büyüktür."],
            ["Many rural schools lack basic laboratory equipment.", "Birçok kırsal okul temel laboratuvar donanımından yoksundur."],
            ["Over 3,000 adults participated in the survey.", "Ankete 3.000'den fazla yetişkin katıldı."],
            ["The team succeeded in isolating the protein.", "Ekip proteini izole etmeyi başardı."],
            ["Bright light in the evening can interfere with sleep.", "Akşamları parlak ışık uykuyu bozabilir."]
          ]
        },
        {
          h: "Çözümlü örnek: cümle başındaki çok kelimeli edat",
          body: `**Soru:** ---- reliable written records, archaeologists have to base their conclusions on the objects found at the site.
**Seçenekler:** In the absence of / In accordance with / On behalf of / In response to / At the expense of
**1. adım – Yapı:** Hepsi isim öbeği alır; yapı elemez, **anlam** eler.
**2. adım – İpucu:** 'have to base … on the objects' (eldeki nesnelere dayanmak **zorundalar**). Neden zorundalar? Çünkü yazılı kayıt **yok**.
**3. adım – Ele:** **In accordance with** (-e uygun olarak) kayıtların var olduğunu söyler, zorunlulukla çelişir. **On behalf of** (adına) kişi ya da kurum ister. **In response to** (-e karşılık) bir çağrı ya da olay ister. **At the expense of** (pahasına) kaybedilen bir değer ister.
**Cevap: In the absence of** (-in yokluğunda).
**Aynı aileden öğren:** **in the event of** (olması durumunda), **in the wake of** (hemen ardından, sonucunda), **with the exception of** (hariç), **in exchange for** (karşılığında), **irrespective of** (-e bakmaksızın).`,
          examples: [
            ["In the absence of reliable written records, archaeologists have to base their conclusions on the objects found at the site.", "Güvenilir yazılı kayıtların yokluğunda arkeologlar, sonuçlarını alanda bulunan nesnelere dayandırmak zorundadır."],
            ["In accordance with the new law, all food labels must list allergens.", "Yeni yasaya uygun olarak tüm gıda etiketleri alerjenleri belirtmelidir."],
            ["The factory increased production at the expense of quality.", "Fabrika, kalite pahasına üretimi artırdı."],
            ["In the event of a power failure, the backup system starts automatically.", "Elektrik kesintisi durumunda yedek sistem otomatik olarak devreye girer."],
            ["Building codes were tightened in the wake of the earthquake.", "Depremin ardından yapı yönetmelikleri sıkılaştırıldı."]
          ]
        }
      ],
      tips: [
        "-e kadar çevirisine güvenme: submit, finish, complete gibi tek seferde biten eylemler by; remain, stay, last, continue gibi süren eylemler until ister. Cümle olumsuzsa (did not … ----) until'i de düşün.",
        "approach, lack, influence hem isim hem fiildir: isimken edat alır (a lack of funds), fiilken almaz (they lack funds). Boşluğun önündeki kelimenin türünü önce belirle.",
        "Sayılardan önce by değişim miktarını, to varılan düzeyi gösterir: rose by 5 per cent (yüzde 5 arttı), rose to 5 per cent (yüzde 5'e çıktı).",
        "Çok kelimeli edat sorusunda ana cümlede have to, must, was forced to gibi zorunluluk görürsen zorunluluğun kaynağını ara: bir eksiklik mi (in the absence of), bir neden mi (owing to), bir kural mı (in accordance with)?"
      ]
    },

    /* ==================== GERUND / INFINITIVE ==================== */
    {
      id: "gerund_inf",
      sections: [
        {
          h: "Fiil + nesne + (to) V: enable, make, let, help, prevent",
          body: `**Nesne + to V:** **enable, allow, permit, encourage, cause, force, require, persuade, advise, expect** + nesne + **to V**.
**Nesne + yalın V:** **make, let, have** + nesne + **V1**.
**help** + nesne + **V1 ya da to V**.
**Nesne + from + V-ing:** **prevent, stop, discourage, prohibit** + nesne + **from V-ing**. (keep sb **from** V-ing: engellemek; keep sb **V-ing**: sürekli … -tirmek)
prevent ve stop'tan sonra İngiliz İngilizcesinde from düşebilir; sınavda from'lu biçim güvenlidir. keep'te from düşmez, anlam değişir.
**Edilgende değişim:** make edilgen olunca **to** geri gelir: They **were made to wait**. let bu kalıpta edilgen yapılmaz; yerine **be allowed to** kullanılır.
**Nesnesiz kullanım:** allow, permit, advise, recommend nesne almazsa **V-ing** alır: The rules do not **allow smoking**. / The rules do not allow **visitors to smoke**.`,
          examples: [
            ["The new lens enables astronomers to observe very faint galaxies.", "Yeni mercek, gökbilimcilerin çok sönük gök adaları gözlemlemesini sağlıyor."],
            ["High stress levels make people act less rationally.", "Yüksek stres düzeyleri insanların daha az mantıklı davranmasına yol açar."],
            ["The workers were made to sign a new contract.", "İşçilere yeni bir sözleşme zorla imzalatıldı."],
            ["The coating prevents moisture from reaching the metal.", "Kaplama, nemin metale ulaşmasını önler."],
            ["The regulations do not allow using mobile phones during the exam.", "Yönetmelik, sınav sırasında cep telefonu kullanılmasına izin vermez."]
          ]
        },
        {
          h: "Edilgen ve geçmiş biçimler: to be done, being done, need doing",
          body: `Önce ana fiil biçimi seçer (**to V** mi, **V-ing** mi), sonra iki soru sorulur:
**1. Özne yapıyor mu, maruz mu kalıyor?** Maruz kalıyorsa edilgen: **to be V3 / being V3**.
**2. Eylem ana fiilden önce mi?** Önceyse: **to have V3 / having V3**; edilgeni **to have been V3 / having been V3**. deny, admit, remember, regret gibi fiillerden sonra öncelik zaten bellidir; yalın **V-ing** de doğrudur (denied **taking** = denied **having taken**).
**need / require + V-ing** edilgen anlam taşır: The roof **needs repairing** = needs **to be repaired**. Burada 'needs being repaired' denmez.
**be said / believed / thought / known / reported + to …**: söylentiyi ve kanıyı aktarır; geçmişse **to have V3**.
**see / hear / watch / notice + nesne + V1**: eylemin tamamı; **+ V-ing**: süren kısmı.`,
          examples: [
            ["Nobody likes being interrupted during a presentation.", "Hiç kimse sunum sırasında sözünün kesilmesinden hoşlanmaz."],
            ["The samples need to be stored at a constant temperature.", "Numunelerin sabit sıcaklıkta saklanması gerekir."],
            ["The old pipes need replacing.", "Eski boruların değiştirilmesi gerekiyor."],
            ["The species is thought to have disappeared in the 1930s.", "Türün 1930'larda yok olduğu düşünülüyor."],
            ["The senator denied having been offered money.", "Senatör, kendisine para teklif edildiğini yalanladı."],
            ["Witnesses saw smoke rising from the engine.", "Tanıklar motordan duman yükseldiğini gördü."]
          ]
        },
        {
          h: "Kalıplar ve sık yapılan hatalar",
          body: `**V-ing isteyen kalıplar:** have difficulty/trouble **(in) V-ing**, spend time/money **V-ing**, be busy **V-ing**, be worth **V-ing**, there is no point **in V-ing**, it is no use **V-ing**.
**to V isteyen isimler:** **ability, attempt, decision, failure, tendency, willingness, opportunity, effort** + to V.
**to V isteyen sıralama:** **the first / the last / the only (+ isim)** + to V.
**Hatalar:**
suggest **to do** ✗ → suggest **doing** / suggest **that we do**.
want **that he comes** ✗ → want **him to come**.
Amaç için **for to learn** / **for learn** ✗ → **to learn / in order to learn**. Bir aletin işlevi anlatılırken **for V-ing** doğrudur: a device **for measuring** pressure.
**too** … **to V**: -emeyecek kadar; anlam zaten olumsuzdur. Sıfat + **enough to V**: -ecek kadar.
**mean to V**: niyet etmek / **mean V-ing**: … anlamına gelmek, gerektirmek.`,
          examples: [
            ["Older adults may have difficulty distinguishing similar sounds.", "Yaşlı yetişkinler benzer sesleri ayırt etmekte zorlanabilir."],
            ["The authors suggest testing the model on larger groups.", "Yazarlar, modelin daha büyük gruplarda denenmesini öneriyor."],
            ["She was the first woman to lead the institute.", "Enstitüyü yöneten ilk kadındı."],
            ["The particles are too small to be seen with the naked eye.", "Parçacıklar çıplak gözle görülemeyecek kadar küçüktür."],
            ["The government's failure to act worsened the crisis.", "Hükümetin harekete geçmemesi krizi ağırlaştırdı."],
            ["Accepting the offer would mean moving to another city.", "Teklifi kabul etmek başka bir şehre taşınmak anlamına gelirdi."]
          ]
        },
        {
          h: "Çözümlü örnek: is believed ----",
          body: `**Soru:** The manuscript is believed ---- in the fourteenth century, although its author remains unknown.
**Seçenekler:** to have been written / to be written / to have written / having been written / being written
**1. adım – Fiil kalıbı:** 'is believed' (-e inanılıyor) ardından **to V** ister. **having been written** ve **being written** elenir.
**2. adım – Etken mi, edilgen mi?** El yazması yazmaz, **yazılır**. Ayrıca boşluktan sonra nesne yok. Etken olan **to have written** elenir.
**3. adım – Zaman:** İnanma **şimdi** (is believed), yazılma **on dördüncü yüzyılda**. Eylem önce olduğu için perfect biçim gerekir; **to be written** elenir.
**Cevap: to have been written.**
**Sıra:** kalıp → etken/edilgen → zaman. Bu üç adım çoğu gerund/infinitive sorusunu çözer.`,
          examples: [
            ["The manuscript is believed to have been written in the fourteenth century, although its author remains unknown.", "Yazarı hâlâ bilinmese de el yazmasının on dördüncü yüzyılda yazıldığına inanılıyor."],
            ["The monk is believed to have written several other works.", "Keşişin başka birkaç eser daha yazdığına inanılıyor."],
            ["The compound is known to be harmful to aquatic life.", "Bileşiğin su canlılarına zararlı olduğu biliniyor."],
            ["The final report is expected to be published in March.", "Nihai raporun martta yayımlanması bekleniyor."]
          ]
        }
      ],
      tips: [
        "Boşluğun önünde nesne varsa fiili tek başına değil, fiil + nesne olarak düşün: allow doing ama allow people to do.",
        "Seçeneklerde hem etken hem edilgen biçim varsa boşluktan sonra nesne olup olmadığına bak: nesne yoksa çoğunlukla edilgen gerekir.",
        "go on doing: aynı işi sürdürmek; go on to do: ardından yeni bir işe geçmek. She went on to win an award (Daha sonra bir ödül kazandı).",
        "Araç, yöntem bildirmek için by + V-ing kullanılır, amaç için to V: by filtering the water (suyu süzerek), to filter the water (suyu süzmek için)."
      ]
    },

    /* ==================== PARTICIPLES ==================== */
    {
      id: "participles",
      sections: [
        {
          h: "Sıfat olarak -ing / -ed ve ismin ardındaki üç edilgen biçim",
          body: `**-ing** sıfat: etkiyi **yaratan** (a **confusing** result: kafa karıştırıcı sonuç).
**-ed** sıfat: etkiyi **yaşayan** (**confused** readers: kafası karışmış okurlar).
'-ing cansız, -ed insan' ezberi yetmez: a **boring** speaker (sıkıcı konuşmacı) da olur.
**İsimden sonra edilgen anlam zamana göre değişir:**
the bridge **built** in 1950: yapılmış
the bridge **being built** now: şu anda yapılmakta olan
the bridge **to be built** next year: yapılacak olan
now, currently → **being V3**; next year, in the future → **to be V3**.`,
          examples: [
            ["The experiment produced surprising results.", "Deney şaşırtıcı sonuçlar verdi."],
            ["Researchers were surprised by the speed of the reaction.", "Araştırmacılar tepkimenin hızına şaşırdı."],
            ["The vaccine currently being tested targets a different protein.", "Şu anda denenmekte olan aşı farklı bir proteini hedef alıyor."],
            ["The issues to be discussed at the next meeting include water shortages.", "Bir sonraki toplantıda ele alınacak konular arasında su kıtlığı da var."],
            ["The documents discovered in the archive date from the Ottoman period.", "Arşivde bulunan belgeler Osmanlı dönemine aittir."]
          ]
        },
        {
          h: "Sonuç bildiren V-ing, with + isim + participle, bağımsız yapı",
          body: `**Cümle, V-ing …**: virgülden sonraki V-ing çoğu zaman **sonuç** bildirir: …, **causing / leading to / forcing / making** … (= , which caused …). Burada V-ing'in öznesi önceki cümlenin **tamamı** olabilir.
Önüne **thus / thereby** gelebilir: …, **thereby reducing** costs.
**with + isim + V-ing / V3**: eşlik eden durum. İsim yapıyorsa **V-ing**, maruz kalıyorsa **V3**: with prices **rising**, with its doors **closed**.
**Bağımsız yapı:** Participle'ın **kendi öznesi** vardır, bağlaç yoktur: **The work completed**, the team left. **Weather permitting**, …
İki ismin ayrı olduğunu görürsen 'özne aynı olmalı' kuralını burada arama.`,
          examples: [
            ["The river burst its banks, forcing thousands to leave their homes.", "Nehir taştı ve binlerce kişiyi evlerini terk etmek zorunda bıraktı."],
            ["The software detects errors early, thereby reducing costs.", "Yazılım hataları erken saptar, böylece maliyetleri düşürür."],
            ["With energy prices rising, many firms are cutting production.", "Enerji fiyatları yükselirken birçok firma üretimi kısıyor."],
            ["The city remained silent, with most of its shops closed.", "Dükkânlarının çoğu kapalı olan şehir sessizliğini korudu."],
            ["Weather permitting, the rocket will be launched on Friday.", "Hava koşulları elverirse roket cuma günü fırlatılacak."]
          ]
        },
        {
          h: "Tipik hatalar: ortada kalan participle, geçişsiz fiiller, eksik yüklem",
          body: `**1. Yanlış özne:** **Walking** through the forest, **a rare bird** was seen ✗ (Kuş mu yürüyordu?) → Walking through the forest, **the researchers saw** a rare bird.
**2. Geçişsiz fiilin edilgeni:** **occur, happen, consist of, belong to, remain, exist, appear, rise** edilgen yapılmaz.
the changes **occurred** in the 1990s: yalnızca **tam cümle** olabilir. Kısaltma: the changes **occurring** in the cell.
a team **consisted of** ten doctors arrived ✗ → a team **consisting of** ten doctors arrived.
**3. Yüklemsiz cümle:** V-ing ve V3 tek başına yüklem olmaz. The virus **spreading** rapidly ✗ → The virus **is spreading** rapidly.
Say: Bağlaç ya da ilgi zamiri yoksa cümlede **tek çekimli yüklem** olur, diğer fiiller participle, gerund ya da infinitive biçimine girer. Dikkat: that/which düşmüş olabilir (the data **they collected** were lost); bu da ayrı bir yan cümledir.`,
          examples: [
            ["Walking through the forest, the researchers saw a rare bird.", "Ormanda yürürken araştırmacılar ender bir kuş gördü."],
            ["A team consisting of ten doctors arrived the next morning.", "On doktordan oluşan bir ekip ertesi sabah geldi."],
            ["Chemical changes occurring in the soil affect plant growth.", "Toprakta meydana gelen kimyasal değişimler bitki gelişimini etkiler."],
            ["Seen from space, the river looks like a thin silver line.", "Uzaydan bakıldığında nehir ince, gümüş rengi bir çizgi gibi görünür."],
            ["The land belonging to the monastery was sold in 1850.", "Manastıra ait olan arazi 1850'de satıldı."]
          ]
        },
        {
          h: "Çözümlü örnek: cümle başındaki boşluk",
          body: `**Soru:** ---- to extremely high temperatures, the metal gradually loses its strength.
**Seçenekler:** Exposed / Exposing / Having exposed / To expose / Exposes
**1. adım – Yüklemi bul:** Ana cümlede çekimli fiil var: **loses**. Bağlaç olmadığı için boşluğa ikinci çekimli fiil gelemez; **Exposes** elenir.
**2. adım – Özneyi bul:** Virgülden sonraki özne **the metal**.
**3. adım – Yapan mı, maruz kalan mı?** expose: maruz bırakmak. Metal kendini bırakmaz, **maruz kalır**. Etken biçimler **Exposing** ve **Having exposed** elenir. Zaten expose nesne isterdi; boşluktan hemen sonra **to** geliyor.
**4. adım – Amaç mı?** **To expose** 'maruz bırakmak için' demektir ve o da nesne ister; elenir.
**Cevap: Exposed** (= When it is exposed).`,
          examples: [
            ["Exposed to extremely high temperatures, the metal gradually loses its strength.", "Aşırı yüksek sıcaklıklara maruz kalan metal, dayanımını yavaş yavaş kaybeder."],
            ["Exposing the metal to high temperatures, the engineers measured its strength.", "Mühendisler metali yüksek sıcaklıklara maruz bırakarak dayanımını ölçtü."],
            ["Compared with older models, the device consumes very little power.", "Eski modellerle karşılaştırıldığında cihaz çok az güç tüketir."],
            ["Comparing the two models, the team found a major error.", "İki modeli karşılaştıran ekip büyük bir hata buldu."]
          ]
        }
      ],
      tips: [
        "Önce çekimli fiili say: ana cümlenin yüklemi varsa ve bağlaç yoksa boşluğa participle, yüklem yoksa çekimli fiil gelir.",
        "Virgülden sonra ', causing / leading to / making' gördüğünde bunu 'bu da … -e yol açtı' diye çevir.",
        "consist of, belong to, occur, remain gibi fiiller edilgen olmaz: kısaltmada consisting of, belonging to, occurring seç.",
        "Judging from, generally speaking, considering, depending on kalıplaşmıştır; bunlarda ana cümlenin öznesiyle uyum aranmaz."
      ]
    },

    /* ==================== PRONOUNS & QUANTIFIERS ==================== */
    {
      id: "pronouns_quant",
      sections: [
        {
          h: "another / other / others / the other / the others",
          body: `İki soru sor: **Belirli mi?** (geriye kalan bilinen kişi ya da şeyler) **Tekil mi, çoğul mu?**
**another** + tekil isim: bir başka, bir tane daha (belirsiz).
**other** + çoğul ya da sayılamayan isim: başka (other **methods**, other **evidence**). Tekil isimle ancak önünde any, no, one, every, the gibi bir belirleyici varsa kullanılır: **any other country**.
**others**: başkaları; **isim almaz** (others methods ✗).
**the other** + tekil isim ya da tek başına: ikiden **geriye kalan** (one … the other). **the other** + çoğul isim: geriye kalanların tamamı (the other **samples** = the others).
**the others**: grubun geriye kalanlarının **tamamı**; isim almaz.
**another + sayı + çoğul isim**: another **three weeks** (üç hafta daha).
**Kalıplar:** one … **the other** (iki şey), some … **others** (belirsiz gruplar), on the one hand … **on the other hand**.`,
          examples: [
            ["If the first method fails, the team will try another one.", "İlk yöntem başarısız olursa ekip bir başkasını deneyecek."],
            ["The disease has two forms: one is mild, and the other is fatal.", "Hastalığın iki biçimi vardır: biri hafif, diğeri ölümcüldür."],
            ["Some birds migrate in autumn, while others stay in the same area all year.", "Bazı kuşlar sonbaharda göç ederken bazıları yıl boyunca aynı bölgede kalır."],
            ["Only one of the five samples was damaged; the others were intact.", "Beş numuneden yalnızca biri zarar görmüştü; diğerleri sağlamdı."],
            ["The analysis will take another three weeks.", "Analiz üç hafta daha sürecek."]
          ]
        },
        {
          h: "Öbek miktarlar ve fiil uyumu: a great deal of, the majority of, two thirds of",
          body: `**Yalnız sayılamayanla:** **a great deal of, a large amount of, less** (less water). Süre, mesafe ve para tek bir miktar sayıldığında **less than** gelir: less than **ten years**.
**Yalnız çoğul sayılabilenle:** **several, various, numerous, a large number of, fewer** (fewer cases).
**İkisiyle de:** **a lot of, plenty of, enough, some, any, most, all**.
**Fiili 'of' sonrasındaki isim belirler:** **most / all / some / half / two thirds / 40 per cent / the majority + of**: two thirds of the **land is** … , two thirds of the **farmers are** … **the majority of** özenli dilde çoğul isimle kullanılır; sayılamayanla **most of** yeğlenir (most of the water).
**every + tekil** (every country) ama **every one of + çoğul** (tekil fiille). **every two years**: iki yılda bir.
**any** olumlu cümlede **herhangi bir** demektir: Any change is risky.
**no** + isim; **none** tek başına ya da **none of** ile kullanılır.`,
          examples: [
            ["A great deal of energy is lost as heat.", "Çok miktarda enerji ısı olarak kaybolur."],
            ["Two thirds of the land is covered with forest.", "Arazinin üçte ikisi ormanla kaplıdır."],
            ["Two thirds of the farmers are over fifty.", "Çiftçilerin üçte ikisi elli yaşın üzerindedir."],
            ["Fewer accidents occur when less traffic enters the city centre.", "Şehir merkezine daha az trafik girdiğinde daha az kaza olur."],
            ["Any delay in treatment may cause permanent damage.", "Tedavideki herhangi bir gecikme kalıcı hasara yol açabilir."],
            ["No solution is perfect, and none of these is cheap.", "Hiçbir çözüm kusursuz değildir ve bunların hiçbiri ucuz değildir."]
          ]
        },
        {
          h: "Tipik hatalar: sayılamayan isimler, çift olumsuz, iyelik",
          body: `**1.** informations, researches, advices, equipments, evidences ✗ → Sayılamaz. Tane saymak için: **a piece of** information/evidence/advice.
**2.** **every countries** ✗ → **every country**; **most of people** ✗ → **most people**.
**3.** Sayıdan sonra Türkçe tekil kalır, İngilizce kalmaz: three **test** ✗ → three **tests**. Sayı + isim tireyle sıfat olursa tekil kalır: a **three-day** test.
**4. Çift olumsuz:** They did not find **nothing** ✗ → They did not find **anything** / They found **nothing**. **hardly, scarcely, rarely, without** da olumsuz anlamlıdır; ardından no, nothing değil **any, anything** gelir.
**5. İyelik:** **its** (onun) / **it's** (= it is, it has). **their + isim** ama **theirs** isimsiz.
**6. Gönderim:** Zamirin hangi isme gittiğini bul ve sayısını uydur: the **cells** … **their** walls; the **cell** … **its** wall.`,
          examples: [
            ["The letter provides a valuable piece of evidence.", "Mektup değerli bir kanıt sunuyor."],
            ["The search team found hardly any traces of the aircraft.", "Arama ekibi uçağa ait neredeyse hiçbir iz bulamadı."],
            ["The bacterium protects itself by thickening its outer wall.", "Bakteri, dış duvarını kalınlaştırarak kendini korur."],
            ["Our figures are based on hospital records, while theirs come from surveys.", "Bizim rakamlarımız hastane kayıtlarına dayanıyor, onlarınki ise anketlerden geliyor."],
            ["The system works without any human control.", "Sistem herhangi bir insan denetimi olmadan çalışır."]
          ]
        },
        {
          h: "Çözümlü örnek: ---- water that",
          body: `**Soru:** The region now receives ---- water that farmers have been forced to abandon crops such as rice.
**Seçenekler:** so little / so few / too little / very little / a little
**1. adım – İsim:** **water** sayılamaz. Sayılabilen çoğul isteyen **so few** elenir.
**2. adım – İlerideki işaret:** İsimden sonra **that + tam cümle** var: 'o kadar … ki' yapısı. Bunun için **so** gerekir.
**3. adım – Ele:** **too little** ardından **to V** ister (too little water to grow rice). **very little** ve **a little** ise that ile sonuç cümlesi kurmaz.
**4. adım – Anlam denetimi:** Çiftçiler ürünü **bırakmak zorunda** kaldı; su **yetersiz** olmalı. little (çok az) uyuyor.
**Cevap: so little.**
**Ders:** Boşluğun yalnız önüne ya da ardına değil, **cümlenin sonuna kadar** bak.`,
          examples: [
            ["The region now receives so little water that farmers have been forced to abandon crops such as rice.", "Bölge artık o kadar az su alıyor ki çiftçiler pirinç gibi ürünleri bırakmak zorunda kaldı."],
            ["There is too little water to grow rice.", "Pirinç yetiştirilemeyecek kadar az su var."],
            ["So few people applied that the course was cancelled.", "O kadar az kişi başvurdu ki kurs iptal edildi."],
            ["With a little water, the seeds will begin to grow.", "Biraz suyla tohumlar filizlenmeye başlayacaktır."]
          ]
        }
      ],
      tips: [
        "Boşluktan sonra isim varsa others, the others, none ve theirs seçeneklerini ele; bunlar isim almaz.",
        "one of + çoğul isim + tekil fiil: One of the reasons is … Fiili 'one' belirler, 'reasons' değil.",
        "quite a few az değil, epey çok demektir; only a few ise çok az demektir. Anlam sorularında ikisini karıştırma.",
        "Okuma sorularında 'it, they, this, those neye gönderme yapıyor?' denirse önce zamirin sayısına uyan önceki isimleri bul, sonra adayı zamirin yerine koyup oku."
      ]
    },

    /* ==================== COMPARISONS ==================== */
    {
      id: "comparisons",
      sections: [
        {
          h: "than almayan karşılaştırmalar: superior to, prefer to, rather than",
          body: `**superior / inferior / senior / junior / preferable + to**: Bunlarda **than** ve **more** kullanılmaz (more superior than ✗).
**prefer A to B**: prefer **reading to watching**. Mastarla: prefer **to read rather than (to) watch**.
**would rather + V1 + than + V1**: -mektense -meyi yeğlemek.
**rather than**: -mek yerine. İki yanı genellikle aynı yapıda olur.
**different from** (en güvenli), **similar to**, **the same as**: than almaz. (Amerikan İngilizcesinde different than da görülür; sınavda from'u seç.)
**like + isim**: gibi, benzer (gerçekte o değil). **as + isim**: olarak, sıfatıyla (görevi, işlevi o).
**as + cümle**: -diği gibi (as the graph shows).`,
          examples: [
            ["The new method is superior to the previous one in several respects.", "Yeni yöntem birkaç bakımdan öncekinden üstündür."],
            ["Many patients prefer taking tablets to receiving injections.", "Birçok hasta, iğne olmaktansa hap almayı tercih eder."],
            ["The ministry chose to repair the bridge rather than build a new one.", "Bakanlık yeni bir köprü inşa etmek yerine köprüyü onarmayı seçti."],
            ["Like bats, dolphins use sound to locate objects.", "Yarasalar gibi yunuslar da nesnelerin yerini belirlemek için sesi kullanır."],
            ["The enzyme acts as a natural barrier against infection.", "Enzim, enfeksiyona karşı doğal bir engel işlevi görür."]
          ]
        },
        {
          h: "Sayılarla karşılaştırma: as many as, no more than, not more than",
          body: `**as many as / as much as** + sayı: … kadar **çok** (sayının yüksekliğini vurgular). many sayılabilenle, much miktarla.
**as few as / as little as** + sayı: … kadar **az**.
**no fewer than / no less than** + sayı: tam …, en az … (şaşırtıcı derecede çok).
**no more than** + sayı: yalnızca, … -den fazla değil (az olduğunu vurgular).
**not more than / at most**: en fazla. **not less than / at least**: en az.
**Sıralı superlative:** **the second largest**, the third most common.
**one of the + superlative + ÇOĞUL isim**: one of the oldest **cities**.
**Azlık derecesi:** **less + sıfat + than**, **the least + sıfat**: less expensive, the least reliable.`,
          examples: [
            ["As many as 40,000 people attended the ceremony.", "Törene katılanların sayısı 40.000'i buldu."],
            ["The device can be charged in as little as ten minutes.", "Cihaz on dakika gibi kısa bir sürede şarj edilebilir."],
            ["The entire procedure takes no more than five minutes.", "Tüm işlem yalnızca beş dakika sürer."],
            ["No fewer than twelve countries have adopted the policy.", "Tam on iki ülke bu politikayı benimsedi."],
            ["Lake Van is one of the largest lakes in the region.", "Van Gölü, bölgenin en büyük göllerinden biridir."],
            ["This is the least reliable of the four methods.", "Bu, dört yöntem içinde en az güvenilir olanıdır."]
          ]
        },
        {
          h: "Tipik hatalar: çift derece, that/than, eksik 'other'",
          body: `**1. Çift derece:** more **cheaper**, most **easiest** ✗ → **much cheaper**, **the easiest**.
**2. Unutulan derece:** Türkçe '-den büyük' der, 'daha' düşebilir. This lake is **deep than** … ✗ → **deeper than**.
**3. Yanlış edat:** bigger **from** ✗ → bigger **than**.
**4. Kendisiyle kıyas:** Bir şey kendi grubuyla kıyaslanırken **any other** gerekir: Jupiter is larger than **any other planet** in the solar system. (any planet ✗; Jüpiter de gezegendir.)
**5. Sıfat mı, zarf mı?** Fiili niteliyorsa zarf: The new engine runs **more quietly** than the old one. (runs quieter konuşma dilidir)
**6. Yardımcı fiil:** Tekrar yerine zamana uygun **do/does/did, be, have** gelir: They work harder than their rivals **do**. Resmî dilde devrik de olabilir: than **do** their rivals.`,
          examples: [
            ["Jupiter is larger than any other planet in the solar system.", "Jüpiter, Güneş sistemindeki diğer bütün gezegenlerden daha büyüktür."],
            ["The new engine runs more quietly than the old one.", "Yeni motor eskisinden daha sessiz çalışır."],
            ["Children learn pronunciation more easily than adults do.", "Çocuklar telaffuzu yetişkinlerden daha kolay öğrenir."],
            ["Women in the study slept longer than did men.", "Araştırmadaki kadınlar erkeklerden daha uzun uyudu."],
            ["The lake is much deeper than experts had assumed.", "Göl, uzmanların varsaydığından çok daha derindir."]
          ]
        },
        {
          h: "Çözümlü örnek: kat ifadesi + zarf",
          body: `**Soru:** Patients who received the new therapy recovered ---- those who were given the standard treatment.
**Seçenekler:** twice as quickly as / as twice quickly as / twice quicker / much quickly than / so quickly that
**1. adım – Ne aranıyor?** İki hasta grubu var: 'patients who …' ve '**those** who …'. Boşluk **karşılaştırma** kurmalı ve ikinci gruba bağlanmalı.
**2. adım – Bağlantı kelimesi:** **twice quicker** ardından than olmadığı için 'those' ile bağlanamaz; elenir.
**3. adım – Kurallı biçim:** Kat sayısı ilk **as**'in **önüne** gelir; **as twice quickly as** elenir. **much quickly than** içinde comparative yok (much **more quickly** than olmalı); elenir.
**4. adım – Tuzak:** **so quickly that** ardından tam cümle ister. 'those who were given …' yalnızca isim öbeğidir, yüklemi yoktur; elenir.
**Cevap: twice as quickly as.**`,
          examples: [
            ["Patients who received the new therapy recovered twice as quickly as those who were given the standard treatment.", "Yeni tedaviyi alan hastalar, standart tedavi uygulananlardan iki kat hızlı iyileşti."],
            ["Patients recovered much more quickly than doctors had expected.", "Hastalar, doktorların beklediğinden çok daha hızlı iyileşti."],
            ["Patients recovered so quickly that they were sent home the next day.", "Hastalar o kadar hızlı iyileşti ki ertesi gün evlerine gönderildiler."],
            ["The new battery lasts three times as long as the old one.", "Yeni pil, eskisinden üç kat uzun süre dayanır."]
          ]
        }
      ],
      tips: [
        "superior, inferior, senior, preferable görürsen than seçeneğini hemen ele; doğru edat 'to'dur.",
        "'nothing is more … than X' ve 'no other … is as … as X' biçimce karşılaştırma, anlamca superlative'dir: En … olan X'tir. Yakın anlam sorularında çok işe yarar.",
        "Çeviride no more than 'yalnızca', as many as ise '-i bulan, tam …' vurgusu taşır; bu vurguyu ters çeviren seçeneği ele.",
        "A is no less important than B, 'A en az B kadar önemlidir' demektir; 'daha az önemlidir' diye çevrilmez. Yakın anlam sorularında as important as ile eşleşir."
      ]
    },

    /* ==================== PARALLEL STRUCTURE ==================== */
    {
      id: "parallel",
      sections: [
        {
          h: "İkili bağlaçta yer ve fiil uyumu",
          body: `**Yer kuralı:** Bağlacın ilk parçası, eşleşen öğenin **hemen önüne** gelir.
The law **not only** protects workers **but also** consumers ✗ (fiil ↔ isim)
The law protects **not only** workers **but also** consumers ✓ (isim ↔ isim)
**Fiil uyumu:**
**both A and B** → çoğul fiil.
**either A or B, neither A nor B, not only A but also B** → fiil **yakındaki özneye (B)** uyar.
**A as well as B, A together with B, A along with B** → fiil **A'ya** uyar; araya giren kısım özneyi çoğaltmaz.
**Devrik yapı:** Cümle **Not only** ile başlar ve bir cümleyi bağlarsa ilk kısım devrilir: Not only **does it save** energy, but it also …`,
          examples: [
            ["The law protects not only workers but also consumers.", "Yasa yalnızca çalışanları değil, tüketicileri de korur."],
            ["Neither the director nor the engineers were aware of the fault.", "Ne müdür ne de mühendisler arızanın farkındaydı."],
            ["Neither the engineers nor the director was aware of the fault.", "Ne mühendisler ne de müdür arızanın farkındaydı."],
            ["The temperature, as well as the pressure, affects the reaction.", "Basınç gibi sıcaklık da tepkimeyi etkiler."],
            ["Not only does the material save energy, but it also lasts longer.", "Malzeme yalnızca enerji tasarrufu sağlamakla kalmaz, aynı zamanda daha uzun ömürlüdür."]
          ]
        },
        {
          h: "Diğer denge kalıpları: not A but B, rather than, from A to B, that … and that",
          body: `**not A but B**: A değil B. **between A and B** (or, to ✗). **from A to B**: iki uç aynı türde.
**A rather than B, A instead of B:** rather than ardında A'nın biçimi korunur; **instead of** ardında **isim / V-ing** gelir. Cümle başındaki rather than yalın fiil ya da V-ing alabilir: Rather than **wait / waiting**, they acted.
**as well as** ardında fiil çoğunlukla **V-ing** olur: As well as **reducing** costs, …
**that … and that …**: Uzun aktarma cümlelerinde ikinci **that** korunur; ikinci yargının da aktarıldığını gösterir.
**to'nun tekrarı:** Listede **to** ya yalnız ilk fiilde ya da **hepsinde** bulunur: **to** plan, test and report / **to** plan, **to** test and **to** report.
**Ortak yardımcı fiil:** has **collected** and **analysed**; can **detect** and **remove**. İkinci fiil ilk yardımcı fiile bağlıdır.`,
          examples: [
            ["The aim is not to punish offenders but to change their behaviour.", "Amaç suçluları cezalandırmak değil, davranışlarını değiştirmektir."],
            ["The study found that sleep improves memory and that short naps are also useful.", "Araştırma, uykunun belleği güçlendirdiğini ve kısa şekerlemelerin de yararlı olduğunu ortaya koydu."],
            ["The device can detect and remove harmful particles.", "Cihaz zararlı parçacıkları saptayıp uzaklaştırabilir."],
            ["As well as reducing costs, the system improves safety.", "Sistem, maliyetleri düşürmenin yanı sıra güvenliği de artırır."],
            ["The team has collected and analysed hundreds of samples.", "Ekip yüzlerce numune toplayıp analiz etti."]
          ]
        },
        {
          h: "Tipik hatalar: araya giren öbek, anlam kayması, sahte liste",
          body: `**1. Uzak eşleşme:** Araya uzun bir öbek girince ilk öğe unutulur. The plan aims to reduce waste in cities with large populations and **promoting** recycling ✗ → … and **(to) promote** recycling. Yöntem: aradaki kısmı parantez içine al.
**2. İsim varken fiil:** the **discovery** of the drug and **testing it** → daha dengeli: the **discovery and testing** of the drug.
**3. Sıfat + isim karışması:** The process is slow, costly and **a danger** ✗ → slow, costly and **dangerous**.
**4. Zaman kayması:** Aynı anlatıda sebepsiz zaman değişmez: The team **collected** the data and **analyses** them ✗ → **analysed**. Zaman gerçekten farklıysa değişebilir: The company **was founded** in 1920 and still **operates** today ✓.
**5. Paralellik aynı kelime sayısı değildir;** aynı **tür** demektir: **quickly** and **with great care** (iki zarf öbeği) doğrudur.`,
          examples: [
            ["The plan aims to reduce waste in cities with large populations and promote recycling.", "Plan, büyük nüfuslu şehirlerde atığı azaltmayı ve geri dönüşümü teşvik etmeyi amaçlıyor."],
            ["The process is slow, costly and dangerous.", "Süreç yavaş, maliyetli ve tehlikelidir."],
            ["The discovery and testing of the drug took more than a decade.", "İlacın keşfi ve denenmesi on yıldan uzun sürdü."],
            ["The company was founded in 1920 and still operates today.", "Şirket 1920'de kuruldu ve bugün hâlâ faaliyet gösteriyor."],
            ["The surgeons worked quickly and with great care.", "Cerrahlar hızlı ve büyük bir özenle çalıştı."]
          ]
        },
        {
          h: "Çözümlü örnek: üç öğeli liste",
          body: `**Soru:** The committee recommended reducing the number of short flights, investing in rail transport and ---- drivers to switch to electric cars.
**Seçenekler:** encouraging / encourage / to encourage / encouraged / encouragement
**1. adım – İskelet:** recommended **reducing** …, **investing** … and ----. Boşluk üçlü listenin son öğesidir.
**2. adım – Biçim:** İlk iki öğe V-ing. Biçimi tutmayan **encourage** ve **to encourage** elenir.
**3. adım – Tuzak:** **encouraged**, 'recommended' ile eşleşiyor gibi durur. Ama o zaman 'reducing …, investing …' listesi kendi **and**'inden yoksun kalırdı; elenir.
**4. adım – Nesne denetimi:** Boşluktan sonra doğrudan **drivers to switch** geliyor. İsim olan **encouragement** nesne alamaz; elenir.
**Cevap: encouraging.**
**Kısa yol:** and'den **geriye** git, listenin ilk öğesini bul, biçimini kopyala, sonra anlamı oku.`,
          examples: [
            ["The committee recommended reducing the number of short flights, investing in rail transport and encouraging drivers to switch to electric cars.", "Komite, kısa mesafeli uçuşların azaltılmasını, demir yolu taşımacılığına yatırım yapılmasını ve sürücülerin elektrikli arabalara geçmeye teşvik edilmesini önerdi."],
            ["The committee decided to reduce flights, invest in railways and encourage cycling.", "Komite uçuşları azaltmaya, demir yollarına yatırım yapmaya ve bisiklet kullanımını teşvik etmeye karar verdi."],
            ["The committee recommended reducing flights and encouraged drivers to switch to electric cars.", "Komite uçuşların azaltılmasını önerdi ve sürücüleri elektrikli arabalara geçmeye teşvik etti."],
            ["The plan calls for a reduction in flights and an investment in railways.", "Plan, uçuşların azaltılmasını ve demir yollarına yatırım yapılmasını öngörüyor."]
          ]
        }
      ],
      tips: [
        "Özne ile fiil arasındaki 'as well as …, together with …, along with …' kısmını parantez içine al; fiili asıl özneye göre seç.",
        "whether … or da denge ister: They must decide whether to expand the plant or (to) close it. İki seçenek de aynı biçimdedir.",
        "Cümle tamamlama sorularında 'not only' ya da 'both' gördüysen but also / and ile başlayan ve aynı türde öbek sunan seçeneği önce dene.",
        "Çeviride de dengeyi koru: İngilizcede üç V-ing varsa Türkçede de üç öğeyi aynı ekle bitir (azaltmak, yatırım yapmak, teşvik etmek)."
      ]
    }
  ]);
})(window.YDS_DATA);
