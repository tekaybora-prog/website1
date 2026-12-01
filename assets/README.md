# assets/: sitenin bütün görsel ve dosya varlıkları

Prototip bu klasörü `/assets/...` adresinden sunar (`assets/img/kasko.webp` → `/assets/img/kasko.webp`).
Bir dosyayı **aynı adla** değiştirmek yeterlidir, sayfayı yenileyince yenisi görünür. Sunucuyu yeniden başlatmak gerekmez.

| Klasör | İçerik |
|---|---|
| `img/` | Fotoğraflar (WebP). Kurallar ve kaynaklar: [docs/proje/13-gorseller.md](../docs/proje/13-gorseller.md) |
| `symbol/` | Marka sembolü / logo (SVG ana dosya, PNG çıktılar) |
| `icon/` | Site simgesi (favicon) |
| `fonts/` | Yazı tipleri (yalnızca kendi sunucumuzdan, lisansı uygun) |
| `belgeler/` | İndirilebilir belgeler (PDF) |

## Fotoğraf adlandırma (img/)

- `<ad>.webp`: büyük dosya. Genişlik ve yüksekliği `prototip/content.js` → `photos` içinde yazılıdır.
- `<ad>-<genişlik>.webp`: başka boyutlar, ör. `kasko-800.webp`, `kasko-400.webp`, `kasko-2400.webp`.
- Yeni bir boyut eklemek için dosyayı bu adla koymak yeter. Sayfa `srcset` listesini klasördeki dosyalardan kendisi oluşturur, tarayıcı da ekrana uygun olanı seçer.
- Fotoğraf değiştirilirken **en-boy oranı** değişirse `content.js` içindeki `w`/`h` de güncellenir (sayfa kaymasın diye).
- Yeni fotoğraf eklemeden önce kaynak ve lisans kontrol edilir (13-gorseller.md).
