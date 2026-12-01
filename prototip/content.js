'use strict';

/*
 * Prototip içeriği. Tüm metinler TASLAKTIR.
 * Ürün metinleri yayından önce AXA ürün şartlarına göre kontrol edilmeli.
 * Köşeli parantezli değerler ([...]) site sahibinden beklenen bilgilerdir.
 *
 * ÖNCELİK: Sağlık ürünleri sitenin her yerinde önce gelir (karar #26).
 * Dizi sırası = sitedeki sıra.
 */

const site = {
  name: 'Hande Sigorta',
  phoneDisplay: '+90 541 482 10 65',
  phoneHref: 'tel:+905414821065',
  whatsappNumber: '905414821065', // telefonla aynı numara, site sahibi onayladı 2026-11-28
  whatsappText: 'Merhaba, sigorta teklifi almak istiyorum.',
  email: 'teklif@handesigorta.com.tr', // site sahibi verdi, 2026-11-28
  // Site sahibinin verdiği adres; "Şişli/İstanbul" posta kodundan (34394) eklendi, doğrulanmalı.
  address: 'Kore Şehitleri Cad. No:39 Yaprak Apt. K:2 D:5, Zincirlikuyu Sk., 34394 Şişli/İstanbul',
  // Harita araması için sade adres (apartman/daire bilgisi Google'ın konumu bulmasını zorlaştırır)
  mapQuery: 'Kore Şehitleri Cad. No:39, 34394 Şişli/İstanbul',
  hours: 'Hafta içi 08:00 – 17:00', // mesai (telefon); site sahibi onayladı 2026-11-28
  hoursInline: 'hafta içi 08:00 – 17:00', // cümle içinde kullanım
  // Online teklif formu, WhatsApp ve hasar bildirimi her an alınır (karar #34)
  always: '7/24',
  agencyTitle: 'Hande Sigorta Aracılık Hizmetleri Ltd. Şti.', // eski siteden; ticaret sicilinden doğrulanmalı
  // Alt bilgideki yasal bilgiler. Nasıl doldurulacağı: docs/ozel/2026-12-01_levha-kayit-ve-axa-ibaresi.md
  // Köşeli parantezli değer kaldığı sürece sitede "bekleniyor" etiketi görünür.
  axaStatement: 'AXA Sigorta A.Ş. yetkili acentesi', // taslak; AXA'nın onayladığı ibare ile değiştirilecek
  axaStatementApproved: false, // AXA yazılı onay verince true yapılır
  licenseNo: '[LEVHA KAYIT NO]', // TOBB Sigorta Acenteleri Levhası kayıt numarası
};

function whatsappLink(text = site.whatsappText) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

const groups = [
  { id: 'saglik', name: 'Sağlık', featured: true },
  { id: 'arac', name: 'Araç' },
  { id: 'ev', name: 'Ev' },
  { id: 'diger', name: 'İşyeri ve Tekne' },
];

