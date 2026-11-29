# 01 · Mevcut Durum Analizi (eski site)

## Altyapı

- 2000'lerin başındaki yöntemle **elle yazılmış statik site**. Yönetim paneli yok.
- Sayfalar tek tek `.html` dosyaları (`sirketimiz.html`, `iletisim.html` vb.). Bazı `.asp` ve `.php` dosyaları da var.
- **Tablo tabanlı yerleşim**, Photoshop'ta dilimlenmiş görseller (`index_01.jpg`, `index_02.jpg` …) ve `spacer.gif`.
- Menü ve başlıkların bir kısmı metin değil, resim.
- Ürün listesi `index_hizmet.html` dosyasından **iframe** içinde geliyor.
- Sol üstte AXA Sigorta logosu ve sağda bir AXA görseli var. Site AXA markasıyla çalışıyor.

## PageSpeed Insights sonuçları (yenileme öncesi)

| | Performans | Erişilebilirlik | En İyi Uygulamalar | SEO |
|---|---|---|---|---|
| Masaüstü | 93 | **45** | 96 | 91 |
| Mobil | 90 | **45** | 92 | 91 |

"Ajan Tabanlı Tarama" sonucu: 1/2 (ayrıntısına bakılmadı).

**Yorum:**
- Hız sorun değil. Yenilemenin gerekçesi hız olmamalı.
- Asıl sorun **erişilebilirlik**.
- Mobilde site, masaüstü düzeninin küçültülmüş hali olarak görünüyor. Yazılar okunmuyor.

## Erişilebilirlikte başarısız olan denetimler

- Resimlerde `alt` metni yok.
- Form alanlarında `label` yok.
- `iframe` başlığı (`title`) yok.
- Renk kontrastı yetersiz.
- `<html>` etiketinde `lang` yok.
- Dokunma hedefleri çok küçük ve sık.
- `<main>` işareti yok.

Bunlar yama ile değil, yeni ve anlamlı HTML ile baştan çözülecek. **Hedef: erişilebilirlik 90+.** Bitmiş site aynı araçla tekrar test edilecek.

## SEO ve içerik sorunları

- `title` yalnızca "HANDE SİGORTA".
- Eski meta etiketleri (`revisit-after`, `distribution`, `rating`) ve uzun anahtar kelime listesi var. Bugün işe yaramıyorlar.
- "İnsan Kaynakları" menüsü boş bağlantıya (`#`) gidiyor.
- Ana sayfadaki e-posta formunun çalıştığı doğrulanmadı. `.asp` dosyaları Linux hostingde büyük ihtimalle çalışmıyor.

## Eski içerik (taşınmayacak)

> **Karar:** Eski içerik taşınmayacak, yeni metinler yazılacak. Kaza tutanağı PDF'i ve eski görseller de alınmayacak.

Kayıt amaçlı:
- Menü: Ana Sayfa, Şirketimiz, Hasar İşlemleri, İnsan Kaynakları (boş), İletişim
- Ana sayfadaki 13 hizmet: Sağlık, İşveren Sorumluluk, Kar Kaybı, Montaj, Tekne, Cam Kırılması, Hırsızlık, İnşaat, Kıymet Nakliyat, Otobüs Z.K.F.K., Tehlikeli Maddeler Zorunlu Sorumluluk, Asansör Kazalarında Üçüncü Kişilere Karşı Sorumluluk, Üçüncü Şahıslara Karşı Mali Sorumluluk
- Çağrılar: "Poliçenizin tarihini kaydedelim…" (e-posta formu), "Kaskoda Size Özel Fiyat"
- Dosyalar: `tutanak.pdf`, `kaska_img.jpg`, `tutanak_img.jpg`
