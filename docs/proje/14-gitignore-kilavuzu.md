# 14 · Depoya Neler Girmez? (.gitignore Kılavuzu)

> Oluşturulma: 2026-12-01. Kurallar: proje kökündeki [`.gitignore`](../../.gitignore).

Git deposu (proje geçmişi) birden fazla bilgisayara kopyalanır ve ileride başka kişilerle paylaşılabilir. Bir dosya bir kez depoya girerse, sonradan silinse bile **geçmişte kalır**. Bu yüzden aşağıdaki türler hiç girmemelidir.

## Yeni bir dosya oluşunca: 4 soru

Sırayla sorun. Birine "evet" cevabı veriliyorsa dosya `.gitignore` kapsamında olmalıdır.

1. **Kişisel veri var mı?** Ad, telefon, adres, plaka, TC no, poliçe no, sağlık bilgisi, fotoğrafında kişi ya da plaka görünen görsel.
2. **Gizli bilgi var mı?** Şifre, kullanıcı adı, API anahtarı, `cpsess…` bağlantısı, `.env` dosyası, sertifika/anahtar dosyası.
3. **Yalnızca işletmeye özel bir belge mi?** Levha numarasının nasıl alınacağı, AXA ile yazışmalar, sözleşmeler, kişisel notlar gibi kodla ilgisi olmayan belgeler.
4. **Kendiliğinden mi oluştu?** Günlük (`.log`), yedek (`.bak`, `.zip`, `.sql`), geçici dosya, işletim sistemi/editör dosyası (`.DS_Store`, `Thumbs.db`, `.vscode/`).

Hepsine "hayır" ise dosya depoya girebilir.

## Türler ve kurallar

| # | Tür | Örnek | Kural (`.gitignore`) | Neden |
|---|---|---|---|---|
| 1 | Kişisel veri | Teklif kayıtları, hasar fotoğrafları, CSV dışa aktarımları | `prototip/veri/`, `*.jsonl`, `*.csv` | KVKK. Müşteri verisi yalnızca sunucuda (WordPress/Flamingo) kalır |
| 2 | Gizli bilgi | `.env`, `*.key`, adında "sifre"/"parola"/"secret" geçen dosyalar | `.env`, `.env.*`, `*.key`, `*.pem`, `*.p12`, `*secret*`, `*sifre*`, `*parola*` | Ele geçerse site ve panel tehlikeye girer |
| 2 | Prototip giriş hesapları | `prototip/hesaplar.json` (düz metin şifre, karar #44) | `prototip/hesaplar.json` | Şifre içerir. Her bilgisayarda ayrı oluşturulur |
| 3 | Özel belgeler | Levha kayıt no ve AXA ibaresi rehberi gibi işletmeye özel belgeler | `docs/ozel/*` (yalnızca `README.md` girer) | Kodla ilgisi yok, işletme bilgisi içerir |
| 3 | Ekran görüntüleri | cPanel/WordPress ekranları | `docs/gelen/ekran-goruntuleri/*` | Şifre, oturum bağlantısı ya da kişisel veri görünebilir |
| 4 | Yedek ve döküm | Site yedeği, veritabanı dökümü | `*.sql`, `*.wpress`, `*.zip`, `*.tar.gz`, `*.bak`, `*.old`… | İçinde müşteri kayıtları ve şifre özetleri olur, ayrıca çok büyüktür |
| 5 | Üretilen / geçici | Sunucu günlüğü, paket klasörü | `*.log`, `node_modules/`, `tmp/`, `.cache/`, `graphify-out/` | Her bilgisayarda yeniden oluşur |
| 6 | İşletim sistemi / editör | macOS, Windows, VS Code ayarları | `.DS_Store`, `Thumbs.db`, `desktop.ini`, `*.swp`, `.vscode/`, `.idea/` | Kişisel ortam dosyaları |

**Depoya girenler (bilerek):** kod (`prototip/`), proje bilgisi (`docs/proje/`), plan belgeleri (`docs/plans/`), Claude'un ürettiği teslim dosyaları (`docs/giden/`), lisansı uygun fotoğraflar (`assets/img/`), `NOTLAR.md` ve `NOTLAR/` arşivi (değişiklik geçmişi için).

## Nasıl kontrol edilir?

Bir dosyanın kurala takılıp takılmadığını görmek için (proje kökünde):

```bash
git check-ignore -v docs/ozel/ornek.md
```

Çıktı boşsa dosya depoya **girebilir** durumdadır. Hiçbir şeyi işlemeden (commit) önce şunu çalıştırıp listeye göz atın:

```bash
git status --short
```

## Yeni kural eklemek

1. Dosya hangi türe giriyor, yukarıdaki tabloda bulun.
2. `.gitignore` içinde o türün başlığı altına kuralı ekleyin. Tek dosya yerine **desen** tercih edin (`*.sql` gibi), böylece aynı türden sonraki dosyalar da yakalanır.
3. Tabloya bir satır ekleyin.
4. Dosya **daha önce** depoya girmişse, kural tek başına yetmez. Önce depodan çıkarın (dosya diskte kalır): `git rm --cached <dosya>`. İçinde şifre varsa şifreyi değiştirin, çünkü eski hâli geçmişte durur.

## Dikkat

- `*.csv` ve `*.zip` kuralları geniştir. Depoya bilerek konacak bir CSV ya da ZIP olursa (örn. 301 yönlendirme listesi), `.gitignore` dosyasına `!docs/giden/kod/dosya-adi.csv` gibi bir istisna satırı ekleyin.
- Fotoğraflarda kişi ya da plaka görünüyorsa (müşteri fotoğrafı, hasar fotoğrafı) depoya konmaz. Stok fotoğraflar ve site sahibinin izinli fotoğrafları girer.
