# 04 · Ürünler

## Sitede yer alacak ürünler (yalnızca bu 10'u, sitedeki sırasıyla)

**Sağlık: öncelikli (karar #26)**
1. Tamamlayıcı Sağlık Sigortası
2. Özel Sağlık Sigortası
3. Seyahat Sağlık Sigortası

**Araç**
4. Trafik Sigortası
5. Kasko
6. Yeşil Kart Sigortası

**Ev**
7. DASK
8. Konut Sigortası

**İşyeri ve Tekne**
9. İşyeri Sigortası
10. Tekne Sigortası

## Sağlık önceliği sitede nasıl uygulanıyor

- **Menü:** "Ürünlerimiz" açılınca solda geniş, vurgulu bir sağlık paneli çıkıyor (kısa açıklamalarla ve karşılaştırma bağlantısıyla). Diğer gruplar sağda sade sütunlarda.
- **Ana sayfa:** Başlık sağlık odaklı ("Önce sağlık"). Başlığın altında 3 sağlık kısayolu var. Hemen ardından büyük sağlık kartları ve "Tamamlayıcı mı, özel mi?" karşılaştırması geliyor. Diğer 7 ürün daha küçük kartlarla sonra listeleniyor.
- **Formlar:** Ürün listesinde "Sağlık" grubu ilk sırada.
- **SSS:** İlk iki soru sağlıkla ilgili.
- **Ürün sayfaları:** Tamamlayıcı ve Özel Sağlık sayfalarında karşılaştırma var. Sağlık dışındaki ürün sayfalarında "Sağlık sigortanızı da birlikte planlayalım" kutusu var (çapraz satış).
- **Alt bilgi ve "Diğer ürünlerimiz":** Sağlık ürünleri ilk sırada.

## Ürün sayfası yapısı (karar #27)

Her ürünün iki alt sekmesi var:
- **Teklif Al** (`/sigorta/<ürün>`): kısa özet ve form.
- **Detaylar** (`/sigorta/<ürün>/detaylar`): neleri kapsar, kısa bilgiler, bilmeniz gerekenler, ürüne özel SSS.

Detaylar metinleri `prototip/content.js` içindeki `details` bölümünde. Hepsi **genel bilgidir** ve AXA ürün şartlarıyla kontrol edilmeli. Özellikle kontrol edilmesi gerekenler: Schengen için en az 30.000 € teminat, DASK'ın istendiği işlemler, TSS katılım payı, yeşil kart süre seçenekleri.

Karşılaştırmadaki bilgiler geneldir. Yayından önce AXA'nın tamamlayıcı ve özel sağlık ürün şartlarıyla kontrol edilmeli.

## Metinler

Claude Docs: [Hande Sigorta: Ürün Sayfası Metinleri](https://claude.ai/artifact/72NTvCYbeLamd9spyxWS2q)

Her ürün için şu başlıklar var:
- Ne işe yarar
- Kimler için
- Teklif için neler hazırlanmalı
- Buton yazısı

Dokümanın sonunda form metinleri de var.

## Kurallar

- **Basit, açık, net.** Kapsam ayrıntısı bilerek verilmedi.
- Yayından önce **AXA ürün şartlarına göre kontrol edilmeli.**
- Yeşil Kart ve Tekne metinleri özellikle gözden geçirilmeli.
- "Teklif için hazırlayın" satırları ziyaretçiyi hazırlamak içindir. Bu bilgiler formda istenmez, telefonda alınır.

## Sitede olmayacak eski ürünler

Kar kaybı, montaj, inşaat, kıymet nakliyat, otobüs Z.K.F.K., asansör, tehlikeli maddeler, akaryakıt istasyonu, eczane, hayat, çocuk eğitim, işveren sorumluluk, cam kırılması, hırsızlık, üçüncü şahıs mali sorumluluk.

Bu ürünlerin eski adresleri için bkz. [08-yonlendirmeler-301.md](08-yonlendirmeler-301.md).
