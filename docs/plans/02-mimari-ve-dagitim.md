# 02 · Mimari ve Dağıtım

> Plan belgesi, 2026-12-01. Dizin: [README](README.md). Karar etiketleri: **P** = verildi ([07](07-uygulanabilir-kararlar.md)), **AK** = açık ([08](08-acik-konular.md)).

## Kısaca

- Panel ayrı bir programdır; site onsuz da çalışır.
- Panel **internete hiç açılmaz**. Ofis bilgisayarları dışarıdan bağlantı kabul etmez.
- "Veritabanı için ayrı bilgisayar" yerine **panel ve veri aynı iç makinede** durur; ek bilgisayar yedek için kullanılır.
- Bütün süreçler tek komutla yönetilir: `node servis.mjs <komut> <rol>`.

## Roller

Bir "rol", bir bilgisayarın çalıştırdığı iştir. Proje klasörü her bilgisayara aynen kopyalanır; hangi rolün çalışacağını o bilgisayara özel `rol.env` dosyası belirler (P8).

| Rol | Ne yapar | Nerede çalışır | Kişisel veri tutar mı |
|---|---|---|---|
| `site` | Ziyaretçilerin gördüğü site, teklif ve hasar formları | Prototipte: bu bilgisayar. Yayında: Türkiye'deki hosting ([AK-1](08-acik-konular.md#ak-1)) | En az: yalnız henüz çekilmemiş kayıtlar ("gelen kutusu") |
| `panel` | Yönetim paneli + kayıt deposu | Ofiste **tek** iç makine | Evet, asıl depo burada |
| `yedek` | Gece şifreli yedeği alır, saklar | Ofiste ikinci makine (veya harici disk) | Yalnız şifreli yedek; anahtar bu makinede durmaz |

