'use strict';

/*
 * Yasal metinler: KVKK Aydınlatma Metni, Gizlilik Politikası, Çerez Politikası, Ticari Elektronik İleti Onay Metni.
 * TASLAKTIR. Sigorta şirketlerinin ve acentelerin yayımladığı metinlerin YAPISI örnek alındı, metin kopyalanmadı.
 * Yayından önce bir hukukçu ve AXA ile kontrol edilmelidir. Köşeli parantezli değerler site sahibinden beklenir.
 * Kaynak ve gerekçeler: docs/proje/10-yasal-ve-uyum.md
 */

const { site, cookieCategories, cookieTable } = require('./content');
// Çerez paneli, KVKK "Çerez Uygulamaları Hakkında Rehber"e (2022, güncelleme Temmuz 2025) göre: Kabul/Ret/Tercihler eşit görünür, kutular boş gelir.

const UPDATED = '1 Aralık 2026'; // metinlerin son güncellenme tarihi (yayında yürürlük tarihiyle değiştirilecek)

const controller = {
  title: site.agencyTitle,
  address: site.address,
  email: site.email,
  phone: site.phoneDisplay,
  mersis: '[MERSİS NO]',
  kep: '[KEP ADRESİ]',
};

const draftNote = `<p class="placeholder">Taslak metindir. Yayından önce bir hukukçu ve AXA ile kontrol edilecek. Köşeli parantezli bilgiler site sahibinden bekleniyor.</p>`;

function controllerBlock() {
  return `<dl class="facts legal-facts">
    <div><dt>Unvan</dt><dd>${controller.title}</dd></div>
    <div><dt>Adres</dt><dd>${controller.address}</dd></div>
    <div><dt>E-posta</dt><dd><a href="mailto:${controller.email}">${controller.email}</a></dd></div>
    <div><dt>Telefon</dt><dd>${controller.phone}</dd></div>
    <div><dt>MERSİS no</dt><dd>${controller.mersis}</dd></div>
    <div><dt>KEP adresi</dt><dd>${controller.kep}</dd></div>
  </dl>`;
}

const rightsList = `<ul>
  <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
  <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
  <li>İşlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
  <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
  <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
  <li>Kanunun 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
  <li>Düzeltme, silme ve yok etme işlemlerinin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
  <li>Münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuç çıkmasına itiraz etme,</li>
  <li>Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme.</li>
</ul>`;

function applyBlock() {
  return `<p>Bu haklarınızı kullanmak için başvurunuzu Türkçe olarak, aşağıdaki yollardan biriyle iletebilirsiniz:</p>
  <ul>
    <li>Islak imzalı dilekçeyle, şahsen ya da posta yoluyla: ${controller.address}</li>
    <li>Kayıtlı elektronik posta (KEP) ile: ${controller.kep}</li>
    <li>Güvenli elektronik imza ya da mobil imzayla imzalanmış e-postayla: <a href="mailto:${controller.email}">${controller.email}</a></li>
    <li>Daha önce bize bildirdiğiniz ve sistemimizde kayıtlı olan e-posta adresinizden: <a href="mailto:${controller.email}">${controller.email}</a></li>
  </ul>
  <p>Başvurunuzda adınız soyadınız, imzanız (yazılı başvuruda), T.C. kimlik numaranız (yabancılar için uyruk ve pasaport numarası), tebligata esas adresiniz ya da e-posta adresiniz, telefon numaranız ve talebiniz açıkça yer almalıdır. Başvurunuz en geç <strong>30 gün</strong> içinde ücretsiz olarak sonuçlandırılır. İşlem ayrıca bir maliyet gerektirirse Kişisel Verileri Koruma Kurulunun belirlediği tarifedeki ücret alınabilir.</p>`;
}