const products = [
  /* ---------- SAĞLIK (öncelikli) ---------- */
  {
    slug: 'tamamlayici-saglik-sigortasi',
    name: 'Tamamlayıcı Sağlık Sigortası',
    menuName: 'Tamamlayıcı Sağlık',
    group: 'saglik',
    icon: 'heart',
    short: 'SGK anlaşmalı özel hastanelerde fark ücreti ödemeyin.',
    highlights: ['SGK anlaşmalı özel hastanelerde fark ücreti', 'Özel sağlık sigortasına göre daha uygun maliyet', 'Yatarak veya yatarak + ayakta tedavi seçenekleri'],
    what: 'Tamamlayıcı sağlık sigortası, SGK ile anlaşmalı özel hastanelerde ödediğiniz fark ücretlerini poliçe kapsamında karşılar. Özel sağlık sigortasına göre daha uygun maliyetlidir.',
    who: ['SGK’lı çalışanlar ve aileleri', 'Özel hastaneyi tercih edip bütçesini korumak isteyenler'],
    prepare: ['Sigortalanacak kişilerin doğum tarihleri', 'SGK durumu', 'Tercih ettiğiniz hastaneler'],
  },
  {
    slug: 'ozel-saglik-sigortasi',
    name: 'Özel Sağlık Sigortası',
    menuName: 'Özel Sağlık',
    group: 'saglik',
    icon: 'medical',
    short: 'SGK şartı olmadan, geniş kapsamlı sağlık güvencesi.',
    highlights: ['SGK şartı aranmaz', 'Anlaşmalı geniş sağlık kurumu ağı', 'Yatarak ve ayakta tedavi seçenekleri'],
    what: 'Özel sağlık sigortası, yatarak ve ayakta tedavi giderlerinizi anlaşmalı sağlık kurumlarında poliçe limitleri içinde karşılar. SGK şartı aranmaz.',
    who: ['Geniş kapsamlı sağlık güvencesi isteyenler', 'Aile olarak sigortalanmak isteyenler', 'SGK’sı olmayanlar'],
    prepare: ['Sigortalanacak kişilerin doğum tarihleri', 'Sağlık beyanı', 'Kapsam tercihiniz (yatarak / ayakta)'],
  },
  {
    slug: 'seyahat-saglik-sigortasi',
    name: 'Seyahat Sağlık Sigortası',
    menuName: 'Seyahat Sağlık',
    group: 'saglik',
    icon: 'suitcase',
    short: 'Yurt dışında acil sağlık giderleri ve vize başvurusu için.',
    highlights: ['Yurt dışında acil tedavi giderleri', 'Vize başvurularına uygun poliçe', 'Seyahat sürenize göre düzenlenir'],
    what: 'Seyahat sağlık sigortası, yurt dışındayken karşılaşabileceğiniz acil hastalık ve kaza tedavi giderlerini poliçe limitleri içinde karşılar. Vize başvurularında istenebilir.',
    who: ['Yurt dışına seyahat edenler', 'Vize başvurusu yapacaklar', 'Öğrenciler ve iş seyahatine gidenler'],
    prepare: ['Gidilecek ülke veya bölge', 'Gidiş ve dönüş tarihleri', 'Doğum tarihi'],
  },

  /* ---------- ARAÇ ---------- */
  {
    slug: 'trafik-sigortasi',
    menuShort: 'Zorunlu; karşı tarafın zararları',
    name: 'Trafik Sigortası',
    group: 'arac',
    icon: 'car',
    short: 'Aracınızla başkalarına verebileceğiniz zararlar için zorunlu güvence.',
    what: 'Zorunlu trafik sigortası, aracınızın bir kazada başkalarına verdiği maddi ve bedeni zararları yasal limitler içinde karşılar. Kendi aracınızdaki hasarı karşılamaz, bunun için kasko gerekir.',
    who: ['Trafiğe çıkan tüm motorlu araç sahipleri', 'Poliçesi yenilenecek olanlar', 'Yeni araç alanlar'],
    prepare: ['Araç ruhsatı bilgileri', 'Varsa mevcut poliçenizin bitiş tarihi'],
  },
  {
    slug: 'kasko',
    menuShort: 'Kendi aracınızın hasarları',
    name: 'Kasko',
    group: 'arac',
    icon: 'shield',
    short: 'Kendi aracınızda oluşan hasarlar için isteğe bağlı koruma.',
    what: 'Kasko, kaza, çarpma, yangın, hırsızlık gibi durumlarda kendi aracınızda oluşan hasarları poliçede seçilen kapsam içinde karşılar.',
    who: ['Aracını güvence altına almak isteyenler', 'Kredili ya da yeni araç sahipleri', 'Aracını iş için kullananlar'],
    prepare: ['Araç ruhsatı bilgileri', 'Aracın kullanım şekli (hususi, ticari)', 'Varsa eski poliçeniz'],
  },
  {
    slug: 'yesil-kart-sigortasi',
    menuShort: 'Aracınızla yurt dışına çıkarken',
    name: 'Yeşil Kart Sigortası',
    menuName: 'Yeşil Kart',
    group: 'arac',
    icon: 'globe',
    short: 'Aracınızla yurt dışına çıkarken gereken trafik sigortası.',
    what: 'Yeşil Kart, aracınızla yurt dışına çıktığınızda, gittiğiniz ülkede üçüncü kişilere verebileceğiniz zararları karşılayan uluslararası trafik sigortasıdır. Sisteme dahil birçok ülkede zorunludur.',
    who: ['Aracıyla yurt dışına seyahat edenler', 'Uluslararası taşımacılık yapanlar'],
    prepare: ['Araç ruhsatı bilgileri', 'Gidilecek ülkeler', 'Seyahat tarihleri'],
  },

  /* ---------- EV ---------- */
  {
    slug: 'dask',
    menuShort: 'Zorunlu deprem sigortası',
    name: 'DASK',
    group: 'ev',
    icon: 'quake',
    short: 'Konutunuz için zorunlu deprem sigortası.',
    what: 'Zorunlu Deprem Sigortası (DASK), depremin ve deprem kaynaklı yangın, patlama, tsunami ya da yer kaymasının binanıza verdiği zararları DASK limitleri içinde karşılar. Eşyalar kapsam dışındadır.',
    who: ['Konut sahipleri', 'Konut sigortası yaptırmak isteyenler'],
    prepare: ['Konutun adresi (varsa UAVT adres kodu)', 'Brüt metrekare', 'Bina yapı tarzı ve kat bilgisi'],
  },
  {
    slug: 'konut-sigortasi',
    menuShort: 'Ev ve eşya güvencesi',
    name: 'Konut Sigortası',
    group: 'ev',
    icon: 'home',
    short: 'Eviniz ve eşyalarınız için yangın, su, hırsızlık güvencesi.',
    what: 'Konut sigortası, evinizi ve eşyalarınızı yangın, su baskını, hırsızlık gibi risklere karşı poliçede seçilen kapsam içinde korur. DASK’ın karşılamadığı eşya hasarları da teminata eklenebilir.',
    who: ['Ev sahipleri', 'Kiracılar (eşya güvencesi için)'],
    prepare: ['Konutun adresi ve metrekaresi', 'Eşyalarınızın yaklaşık değeri', 'Varsa DASK poliçe numaranız'],
  },

  /* ---------- İŞYERİ VE TEKNE ---------- */
  {
    slug: 'isyeri-sigortasi',
    menuShort: 'Dükkân, ofis ve atölye',
    name: 'İşyeri Sigortası',
    group: 'diger',
    icon: 'store',
    short: 'Dükkân, ofis ve atölyeniz için yangın ve hırsızlık güvencesi.',
    what: 'İşyeri sigortası, dükkân, ofis veya atölyenizi yangın, hırsızlık, cam kırılması gibi risklere karşı seçtiğiniz kapsam içinde korur.',
    who: ['Dükkân ve mağaza sahipleri', 'Ofis ve büro işletenler', 'Atölye ve küçük üretim yerleri'],
    prepare: ['İşyerinin adresi ve metrekaresi', 'Faaliyet konusu', 'Demirbaş ve emtianın yaklaşık değeri'],
  },
  {
    slug: 'tekne-sigortasi',
    menuShort: 'Tekne ve sorumluluk güvencesi',
    name: 'Tekne Sigortası',
    group: 'diger',
    icon: 'boat',
    short: 'Tekneniz ve üçüncü kişilere karşı sorumluluğunuz için.',
    what: 'Tekne sigortası, teknenizin gövde ve makinesinde oluşabilecek hasarları ve üçüncü kişilere verebileceğiniz zararları poliçede seçilen kapsam içinde güvence altına alır.',
    who: ['Özel tekne ve yat sahipleri', 'Gezi ve balıkçı teknesi işletenler'],
    prepare: ['Tekne tipi, boyu ve yapım yılı', 'Bağlama limanı', 'Teknenin yaklaşık değeri'],
  },
];

