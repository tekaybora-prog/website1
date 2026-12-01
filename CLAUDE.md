# CLAUDE.md: Hande Sigorta Web Sitesi Yenileme

Bu klasör, **handesigorta.com.tr** sitesinin yeniden yapımına ait çalışma alanıdır. Eski statik site kaldırılıp yerine aynı alan adında bir **WordPress** sitesi kuruluyor. Site sahibi teknik değil. Ona her zaman **Türkçe**, sade ve adım adım yazılır.

## Önce oku

1. [docs/proje/00-proje-ozeti.md](docs/proje/00-proje-ozeti.md): amaç, temel bilgiler, mevcut aşama
2. [docs/proje/kararlar.md](docs/proje/kararlar.md): alınmış kararlar. Bunlar **tekrar tartışılmaz.**
3. [docs/proje/acik-isler.md](docs/proje/acik-isler.md): sırada ne var

Konu dosyaları `docs/proje/01…10` altında. Dosya alışverişi için kurallar [docs/README.md](docs/README.md) içinde.

## Projenin özü

- **Asıl amaç:** Ziyaretçi kafası karışmadan aradığı sigorta için kolayca teklif alabilmeli.
- Ana sayfada üstte **Teklif Al** ve **WhatsApp** butonları var, altında **yalnızca 10 ürün**: Tamamlayıcı Sağlık, Özel Sağlık, Seyahat Sağlık, Trafik, Kasko, Yeşil Kart, DASK, Konut, İşyeri, Tekne.
- **Teklif ve iletişim 7/24 açıktır** (online form, WhatsApp, hasar bildirimi). Bu her sayfada belirgin olmalıdır. Telefon yalnızca mesai saatlerinde (hafta içi 08:00 – 17:00) açıktır. Telefon için 7/24 ya da "X dakikada dönüş" gibi vaatler yazılmaz.
- **Sağlık ürünleri her yerde önceliklidir** (menü, ana sayfa, formlar, SSS, listeler). Yeni bir bölüm ya da sayfa eklenirken sağlık önce gelir. Ayrıntı: [docs/proje/04-urunler.md](docs/proje/04-urunler.md).
- Site bireysel/kurumsal olarak ikiye **ayrılmaz**. İlçe sayfası yapılmaz.
- Firma **yalnızca AXA** acentesi. "Birden fazla şirketten teklif" gibi iddialar yazılmaz.
- Form kayıtları çapraz satış için saklanır. Bunun için yalnızca pazarlama onayı verenlerin kaydı kullanılır.

## Kesin kurallar

### Güvenlik
- **Şifre, kullanıcı adı, `cpsess…` oturum bağlantısı, API anahtarı hiçbir dosyaya yazılmaz.** Kullanıcı yapıştırırsa kaydedilmez, kullanıcıya bunu değiştirmesi hatırlatılır.
- Claude, cPanel'e ya da WordPress paneline **kullanıcının bilgileriyle giriş yapmaz**. Panel işlemlerini kullanıcı yapar, Claude adım adım anlatır, kullanıcı da ekran görüntüsü gönderir.
- Geri dönüşü olmayan işlemlerde (silme, yayına alma) önce uyarılır ve neyin etkileneceği açıkça yazılır. Alan adı silinmez. `.well-known` ve `cgi-bin` klasörlerine dokunulmaz.

### Teknoloji
- Yapı: WordPress + hafif blok teması + Contact Form 7/Flamingo. Ayrıntı ve gerekçe: [docs/proje/11-teknoloji-secimi.md](docs/proje/11-teknoloji-secimi.md).
- PHP en az 8.4.28 veya 8.5.13 olmalı. 8.2 ve altı önerilmez.
- Eklenti sayısı yaklaşık 8 ile sınırlı. Yeni eklenti önermeden önce gerekçesi yazılır ve güncel açık durumu kontrol edilir. Pro veya ücretli ek paketler, sayfa oluşturucular ve "Database for Contact Form 7" kullanılmaz.

### İçerik
- Referans site (ozmensigorta.com) **yalnızca işlev olarak** örnek alınır. Metin kopyalanmaz.
- Ürün metinleri **basit, açık, net** yazılır. Kapsam ayrıntısı verilmez. Yayından önce AXA şartlarıyla kontrol edilmesi gerektiği not edilir.
- **Uydurma** yorum, rakam, logo, fotoğraf ya da sertifika kullanılmaz. Eksikse yer tutucu bırakılır: `[LOGO]`, `[RUHSAT NO]`, `90XXXXXXXXXX` gibi.
- Doğrulanmamış dış bağlantı (örn. e-Devlet / SBM tutanak adresi) konmaz.
- Formda TC kimlik no veya plaka istenmez. Alanlar: ad, telefon, ürün, not, KVKK onayı ve isteğe bağlı pazarlama onayı.
- Hukuki konularda (KVKK, İYS) yalnızca genel bilgi verilir ve "hukukçuya/AXA'ya danışın" denir.