/* ---------- KVKK Aydınlatma Metni ---------- */
function kvkk() {
  return `${draftNote}
<p>${controller.title} (“Hande Sigorta”, “biz”) olarak kişisel verilerinizin güvenliğine önem veriyoruz. Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun (“KVKK”) 10. maddesi uyarınca, sitemizi kullanırken ve bizimle iletişime geçtiğinizde kişisel verilerinizin nasıl işlendiğini anlatır.</p>

<h2 id="veri-sorumlusu">1. Veri sorumlusu</h2>
${controllerBlock()}
<p>Hande Sigorta, AXA Sigorta A.Ş.’nin acentesi olarak faaliyet gösteren bir sigorta acentesidir. Poliçe ve hasar işlemlerinde AXA Sigorta A.Ş. de ayrıca veri sorumlusudur ve kendi aydınlatma metnini yayımlar.</p>

<h2 id="islenen-veriler">2. Hangi kişisel verilerinizi işliyoruz?</h2>
<div class="table-wrap"><table class="data-table">
  <caption class="sr-only">İşlenen kişisel veri kategorileri</caption>
  <thead><tr><th scope="col">Kategori</th><th scope="col">Örnek</th><th scope="col">Nereden?</th></tr></thead>
  <tbody>
    <tr><td>Kimlik</td><td>Ad soyad</td><td>Teklif ve hasar formları, WhatsApp, telefon</td></tr>
    <tr><td>İletişim</td><td>Cep telefonu, e-posta adresi</td><td>Formlar, WhatsApp, e-posta</td></tr>
    <tr><td>Müşteri işlem</td><td>İlgilendiğiniz sigorta türü, notunuz, talebin geldiği sayfa, tarih</td><td>Teklif formu</td></tr>
    <tr><td>Hasar bilgileri</td><td>Kaza tarihi, saati, yeri, türü, tutanak durumu, araç plakası, açıklamanız, kaza fotoğrafları</td><td>Hasar bildirimi formu, WhatsApp</td></tr>
    <tr><td>Görsel kayıt</td><td>Kaza fotoğraflarında görünen araçlar, plakalar, belgeler ve kişiler</td><td>Hasar bildirimi formu, WhatsApp</td></tr>
    <tr><td>Pazarlama</td><td>Ticari elektronik ileti onayınız ve tercihiniz</td><td>Formlardaki isteğe bağlı onay kutusu</td></tr>
    <tr><td>İşlem güvenliği</td><td>Çerez tercihiniz; sunucu kayıtları (IP adresi, tarih ve saat)</td><td>Site ve barındırma hizmeti</td></tr>
  </tbody>
</table></div>
<p>Formlarımızda T.C. kimlik numarası ve sağlık bilgisi <strong>istenmez</strong>. Sağlık sigortası poliçesi düzenlenirken gerekli olabilecek sağlık beyanı, sizi ayrıca bilgilendirerek ve kanunun öngördüğü şartlara uygun olarak alınır. Kaza fotoğraflarında karşı tarafa ait belge ve plakaların yer alabileceğini hatırlatırız. Lütfen yalnızca hasar işlemi için gerekli fotoğrafları gönderin.</p>

<h2 id="amaclar">3. Hangi amaçlarla işliyoruz?</h2>
<ul>
  <li>Talep ettiğiniz sigorta ürünü için teklif hazırlamak ve sizinle iletişime geçmek,</li>
  <li>Poliçe düzenleme, yenileme ve değişiklik süreçlerini yürütmek,</li>
  <li>Hasar bildiriminizi almak, hasar dosyasının açılması ve takibi için sizi yönlendirmek,</li>
  <li>Sorularınızı ve şikâyetlerinizi yanıtlamak,</li>
  <li>Sigortacılık ve acentelik mevzuatından doğan yükümlülüklerimizi yerine getirmek, yetkili kurumların taleplerini karşılamak,</li>
  <li>Sitemizin güvenliğini sağlamak, kötüye kullanımı (ör. otomatik form gönderimi) önlemek,</li>
  <li>Yalnızca onay vermeniz hâlinde: kampanya ve poliçe yenileme hatırlatmalarını size iletmek.</li>
</ul>

<h2 id="hukuki-sebepler">4. Hukuki sebepler</h2>
<p>Kişisel verileriniz KVKK’nın 5. maddesindeki şu hukuki sebeplere dayanılarak işlenir:</p>
<ul>
  <li><strong>Bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması</strong> (md. 5/2-c): teklif hazırlama, poliçe ve hasar işlemleri,</li>
  <li><strong>Hukuki yükümlülüğün yerine getirilmesi</strong> (md. 5/2-ç): 5684 sayılı Sigortacılık Kanunu ve ilgili mevzuat,</li>
  <li><strong>Bir hakkın tesisi, kullanılması veya korunması</strong> (md. 5/2-e): olası uyuşmazlıklarda kayıtların saklanması,</li>
  <li><strong>Meşru menfaat</strong> (md. 5/2-f): site güvenliği ve hizmet kalitesi,</li>
  <li><strong>Açık rıza / onay</strong> (md. 5/1): ticari elektronik iletiler ve zorunlu olmayan çerezler. Onayınızı istediğiniz zaman geri alabilirsiniz.</li>
</ul>

<h2 id="aktarim">5. Kimlere aktarıyoruz?</h2>
<ul>
  <li><strong>AXA Sigorta A.Ş.:</strong> teklif, poliçe ve hasar işlemlerinin yürütülmesi için,</li>
  <li><strong>Hizmet aldığımız firmalar:</strong> site barındırma, e-posta ve yedekleme hizmeti veren firmalar; yalnızca hizmetin gerektirdiği ölçüde,</li>
  <li><strong>Yetkili kamu kurum ve kuruluşları:</strong> Sigortacılık ve Özel Emeklilik Düzenleme ve Denetleme Kurumu (SEDDK), adli ve idari merciler; yalnızca yasal yükümlülük hâlinde,</li>
  <li><strong>Sigorta Bilgi ve Gözetim Merkezi (SBM):</strong> mevzuat gereği sigorta şirketi aracılığıyla.</li>
</ul>
<p>Bizimle WhatsApp üzerinden yazışmayı seçerseniz mesajlarınız WhatsApp (Meta) altyapısı üzerinden iletilir. Haritayı açmayı seçerseniz Google’a bağlanılır. Bu hizmetlerin sunucuları yurt dışında olabilir. Yurt dışına aktarım KVKK’nın 9. maddesindeki şartlara uygun olarak yapılır. <span class="tag tag-warn">Hukukçuyla teyit edilecek</span></p>

<h2 id="toplama-yontemi">6. Verileriniz nasıl toplanıyor?</h2>
<p>Verileriniz; sitemizdeki teklif ve hasar bildirimi formları, WhatsApp, telefon, e-posta ve çerezler aracılığıyla, kısmen ya da tamamen otomatik yollarla elektronik ortamda toplanır.</p>

<h2 id="saklama">7. Ne kadar süre saklıyoruz?</h2>
<p>Kişisel verileriniz, işlenme amacının gerektirdiği ve ilgili mevzuatta öngörülen süre boyunca saklanır, ardından silinir, yok edilir ya da anonim hâle getirilir.</p>
<ul>
  <li>Poliçeye dönüşmeyen teklif talepleri: [SAKLAMA SÜRESİ]</li>
  <li>Poliçe ve hasar kayıtları: mevzuatta öngörülen süre boyunca [SAKLAMA SÜRESİ]</li>
  <li>Ticari ileti onayı: onayınızı geri alana kadar</li>
</ul>

<h2 id="haklariniz">8. Haklarınız (KVKK md. 11)</h2>
<p>Hande Sigorta’ya başvurarak şu haklarınızı kullanabilirsiniz:</p>
${rightsList}

<h2 id="basvuru">9. Nasıl başvurabilirsiniz?</h2>
${applyBlock()}

<p class="note">Son güncelleme: ${UPDATED}</p>`;
}

