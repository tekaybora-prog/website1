# 09 · Hasar İşlemleri / Kaza Sonrası

> Araştırma tarihi: 2026-11-28. Prototipte: `/kaza-sonrasi`

## Kararlar

- Eski kaza tutanağı PDF'i **kullanılmayacak**.
- Adım sırası araştırmaya göre belirlendi (karar #28): **araç yerinden oynatılmadan önce fotoğraf çekilir.** Can güvenliği bundan da önce gelir: yaralı varsa 112 aranır ve araçlara dokunulmaz.

## Sayfadaki adım sırası

**Önce durumu belirleme (iki kart):**
- **Yaralı var:** Hemen 112. Araçlar yerinden oynatılmaz, yetkililer beklenir.
- **Yalnızca maddi hasar:** Önce fotoğraf, ardından aşağıdaki adımlar.

**Adım adım:**
1. **Durun ve güvenliği kontrol edin:** Dörtlüleri yakın, yaralı var mı bakın. Yaralı varsa 112'yi arayın, araçlara dokunmayın.
2. **Aracı oynatmadan fotoğraf çekin** (sayfada vurgulu adım):
   - araçların konumu, 4 açıdan
   - iki aracın plakası
   - hasar gören bölgeler, yakından
   - yol çizgileri, trafik işaretleri ve fren izleri
   - karşı tarafın ehliyeti, ruhsatı ve poliçesi
   - ayrıca isteğe bağlı kısa bir video
3. **Trafiği engelliyorsa aracı kenara çekin:** Fotoğraflardan sonra yapılır. Reflektör aracın yaklaşık 30 m gerisine konur.
4. **Karşı tarafın bilgilerini alın:** ad, telefon, plaka, marka-model, sigorta şirketi ve poliçe numarası, varsa tanıklar.
5. **Tutanak düzenleyin ya da 112'yi arayın:**
   - Yalnızca maddi hasar varsa ve taraflar anlaşıyorsa anlaşmalı tutanak doldurulur.
   - Şu durumlarda polis ya da jandarma çağrılır: yaralanma veya ölüm, kusurda anlaşmazlık, alkol/uyuşturucu/ehliyetsizlik şüphesi, karşı tarafın sigortasının olmaması, kamu malına zarar, tek taraflı kaza.
6. **En geç 5 iş günü içinde bildirim:** Tutanak ve fotoğraflar WhatsApp'tan gönderilir ya da hasar hattı aranır.

## Mobil özellikler (karar #29)

### 112 düğmesi
- Sayfanın en üstünde kırmızı bir **"Yaralı varsa hemen 112'yi arayın"** çubuğu var. Telefonda sayfayı açınca ilk görülen şey bu. Ayrıca "Yaralı var" kartında bir "112'yi ara" düğmesi var. İkisi de `tel:112` bağlantısı.
- **Teknik sınır:** Hiçbir web sitesi aramayı kendiliğinden başlatamaz. Tarayıcılar ve işletim sistemleri bunu güvenlik nedeniyle engeller.
  - **Android:** Telefon uygulaması 112 yazılı hâlde açılır, tek dokunuşla arama başlar.
  - **iOS:** "112'yi ara?" onay penceresi çıkar.
  - Bundan daha kısa bir yol yok.

### Fotoğraf yükleme ("Hasar bildirimi gönderin" bölümü, `#hasar-bildir`)
- **Kamerayla çek:** `<input type="file" accept="image/*" capture="environment">`. iOS Safari ve Android Chrome'da doğrudan **arka kamerayı** açar. `capture` varken tarayıcılar çoklu seçime izin vermez. Bu yüzden her dokunuşta bir fotoğraf eklenir ve liste birikir (en fazla 10).
- **Galeriden seç:** `multiple` özelliği var, `capture` yok. Önceden çekilmiş fotoğraflardan birden fazlası seçilebilir.
- **Masaüstünde** (dokunmatik olmayan ekran) kamera düğmesi gizlenir, yalnızca "Fotoğraf seç" düğmesi görünür.
- **Tarayıcıda küçültme:** En uzun kenar 1600 px'e indirilir ve JPEG'e çevrilir. 12 MP bir telefon fotoğrafı 5–10 MB'tan birkaç yüz KB'a düşer, mobil veride hızlı yüklenir. Fotoğrafın yönü (EXIF) otomatik uygulanır. Küçültülemeyen biçimler (örn. bazı tarayıcılarda HEIC) 8 MB'a kadar olduğu gibi gönderilir.
- **Gönderim:** Önizleme, silme, ilerleme çubuğu (%) ve dosya numarası (`H-YYYYAAGG-XXXXXX`) var. JavaScript kapalıyken de normal form gönderimiyle çalışır.
- **Form alanları (2026-12-01, karar #36):** fotoğraflar (zorunlu); kaza bilgileri: tarih (zorunlu, ileri tarih olamaz), saat, yer, kaza türü (zorunlu: karşı araç / tek taraflı / park hâlinde / zincirleme / diğer), yaralı var mı (zorunlu, "evet" için 112 uyarısı), tutanak durumu, hangi sigorta (kasko / trafik / bilmiyorum), aracın durumu (yürür / çekici); "Kaza nasıl oldu?" ve plaka (isteğe bağlı); ad, telefon, KVKK onayı. Seçmeli alanlarda sunucu yalnızca listedeki değerleri kabul eder (`content.js` → `claimQuestions`).
- **Sunucu güvenliği:**
  - Dosya türü uzantıya değil **içeriğine** bakılarak kontrol edilir: JPG, PNG, WEBP, HEIC.
  - Dosya adlarını sunucu verir.
  - Fotoğraf başına 8 MB, toplam yaklaşık 80 MB sınırı var.
  - Klasör dışına çıkma denemeleri engellenir.
- **Prototipte kayıt yeri:** `prototip/veri/hasar/<dosya-no>/` (depoya girmez). Görüntüleme: `/yonetim/hasar`.

### Test durumu (2026-11-28)
- **Yapıldı (bilgisayardaki tarayıcı, telefon emülasyonu):**
  - Kamera ve galeri düğmelerinin ayarları doğru.
  - 4032×3024 test görseli 1600×1200'e küçültüldü.
  - Önizleme ve silme çalışıyor.
  - Alan hataları gösteriliyor.
  - Gönderim, dosya numarası ve diske kayıt çalışıyor.
  - Sahte dosya (PHP), fotoğrafsız gönderim, çok büyük gövde ve klasör dışına çıkma reddediliyor.
  - Masaüstünde kamera düğmesi gizleniyor.
- **Yapılmadı:** **Gerçek iPhone ve Android cihazda deneme.** Bilgisayardaki tarayıcı gerçek bir telefon kamerasını açamaz. Bunun için `telefonda-test.bat` hazırlandı: prototipi aynı Wi-Fi ağındaki telefondan açılabilir hâle getirir ve neyin deneneceğini listeler.

### Yayın sürümü için açık karar
Prototipte fotoğraflar diske yazılıyor. WordPress'te Contact Form 7 yüklenen dosyaları e-postaya ekledikten sonra siler, Flamingo da ekleri saklamaz. Hasar fotoğrafları kişisel veri içerir (plaka, ehliyet, kişiler). Bu yüzden nerede ve ne kadar süre tutulacakları, kimin erişeceği ve e-postayla gönderilip gönderilmeyeceği KVKK açısından ayrıca kararlaştırılmalı.

## Tutanak formu → doldurulmuş resmî PDF (YARIM, 2026-11-28)

**Karar:** Siteden çıkmadan, tutanak sorularını içeren bir formla bilgiler girilecek. Bilgiler **telefonda** (sunucuya gitmeden) resmî SBM tutanağının üzerine yazılacak ve PDF olarak indirilecek.

**Bitenler:**
- Resmî PDF: `assets/belgeler/kaza-tespit-tutanagi.pdf` (SBM, 24.09.2025, sha256 87734BAE…). Doldurulabilir alanı yok, zararlı öğe yok.
- İndirilen ve onaylanan kütüphaneler: `public/vendor/pdf-lib.min.js` (1.17.1, MIT), `public/vendor/fontkit.umd.min.js` (1.1.1, MIT), `assets/fonts/NotoSans-Regular.ttf` (OFL).
- Doldurma modülü: `public/js/tutanak-pdf.js`. Bütün alanların koordinatları resmî PDF'ten ölçüldü. Kapsadığı alanlar:
  - genel bilgiler ve 2 tanık
  - A/B sürücü, araç ve poliçe bilgileri
  - 15 kutucuğa X
  - hız ve fren izi
  - Yeşil Kart
  - araç türüne göre ilk darbe oku (otomobil, motosiklet, ağır vasıta)
  - kroki (PNG)
  - görüşler (5 satır)
  - İmza alanları **boş** bırakılıyor.
- Bilgisayarda test edildi: örnek verilerle PDF üretildi, Türkçe karakterlerde bozulma yok. Yerleşim önizlemeyle kontrol edildi, değerler doğru kutularda.

**Kalanlar:**
- [ ] `/kaza-tutanagi` form sayfası. Adımlar: kaza bilgileri → A aracı → B aracı → kaza durumu → darbe yeri ve kroki (parmakla çizim) → görüşler → "Tutanağı oluştur". Taslak sessionStorage'da tutulacak. Kütüphaneler yalnızca butona basılınca yüklenecek. Ardından indirme ve paylaşma.
- [ ] Kaza sayfasındaki e-Devlet kutusunu bu formun bağlantısıyla değiştir.
- [ ] Tarayıcıda CSP ile pdf-lib/fontkit'in çalıştığını test et (eval kullanıyorlarsa engellenir).
- [ ] Telefonda test (iOS indirme/paylaşma).
- [ ] `public/_test/tutanak-onizleme.html` (sahte örnek verili test önizlemesi) yayından önce silinmeli.
- [ ] Sayfada açıkça yazılacak: Bu PDF **yazdırılıp iki sürücü tarafından elle imzalanmalı.** Resmî forma göre ekran imzası yalnızca SBM uygulamalarında (e-Devlet, Sigortam360) geçerli.

## Dijital kaza tutanağı

Daha önceki çelişki (e-Devlet mi, SBM mi?) çözüldü. Tutanak **e-Devlet Kapısı mobil uygulamasından** dolduruluyor, kayıtlar **SBM**'ye ve sigorta şirketlerine aktarılıyor (AA, 23 Mayıs 2024).

Kullanım şartları:
- yalnızca 2 araç
- yaralanma veya ölüm yok
- alkol veya uyuşturucu yok
- kamu malına ya da üçüncü kişiye zarar yok
- iki aracın da trafik sigortası var
- sürücülerin araca uygun ehliyeti var
- araç kamu kurumuna ait değil
- telefonda konum açık
- e-Devlet'te iki aşamalı doğrulama aktif

Şartlar sağlanmıyorsa ya da zincirleme kazaysa kâğıt tutanak doldurulur veya 112 aranır.

**Hâlâ açık:**
- Duyuru 2024 tarihli. Şartların güncel hâli yayından önce turkiye.gov.tr veya SBM'den kontrol edilmeli.
- Hizmetin resmî adı ve doğrudan bağlantısı teyit edilmedi. Sayfada bağlantı yok, "teyit edilince eklenecek" etiketi var.

## Sigortam360 incelemesi

- sigortam360.com sitesinde adım adım bir kaza rehberi **yok**. Kaza tutanağı yalnızca mobil uygulamada var.
- Uygulama mağazası tanıtımına göre akış: e-Devlet ile giriş → kimlik ve ruhsat bilgileri → kaza fotoğrafları → isteğe bağlı video.
- Bu fikirlerden alınanlar: fotoğrafı merkeze koymak ve video önerisi. Bunlar 2. adımda yer alıyor. WhatsApp'tan "Fotoğrafları gönder" düğmesi de aynı akışın acenteye uyarlanmış hâli.
- Sigortam360 bir aracı (Sigortam.net) uygulaması. Hande Sigorta sitesinden ona bağlantı **verilmedi**.

## Doğrulanması gerekenler

- [ ] 5 iş günü bildirim süresinin AXA poliçe şartlarındaki karşılığı
- [ ] Dijital tutanak şartlarının 2026 itibarıyla güncel hâli ve doğrudan bağlantısı
- [ ] Reflektörün konacağı mesafe (kaynaklarda "en az 30 m")
- [ ] AXA'nın kendi hasar bildirim kanalları (uygulama, hat): sayfaya eklenmeli mi?

## Kaynaklar

- [AA: Kaza tespit tutanakları artık e-Devlet'ten oluşturulabilecek](https://www.aa.com.tr/tr/gundem/kaza-tespit-tutanaklari-artik-e-devletten-olusturulabilecek/3228057)
- [Ola Sigorta: Maddi hasarlı kazada araç çekme kuralları](https://www.olasigorta.com/sigorta-blog/maddi-hasarli-kazada-arac-cekme-kurallari)
- [Ola Sigorta: Kaza sonrası adım adım](https://www.olasigorta.com/sigorta-blog/kaza-sonrasi-adim-adim-yapmaniz-gerekenler)
- [Türkiye Sigorta: Kazadan hemen sonra ne yapılmalı](https://www.turkiyesigorta.com.tr/blog/arac/trafik-kazasindan-hemen-sonra-ne-yapilmali-adim-adim-hasar-rehberi)
- [Allianz: Hasar anında yapılacaklar (PDF)](https://www.allianz.com.tr/content/dam/onemarketing/aztr/allianz/pdf/arac-sigortalari/hasar-aninda-yapilacaklar.pdf)
- [Sigortam.net: Kaza yaptığımda ne yapmam gerekiyor?](https://www.sigortam.net/kaza-yaptigimda-ne-yapmam-gerekiyor)
- [Sigortam.net: Mobil kaza tespit tutanağı](https://www.sigortam.net/mobil-kaza-tespit-tutanagi-nedir)
- [Sigortam360 (App Store)](https://apps.apple.com/sn/app/sigortam360/id6444606935)
- [Av. Handan Sayan Özgül: Trafik kazasından sonra yapılması gerekenler](https://handansayanozgul.av.tr/trafik-kazasindan-sonra-yapilmasi-gerekenler/)
- [Ağanlar Sigorta: Tutanak el kitapçığı (PDF)](https://www.aganlarsigorta.com/tutanak-elkitapcigi.pdf)
- [Şehir Sigorta: Kaza tespit tutanağı nasıl doldurulur?](https://sehirsigorta.com/blog/kaza-tespit-tutanagi-nasil-doldurulur/)
- [Kaza Rehberi: Kaza anında yapılacaklar](https://kazarehberi.com.tr/bilgi-bankasi/kaza-aninda-yapilacaklar)
