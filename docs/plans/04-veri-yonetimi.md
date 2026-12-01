# 04 · Veri Yönetimi

> Plan belgesi, 2026-12-01. Dizin: [README](README.md). Karar etiketleri: **P** = verildi ([07](07-uygulanabilir-kararlar.md)), **AK** = açık ([08](08-acik-konular.md)).
> **Hukuki görüş değildir.** Mevzuat notları genel bilgidir; hukukçuya ve AXA'ya danışılır. kvkk.gov.tr araştırma sırasında açılamadı; metinler Resmî Gazete ve ikincil kaynaklardan okundu.

## Kısaca

- Asıl kişisel veri deposu **ofisteki tek iç makinededir**; internete bakan sitede yalnız henüz çekilmemiş kayıtlar durur.
- **Hasar kayıtları teklif kayıtlarından ayrı tutulur** ve çapraz satışta asla kullanılmaz.
- Saklama sürelerinin **mekanizması** şimdi kararlaştırıldı (süre ayarı, otomatik silme, silme günlüğü). Sürelerin **kendisi** hukukçuya soruluyor ([AK-3](08-acik-konular.md#ak-3)).
- VERBİS kaydından muaf olmak, güvenlik, silme ve ihlal bildirimi yükümlülüklerini kaldırmaz.

## Veri envanteri

| Veri | Nereden | Alanlar | Hassasiyet | Amaç |
|---|---|---|---|---|
| Teklif talebi | Teklif formları | Ad, telefon, ürün, not, KVKK onayı, pazarlama onayı, kaynak sayfa, tarih | Kişisel veri. **Not alanı serbest metin**: ziyaretçi sağlık bilgisi yazabilir | Teklif vermek; onay varsa çapraz satış |
| Hasar bildirimi | Kaza sonrası formu | Ad, telefon, plaka (isteğe bağlı), kaza tarihi/saati/yeri/türü, **yaralı var mı**, tutanak, poliçe, araç durumu, açıklama | "Yaralı var mı" ve açıklama büyük olasılıkla **özel nitelikli** (sağlık) veri. Yorumdur, **doğrulanmadı** ([AK-5](08-acik-konular.md#ak-5)) | Yalnız hasar süreci |
| Hasar fotoğrafları | Aynı form | En çok 10 fotoğraf; yüz, plaka, yaralanma, konum bilgisi görünebilir | Kişisel; yaralanma görünüyorsa özel nitelikli | Yalnız hasar süreci |
| Rıza kayıtları | Formlar, çerez paneli | Zaman, onay metninin sürümü, kanal, İYS durumu | Kişisel | İspat |
| Panel hesapları | Yönetici | Ad, e-posta, parola özeti, ikinci adım sırrı, rol | Kişisel (çalışan) | Giriş |
| İşlem günlüğü | Panel | Kullanıcı, zaman, olay, IP, kayıt numarası | Kişisel (çalışan) | Güvenlik, ispat |
| Site içeriği | Panel | Ürün metinleri, iletişim bilgileri | Kişisel veri değil | Yayın |

Notlar:
- Bir sağlık ürünüyle ilgilenmek tek başına büyük olasılıkla sağlık verisi sayılmaz; ama not alanına yazılan hastalık bilgisi sayılır. Bu yüzden teklif notu da şifreli alanlara dahildir (P22).
- Hasar formundaki **plaka** alanı: "formda plaka istenmez" kuralı teklif formu içindi. Hasar formunda kalıp kalmayacağı teyit edilmeli ([AK-5](08-acik-konular.md#ak-5)).
- Formda **IP adresi kaydedilmiyor** (prototipin gizlilik tercihi). İYS ispatı için gerekip gerekmediği açık ([AK-11](08-acik-konular.md#ak-11)).

## Ayrım kuralları

**P23 · Hasar kayıtları ayrı depoda ve ayrı yetkiyle durur; çapraz satış listesine hiçbir koşulda girmez.**
- Dayanak: KVKK Kurulu'nun 2026/1095 sayılı ilke kararı (RG 1 Temmuz 2026): kaza mağdurlarının verisi yalnız kaza sonrası süreçler için kullanılabilir. Aynı yıl, verisini yasal dayanağı olmadan arama/SMS pazarlamasında kullanan bir veri sorumlusuna 1.000.000 TL ceza verildi (2026/1183).
- Teknik karşılık: ayrı tablo, ayrı şifreleme anahtarı, dışa aktarma ekranında hasar verisi için "pazarlama listesi" seçeneği hiç bulunmaz.

**P24 · Çapraz satış listesi = yalnız pazarlama onayı olan teklif kayıtları.** Karar #14'ün teknik uygulaması. Onayını geri alan kişi listeden anında düşer.

## Depolama

**P21.**

| Aşama | Kayıtlar | Neden |
|---|---|---|
| 1 (yerel panel) | Bugünkü dosyalar: `veri/teklifler.jsonl`, `veri/hasar/<no>/` | Yalnız test verisi; taşımaya değmez |
| 2 ve sonrası | İç makinede tek bir `node:sqlite` dosyası, WAL kipi | Filtreleme, durum takibi ve **gerçekten silme** düz dosyada zahmetli. Satır sonuna ekleyerek büyüyen dosya KVKK'nın istediği silmeyi zorlaştırır |
| Sitede | Yalnız "gelen kutusu" (çekilene kadar) | [02](02-mimari-ve-dagitim.md#site--iç-makine-çekme-modeli) |

- `node:sqlite` Node 26'da **sürüm adayı** (kararlılık 1.2); bayrak gerektirmiyor ama henüz "kararlı" ilan edilmedi. Aşama 2 başında yeniden kontrol edilir. O gün hâlâ kararsızsa geçici çözüm: kayıt başına bir JSON dosyası (hasar kayıtları bugün zaten böyle).
- Veritabanı dosyası ağ paylaşımına konmaz.
- Fotoğraflar veritabanına değil, şifreli dosya olarak diske yazılır.

## Şifreleme

**P22.**

| Katman | Ne | Nasıl |
|---|---|---|
| Disk | İç makine ve yedek makinesinin tamamı | BitLocker / LUKS. **Zorunlu** |
| Alan | Hasar: yaralı bilgisi, açıklama, kaza yeri, plaka. Teklif: not | AES-256-GCM (`node:crypto`), kayıt başına rastgele IV |
| Dosya | Hasar fotoğrafları | AES-256-GCM, dosya başına rastgele IV |
| Yedek | Bütün anlık görüntü | AES-256-GCM, **ayrı** anahtarla |
| Aktarım | Tarayıcı–panel, site–iç makine | HTTPS (P19) |

- Ad ve telefon alan düzeyinde şifrelenmez: arama, mükerrer kayıt bulma ve günlük arama işi için düz gerekir. Disk şifrelemesi ve erişim kontrolüyle korunur; listelerde maskelenir (P37).
- Anahtarlar proje klasörünün ve veri klasörünün **dışında** ayrı bir dosyada durur (2018/10: anahtarlar ayrı ve güvenli ortamda). Yedek anahtarının bir kopyası kâğıtta ya da ayrı bir USB'de, kilitli yerde saklanır. Anahtar kaybolursa yedek açılamaz.
- SQLCipher kullanılmaz (bağımlılık ister).

## Saklama ve silme

**P26 · Mekanizma.**
- Her kayıt türü için panelde bir **saklama süresi ayarı** bulunur. Süre dolunca kayıt otomatik silme listesine girer.
- Günde bir çalışan silme işi: süresi dolan kaydı ve fotoğraflarını siler. Veritabanı sıkıştırılır (`VACUUM`), böylece silinen içerik dosyada kalmaz.
- Her silme **silme günlüğüne** yazılır (kayıt numarası, tür, tarih, neden; kişisel veri içermez). Günlük en az 3 yıl saklanır (Silme Yönetmeliği md. 7/3).
- Yedekler dönüşümlüdür: en eski yedek, en uzun saklama süresinden önce silinir; böylece silinen veri yedekte sonsuza dek kalmaz.
- Panelde "Kaybedildi" durumuna geçen ve pazarlama onayı olmayan kayıt için kısa süre uygulanır.

Mevzuat notu: saklama ve imha politikası yazma zorunluluğu yalnız VERBİS'e kayıt yükümlüsü olanlar için. Ama silme yükümlülüğü herkes için geçerli; politika zorunluluğu olmayan veri sorumlusu, silme yükümlülüğü doğduktan sonra **3 ay içinde** siler (md. 11).

**Süreler → [AK-3](08-acik-konular.md#ak-3).** Ayar alanları `[HUKUKÇU ONAYI]` yer tutucusuyla gelir; süre girilmeden Aşama 2 gerçek veriyle kullanıma açılmaz.

| Kayıt türü | Süre |
|---|---|
| Teklif talebi, pazarlama onayı yok, satışa dönmedi | `[HUKUKÇU ONAYI]` |
| Teklif talebi, pazarlama onayı var | `[HUKUKÇU ONAYI]` (onay geri alınınca yukarıdaki satıra düşer) |
| Poliçeye dönen teklif | AXA'nın ve sigortacılık mevzuatının süresi `[AXA / HUKUKÇU]` |
| Hasar bildirimi ve fotoğrafları | `[AXA / HUKUKÇU]` (acik-isler'de zaten açık madde) |
| Rıza kayıtları | Ticari ileti onayı: onay bittikten sonra 3 yıl (Yönetmelik md. 13) |
| İşlem günlüğü, silme günlüğü | En az 3 yıl; üst sınır `[HUKUKÇU ONAYI]` |

Sigortacıların yayımladığı tablolarda dönüşmemiş teklif için açık bir süre bulunamadı.

## Yedekleme

**P27 · 3-2-1'in küçük ölçekli hâli.**

| Kopya | Nerede | Ne sıklıkla |
|---|---|---|
| 1 · Canlı | İç makine | — |
| 2 · Şifreli anlık görüntü | Ofisteki ikinci makine ya da harici disk | Her gece (`sqlite.backup()` + şifreli fotoğraflar + içerik sürümleri) |
| 3 · Ofis dışı | Dönüşümlü harici disk (biri her zaman ofis dışında) | Haftada bir |

- Şifreleme Node içinde yapılır; ek program kurulmaz. Yedek makinesinde çözme anahtarı bulunmaz.
- Yurt dışı bulut depolama kullanılmaz (P31). Türkiye'de bulunan bir depolama hizmeti ileride değerlendirilebilir.
- **Geri yükleme testi üç ayda bir**, başka bir bilgisayarda, tarihi ve sonucu yazılarak. Denenmemiş yedek, yedek değildir.
- Karar #23 (yeni sitenin yedeklenmesi) hâlâ onay bekliyor; bu plan onun iç makine karşılığıdır.

## Rıza kayıtları

**P25.** Her onay için şunlar saklanır:

| Alan | Açıklama |
|---|---|
| Zaman | Onayın verildiği an |
| Metin sürümü | Ziyaretçinin gördüğü onay metninin sürüm numarası (metin panelden değişince sürüm artar) |
| Form adresi | Onayın verildiği sayfa (prototipte `kaynak` alanı var) |
| Kanal | Arama / SMS / e-posta, ayrı ayrı |
| Alıcı türü | Bireysel / tacir-esnaf |
| İYS durumu | Yüklendi mi, ne zaman |
| Geri alma | Tarih ve kanal |

### Ticari ileti

Genel bilgi (Ticari İletişim ve Ticari Elektronik İletiler Hakkında Yönetmelik):
- **Arama da kapsamdadır**, yalnız SMS ve e-posta değil (md. 4).
- İYS dışında alınan onaylar **3 iş günü içinde** İYS'ye yüklenmezse geçersiz sayılır (md. 7).
- Onay kutusu önceden işaretli olamaz; onay hizmetin ön şartı yapılamaz. Prototip buna uygun.
- İspat yükü gönderendedir.
- İstenen teklif için geri aramak büyük olasılıkla pazarlama sayılmaz (yorum).

Panele etkisi: pazarlama onayı olan yeni kayıtlarda "İYS'ye yüklenecek, son gün: …" hatırlatması ([05](05-yonetim-paneli.md#bugün-ekranı)). İYS'ye otomatik bağlantı planlanmıyor; yükleme elle yapılır. Kaydın acente adına mı AXA markası altında mı olacağı: [AK-4](08-acik-konular.md#ak-4).

### Çerez rızası

- Çerez Rehberi rıza kayıtlarının "uygun süre" saklanmasını ister (ikincil kaynak; istenen alanlar **doğrulanmadı**). `acik-isler.md` içinde zaten açık madde.
- Kaydedilecekler: zaman, kategori bazında seçim, panel sürümü, takma kimlik. IP ya da ad kaydedilmez.

## Dışa aktarma

**P30.**
- Yalnız yetkili rol ([05](05-yonetim-paneli.md#roller)); her seferinde **gerekçe** seçilir.
- Günlüğe yazılır: kim, ne zaman, hangi filtre, kaç satır.
- Varsayılan filtre "pazarlama onayı olanlar".
- CSV'de formül enjeksiyonu koruması sürer (prototipte var).
- Hasar kayıtları için toplu dışa aktarma yok; tek kayıt, AXA'ya iletmek üzere.
- Dışa aktarılan dosya artık panelin korumasında değildir. Ekranda uyarı: dosya iş bitince silinmeli, e-postayla açık gönderilmemeli (2018/10: şifreli e-posta ya da KEP).

## Başvurular (ilgili kişi)

**P28.** KVKK md. 11 ve 13: başvuru 30 gün içinde yanıtlanır. Panel şunları yapabilmelidir:

| İş | Panelde |
|---|---|
| Kişiyi bul | Telefon ya da adla, teklifler + hasarlar + rızalar içinde tek arama |
| Bilgi ver | Kişinin bütün kayıtlarını tek dosyada dışa aktar |
| Düzelt | Ad ve telefonu düzelt (günlüğe yazılır) |
| Sil / anonimleştir | Kaydı sil; silme günlüğüne yaz |
| Başvuruyu izle | Başvuru kaydı: geliş tarihi, kimlik teyidi, yapılan işlem, yanıt tarihi, son gün sayacı |
| Aktarılanları işaretle | AXA'ya iletilmiş kayıt işaretlenir; silme/düzeltme AXA'ya da bildirilir |

## Veri ihlali planı

**P29.**
- Kurul'a bildirim: öğrenildikten sonra gecikmeksizin, **en geç 72 saat** içinde (2019/10).
- Etkilenen kişilere: belirlendikten sonra makul olan en kısa sürede.
- Hazırlanacaklar: tek sayfalık müdahale planı (kim karar verir, kimi arar, sistemi kim kapatır) ve ihlal kayıt defteri. Plan `docs/ozel/` içinde durur (depoya girmez).
- İşlem günlüğü "hangi kayıtlar, kim, ne zaman" sorusunu yanıtlayabilecek biçimde tutulur (P18).
- Bildirimi acentenin mi AXA'nın mı yapacağı: [AK-4](08-acik-konular.md#ak-4).

## Yurt dışı hizmetler

**P31 · Kişisel veri yurt dışındaki bir hizmetten geçmez ve orada saklanmaz.**
- KVKK md. 9 (2024 değişikliği): yurt dışına aktarım için yeterlilik kararı ya da uygun güvence gerekir; standart sözleşme imzadan sonra **5 iş günü içinde** Kurum'a bildirilir (süre ikincil kaynaktan, **doğrulanmadı**).
- Pratik sonuç: yabancı bulut, yedek, form, e-posta ya da tünel hizmeti = aktarım. Türkiye'deki hosting bunu ortadan kaldırır (11-teknoloji-secimi.md ile aynı gerekçe).
- Hosting paketinin veri merkezinin ülkesi yazılı olarak teyit edilmeli: [AK-14](08-acik-konular.md#ak-14) ile birlikte sorulur.

## Diğer yükümlülükler

| Konu | Durum |
|---|---|
| **VERBİS** | 2025/1572 sayılı karar: ana faaliyeti özel nitelikli veri işleme olmayanlar 50 çalışan ve 100 milyon TL bilançonun altında muaf; ana faaliyeti özel nitelikli veri işleme olanlar 10 çalışan ve 10 milyon TL'nin altında muaf. 2–5 kişilik acente iki durumda da muaf görünüyor; teyit: [AK-15](08-acik-konular.md#ak-15) |
| **Özel nitelikli veri önlemleri (2018/10)** | Ayrı yazılı politika, eğitim ve gizlilik sözleşmesi, yetki süresi ve kapsamı, şifreleme, işlem günlüğü, güvenlik güncellemeleri ve testleri, uzaktan erişimde iki adım, fiziksel güvenlik, şifreli aktarım. Teknik olanlar bu planda; yazılı politika ve eğitim site sahibinin işi |
| **Veri güvenliği rehberi** | Yetki matrisi, erişim günlükleri, parola ve deneme sınırı, yedek, maskeleme, ayrılanın hesabının kapatılması. Karşılıkları [03](03-siber-guvenlik.md) ve [05](05-yonetim-paneli.md) içinde |
| **5651** | Ofis ağı için internet erişim kayıtlarının 2 yıl tutulması gerekebilir (ikincil kaynak). Bu, panelden bağımsız bir ofis konusudur; hukukçuya sorulacaklar listesinde |

## Kaynaklar

- 2018/10 (özel nitelikli veri önlemleri): https://www.kvkk.gov.tr/Icerik/4110/2018-10 · metin: https://www.alomaliye.com/2018/03/07/ozel-nitelikli-kisisel-verilerin-islenmesinde-veri-sorumlularinca-alinmasi-gereken-yeterli-onlemler/
- 2026/1095 (kaza mağdurlarının verisi): https://www.alomaliye.com/2026/07/01/kaza-magdurlarinin-verileri-icin-kvkk-ilke-karari/
- Kişisel Veri Güvenliği Rehberi: https://www.turmob.org.tr/arsiv/mbs/resmigazete/-veri_guvenligi_rehberi.pdf
- 2019/10 (ihlal bildirimi): https://www.alomaliye.com/2019/01/24/kvkk-karari-2019-10-kisisel-veri-ihlali-bildirim-usul-ve-esaslari/ · https://www.kvkk.gov.tr/Icerik/5362/Veri-Ihlali-Bildirimi
- VERBİS istisnaları: https://www.alomaliye.com/2025/10/01/ozel-nitelikli-kisisel-veri-isleme-veri-sorumlularinin-verbise-kayit-yukumlulugune-iliskin-istisna-kriteri/
- Silme Yönetmeliği: https://www.resmigazete.gov.tr/eskiler/2017/10/20171028-10.htm
- Ticari elektronik iletiler: https://www.lexpera.com.tr/mevzuat/yonetmelikler/ticari-iletisim-ve-ticari-elektronik-iletiler-hakkinda-yonetmelik · https://ticaret.gov.tr/ic-ticaret/ticari-elektronik-iletiler/ileti-yonetim-sistemi-iys
- Yurt dışı aktarım, standart sözleşme: https://www.kvkk.gov.tr/Icerik/7929/Standart-Sozlesmeler
- Sigorta Acenteleri Yönetmeliği: https://www.tsb.org.tr/content/Legislations/Sigorta_Acenteleri_Yonetmeligi.pdf
- KVKK'da 2026 gelişmeleri: https://www.erdem-erdem.av.tr/bilgi-bankasi/kisisel-verilerin-korunmasi-bulteni-2026-3-ceyrek
- 2026 idari para cezası tutarları: https://www.alomaliye.com/2026/01/07/6698-sayili-kisisel-verilerin-korunmasi-kanunu-kapsaminda-ipc-tutarlari/
- SQLite `VACUUM`: https://www.sqlite.org/lang_vacuum.html

**Doğrulanmayanlar:** hasar verisinin özel nitelikli sayılması; acentenin teklif talepleri için tek başına veri sorumlusu olması; md. 9 bildirim süresi; Çerez Rehberi'nin istediği kayıt alanları; 5651'in kendi sitesini barındıran işletmeye uygulanması; TTK md. 82 ve 5684'teki saklama süreleri.