/* ---------- Gizlilik Politikası ---------- */
function privacy() {
  return `${draftNote}
<p>Bu politika, handesigorta.com.tr sitesini kullanırken gizliliğinizi nasıl koruduğumuzu sade bir dille anlatır. Kişisel verilerinizin işlenmesine ilişkin yasal bilgilendirme <a href="/kvkk">KVKK Aydınlatma Metni</a>’nde yer alır.</p>

<h2>Kısaca</h2>
<ul class="check-list legal-summary">
  <li>Yalnızca teklif ve hasar işlemi için gereken bilgileri isteriz: ad, telefon ve talebiniz.</li>
  <li>Formlarımızda T.C. kimlik numarası istemeyiz.</li>
  <li>Bilgilerinizi satmaz, kiralamaz, izniniz olmadan reklam amacıyla kullanmayız.</li>
  <li>Kampanya mesajlarını yalnızca ayrıca onay verirseniz göndeririz.</li>
  <li>Sitemizde analitik ya da reklam çerezi kullanmıyoruz.</li>
</ul>

<h2>Bilgilerinizi nasıl koruyoruz?</h2>
<ul>
  <li>Site ile tarayıcınız arasındaki bağlantı şifrelidir (HTTPS).</li>
  <li>Form kayıtlarına yalnızca yetkili acente çalışanları erişir.</li>
  <li>Yönetim paneline giriş iki aşamalı doğrulamayla korunur.</li>
  <li>Site ve kayıtlar düzenli olarak yedeklenir, yazılımlar güncel tutulur.</li>
  <li>Hasar fotoğrafları yalnızca hasar dosyası için kullanılır. [SAKLAMA YERİ VE SÜRESİ KARARLAŞTIRILACAK]</li>
</ul>

<h2>Dış bağlantılar ve üçüncü taraf hizmetler</h2>
<p>Sitemizde WhatsApp, Google Haritalar ve kamu kurumlarının sitelerine bağlantılar bulunur. Bu bağlantılara tıkladığınızda ilgili hizmetin kendi gizlilik kuralları geçerli olur. Google Haritalar yalnızca siz “Haritayı göster” dediğinizde ya da işlevsel çerezlere izin verdiğinizde yüklenir. Ayrıntılar: <a href="/cerez-politikasi">Çerez Politikası</a>.</p>

<h2>Çocuklar</h2>
<p>Sitemiz 18 yaşından küçüklere yönelik değildir. Çocuklar adına sigorta talebini veli ya da vasi iletmelidir.</p>

<h2>Değişiklikler</h2>
<p>Bu politikayı gerektiğinde güncelleyebiliriz. Güncel hâli her zaman bu sayfada yer alır.</p>

<h2>İletişim</h2>
<p>Gizlilikle ilgili sorularınız için: <a href="mailto:${controller.email}">${controller.email}</a> · <a href="${site.phoneHref}">${site.phoneDisplay}</a></p>

<p class="note">Son güncelleme: ${UPDATED}</p>`;
}