### Tasarım
- Renkler: `#00008F` ana renk. `#FF1721` **yalnızca ince vurgu çizgisinde** kullanılır, butonlarda kullanılmaz (kontrast).
- Erişilebilirlik hedefi **90+** (eski site 45 almıştı). `lang="tr"`, anlamlı etiketler, `alt`, `label`, yeterli kontrast ve büyük dokunma hedefleri şart.
- Mobil öncelikli tasarlanır.

## Prototip

- `prototip/` klasöründe bağımlılığı olmayan bir Node.js sunucusu var. Başlatmak için `baslat.bat` (Linux/macOS: `baslat.sh`), durdurmak için `durdur.bat` (Linux/macOS: `durdur.sh`) kullanılır. Adres http://localhost:3030 (yalnızca 127.0.0.1). Ayrıntı: [docs/proje/12-prototip.md](docs/proje/12-prototip.md).
- İçerik `prototip/content.js`, şablonlar `prototip/pages.js` dosyasında. `server.js` ya da `pages.js` değişirse sunucu yeniden başlatılır. CSS ve JS değişikliklerinde sayfayı yenilemek yeterli.
- npm paketi eklenmez. Harici font, CDN ya da analitik yüklenmez. Tek istisna Google Haritalar: yalnızca ziyaretçi "Haritayı göster" düğmesine basınca yüklenir (`mapWidget()`), sayfa açılışında Google'a istek gitmez.
- Görseller, sembol, favicon, font ve PDF'ler kökteki `assets/` klasöründedir ve `/assets/...` adresinden sunulur (adlandırma: [assets/README.md](assets/README.md)). Fotoğraflar `assets/img/` içindedir. Yalnızca lisansı uygun stok fotoğraflar (Unsplash, Unsplash+ hariç) ya da site sahibinin kendi fotoğrafları kullanılır. Yeni fotoğraf indirmeden önce dosya adı, kaynak ve boyut bildirilip onay alınır. Kurallar ve kaynak listesi: [docs/proje/13-gorseller.md](docs/proje/13-gorseller.md). Fotoğraflar `photo()` yardımcısıyla eklenir (srcset, width/height, lazy).
- **Fotoğraflarda yerli görünüm önceliklidir:** Türkiye'de çekilmiş mekânlar (İstanbul, Ege vb.) ve yerli görünümlü kişiler seçilir, özellikle İletişim gibi insan odaklı sayfalarda. Kişilerin uyruğu doğrulanamadığı için bu konuda iddiada bulunulmaz.
- `/yonetim` sayfaları geçici bir e-posta + şifre girişiyle korunur (karar #44). Hesaplar `prototip/hesaplar.json` içinde düz metin durur ve depoya girmez. Bu dosyaya yalnız prototipe özel örnek şifreler yazılır; yukarıdaki "şifre hiçbir dosyaya yazılmaz" kuralı gerçek hesaplar (cPanel, WordPress, e-posta) için aynen geçerlidir. Şifreler sohbette yazılmaz. Sınırları: [docs/plans/03-siber-guvenlik.md](docs/plans/03-siber-guvenlik.md). Denetim: `node prototip/giris-test.js`.
- `prototip/veri/` test kayıtları içindir (teklifler ve hasar fotoğrafları), depoya girmez. Test bittiğinde temizlenir.
- Telefonda test: `telefonda-test.bat` (Linux/macOS: `telefonda-test.sh`) prototipi aynı Wi-Fi ağına açar (HOST=0.0.0.0). Yalnızca güvenilir ağda kullanılır, iş bitince `durdur.bat` / `durdur.sh` çalıştırılır.
- Telefon özelliklerinde tarayıcı sınırlarına uyulur ve kullanıcıya açıkça söylenir. Örneğin bir web sitesi aramayı kendiliğinden başlatamaz, `tel:` bağlantısı her zaman bir onay ister.
- Prototip, sonradan WordPress blok temasına dönüştürülecek şekilde sade tutulur.

## Çalışma biçimi

- Her yeni kararı `docs/proje/kararlar.md` dosyasına ekle. Biten ya da yeni çıkan işleri `docs/proje/acik-isler.md` dosyasında güncelle.
- Kullanıcıdan gelen dosyalar `docs/gelen/` klasöründe, Claude'un ürettikleri `docs/giden/` klasöründe tutulur. İşletmeye özel belgeler (levha no rehberi, AXA yazışmaları) `docs/ozel/` içinde durur ve depoya girmez. Ayrıntı: [docs/README.md](docs/README.md).
- Yeni bir dosya türü oluşunca depoya girip girmeyeceği [docs/proje/14-gitignore-kilavuzu.md](docs/proje/14-gitignore-kilavuzu.md) ile kontrol edilir.
- `NOTLAR.md` işlenmeden önce `NOTLAR/YYYY-AA-GG_NOTLAR.md` olarak kopyalanır; yapılan maddeler güncel dosyadan çıkarılır.
- Kullanıcıya bir seferde **tek, net bir sonraki adım** sorulur.
- Claude'da (claude.ai) üretilmiş çalışmalar:
  - Ana sayfa taslağı: https://claude.ai/artifact/JjxJad7bj5uoKDDordQTA2
  - Ürün sayfası metinleri: https://claude.ai/artifact/72NTvCYbeLamd9spyxWS2q