/* Tamamlayıcı ve özel sağlık karşılaştırması (genel bilgi, poliçeye göre değişir) */
const healthCompare = {
  rows: ['SGK şartı', 'Nerede geçerli?', 'Ne karşılar?', 'Maliyet', 'Kimler için?'],
  items: [
    {
      slug: 'tamamlayici-saglik-sigortasi',
      values: [
        'Gerekir',
        'SGK ile anlaşmalı özel hastaneler',
        'SGK’nın karşılamadığı fark ücreti',
        'Genellikle daha uygun',
        'SGK’lı olup özel hastaneyi tercih edenler',
      ],
    },
    {
      slug: 'ozel-saglik-sigortasi',
      values: [
        'Gerekmez',
        'Sigorta şirketinin anlaşmalı sağlık kurumları',
        'Tedavi giderleri, poliçe limitleri içinde',
        'Genellikle daha yüksek',
        'Daha geniş kapsam ve seçenek isteyenler',
      ],
    },
  ],
};

const faqs = [
  {
    q: 'Tamamlayıcı ile özel sağlık sigortası arasındaki fark nedir?',
    a: 'Tamamlayıcı sağlık sigortası SGK’lı olmayı gerektirir ve SGK anlaşmalı özel hastanelerdeki fark ücretini karşılar. Özel sağlık sigortası SGK şartı aramaz, anlaşmalı kurumlardaki tedavi giderlerini poliçe limitleri içinde karşılar.',
    link: { href: '/#saglik-karsilastirma', text: 'Karşılaştırmayı görün' },
  },
  {
    q: 'Daha önceki rahatsızlıklarım sağlık sigortasında kapsanır mı?',
    a: 'Poliçe öncesinde var olan rahatsızlıklar genellikle kapsam dışında kalır ya da özel koşullara bağlanır. Sağlık beyanınıza göre değerlendirilir. Teklif sırasında size açıkça anlatırız.',
  },
  {
    q: 'Teklif almak ücretli mi?',
    a: 'Hayır. Teklif almak ücretsizdir ve sizi poliçe yaptırmaya zorlamaz.',
  },
  {
    q: 'Mesai saatleri dışında teklif isteyebilir miyim?',
    a: 'Evet. Teklif formu, WhatsApp hattımız ve hasar bildirimi 7/24 açık. Mesai saatlerimiz hafta içi 08:00 – 17:00. Mesai dışında ve hafta sonu gelen talepleriniz kaydedilir ve size mutlaka dönülür.',
  },
  {
    q: 'Teklif için hangi bilgiler gerekiyor?',
    a: 'Formda yalnızca adınızı, telefonunuzu ve ilgilendiğiniz ürünü istiyoruz. Diğer bilgileri sizi aradığımızda birlikte tamamlıyoruz.',
  },
  {
    q: 'DASK zorunlu mu?',
    a: 'Evet. DASK, konutlar için zorunlu deprem sigortasıdır. Konut sigortası yaptırmak için de genellikle geçerli bir DASK poliçesi istenir.',
  },
  {
    q: 'Kaza yaptım, ne yapmalıyım?',
    a: 'Yaralı varsa hemen 112’yi arayın ve araçları oynatmayın. Yalnızca maddi hasar varsa aracı yerinden oynatmadan önce fotoğraf çekin, sonra tutanak düzenleyin. Ayrıntılı adımlar Kaza Sonrası sayfamızda.',
    link: { href: '/kaza-sonrasi', text: 'Kaza sonrası adımlar' },
  },
  {
    q: 'Kişisel verilerim nasıl kullanılıyor?',
    a: 'Bilgileriniz yalnızca teklif hazırlamak için kullanılır. Kampanya bildirimleri ancak ayrıca izin verirseniz gönderilir.',
    link: { href: '/kvkk', text: 'KVKK Aydınlatma Metni' },
  },
];

