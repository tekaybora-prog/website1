# 06 · Marka ve Tasarım

## Renkler (AXA'nın halka açık renkleri)

| Rol | Renk | Kullanım |
|---|---|---|
| Ana renk | `#00008F` (AXA koyu mavi) | Butonlar, başlıklar |
| Vurgu | `#FF1721` (AXA kırmızı) | **Yalnızca** üstteki ince çizgi |
| Açık zemin | AXA soluk mavisine yakın bir ton | Bölüm arka planları |

- Kırmızı, butonlarda kullanılmaz. Beyaz yazıyla birlikte kontrast standardının altında kalıyor.
- Bu renk kodları **resmî belgeden değil**, halka açık kaynaklardan alındı.

## AXA'ya sorulacaklar

Logo çalışması bu cevaplar gelmeden başlamayacak.

1. Acente sitesinde AXA logosu ve adı kullanılabiliyor mu, hangi biçimde? ("AXA yetkili acentesi" gibi)
2. Kendi logomuzu AXA renkleriyle yapmak serbest mi, yoksa acente logosu AXA yönergesine göre mi hazırlanmalı?
3. Site metinlerinde veya ürün açıklamalarında AXA onayı gerektiren bir şey var mı?

## Site sahibinden beklenen malzeme

Bu malzemeler uydurulmayacak. Sahte olursa güveni kırar.

- [ ] Logo (PNG/SVG). Yeni bir logo da yapılabilir (AXA cevabından sonra).
- [ ] Gerçek fotoğraflar (ofis, ekip). Stok fotoğraf kullanılmayacak.
- [ ] Gerçek rakamlar (kaç yıldır sektörde, müşteri sayısı vb.). Yoksa bölüm eklenmez.
- [ ] Gerçek müşteri yorumları (izinli). **Uydurma yorum yok.**

Gelen dosyalar `docs/gelen/` klasörüne konur.

## Tasarım ilkeleri

- Modern, anlamlı HTML: `<header>`, `<nav>`, `<main>`, `<footer>`, `lang="tr"`
- Mobil öncelikli, esnek yerleşim (flexbox/grid, rem)
- Yeterli kontrast, büyük dokunma hedefleri, klavye ile gezinme
- Tüm görsellerde `alt` metni, tüm form alanlarında `label`
- Görseller WebP/AVIF formatında ve `loading="lazy"` ile
