# 01 · Kapsam ve Ana Karar

> Plan belgesi, 2026-12-01. Dizin: [README](README.md)

## Kısaca

- NOTLAR'daki panel ve dağıtım fikri, yürürlükteki **WordPress kararıyla (#15, #20) kısmen örtüşüyor**: WordPress'in kendi yönetim paneli zaten içerik düzenleme, görünürlük ve 2 adımlı giriş sunuyor.
- Bu yüzden plan **aşamalı** kuruldu. İlk aşamalar her durumda işe yarar ve şimdi başlanabilir. Sonraki aşamalar tek bir karara bağlı: yayın mimarisi ([AK-1](08-acik-konular.md#ak-1)).
- Üç bilgisayarlı "site / panel / veritabanı" dağıtımı bu ölçekte gereksiz ve riskli bulundu. Yerine **"dışarıda site, ofiste tek iç makine, bir de yedek"** öneriliyor ([02](02-mimari-ve-dagitim.md)).

## NOTLAR'daki maddelerin yorumu

| NOTLAR'da yazan | Planlanan karşılığı |
|---|---|
| "Bir admin paneli yapılacak… henüz basit bir şekilde erişilebilir" | **Aşama 1:** yalnızca aynı bilgisayardan (127.0.0.1) açılan panel; girişi şimdiki geçici e-posta + şifre girişidir (P45) |
| "ilerleyen zamanlarda e-posta 2 adımlı doğrulama (e-posta + şifre, sonra onay kodu)" | **Aşama 2:** kişiye özel hesap + parola + ikinci adım. İkinci adımın türü açık konu ([AK-2](08-acik-konular.md#ak-2)) |
| "poliçe seçenekleri, iletişim bilgileri, sayfa ve sekme görünürlükleri, sayfa içerikleri… elle değiştirilip yüklenebilecek" | Panelin **İçerik** bölümü: yapılandırılmış alanlar, taslak → önizle → yayımla, sürüm geçmişi ([05](05-yonetim-paneli.md)) |
| "Panel harici bir betik ile çalıştırılabilir" | Panel **ayrı bir süreçtir**, ayrı portta çalışır. Kapatılınca site etkilenmez (P1) |
| "farklı betikleri tek bir shell/bat ile daemon olarak çalıştırabilen/durdurabilen program" | `servis.mjs`: tek başlatıcı. Mevcut `baslat/durdur` betikleri onu çağırır (P5, [02](02-mimari-ve-dagitim.md#tek-başlatıcı)) |
| "kimisi anasayfayı, kimisi admin panelini, kimisi de güvenli veri tabanlarını" çalıştıran bilgisayarlar | Rol dosyasıyla dağıtım (P8). Önerilen yerleşim farklı: site dışarıda, panel + veri tek iç makinede, üçüncü makine yedek (P3, P4) |
| "önemli stack, donanım ve veri iletişim planları" | [02](02-mimari-ve-dagitim.md), [03](03-siber-guvenlik.md), [04](04-veri-yonetimi.md) |

NOTLAR'da geçmeyen ama plana eklenen: gelen kayıtların (teklif, hasar) takibi. Prototipte `/yonetim/teklifler` ve `/yonetim/hasar` zaten var; panel bunları devralır ve çalışan arayüzü olur.

## Bugünkü durum

- Prototip: bağımlılıksız Node.js sunucusu (`prototip/server.js`), içerik `content.js` içinde, kayıtlar `prototip/veri/` altında düz dosyalarda.
- `/yonetim/teklifler`, `/yonetim/teklifler.csv`, `/yonetim/hasar` sayfaları 2026-12-01'e kadar parolasızdı. Artık **geçici e-posta + şifre girişiyle** korunuyor (P45; hesaplar `prototip/hesaplar.json` içinde düz metin, 2 örnek yönetici). Kalan açık: `telefonda-test` betikleri ve `HOST=0.0.0.0` sunucuyu Wi-Fi ağına açar; giriş düz HTTP olduğundan şifre ağda okunabilir. → P9 ile kapatılır. Ayrıntı: [03](03-siber-guvenlik.md#geçici-giriş-uygulandı-2026-12-01).
- Bu bilgisayardaki Node sürümü 26.13.0. 11 Kasım 2026 güvenlik sürümü 26.13.1 ([03](03-siber-guvenlik.md#node-sürümü)). → Aşama 0'da güncellenir (P7).
- Hasar formu isteğe bağlı **plaka** alıyor. "Formda plaka istenmez" kuralı teklif formu için yazılmıştı; hasar formu için ayrıca teyit edilmeli ([AK-5](08-acik-konular.md#ak-5)).

## WordPress kararıyla ilişki

Karar #20'ye göre yayın sitesi WordPress olacak. Üç yol var:

| | A · Yalnız WordPress | B · Node, WordPress'in yerine | C · Karma |
|---|---|---|---|
| Ne demek | İçerik ve form kayıtları WordPress panelinde (Flamingo). Özel panel yayına çıkmaz | Prototip yayın sitesine dönüşür, özel panel onun paneli olur | Site WordPress. Kayıt takibi için ofiste küçük bir iç araç |
| 2 adımlı giriş | Resmî "Two-Factor" eklentisi (e-posta kodu, TOTP, yedek kod) | Kendi yazdığımız giriş | WordPress: eklenti. İç araç: kendi girişimiz |
| Saldırı yüzeyi | WordPress çekirdeği + ~8 eklenti, otomatik güncellenir | Kendi kodumuz, bağımsız denetimden geçmemiş | WordPress + yalnız ofis ağında çalışan araç |
| Bakım yükü | En düşük | En yüksek. Sürekli ulaşılabilir bir geliştirici gerekir | Orta |
| Maliyet | Yalnız hosting | Türkiye'de VPS + geliştirici | Hosting + mevcut bir ofis bilgisayarı |
| Veri nerede | Türkiye'deki hosting | Türkiye'deki VPS | Hosting + ofis |
| Ne zaman doğru | Kayıt takibi Flamingo + e-posta ile yürüyorsa | Site, WordPress'in yapamayacağı bir şey gerektirirse (teklif motoru, müşteri portalı) | Durum takibi, hatırlatma, not gibi ihtiyaçlar Flamingo'yu aşarsa |

**Öneri:** Karar #20 geçerli kalır. Kısa vadede **A**, kayıt takibi büyürse **C**. **B** için bugün gerekçe yok. Son söz site sahibinde: [AK-1](08-acik-konular.md#ak-1).

Bu yüzden planın ilk aşamaları üç yolda da boşa gitmeyecek işlerden seçildi.

## Aşamalar

| Aşama | İş | Neye bağlı | Hangi yolda işe yarar |
|---|---|---|---|
| **0 · Sağlamlaştırma** | Geçici giriş (**yapıldı**), `/yonetim` sayfalarını ağa kapat, Node'u güncelle, içeriği veri dosyasına ayır | Hiçbir şeye. **Şimdi yapılabilir** | A, B, C |
| **1 · Yerel panel** | Ayrı süreçte, yalnız 127.0.0.1'de, geçici girişli panel: içerik düzenleme + kayıt kutusu. Tek başlatıcının basit hâli | Aşama 0 | A (prototip metinleri panelden netleşir, sonra WordPress'e aktarılır), B, C |
| **2 · Hesaplar ve güvenli giriş** | Kişiye özel hesap, parola + ikinci adım, roller, işlem günlüğü, ofis ağında HTTPS | [AK-2](08-acik-konular.md#ak-2); gerçek kişisel veri girmeden önce [AK-3](08-acik-konular.md#ak-3) | B, C |
| **3 · Kalıcı servis ve dağıtım** | `servis.mjs install`, rol dosyası, şifreli gece yedeği, sağlık kontrolü | Aşama 2; donanım ([AK-10](08-acik-konular.md#ak-10)) | B, C |
| **4 · Yayınla bütünleşme** | Kayıtların yayın sitesinden iç makineye aktarımı | [AK-1](08-acik-konular.md#ak-1), [AK-8](08-acik-konular.md#ak-8) | B, C |

A yolu seçilirse plan Aşama 1'de durur: panel yalnızca prototip aracı olarak kalır, yayında WordPress paneli kullanılır.

## Kapsam dışı (bilerek)

- Müşteri girişi, müşteri portalı, çevrimiçi ödeme, teklif fiyatı hesaplama.
- Site içi analitik, e-posta/SMS toplu gönderim aracı (İYS yükümlülüğü doğurur, [04](04-veri-yonetimi.md#ticari-ileti)).
- Ofis bilgisayarlarından internete site yayınlamak ([02](02-mimari-ve-dagitim.md#neden-ofisten-yayın-yok)).
- npm paketi, harici CDN, harici font (CLAUDE.md kuralı sürer).
