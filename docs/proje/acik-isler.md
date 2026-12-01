# Açık İşler

## Site sahibinin yapacakları

### Hemen
- [ ] **cPanel şifresini değiştir** (sohbette yazılı paylaşıldı)
- [ ] `public_html` temizliği: gizli dosyaları göster, `.well-known` ve `cgi-bin` klasörlerine dokunma, `.htaccess` içeriğini ilet
- [ ] Müşteri verisi kontrolü: `.csv`, `.xls`, `.mdb`, `.sql` dosyası var mı, MySQL veritabanı var mı
- [ ] WP Toolkit ile WordPress kur (Türkçe, en yeni PHP), ardından Bakım Modu'nu aç
- [ ] AutoSSL çalıştır
- [ ] Ekran görüntülerini ilet: site, WP paneli, MultiPHP

### Bilgi / malzeme
- [ ] 301 kararını ver: karşılığı olmayan ürün adresleri ürünler bölümüne mi yönlensin? (önerilen: evet)
- [x] WhatsApp numarası: telefonla aynı, +90 541 482 10 65 (2026-11-28)
- [x] Adres (2026-11-28)
- [ ] Haritadaki işaretin doğru binada olduğunu kontrol et (Google "39B" gösteriyor)
- [x] Mesai saatleri: hafta içi 08:00 – 17:00 (2026-11-28)
- [ ] Acente unvanı ve levha kayıt numarası (nasıl bulunur: `docs/ozel/2026-12-01_levha-kayit-ve-axa-ibaresi.md`)
- [ ] AXA'dan onaylı acente ibaresi ve sitede yayımlanacak yetkiler (aynı belgede 4 soru)
- [ ] Yasal metinler için MERSİS no, KEP adresi; hukukçudan saklama süreleri
- [x] E-posta: teklif@handesigorta.com.tr (2026-11-28)
- [ ] Dijital kaza tutanağı adresi (e-Devlet veya SBM)
- [ ] Sembol seçimi: 8 aday `assets/symbol/adaylar/` içinde (2026-12-01)
- [ ] Logo, rakamlar, fotoğraflar, izinli müşteri yorumları
- [ ] AXA'ya marka/logo/metin sorularını sor ([06](06-marka-ve-tasarim.md))
- [ ] Hukukçu/AXA: İYS, saklama süresi, veri paylaşımı ([10](10-yasal-ve-uyum.md))
- [ ] Hosting firmasına ön koşul sorularını sor (işletim sistemi, PHP 8.4/8.5, Ekim ve Kasım 2026 yamaları, WAF, yedek). Bkz. [11](11-teknoloji-secimi.md#hosting-ön-koşulları)
- [ ] cPanel → "Sunucu Bilgisi" ekran görüntüsünü ilet (işletim sistemi çelişkisi için)
- [ ] Yeni site için yedekleme önerisini onayla (karar #23)
- [ ] SSS için eklenecek sorular

### İleri planlar (yönetim paneli ve dağıtım)
Ayrıntı: [docs/plans/](../plans/README.md). Açık konuların tamamı: [08-acik-konular.md](../plans/08-acik-konular.md).
- [ ] `prototip/hesaplar.json` içindeki örnek hesapları kendi e-posta adreslerinizle ve yalnız prototipe özel şifrelerle değiştirin (başka yerde kullandığınız şifreyi yazmayın)
- [ ] Plan kararlarını (P1–P45) gözden geçir, onayla ya da itiraz et ([07](../plans/07-uygulanabilir-kararlar.md))
- [ ] **AK-1:** Yayın sitesi WordPress mi kalacak, özel panel yayında kullanılacak mı? (öneri: WordPress kalır)
- [ ] **AK-2:** Panel girişinde ikinci adım: doğrulama uygulaması mı, e-posta kodu mu? (öneri: doğrulama uygulaması)
- [ ] **AK-10:** Ofiste sürekli açık kalacak bilgisayar, yedek diski, güç kaynağı var mı; bakımı kim yapacak?
- [ ] Hukukçuya ve AXA'ya 11 soruyu ilet ([08 → son tablo](../plans/08-acik-konular.md#hukukçuya-ve-axaya-sorulacaklar)): saklama süreleri, acentenin rolü, İYS, hasar verisi
- [ ] Hosting firmasına ek sorular: veri merkezinin ülkesi, SPF/DKIM/DMARC, 465 portundan gönderim (AK-14)

### Prototip
- [ ] `telefonda-test.bat` ile kendi iPhone/Android telefonunda kaza sayfasındaki fotoğraf yüklemeyi ve 112 düğmesini dene
- [ ] Hasar fotoğraflarının yayın sürümünde nerede ve ne kadar süre saklanacağına karar ver (KVKK)
- [ ] `baslat.bat` ile prototipi aç, görünüm ve akış hakkında geri bildirim ver ([12](12-prototip.md))
- [ ] Ürün metinlerini gözden geçir (`prototip/content.js` ya da sayfalar üzerinden)

## Claude'un hazırlayacakları

- [x] Yerel prototip (2026-11-28)
- [ ] Prototipte Lighthouse erişilebilirlik ölçümü
- [x] İleri planların belgeleri: `docs/plans/` (2026-12-01)
- [x] `/yonetim` sayfalarına geçici e-posta + şifre girişi, 2 örnek yönetici hesabı (`prototip/hesaplar.json`, karar #44) (2026-12-01)
- [ ] **Plan Aşama 0** (hiçbir karara bağlı değil): `/yonetim` sayfalarını 127.0.0.1 dışına kapat (`telefonda-test` sırasında giriş düz HTTP ile ağa açılıyor), Node'u 26.13.1+ sürümüne güncelle, içeriği `content.js` içinden veri dosyasına ayır
- [ ] Plan Aşama 1: yerel panel ve `servis.mjs` (Aşama 0'dan sonra)

- [ ] Tema seçimi ve WordPress'e uyarlama (ana sayfa taslağından)
- [ ] Teklif formu kurulum adımları (Contact Form 7 + Flamingo önerisi)
- [ ] Kaza Sonrası / Hasar İşlemleri sayfası metni
- [x] KVKK, Gizlilik, Çerez ve Ticari İleti sayfaları taslağı + çerez paneli (2026-12-01). Hukukçu/AXA kontrolü bekliyor
- [ ] Yayın sürümü: çerez rıza kayıtlarının saklanması (rehber Ek-1) ve çerez paneli için WordPress çözümü
- [ ] Hakkımızda ve İletişim sayfaları
- [ ] 301 yönlendirme kuralları (`docs/giden/`)
- [ ] Ürün ikonları (logo ve renk netleşince)
- [ ] Yayın sonrası PageSpeed testi ve karşılaştırma
