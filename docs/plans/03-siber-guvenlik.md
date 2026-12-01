# 03 · Siber Güvenlik

> Plan belgesi, 2026-12-01. Dizin: [README](README.md). Karar etiketleri: **P** = verildi ([07](07-uygulanabilir-kararlar.md)), **AK** = açık ([08](08-acik-konular.md)).
> Güvenlik bilgisi hızla eskir. Her aşamaya başlarken "Kaynaklar" yeniden kontrol edilir.

## Kısaca

- En güçlü önlem bir ayar değil, bir yerleşim kararıdır: **panel internette yok** (P2).
- Her kişinin kendi hesabı olur; parola + ikinci adım zorunludur.
- NOTLAR'da istenen **e-posta kodu, güncel standartlara göre zayıf bir ikinci adım** sayılıyor. Öneri: doğrulama uygulaması (TOTP). Karar site sahibinde ([AK-2](08-acik-konular.md#ak-2)).
- Prototipteki `/yonetim` sayfaları artık **geçici bir e-posta + şifre girişiyle** korunuyor (P45, uygulandı). Bu, test verisi için yeterli, gerçek müşteri verisi için yetersizdir.

## Tehdit modeli

| Tehdit | Örnek | Karşılık |
|---|---|---|
| İnternetten otomatik saldırı | Giriş sayfasına parola denemesi, bilinen açık taraması | Panel internette yok (P2, P3) |
| Ofis ağındaki yabancı cihaz | Misafir telefonu, ele geçmiş bir bilgisayar | HTTPS (P19), giriş + ikinci adım (P10–P12), güvenlik duvarı |
| Çalınan ya da kaybolan bilgisayar/disk | Hırsızlık, servise giden bilgisayar | Tam disk şifreleme + alan şifreleme (P22), şifreli yedek (P27) |
| Ayrılan çalışan | Hesabı açık kalır | Kişiye özel hesap (P10), hesabı kapatınca oturumlar düşer |
| E-posta kutusunun ele geçmesi | Parola sıfırlama ve e-posta kodu aynı kutuya gider | TOTP önerisi, kurtarma kodları (P12, AK-2) |
| Sahte sayfadan istek (CSRF) | Çalışan başka sekmede tuzak bir sayfa açar | P14 |
| Kötü amaçlı dosya | Fotoğraf yerine betik yüklenmesi | P17 |
| İçerik üzerinden kod enjeksiyonu (XSS) | Panelden girilen metne `<script>` konması | HTML girişi yok (P34), her çıktı kaçışlanır, CSP (P16) |
| Yanlışlıkla silme/bozma | Yanlış ürünü gizleme, kaydı silme | Sürüm geçmişi (P35), geri alınabilir silme, yedek |
| İçeriden kötüye kullanım | Müşteri listesini dışa aktarıp götürme | Rol matrisi (P33), gerekçeli ve günlüğe yazılan dışa aktarma (P30), maskeleme (P37) |
| Tedarik zinciri | Zararlı npm paketi | Bağımlılık yok (P7) |

