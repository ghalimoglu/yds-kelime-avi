# YDS Kelime Avı

YDS'den 85+ hedefleyen, telefonda çalışan kişisel çalışma uygulaması. Kurulum, hesap ya da ücretli servis yok; ilerleme cihazda (`localStorage`) durur, internet olmadan da açılır.

**Adres:** https://ghalimoglu.github.io/yds-kelime-avi/ → Safari → Paylaş → Ana Ekrana Ekle

## Bölümler
- **Günlük Antrenman:** tekrar + yeni kelime/konu + zayıf alanlara göre mini test. Süre ve kelime sayısı ayarlanır, yarım kalırsa sürer.
- **Kelime Avı:** kart, eşleştirme, cümleye sürükleme, hız turu.
- **Gramer / YDS Soru Tipleri:** Türkçe anlatım, örnekler, açıklamalı beş seçenekli sorular.
- **Dil Laboratuvarı:** dinleme, dikte, çeviri, telaffuz, shadowing, yazma, akademik okuma.
- **Denemeler:** 10 hazır tam deneme (80 soru, 180 dk; soruları deneme çözülene kadar başka yerde çıkmaz), karışık, kısa ve konu denemeleri.
- **Sınav takvimi:** 30 soruluk seviye testi ve sınav tarihine göre haftalık plan.
- **İlerlemem:** konu ve tip başarısı, süre, hafta, en zayıf üç alan.

Sorular özgündür; ÖSYM sorusu değildir.

## Dosyalar
| Dosya | İş |
|---|---|
| `words.js`, `data/words-tr.js` | Kelimeler, örnek cümle çevirileri |
| `data/*.js` | Dersler, sorular, metinler, laboratuvar içeriği (biçim: `data/SEMA.md`) |
| `logic.js` | Tekrar aralıkları, istatistik, çeviri/yazma değerlendirmesi (ekrandan bağımsız) |
| `app.js` | Kayıt, kelime oyunları |
| `bank.js` | Soru bankası, soru ekranı, oturum motoru |
| `train.js`, `exam.js`, `lab.js`, `plan.js`, `main.js` | Antrenman, denemeler, laboratuvar, takvim, ana sayfa |
| `fizik-yarisma/` | Bu uygulamadan bağımsız ders sayfaları |

## Test
```
node tools/validate.js     # içerik: cevap anahtarı, seçenek, açıklama, çelişki
node tools/test-logic.js   # tekrar, puan, çeviri kuralları
node tools/e2e.js          # tarayıcıda uçtan uca (Playwright)
```
node tools/e2e2.js çalıştırması hazır denemeleri, seviye testini, takvimi ve sürüm güncellemesini sınar.

Her değişiklikten sonra `node tools/build-sw.js` çalıştır: `sw.js` dosya listesinden yeniden üretilir, telefonlar yeni sürümü bütün halinde alır.

## Kayıt
Anahtar `yds_avi_v1`. İlk sürümün kaydı yeni alanlarla genişletilir; ham kopyası `yds_avi_v1_yedek_v1` altında kalır.
