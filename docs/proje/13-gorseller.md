# 13 · Görseller

> 2026-11-28: site sahibinin isteği ve onayıyla 14 stok fotoğraf indirildi. Aynı gün, yine onayla, 7 tanesi yerli görünümlü fotoğraflarla değiştirildi.

## Kural

- Fotoğraflar **kendi sunucumuzda** (`assets/img/`) durur. Dış CDN'den yüklenmez, böylece ziyaretçi verisi dışarı gitmez.
- Her fotoğrafın iki boyutu var: `<ad>.webp` (1400–1600 px) ve `<ad>-800.webp`. Başka boyutlar `<ad>-<genişlik>.webp` adıyla eklenebilir, `srcset` kendiliğinden oluşur ([assets/README.md](../../assets/README.md)). Sayfa `srcset` ile ekrana uygun olanı yükler. Telefonda 800 px'lik dosya yüklenir (doğrulandı).
- `width` ve `height` her zaman verilir, böylece sayfa yüklenirken içerik kaymaz. Ekranın ilk görünen kısmının altındaki fotoğraflar `loading="lazy"` ile geç yüklenir.
- Süs amaçlı fotoğraflarda (kart görselleri, ana sayfa arka planı) `alt=""`, anlam taşıyanlarda Türkçe alt metin kullanılır. Hepsi `prototip/content.js` → `photos` içinde.
- Lisans: **Unsplash Lisansı**. Ticari kullanım ücretsiz, kaynak göstermek zorunlu değil. Unsplash+ (ücretli) içerik kullanılmadı. Fotoğraflar başka bir stok sitesi kurmak için toplu yeniden dağıtılamaz.
- Yeni fotoğraf eklemeden önce site sahibine dosya adı, kaynak ve boyut bildirilir, onay alınır.
- **Yerli görünüm önceliklidir** (site sahibinin isteği, 2026-11-28): Mümkünse Türkiye'de çekilmiş mekânlar (İstanbul, Ege vb.) ve yerli görünümlü kişiler seçilir. Unsplash çekim yeri ya da kişilerin uyruğu bilgisini vermez. Bu yüzden mekânlar görüntüden doğrulanır, kişiler görünüşe göre seçilir.

## Kullanılan fotoğraflar

| Dosya | Nerede | Kaynak |
|---|---|---|
| `hero-aile` | Ana sayfa üst bölüm (arka plan, mavi örtülü) · **yerli** | https://unsplash.com/photos/man-in-black-jacket-carrying-girl-in-pink-and-white-floral-dress-_CCraprfrlM |
| `tamamlayici-saglik` | Sağlık kartı + ürün sayfası | https://unsplash.com/photos/doctor-talking-to-patient-in-clinic-tl447mekwuQ |
| `ozel-saglik` | Sağlık kartı + ürün sayfası | https://unsplash.com/photos/a-young-child-is-being-examined-by-a-doctor-fx9RJgZYRUE |
| `seyahat-saglik` | Sağlık kartı + ürün sayfası · **İstanbul Havalimanı** | https://unsplash.com/photos/people-walking-inside-building-during-daytime-qmwRSpmt2O0 |
| `trafik` | Ürün kartı + sayfası · **İstanbul** | https://unsplash.com/photos/a-group-of-people-walking-down-a-street-next-to-a-tall-building-G6o_frpXC0o |
| `kasko` | Ürün kartı + sayfası | https://unsplash.com/photos/cars-parked-in-parking-lot-DI7E79H3joQ |
| `yesil-kart` | Ürün kartı + sayfası | https://unsplash.com/photos/black-car-on-road-near-mountain-during-daytime-qDBkwm1IkDs |
| `dask` | Ürün kartı + sayfası · **İstanbul** | https://unsplash.com/photos/a-view-of-a-city-from-across-a-body-of-water-pMA3dVNqwjM |
| `konut` | Ürün kartı + sayfası | https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-large-window-OtXADkUh3-I |
| `isyeri` | Ürün kartı + sayfası · **yerli** (manav) | https://unsplash.com/photos/man-in-grocery-store-produce-aisle-YppjesMjsWU |
| `tekne` | Ürün kartı + sayfası · **Bodrum** | https://unsplash.com/photos/a-number-of-boats-in-a-body-of-water-near-a-city-u7RnwEQzw70 |
| `kaza` | Kaza Sonrası başlığı | https://unsplash.com/photos/two-cars-parked-next-to-each-other-in-a-parking-lot-cbXfPEOc1-k |
| `hakkimizda` | Hakkımızda ("temsilî fotoğraf" notuyla) | https://unsplash.com/photos/a-group-of-people-sitting-around-a-table-omGSZqBXkqY |
| `iletisim` | İletişim başlığı · **yerli** | https://unsplash.com/photos/a-confident-businesswoman-in-a-blue-suit-smiles-ft1ET-Sizow |

Toplam: 28 dosya, yaklaşık 5 MB. Kasko, trafik ve konut fotoğrafları boyutları büyük olduğu için daha yüksek sıkıştırmayla indirildi.

## Açık konular

- [ ] **Kaza fotoğrafı:** Bir otomobil markasının logosu ve bir plaka belirgin görünüyor. Marka çağrışımı istenmezse değiştirilmeli.
- [ ] **Hakkımızda ve İletişim:** Gerçek ofis ve ekip fotoğrafları geldiğinde stok fotoğraflar kaldırılmalı.
- [ ] **WordPress'e geçişte:** Fotoğraflar Medya Kütüphanesi'ne yüklenir. WordPress `srcset` boyutlarını kendisi üretir.
