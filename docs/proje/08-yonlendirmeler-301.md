# 08 · 301 Yönlendirmeleri

Eski adresler Google'da ve başka sitelerde kayıtlı. Silindikten sonra hata vermemeleri için kalıcı (301) yönlendirme yapılacak. Kural dosyası `docs/giden/` altında üretilecek ve `.htaccess` ya da bir yönlendirme eklentisiyle eklenecek.

## Bilinen eski adresler

Liste `public_html` ekran görüntülerinden çıkarıldı. Ürün sayfalarının tam dosya adları görüntülerden teyit edilip doldurulacak.

| Eski adres | Yeni adres | Not |
|---|---|---|
| `/index.html` | `/` | |
| `/sirketimiz.html` | `/hakkimizda/` | |
| `/hasar_islemleri.html` | `/kaza-sonrasi/` (adı kesinleşecek) | |
| `/iletisim.html` | `/iletisim/` | |
| `/index_hizmet.html` | `/#urunler` | iframe ile gelen eski ürün listesi |
| Yeni sitede karşılığı olan ürün sayfaları (`…html`, `…_2.html`) | İlgili ürün sayfası | `_2` sürümleri aynı sayfanın kopyası |
| Karşılığı olmayan ürün sayfaları | `/#urunler` | **Onay bekliyor** |

## Bekleyen karar

Karşılığı olmayan ürünler (kar kaybı, montaj, inşaat, nakliyat, otobüs, asansör, akaryakıt istasyonu, eczane, hayat, çocuk eğitim vb.) için iki seçenek var:

- **A (önerilen):** Ana sayfadaki ürünler bölümüne yönlendir. Ziyaretçi hata sayfası görmez.
- **B:** "Artık sunmuyoruz" diye bırak.