/*
 * "Detaylar" sekmesi içerikleri. GENEL BİLGİDİR: kapsam, limit ve koşullar poliçeye göre değişir.
 * Yayından önce AXA ürün şartlarıyla tek tek kontrol edilmeli.
 *   intro  : kısa genel bakış
 *   covers : [başlık, açıklama] — neleri kapsar (genellikle / seçilen pakete göre)
 *   facts  : [etiket, değer] — kısa bilgiler kartı
 *   tips   : bilmeniz gerekenler
 *   faq    : ürüne özel sorular
 */
const details = {
  'tamamlayici-saglik-sigortasi': {
    intro: 'SGK’lıysanız özel hastanelerin imkânlarından yararlanırken çıkan fark ücretini cebinizden ödemezsiniz. Özel sağlık sigortasına göre daha uygun maliyetle özel hastane konforu sunar.',
    covers: [
      ['Yatarak tedavi', 'Ameliyat, yoğun bakım ve hastanede yatış gerektiren tedavilerde fark ücreti.'],
      ['Ayakta tedavi', 'Seçilen pakete göre doktor muayenesi, tahlil ve görüntüleme.'],
      ['Fizik tedavi', 'Pakete göre belirli seans sayısına kadar.'],
      ['Ek teminatlar', 'Doğum gibi teminatlar bazı paketlerde eklenebilir.'],
    ],
    facts: [['SGK şartı', 'Var'], ['Geçerli olduğu yer', 'SGK ile anlaşmalı özel hastaneler'], ['Poliçe süresi', 'Genellikle 1 yıl']],
    tips: [
      'Tercih ettiğiniz hastanenin anlaşmalı listede olup olmadığına poliçeden önce bakın.',
      'SGK’nın aldığı katılım payı genellikle sizin tarafınızdan ödenir.',
      'Bazı teminatlarda bekleme süresi olabilir.',
    ],
    faq: [
      { q: 'Ayakta tedavi kapsamı şart mı?', a: 'Hayır. Yalnızca yatarak ya da yatarak + ayakta paketlerden birini seçebilirsiniz.' },
      { q: 'Ailemi de ekleyebilir miyim?', a: 'Evet. Eşiniz ve çocuklarınız aynı poliçeye eklenebilir.' },
    ],
  },
  'ozel-saglik-sigortasi': {
    intro: 'SGK durumunuzdan bağımsız olarak, anlaşmalı sağlık kurumlarında geniş kapsamlı tedavi imkânı sunar. Kapsamı ve hastane ağını ihtiyacınıza göre seçersiniz.',
    covers: [
      ['Yatarak tedavi', 'Ameliyat, yoğun bakım, oda ve refakat giderleri.'],
      ['Ayakta tedavi', 'Muayene, tahlil, görüntüleme ve tanı işlemleri.'],
      ['Doğum', 'Bazı paketlerde, bekleme süresinden sonra.'],
      ['Check-up', 'Bazı paketlerde yılda bir kez.'],
    ],
    facts: [['SGK şartı', 'Yok'], ['Geçerli olduğu yer', 'Sigorta şirketinin anlaşmalı kurumları'], ['Limitler', 'Seçilen pakete göre']],
    tips: [
      'Hastane ağının seviyesi hem kapsamı hem primi belirler.',
      'Muafiyetli paketler primi düşürebilir, ama tedavide bir kısmını siz ödersiniz.',
      'Bazı poliçelerde belirli şartlarla yenileme garantisi alınabilir.',
    ],
    faq: [
      { q: 'Anlaşmasız bir hastaneye gidersem?', a: 'Birçok poliçede ödediğiniz tutarın bir kısmı faturayla geri ödenir. Oran, poliçe şartlarına göre değişir.' },
      { q: 'Yaş sınırı var mı?', a: 'Giriş yaşı ve koşullar poliçeye göre değişir. Teklif sırasında size açıkça belirtiriz.' },
    ],
  },
  'seyahat-saglik-sigortasi': {
    intro: 'Yurt dışında beklenmedik bir hastalık ya da kazada yüksek tedavi masraflarına karşı sizi korur. Vize başvurularında da çoğu zaman istenir.',
    covers: [
      ['Acil tedavi', 'Ani hastalık ve kaza sonrası tedavi giderleri.'],
      ['Hastane masrafları', 'Yatış ve ameliyat gerektiren acil durumlar.'],
      ['Tıbbi nakil', 'Gerekli durumlarda en uygun sağlık kurumuna ya da Türkiye’ye nakil.'],
      ['Cenaze nakli', 'Vefat halinde cenazenin Türkiye’ye nakli.'],
    ],
    facts: [['Schengen vizesi', 'En az 30.000 € teminat'], ['Süre', 'Seyahat günlerinize göre'], ['Bölge', 'Avrupa / tüm dünya seçenekleri']],
    tips: [
      'Poliçe tarihleri seyahatinizin tamamını kapsamalı.',
      'Daha önce var olan kronik rahatsızlıklar genellikle kapsam dışıdır.',
      'Vize başvurusu için poliçenin belge hâli yeterlidir.',
    ],
    faq: [
      { q: 'Vize başvurum reddedilirse?', a: 'Birçok poliçede ret belgesiyle iptal ve iade mümkündür. Koşullar poliçeye göre değişir.' },
      { q: 'Birden fazla ülkeye gidiyorum.', a: 'Bölge seçimine göre tek poliçe birden fazla ülkeyi kapsayabilir.' },
    ],
  },
  'trafik-sigortasi': {
    intro: 'Trafiğe çıkan her motorlu araç için yasal zorunluluktur. Kazada karşı tarafa verdiğiniz zararları yasal limitler içinde karşılar ve sizi büyük masraflardan korur.',
    covers: [
      ['Maddi zararlar', 'Karşı tarafın aracında ve malında oluşan hasarlar.'],
      ['Bedeni zararlar', 'Kazada yaralanan kişilerin tedavi giderleri.'],
      ['Sakatlık ve vefat', 'Kalıcı sakatlık ve vefat tazminatları.'],
      ['Destekten yoksunluk', 'Vefat halinde geride kalanların tazminatı.'],
    ],
    facts: [['Zorunlu mu?', 'Evet'], ['Poliçe süresi', '1 yıl'], ['Teminat limitleri', 'Her yıl resmî olarak belirlenir']],
    tips: [
      'Kendi aracınızdaki hasarı karşılamaz. Bunun için kasko gerekir.',
      'Hasarsız geçen yıllar basamağınızı yükseltir ve primi etkiler.',
      'Poliçesiz trafiğe çıkmak para cezası ve trafikten men ile sonuçlanabilir.',
    ],
    faq: [
      { q: 'Prim neye göre belirlenir?', a: 'Araç tipi, kullanım şekli, il ve hasarsızlık basamağınız gibi bilgilere göre.' },
      { q: 'Aracımı sattım, poliçe ne olur?', a: 'Satışta poliçe genellikle iptal edilir ve kalan gün için iade hesaplanır.' },
    ],
  },
  kasko: {
    intro: 'Kendi aracınızda oluşan hasarları karşılayan, isteğe bağlı bir sigortadır. Kapsamı geniş ya da dar seçebilir, ek teminatlarla ihtiyacınıza göre şekillendirebilirsiniz.',
    covers: [
      ['Çarpma ve çarpışma', 'Kaza sonucu aracınızda oluşan hasarlar.'],
      ['Yangın ve hırsızlık', 'Aracın yanması, çalınması ya da çalınmaya teşebbüs.'],
      ['Doğal afetler', 'Sel, dolu, fırtına gibi olaylar. Deprem çoğunlukla ek teminattır.'],
      ['Ek teminatlar', 'İkame araç, cam, mini onarım, ihtiyari mali mesuliyet (İMM).'],
    ],
    facts: [['Zorunlu mu?', 'Hayır'], ['Poliçe süresi', 'Genellikle 1 yıl'], ['Muafiyet', 'İsteğe göre seçilebilir']],
    tips: [
      'Yetkili ya da anlaşmalı servis seçimi primi ve onarım şeklini etkiler.',
      'Hasarsızlık indirimi yenilemede önemli bir avantaj sağlar.',
      'İMM teminatı, trafik sigortası limitini aşan zararlara karşı korur.',
    ],
    faq: [
      { q: 'Kasko ile trafik sigortası farkı nedir?', a: 'Trafik sigortası karşı tarafın zararını, kasko kendi aracınızın hasarını karşılar.' },
      { q: 'Deprem kaskoda var mı?', a: 'Genellikle ek teminat olarak eklenir. Teklifte açıkça belirtiriz.' },
    ],
  },
  'yesil-kart-sigortasi': {
    intro: 'Türkiye’deki trafik sigortanız yurt dışında geçerli değildir. Yeşil Kart, aracınızla gittiğiniz ülkede üçüncü kişilere verebileceğiniz zararları karşılar.',
    covers: [
      ['Maddi zararlar', 'Gidilen ülkede karşı tarafın araç ve mal hasarı.'],
      ['Bedeni zararlar', 'Yaralanma ve vefat halinde tazminatlar.'],
      ['Yerel limitler', 'Teminatlar gidilen ülkenin zorunlu limitlerine göre uygulanır.'],
    ],
    facts: [['Geçerli olduğu yer', 'Yeşil Kart sistemindeki ülkeler'], ['Süre', 'Kısa ve uzun süreli seçenekler'], ['Kendi aracınız', 'Kapsam dışı']],
    tips: [
      'Gideceğiniz ve geçeceğiniz ülkelerin kartta yer aldığını kontrol edin.',
      'Kartı yolculuk boyunca araçta bulundurun.',
      'Kendi sağlığınız için ayrıca seyahat sağlık sigortası düşünün.',
    ],
    faq: [
      { q: 'Sınır kapısında yaptırabilir miyim?', a: 'Mümkün, ama önceden yaptırmak hem zaman kazandırır hem de seçenekleri karşılaştırma imkânı verir.' },
      { q: 'Kiralık araçla gidiyorum.', a: 'Kiralık araçlarda sigorta genellikle kiralama şirketi tarafından sağlanır. Sözleşmenizi kontrol edin.' },
    ],
  },
  dask: {
    intro: 'Konutlar için zorunlu deprem sigortasıdır. Depremin binanıza verdiği zararları, DASK’ın belirlediği limitler içinde karşılar.',
    covers: [
      ['Deprem', 'Depremin binada yol açtığı hasarlar.'],
      ['Deprem kaynaklı yangın ve patlama', 'Depremin tetiklediği yangın ve patlamalar.'],
      ['Tsunami ve yer kayması', 'Deprem sonucu oluşan tsunami ve yer kayması.'],
      ['Binanın ana yapısı', 'Temel, ana duvarlar, tavan, merdiven, çatı gibi yapı unsurları.'],
    ],
    facts: [['Zorunlu mu?', 'Evet'], ['Poliçe süresi', '1 yıl'], ['Teminat', 'Metrekare ve yapı tarzına göre, DASK limitleri içinde']],
    tips: [
      'Eşyalarınız DASK kapsamında değildir. Bunun için konut sigortası gerekir.',
      'Tapu işlemlerinde ve bazı abonelik işlemlerinde DASK poliçesi istenir.',
      'Bina değeri limitin üzerindeyse fark konut sigortasıyla tamamlanabilir.',
    ],
    faq: [
      { q: 'DASK’ı kim yaptırmalı?', a: 'Yükümlülük konut sahibine aittir.' },
      { q: 'Primi ne belirler?', a: 'Binanın bulunduğu deprem risk bölgesi, yapı tarzı ve metrekaresi.' },
    ],
  },
  'konut-sigortasi': {
    intro: 'Evinizi ve eşyalarınızı günlük hayattaki risklere karşı korur. DASK’ın karşılamadığı eşya ve ek hasarlar için tamamlayıcı bir güvencedir.',
    covers: [
      ['Yangın ve yıldırım', 'Yangın, yıldırım ve infilak sonucu hasarlar.'],
      ['Su hasarı', 'Tesisat patlaması ve sızıntılardan oluşan hasarlar.'],
      ['Hırsızlık', 'Eşyalarınızın çalınması ve kapı-pencere hasarı.'],
      ['Ek teminatlar', 'Cam kırılması, deprem, komşuluk sorumluluğu, kira kaybı.'],
    ],
    facts: [['Zorunlu mu?', 'Hayır'], ['DASK şartı', 'Genellikle aranır'], ['Kapsam', 'Bina ve/veya eşya']],
    tips: [
      'Eşya değerini gerçeğe yakın beyan edin. Eksik beyan, hasarda ödemeyi azaltabilir.',
      'Değerli eşyaları (takı, sanat eseri vb.) ayrıca belirtin.',
      'Kiracıysanız eşyalarınız için kendi poliçenizi yaptırabilirsiniz.',
    ],
    faq: [
      { q: 'Komşumun evine su sızarsa?', a: 'Komşuluk sorumluluğu teminatıyla karşı tarafın zararı karşılanabilir.' },
      { q: 'Deprem konut sigortasında var mı?', a: 'Ek teminat olarak eklenebilir. DASK’ın üzerindeki bina değeri ve eşyalar için önemlidir.' },
    ],
  },
  'isyeri-sigortasi': {
    intro: 'Dükkân, ofis ya da atölyeniz işinizin temelidir. İşyeri sigortası binanızı, demirbaşlarınızı ve emtianızı beklenmedik olaylara karşı korur.',
    covers: [
      ['Yangın ve su hasarı', 'Yangın, infilak ve tesisat kaynaklı su hasarları.'],
      ['Hırsızlık', 'Demirbaş, emtia ve kasadaki para (sınırlı).'],
      ['Cam ve elektronik cihaz', 'Vitrin camı ve elektronik cihaz hasarları.'],
      ['Sorumluluk ve iş durması', 'Üçüncü kişilere verilen zararlar ve kâr kaybı (ek teminat).'],
    ],
    facts: [['Zorunlu mu?', 'Genellikle hayır'], ['Kapsam', 'Bina, demirbaş, emtia'], ['Poliçe süresi', 'Genellikle 1 yıl']],
    tips: [
      'Faaliyet konunuzu doğru beyan edin. Prim ve kapsam buna göre belirlenir.',
      'Mevsimsel stok artışlarını poliçede dikkate alın.',
      'Kiracıysanız demirbaş ve emtianızı kendiniz sigortalatabilirsiniz.',
    ],
    faq: [
      { q: 'Çalışanlarım da kapsanır mı?', a: 'Çalışanlar için işveren sorumluluk ya da ferdi kaza sigortası ayrıca düzenlenir. Birlikte bakabiliriz.' },
      { q: 'Evden çalışıyorum.', a: 'Ev ofisler için konut sigortasına ek teminatlar ya da uygun bir işyeri paketi düşünülebilir.' },
    ],
  },
  'tekne-sigortasi': {
    intro: 'Denizde ve limanda teknenizi ve sorumluluğunuzu güvence altına alır. Kapsam, teknenin tipine, değerine ve kullanım şeklinize göre belirlenir.',
    covers: [
      ['Gövde ve makine', 'Çatışma, karaya oturma, batma gibi olaylarda tekne ve motor hasarı.'],
      ['Yangın ve hırsızlık', 'Teknenin ya da donanımının yanması, çalınması.'],
      ['Üçüncü kişilere sorumluluk', 'Başka teknelere, kişilere ve iskeleye verilen zararlar.'],
      ['Kızak ve bağlama dönemi', 'Karada ya da limanda beklerken oluşan hasarlar.'],
    ],
    facts: [['Seyir alanı', 'Poliçede belirtilir'], ['Değer', 'Tekne, motor ve donanım'], ['Kullanım', 'Özel / ticari ayrı değerlendirilir']],
    tips: [
      'Seyir alanınızı ve kışlama yerinizi doğru beyan edin.',
      'Düzenli bakım kayıtları hasar sürecini kolaylaştırır.',
      'Tekneyi kiraya veriyorsanız ticari kullanım olarak belirtin.',
    ],
    faq: [
      { q: 'Teknem bütün kış karada kalıyor.', a: 'Kızakta kalma dönemi poliçeye eklenebilir. Bu, primi de etkileyebilir.' },
      { q: 'Yurt dışı sulara çıkıyorum.', a: 'Seyir alanı poliçede genişletilebilir. Rotanızı teklif sırasında belirtin.' },
    ],
  },
};

