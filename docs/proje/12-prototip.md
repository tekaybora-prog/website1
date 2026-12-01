# 12 · Yerel Prototip

> Oluşturulma: 2026-11-28

## Ne bu?

Yeni sitenin tıklanabilir bir prototipi. Yalnızca bu bilgisayarda çalışır, internete açık değildir. Amaç, WordPress'e geçmeden önce düzeni, akışı ve metinleri birlikte netleştirmek. Onaylanan tasarım daha sonra WordPress blok temasına dönüştürülecek ([11](11-teknoloji-secimi.md)).

## Çalıştırma

| İş | Nasıl |
|---|---|
| Başlat | Windows: proje klasöründeki **`baslat.bat`** dosyasına çift tıkla. Linux/macOS: terminalde `./baslat.sh`. Tarayıcıda http://localhost:3030 açılır. |
| Durdur | Windows: **`durdur.bat`** dosyasına çift tıkla. Linux/macOS: `./durdur.sh`. |
| Gereken | Node.js 18+ (bu bilgisayarda 24 kurulu). Ek paket kurulumu yok. |

- Windows'ta sunucu küçültülmüş bir pencerede çalışır, hata olursa o pencereye bakılır. Linux/macOS'ta arka planda çalışır, hata mesajları `prototip/.prototip.log` dosyasına yazılır.
- `durdur.bat` / `durdur.sh` yalnızca 3030 portundaki `node` sürecini kapatır, başka programlara dokunmaz.
- Sunucu yalnızca `127.0.0.1` adresinde dinler, ağdaki başka cihazlar erişemez.

## Sayfalar

| Adres | İçerik |
|---|---|
| `/` | Ana sayfa: sağlık odaklı başlık + hızlı teklif formu, sağlık kartları, Tamamlayıcı/Özel karşılaştırma, diğer 7 ürün, Nasıl çalışır, Kaza bandı, Neden biz, SSS, iletişim |
| `/sigorta/<ürün>` | **"Teklif Al" sekmesi:** kısa özet (ne işe yarar, kimler için, hazırlanacaklar) ve ürün seçili teklif formu. Mobilde form önce gelir |
| `/sigorta/<ürün>/detaylar` | **"Detaylar" sekmesi:** giriş, "Neleri kapsar?" kutuları, "Bilmeniz gerekenler", ürüne özel SSS, yanda "Kısa bilgiler" ve teklif kartı. Tamamlayıcı ve Özel Sağlık'ta karşılaştırma da var |
| `/teklif` | Teklif sayfası (`?urun=kasko` ile ürün seçili açılır) |
| `/kaza-sonrasi` | Kaza sonrası adımlar. Dijital tutanak bağlantısı kapalı, doğrulanınca eklenecek |
| `/hakkimizda`, `/iletisim` | Yer tutucularla |
| `/kvkk`, `/gizlilik-politikasi`, `/cerez-politikasi`, `/ticari-ileti-onayi` | Yasal metin taslakları (`prototip/yasal.js`), hukukçu/AXA kontrolü bekliyor |
| `/yonetim/giris` | **Yalnızca prototip:** yönetim girişi (e-posta + şifre). Hesaplar `prototip/hesaplar.json` dosyasında |
| `/yonetim/teklifler` | **Yalnızca prototip, giriş gerekir:** gelen talepler, "pazarlama izni olanlar" filtresi, CSV indirme |
| `/yonetim/hasar` | **Yalnızca prototip, giriş gerekir:** hasar bildirimleri ve fotoğrafları |
| `/tekne_sigortasi.html` vb. | 301 yönlendirme örneği (eski adres → yeni adres) |

## Gezinme kuralları

- Ana sayfada ve listelerde **"Teklif al"** düğmesi `/sigorta/<ürün>`, **"İncele"** düğmesi `/sigorta/<ürün>/detaylar` adresine gider. Ürün kartının geri kalanına tıklamak da Teklif sekmesini açar.
- Menüdeki ürün bağlantıları Teklif sekmesini açar.
- Ürünlerimiz menüsünde açıklamalar kapalıdır. Bu davranış **tüm sütunlarda** (Sağlık, Araç, Ev, İşyeri ve Tekne) aynıdır: fare bir sütuna girince (ya da klavye odağı sütuna gelince) o sütundaki **tüm açıklamalar birlikte** kayarak açılır, sütundan çıkınca kapanır. Fare üzerindeki **satır** ayrıca maviye döner. Sütun zemini de fare üzerindeyken renk değiştirir. Fare üzerindeki **sütun yumuşak bir animasyonla genişler** (yaklaşık 0,45 sn), diğer sütunlar daralır. Menünün toplam genişliği ve yüksekliği sabit kalır, yalnızca sütunların eni değişir. Fare ayrılınca sütunlar eski oranlarına döner. Mobilde genişleme yoktur. Sağlık dışındaki ürünlerin menü açıklamaları `content.js` içinde `menuShort` alanındadır. "Hareketi azalt" ayarı açıksa animasyon kapanır.

