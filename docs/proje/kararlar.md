# Kararlar Günlüğü

Yeni bir karar alındığında en alta eklenir. Eski kararlar silinmez, değişirse "İptal / Değişti" olarak işaretlenir.

| # | Karar | Durum |
|---|---|---|
| 1 | Eski site yamalanmayacak, yeniden kurulacak | Geçerli |
| 2 | Eski içerik taşınmayacak, yeni metinler yazılacak | Geçerli |
| 3 | Referans: ozmensigorta.com (yalnızca işlev olarak, metin kopyalanmaz) | Geçerli |
| 4 | İlçe bazlı sayfalar olmayacak | Geçerli |
| 5 | Site Bireysel / Kurumsal olarak ikiye ayrılacak | **İptal** → #6 |
| 6 | Tek ana sayfa: üstte Teklif Al, altında ürünler | Geçerli |
| 7 | Yalnızca 10 ürün: Trafik, Kasko, DASK, Konut, Tamamlayıcı Sağlık, Özel Sağlık, Seyahat Sağlık, İşyeri, Yeşil Kart, Tekne | Geçerli |
| 8 | Kaza tutanağı PDF'i kullanılmayacak, dijital tutanağa bağlantı verilecek | Geçerli (adres doğrulanacak) |
| 9 | Yalnızca AXA ile çalışılıyor, şirket logoları bandı kaldırıldı | Geçerli |
| 10 | Renkler AXA'ya uygun: `#00008F` ana renk, `#FF1721` yalnızca ince çizgide | Geçerli (resmî yönerge bekleniyor) |
| 11 | SSS şimdilik olduğu gibi kalacak, sonra eklemeler yapılacak | Geçerli |
| 12 | Ürün metinleri basit ve net olacak, ayrıntı verilmeyecek | Geçerli |
| 13 | Form sade olacak (ad, telefon, ürün, not), TC no ve plaka istenmeyecek | Geçerli |
| 14 | Form kayıtları çapraz satış için saklanacak (yalnızca onay verenler) | Geçerli |
| 15 | Platform: WordPress (site sahibi güncelleyebilecek) | Onaylandı → #20 |
| 16 | Yeni site alt alan adına kurulacak | **İptal** → #17 |
| 17 | Eski site silinecek, aynı alan adına kurulacak | Geçerli |
| 18 | Yedek alınmayacak | Geçerli (site sahibinin kararı, önerilmişti) |
| 19 | Yeni logo yapılabilir | AXA cevabından sonra |
| 20 | Teknoloji: Seçenek A (WordPress, mevcut hosting), PHP 8.4.28+ / 8.5.13+. Hosting ön koşullarını sağlamazsa hosting değişir | Geçerli (2026-11-28 araştırması) |
| 21 | Form: Contact Form 7 + Flamingo. Fluent Forms ve Pro/ücretli ek paketler yok | Geçerli |
| 22 | Eklenti sınırı yaklaşık 8. Üye kaydı kapalı, 2FA, otomatik eklenti güncellemesi | Geçerli |
| 23 | Yeni sitede form kayıtları ve site düzenli yedeklenir (#18 yalnızca eski site içindi) | Önerildi, onay bekliyor |
| 24 | WordPress'ten önce yerel prototip (localhost:3030, `baslat.bat` / `durdur.bat`) ile tasarım ve akış netleştirilir | Geçerli |
| 25 | Vizyon Sigorta ikinci referans (yalnızca işlev) | Geçerli |
| 26 | **Sağlık ürünleri (Tamamlayıcı, Özel, Seyahat Sağlık) sitenin her yerinde öncelikli**: menüde vurgulu panel, ana sayfada başlık + öne çıkan kartlar + karşılaştırma, formlarda ve listelerde ilk sırada | Geçerli (2026-11-28) |
| 27 | Her ürünün iki alt sekmesi var: "Teklif Al" (özet + form) ve "Detaylar". Ana sayfadaki "Teklif al" / "İncele" düğmeleri ilgili sekmeyi açar. Menüde fare bir sütuna girince (tüm sütunlarda) o sütunun açıklamaları birlikte açılır ve sütun genişler (yalnızca en), satır vurgusu tek tek kalır |
| 28 | Kaza sonrası sırası: güvenlik ve yaralı kontrolü (yaralı varsa 112, araçlara dokunulmaz) → **aracı oynatmadan fotoğraf** → trafiği engelliyorsa kenara çekme → bilgi alma → tutanak veya 112 → 5 iş günü içinde bildirim. Dijital tutanak e-Devlet mobil uygulamasında | Geçerli (2026-11-28 araştırması) |
| 29 | Kaza sonrası sayfasında: en üstte `tel:112` acil çubuğu (otomatik arama tarayıcıda mümkün değil, tek onay gerekir) ve kamerayı doğrudan açan fotoğraf yüklemeli hasar bildirimi formu | Prototipte geçerli; gerçek cihaz testi ve yayın sürümünde saklama yeri açık |
| 30 | Hakkımızda eski "Şirketimiz" sayfasındaki bilgilerden yeniden yazıldı (1994, 2001'den beri AXA, aile şirketi, slogan). Eski sayfadaki "Generali" ibaresi alınmadı | Geçerli (unvan doğrulanacak) |
| 31 | Sitede Unsplash stok fotoğrafları kullanılır, kendi sunucumuzdan sunulur (bkz. 13-gorseller.md). Hakkımızda ve İletişim'deki stok fotoğraflar gerçekleri gelince değişecek | Geçerli (2026-11-28, site sahibi onayıyla) |
| 32 | Fotoğraflarda **yerli görünüm önceliklidir**: Türkiye'de çekilmiş mekânlar ve yerli görünümlü kişiler. İlk olarak 7 fotoğraf değiştirildi (ana sayfa, İletişim, DASK, Trafik, Tekne, Seyahat Sağlık, İşyeri) | Geçerli (2026-11-28) | Geçerli (2026-11-28) |
| 33 | Hakkımızda ("Bizi ziyaret edin") ve İletişim sayfalarına Google Haritalar eklendi. **Tıklayınca yüklenir:** ziyaretçi "Haritayı göster" demeden Google'a istek gitmez (KVKK/çerez). API anahtarı gerekmez. "Google Haritalar'da aç" ve "Yol tarifi al" bağlantıları her zaman görünür | Geçerli (2026-11-28) |
| 34 | Mesai saatleri hafta içi 08:00 – 17:00. **Online teklif, WhatsApp ve hasar bildirimi 7/24 açık** ve sitenin her yerinde öne çıkarılır: üst menüde "Teklif Al 7/24", ana sayfada rozet ve güven maddesi, form kartları, İletişim, Hakkımızda, alt bilgi, SSS. Telefon için 7/24 iddiasında bulunulmaz, dönüş süresi vaadi verilmez | Geçerli (2026-11-28) |
| 35 | İletişim bilgileri: telefon ve WhatsApp +90 541 482 10 65, e-posta teklif@handesigorta.com.tr (eski 0212 288 17 13 ve destek@handesigorta.com kullanılmıyor) | Geçerli (2026-11-28) |
