# Hosting firmasına gönderilecek mesaj

> **Nasıl kullanılır:** Aşağıdaki "Mesaj" bölümünü kopyalayıp hosting firmasının destek talebi (ticket) ekranından ya da destek e-postasından gönder. Destek talebi daha iyidir, çünkü cevaplar kayıt altında kalır.
>
> **Mesaja asla ekleme:** cPanel şifresi, kullanıcı adı, `cpsess…` ile başlayan bağlantılar. Firma kimliğini doğrulamak isterse bunu kendi müşteri panelinden yapar.
>
> Cevap gelince metni ya da ekran görüntüsünü `docs/gelen/icerik/` klasörüne koy.

---

## Mesaj

**Konu:** handesigorta.com.tr – Sunucu ve PHP sürümü hakkında bilgi talebi

Merhaba,

handesigorta.com.tr alan adına bağlı hosting hesabımızda (megahosting paketi) yeni bir WordPress sitesi kurmayı planlıyoruz. Sitede müşterilerimizden teklif formu aracılığıyla ad ve telefon bilgisi toplayacağımız için, kurulumdan önce sunucunun güncel ve güvenli olduğundan emin olmak istiyoruz. Aşağıdaki sorular hakkında bilgi verebilir misiniz?

**1. İşletim sistemi**
Hesabımızın bulunduğu sunucuda hangi işletim sistemi ve sürümü çalışıyor? (Örneğin AlmaLinux 8/9, CloudLinux 8/9 ya da CentOS 7.) Sunucu CentOS 7 veya CloudLinux 7 üzerindeyse, güncel bir sürüme taşınma planınız ve tarihi nedir?

**2. PHP sürümü**
Hesabımızda PHP 8.4 veya PHP 8.5 seçilebiliyor mu? Seçilebilen PHP sürümlerinin listesini paylaşabilir misiniz?

**3. Güvenlik yamaları**
Sunucudaki PHP paketlerine aşağıdaki güvenlik güncellemeleri uygulandı mı?
- Ekim 2026 güncellemesi (CVE-2026-109618 ve CVE-2026-109619, "PHP2Shell" olarak bilinen açıklar)
- 19 Kasım 2026 güncellemesi (CVE-2026-129289 dahil)

Kullandığımız PHP sürümüne bu yamaların uygulandığını nasıl doğrulayabiliriz?

**4. Sunucu tarafında koruma**
Sunucuda web uygulaması güvenlik duvarı (WAF), Imunify360 veya benzeri bir kötü amaçlı yazılım / saldırı koruması var mı?

**5. Yedekleme**
Hesabımızın otomatik yedeği alınıyor mu? Alınıyorsa ne sıklıkla alınıyor, kaç gün saklanıyor ve yedekler sunucudan ayrı bir yerde mi tutuluyor? Gerektiğinde yedekten geri yükleme nasıl yapılıyor?

**6. Sunucunun konumu**
Sunucu ve yedekler hangi ülkede bulunuyor? (Kişisel veri işleyeceğimiz için KVKK açısından bilmemiz gerekiyor.)

Bilgi verdiğiniz için şimdiden teşekkür ederiz.

Saygılarımızla,
Hande Sigorta
[Ad Soyad]
[Telefon]

---

## Cevaplar gelince neye bakacağız

| Soru | Kabul edilebilir cevap | Sorunlu cevap → ne olur |
|---|---|---|
| 1. İşletim sistemi | AlmaLinux / CloudLinux / Rocky **8 veya 9** | CentOS 7 / CloudLinux 7, taşınma planı yok → **hosting değiştirilir** |
| 2. PHP | 8.4 veya 8.5 seçilebiliyor | En yüksek 8.2 veya altı → hosting değiştirilir. Yalnızca 8.3 varsa geçici olarak kabul edilir, 2027 sonuna kadar |
| 3. Yamalar | "Evet, uygulandı" ve doğrulama yolu | "Bilmiyoruz" veya "hayır" → net bir tarih istenir. Tarih yoksa hosting değiştirilir |
| 4. Koruma | Imunify360 / WAF var | Yok → sitede Wordfence ile telafi edilir (engel değil) |
| 5. Yedek | Günlük ya da haftalık, en az 7 gün, sunucu dışında | Yok → UpdraftPlus ile kendimiz yedekleriz (engel değil) |
| 6. Konum | Türkiye | Yurt dışı → KVKK açısından hukukçuya sorulur |

Değerlendirme sonucu [docs/proje/11-teknoloji-secimi.md](../../proje/11-teknoloji-secimi.md) ve [kararlar.md](../../proje/kararlar.md) dosyalarına işlenir.
