# 08 · Açık Konular

> Plan belgesi, 2026-12-01. Dizin: [README](README.md). Verilmiş kararlar: [07](07-uygulanabilir-kararlar.md).

Buradaki konular **henüz karara bağlanmadı**: ya site sahibinin tercihi, ya hukukçunun/AXA'nın yanıtı, ya da bir ölçüm gerekiyor. Her konuda bir öneri ve "karar gelene kadar ne yapılır" yazılıdır; böylece iş durmaz.

## Özet

| # | Konu | Kim karar verir | Neyi bekletir |
|---|---|---|---|
| [AK-1](#ak-1) | Yayın mimarisi (WordPress / Node / karma) | Site sahibi | Aşama 4; panelin yayındaki rolü |
| [AK-2](#ak-2) | İkinci adımın türü (doğrulama uygulaması / e-posta kodu) | Site sahibi | Aşama 2 |
| [AK-3](#ak-3) | Saklama süreleri | Hukukçu, AXA | Aşama 2'nin gerçek veriyle kullanımı |
| [AK-4](#ak-4) | Acentenin rolü ve İYS kaydı | Hukukçu, AXA | Aydınlatma metni, ihlal planı, pazarlama |
| [AK-5](#ak-5) | Hasar verisinin hukuki durumu; plaka alanı | Hukukçu, AXA, site sahibi | Hasar formunun yayına çıkması |
| [AK-6](#ak-6) | Çalışan yetkileri ve günlük kullanım ayrıntıları | Site sahibi (çalışanlarla deneyerek) | Aşama 2 rol ayarları |
| [AK-7](#ak-7) | Panelden yeni ürün eklenebilsin mi | Site sahibi | İçerik bölümünün kapsamı |
| [AK-8](#ak-8) | Kayıtların yayın sitesinden iç makineye aktarımı | AK-1'den sonra | Aşama 4 |
| [AK-9](#ak-9) | Ofis dışından panel erişimi | Site sahibi | Aşama 3 |
| [AK-10](#ak-10) | Donanım ve bakım sorumlusu | Site sahibi | Aşama 3 |
| [AK-11](#ak-11) | Formda IP kaydı | Hukukçu | Rıza kaydının alanları |
| [AK-12](#ak-12) | Bakım modu ve zamanlanmış yayımlama | Site sahibi | Hiçbir şeyi (isteğe bağlı) |
| [AK-13](#ak-13) | 5651 kapsamı | Hukukçu | Hiçbir şeyi (P3 ile büyük ölçüde konu dışı) |
| [AK-14](#ak-14) | E-posta altyapısı ve hostingin konumu | Hosting firması | Bildirim e-postaları |
| [AK-15](#ak-15) | VERBİS muafiyeti | Hukukçu / mali müşavir | Hiçbir şeyi (teyit) |

---

<a id="ak-1"></a>
## AK-1 · Yayın mimarisi

**Soru:** Yayındaki site WordPress mi kalacak (karar #20), yoksa prototip yayın sitesine mi dönüşecek?

**Neden açık:** NOTLAR'daki özel panel ve çok bilgisayarlı dağıtım fikri, WordPress'in zaten sunduğu işleri yeniden yapıyor. Karar #20 geçerli; ama NOTLAR ondan sonra yazıldı ve farklı bir yöne işaret ediyor olabilir.

| Seçenek | Özet |
|---|---|
| **A · Yalnız WordPress** | İçerik ve kayıtlar WordPress panelinde. Özel panel yalnız prototip aracı. En az bakım |
| **B · Node, WordPress'in yerine** | Kendi sitemiz ve panelimiz bir VPS'te. Tam denetim; ama güvenliği ve bakımı bütünüyle bize ait, sürekli bir geliştirici ister |
| **C · Karma** | Site WordPress; kayıt takibi için ofiste küçük iç araç |

Karşılaştırma: [01](01-kapsam-ve-ana-karar.md#wordpress-kararıyla-ilişki).

**Öneri:** Şimdilik **A**. Kayıt takibi (durum, not, hatırlatma) Flamingo ve e-postayla yürümez hâle gelirse **C**. **B** yalnız site WordPress'in yapamayacağı bir şey gerektirirse.

**Karar gelene kadar:** Aşama 0 ve 1 yapılır; ikisi de üç seçenekte işe yarar.

**Kararı değiştirecek bilgiler:** hosting firmasının ön koşul yanıtları (11-teknoloji-secimi.md); günde kaç talep geldiği; site sahibinin WordPress panelini kullanmak isteyip istemediği.

---

<a id="ak-2"></a>
## AK-2 · İkinci adımın türü

**Soru:** Parola sonrası ikinci adım e-posta kodu mu, doğrulama uygulaması mı olacak?

**Neden açık:** NOTLAR e-posta kodunu istiyor. Araştırma, e-posta kodunun güncel standartlarda zayıf sayıldığını gösterdi ([03](03-siber-guvenlik.md#ikinci-adım)).

| Seçenek | Artı | Eksi |
|---|---|---|
| **Doğrulama uygulaması (TOTP)** | Standartların önerdiği. E-posta kesilse de çalışır. Yazması daha kısa | Her kullanıcının telefonuna bir uygulama kurması gerekir |
| **E-posta kodu** | Kurulum gerektirmez, herkes bilir | E-posta kutusu ele geçerse hesap tümüyle gider (sıfırlama da oraya gidiyor). Giriş e-posta sunucusuna bağımlı olur |
| **İkisi birlikte** | Tercih kullanıcıya kalır | İki yol = iki kat kod ve iki kat hata olasılığı |

**Öneri:** Doğrulama uygulaması + kurtarma kodları. E-posta kodu yalnız site sahibi özellikle isterse.

**Karar gelene kadar:** Aşama 2 başlamaz; Aşama 0 ve 1 etkilenmez. Şimdilik ikinci adım **yok**: site sahibinin isteğiyle geçici e-posta + şifre girişi kullanılıyor (P45, [03](03-siber-guvenlik.md#geçici-giriş-uygulandı-2026-12-01)). Bu, yalnız test verisi için geçerlidir.

**Not:** A yolu ([AK-1](#ak-1)) seçilirse bu soru WordPress'in "Two-Factor" eklentisinde bir ayara iner; eklenti iki yöntemi de sunuyor.

---

<a id="ak-3"></a>
## AK-3 · Saklama süreleri

**Soru:** Her kayıt türü ne kadar süre saklanacak?

**Neden açık:** Hukuki bir karar. Sigortacıların yayımladığı tablolarda dönüşmemiş teklif talepleri için açık bir süre bulunamadı. `acik-isler.md` içinde zaten bekleyen madde.

**Sorulacak türler:** [04](04-veri-yonetimi.md#saklama-ve-silme) içindeki tablo.

**Öneri:** Yok; süre önerilmez. Mekanizma hazır (P26), değerler `[HUKUKÇU ONAYI]` olarak bekler.

**Karar gelene kadar:** Aşama 2 yalnız test verisiyle çalışır. Bilinen tek çerçeve: politika yazma zorunluluğu olmayan veri sorumlusu, silme yükümlülüğü doğduktan sonra 3 ay içinde siler.

---

<a id="ak-4"></a>
## AK-4 · Acentenin rolü ve İYS

**Sorular:**
1. Siteden gelen teklif talepleri ve hasar bildirimleri için acente tek başına veri sorumlusu mu, AXA ile birlikte mi, yoksa AXA adına veri işleyen mi? Acentelik sözleşmesi ne diyor?
2. İYS kaydı acentenin kendi adına mı, AXA markası altında mı yapılacak?
3. İhlal olursa Kurul'a bildirimi kim yapar?

**Neden açık:** Kurul'un 2020/466 sayılı kararı poliçe verisi için acenteyi veri işleyen saymış; ama acentenin kendi sitesinden kendi çapraz satışı için topladığı kayıtlarda büyük olasılıkla kendisi veri sorumlusu (yorum, doğrulanmadı).

**Karar gelene kadar:** Plan, acenteyi veri sorumlusu varsayarak daha sıkı olan yolu izler. Pazarlama amaçlı arama/SMS yapılmaz; yalnız istenen teklif için geri aranır.

---

<a id="ak-5"></a>
## AK-5 · Hasar verisinin hukuki durumu

**Sorular:**
1. "Yaralı var mı", kaza açıklaması ve yaralanma görünen fotoğraflar özel nitelikli veri mi? Hukuki sebep açık rıza mı, "bir hakkın tesisi/korunması" mı?
2. Hasar formundaki isteğe bağlı **plaka** alanı kalsın mı? ("Formda plaka istenmez" kuralı teklif formu için yazılmıştı.)
3. Fotoğraflar nerede ve ne kadar saklanacak? (`acik-isler.md` içinde bekliyor.)
4. Kaza bildiren kişi daha sonra pazarlama için aranabilir mi?

**Neden açık:** Hukuki yorum; ayrıca 2026/1095 sayılı ilke kararı kaza verisinin yalnız kaza süreci için kullanılmasını istiyor.

**Öneri:** (2) Plaka kalsın, isteğe bağlı: hasar dosyasını AXA'da bulmak için gerekli. (4) Hayır, hiçbir koşulda (P23 bunu zaten teknik olarak engelliyor).

**Karar gelene kadar:** Hasar verisi özel nitelikli sayılarak en sıkı önlemler uygulanır (P22, P23). Hasar formu yayına hukukçu görüşü olmadan çıkmaz.

---

<a id="ak-6"></a>
## AK-6 · Çalışan yetkileri

**Sorular:**
1. Çalışan CSV dışa aktarabilsin mi? (Varsayılan: hayır.)
2. Çalışan hasar kayıtlarını ve fotoğraflarını görebilsin mi?
3. Çalışan bütün kayıtları mı görsün, yalnız kendisine atananları mı?
4. Telefon maskelemesi günlük arama işini yavaşlatıyor mu?
5. Kayıp nedenleri listesi; "bekleyen" sayılma eşiği (öneri: 3 gün).
6. Dışa aktarma gerekçeleri listesi.
7. Terimler: "Kayıtlar" mı "Talepler" mi?

**Neden açık:** Ofisin gerçek çalışma biçimine bağlı; kâğıt üstünde karar verilemez.

**Öneri:** (1) hayır, (2) evet, (3) hepsini (2–5 kişilik ekipte atama gereksiz), (4) Aşama 2'de bir hafta denenir.

**Karar gelene kadar:** Öneriler varsayılan olarak uygulanır; hepsi ayardır, sonradan değişir.

---

<a id="ak-7"></a>
## AK-7 · Panelden ürün ekleme

**Soru:** Yönetici panelden 11. ürünü ekleyebilsin mi, yoksa yalnız mevcut 10 ürünü düzenleyip gizleyebilsin mi?

**Neden açık:** NOTLAR "güncel poliçe seçenekleri"nin panelden değişmesini istiyor; karar #7 "yalnızca 10 ürün" diyor.

**Öneri:** Yalnız düzenleme ve gizleme. Yeni ürün bir karar olarak ele alınır (metin, AXA şart kontrolü, fotoğraf, menüdeki yeri, 301 kuralları birlikte düşünülmeli), kodda eklenir.

**Karar gelene kadar:** Panelde "Ürün ekle" düğmesi olmaz.

---

<a id="ak-8"></a>
## AK-8 · Kayıtların iç makineye aktarımı

**Soru:** Yayın sitesine gelen talepler ofisteki panele nasıl ulaşacak?

**Neden açık:** [AK-1](#ak-1)'e bağlı.

| Yol | Nasıl |
|---|---|
| A | Aktarım yok; kayıtlar WordPress'te (Flamingo) kalır |
| C | İç araç WordPress'ten çeker. Yöntem belirlenmeli: Flamingo'dan elle CSV içe aktarma (Flamingo'nun CSV dışa aktarımı **doğrulanmadı**), ya da WordPress tarafında küçük bir uç nokta. Çekilen kayıt WordPress'ten silinir |
| B | Node sitesinde gelen kutusu + çekme uç noktası ([02](02-mimari-ve-dagitim.md#site--iç-makine-çekme-modeli)) |

**Karar gelene kadar:** Prototipte site ve panel aynı bilgisayarda olduğundan aktarım gerekmez.

---

<a id="ak-9"></a>
## AK-9 · Ofis dışından erişim

**Soru:** Panele evden ya da telefondan girilmesi gerekecek mi?

**Seçenekler:**
- **Hayır:** en güvenlisi, ek iş yok.
- **Evet, VPN ile:** ofis yönlendiricisinde ya da iç makinede WireGuard. Ücretsiz, üçüncü taraf yok; ama kurulumu ve bakımı bilen biri gerekir. Ofis internetinin CGNAT arkasında olup olmadığı önce ölçülmeli.
- Tailscale / Cloudflare Access: önerilmez. Tailscale'in ücretsiz planı ticari kullanıma kapalı (kullanıcı başına aylık 8 dolar); Cloudflare trafiği yurt dışında çözer (P31).

**Öneri:** Hayır ile başlanır. Yeni talepler için e-posta bildirimi (kişisel veri içermeyen) ofis dışında haberdar olmaya yeter.

---

<a id="ak-10"></a>
## AK-10 · Donanım ve bakım sorumlusu

**Sorular:**
1. Ofiste sürekli açık kalabilecek boş bir bilgisayar var mı? İşletim sistemi ne?
2. İkinci bir bilgisayar ya da iki harici disk (yedek için) var mı?
3. Kesintisiz güç kaynağı var mı?
4. Disk şifreleme açık mı; kurtarma anahtarı nerede?
5. Güncellemeleri kim yapacak, üç ayda bir geri yükleme testini kim deneyecek?
6. Bu kişi ulaşılamazsa ne olur?

**Neden açık:** Yalnız site sahibi bilir. (5) ve (6) teknik değil, işletme sorusudur ve planın en zayıf halkasıdır: bakımı yapılmayan bir iç sistem, hiç kurulmamış olmasından daha risklidir.

**Karar gelene kadar:** Aşama 3 başlamaz. A yolunda bu soruların hiçbiri gerekmez.

---

<a id="ak-11"></a>
## AK-11 · Formda IP kaydı

**Soru:** Rıza kaydına ziyaretçinin IP adresi eklensin mi?

**Neden açık:** İki ilke çatışıyor. Ticari ileti onayında ispat yükü gönderendedir ve IP ispatı güçlendirir; öte yandan prototip bilinçli olarak IP kaydetmiyor (veri azaltma) ve aydınlatma metni buna göre yazıldı.

**Öneri:** Yalnız pazarlama onayı **verilen** kayıtlarda IP saklansın; diğerlerinde saklanmasın. Aydınlatma metni buna göre güncellenir.

**Karar gelene kadar:** IP kaydedilmez (bugünkü davranış).

---

<a id="ak-12"></a>
## AK-12 · Bakım modu ve zamanlanmış yayımlama

**Soru:** Panelde "siteyi bakıma al" düğmesi ve "şu tarihte yayımla" özelliği olsun mu?

**Neden açık:** İkisi de yanlış kullanıldığında siteyi kapatabilir; ihtiyaç olup olmadığı belli değil.

**Öneri:** İkisi de şimdilik yapılmaz. Bakım modu istenirse: yalnız yönetici, telefon ve yasal sayfalar açık kalır, süre dolunca kendiliğinden kapanır. Tarihli duyuru ve tatil notu (P43) çoğu ihtiyacı karşılar.

---

<a id="ak-13"></a>
## AK-13 · 5651 kapsamı

**Sorular:** Ofis ağı için internet erişim kayıtlarının tutulması gerekiyor mu? Bir işletmenin kendi sitesini kendi sunucusunda barındırması "yer sağlayıcı" bildirimi gerektirir mi?

**Durum:** P3 (ofisten yayın yok) ikinci soruyu konu dışı bırakır. Birinci soru panelden bağımsız, genel bir ofis konusudur.

---

<a id="ak-14"></a>
## AK-14 · E-posta altyapısı ve hostingin konumu

**Hosting firmasına sorulacaklar** (`docs/giden/metinler/2026-11-28_hosting-firmasi-sorulari.md` listesine eklenebilir):
1. Sunucu hangi ülkedeki veri merkezinde? (Yazılı yanıt. Bir büyük yerli firmanın bazı paketleri Hollanda'da barındırılıyor.)
2. Alan adı için SPF, DKIM ve DMARC kayıtları ayarlı mı?
3. Dışarıdan bir programın posta kutusuna 465 portundan bağlanıp e-posta göndermesine izin var mı?

**Karar gelene kadar:** Bildirim e-postası özelliği yazılmaz; panelin "Bugün" ekranı yeterlidir.

---

<a id="ak-15"></a>
## AK-15 · VERBİS muafiyeti

**Soru:** Acente VERBİS kaydından muaf mı?

**Durum:** Güncel eşiklere göre (2025/1572) 2–5 çalışanlı ve bilançosu 10 milyon TL altındaki bir acente iki ölçüte göre de muaf görünüyor. Çalışan sayısı ve bilanço mali müşavirden teyit edilmeli. Muafiyet yalnız kaydı kaldırır; aydınlatma, güvenlik, silme ve ihlal yükümlülükleri sürer.

---

## Hukukçuya ve AXA'ya sorulacaklar

Tek listede, götürülmeye hazır. `docs/proje/10-yasal-ve-uyum.md` içindeki "Sorulacaklar" tablosunu genişletir.

| # | Soru | Kime | İlgili |
|---|---|---|---|
| 1 | Siteden gelen talepler ve hasar bildirimleri için acente veri sorumlusu mu, birlikte sorumlu mu, veri işleyen mi? Sözleşme ne diyor? | Hukukçu, AXA | AK-4 |
| 2 | Yaralanma bilgisi ve fotoğrafları için hukuki sebep nedir? | Hukukçu | AK-5 |
| 3 | Dönüşmemiş teklif, onaylı teklif, hasar bildirimi ve günlükler için saklama süreleri nedir? AXA bir süre şart koşuyor mu? | Hukukçu, AXA | AK-3 |
| 4 | İYS kaydı kimin adına yapılır? Kaza bildiren kişi pazarlama için aranabilir mi? | Hukukçu, AXA | AK-4, AK-5 |
| 5 | Rıza ispatı için IP kaydı gerekli mi? | Hukukçu | AK-11 |
| 6 | Acentenin ana faaliyeti "özel nitelikli veri işleme" sayılır mı; VERBİS'ten muaf mı? | Hukukçu | AK-15 |
| 7 | AXA, acentenin bilgi sistemleri için güvenlik ya da denetim şartı koşuyor mu? Sigorta Acenteleri Yönetmeliği md. 17/5'teki usuller yayımlandı mı? | AXA | 03, 04 |
| 8 | İhlal durumunda bildirimi kim yapar; AXA'ya ne zaman haber verilir? | AXA, hukukçu | AK-4 |
| 9 | Teklif formu "mesafeli satış" sayılır mı? | Hukukçu | — |
| 10 | Ofis ağı için 5651 kapsamında kayıt tutma gerekir mi? | Hukukçu | AK-13 |
| 11 | Çalışanlarla gizlilik taahhüdü ve özel nitelikli veri politikası nasıl hazırlanmalı? (2018/10) | Hukukçu | 04 |
