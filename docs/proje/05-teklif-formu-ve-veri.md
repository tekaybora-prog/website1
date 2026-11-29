# 05 · Teklif Formu ve Veri Kaydı

## Form alanları (sade)

| Alan | Zorunlu | Not |
|---|---|---|
| Ad Soyad | Evet | |
| Telefon | Evet | |
| Ürün | Evet | 10 üründen seçim |
| Kısa not | Hayır | |
| KVKK aydınlatma metnini okudum | Evet | Onay kutusu |
| Kampanya ve bilgi iletimi onayı | **Hayır** | Ayrı, isteğe bağlı onay kutusu |

**Formda istenmeyecekler:** TC kimlik no, plaka, ruhsat bilgisi. Bunlar telefonda alınacak. Böylece form kısalır, KVKK yükü ve güvenlik riski azalır.

## Altyapı

Hosting cPanel ve WordPress olduğu için ayrı bir form hizmetine gerek kalmayabilir.

**Seçilen:** Contact Form 7 + Flamingo (gerekçe: [11-teknoloji-secimi.md](11-teknoloji-secimi.md))
- Gelen başvuru e-postaya düşer.
- Kayıt WordPress içinde saklanır, listelenir ve dışa aktarılabilir.
- Fluent Forms 2026'daki açık geçmişi nedeniyle tercih edilmedi. "Database for Contact Form 7" eklentisi kullanılmaz.

**Kayıt güvenliği:**
- Kayıtlar düzenli dışa aktarılır. Saklama süresi dolunca WordPress'ten silinir.
- Üye kaydı kapalı. Panele yalnızca tek yönetici erişir, 2FA açık.

**Alternatif (seçilmedi):** Tally, Jotform, Google Forms vb. Veri yurt dışında tutulur.

## Çapraz satış ve saklama

- Form kayıtları çapraz satış için saklanacak.
- **Pazarlama onayı vermeyenlerin kaydı çapraz satış listesine alınmaz.**
- Veri saklama süresi belirlenmeli.
- Kayıtların düzenli yedeklenmesi gerekiyor. Yöntem kurulumdan sonra belirlenecek.

## Dikkat (hukuki görüş değildir)

- KVKK aydınlatma metni ve açık rıza metni şart.
- Ticari ileti (arama/SMS) için **İYS** (İleti Yönetim Sistemi) kaydı gerekebilir.
- Verilerin AXA ile paylaşımı ve acentenin veri sorumluluğu konusunda AXA'nın kuralları olabilir.
- Hukukçuya ve/veya AXA'ya sorulmalı.
