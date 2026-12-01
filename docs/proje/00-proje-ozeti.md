# 00 · Proje Özeti

> Kaynak: claude.ai sohbeti (aktarım tarihi 2026-11-28)

## Amaç

**handesigorta.com.tr** adresindeki eski statik siteyi, bugünün standartlarına uygun yeni bir WordPress sitesiyle değiştirmek.

Sitenin asıl amacı şu: **Ziyaretçi kafası karışmadan, aradığı sigorta için kolayca teklif alabilmeli.** Teklif formundan gelen bilgiler çapraz satışta kullanılmak üzere kaydedilip saklanacak.

## Temel bilgiler

| Konu | Bilgi |
|---|---|
| Firma | Hande Sigorta |
| Bağlı olduğu şirket | Yalnızca **AXA Sigorta**. Başka şirketle çalışılmıyor. |
| Müşteri ağırlığı | Bireysel |
| Telefon ve WhatsApp | +90 541 482 10 65 (telefon: hafta içi 08:00 – 17:00, WhatsApp mesajı 7/24). Eski numara 0212 288 17 13 artık kullanılmıyor |
| 7/24 kanallar | Online teklif formu, WhatsApp, hasar bildirimi |
| E-posta | teklif@handesigorta.com.tr |
| Adres | Kore Şehitleri Cad. No:39 Yaprak Apt. K:2 D:5, Zincirlikuyu Sk., 34394 Şişli/İstanbul. "Şişli/İstanbul" posta kodundan eklendi. Google Haritalar'da "Kore Şehitleri Cd. 39B, Esentepe" olarak işaretleniyor |
| Alan adı | Firmaya ait |
| Hosting | cPanel (megahosting paketi), WP Toolkit mevcut |
| Platform kararı | WordPress, aynı alan adına, eski site silinerek kurulacak |

## Şu anki aşama

Eski site dosyaları `public_html` içinden siliniyor. Ardından WordPress ana alan adına kurulacak ve hemen Bakım Modu açılacak. Ayrıntılar için [07-hosting-ve-kurulum.md](07-hosting-ve-kurulum.md), açık işler için [acik-isler.md](acik-isler.md).

## Claude'da oluşturulan çalışmalar (claude.ai)

| Çalışma | Tür | Bağlantı |
|---|---|---|
| Mevcut Durum ve İçerik Envanteri | Claude Docs | (link sohbette, buraya eklenmedi) |
| Ana Sayfa Taslağı | Claude Design | https://claude.ai/artifact/JjxJad7bj5uoKDDordQTA2 |
| Ürün Sayfası Metinleri | Claude Docs | https://claude.ai/artifact/72NTvCYbeLamd9spyxWS2q |

## Belge dizini

- [01 · Mevcut durum analizi](01-mevcut-durum-analizi.md)
- [02 · Referans site ve gereksinimler](02-referans-site-ve-gereksinimler.md)
- [03 · Site yapısı ve ana sayfa](03-site-yapisi-ve-ana-sayfa.md)
- [04 · Ürünler](04-urunler.md)
- [05 · Teklif formu ve veri](05-teklif-formu-ve-veri.md)
- [06 · Marka ve tasarım](06-marka-ve-tasarim.md)
- [07 · Hosting ve kurulum](07-hosting-ve-kurulum.md)
- [08 · 301 yönlendirmeleri](08-yonlendirmeler-301.md)
- [09 · Hasar / kaza sonrası](09-hasar-kaza-sonrasi.md)
- [10 · Yasal ve uyum](10-yasal-ve-uyum.md)
- [11 · Teknoloji seçimi](11-teknoloji-secimi.md)
- [12 · Yerel prototip](12-prototip.md)
- [13 · Görseller](13-gorseller.md)
- [14 · Depoya neler girmez](14-gitignore-kilavuzu.md)
- [İleri planlar: yönetim paneli, dağıtım, güvenlik, veri](../plans/README.md)
- [Kararlar günlüğü](kararlar.md)
- [Açık işler](acik-isler.md)