/* ---------- Çerez Politikası ---------- */
function cookies() {
  const cats = cookieCategories
    .map((c) => `<li><strong>${c.name}${c.required ? ' (rıza gerekmez)' : ' (izninize bağlı)'}:</strong> ${c.text}</li>`)
    .join('');
  const rows = cookieTable.map((r) => `<tr>${r.map((v) => `<td>${v}</td>`).join('')}</tr>`).join('');
  return `${draftNote}
<p>Bu politika, sitemizde hangi çerezlerin neden kullanıldığını ve tercihlerinizi nasıl yönetebileceğinizi anlatır. Kişisel verilerinizle ilgili genel bilgi için <a href="/kvkk">KVKK Aydınlatma Metni</a>’ne bakabilirsiniz.</p>

<h2>Çerez nedir?</h2>
<p>Çerezler, bir siteyi ziyaret ettiğinizde tarayıcınıza kaydedilen küçük metin dosyalarıdır. Sitenin çalışmasını, tercihlerinizin hatırlanmasını ya da ziyaretlerin ölçülmesini sağlar. Siteyi işleten firmanın yerleştirdiği çerezlere <strong>birinci taraf</strong>, başka bir firmanın (ör. Google) yerleştirdiklerine <strong>üçüncü taraf</strong> çerez denir.</p>

<h2>Hangi tür çerezleri kullanıyoruz?</h2>
<ul>${cats}</ul>
<p>Zorunlu çerezler, sitenin çalışması için gerekli olduğundan rızanıza bağlı değildir (KVKK md. 5/2-c ve f). Diğer tüm çerezler yalnızca izin verirseniz kullanılır (KVKK md. 5/1). Hiçbir seçenek önceden işaretli değildir. Tümünü reddetmeniz sitemizi kullanmanıza engel değildir.</p>

<h2>Çerez listesi</h2>
<div class="table-wrap"><table class="data-table">
  <caption class="sr-only">Sitede kullanılan çerezler</caption>
  <thead><tr><th scope="col">Çerez</th><th scope="col">Sağlayıcı</th><th scope="col">Tür</th><th scope="col">Amaç</th><th scope="col">Süre</th></tr></thead>
  <tbody>${rows}</tbody>
</table></div>
<p class="note">Google’ın yerleştirdiği çerezlerin adları ve süreleri Google tarafından belirlenir ve değişebilir. Ayrıntı için Google’ın gizlilik politikasına bakabilirsiniz.</p>

<h2>Tercihlerinizi nasıl yönetirsiniz?</h2>
<ul>
  <li>Siteye ilk girişinizde açılan panelden <strong>Tümünü kabul et</strong>, <strong>Tümünü reddet</strong> ya da <strong>Tercihleri yönet</strong> ile tek tek seçim yapabilirsiniz.</li>
  <li>Tercihinizi istediğiniz zaman sayfanın altındaki <button class="link-btn" type="button" data-cookie-open>Çerez ayarları</button> bağlantısından değiştirebilir ya da geri alabilirsiniz.</li>
  <li>Tarayıcınızın (Chrome, Safari, Firefox, Edge) gizlilik ayarlarından çerezleri silebilir ya da engelleyebilirsiniz. Zorunlu çerezleri engellerseniz çerez tercihiniz hatırlanamaz ve panel her ziyarette yeniden açılır.</li>
</ul>

<h2>Haklarınız</h2>
<p>Çerezler aracılığıyla işlenen verilerinizle ilgili KVKK’nın 11. maddesindeki haklarınızı ve başvuru yollarını <a href="/kvkk#haklariniz">KVKK Aydınlatma Metni</a>’nde bulabilirsiniz.</p>

<h2>Değişiklikler</h2>
<p>Sitemize yeni bir çerez eklenirse (ör. ziyaretçi istatistikleri) bu sayfa güncellenir ve izniniz yeniden istenir.</p>

<p class="note">Son güncelleme: ${UPDATED}</p>`;
}

