# 07 · Uygulanabilir Kararlar

> Plan belgesi, 2026-12-01. Dizin: [README](README.md). Açık konular: [08](08-acik-konular.md).

Buradaki kararlar **verildi**. Ölçüt: hangi yayın mimarisi seçilirse seçilsin geçerli olması ve site sahibinden, hukukçudan ya da AXA'dan bilgi beklememesi. Site sahibi itiraz ederse karar [08](08-acik-konular.md)'e taşınır.

"Aşama" sütunu kararın ne zaman uygulanacağını gösterir ([01](01-kapsam-ve-ana-karar.md#aşamalar)).

## Mimari ve dağıtım → [02](02-mimari-ve-dagitim.md)

| # | Karar | Aşama |
|---|---|---|
| P1 | Panel ayrı süreçtir, ayrı portta çalışır; kaldırılınca site etkilenmez | 1 |
| P2 | Panel internete açılmaz: önce yalnız 127.0.0.1, sonra yalnız ofis ağı | 1 → 2 |
| P3 | Ofis bilgisayarları dışarıdan bağlantı kabul etmez; ofisten site yayınlanmaz | 3 |
| P4 | Panel ve kayıt deposu aynı iç makinededir; ayrı veritabanı bilgisayarı kurulmaz, ek bilgisayar yedek içindir | 2 |
| P5 | Tek başlatıcı: `node servis.mjs <start\|stop\|status\|log\|install\|uninstall> <rol>`. Mevcut `baslat/durdur/headless/telefonda-test` betikleri onu çağırır | 1 |
| P6 | Kalıcı çalıştırma: Linux'ta systemd, Windows'ta Görev Zamanlayıcı. NSSM, WinSW, tek dosya uygulama (SEA) ve PID dosyalı kalıcı servis kullanılmaz | 3 |
| P7 | Node 26 LTS; güvenlik sürümü çıkınca hemen güncellenir. npm paketi eklenmez | 0 |
| P8 | Roller makineye özel `rol.env` ile belirlenir; dosya depoya girmez, bilgisayarlar arasında kopyalanmaz; gizli değerler ilk çalıştırmada üretilir | 3 |

## Siber güvenlik → [03](03-siber-guvenlik.md)

| # | Karar | Aşama |
|---|---|---|
| P9 | Site süreci `/yonetim` yollarını yalnız 127.0.0.1'de sunar; panel gelince bu yollar siteden kalkar | **0** (bekliyor) |
| P45 | **Geçici giriş:** e-posta + şifre; hesaplar `prototip/hesaplar.json` içinde düz metin, dosya depoya girmez; 2 örnek yönetici hesabı. Yalnız test verisiyle geçerli; Aşama 2'de P10–P15 ile değişir | **0 · uygulandı (2026-12-01)** |
| P10 | Kişiye özel hesap; ortak hesap yok. İlk yönetici komut satırından oluşturulur | 2 |
| P11 | Parola: scrypt (N=2^17, r=8, p=1), en az 12 karakter, bileşim ve dönemsel değiştirme zorunluluğu yok, yaygın parola listesi, yapıştırma serbest | 2 |
| P12 | İkinci adım her hesapta zorunlu; kurtarma kodları verilir; sıfırlama ikinci adımı atlamaz; "bu cihaza güven" yok. (Tür: [AK-2](08-acik-konular.md#ak-2)) | 2 |
| P13 | Oturum sunucu tarafında; `__Host-` çerezi, `Secure`, `HttpOnly`, `SameSite=Strict`; boşta 30 dk, mutlak 8 saat; bitmeden uyarı | 2 |
| P14 | CSRF: `Sec-Fetch-Site` + `Origin` kapısı; GET hiçbir şeyi değiştirmez | 2 |
| P15 | Deneme sınırı hesaba bağlı, artan beklemeli; tek tip hata mesajı; CAPTCHA yok | 2 |
| P16 | Panel güvenlik başlıkları (nonce'lu CSP, `no-referrer`, `noindex`, `no-store`) | 1 |
| P17 | Dosya yükleme: JPEG/PNG/WebP (hasar için HEIC), SVG yok, rastgele ad, web kökü dışı, her okumada yetki kontrolü | 1 → 2 |
| P18 | İşlem günlüğü yalnız eklenir, panelden değiştirilemez; parola, kod ve müşteri verisi yazılmaz | 2 |
| P19 | Ofis ağında HTTPS (ofise özel kök sertifika); düz HTTP ve `node:http2` yok | 2 |
| P20 | E-posta yalnız bildirim içindir, kişisel veri içermez; hosting posta kutusundan TLS ile gönderilir | 2 |

## Veri yönetimi → [04](04-veri-yonetimi.md)

| # | Karar | Aşama |
|---|---|---|
| P21 | Kayıtlar iç makinede tek `node:sqlite` dosyasında (WAL). Sitede yalnız çekilmemiş kayıtlar durur. Aşama 1'de bugünkü dosyalar kalır | 2 |
| P22 | Tam disk şifreleme zorunlu. Hasar alanları, hasar fotoğrafları ve teklif notu AES-256-GCM ile şifrelenir; anahtar proje ve veri klasörünün dışında | 2 |
| P23 | Hasar kayıtları ayrı depoda, ayrı yetkiyle; çapraz satış listesine hiçbir koşulda girmez | 2 |
| P24 | Çapraz satış listesi yalnız pazarlama onayı olan teklif kayıtlarından oluşur; onay geri alınınca kayıt listeden düşer | 2 |
| P25 | Her onay için: zaman, metin sürümü, form adresi, kanal, alıcı türü, İYS durumu, geri alma tarihi saklanır | 2 |
| P26 | Saklama mekanizması: tür başına süre ayarı, günlük otomatik silme, silme günlüğü (en az 3 yıl), dönüşümlü yedek. (Süreler: [AK-3](08-acik-konular.md#ak-3)) | 2 |
| P27 | Yedek: her gece şifreli anlık görüntü ikinci makineye, haftada bir ofis dışı kopya, üç ayda bir geri yükleme testi | 3 |
| P28 | KVKK başvuru araçları: kişiyi bul, dışa aktar, düzelt, sil, başvuru kaydı | 2 |
| P29 | Tek sayfalık ihlal müdahale planı ve ihlal kayıt defteri hazırlanır (72 saat kuralı) | 2 |
| P30 | Dışa aktarma gerekçelidir, günlüğe yazılır, varsayılanı "pazarlama onayı olanlar"dır; hasar kayıtları toplu dışa aktarılmaz | 2 |
| P31 | Kişisel veri yurt dışındaki bir hizmetten geçmez ve orada saklanmaz (tünel, bulut yedek, yabancı form/e-posta aracı yok) | 0 |

## Yönetim paneli → [05](05-yonetim-paneli.md)

| # | Karar | Aşama |
|---|---|---|
| P32 | Tek düz menü: Bugün · Kayıtlar · İçerik · Kullanıcılar · İşlem günlüğü · Hesabım. İçerik ile Kayıtlar ayrıdır | 1 |
| P33 | İki rol: yönetici ve çalışan. Salt okunur rol ve "dört göz" onayı yok | 2 |
| P34 | İçerik yapılandırılmış alanlarla düzenlenir; HTML ve zengin metin düzenleyici yok | 1 |
| P35 | Taslak → Önizle → Yayımla; her yayımlamada tam kopya; fark görünümü; tek tıkla eski sürüme dönüş | 1 |
| P36 | Kayıt hattı: Yeni → Arandı → Teklif verildi → Kazanıldı / Kaybedildi (neden zorunlu). Tablo dar ekranda karta dönüşür; sürükle-bırak yok | 1 |
| P37 | Telefon listelerde maskelidir; gösterme günlüğe yazılır | 2 |
| P38 | Panel WCAG 2.2 AA'ya uyar; kod girişi tek alandır, yapıştırma serbesttir | 1 |
| P39 | Sunucuda çizilen HTML, POST → yönlendirme → GET; JavaScript olmadan çalışır; site ile aynı CSS | 1 |
| P40 | Türkçe biçimler: `GG.AA.YYYY`, 24 saat, Türkçe sıralama, harf dönüşümü şablonda | 1 |

## Ziyaretçi arayüzü → [06](06-ziyaretci-arayuzu.md)

| # | Karar | Aşama |
|---|---|---|
| P41 | İçerik `content.js` içinden `icerik/yayin.json`, `taslak.json` ve `surumler/` dosyalarına ayrılır; site yeniden başlatılmadan yeni içeriği okur | **0** |
| P42 | Sunucuda zorlanan korumalar: en az bir ürün görünür, sağlık önce, yasal sayfalar kapatılamaz, telefon ve bağlantı doğrulaması, her çıktı kaçışlanır | 1 |
| P43 | Yeni ziyaretçi özellikleri: ürün/sekme/sayfa görünürlüğü, duyuru bandı, tatil-mesai notu | 1 |
| P44 | Gizlenen ürünün adresi ürünler bölümüne geçici yönlenir (302), 404 vermez | 1 |

## Yol haritası

### Aşama 0 · Sağlamlaştırma (şimdi yapılabilir)

Hiçbir açık konuya bağlı değil.

0. ~~**P45:** `/yonetim` sayfalarına geçici e-posta + şifre girişi.~~ Yapıldı (2026-12-01). Ayrıntı ve sınırları: [03](03-siber-guvenlik.md#geçici-giriş-uygulandı-2026-12-01).
1. **P9:** `/yonetim` yollarını 127.0.0.1 dışına kapat. Küçük bir değişiklik; `telefonda-test` kullanılırken giriş sayfasının ve şifrenin düz HTTP ile ağa açılmasını önler.
2. **P7:** Node'u 26.13.1 ya da sonrasına güncelle; betiklerdeki "Node 18+" kontrolünü yükselt.
3. **P41:** İçeriği `content.js` içinden veri dosyasına ayır. Sitenin görünümü değişmez.
4. `acik-isler.md` içindeki Lighthouse ölçümünü yap (sonradan karşılaştırmak için).

Bitti sayılır: site aynı görünür; `HOST=0.0.0.0` ile `/yonetim/teklifler` 404 döner; `yayin.json` elle değiştirilince sayfa yenilemede yeni metin görünür.

### Aşama 1 · Yerel panel

Bağlı olduğu: Aşama 0.

1. P5: `servis.mjs` (geliştirme kipi) ve betiklerin ona bağlanması.
2. P1, P2, P16: ayrı süreçte, yalnız 127.0.0.1'de panel iskeleti.
3. P32, P34, P35, P39, P40, P42: İçerik bölümü.
4. P43, P44: görünürlük, duyuru, tatil notu.
5. P36: Kayıtlar bölümü (bugünkü `/yonetim` sayfalarının yerine).
6. P38: erişilebilirlik kontrolü.

Bitti sayılır: site sahibi panelden bir ürün metnini değiştirip önizleyip yayımlayabilir, eski sürüme dönebilir; panel başka bir cihazdan açılamaz.

### Aşama 2 · Hesaplar ve güvenli giriş

Bağlı olduğu: [AK-2](08-acik-konular.md#ak-2). Gerçek müşteri verisiyle kullanmadan önce: [AK-3](08-acik-konular.md#ak-3), [AK-4](08-acik-konular.md#ak-4), [AK-5](08-acik-konular.md#ak-5).

P10–P15, P17–P26, P28–P30, P33, P37.

Bitti sayılır: iki kişi kendi hesabıyla girer; çalışan İçerik'i göremez; her görüntüleme ve dışa aktarma günlükte; süresi dolan test kaydı kendiliğinden silinir ve silme günlüğüne düşer.

### Aşama 3 · Kalıcı servis ve dağıtım

Bağlı olduğu: [AK-10](08-acik-konular.md#ak-10).

P3, P6, P8, P27; sağlık kontrolü ve hata e-postası.

Bitti sayılır: iç makine yeniden başlatılınca panel kendiliğinden açılır; gece yedeği ikinci makinede oluşur; yedekten başka bir bilgisayara geri yükleme denenmiş ve yazılmıştır.

### Aşama 4 · Yayınla bütünleşme

Bağlı olduğu: [AK-1](08-acik-konular.md#ak-1), [AK-8](08-acik-konular.md#ak-8).

Kayıtların yayın sitesinden iç makineye aktarımı.

## Hemen yapılacak tek adım

**Aşama 0, madde 1 (P9).** Geçici giriş sayfaları parolasız olmaktan çıkardı; kalan açık, `telefonda-test` sırasında şifrenin düz HTTP ile Wi-Fi'dan geçmesidir. P9 bunu kapatır.
