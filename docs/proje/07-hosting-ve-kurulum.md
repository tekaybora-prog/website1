# 07 · Hosting ve Kurulum

> ⚠️ **Bu dosyaya ve projenin hiçbir yerine şifre, kullanıcı adı ya da `cpsess…` oturum bağlantısı yazılmaz.**

## Sunucu

| Konu | Bilgi |
|---|---|
| Panel | cPanel 138 (Jupiter teması) |
| Paket | megahosting |
| Veritabanı | MariaDB 10.11 |
| İşletim sistemi | CentOS 7 tabanlı (desteği bitmiş görünüyor) |
| WordPress aracı | WP Toolkit var |
| Alan adı | Firmaya ait |

> ⚠️ **Çelişki:** cPanel 138, CentOS 7 üzerinde çalışamaz (CentOS 7'de son sürüm 110). İşletim sistemi bilgisi doğrulanmalı. Bkz. [11-teknoloji-secimi.md](11-teknoloji-secimi.md).

**Hosting firmasına sorulacaklar:** [11-teknoloji-secimi.md → Hosting ön koşulları](11-teknoloji-secimi.md#hosting-ön-koşulları). PHP en az 8.4.28 veya 8.5.13 (ya da aynı yamaları içeren paket) olmalı.

## Karar: eski site silinip aynı alan adına kurulacak

Alt alan adına (`yeni.handesigorta.com.tr`) kurulum önerilmişti, ama **reddedildi**. Yedek alınması da **istenmedi** (önerildi, karar site sahibinin).

## Silme kuralları

1. **Yalnızca** Dosya Yöneticisi → `public_html` klasörünün **içindekiler** silinir. Klasörün kendisi silinmez.
2. "Alan Adları" bölümünden alan adı **kaldırılmaz**. Bu işlem DNS, SSL ve e-postayı etkiler.
3. Ayarlar → "Gizli dosyaları göster (dotfiles)" açılır. Şunlara dikkat:
   - `.well-known/` → **silinmez** (SSL doğrulaması)
   - `cgi-bin/` → **silinmez**
   - `.htaccess` → silmeden önce içeriği kontrol edilir (PHP sürümü ya da yönlendirme ayarı içerebilir)
4. Müşteri verisi kontrolü:
   - `.txt`, `.csv`, `.xls`, `.mdb`, `.sql` dosyası var mı (`assets`, `gorsel`, `images` içi dahil)
   - cPanel → MySQL Veritabanları: veritabanı varsa içeriğine bakmadan silinmez
   - Saklanan bir müşteri listesi varsa önce indirilir
5. Eski form dosyaları: `mail_kaydet.asp`, `e_mail.asp`, `gonder.asp`, `vademi_hatirlat.asp`, `sagligim.php`

## Kurulum sırası

1. `public_html` içini temizle (yukarıdaki kurallarla). Mümkünse trafiğin az olduğu bir saatte yap.
2. WP Toolkit → Install: ana alan adı, dil Türkçe, PHP 8.4 veya 8.5 (8.2 ve altı seçilmez). Yönetici şifresini site sahibi belirler ve kimseyle paylaşmaz.
3. Hemen **Bakım Modu**'nu aç. Mesaj: "Yakında yeni sitemizle buradayız, teklif için +90 541 482 10 65"
4. SSL/TLS Durumu → AutoSSL Çalıştır
5. Tema, form, sayfalar hazırlanır.
6. 301 yönlendirmeleri eklenir ([08](08-yonlendirmeler-301.md)).
7. sitemap.xml ve robots.txt kontrol edilir, Google Search Console kaydı yapılır, Google İşletme Profili güncellenir.
8. PageSpeed ile tekrar test edilir (hedef: erişilebilirlik 90+).
9. Bakım modu kapatılır.

## Kurulumdan sonra beklenen ekran görüntüleri

- Yeni sitenin tarayıcıdaki görünümü (bakım modu ya da WordPress karşılama sayfası)
- WordPress yönetim panelinin ana ekranı (giriş bilgisi olmadan)
- MultiPHP Yöneticisi (PHP sürümünü görmek için)
- (İsteğe bağlı) `.htaccess` içeriği