/* ---------- Ticari Elektronik İleti Onay Metni ---------- */
function commercial() {
  return `${draftNote}
<p>Formlarımızdaki “Kampanya ve poliçe yenileme hatırlatmalarının bana iletilmesine izin veriyorum” kutusunu işaretlemeniz hâlinde, aşağıdaki şartlarla ticari elektronik ileti almayı kabul etmiş olursunuz. Bu onay <strong>isteğe bağlıdır</strong>. Vermemeniz teklif almanıza engel değildir.</p>

<h2>Neye onay veriyorsunuz?</h2>
<p>${controller.title} tarafından, 6563 sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun ve ilgili yönetmelik çerçevesinde:</p>
<ul>
  <li><strong>Kanallar:</strong> telefon araması, SMS ve WhatsApp mesajı</li>
  <li><strong>İçerik:</strong> sigorta ürünlerine ilişkin kampanyalar, yeni ürün bilgilendirmeleri ve poliçe yenileme hatırlatmaları</li>
  <li><strong>Gönderen:</strong> yalnızca Hande Sigorta. Bilgileriniz bu amaçla başka firmalara verilmez.</li>
</ul>

<h2>İleti Yönetim Sistemi (İYS)</h2>
<p>Onayınız, mevzuat gereği İleti Yönetim Sistemi’ne (İYS) kaydedilir. İYS üzerinden tüm onaylarınızı görebilir ve yönetebilirsiniz. <span class="tag tag-warn">İYS kaydı gerekliliği hukukçu/AXA ile teyit edilecek</span></p>

<h2>Onayınızı nasıl geri alırsınız?</h2>
<ul>
  <li>Size gönderilen iletilerdeki ret seçeneğiyle,</li>
  <li>İYS’nin internet sitesi ya da mobil uygulaması üzerinden,</li>
  <li>Bize <a href="mailto:${controller.email}">${controller.email}</a> adresinden ya da WhatsApp’tan yazarak.</li>
</ul>
<p>Ret talebiniz en geç 3 iş günü içinde işleme alınır ve ücretsizdir. Poliçenize ilişkin zorunlu bilgilendirmeler (ör. hasar dosyası, poliçe bitişi) ticari ileti sayılmaz ve onayınızdan bağımsız olarak gönderilebilir.</p>

<p>Kişisel verilerinizin işlenmesi hakkında: <a href="/kvkk">KVKK Aydınlatma Metni</a></p>

<p class="note">Son güncelleme: ${UPDATED}</p>`;
}

const LEGAL = {
  kvkk: { title: 'KVKK Aydınlatma Metni', path: '/kvkk', description: 'Kişisel verilerinizin nasıl işlendiği ve haklarınız.', body: kvkk },
  gizlilik: { title: 'Gizlilik Politikası', path: '/gizlilik-politikasi', description: 'Sitemizde gizliliğinizi nasıl koruduğumuz.', body: privacy },
  cerez: { title: 'Çerez Politikası', path: '/cerez-politikasi', description: 'Sitemizde kullanılan çerezler ve tercihlerinizi yönetme.', body: cookies },
  ticari: { title: 'Ticari Elektronik İleti Onay Metni', path: '/ticari-ileti-onayi', description: 'Kampanya ve hatırlatma mesajları için isteğe bağlı onay.', body: commercial },
};

module.exports = { LEGAL };
