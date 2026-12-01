# 06 · Ziyaretçi Arayüzü

> Plan belgesi, 2026-12-01. Dizin: [README](README.md). Karar etiketleri: **P** = verildi ([07](07-uygulanabilir-kararlar.md)), **AK** = açık ([08](08-acik-konular.md)).

## Kısaca

- Ziyaretçinin gördüğü site **değişmez**. Panel, sitenin tasarımını değil içeriğini yönetir.
- Yeni olan üç küçük şey: ürün gizleme/gösterme, duyuru bandı, tatil/mesai notu.
- Panel ne yaparsa yapsın bozulamayan kurallar sunucuda zorlanır: sağlık önce gelir, en az bir ürün görünür, yasal sayfalar kapatılamaz.

## Değişmeyenler

Bunlar `docs/proje/kararlar.md` kararlarıdır ve panel ayarı **değildir**:

- Ana sayfa düzeni: üstte Teklif Al ve WhatsApp, altında ürünler (karar #6).
- Sağlık ürünlerinin her yerde önce gelmesi (karar #26).
- Her teklif alanında önce telefon ve WhatsApp, sonra form (karar #41).
- "Teklif ve iletişim 7/24" vurgusu; telefon için 7/24 ya da dönüş süresi vaadi olmaması (karar #34).
- Teklif formunun alanları: ad, telefon, ürün, not, KVKK onayı, isteğe bağlı pazarlama onayı (karar #13).
- Renkler, erişilebilirlik hedefi, mobil öncelik.
- Çerez panelinin davranışı (karar #38).
- Harici font, CDN, analitik olmaması.

Panelde bunları değiştiren bir düğme bulunmaz. Değişmeleri gerekirse karar olarak ele alınır, kodda değişir.

## Site içeriği deposu

**P41 · İçerik `content.js` içinden veri dosyalarına ayrılır.**

```
icerik/
├── yayin.json        ← sitenin okuduğu, yayımlanmış içerik
├── taslak.json       ← panelde düzenlenen, henüz yayımlanmamış hâl
└── surumler/         ← her yayımlamada tam kopya: 2026-12-05T14-30_kullanici.json
```

- `content.js` silinmez; `yayin.json` dosyasını okuyup bugünkü adlarla dışa veren ince bir yükleyiciye dönüşür. `pages.js` içindeki şablonlar aynı kalır.
- Site, `yayin.json` değişince **yeniden başlatılmadan** yeni içeriği okur (dosyanın değişme zamanına bakar). Bugünkü "content.js değişirse sunucu yeniden başlatılır" kuralı kalkar.
- Site süreci panele bağımlı değildir (P1): panel kapalıyken de son yayımlanan içerikle çalışır.
- `yayin.json` yazımı tek adımda yapılır (geçici dosyaya yaz, sonra adını değiştir); yarım yazılmış dosya siteye ulaşmaz.
- İçerik dosyaları kişisel veri içermez, depoya girer. `surumler/` klasörünün depoya girip girmeyeceği 14-gitignore-kilavuzu.md ile kontrol edilir (öneri: girmez, yedeğe girer).
- Yasal metinler (`yasal.js`) aynı depoya taşınır ve **sürüm numarası** alır.
- Uygulama notu: önizleme için `pages.js` içeriği modül yüklenirken değil, çağrı sırasında almalıdır. Küçük bir düzenleme gerektirir.

A yolunda (yalnız WordPress, [AK-1](08-acik-konular.md#ak-1)) bu depo yine işe yarar: netleşmiş metinler WordPress'e tek kaynaktan aktarılır.

## Panelin siteye getirdikleri

**P43 · Düşük riskli üç ekleme.**

| Özellik | Ziyaretçi ne görür | Kural |
|---|---|---|
| Ürün görünürlüğü | Gizlenen ürün menüden, ana sayfadan, formdaki seçimden ve site haritasından kalkar | En az bir ürün görünür kalır |
| Detaylar sekmesi görünürlüğü | Ürün sayfasında yalnız "Teklif Al" sekmesi görünür | Teklif sekmesi kapatılamaz |
| Sayfa görünürlüğü | Kaza sonrası, Hakkımızda gibi sayfalar menüden ve alt bilgiden kalkar | Ana sayfa, Teklif, İletişim ve yasal sayfalar kapatılamaz |
| Duyuru bandı | Sayfanın üstünde tek satır düz metin (en çok ~140 karakter), isteğe bağlı bitiş tarihi | Bağlantı yalnız site içi. Kırmızı zemin kullanılmaz (renk kuralı). `role="status"`; kapatılabilir |
| Tatil/mesai notu | İletişim bilgilerinin yanında "29 Ekim'de telefonumuz kapalı. Online teklif ve WhatsApp açık." | Başlangıç ve bitiş tarihi. Not, 7/24 kanalları her zaman hatırlatır |

- Tarihli öğeler sayfa çizilirken değerlendirilir; zamanlayıcı ya da arka plan işi gerekmez.
- **P44 · Gizlenen ürünün adresi 404 vermez**, ürünler bölümüne **geçici** olarak yönlenir (302) ve arama motorlarına kapatılır. Ürün yeniden açılınca adres aynen çalışır.
- **Bakım modu** ve zamanlanmış yayımlama daha risklidir; istenip istenmediği açık: [AK-12](08-acik-konular.md#ak-12).

## Sunucuda zorlanan korumalar

**P42.** Panel arayüzü atlansa bile sunucu şu durumları yayımlamaz:

| Koruma | Neden |
|---|---|
| En az bir ürün görünür | Boş ürün listesi sitenin amacını ortadan kaldırır |
| Sağlık grubu ilk sırada | Karar #26 |
| Yasal sayfalar kapatılamaz, boş bırakılamaz | KVKK aydınlatma yükümlülüğü |
| Telefon Türkiye numarası olarak çözülmeli (`normalizePhone`) | Yanlış numara = ulaşılamayan acente |
| WhatsApp numarası yalnız rakam, 12 hane | `wa.me` biçimi |
| Bağlantılar yalnız `https:` ya da site içi | Zararlı bağlantıya karşı |
| Alan uzunluk sınırları | Düzenin bozulmaması |
| Köşeli parantezli yer tutucu (`[LEVHA KAYIT NO]`) kalırsa sitede "bekleniyor" etiketi | Karar #39; mevcut davranış korunur |
| Her metin çıktıda kaçışlanır | XSS'e karşı; panelden HTML girilemez (P34) |

## Formlar ve rıza kayıtları

Ziyaretçi için form aynı kalır. Arka planda değişenler:

- Kayda **onay metninin sürümü** eklenir ([04](04-veri-yonetimi.md#rıza-kayıtları)).
- Yayın sitesinde kayıt "gelen kutusu"na yazılır, iç makine çeker ([02](02-mimari-ve-dagitim.md#site--iç-makine-çekme-modeli)).
- Bot tuzağı alanı (`web_sitesi`) ve sunucu doğrulaması korunur. CAPTCHA eklenmez.
- Form uç noktalarına istek sınırı konur (aynı adresten kısa sürede çok sayıda gönderim yavaşlatılır). Bunun için IP yalnız bellekte ve kısa süre tutulur, kayda yazılmaz. Kalıcı IP kaydı: [AK-11](08-acik-konular.md#ak-11).
- Hasar formunda fotoğraf kuralları aynı ([03](03-siber-guvenlik.md#dosya-yükleme)). Plaka alanı: [AK-5](08-acik-konular.md#ak-5).
- Teşekkür sayfası ve hasar dosya numarası aynı.

## Erişilebilirlik ve hız

Yeni öğeler için de geçerli:

- Duyuru bandı ve tatil notu metindir; görsel ya da simgeye dayanmaz, kontrastı yeterlidir, ekran okuyucuda duyurulur.
- Gizlenen ürün, klavye ve ekran okuyucu için de yok olur (yalnız görsel olarak saklanmaz).
- İçerik dosyadan okunduğu için sayfa hızı değişmez; ek istek, ek JavaScript yok.
- `acik-isler.md` içindeki Lighthouse ölçümü panel öncesinde yapılmalı ki sonradan karşılaştırılabilsin.

## Kaynaklar

- Bu belgedeki kurallar proje kararlarından (`docs/proje/kararlar.md`) ve tasarım yargısından türetildi; dış kaynak yok.
- Durum mesajları: https://design-system.service.gov.uk/components/notification-banner/
