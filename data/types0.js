// Kelime ve gramer soruları için strateji dersleri
window.YDS_DATA = window.YDS_DATA || {};
(function (D) {
  D.lessons = (D.lessons || []).concat([
    { id: "vocab_q", group: "types", title: "Kelime Soruları", summary: "Tek boşluk, aynı türden beş kelime: cevabı cümledeki ipucu belirler.", questions: [],
      sections: [
        { h: "Önce cümle, sonra seçenekler", body: "Boşluğu kapat, cümleyi oku ve anlamın **olumlu mu olumsuz mu** olduğuna karar ver. Aklına gelen Türkçe karşılığı bul, sonra seçeneklere bak.",
          examples: [["The new policy was designed to ---- the harmful effects of air pollution. (mitigate)", "Yeni politika hava kirliliğinin zararlı etkilerini azaltmak için tasarlandı."], ["Fresh water is becoming increasingly ---- in the region because of the drought. (scarce)", "Kuraklık yüzünden bölgede tatlı su giderek kıtlaşıyor."]] },
        { h: "Kelimenin arkadaşlarına bak", body: "Fiilin nesnesi, sıfatın ismi ve edat çoğu zaman cevabı ele verir: **conduct** research, **pose** a threat, **reliance on**.",
          examples: [["Researchers conducted a survey of 2,000 adults.", "Araştırmacılar 2.000 yetişkinle bir anket yaptı."], ["The findings are consistent with earlier studies.", "Bulgular önceki çalışmalarla tutarlı."]] },
        { h: "Bağlaçtan yön çıkar", body: "**Although, but, despite** zıt anlam; **because, therefore, and** aynı yönde anlam bekletir.",
          examples: [["Although the treatment is effective, it is not widely available.", "Tedavi etkili olmasına rağmen yaygın olarak bulunmuyor."]] }],
      tips: ["Bilmediğin seçeneği hemen işaretleme; önce bildiklerini ele.", "Seçeneği cümleye koyup baştan oku: anlam tuhafsa vazgeç."] },
    { id: "grammar_q", group: "types", title: "Gramer Soruları", summary: "Zaman, yapı, edat ve bağlaç sorularında önce cümlenin iskeletini bul.", questions: [],
      sections: [
        { h: "İskeleti bul", body: "Özneyi ve ana fiili işaretle. Boşluk **çekimli fiil mi** istiyor, yoksa cümlede zaten ana fiil var ve **V-ing / V3 / to V** mi gerekiyor?",
          examples: [["The samples collected last year were analysed again.", "Geçen yıl toplanan örnekler yeniden incelendi."], ["Having completed the survey, the team published its results.", "Ekip, anketi tamamladıktan sonra sonuçlarını yayımladı."]] },
        { h: "Zaman uyumu", body: "Zaman ifadesi seçeneklerin yarısını eler: **since / for** → perfect, **by the time + past** → past perfect, **by 2050** → future perfect.",
          examples: [["By the time the vaccine was approved, thousands had died.", "Aşı onaylandığında binlerce kişi ölmüştü."]] },
        { h: "Çift boşlukta emin olduğun boşluktan başla", body: "Hangi boşluktan eminsen oradan ele. Tek kuralla çoğu zaman üç seçenek gider.",
          examples: [["If the ice melted completely, sea levels would rise dramatically.", "Buz tamamen erise deniz seviyeleri çarpıcı biçimde yükselirdi."]] }],
      tips: ["Boşluktan sonra isim varsa edat (despite, due to), cümle varsa bağlaç (although, because) gelir.", "Etken/edilgen: özne işi yapıyor mu, işten etkileniyor mu?"] }
  ]);
})(window.YDS_DATA);