/*
 * Stok fotoğraflar (Unsplash lisansı, bkz. docs/proje/13-gorseller.md).
 * Dosyalar assets/img/ içinde: <ad>.webp (büyük) ve <ad>-<genişlik>.webp (diğer boyutlar). w/h = büyük dosyanın ölçüsü.
 * Fotoğrafı değiştirirken en-boy oranı değişirse w/h burada güncellenir.
 * pos: kırpma odağı (CSS sınıfı), dikey fotoğraflarda önemli.
 */
const photos = {
  'hero-aile': { w: 1600, h: 2400, alt: 'Kucağında küçük kızıyla gülen bir baba', pos: 'top' },
  'tamamlayici-saglik': { w: 1600, h: 1043, alt: 'Muayenehanede hastasıyla konuşan gülümseyen doktor', pos: 'center' },
  'ozel-saglik': { w: 1600, h: 1058, alt: 'Annesinin kucağındaki bebeği muayene eden doktor', pos: 'center' },
  'seyahat-saglik': { w: 1600, h: 1067, alt: 'İstanbul Havalimanı terminalinde yolcular', pos: 'center' },
  trafik: { w: 1600, h: 1067, alt: 'İstanbul’da cami önünden geçen trafik', pos: 'center' },
  kasko: { w: 1400, h: 2112, alt: 'Araç servisinde lifte kaldırılmış otomobiller', pos: 'bottom' },
  'yesil-kart': { w: 1600, h: 1067, alt: 'Dağ yolunda ilerleyen bir otomobil', pos: 'center' },
  dask: { w: 1600, h: 2844, alt: 'İstanbul’da yamaca kurulu apartmanlar ve Türk bayrağı', pos: 'center' },
  konut: { w: 1400, h: 2100, alt: 'Aydınlık ve sade bir oturma odası', pos: 'bottom' },
  isyeri: { w: 1600, h: 1061, alt: 'Manav dükkânında meyve ve sebzelerin yanında duran esnaf', pos: 'center' },
  tekne: { w: 1600, h: 1067, alt: 'Bodrum’da marina ve kıyıdaki beyaz evler', pos: 'center' },
  kaza: { w: 1600, h: 1067, alt: 'Küçük bir kaza sonrası birbirine çarpmış iki otomobil', pos: 'center' },
  hakkimizda: { w: 1600, h: 900, alt: 'Ofiste bir çiftle görüşen sigorta danışmanı', pos: 'center' },
  iletisim: { w: 1600, h: 900, alt: 'Ofiste gülümseyen müşteri temsilcisi', pos: 'center' },
};