Kapsam dışı: hedefli, kaynaklı bir saldırgan; fiziksel zorlama. Bu ölçekte bunlara karşı ekonomik bir savunma yok; yedek ve ihlal planı ([04](04-veri-yonetimi.md#veri-ihlali-planı)) zararı sınırlar.

## Hemen (Aşama 0)

**P9 · Site süreci `/yonetim` yollarını yalnız 127.0.0.1'de sunar.** Sunucu başka bir adreste dinliyorsa (`HOST=0.0.0.0`, `telefonda-test`) bu yollar 404 döner. Panel devreye girince bu yollar siteden tamamen kaldırılır. **Durum: henüz uygulanmadı.** Geçici giriş (P45) sayfaları parolasız olmaktan çıkardı, ama ağ kısıtı ayrı bir önlemdir ve hâlâ öneriliyor (aşağıya bakın).

**P7 · Node güncel tutulur.** Bkz. [Node sürümü](#node-sürümü).

## Geçici giriş (uygulandı, 2026-12-01)

**P45 · Şimdilik basit e-posta + şifre girişi; hesaplar düz metin bir dosyada.** Site sahibinin isteğiyle (karar #44), Aşama 2'deki tam giriş gelene kadar geçerli.

| Konu | Şimdiki durum |
|---|---|
| Hesap dosyası | `prototip/hesaplar.json`. Okunabilir JSON: `ad`, `eposta`, `sifre`, `rol`. Elle düzenlenir; değişiklik sunucu yeniden başlatılmadan geçerli olur |
| Örnek hesaplar | 2 yönetici: `yonetici1@ornek.test`, `yonetici2@ornek.test`. Şifreleri rastgele üretildi, dosyada yazılı |
| Depo | Dosya `.gitignore` içinde, depoya girmez. Başka bilgisayara kopyalanan projede hesap dosyası yeniden oluşturulur |
| Korunan sayfalar | `/yonetim/teklifler`, `/yonetim/teklifler.csv`, `/yonetim/hasar` ve hasar fotoğrafları. Giriş yoksa `/yonetim/giris` sayfasına yönlenir |
| Oturum | Rastgele 256 bit kimlik, sunucu belleğinde, 8 saat. Çerez `HttpOnly; SameSite=Strict; Path=/yonetim`. Sunucu yeniden başlayınca herkes çıkar |
| Deneme sınırı | Aynı e-posta için 5 hatalı denemeden sonra 15 dakika kilit |
| Hata mesajı | Tek tip: "E-posta veya şifre hatalı." Olmayan hesap için de şifre karşılaştırması yapılır |
| CSRF | Giriş ve çıkış istekleri `Sec-Fetch-Site` / `Origin` kapısından geçer (P14'ün aynısı) |
| Denetim | `node prototip/giris-test.js` |

**Bilerek eksik bırakılanlar** (hepsi Aşama 2'de kapanır):

| Eksik | Riski | Kapatan karar |
|---|---|---|
| Şifreler düz metin | Dosyayı okuyan herkes bütün şifreleri görür; yedek ya da ekran paylaşımıyla sızabilir | P11 (scrypt özeti) |
| İkinci adım yok | Şifreyi öğrenen girer | P12 |
| Düz HTTP | `telefonda-test` ile Wi-Fi'a açıldığında şifre ve oturum çerezi ağda okunabilir. Çerezde `Secure` yok | P9, P19 |
| Rol ayrımı yok | `rol` alanı dosyada var ama henüz kullanılmıyor; giren herkes her şeyi görür | P33 |
| İşlem günlüğü yok | Yalnız başarılı/başarısız giriş sunucu günlüğüne yazılır | P18 |
| Oturum bellekte | Yeniden başlatmada düşer; süre uyarısı yok | P13 |
| Kilit e-postaya bağlı | Ağdaki biri bir yöneticiyi bilerek kilitleyebilir | P15 (artan bekleme) |

**Kullanım kuralları:**
- Bu dosyaya **yalnız prototipe özel şifre** yazılır. Başka bir yerde kullanılan şifre (e-posta, cPanel, WordPress, banka) asla yazılmaz. CLAUDE.md'deki "şifre hiçbir dosyaya yazılmaz" kuralı gerçek hesaplar için aynen geçerlidir.
- Dosya e-postayla, sohbetle ya da ekran görüntüsüyle paylaşılmaz.
- **Bu girişle gerçek müşteri verisi tutulmaz.** Çıkış koşulu: prototip yalnız test kaydıyla ve yalnız bu bilgisayarda kullanıldığı sürece geçerlidir. Gerçek kayıt gelmeden ya da başka bir cihazdan erişim açılmadan önce Aşama 2 (P10–P15) uygulanır.

Aşama 2'ye geçiş kolaydır: `hesaplar.json` içindeki `sifre` alanı `sifreOzeti` olur, `checkLogin` scrypt ile karşılaştırır; oturum, çerez ve CSRF kodu yerinde kalır.

## Kimlik doğrulama (Aşama 2)

### Hesaplar

**P10 · Kişiye özel hesap.**
- Ortak hesap yok. Ortak hesap, "kim baktı, kim dışa aktardı" sorusunu yanıtsız bırakır; KVKK rehberi kullanıcı bazında işlem kaydı bekler.
- Sigorta Acenteleri Yönetmeliği md. 17/3 de kullanıcı adı ve parolaların paylaşılmamasını ister.
- **İlk yönetici komut satırından** oluşturulur (`node servis.mjs kullanici-ekle`). Açık bir `/kurulum` sayfası olmaz.
- Çalışan hesaplarını yönetici açar ve kapatır. Hesap kapatılınca bütün oturumları anında düşer.

### Parola

**P11 · Parola kuralları (NIST SP 800-63B-4 ve OWASP ile uyumlu).**

| Konu | Karar |
|---|---|
| Saklama | `crypto.scrypt`, N=2^17, r=8, p=1, 16 bayt rastgele tuz. Parametreler özetle birlikte saklanır (ileride argon2id'ye geçiş için). Karşılaştırma `timingSafeEqual` |
| Uzunluk | En az 12, en az 64 karaktere kadar izin. (NIST alt sınırı ikinci adım varken 8; 12 bizim seçimimiz) |
| Bileşim kuralı | Yok. "Büyük harf, rakam, işaret" zorunluluğu NIST'e göre konmamalı |
| Dönemsel değiştirme | Yok. Yalnız sızıntı şüphesinde |
| Yasak liste | En yaygın birkaç bin parola yerel bir dosyadan kontrol edilir (ASVS 6.2.4) |
| Kullanım kolaylığı | Yapıştırma ve parola yöneticisi serbest; `autocomplete="username"`, `current-password`, `new-password` |

Uygulama notu: scrypt bu parametrelerle yaklaşık 128 MB bellek ister; Node'un `maxmem` sınırı yükseltilmelidir.

### İkinci adım

**P12 · İkinci adım her hesap için zorunludur; kurtarma kodları verilir.** Türü: [AK-2](08-acik-konular.md#ak-2).

Dayanak: KVKK Kurulu'nun 2018/10 sayılı kararı, özel nitelikli veriye uzaktan erişimde "en az iki kademeli kimlik doğrulama" ister. Hasar kayıtları büyük olasılıkla bu kapsamdadır ([04](04-veri-yonetimi.md#veri-envanteri)).

| Seçenek | Değerlendirme |
|---|---|
| **Doğrulama uygulaması (TOTP)** · öneri | Telefondaki uygulama 30 saniyede bir 6 haneli kod üretir. OWASP ana seçenek olarak önerir. `node:crypto` ile yaklaşık 40 satır. E-posta sunucusuna bağımlı değil: e-posta kesilse de giriş yapılır. Zayıf yanı: sahte giriş sayfasına karşı korumaz (panel internette olmadığı için etkisi düşük) |
| **E-posta kodu** · NOTLAR'da istenen | NIST 800-63B-4: e-posta bant dışı doğrulama için kullanılmamalı. ASVS 5.0 en üst düzeyde e-postayı doğrulama aracı saymaz. Asıl sorun **döngü**: parola sıfırlama da ikinci adım da aynı kutuya gidiyorsa, e-posta kutusunu ele geçiren hesabın tamamını alır. Ayrıca girişi SMTP'ye bağımlı kılar |
| **Geçiş anahtarı (passkey)** | En güçlüsü. Bağımlılıksız yazılabilir ama elle yazılması en riskli protokol; HTTPS ve sabit alan adı ister. İleride değerlendirilir |

Hangisi seçilirse seçilsin:
- Kayıt sırasında 8–10 adet tek kullanımlık **kurtarma kodu** verilir; yalnız özetleri saklanır.
- Parola sıfırlama ikinci adımı **atlamaz** ve sıfırlamadan sonra otomatik giriş olmaz.
- Çalışanın ikinci adımını yönetici sıfırlar. Yöneticinin kurtarması yalnız iç makinede komut satırından yapılır.
- "Bu cihaza güven" seçeneği **konmaz** (bu ekip büyüklüğünde gereksiz).

E-posta kodu seçilirse uyulacak kurallar: en az 6 rastgele rakam; en çok 10 dakika geçerli; tek kullanımlık; bekleyen giriş oturumuna bağlı; yalnız özeti saklanır; en çok 5 deneme; yeniden gönderme dakikada bir, saatte beş; yeni kod eskisini geçersiz kılar; bilinmeyen hesap için de aynı yanıt.

TOTP seçilirse: geçerli adım ve bir önceki adım kabul edilir; aynı adımın ikinci kez kullanımı reddedilir; deneme sınırı uygulanır.

### Deneme sınırı ve hata mesajları

**P15.**
- Sayaç IP'ye değil **hesaba** bağlıdır; 5 hatalı denemeden sonra artan bekleme, en çok 15 dakika. Ayrıca kaba bir IP sınırı.
- Tek tip mesaj: "E-posta veya parola hatalı." Hesap yoksa da parola özeti hesaplanır (sahte özetle), böylece yanıt süresi hesabın varlığını ele vermez.
- Sıfırlama: "Bu adres kayıtlıysa bağlantı gönderdik."
- Kilitliyken de parola sıfırlama çalışır.
- CAPTCHA kullanılmaz (erişilebilirlik, WCAG 3.3.8).

## Oturum

**P13.**

| Konu | Karar |
|---|---|
| Depo | Sunucu tarafında. Kimlik `randomBytes(32)`; diskte yalnız SHA-256 özeti durur. İmzalı çerez kullanılmaz (iptal edilemez) |
| Çerez | `__Host-oturum=…; Secure; HttpOnly; SameSite=Strict; Path=/` |
| Süre | Boşta 30 dakika, mutlak 8 saat; sunucuda uygulanır |
| Süre uyarısı | Bitmeden 2 dakika önce "Oturumu sürdür" penceresi (WCAG 2.2.1). Süre dolarsa, yeniden girişten sonra aynı sayfaya dönülür ve yazılan taslak korunur |
| Yenileme | Parola adımından sonra, ikinci adımdan sonra ve rol değişince yeni kimlik |
| Çıkış | Sunucu kaydı silinir, `Clear-Site-Data` gönderilir |
| Önbellek | Bütün panel yanıtlarında `Cache-Control: no-store` |

Aşama 1 (girişsiz, yalnız 127.0.0.1) için not: `Secure` ve `__Host-` çerezlerinin düz `http://localhost` üzerinde her tarayıcıda çalıştığı **doğrulanmadı**; Aşama 1'de oturum zaten yok.

## CSRF

**P14.** GET dışındaki her istek tek bir kapıdan geçer:
1. `Sec-Fetch-Site: same-origin` ise kabul.
2. Bu başlık yoksa `Origin` kendi adresimizle birebir aynıysa kabul.
3. İkisi de yoksa ret.

Ek olarak `SameSite=Strict` ve "GET hiçbir şeyi değiştirmez" kuralı. OWASP bu yöntemi modern tarayıcılar için birincil savunma sayıyor. Panel ileride internete açılacak olursa (önerilmez) form başına gizli jeton da eklenir.

Bugünkü prototipte CSV indirme bir GET bağlantısı. Panelde dışa aktarma gerekçe isteyen bir POST olur (P30).

## Güvenlik başlıkları

**P16.** Panel yanıtlarında:

```
Content-Security-Policy: default-src 'none'; script-src 'nonce-…'; style-src 'self';
  img-src 'self' data:; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'
Strict-Transport-Security: max-age=63072000
X-Content-Type-Options: nosniff
Referrer-Policy: no-referrer
Permissions-Policy: geolocation=(), camera=(), microphone=()
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
X-Robots-Tag: noindex, nofollow
```

Site tarafındaki mevcut başlıklar (`server.js`) korunur; yayında `Strict-Transport-Security` eklenir.

## Dosya yükleme

**P17.** Hem müşteri hasar fotoğrafları hem panelden yüklenen site görselleri için:

| Kural | Durum |
|---|---|
| İzinli türler: JPEG, PNG, WebP (hasar için ayrıca HEIC) | Prototipte var (`sniffImage`) |
| **SVG kabul edilmez** (içinde betik çalışabilir) | Panel yüklemesi için yeni |
| Tür, uzantıya değil ilk baytlara bakılarak belirlenir | Var. Tek başına yeterli sayılmaz |
| Sunucunun ürettiği rastgele dosya adı | Hasar: `foto-01.jpg` (kayıt klasörü rastgele). Panel yüklemesi için yeni |
| Web kökünün dışında saklama | Var (`veri/hasar/`) |
| Sabit `Content-Type` + `nosniff` ile sunma | Var |
| Boyut ve adet sınırı | Var (8 MB, 10 adet) |
| **Her fotoğraf okumasında yetki kontrolü** | **Yok**, panelle gelir |
| Konum/EXIF bilgisi | Hasar fotoğraflarında korunur (delil değeri olabilir), yalnız yetkili görür. Sitede yayımlanan görsellerden silinir (yaklaşık 30 satır, bağımlılıksız) |

Node çekirdeğinde görsel kodlayıcı yok; yeniden kodlama (asıl güçlü önlem) bağımlılık ister. Bağımlılık eklenmez; yukarıdaki önlemler onun yerini tutar.

## İşlem günlüğü

**P18.** Yalnız sona eklenen, panelden düzenlenemeyen ve silinemeyen bir dosya (satır başına bir JSON).

| Yazılır | Asla yazılmaz |
|---|---|
| Zaman, olay, kullanıcı, IP, sonuç, neden | Parola, kod, TOTP sırrı, kurtarma kodu |
| Giriş başarılı/başarısız, kilitlenme, ikinci adım hatası | Oturum kimliği (gerekirse özeti) |
| Kullanıcı ve rol değişikliği | Müşterinin adı, telefonu, notu (yalnız kayıt numarası) |
| İçerik yayımlama ve geri alma | |
| Kayıt görüntüleme, telefon gösterme, dışa aktarma, silme | |

- Satır başı karakterleri temizlenir (günlük enjeksiyonu).
- Günlük, ihlal durumunda "hangi kayıt, kim, ne zaman" sorusunu yanıtlayabilmelidir ([04](04-veri-yonetimi.md#veri-ihlali-planı)).
- Dayanak: 2018/10 kararı "tüm hareketlerin işlem kayıtlarının güvenli olarak loglanması"nı ister.

## Aktarım güvenliği

**P19.**
- Ofis ağında HTTPS, ofise özel kök sertifikayla. Düz HTTP yok.
- `node:http2` kullanılmaz (2026'da iki yüksek önemde HTTP/2 açığı yamalandı; ihtiyaç da yok).
- Yayın sitesinde TLS'i hosting sonlandırır; Node düz `http` ile arkasında durur.

## E-posta

**P20.**
- TOTP ile e-posta giriş yolundan çıkar; yalnız bildirim için kullanılır ("Yeni teklif talebi var"). **Bildirimde kişisel veri yer almaz**, yalnız panele bakılması söylenir.
- Gönderim: hostingdeki posta kutusuna `node:tls` ile 465 portundan, kimlik doğrulamalı. Kendi IP'mizden doğrudan teslim yapılmaz.
- Başlık değerlerinden satır başı karakterleri temizlenir.
- Alan adında SPF, DKIM ve DMARC ayarlı olmalı (Gmail ve Outlook aksi hâlde reddediyor ya da spam'e atıyor). Hosting tarafında kontrol edilecek: [AK-14](08-acik-konular.md#ak-14).
- npm istisnası (`nodemailer`, kendi bağımlılığı yok) yalnız HTML ya da ek gerekirse yeniden düşünülür; şimdilik gerek yok.

## Node sürümü

| Hat | 2026-12-01 durumu | Ömrü biter |
|---|---|---|
| 22 | Bakım | 2027-04-30 |
| 24 | Bakım (2026-10-20'den beri) | 2028-04-30 |
| **26** | **Aktif LTS** (2026-10-28'den beri) | 2029-04-30 |

- 11 Kasım 2026 güvenlik sürümleri: **26.13.1**, 24.22.3, 22.23.5. Çoğu HTTP/2 ve TLS ile ilgili; düz `node:http` sunucusu en ciddi ikisinden etkilenmiyor. Yine de güncellenir.
- Bu bilgisayarda kurulu olan: 26.13.0 → güncellenmeli.
- Temmuz 2026'da bildirilen bir açık (CVE-2026-58044) vekil sunucu arkasında istek kaçırmaya imkân veriyordu; yamalı sürümde kapalı.
- `prototip/server.js` başındaki "Node 18+" notu ve betiklerdeki sürüm kontrolü 26'ya yükseltilir.

## Yapılmayacaklar

- Panel için internete açık giriş sayfası.
- Ortak hesap, parola paylaşımı.
- Cloudflare Access, Tailscale gibi yurt dışı aracı hizmetler: Tailscale'in ücretsiz planı ticari kullanıma kapalı; Cloudflare trafiği kendi sunucusunda çözer (P31).
- Parola, anahtar ya da oturum bağlantısını bir dosyaya, günlüğe ya da sohbete yazmak.

## Kaynaklar

- OWASP parola saklama: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- NIST SP 800-63B-4: https://pages.nist.gov/800-63-4/sp800-63b/authenticators/
- OWASP ASVS 5.0, kimlik doğrulama: https://raw.githubusercontent.com/OWASP/ASVS/v5.0.0/5.0/en/0x15-V6-Authentication.md
- OWASP çok adımlı doğrulama: https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html
- OWASP oturum yönetimi: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- OWASP CSRF: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
- OWASP kimlik doğrulama ve parola sıfırlama: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html · https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html
- OWASP günlükleme: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
- OWASP HTTP başlıkları: https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html
- OWASP dosya yükleme: https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
- Node güvenlik sürümleri: https://nodejs.org/en/blog/vulnerability/november-2026-security-releases · https://nodejs.org/en/blog/vulnerability/july-2026-security-releases
- Node `crypto`: https://nodejs.org/docs/latest-v24.x/api/crypto.html
- Gmail gönderici kuralları: https://support.google.com/a/answer/81126
- KVKK Kurulu 2018/10: https://www.kvkk.gov.tr/Icerik/4110/2018-10

**Doğrulanmayanlar:** `crypto.argon2`'nin deneysel durumdan çıktığı tarih; scrypt `maxmem` varsayılanı; Ekim 2026 Node sürümünün içeriği; Outlook gönderici kurallarının ayrıntısı.
