# 11 · Teknoloji Seçimi

> Araştırma tarihi: 2026-11-28. Güvenlik bilgileri hızla eskir, her büyük adımdan önce tekrar kontrol edilmeli.

## Karar

**Seçenek A: WordPress, mevcut cPanel hostingde.** Ancak aşağıdaki **ön koşullar** sağlanmazsa hosting değiştirilir.

Değerlendirilen diğer seçenekler: B (statik site + harici form), C (Wix gibi site oluşturucu), D (özel uygulama). A seçildi, çünkü iki ihtiyacı ek ücret olmadan birlikte karşılayan tek seçenek bu:
- form verisinin kendi sunucumuzda, Türkiye'de kalması
- site sahibinin içeriği kendisi güncelleyebilmesi

## Araştırma bulguları

### PHP sürümleri

| Sürüm | Durum |
|---|---|
| 8.1 ve altı | Destek yok, yama gelmiyor. **Kullanılamaz.** |
| 8.2 | 31 Aralık 2026'da destek bitiyor. **Kullanılmamalı.** |
| 8.3 | 2027 sonuna kadar yalnızca güvenlik yaması |
| 8.4 | Güvenlik desteği 2028 sonuna kadar |
| 8.5 | Güvenlik desteği 2029 sonuna kadar |

WordPress'in önerdiği en düşük sürüm PHP 8.3. Yeni kurulumlar için 8.4 veya 8.5 öneriliyor.

### Son iki ayın kritik PHP açıkları

- **PHP2Shell (CVE-2026-109618 / 109619), Ekim 2026:** Uzaktan kod çalıştırmaya izin veriyor ve gerçek saldırılarda kullanılıyor (CISA KEV listesinde). 5.4'ten 8.5.11'e kadar bütün sürümleri etkiliyor. Yamalı sürümler: 8.5.12 / 8.4.27 / 8.3.36 / 8.2.35.
- **19 Kasım 2026 sürümü:** PHP-FPM'de istek kaçırma açığı (CVE-2026-129289) ve oturum ile ilgili başka açıklar var. Yamalı sürümler: **8.5.13 / 8.4.28 / 8.3.37 / 8.2.36**. Şimdilik bilinen bir saldırı yok.

**Asgari hedef:** PHP 8.4.28+ veya 8.5.13+. cPanel ve CloudLinux paketleri yamayı eski sürüm numarasıyla da taşıyabilir. Bu yüzden numaraya bakmak yetmez, hosting firmasına da sorulur.

### İşletim sistemi: çelişki var

Daha önce sunucunun CentOS 7 tabanlı olduğu ve cPanel 138 çalıştığı not edilmişti. Ancak cPanel, CentOS 7 ve CloudLinux 7 üzerinde 110'dan sonraki sürümlere izin vermiyor. Bu ikisi aynı anda doğru olamaz. Ya sunucu taşınmış ya da işletim sistemi yanlış okunmuş. **Doğrulanmalı.** Sunucu gerçekten CentOS 7 ise, cPanel'in bu sürüm için uzatılmış desteğinin 1 Ocak 2027'de bittiği bildiriliyor. Bu durumda hosting değiştirilir.

### WordPress eklentileri

- WordPress açıklarının yaklaşık %92'si eklentilerden, %8'i temalardan, yaklaşık %1'i çekirdekten çıkıyor (Patchstack 2026 verileri, ikincil kaynaklardan).
- Haftada 250'den fazla yeni eklenti açığı yayımlanıyor. Bunların yaklaşık %43'ü giriş yapmadan sömürülebiliyor.
- Bir açığın yayımlanmasından toplu saldırıya kadar geçen süre ortalama yaklaşık **5 saat**.
- **Fluent Forms**'ta 2026'da çok sayıda açık çıktı. Bunların arasında başvuru kayıtlarına yetkisiz erişim ve giriş gerektirmeyen bir XSS açığı var. Ayrıca Pro eklentisinin 6.2.7 sürümüne **arka kapı** yerleştirilmiş (tedarik zinciri saldırısı).
- Form eklentilerinde gerçek saldırılarda kullanılmış açıklar: Everest Forms Pro, Super Forms, Ninja Forms File Upload. Contact Form 7, Flamingo ve FluentCRM için 2026'da sömürülen bir açık bulunamadı. Bu, açık olmadığının kanıtı değildir.
- "Database for Contact Form 7" (contact-form-entries) eklentisinde kritik açıklar çıktı. **Kullanılmaz.**

## Bulguların ihtiyaçlara etkisi

| İhtiyaç | Etkisi | Ne yapılacak |
|---|---|---|
| Form kayıtlarını saklamak | Kayıtlar sunucuda duruyor. Bir ihlal, KVKK kapsamında kişisel veri ihlali demek | Az veri toplanır. Kayıtlar düzenli olarak dışa aktarılır ve saklama süresi dolunca silinir. Sunucu yedeklenir |
| Form eklentisi | Fluent Forms'un açık geçmişi, kayıtlara erişimle ilgili | **Contact Form 7 + Flamingo**. Pro veya ek paket yok |
| Çapraz satış (CRM) | Her yeni eklenti saldırı yüzeyini büyütür | Başlangıçta Flamingo'dan dışa aktarım yeterli. FluentCRM gerçekten ihtiyaç olursa yeniden değerlendirilir |
| Hosting | PHP ve işletim sistemi yamalarını hosting firması yapıyor | Hosting ön koşulları sağlanmazsa hosting değişir |
| Bakım | Saldırılar saatler içinde başlıyor | Eklentilerde otomatik güncelleme ve WAF. Haftalık kısa kontrol |
| Yönetim paneli | Pek çok açık abone (Subscriber) hesabı gerektiriyor | Üye kaydı kapalı tutulur. Tek yönetici, 2FA |