const productPhoto = {
  'tamamlayici-saglik-sigortasi': 'tamamlayici-saglik',
  'ozel-saglik-sigortasi': 'ozel-saglik',
  'seyahat-saglik-sigortasi': 'seyahat-saglik',
  'trafik-sigortasi': 'trafik',
  kasko: 'kasko',
  'yesil-kart-sigortasi': 'yesil-kart',
  dask: 'dask',
  'konut-sigortasi': 'konut',
  'isyeri-sigortasi': 'isyeri',
  'tekne-sigortasi': 'tekne',
};

products.forEach((p) => {
  p.details = details[p.slug];
  p.photo = productPhoto[p.slug];
});

/*
 * Hasar bildirimi formundaki kazaya özel sorular. [değer, ekranda görünen metin].
 * Sunucu yalnızca bu listedeki değerleri kabul eder.
 */
const claimQuestions = {
  tur: [
    ['karsi-arac', 'Başka bir araçla çarpıştım'],
    ['tek-tarafli', 'Tek taraflı kaza (direk, bariyer, duvar vb.)'],
    ['park', 'Aracım park hâlindeyken hasar gördü'],
    ['zincirleme', 'Zincirleme kaza (3 veya daha fazla araç)'],
    ['diger', 'Diğer (cam kırılması, hırsızlık, sel, dolu vb.)'],
  ],
  yarali: [
    ['hayir', 'Hayır, yalnızca maddi hasar var'],
    ['evet', 'Evet, yaralı var'],
  ],
  tutanak: [
    ['anlasmali', 'Kâğıt anlaşmalı tutanak dolduruldu'],
    ['dijital', 'e-Devlet’ten dijital tutanak dolduruldu'],
    ['polis', 'Polis / jandarma tutanak tuttu'],
    ['yok', 'Henüz tutanak yok'],
  ],
  police: [
    ['kasko', 'Kasko'],
    ['trafik', 'Trafik sigortası'],
    ['bilmiyorum', 'Bilmiyorum, siz yönlendirin'],
  ],
  arac: [
    ['yuruyor', 'Yürür durumda'],
    ['yurumuyor', 'Yürümüyor, çekici gerekebilir'],
  ],
};