**P1 · Panel ayrı süreçtir.** Ayrı portta (öneri: 3031) çalışır, site sürecinden bağımsız başlar ve durur. Panel klasörü silinse site çalışmaya devam eder. Site süreci panele değil, yalnızca yayımlanmış içerik dosyasına bağlıdır ([06](06-ziyaretci-arayuzu.md#site-içeriği-deposu)).

**P4 · Panel ve veri aynı makinede.** Aralarında ağ protokolü yoktur; panel veri dosyasını doğrudan açar. Gerekçe:
- Yılda 10.000'den az kayıt için ayrı veritabanı sunucusu yalnızca yeni bir saldırı yüzeyi ve yama görevi ekler.
- SQLite dosyası ağ paylaşımı (SMB) üzerinden güvenle kullanılamaz; WAL kipi tüm süreçlerin aynı makinede olmasını ister.
- NOTLAR'daki "güvenli veritabanı bilgisayarı" amacı (verinin siteden ayrı ve korunaklı durması) zaten karşılanıyor: veri, internete bakan makinede değil iç makinede.

## Yerleşim

```
   İNTERNET
      │
┌─────▼──────────────┐
│ site (TR hosting)  │  ziyaretçiler, formlar
│ gelen kutusu       │  yalnız çekilmemiş kayıtlar
└─────▲──────────────┘
      │ HTTPS, bağlantıyı HER ZAMAN iç makine başlatır (çekme)
══════╪═══════════════ ofis yönlendiricisi: dışarıdan içeri bağlantı YOK
      │
┌─────┴──────────────┐   gece, şifreli   ┌──────────────────┐
│ panel + veri       ├──────────────────►│ yedek            │
│ (iç makine)        │                   │ (2. makine/disk) │
└─────▲──────────────┘                   └──────────────────┘
      │ ofis ağı, HTTPS
   yönetici / çalışan tarayıcıları
```

**P2 · Panel internete açılmaz.** Aşama 1'de yalnız 127.0.0.1. Aşama 2'den sonra yalnız ofis ağı. Ofis dışından erişim gerekirse VPN ([AK-9](08-acik-konular.md#ak-9)). Gerekçe: yönetim arayüzünü internetten tamamen kaldırmak, internete açık bir girişi sağlamlaştırmaktan daha güvenlidir (CISA BOD 23-02, NCSC yönetim arayüzü rehberi). Giriş ve ikinci adım yine de uygulanır.

**P3 · Ofis dışarıdan bağlantı kabul etmez.** Yönlendiricide port açılmaz. İç makine yalnız dışa doğru bağlanır (kayıt çekme, e-posta bildirimi, güncelleme).

### Neden ofisten yayın yok

| Sorun | Açıklama |
|---|---|
| CGNAT | Türkiye'deki büyük sağlayıcılar aboneleri ortak IP arkasına alıyor; port yönlendirme çalışmaz. Çıkış: statik IP satın almak (aylık yaklaşık 90–175 TL, **doğrulanmadı**) |
| Kesinti | Elektrik, internet, Windows güncellemesi, kapanan bilgisayar. "Teklif 7/24 açık" sözü (karar #34) tutulamaz |
| Güvenlik | İnternete açık ofis bilgisayarı, müşteri verisinin durduğu ağa kapı açar |
| Mevzuat | Kendi sitesini kendi sunucusunda barındırmanın 5651 kapsamında "yer sağlayıcı" yükümlülüğü doğurup doğurmadığı **doğrulanmadı**. Profesyonel hosting bu yükü üstlenir |
| Cloudflare Tunnel | Port açmadan yayın sağlar ama tüm trafik (form verisi dahil) yurt dışındaki bir aracıdan çözülerek geçer. KVKK md. 9 kapsamında yurt dışı aktarım sorusu doğar (P31) |

Sonuç: yayın sitesi Türkiye'deki hostingde kalır (karar #20 ile uyumlu).

## Veri iletişimi

### Site → iç makine: çekme modeli

Yayın sitesi kayıtları kendi tarafında bir **gelen kutusuna** yazar. İç makine belirli aralıkla (öneri: 2 dakika) bağlanır, yeni kayıtları alır, aldığını onaylar, site kendi kopyasını siler.

- Artısı: ofise giren bağlantı yok. Site ele geçirilse bile elinde yalnız son birkaç dakikanın kaydı olur.
- Eksisi: birkaç dakika gecikme. Çift kayıt olmaması için her kayıt benzersiz kimlik taşır (prototipte zaten `id` var) ve "onayla, sonra sil" sırası izlenir.
- İsteğe bağlı güçlendirme: site her kaydı iç makinenin **açık anahtarıyla** şifreleyip yazar; böylece site kendi gelen kutusunu okuyamaz.

Bu modelin biçimi yayın mimarisine bağlıdır ([AK-8](08-acik-konular.md#ak-8)): WordPress'te Flamingo'dan dışa aktarım, Node sitesinde doğrudan uç nokta.

### Tarayıcı → panel

- Ofis ağında **HTTPS** (P19). Düz HTTP kullanılmaz: ofis Wi-Fi'ı telefonlarla ve misafirlerle paylaşılır, ağ içi dinleme kolaydır.
- Sertifika: ofise özel bir kök sertifika (`openssl` ile üretilir), çalışan cihazlarına bir kez yüklenir.
- Güvenlik duvarı: varsayılan olarak her şey kapalı; panel portu yalnız ofis ağından.

### İç makine → yedek

Gece, şifreli dosya kopyası ([04](04-veri-yonetimi.md#yedekleme)). Yedek makinesi şifreyi çözemez.

## Tek başlatıcı

**P5 · `servis.mjs`.** Proje kökünde tek bir Node betiği, npm paketi olmadan:

| Komut | İş |
|---|---|
| `node servis.mjs start <rol>` | Rolü arka planda başlatır |
| `node servis.mjs stop <rol>` | Durdurur |
| `node servis.mjs status` | Hangi rol çalışıyor, hangi portta, ne zamandır |
| `node servis.mjs log <rol>` | Günlüğü izler |
| `node servis.mjs install <rol>` | Rolü kalıcı servis yapar (bilgisayar açılınca başlar, çökünce yeniden kalkar) |
| `node servis.mjs uninstall <rol>` | Kalıcı servisi kaldırır |

- Mevcut `baslat`, `durdur`, `headless`, `telefonda-test` betikleri (.bat ve .sh) silinmez; içleri `servis.mjs` çağrısına iner. Site sahibi için kullanım değişmez: çift tıkla başlat, çift tıkla durdur.
- Port kontrolü, Node sürüm kontrolü, "root ile çalıştırma" uyarısı gibi bugün dört betiğe dağılmış mantık tek yerde toplanır.

**P6 · Kalıcı çalıştırma işletim sisteminin kendi aracıyla yapılır.**

| | Geliştirme (bugünkü gibi) | Kalıcı (`install`) |
|---|---|---|
| Linux | Arka planda süreç, port üzerinden bulunur | systemd birimi: `Restart=on-failure`, `NoNewPrivileges`, `ProtectSystem=strict`, `ProtectHome`, `PrivateTmp`, `PrivateDevices`, `StateDirectory=`. (`MemoryDenyWriteExecute` konmaz, Node ile uyumsuz) |
| Windows | Küçültülmüş pencere | Görev Zamanlayıcı (`schtasks`): açılışta başlat, hata olursa yeniden başlat |

Kullanılmayacaklar ve nedeni:
- **NSSM:** terk edilmiş (son sürüm 2014).
- **WinSW:** yaşıyor ama projeye ek bir .exe sokar.
- **Node tek dosya uygulama (SEA):** hâlâ geliştirme aşamasında; her işletim sistemi için ayrı derleme ve her Node güvenlik yamasında yeniden derleme ister.
- **Kendi yazdığımız PID dosyalı servis:** çökünce kalkmaz, açılışta başlamaz, bayat PID hatası üretir. Yalnız geliştirmede kabul edilir.

## Yapılandırma ve gizli bilgiler

**P8 · Makineye özel `rol.env`.**

- Her bilgisayarda bir tane, proje klasörünün **dışında** ya da `.gitignore` kapsamında (`.env*` kuralı zaten var). Bilgisayarlar arasında kopyalanmaz.
- İçeriği: roller, portlar, veri klasörünün yolu, anahtar dosyasının yolu. Node `--env-file` ile okunur (Node 24.10'dan beri kararlı).
- Gizli değerler (oturum anahtarı, alan şifreleme anahtarı) **ilk çalıştırmada** `crypto.randomBytes` ile üretilir, ayrı bir dosyaya yazılır, dosya izni daraltılır (`chmod 600` / `icacls`).
- Gizli bilgi git ile, e-postayla ya da sohbetle taşınmaz (CLAUDE.md kuralı).
- İşletim sistemi anahtarlıkları (Windows DPAPI, libsecret) kullanılmaz: ek bağımlılık ister, tam disk şifreleme aynı tehdidi karşılar.

## Teknoloji seçimi

| Katman | Seçim | Not |
|---|---|---|
| Çalışma ortamı | **Node 26 LTS** (P7) | 2026-10-28'den beri Aktif LTS, ömrü 2029-04-30. Node 24 bakım kipinde. Ayrıntı: [03](03-siber-guvenlik.md#node-sürümü) |
| Bağımlılık | Yok | npm paketi eklenmez (CLAUDE.md) |
| Site ve panel | Sunucuda çizilen HTML, `node:http` | Yayında TLS'i ters vekil (hosting) sonlandırır |
| Kayıt deposu | `node:sqlite`, WAL kipi (P21) | Sürüm adayı durumunda; ayrıntı [04](04-veri-yonetimi.md#depolama) |
| İçerik deposu | JSON dosyaları + sürüm klasörü (P41) | [06](06-ziyaretci-arayuzu.md#site-içeriği-deposu) |
| Şifreleme | `node:crypto` (scrypt, AES-256-GCM, HMAC) | |
| E-posta | `node:tls` ile hosting posta kutusuna (P20) | Yalnız bildirim |

## Donanım

Yalnız iç makine ve yedek için geçerli; site hostingdedir. Gerçek seçim [AK-10](08-acik-konular.md#ak-10).

| Parça | Yeterli olan | Not |
|---|---|---|
| İç makine | Mevcut bir ofis bilgisayarı ya da mini PC; 8 GB bellek, SSD | İhtiyacın çok üstünde. Sürekli açık kalmalı |
| Raspberry Pi 5 | Önerilmez | Yalnız NVMe ile güvenilir; fiyatı mini PC'ye yakın |
| Kesintisiz güç kaynağı | 600–1000 VA, USB ile otomatik kapatma | Veri bozulmasına karşı |
| Disk şifreleme | BitLocker (Windows) / LUKS (Linux) | Zorunlu (P22). Kurtarma anahtarının nerede durduğu yazılı olmalı |
| Fiziksel | Kilitli dolap ya da oda, BIOS parolası, ekran kilidi | KVKK 2018/10 fiziksel önlem ister |
| Yedek | İkinci bilgisayar ya da dönüşümlü 2 harici disk | Biri ofis dışında durur |

## Güncelleme ve izleme

- İşletim sistemi otomatik güncellemeleri açık.
- Node: ayda bir kontrol; güvenlik sürümü çıkınca hemen. `servis.mjs status` kurulu sürümü ve LTS hattını gösterir.
- İzleme: her rolde `/saglik` adresi. Yedek makinesindeki zamanlanmış görev bunu yoklar; yanıt gelmezse hosting posta kutusu üzerinden e-posta atar. Harici izleme hizmeti kullanılmaz.
- Bakım sorumlusu yazılı olmalı: yamayı kim yapacak, geri yükleme testini kim deneyecek ([AK-10](08-acik-konular.md#ak-10)).

## Kaynaklar

- Node sürüm takvimi: https://github.com/nodejs/Release · https://nodejs.org/en/about/previous-releases
- `node:sqlite`: https://nodejs.org/api/sqlite.html · WAL: https://www.sqlite.org/wal.html
- `--env-file`, `--watch`: https://nodejs.org/api/cli.html · SEA: https://nodejs.org/api/single-executable-applications.html
- systemd sağlamlaştırma: https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html
- NSSM: https://nssm.cc/download · WinSW: https://github.com/winsw/winsw/releases
- Yönetim arayüzlerinin internetten kaldırılması: https://www.cisa.gov/news-events/directives/binding-operational-directive-23-02 · https://www.ncsc.gov.uk/collection/secure-system-administration/protect-your-administration-interfaces
- CGNAT: https://natchecker.com/tr/blog/turk-telekom-cgnat-cikarma-statik-ip-olmadan
- Cloudflare Tunnel: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/
- Tailscale fiyat ve kullanım koşulu: https://tailscale.com/pricing