Sonuç: Bulgular A seçeneğini değiştirmiyor, ama ona **ön koşullar ve kurallar** ekliyor. B seçeneği (statik site) güvenlik açısından daha az açık verirdi. Ancak form verisi yurt dışında bir hizmette tutulacağı için KVKK sorunu yerinde kalıyor. Formu kendi sunucumuzda çalıştırmak istersek yine PHP gerekiyor.

## Hosting ön koşulları

Hosting firmasına sorulacaklar:

- [ ] Sunucunun işletim sistemi ne? (AlmaLinux / CloudLinux 8 veya 9 olmalı. CentOS 7 kabul edilmez.)
- [ ] PHP 8.4 veya 8.5 seçilebiliyor mu?
- [ ] PHP paketleri Ekim (PHP2Shell) ve 19 Kasım 2026 güvenlik yamalarını içeriyor mu?
- [ ] Sunucu tarafında WAF veya Imunify360 gibi bir koruma var mı?
- [ ] Otomatik yedek alınıyor mu, ne sıklıkla, kaç gün saklanıyor?

## Kesinleşen yapı

| Katman | Seçim |
|---|---|
| Çekirdek | WordPress (güncel sürüm), PHP 8.4.28+ / 8.5.13+ |
| Tema | Ana sayfa taslağından yapılmış hafif blok teması (sayfa oluşturucu eklentisi yok) |
| Form + kayıt | Contact Form 7 + Flamingo |
| E-posta | WP Mail SMTP |
| Çerez | Complianz veya CookieYes (biri seçilecek) |
| SEO + 301 | The SEO Framework + Redirection |
| Güvenlik | Wordfence (WAF) veya hostingin koruması, 2FA |
| Yedek | UpdraftPlus ve/veya hostingin yedeği |
| WhatsApp | `wa.me` bağlantısı (eklenti yok) |

**Eklenti sınırı:** Yaklaşık 8 eklenti. Her yeni eklenti için gerekçe yazılır. Pro veya ücretli ek paket alınmaz (aksi kararlaştırılmadıkça).

## Kaynaklar

- [PHP End-of-Life Dates (HeroDevs)](https://www.herodevs.com/blog-posts/php-end-of-life-dates-support-timeline-for-every-version-2026)
- [WordPress: PHP support clarification 2026](https://make.wordpress.org/core/2026/05/22/php-support-clarification-2026/)
- [WordPress 7.1 Server Compatibility](https://make.wordpress.org/hosting/handbook/compatibility/version/7-1/)
- [Help Net Security: PHP2Shell](https://www.helpnetsecurity.com/2026/10/21/php2shell-php-vulnerabilities-patched-cve-2026-109618-cve-2026-109619/)
- [Tenable: PHP2Shell FAQ](https://www.tenable.com/blog/php2shell-cve-2026-109618-cve-2026-109619-frequently-asked-questions-about-critical-php-remote)
- [BleepingComputer: PHP 18 flaws](https://www.bleepingcomputer.com/news/security/php-security-updates-fix-18-flaws-including-critical-rce-bugs/)
- [Aikido: PHP 19 November release](https://www.aikido.dev/blog/php-security-release-19-november-2026-cve-2026-115560)
- [WZ-IT: CVE-2026-129289](https://wz-it.com/en/blog/php-security-release-november-2026-php-fpm-cve-2026-129289-affected-applications/)
- [Webinhost: CentOS 7 → AlmaLinux, cPanel](https://blog.webinhost.com.br/blog-dicas/centos-7-almalinux-10-cpanel-versoes-php/)
- [EuroVPS: CentOS 7 / CloudLinux 7 EOL](https://www.eurovps.com/faq/announcement-end-of-life-eol-support-for-centos-7-cloudlinux-7-ubuntu-18-04-and-debian-10/)
- [Webmastered: 250+ weekly plugin vulnerabilities](https://www.webmastered.com/blog/wordpress-plugin-vulnerabilities-exploitable/)
- [Wordfence: Fluent Forms Pro backdoor](https://www.wordfence.com/threat-intel/vulnerabilities/detail/fluent-forms-pro-627-ninja-tables-pro-5213-remote-code-execution-via-backdoor)
- [Wordfence: Fluent Forms unauthenticated XSS](https://www.wordfence.com/threat-intel/vulnerabilities/wordpress-plugins/fluentform/fluent-forms-627-unauthenticated-stored-cross-site-scripting-via-name-field-nested-password-member)
- [Wordfence: Everest Forms Pro exploited](https://www.wordfence.com/blog/2026/06/attackers-actively-exploiting-critical-vulnerability-in-everest-forms-pro-plugin/)
- [Wordfence: Super Forms exploited](https://www.wordfence.com/blog/2026/09/attackers-actively-exploiting-critical-vulnerability-in-super-forms-plugin/)
- [Vulners: Database for Contact Form 7](https://vulners.com/cnnvd/CNNVD-202601-4813)