/*
 * Çerez kategorileri (çerez paneli ve Çerez Politikası aynı listeyi kullanır).
 * required: rıza gerekmez, kapatılamaz. inUse: false ise şu an sitede bu türde çerez yok.
 */
const cookieCategories = [
  { id: 'zorunlu', name: 'Zorunlu çerezler', required: true, inUse: true, text: 'Sitenin güvenli çalışması ve çerez tercihinizin hatırlanması için gereklidir. Kapatılamaz.' },
  { id: 'islevsel', name: 'İşlevsel çerezler', inUse: true, text: 'Google Haritalar gibi üçüncü taraf içeriklerin sayfada kendiliğinden açılmasını sağlar. Kapalıysa harita yalnızca siz “Haritayı göster” dediğinizde açılır.' },
  { id: 'analitik', name: 'Analitik çerezler', inUse: false, text: 'Ziyaretçi sayısı gibi istatistikleri ölçer. Şu anda sitemizde kullanılmıyor.' },
  { id: 'pazarlama', name: 'Pazarlama çerezleri', inUse: false, text: 'Reklam ve kampanya ölçümü için kullanılır. Şu anda sitemizde kullanılmıyor.' },
];

/* Çerez Politikası'ndaki çerez tablosu: [ad, sağlayıcı, kategori, amaç, süre] */
const cookieTable = [
  ['hs_cerez_tercihi', 'Hande Sigorta (birinci taraf)', 'Zorunlu', 'Çerez tercihlerinizi hatırlar, paneli her sayfada tekrar göstermemek için', '180 gün'],
  // Google'ın yerleştirdiği çerezlerin adları ve süreleri değişebilir; yayından önce tarayıcıda kontrol edilecek.
  ['Google çerezleri (ör. NID)', 'Google (üçüncü taraf)', 'İşlevsel', 'Google Haritalar açıldığında Google tarafından yerleştirilebilir. Harita açılmazsa yerleştirilmez', 'Google’ın belirlediği süre'],
];

function findProduct(slug) {
  return products.find((p) => p.slug === slug) || null;
}

const healthProducts = products.filter((p) => p.group === 'saglik');
const otherProducts = products.filter((p) => p.group !== 'saglik');

module.exports = { site, groups, products, healthProducts, otherProducts, healthCompare, faqs, photos, claimQuestions, cookieCategories, cookieTable, whatsappLink, findProduct };
