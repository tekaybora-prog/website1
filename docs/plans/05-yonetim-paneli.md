# 05 · Yönetim Paneli (Yönetici ve Çalışan Arayüzleri)

> Plan belgesi, 2026-12-01. Dizin: [README](README.md). Karar etiketleri: **P** = verildi ([07](07-uygulanabilir-kararlar.md)), **AK** = açık ([08](08-acik-konular.md)).

## Kısaca

- Panelin iki yüzü var: **İçerik** (yönetici: siteyi günceller) ve **Kayıtlar** (çalışan: gelen talepleri takip eder).
- İçerik serbest metin kutusuyla değil, **alan alan** düzenlenir; böylece site bozulamaz. Her değişiklik önce taslaktır, önizlenir, sonra yayımlanır; eski sürüme tek tıkla dönülür.
- Çalışan ekranı küçük bir "gelen kutusu"dur: Yeni → Arandı → Teklif verildi → Kazanıldı / Kaybedildi.
- Site ile aynı teknik: sunucuda çizilen HTML, JavaScript olmadan da çalışır, çerçeve yok.

## Menü

**P32 · Tek, düz menü; en çok altı başlık.** Roller menüyü daraltır, değiştirmez.

| Başlık | Alt başlıklar | Yönetici | Çalışan |
|---|---|---|---|
| **Bugün** | Dikkat isteyenler | ✔ | ✔ |
| **Kayıtlar** | Teklif talepleri · Hasar bildirimleri · Kişi ara (KVKK başvurusu) | ✔ | ✔ (kişi ara hariç) |
| **İçerik** | Ürünler · İletişim ve saatler · SSS · Yasal metinler · Görünürlük ve duyurular | ✔ | — |
| **Kullanıcılar** | Hesaplar | ✔ | — |
| **İşlem günlüğü** | | ✔ | — |
| **Hesabım** | Parola, ikinci adım, çıkış | ✔ | ✔ |

"İçerik" ile "Kayıtlar"ın ayrılması bilinçlidir: biri kişisel veri içermez, diğeri içerir. Yetki, günlük ve yedek kuralları buna göre ayrışır.

### Bugün ekranı

Grafik yok. Her biri hazır filtreli listeye giden sayaçlar:

- **Yeni talepler: 4**
- **Bugün aranacaklar: 3**
- **3 günden uzun bekleyen: 2** (eşik iç kullanım içindir; sitede hiçbir dönüş süresi vaat edilmez, karar #34)
- **İYS'ye yüklenecek onaylar: 2**, son gün: … ([04](04-veri-yonetimi.md#ticari-ileti))
- **Yeni hasar bildirimi: 1**
- Yalnız yönetici: **Yayımlanmamış taslak: 1**, **Süresi dolan kayıtlar: 5**, **Bekleyen KVKK başvurusu: 0**, **Son yedek: dün 02:00 ✔**

## Roller

**P33.**

| Yetki | Yönetici | Çalışan |
|---|---|---|
| İçerik düzenleme ve yayımlama | ✔ | — |
| Kullanıcı açma/kapama, işlem günlüğü | ✔ | — |
| Teklif kayıtları: görme, durum değiştirme, not ekleme | ✔ | ✔ |
| Hasar kayıtları ve fotoğrafları | ✔ | [AK-6](08-acik-konular.md#ak-6) |
| Telefonu açık görme | ✔ (günlüğe yazılır) | ✔ (günlüğe yazılır) |
| CSV dışa aktarma | ✔ | Varsayılan: hayır ([AK-6](08-acik-konular.md#ak-6)) |
| Kalıcı silme, anonimleştirme, KVKK başvurusu | ✔ | — |
| Saklama süresi ve güvenlik ayarları | ✔ | — |

- Üçüncü bir "salt okunur" rol **yok**; gerektiğinde eklenir.
- "Dört göz" (ikinci kişinin onayı) 2–5 kişilik ekipte gerçekçi değil. Yerine: yalnız yönetici + yazarak onay + 30 gün geri alınabilir silme + günlük kaydı.
- Sigorta Acenteleri Yönetmeliği'ne göre satış ve bilgilendirme yalnız teknik personelce yapılır (md. 6). Çalışan hesabı açılırken bu, yöneticinin sorumluluğundadır; panel denetlemez.

## Giriş ekranları (Aşama 2)

Kurallar [03](03-siber-guvenlik.md#kimlik-doğrulama-aşama-2) içinde. Arayüz tarafı:

| Ekran | İçerik |
|---|---|
| Giriş | E-posta, parola. Hata: "E-posta veya parola hatalı." (hangisinin yanlış olduğu söylenmez) |
| İkinci adım | **Tek** kod alanı: `inputmode="numeric" autocomplete="one-time-code"`. Altı ayrı kutu yapılmaz; yapıştırma serbest (WCAG 3.3.8). "Kurtarma kodu kullan" bağlantısı |
| Kod yeniden gönderme (e-posta kodu seçilirse) | Bekleme sunucuda uygulanır. Geri sayım yalnız görsel kolaylık; JavaScript yoksa "1 dakika sonra tekrar isteyebilirsiniz" yazısı |
| İlk giriş | Parola belirle → ikinci adımı kur → kurtarma kodlarını göster ("Bu kodları şimdi kaydedin, bir daha gösterilmez") |
| Parolamı unuttum | "Bu adres kayıtlıysa bağlantı gönderdik." Sıfırlama ikinci adımı atlamaz |
| Oturum süresi uyarısı | Bitmeden 2 dakika önce: "Oturumunuz kapanmak üzere. [Oturumu sürdür]" |

## İçerik düzenleme (yönetici)

### İlke

**P34 · Yapılandırılmış alanlar; HTML ve zengin metin düzenleyici yok.**
- Her içerik türü belirli alanlardan oluşur (tek satır, çok satır, telefon, adres, seçim, onay kutusu, liste).
- SSS ve yasal metinlerde yalnız sınırlı biçim: paragraf, madde listesi, bağlantı, kalın.
- Gerekçe: serbest HTML hem güvenlik açığıdır (XSS; temizleyici kütüphane ve sürekli yama ister) hem de sayfa düzenini bozar. Kaçışlanan düz metinde bu risk yoktur.
- Bugünkü `content.js` zaten bu yapıdadır (`short`, `highlights`, `what`, `who`, `prepare`); panel aynı alanları form olarak gösterir.

### Akış

**P35 · Taslak → Önizle → Yayımla.**

| Adım | Ne olur |
|---|---|
| Düzenle | Değişiklik **taslağa** yazılır; site değişmez. Rozetler: Taslak / Yayında / Değişti |
| Önizle | Taslak içerikle gerçek sayfa, üstte "ÖNİZLEME" bandıyla |
| Yayımla | Doğrulama geçerse içerik yayına alınır. Doğrulama taslağı kaydetmeyi değil, **yayımlamayı** engeller |
| Sürüm geçmişi | Her yayımlamada içeriğin tam kopyası saklanır. Liste: tarih, kim, ne değişti (satır satır fark) |
| Geri dön | "Bu sürüme dön" eski sürümü yeni bir sürüm olarak yayımlar; geçmiş silinmez |
| Taslağı at | Yayındaki hâle döner |

- Geri alınabilen işlerde onay sorulmaz, **geri al** sunulur. Onay yalnız geri dönüşü olmayan işlerde (kalıcı silme) istenir; öğenin adı yazılır, düğme fiille etiketlenir ("Kaydı kalıcı olarak sil").
- Doğrulama sunucuda yapılır; hata olursa yazılanlar korunur, sayfa başında hata özeti ve alan yanında aynı mesaj çıkar (sitedeki form deseniyle aynı).

### Düzenlenebilen içerik

| Bölüm | Alanlar | Korumalar ([06](06-ziyaretci-arayuzu.md#sunucuda-zorlanan-korumalar)) |
|---|---|---|
| Ürünler | Ad, menü adı, kısa açıklama, öne çıkanlar, "ne işe yarar", "kimler için", "hazırlanacaklar", Detaylar sekmesi içeriği, ürün SSS'si, görünür mü, Detaylar sekmesi görünür mü, grup içi sıra | En az bir ürün görünür. Sağlık grubu her zaman önce (karar #26). Sıralama Yukarı/Aşağı düğmeleriyle (sürükleme yok) |
| İletişim ve saatler | Telefon, WhatsApp, e-posta, adres, harita araması, mesai saatleri, acente unvanı, AXA ibaresi, levha kayıt no | Telefon Türkiye numarası olarak çözülmeli. AXA ibaresi "onaylandı" işareti ayrı (karar #39) |
| SSS | Soru, yanıt, sıra, görünür mü | |
| Yasal metinler | KVKK, gizlilik, çerez, ticari ileti | Yayından kaldırılamaz, boş bırakılamaz. Her yayımlamada **metin sürümü artar** (rıza kayıtları bu sürüme bağlanır, [04](04-veri-yonetimi.md#rıza-kayıtları)). Ekranda "hukukçu/AXA kontrolünden geçti mi?" hatırlatması |
| Görünürlük ve duyurular | Sayfa görünürlüğü (Kaza sonrası, Hakkımızda…), duyuru bandı, tatil/mesai notu | [06](06-ziyaretci-arayuzu.md#panelin-siteye-getirdikleri) |
| Görseller | Fotoğraf yükleme, alt metin | Tür ve boyut kuralları ([03](03-siber-guvenlik.md#dosya-yükleme)). Lisans/kaynak alanı zorunlu (13-gorseller.md) |

Panelden **yeni ürün eklemek** karar #7 ("yalnızca 10 ürün") ile çelişir: [AK-7](08-acik-konular.md#ak-7).

İçerik kuralları hatırlatması: ürün ve iletişim ekranlarının kenarında CLAUDE.md'deki kurallar kısa bir kutuda durur (telefon için 7/24 ya da dönüş süresi vaadi yazılmaz; "birden fazla şirket" iddiası yazılmaz; uydurma rakam, yorum, logo konmaz; kapsam ayrıntısı verilmez). Panel bunları otomatik denetlemez.

## Kayıt takibi (çalışan)

### Durum hattı

**P36.**

```
Yeni → Arandı → Teklif verildi → Kazanıldı
                              ↘ Kaybedildi (neden zorunlu)
```

- "Ulaşılamadı" bir durum değil, bir nottur; kayıt "Yeni"de kalır ve sonraki arama tarihi girilir.
- Kayıp nedenleri kısa bir listeden seçilir (liste: [AK-6](08-acik-konular.md#ak-6) ile birlikte netleşir).
- Hasar bildirimlerinin hattı ayrıdır ve kısadır: Yeni → AXA'ya iletildi → Kapandı.

### Liste

- Tek bir `<table>`; dar ekranda CSS ile alt alta kartlara dönüşür. Kanban (sürükle-bırak) yok.
- Satır/kart: ad, ürün, durum, yaş ("3 gün önce"), sonraki arama, pazarlama onayı rozeti, **Ara** ve **WhatsApp** düğmeleri.
- **P37 · Telefon listede maskelidir** (`+90 541 *** ** 65`). "Göster" ya da "Ara" tıklaması numarayı açar ve günlüğe yazılır. Bu, KVKK Veri Güvenliği Rehberi'ndeki "veri maskeleme" ve "erişim logları" önlemlerinin karşılığıdır. Günlük arama işini yavaşlatıp yavaşlatmadığı çalışanlarla denenmelidir ([AK-6](08-acik-konular.md#ak-6)).
- Filtreler adres çubuğundadır (GET); "kayıtlı görünüm" hazır bağlantılardır: Yeni · Bugün aranacak · Bekleyen · Pazarlama onaylı.
- Bekleme göstergesi: durum başına gün eşiği aşılınca satır işaretlenir; not ya da durum değişikliği sıfırlar. Yalnız panelde görünür.
- Toplu işlem: yalnız durum değiştirme. Toplu silme ve dışa aktarma yalnız yöneticide.
- Sıralama Türkçe kurala göre (`Intl.Collator('tr')`).

### Kayıt sayfası

- Üstte: ad, telefon (maskeli), ürün, durum, onaylar, kaynak sayfa, geliş zamanı.
- Düğmeler: Ara (`tel:+905…`), WhatsApp (`https://wa.me/905…`), Durum değiştir, Sonraki arama tarihi.
- Altında tek bir **zaman çizelgesi**: notlar, durum değişiklikleri, aramalar; en yenisi üstte.
- Mükerrer uyarısı: "Bu numaradan 2 kayıt daha var" bağlantısı. Kayıtlar kendiliğinden birleştirilmez.
- Yazdırma için sade görünüm.
- Hasar kaydında ayrıca: kaza bilgileri, fotoğraflar (her açılış yetki kontrolünden geçer ve günlüğe yazılır), "AXA'ya iletildi" işareti.

### Dışa aktarma ve KVKK araçları

[04](04-veri-yonetimi.md#dışa-aktarma) ve [04](04-veri-yonetimi.md#başvurular-ilgili-kişi) içinde. Arayüzde: gerekçe seçimi zorunlu; varsayılan filtre "pazarlama onayı olanlar"; indirilen dosyanın sorumluluğuna dair kısa uyarı.

## Erişilebilirlik

**P38 · WCAG 2.2 AA.** Sitedeki 90+ hedefi panel için de geçerli. Panellerde en sık bozulan maddeler:

| Madde | Uygulama |
|---|---|
| 2.4.11 Odak gizlenmemeli | Yapışkan üst çubuk odaklanan öğeyi örtmez (`scroll-padding`) |
| 2.5.8 Dokunma hedefi | En az 24×24 px; sitede zaten 44 px. Satır içi simge düğmeleri dahil |
| 2.5.7 Sürükleme | Sıralama Yukarı/Aşağı düğmeleriyle |
| 3.3.8 Erişilebilir kimlik doğrulama | Tek kod alanı, yapıştırma serbest, bulmaca/CAPTCHA yok |
| 2.2.1 Zaman ayarlanabilir | Oturum bitmeden uyarı ve uzatma |
| Tablolar | `<caption>`, `<th scope>`, sıralama başlıkta düğme/bağlantı + `aria-sort` |
| Hatalar | Sayfa başında hata özeti, odak özete gider, alan yanında aynı mesaj; başlık "Hata:" ile başlar |
| Durum mesajları | İşlem sonrası başarı bandı; `role="status"` |

## Teknik biçim

**P39.**
- Sunucuda çizilen HTML; her form POST → yönlendirme → GET. JavaScript kapalıyken bütün işler yapılabilir.
- Onay pencereleri `<dialog>`; JavaScript yoksa ayrı bir onay sayfası.
- Filtreler `<details>`; satır menüleri Popover API.
- Site ile aynı CSS değişkenleri ve bileşenler; ayrı bir tasarım dili yok. Renk kuralları aynı (`#00008F`; `#FF1721` yalnız ince çizgide).
- Kullanılmayacaklar (henüz her tarayıcıda yok): özelleştirilebilir `<select>`, `dialog closedby`. CSS çapa konumlandırma ve `field-sizing` yalnız iyileştirme olarak.
- `lang="tr"`; panel sayfaları arama motorlarına kapalı (P16).

**P40 · Türkçe biçimler.**

| Konu | Karar |
|---|---|
| Tarih | `GG.AA.YYYY`, 24 saat. `Intl.DateTimeFormat('tr-TR')` içinde gün ve ay açıkça iki haneli (aksi hâlde `1.12.2026` çıkar) |
| Göreli zaman | "bugün", "dün", "3 gün önce" (`Intl.RelativeTimeFormat`) |
| Sayı | `1.234,50` |
| Büyük/küçük harf | Şablonda son hâliyle yazılır; CSS `text-transform` kullanılmaz (İ/ı hatası). Kodda `toLocaleUpperCase('tr')` |
| Telefon | Saklama: `+905XXXXXXXXX`. Gösterim: `+90 5XX XXX XX XX` |
| Terimler | Yönetim Paneli, Kayıtlar, Taslak, Önizle, Yayımla, Yayından kaldır, Geri al, Sürüm geçmişi, İşlem günlüğü, Dışa aktar |

## Aşama 1'de panel

Yalnız 127.0.0.1; giriş, bugünkü geçici e-posta + şifre girişidir (P45, hesaplar `prototip/hesaplar.json` içinde; ayrıntı [03](03-siber-guvenlik.md#geçici-giriş-uygulandı-2026-12-01)). Panel ayrı sürece taşınınca aynı hesap dosyasını okur. İçerir: İçerik (taslak, önizleme, yayımlama, sürüm geçmişi), Kayıtlar (bugünkü `/yonetim` sayfalarının yerini alan liste ve kayıt sayfası, durum ve not), Bugün ekranı. İçermez: şifre özeti, ikinci adım, roller, günlük, maskeleme, dışa aktarma gerekçesi, KVKK araçları (Aşama 2).

Güvence: panel 127.0.0.1 dışında bir adrese bağlanmayı **reddeder**; `telefonda-test` paneli açmaz.

## Kaynaklar

- Django yönetim paneli (liste, filtre, toplu işlem deseni): https://docs.djangoproject.com/en/5.2/ref/contrib/admin/
- Taslak/yayın rozetleri: https://docs.strapi.io/cms/features/draft-and-publish · https://payloadcms.com/docs/versions/drafts
- Sürüm geçmişi deseni: https://wordpress.org/documentation/article/revisions/
- Doğrulama ve hata özeti: https://design-system.service.gov.uk/patterns/validation/ · https://design-system.service.gov.uk/components/error-summary/
- Onay yerine geri alma: https://www.nngroup.com/articles/confirmation-dialog/
- XSS ve HTML girişi: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
- Tasarımdan itibaren veri koruma (erişim sınırlama): https://www.edpb.europa.eu/sites/default/files/files/file1/edpb_guidelines_201904_dataprotection_by_design_and_by_default_v2.0_en.pdf
- Bekleyen kayıt göstergesi: https://support.pipedrive.com/en/article/the-rotting-feature · kayıt sayfası düzeni: https://knowledge.hubspot.com/records/work-with-records
- WhatsApp bağlantı biçimi: https://faq.whatsapp.com/5913398998672934
- WCAG 2.2: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html · https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html · https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html · https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
- Sıralanabilir tablo: https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/
- Tek kod alanı: https://web.dev/articles/sms-otp-form
- Tarayıcı özellikleri (Baseline): https://web.dev/blog/popover-baseline · https://web-platform-dx.github.io/web-features-explorer/features/customizable-select/

**Doğrulanmayanlar:** "Yayımla" yazımının TDK karşılığı; telefon gösterim biçiminin resmî bir standardı; `<dialog>` için Baseline durumu bu oturumda yeniden kontrol edilmedi.
