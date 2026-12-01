# docs/plans/: İleri Planlar

> Oluşturulma: 2026-12-01. Kaynak: `NOTLAR.md` → "İleri Planlar" (arşiv: `NOTLAR/2026-12-01_NOTLAR.md`).
> Bu klasördeki her şey **plandır**. Hiçbiri henüz uygulanmadı, kodda değişiklik yapılmadı.

## Ne planlandı?

`NOTLAR.md` içindeki iki madde üç iş paketine ayrıldı:

1. **Yönetim paneli:** içerik (ürünler, iletişim bilgileri, sayfa ve sekme görünürlüğü, metinler) ve gelen kayıtlar (teklif talepleri, hasar bildirimleri) için. Önce basit, sonra 2 adımlı girişli.
2. **Tek başlatıcı:** site, panel ve diğer betikleri tek komutla arka planda başlatan/durduran program.
3. **Çok bilgisayarlı dağıtım:** proje klasörünün birden fazla bilgisayara rol rol dağıtılması (stack, donanım, veri iletişimi).

## Belgeler

| # | Belge | İçerik |
|---|---|---|
| 01 | [Kapsam ve ana karar](01-kapsam-ve-ana-karar.md) | Planların yorumu, WordPress kararıyla ilişkisi, aşamalar |
| 02 | [Mimari ve dağıtım](02-mimari-ve-dagitim.md) | Roller, bilgisayarlar, tek başlatıcı, veri iletişimi, donanım |
| 03 | [Siber güvenlik](03-siber-guvenlik.md) | Tehdit modeli, giriş, oturum, başlıklar, dosya yükleme, günlük |
| 04 | [Veri yönetimi](04-veri-yonetimi.md) | Veri envanteri, saklama, şifreleme, yedek, KVKK ve İYS gerekleri |
| 05 | [Yönetim paneli](05-yonetim-paneli.md) | Yönetici ve çalışan arayüzleri, roller, ekranlar, erişilebilirlik |
| 06 | [Ziyaretçi arayüzü](06-ziyaretci-arayuzu.md) | Panelin siteye getirdikleri, korumalar, form ve rıza kayıtları |
| 07 | [**Uygulanabilir kararlar**](07-uygulanabilir-kararlar.md) | Verilmiş kararlar (P1…) ve aşamalı yol haritası |
| 08 | [**Açık konular**](08-acik-konular.md) | Tartışmaya/düşünmeye açık konular (AK-1…), kimin karar vereceği |

## Nasıl okunur?

- **Kısa yol:** önce [01](01-kapsam-ve-ana-karar.md), sonra [07](07-uygulanabilir-kararlar.md) ve [08](08-acik-konular.md).
- Konu belgelerinde (02–06) her karar bir etiket taşır:
  - **P-no** = karar verildi, uygulanabilir. Tam liste [07](07-uygulanabilir-kararlar.md) içinde.
  - **AK-no** = açık konu. Tam liste [08](08-acik-konular.md) içinde.
- "Uygulanabilir" şu demek: hangi yayın mimarisi seçilirse seçilsin geçerli, site sahibinden/hukukçudan/AXA'dan bilgi beklemiyor.

## Sınırlar

- **Hukuki görüş değildir.** KVKK, İYS ve sigortacılık mevzuatı notları genel bilgidir. Kesinleşmeden önce hukukçuya ve AXA'ya sorulur ([08](08-acik-konular.md) → "Hukukçuya ve AXA'ya sorulacaklar").
- **Araştırma tarihi 2026-12-01.** Güvenlik ve mevzuat bilgisi hızla eskir. Her aşamaya başlamadan önce ilgili belgenin "Kaynaklar" bölümü yeniden kontrol edilir.
- Doğrulanamayan bilgiler belgelerde **(doğrulanmadı)** diye işaretlidir. kvkk.gov.tr araştırma sırasında açılamadı (sertifika hatası); KVKK metinleri Resmî Gazete ve ikincil kaynaklardan okundu.
- `docs/proje/kararlar.md` içindeki kararlar geçerlidir. Bu planlar onları değiştirmez; çakışan tek nokta [AK-1](08-acik-konular.md#ak-1) olarak site sahibine bırakıldı.