## Referanslardan alınanlar (yalnızca işlev, metin kopyalanmadı)

- **Özmen Sigorta:** her ürünün ayrı sayfası, ürün kartları, "Nasıl çalışır" adımları, SSS, yüzen WhatsApp düğmesi, sabit telefon.
- **Vizyon Sigorta:** üst kısımda ürün seçimi, sade ikonlu ürün kutuları, iletişim formu ve çalışma saatleri bloğu.
- **Alınmayanlar:** TC kimlik no / plaka isteyen form, fiyat karşılaştırma, birden fazla şirket, üyelik/giriş, ilçe sayfaları, müşteri yorumları (gerçek ve izinli olmadıkça).

## Teknik

```
prototip/
├── server.js       ← Node sunucusu (bağımlılık yok), yönlendirmeler, form API
├── content.js      ← site bilgileri, 10 ürün, SSS (metinler TASLAK)
├── pages.js        ← sayfa şablonları
├── yasal.js        ← KVKK, gizlilik, çerez ve ticari ileti metinleri (TASLAK)
├── hesaplar.json   ← yönetim girişi hesapları (düz metin şifre, depoya girmez)
├── giris-test.js   ← giriş denetimi: node prototip/giris-test.js
├── public/         ← css/site.css, js/site.js, vendor/ (görseller burada değil: ../assets/)
└── veri/           ← teklifler.jsonl ve hasar/ (yerel test kayıtları, depoya girmez)
```

- **Form:** Ad, telefon, ürün, not, zorunlu KVKK onayı ve isteğe bağlı pazarlama onayı. Doğrulama hem tarayıcıda hem sunucuda yapılıyor. JavaScript kapalıyken de çalışır. Spam'e karşı gizli tuzak alanı var.
- **Erişilebilirlik:** `lang="tr"`, "içeriğe geç" bağlantısı, landmark'lar, her alanda `label`, hata mesajları alana bağlı (`aria-describedby`), en az 44px dokunma hedefleri, görünür odak çerçevesi.
- **Gizlilik:** Harici font ve analitik yok. Tek çerez, çerez tercihini tutan zorunlu `hs_cerez_tercihi` (180 gün). İlk ziyarette tam ekran çerez paneli açılır (karar #38). Google Haritalar yalnızca tıklayınca ya da işlevsel çerez izniyle yüklenir. Formda IP adresi kaydedilmiyor.
- **Çerez panelini yeniden görmek için:** tarayıcıda site çerezlerini silin ya da alt bilgideki "Çerez ayarları"na tıklayın.
- **Yönetim girişi (geçici, karar #44):** `hesaplar.json` okunabilir bir listedir (`ad`, `eposta`, `sifre`, `rol`); hesap eklemek ya da şifre değiştirmek için dosya düzenlenir, sunucuyu yeniden başlatmak gerekmez. Dosya yoksa giriş sayfası uyarı gösterir ve kimse giremez. Oturum 8 saat sürer; aynı e-posta için 5 hatalı denemeden sonra 15 dakika kilitlenir. Şifreler düz metin durduğu için bu dosyaya **yalnız prototipe özel şifre** yazılır. Sınırları ve sonraki adımlar: [docs/plans/03](../plans/03-siber-guvenlik.md#geçici-giriş-uygulandı-2026-12-01).
- **Güvenlik başlıkları:** CSP, nosniff, frame engeli. CSV dışa aktarımında Excel formül enjeksiyonuna karşı koruma var.
- **Renkler:** `#00008F` ana renk. `#FF1721` yalnızca sayfanın en üstündeki ince çizgide.

## Yer tutucular (site sahibinden beklenenler)

`content.js` içinde: WhatsApp numarası (`90XXXXXXXXXX`), adres, çalışma saatleri, acente unvanı, levha kayıt no, e-posta doğrulaması. Ayrıca logo, fotoğraflar, Hakkımızda metni ve rakamlar. Dijital tutanak bağlantısı da bekleniyor.

## Doğrulananlar (2026-11-28)

- Bütün sayfalar 200, bilinmeyen adresler 404 döndü. Klasör dışına çıkma (`/../server.js`) engellendi.
- Eski adres yönlendirmesi çalışıyor: `/tekne_sigortasi.html` → 301 → `/sigorta/tekne-sigortasi`.
- Form: boş gönderimde alan hataları gösterildi ve odak ilk hatalı alana gitti. Geçerli gönderimde kayıt dosyaya yazıldı ve teşekkür sayfası açıldı.
- Masaüstü (1024px) ve mobil (375px) görünüm kontrol edildi. Mobil menü ve ürün alt menüsü çalışıyor. Konsolda hata yok.
- `baslat.bat` / `durdur.bat` çalıştırıldı ve durdurup yeniden başlatma denendi.
- **Yapılmadı:** PageSpeed / Lighthouse ölçümü, ekran okuyucu testi.
