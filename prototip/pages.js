'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { site, groups, products, healthProducts, otherProducts, healthCompare, faqs, photos, claimQuestions, cookieCategories, cookieTable, whatsappLink, findProduct } = require('./content');

// Yasal sayfalar: alt bilgide, çerez panelinde ve formlarda bu liste kullanılır.
const LEGAL_PAGES = [
  ['/kvkk', 'KVKK Aydınlatma Metni'],
  ['/gizlilik-politikasi', 'Gizlilik Politikası'],
  ['/cerez-politikasi', 'Çerez Politikası'],
  ['/ticari-ileti-onayi', 'Ticari Elektronik İleti Onay Metni'],
];
const LEGAL_PATHS = LEGAL_PAGES.map(([href]) => href);
const { LEGAL } = require('./yasal');

/*
 * Duyarlı fotoğraf. Dosyalar assets/img/ içinde:
 *   <ad>.webp            büyük dosya (genişliği content.js → photos.w)
 *   <ad>-<genişlik>.webp  başka boyutlar (ör. hero-aile-800.webp, hero-aile-2400.webp)
 * Yeni bir boyut eklemek için dosyayı bu adla klasöre koymak yeter, srcset kendiliğinden oluşur.
 * width/height verilir ki sayfa yüklenirken kayma olmasın. Dekoratifse alt="" kullanılır.
 */
const IMG_DIR = path.join(__dirname, '..', 'assets', 'img');
function photoSources(name, bigWidth) {
  // ponytail: her çağrıda klasörü okur (~15 fotoğraf/sayfa); site büyürse açılışta bir kez okunup önbelleğe alınır
  const files = fs.readdirSync(IMG_DIR);
  const list = [];
  for (const f of files) {
    if (f === `${name}.webp`) list.push([`/assets/img/${f}`, bigWidth]);
    else if (f.startsWith(name + '-') && /^\d+$/.test(f.slice(name.length + 1, -5)) && f.endsWith('.webp')) {
      list.push([`/assets/img/${f}`, Number(f.slice(name.length + 1, -5))]);
    }
  }
  return list.sort((a, b) => a[1] - b[1]);
}

function photo(name, { sizes = '100vw', cls = '', eager = false, decorative = false } = {}) {
  const p = photos[name];
  if (!p) return '';
  const list = photoSources(name, p.w);
  if (!list.length) return '';
  const fallback = list.find(([, w]) => w >= 800) || list[list.length - 1];
  const srcset = list.map(([src, w]) => `${src} ${w}w`).join(', ');
  return `<img class="photo photo-pos-${p.pos}${cls ? ' ' + cls : ''}" src="${fallback[0]}" srcset="${srcset}" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="${decorative ? '' : esc(p.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

/* ---------- yardımcılar ---------- */

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const ICONS = {
  car: '<path d="M4 16V12l2-5h12l2 5v4"/><path d="M3 16h18v2H3z"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/>',
  shield: '<path d="M12 3l8 3v6c0 4.8-3.4 8-8 9-4.6-1-8-4.2-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  quake: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M12.5 10l-2 3 2.5 2-2 5"/>',
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/><path d="M8 12h2l1-2 2 4 1-2h2"/>',
  medical: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',
  suitcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18"/>',
  store: '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9h16v1.5a2.7 2.7 0 0 1-5.3.7 2.7 2.7 0 0 1-5.4 0A2.7 2.7 0 0 1 4 10.5z"/><path d="M5 13v7h14v-7M10 20v-4h4v4"/>',
  boat: '<path d="M3 16h18l-2.5 4h-13z"/><path d="M12 3v13M12 4l6 9h-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  alert: '<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17.5v.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  camera: '<path d="M4 8h3l1.5-2.5h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.01"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
};

function icon(name, cls = 'icon') {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ''}</svg>`;
}

/* ---------- yerleşim ---------- */

function navLink(href, label, path) {
  const current = path === href || (href !== '/' && path.startsWith(href));
  return `<li><a href="${href}"${current ? ' aria-current="page"' : ''}>${label}</a></li>`;
}

function productMenu() {
  // Sağlık: geniş, vurgulu panel (açıklamalı). Diğer gruplar: sade sütunlar.
  const health = healthProducts
    .map(
      (p) => `<li><a class="mega-feature" href="/sigorta/${p.slug}">
        <span class="mega-feature-icon">${icon(p.icon)}</span>
        <span class="mega-feature-body">
          <span class="mega-feature-name">${esc(p.menuName || p.name)}</span>
          <span class="mega-feature-reveal"><span><span class="mega-feature-text">${esc(p.short)}</span></span></span>
        </span>
      </a></li>`
    )
    .join('');
  const others = groups
    .filter((g) => !g.featured)
    .map((g) => {
      const items = products
        .filter((p) => p.group === g.id)
        .map(
          (p) => `<li><a class="mega-item" href="/sigorta/${p.slug}">${icon(p.icon, 'icon icon-sm')}
            <span class="mega-feature-body">
              <span class="mega-item-name">${esc(p.menuName || p.name)}</span>
              <span class="mega-feature-reveal"><span><span class="mega-feature-text">${esc(p.menuShort || p.short)}</span></span></span>
            </span>
          </a></li>`
        )
        .join('');
      return `<div class="sub-group mega-col"><p class="sub-title">${esc(g.name)}</p><ul>${items}</ul></div>`;
    })
    .join('');
  return `<div class="mega-health mega-col">
      <p class="sub-title sub-title-strong">Sağlık sigortaları</p>
      <ul>${health}</ul>
      <a class="mega-compare" href="/#saglik-karsilastirma">Tamamlayıcı mı, özel mi? ${icon('arrow', 'icon icon-xs')}</a>
    </div>
    ${others}`;
}

function layout({ title, description, path = '/', body, ctaHref = '/teklif' }) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | Sigorta Teklifi Alın`;
  const productsActive = path.startsWith('/sigorta/');
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description || 'Trafik, kasko, DASK, konut, sağlık ve daha fazlası için ücretsiz sigorta teklifi alın.')}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#00008F">
<link rel="icon" href="/assets/icon/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/css/site.css">
<script src="/js/site.js" defer></script>
</head>
<body>
<a class="skip-link" href="#icerik">İçeriğe geç</a>
<div class="proto-bar" role="note">Prototip: metinler ve görseller taslaktır, yayın sürümü değildir.</div>
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/">
      <span class="brand-mark" aria-hidden="true">H</span>
      <span class="brand-text"><strong>Hande</strong> Sigorta</span>
    </a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="ana-menu">
      ${icon('menu')}<span class="sr-only">Menüyü aç</span>
    </button>
    <nav id="ana-menu" class="main-nav" aria-label="Ana menü">
      <ul class="nav-list">
        <li class="has-sub">
          <button class="sub-toggle" type="button" aria-expanded="false" aria-controls="urun-menu"${productsActive ? ' data-active="true"' : ''}>
            Ürünlerimiz ${icon('chevron', 'icon icon-xs')}
          </button>
          <div id="urun-menu" class="sub-menu">${productMenu()}</div>
        </li>
        ${navLink('/kaza-sonrasi', 'Kaza Sonrası', path)}
        ${navLink('/hakkimizda', 'Hakkımızda', path)}
        ${navLink('/iletisim', 'İletişim', path)}
      </ul>
      <div class="nav-actions">
        <a class="nav-phone" href="${site.phoneHref}">${icon('phone', 'icon icon-sm')}<span>${site.phoneDisplay}</span></a>
        <a class="btn btn-primary" href="/teklif">Teklif Al <span class="btn-badge">7/24</span></a>
      </div>
    </nav>
  </div>
</header>
<main id="icerik" tabindex="-1">
${body}
</main>
${footer()}
<a class="wa-float" href="${whatsappLink()}" target="_blank" rel="noopener">${icon('whatsapp')}<span class="sr-only">WhatsApp ile yazın</span></a>
<nav class="mobile-bar" aria-label="Hızlı iletişim">
  <a href="${site.phoneHref}">${icon('phone')}<span>Ara</span></a>
  <a href="${whatsappLink()}" target="_blank" rel="noopener">${icon('whatsapp')}<span>WhatsApp</span></a>
  <a class="mobile-bar-cta" href="${ctaHref}">${icon('arrow')}<span>Teklif Al</span></a>
</nav>
${cookiePanel(LEGAL_PATHS.includes(path))}
</body>
</html>`;
}

function footer() {
  const productLinks = products.map((p) => `<li><a href="/sigorta/${p.slug}">${esc(p.name)}</a></li>`).join('');
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div>
      <p class="footer-brand"><strong>Hande</strong> Sigorta</p>
      <p class="muted-inv">${esc(site.agencyTitle)}<br>${esc(site.axaStatement)}${site.axaStatementApproved ? '' : ' <span class="tag tag-inv">ibare AXA onayı bekliyor</span>'}<br>Levha kayıt no: ${esc(site.licenseNo)}${site.licenseNo.startsWith('[') ? ' <span class="tag tag-inv">bekleniyor</span>' : ''}</p>
    </div>
    <div>
      <p class="footer-title">Ürünlerimiz</p>
      <ul class="footer-links cols-2">${productLinks}</ul>
    </div>
    <div>
      <p class="footer-title">İletişim</p>
      <ul class="footer-contact">
        <li>${icon('phone', 'icon icon-sm')}<a href="${site.phoneHref}">${site.phoneDisplay}</a></li>
        <li>${icon('whatsapp', 'icon icon-sm')}<a href="${whatsappLink()}" target="_blank" rel="noopener">WhatsApp</a></li>
        <li>${icon('mail', 'icon icon-sm')}<a href="mailto:${site.email}">${site.email}</a></li>
        <li>${icon('pin', 'icon icon-sm')}<span>${esc(site.address)}</span></li>
        <li>${icon('clock', 'icon icon-sm')}<span>Mesai saatleri: ${esc(site.hours)}</span></li>
        <li class="footer-247">${icon('check', 'icon icon-sm')}<span><strong>7/24</strong> online teklif ve WhatsApp</span></li>
      </ul>
    </div>
  </div>
  <div class="container footer-bottom">
    <p>© ${new Date().getFullYear()} Hande Sigorta</p>
    <ul class="footer-legal">
      ${LEGAL_PAGES.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}
      <li><button class="link-btn" type="button" data-cookie-open>Çerez ayarları</button></li>
    </ul>
  </div>
</footer>`;
}

/*
 * Çerez paneli. İlk ziyarette tüm ekranı kaplar ve seçim yapılmadan site kullanılamaz
 * (arka plan "inert" olur). "Tümünü reddet" düğmesi "Tümünü kabul et" ile aynı görünür ve aynı kolaylıktadır:
 * reddetmek siteyi kullanmaya engel değildir (çerez duvarı değildir).
 * Yasal sayfalarda panel alta yerleşir ve metni okumayı engellemez.
 * JavaScript kapalıysa panel görünmez; o durumda zaten yalnızca zorunlu çerezler kullanılır (hiç çerez yazılmaz).
 */
function cookiePanel(docked) {
  const opts = cookieCategories
    .map(
      (c) => `<li class="cookie-opt">
        <label>
          <input type="checkbox" name="${c.id}" value="1"${c.required ? ' checked disabled' : ''}>
          <span><strong>${esc(c.name)}</strong>${c.required ? ' <span class="tag tag-ok">Her zaman açık</span>' : ''}${c.inUse ? '' : ' <span class="tag">Kullanılmıyor</span>'}<small>${esc(c.text)}</small></span>
        </label>
      </li>`
    )
    .join('');
  return `<div class="cookie-overlay${docked ? ' cookie-docked' : ''}" data-cookie-panel hidden>
  <div class="cookie-dialog" role="dialog" aria-modal="${docked ? 'false' : 'true'}" aria-labelledby="cerez-baslik" aria-describedby="cerez-aciklama" tabindex="-1">
    <h2 id="cerez-baslik">${icon('info', 'icon')} Çerez tercihleriniz</h2>
    <p id="cerez-aciklama">Sitemizin çalışması için yalnızca gerekli çerezleri kullanıyoruz. Diğer çerezler yalnızca izin verirseniz kullanılır. Tercihinizi istediğiniz zaman sayfanın altındaki <strong>Çerez ayarları</strong> bağlantısından değiştirebilirsiniz.</p>
    <p class="cookie-links">${LEGAL_PAGES.slice(0, 3).map(([href, label]) => `<a href="${href}">${label}</a>`).join('')}</p>
    <div id="cerez-secenekler" data-cookie-options hidden>
      <ul class="cookie-opts">${opts}</ul>
    </div>
    <div class="cookie-actions">
      <button class="btn btn-primary" type="button" data-cookie="reject">Tümünü reddet</button>
      <button class="btn btn-primary" type="button" data-cookie="customize" aria-expanded="false" aria-controls="cerez-secenekler">Tercihleri yönet</button>
      <button class="btn btn-primary" type="button" data-cookie="save" hidden>Seçimlerimi kaydet</button>
      <button class="btn btn-primary" type="button" data-cookie="accept">Tümünü kabul et</button>
    </div>
  </div>
</div>`;
}

/* ---------- teklif formu ---------- */

function fieldError(errors, name, id) {
  return errors[name] ? `<p class="field-error" id="${id}-hata">${esc(errors[name])}</p>` : `<p class="field-error" id="${id}-hata" hidden></p>`;
}

function invalidAttrs(errors, name, id) {
  return errors[name] ? ` aria-invalid="true" aria-describedby="${id}-hata"` : ` aria-describedby="${id}-hata"`;
}

function quoteForm({ id = 'tf', selected = '', errors = {}, values = {}, compact = false, source = '/', allowGeneral = false } = {}) {
  const sel = values.urun || selected;
  // Sağlık grubu listede ilk sırada
  const options = groups
    .map((g) => {
      const opts = products
        .filter((p) => p.group === g.id)
        .map((p) => `<option value="${p.slug}"${sel === p.slug ? ' selected' : ''}>${esc(p.name)}</option>`)
        .join('');
      return `<optgroup label="${esc(g.name)}">${opts}</optgroup>`;
    })
    .join('');
  const general = allowGeneral ? `<option value="genel"${sel === 'genel' ? ' selected' : ''}>Diğer / genel bilgi</option>` : '';
  const summary = Object.keys(errors).length
    ? '<div class="form-alert" role="alert">Lütfen işaretli alanları kontrol edin.</div>'
    : '';
  // Her teklif alanında önce telefon ve WhatsApp, form ondan sonra gelir.
  const p = findProduct(sel);
  const wa = whatsappLink(p ? `Merhaba, ${p.name} için teklif almak istiyorum.` : undefined);
  return `<div class="quick-contact">
  <p class="quick-contact-title">Hemen ulaşın</p>
  <div class="quick-contact-actions">
    <a class="btn btn-ghost" href="${site.phoneHref}">${icon('phone', 'icon icon-sm')}<span>Ara<small>Hafta içi 08:00 – 17:00</small></span></a>
    <a class="btn btn-ghost" href="${wa}" target="_blank" rel="noopener">${icon('whatsapp', 'icon icon-sm')}<span>WhatsApp<small>7/24 yazın</small></span></a>
  </div>
  <p class="quick-contact-or"><span>ya da formu doldurun, sizi arayalım</span></p>
</div>
<form class="quote-form" action="/api/teklif" method="post" novalidate data-quote-form>
  ${summary}
  <div class="field">
    <label for="${id}-urun">Sigorta türü</label>
    <select id="${id}-urun" name="urun" required${invalidAttrs(errors, 'urun', `${id}-urun`)}>
      <option value="">Seçiniz</option>${options}${general}
    </select>
    ${fieldError(errors, 'urun', `${id}-urun`)}
  </div>
  <div class="field">
    <label for="${id}-ad">Adınız soyadınız</label>
    <input id="${id}-ad" name="ad" type="text" autocomplete="name" maxlength="80" required value="${esc(values.ad)}"${invalidAttrs(errors, 'ad', `${id}-ad`)}>
    ${fieldError(errors, 'ad', `${id}-ad`)}
  </div>
  <div class="field">
    <label for="${id}-telefon">Cep telefonunuz</label>
    <input id="${id}-telefon" name="telefon" type="tel" inputmode="tel" autocomplete="tel" placeholder="05XX XXX XX XX" maxlength="20" required value="${esc(values.telefon)}"${invalidAttrs(errors, 'telefon', `${id}-telefon`)}>
    ${fieldError(errors, 'telefon', `${id}-telefon`)}
  </div>
  ${compact ? '' : `<div class="field">
    <label for="${id}-not">Notunuz <span class="optional">(isteğe bağlı)</span></label>
    <textarea id="${id}-not" name="not" rows="3" maxlength="500">${esc(values.not)}</textarea>
  </div>`}
  <div class="hp" aria-hidden="true">
    <label for="${id}-web">Web siteniz</label>
    <input id="${id}-web" name="web_sitesi" type="text" tabindex="-1" autocomplete="off">
  </div>
  <div class="check">
    <input id="${id}-kvkk" name="kvkk" type="checkbox" value="1" required${values.kvkk ? ' checked' : ''}${invalidAttrs(errors, 'kvkk', `${id}-kvkk`)}>
    <label for="${id}-kvkk"><a href="/kvkk" target="_blank" rel="noopener">KVKK Aydınlatma Metni</a>’ni okudum. Bilgilerimin teklif hazırlamak için işlenmesini kabul ediyorum.</label>
  </div>
  ${fieldError(errors, 'kvkk', `${id}-kvkk`)}
  <div class="check">
    <input id="${id}-pazarlama" name="pazarlama" type="checkbox" value="1"${values.pazarlama ? ' checked' : ''}>
    <label for="${id}-pazarlama"><a href="/ticari-ileti-onayi" target="_blank" rel="noopener">Ticari Elektronik İleti Onay Metni</a> kapsamında kampanya ve poliçe yenileme hatırlatmalarının bana telefon, SMS veya WhatsApp ile iletilmesine izin veriyorum. <span class="optional">(isteğe bağlı)</span></label>
  </div>
  <input type="hidden" name="kaynak" value="${esc(source)}">
  <button class="btn btn-primary btn-block btn-lg" type="submit">Ücretsiz teklif iste</button>
  <p class="form-status" role="status" aria-live="polite"></p>
</form>`;
}

/* ---------- ortak bölümler ---------- */

function healthCards() {
  return `<ul class="health-grid">${healthProducts
    .map(
      (p) => `<li class="health-card">
      <div class="card-media">${photo(p.photo, { sizes: '(max-width: 900px) 100vw, 380px', decorative: true })}</div>
      <div class="health-card-head">
        <span class="product-icon product-icon-health">${icon(p.icon)}</span>
        <h3><a href="/sigorta/${p.slug}">${esc(p.name)}</a></h3>
      </div>
      <p class="health-card-text">${esc(p.short)}</p>
      <ul class="check-list">${p.highlights.map((h) => `<li>${icon('check', 'icon icon-sm')}${esc(h)}</li>`).join('')}</ul>
      <div class="health-card-actions">
        <a class="btn btn-primary" href="/sigorta/${p.slug}">Teklif al<span class="sr-only">: ${esc(p.name)}</span></a>
        <a class="btn btn-ghost" href="/sigorta/${p.slug}/detaylar">İncele<span class="sr-only">: ${esc(p.name)}</span></a>
      </div>
    </li>`
    )
    .join('')}</ul>`;
}

function compareSection({ withHeading = true } = {}) {
  const cols = healthCompare.items.map((it) => ({ ...it, p: findProduct(it.slug) }));
  return `<section class="section section-health" id="saglik-karsilastirma" aria-labelledby="karsilastirma-baslik">
  <div class="container">
    ${withHeading ? '<p class="eyebrow">Hangisi size uygun?</p>' : ''}
    <h2 id="karsilastirma-baslik" class="section-title">Tamamlayıcı mı, özel sağlık mı?</h2>
    <p class="section-sub">İki ürün de özel hastanede tedavi imkânı sağlar, ama işleyişleri farklıdır. Kısaca:</p>
    <div class="compare">${cols
      .map(
        (c) => `<div class="compare-card">
        <h3>${icon(c.p.icon, 'icon')}${esc(c.p.name)}</h3>
        <dl>${healthCompare.rows.map((r, i) => `<div><dt>${esc(r)}</dt><dd>${esc(c.values[i])}</dd></div>`).join('')}</dl>
        <a class="btn btn-primary btn-block" href="/sigorta/${c.p.slug}">${esc(c.p.menuName || c.p.name)} teklifi al</a>
        <a class="compare-more" href="/sigorta/${c.p.slug}/detaylar">Detayları incele ${icon('arrow', 'icon icon-xs')}</a>
      </div>`
      )
      .join('')}</div>
    <p class="compare-note">Genel bilgidir. Kapsam, limit ve koşullar poliçeye göre değişir. Kararsız kaldıysanız <a href="${site.phoneHref}">bizi arayın</a> ya da <a href="${whatsappLink('Merhaba, tamamlayıcı ve özel sağlık sigortası hakkında bilgi almak istiyorum.')}" target="_blank" rel="noopener">WhatsApp’tan yazın</a>, birlikte bakalım.</p>
  </div>
</section>`;
}

function productCards(list = products) {
  return `<ul class="product-grid">${list
    .map(
      // Kartın tamamı "Teklif Al" sekmesine gider; "İncele" doğrudan "Detaylar" sekmesini açar.
      (p) => `<li><div class="product-card">
      <div class="card-media card-media-sm">${photo(p.photo, { sizes: '(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 280px', decorative: true })}</div>
      <span class="product-icon product-icon-float">${icon(p.icon)}</span>
      <h3 class="product-name"><a class="product-link" href="/sigorta/${p.slug}">${esc(p.name)}</a></h3>
      <span class="product-short">${esc(p.short)}</span>
      <span class="product-actions">
        <span class="product-cta">Teklif al ${icon('arrow', 'icon icon-xs')}</span>
        <a class="product-more" href="/sigorta/${p.slug}/detaylar">İncele<span class="sr-only">: ${esc(p.name)}</span></a>
      </span>
    </div></li>`
    )
    .join('')}</ul>`;
}

function stepsSection() {
  const steps = [
    ['Ürünü seçin', 'İhtiyacınız olan sigortayı seçin.'],
    ['Bilgilerinizi bırakın', 'Adınız ve telefonunuz yeterli.'],
    ['Teklifiniz hazırlansın', 'Sizi arayıp size uygun teklifi birlikte netleştirelim.'],
  ];
  return `<section class="section" aria-labelledby="nasil-baslik">
  <div class="container">
    <h2 id="nasil-baslik" class="section-title">Nasıl çalışır?</h2>
    <ol class="steps">${steps
      .map(([t, d], i) => `<li class="step"><span class="step-no" aria-hidden="true">${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`)
      .join('')}</ol>
  </div>
</section>`;
}

function faqSection() {
  return `<section class="section section-alt" aria-labelledby="sss-baslik">
  <div class="container narrow">
    <h2 id="sss-baslik" class="section-title">Sık sorulan sorular</h2>
    <div class="faq">${faqs
      .map(
        (f) => `<details><summary>${esc(f.q)}${icon('chevron', 'icon icon-sm')}</summary><div class="faq-body"><p>${esc(f.a)}</p>${
          f.link ? `<p><a href="${f.link.href}">${esc(f.link.text)} ${icon('arrow', 'icon icon-xs')}</a></p>` : ''
        }</div></details>`
      )
      .join('')}</div>
  </div>
</section>`;
}

/*
 * Google Haritalar: tıklayınca yüklenir (KVKK / çerez).
 * Ziyaretçi "Haritayı göster" demeden Google'a hiçbir istek gitmez; sayfa yalnızca bir önizleme gösterir.
 * API anahtarı gerekmez (basit "output=embed" yerleştirmesi). İzin vermeyen ziyaretçi için
 * "Google Haritalar'da aç" ve "Yol tarifi al" bağlantıları her zaman var.
 */
function mapWidget() {
  const q = encodeURIComponent(site.mapQuery);
  const embed = `https://www.google.com/maps?q=${q}&hl=tr&z=17&output=embed`;
  const open = `https://www.google.com/maps/search/?api=1&query=${q}`;
  const dir = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  return `<div class="map" data-map data-src="${esc(embed)}">
  <div class="map-consent" data-map-consent>
    <span class="map-pin" aria-hidden="true">${icon('pin')}</span>
    <p class="map-title">Hande Sigorta ofisi</p>
    <p class="map-address">${esc(site.address)}</p>
    <button class="btn btn-primary" type="button" data-map-load>${icon('pin', 'icon icon-sm')} Haritayı göster</button>
    <p class="map-note">Harita Google tarafından sunulur. Gösterdiğinizde Google’a bağlanılır ve Google çerez kullanabilir. <a href="/cerez-politikasi">Çerez Politikası</a></p>
  </div>
  <div class="map-links">
    <a class="btn btn-ghost" href="${open}" target="_blank" rel="noopener">${icon('arrow', 'icon icon-sm')} Google Haritalar’da aç</a>
    <a class="btn btn-ghost" href="${dir}" target="_blank" rel="noopener">${icon('pin', 'icon icon-sm')} Yol tarifi al</a>
  </div>
</div>`;
}

function badge247(cls = '') {
  return `<span class="badge-247${cls ? ' ' + cls : ''}">${icon('clock', 'icon icon-xs')} 7/24 açık</span>`;
}

function contactCta({
  title = 'Aklınıza takılan bir soru mu var?',
  text = `Teklif formu ve WhatsApp hattımız <strong>7/24 açık</strong>. Mesai saatlerinde (${esc(site.hoursInline)}) telefonla da hemen yardımcı oluyoruz.`,
  waText,
} = {}) {
  return `<section class="section">
  <div class="container">
    <div class="cta-band">
      <div>
        <h2>${title}</h2>
        <p>${text}</p>
      </div>
      <div class="cta-actions">
        <a class="btn btn-light btn-lg" href="${site.phoneHref}">${icon('phone', 'icon icon-sm')} ${site.phoneDisplay}</a>
        <a class="btn btn-outline-light btn-lg" href="${whatsappLink(waText)}" target="_blank" rel="noopener">${icon('whatsapp', 'icon icon-sm')} WhatsApp</a>
      </div>
    </div>
  </div>
</section>`;
}

function accidentBand() {
  return `<section class="section section-tight" aria-labelledby="kaza-baslik">
  <div class="container">
    <div class="accident-band">
      <span class="accident-icon">${icon('alert')}</span>
      <div>
        <h2 id="kaza-baslik">Kaza mı yaşadınız?</h2>
        <p>Sakin olun. Ne yapmanız gerektiğini adım adım anlattık. İsterseniz hemen arayın.</p>
      </div>
      <div class="accident-actions">
        <a class="btn btn-primary" href="/kaza-sonrasi">Kaza sonrası adımlar</a>
        <a class="btn btn-ghost" href="${site.phoneHref}">${icon('phone', 'icon icon-sm')} Hemen ara</a>
      </div>
    </div>
  </div>
</section>`;
}

/* ---------- sayfalar ---------- */

function home() {
  const reasons = [
    ['heart', 'Sağlıkta doğru seçim', 'Hastane ağını, limitleri ve koşulları sade bir dille anlatırız.'],
    ['check', 'Ücretsiz teklif', 'Teklif almak ücretsizdir, sizi hiçbir şeye bağlamaz.'],
    ['phone', 'Birebir ilgi', 'Sizi bir çağrı merkezi değil, acenteniz arar.'],
    ['alert', 'Hasarda yanınızdayız', 'Kaza ve hasar anında sizi yönlendiririz.'],
  ];
  const body = `
<section class="hero hero-photo">
  <div class="hero-media" aria-hidden="true">${photo('hero-aile', { sizes: '100vw', eager: true, decorative: true })}</div>
  <div class="container hero-grid">
    <div class="hero-copy">
      <div class="hero-badges"><p class="eyebrow">Önce sağlık</p>${badge247('badge-247-lg')}</div>
      <h1>Sağlık sigortanız için teklif almak artık çok kolay</h1>
      <p class="lead">Tamamlayıcı ve özel sağlık sigortasında size uygun poliçeyi birlikte seçelim. Araç, ev ve işyeri sigortalarınız için de buradayız.</p>
      <ul class="hero-health" aria-label="Sağlık sigortaları">${healthProducts
        .map((p) => `<li><a class="hero-health-link" href="/sigorta/${p.slug}">${icon(p.icon, 'icon icon-sm')}<span>${esc(p.menuName || p.name)}</span></a></li>`)
        .join('')}</ul>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="#hizli-teklif">Hemen teklif al</a>
        <a class="btn btn-ghost btn-lg" href="${whatsappLink('Merhaba, sağlık sigortası hakkında bilgi almak istiyorum.')}" target="_blank" rel="noopener">${icon('whatsapp', 'icon icon-sm')} WhatsApp’tan yaz</a>
      </div>
      <ul class="trust-list">
        <li>${icon('check', 'icon icon-sm')} <strong>7/24</strong> teklif talebi</li>
        <li>${icon('check', 'icon icon-sm')} Ücretsiz teklif</li>
        <li>${icon('check', 'icon icon-sm')} Satın alma zorunluluğu yok</li>
        <li>${icon('check', 'icon icon-sm')} Telefonda birebir destek</li>
      </ul>
    </div>
    <div class="hero-form card" id="hizli-teklif">
      <h2 class="card-title">Hızlı teklif</h2>
      <p class="card-sub">${badge247()} Formu dilediğiniz saatte doldurun, sizi arayalım.</p>
      ${quoteForm({ id: 'hf', compact: true, source: '/' })}
    </div>
  </div>
</section>

<section class="section" id="saglik" aria-labelledby="saglik-baslik">
  <div class="container">
    <h2 id="saglik-baslik" class="section-title">Sağlık sigortaları</h2>
    <p class="section-sub">Size ve ailenize uygun sağlık güvencesini birlikte bulalım.</p>
    ${healthCards()}
  </div>
</section>

${compareSection()}

<section class="section" id="urunler" aria-labelledby="urunler-baslik">
  <div class="container">
    <h2 id="urunler-baslik" class="section-title">Diğer sigortalarımız</h2>
    <p class="section-sub">Aracınız, eviniz ve işyeriniz için de birkaç dakikada teklif isteyin.</p>
    ${productCards(otherProducts)}
  </div>
</section>

${stepsSection()}
${accidentBand()}

<section class="section" aria-labelledby="neden-baslik">
  <div class="container">
    <h2 id="neden-baslik" class="section-title">Neden Hande Sigorta?</h2>
    <ul class="reasons">${reasons
      .map(([ic, t, d]) => `<li class="reason"><span class="reason-icon">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></li>`)
      .join('')}</ul>
  </div>
</section>

${faqSection()}
${contactCta()}`;
  return layout({ path: '/', body });
}

function productTabs(p, tab) {
  const tabs = [
    ['teklif', `/sigorta/${p.slug}`, 'arrow', 'Teklif Al'],
    ['detaylar', `/sigorta/${p.slug}/detaylar`, 'info', 'Detaylar'],
  ];
  return `<nav class="tabs" aria-label="${esc(p.name)} sekmeleri">
    <ul>${tabs
      .map(([id, href, ic, label]) => `<li><a class="tab" href="${href}"${tab === id ? ' aria-current="page"' : ''}>${icon(ic, 'icon icon-sm')}${label}</a></li>`)
      .join('')}</ul>
  </nav>`;
}

function productTeklif(p, { errors, values }) {
  const wa = whatsappLink(`Merhaba, ${p.name} için teklif almak istiyorum.`);
  return `<section class="section">
  <div class="container two-col product-teklif">
    <article class="prose">
      <h2>Ne işe yarar?</h2>
      <p>${esc(p.what)}</p>
      <h2>Kimler için?</h2>
      <ul class="check-list">${p.who.map((w) => `<li>${icon('check', 'icon icon-sm')}${esc(w)}</li>`).join('')}</ul>
      <h2>Teklif için hazırlayabilecekleriniz</h2>
      <p>Formda bunları istemiyoruz. Sizi aradığımızda yanınızda olması işi hızlandırır.</p>
      <ul class="check-list">${p.prepare.map((w) => `<li>${icon('check', 'icon icon-sm')}${esc(w)}</li>`).join('')}</ul>
      <a class="details-link" href="/sigorta/${p.slug}/detaylar">${icon('info', 'icon icon-sm')}<span>Neleri kapsadığını ve bilmeniz gerekenleri <strong>Detaylar</strong> sekmesinde bulabilirsiniz.</span>${icon('arrow', 'icon icon-xs')}</a>
      <div class="inline-actions">
        <a class="btn btn-ghost" href="${site.phoneHref}">${icon('phone', 'icon icon-sm')} ${site.phoneDisplay}</a>
        <a class="btn btn-ghost" href="${wa}" target="_blank" rel="noopener">${icon('whatsapp', 'icon icon-sm')} WhatsApp’tan sor</a>
      </div>
    </article>
    <aside class="card sticky-card" id="teklif" aria-labelledby="urun-teklif-baslik">
      <h2 class="card-title" id="urun-teklif-baslik">${esc(p.name)} teklifi</h2>
      <p class="card-sub">${badge247()} Ücretsizdir, sizi hiçbir şeye bağlamaz.</p>
      ${quoteForm({ id: 'uf', selected: p.slug, errors, values, compact: true, source: `/sigorta/${p.slug}` })}
    </aside>
  </div>
</section>`;
}

function productDetaylar(p) {
  const d = p.details;
  const wa = whatsappLink(`Merhaba, ${p.name} hakkında bilgi almak istiyorum.`);
  return `<section class="section">
  <div class="container two-col product-detaylar">
    <article class="details">
      <p class="details-intro">${esc(d.intro)}</p>

      <h2>Neleri kapsar?</h2>
      <ul class="cover-grid">${d.covers
        .map(([t, txt]) => `<li class="cover-item"><span class="cover-icon">${icon('check', 'icon icon-sm')}</span><div><h3>${esc(t)}</h3><p>${esc(txt)}</p></div></li>`)
        .join('')}</ul>

      <h2>Bilmeniz gerekenler</h2>
      <ul class="tip-list">${d.tips.map((t) => `<li>${icon('info', 'icon icon-sm')}<span>${esc(t)}</span></li>`).join('')}</ul>

      <h2>Sık sorulanlar</h2>
      <div class="faq faq-compact">${d.faq
        .map((f) => `<details><summary>${esc(f.q)}${icon('chevron', 'icon icon-sm')}</summary><div class="faq-body"><p>${esc(f.a)}</p></div></details>`)
        .join('')}</div>

      <p class="note">Genel bilgidir. Kapsam, limit ve koşullar poliçeye ve seçilen pakete göre değişir. Size özel kapsamı teklif sırasında açıkça anlatırız.</p>
    </article>

    <aside class="details-aside">
      <div class="card facts-card">
        <h2 class="card-title">Kısa bilgiler</h2>
        <dl class="facts">${d.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      </div>
      <div class="card cta-card">
        <h2 class="card-title">Teklif almaya hazır mısınız?</h2>
        <p class="card-sub">Formu doldurmak bir dakika sürer, sizi biz arayalım.</p>
        <a class="btn btn-primary btn-block btn-lg" href="/sigorta/${p.slug}">${esc(p.menuName || p.name)} teklifi al</a>
        <div class="cta-card-row">
          <a class="btn btn-ghost" href="${site.phoneHref}">${icon('phone', 'icon icon-sm')} Ara</a>
          <a class="btn btn-ghost" href="${wa}" target="_blank" rel="noopener">${icon('whatsapp', 'icon icon-sm')} WhatsApp</a>
        </div>
      </div>
    </aside>
  </div>
</section>`;
}

function product(p, { tab = 'teklif', errors = {}, values = {} } = {}) {
  const others = products.filter((o) => o.slug !== p.slug);
  const isHealth = p.group === 'saglik';
  const showCompare = tab === 'detaylar' && healthCompare.items.some((it) => it.slug === p.slug);
  const body = `
<section class="page-hero page-hero-tabs">
  <div class="container">
    <nav class="breadcrumb" aria-label="Sayfa konumu"><ol><li><a href="/">Ana sayfa</a></li><li><a href="${isHealth ? '/#saglik' : '/#urunler'}">${isHealth ? 'Sağlık sigortaları' : 'Ürünlerimiz'}</a></li><li aria-current="page">${esc(p.name)}</li></ol></nav>
    <div class="page-hero-split">
    <div class="page-hero-row">
      <span class="product-icon product-icon-lg">${icon(p.icon)}</span>
      <div>
        ${isHealth ? '<p class="eyebrow eyebrow-sm">Sağlık</p>' : ''}
        <h1>${esc(p.name)}</h1>
        <p class="lead">${esc(p.short)}</p>
      </div>
    </div>
    <div class="page-hero-photo">${photo(p.photo, { sizes: '(max-width: 900px) 100vw, 460px', eager: true })}</div>
    </div>
    ${productTabs(p, tab)}
  </div>
</section>

${tab === 'detaylar' ? productDetaylar(p) : productTeklif(p, { errors, values })}
${showCompare ? compareSection({ withHeading: false }) : ''}
${!isHealth ? `<section class="section section-tight"><div class="container">
  <a class="health-teaser" href="/#saglik">${icon('heart')}<span><strong>Sağlık sigortanızı da birlikte planlayalım.</strong> Tamamlayıcı ve özel sağlık sigortası seçeneklerini inceleyin.</span>${icon('arrow', 'icon icon-sm')}</a>
</div></section>` : ''}

<section class="section section-alt" aria-labelledby="diger-baslik">
  <div class="container">
    <h2 id="diger-baslik" class="section-title section-title-sm">Diğer ürünlerimiz</h2>
    <ul class="chip-list">${others
      .map((o) => `<li><a class="chip" href="/sigorta/${o.slug}${tab === 'detaylar' ? '/detaylar' : ''}">${icon(o.icon, 'icon icon-sm')}${esc(o.name)}</a></li>`)
      .join('')}</ul>
  </div>
</section>`;
  const isDetails = tab === 'detaylar';
  return layout({
    title: isDetails ? `${p.name}: Detaylar` : `${p.name} Teklifi`,
    description: isDetails ? `${p.name} neleri kapsar, bilmeniz gerekenler ve sık sorulanlar.` : `${p.name}: ${p.short} Ücretsiz teklif alın.`,
    path: `/sigorta/${p.slug}`,
    body,
    ctaHref: isDetails ? `/sigorta/${p.slug}` : '#teklif',
  });
}

function quote({ urun = '', errors = {}, values = {} } = {}) {
  const selected = findProduct(urun) ? urun : '';
  const body = `
<section class="page-hero">
  <div class="container">
    <h1>Ücretsiz teklif alın</h1>
    <p class="lead">Formu <strong>7/24</strong> doldurabilirsiniz. Mesai saatlerinde (${esc(site.hoursInline)}) sizi en kısa sürede arıyoruz. Mesai dışında gelen talepleriniz de kaydedilir, size mutlaka dönülür.</p>
  </div>
</section>
<section class="section">
  <div class="container two-col">
    <div class="card">
      ${quoteForm({ id: 'tf', selected, errors, values, source: '/teklif', allowGeneral: true })}
    </div>
    <aside class="prose">
      <h2>Formu gönderdikten sonra</h2>
      <ol class="mini-steps">
        <li>Talebiniz bize ulaşır.</li>
        <li>Sizi arayıp birkaç bilgiyi birlikte tamamlarız.</li>
        <li>Size uygun teklifi iletiriz. Karar tamamen sizindir.</li>
      </ol>
    </aside>
  </div>
</section>`;
  return layout({ title: 'Teklif Al', path: '/teklif', body });
}

function thanks({ hasar = null } = {}) {
  const claimId = hasar && /^H-\d{8}-[0-9A-F]{6}$/.test(hasar) ? hasar : null;
  const body = `
<section class="section">
  <div class="container narrow center">
    <span class="success-icon">${icon('check')}</span>
    <h1>${claimId ? 'Hasar bildiriminiz bize ulaştı' : 'Talebiniz bize ulaştı'}</h1>
    <p class="lead">${claimId ? `Dosya numaranız: <strong>${claimId}</strong>. Fotoğraflarınızı inceleyip sizi en kısa sürede arayacağız.` : 'Teşekkür ederiz. Sizi en kısa sürede arayacağız.'}</p>
    <p class="muted">Mesai saatlerimiz ${esc(site.hoursInline)}. Mesai dışında ya da hafta sonu gönderdiyseniz mesai saatlerinde arayacağız.</p>
    <div class="inline-actions center">
      <a class="btn btn-primary" href="/">Ana sayfaya dön</a>
      <a class="btn btn-ghost" href="${whatsappLink()}" target="_blank" rel="noopener">${icon('whatsapp', 'icon icon-sm')} WhatsApp’tan yaz</a>
    </div>
  </div>
</section>`;
  return layout({ title: 'Teşekkürler', path: '/tesekkurler', body });
}

/*
 * Hasar bildirimi formu: fotoğraf yükleme.
 * - "Kamerayla çek": <input capture="environment"> → iOS Safari ve Android Chrome'da doğrudan arka kamerayı açar.
 *   (capture varken tarayıcılar çoklu seçimi yok sayar; bu yüzden her dokunuşta bir fotoğraf eklenir, liste birikir.)
 * - "Galeriden seç": capture yok, multiple var → çekilmiş fotoğraflardan birden fazla seçilebilir.
 * JavaScript fotoğrafları küçültür (en uzun kenar 1600 px, JPEG) ve ilerleme çubuğuyla yükler.
 * JavaScript kapalıysa form normal multipart gönderimle de çalışır.
 */
function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Radyo düğmeli soru grubu (fieldset + legend: ekran okuyucular soruyu seçeneklerle birlikte okur)
function choiceGroup(name, legend, { required = false, optional = false, hint = '' } = {}) {
  const id = `hasar-${name}`;
  const opts = claimQuestions[name]
    .map(([v, label], i) => `<label class="choice-option"><input type="radio" name="${name}" value="${v}"${required && i === 0 ? ' required' : ''}><span>${esc(label)}</span></label>`)
    .join('');
  return `<fieldset class="choice" id="${id}" aria-describedby="${id}-hata">
    <legend>${esc(legend)}${optional ? ' <span class="optional">(isteğe bağlı)</span>' : ''}</legend>
    ${hint ? `<p class="choice-hint">${hint}</p>` : ''}
    <div class="choice-options">${opts}</div>
    <p class="field-error" id="${id}-hata" hidden></p>
  </fieldset>`;
}

function claimForm() {
  return `<form class="claim-form" id="hasar-formu" action="/api/hasar" method="post" enctype="multipart/form-data" novalidate data-claim-form>
  <div class="photo-picker">
    <p class="photo-picker-title" id="foto-baslik">Kaza fotoğrafları <span class="optional">(en az 1, en fazla 10)</span></p>
    <div class="photo-buttons" role="group" aria-labelledby="foto-baslik">
      <label class="btn btn-primary btn-lg photo-btn photo-btn-camera">
        ${icon('camera', 'icon icon-sm')} <span>Kamerayla çek</span>
        <input class="sr-only" type="file" name="fotograf" accept="image/*" capture="environment" data-photo-input>
      </label>
      <label class="btn btn-ghost btn-lg photo-btn photo-btn-gallery">
        ${icon('upload', 'icon icon-sm')} <span data-gallery-label>Galeriden seç</span>
        <input class="sr-only" type="file" name="fotograf" accept="image/*" multiple data-photo-input>
      </label>
    </div>
    <ul class="photo-thumbs" data-photo-list aria-live="polite"></ul>
    <p class="photo-count" data-photo-count>Henüz fotoğraf eklenmedi.</p>
    <p class="field-error" id="hasar-fotograf-hata" hidden></p>
  </div>
  <h3 class="claim-form-title">Kaza bilgileri</h3>
  <div class="field-row">
    <div class="field">
      <label for="hasar-tarih">Kaza tarihi</label>
      <input id="hasar-tarih" name="tarih" type="date" max="${todayIso()}" required aria-describedby="hasar-tarih-hata">
      <p class="field-error" id="hasar-tarih-hata" hidden></p>
    </div>
    <div class="field">
      <label for="hasar-saat">Yaklaşık saati <span class="optional">(isteğe bağlı)</span></label>
      <input id="hasar-saat" name="saat" type="time">
    </div>
  </div>
  <div class="field">
    <label for="hasar-yer">Kaza yeri <span class="optional">(il, ilçe ya da cadde)</span></label>
    <input id="hasar-yer" name="yer" type="text" maxlength="120" autocomplete="off" placeholder="Örn. Şişli, Büyükdere Cad.">
  </div>
  ${choiceGroup('tur', 'Kaza nasıl gerçekleşti?', { required: true })}
  ${choiceGroup('yarali', 'Kazada yaralanan var mı?', { required: true, hint: 'Yaralı varsa önce <a href="tel:112">112</a>’yi arayın. Bu formu sonra da gönderebilirsiniz.' })}
  ${choiceGroup('tutanak', 'Tutanak durumu', { optional: true })}
  ${choiceGroup('police', 'Hangi sigortanızdan işlem istiyorsunuz?', { optional: true })}
  ${choiceGroup('arac', 'Aracınız şu an', { optional: true })}
  <div class="field">
    <label for="hasar-aciklama">Kaza nasıl oldu? <span class="optional">(isteğe bağlı, kısaca)</span></label>
    <textarea id="hasar-aciklama" name="aciklama" rows="3" maxlength="1000" placeholder="Örn. Kırmızı ışıkta beklerken arkadan çarpıldım."></textarea>
  </div>
  <div class="field">
    <label for="hasar-plaka">Aracınızın plakası <span class="optional">(isteğe bağlı)</span></label>
    <input id="hasar-plaka" name="plaka" type="text" autocapitalize="characters" autocomplete="off" maxlength="12" placeholder="34 ABC 123">
  </div>
  <h3 class="claim-form-title">Size ulaşabilmemiz için</h3>
  <div class="field-row">
    <div class="field">
      <label for="hasar-ad">Adınız soyadınız</label>
      <input id="hasar-ad" name="ad" type="text" autocomplete="name" maxlength="80" required aria-describedby="hasar-ad-hata">
      <p class="field-error" id="hasar-ad-hata" hidden></p>
    </div>
    <div class="field">
      <label for="hasar-telefon">Cep telefonunuz</label>
      <input id="hasar-telefon" name="telefon" type="tel" inputmode="tel" autocomplete="tel" placeholder="05XX XXX XX XX" maxlength="20" required aria-describedby="hasar-telefon-hata">
      <p class="field-error" id="hasar-telefon-hata" hidden></p>
    </div>
  </div>
  <div class="hp" aria-hidden="true"><label for="hasar-web">Web siteniz</label><input id="hasar-web" name="web_sitesi" type="text" tabindex="-1" autocomplete="off"></div>
  <div class="check">
    <input id="hasar-kvkk" name="kvkk" type="checkbox" value="1" required aria-describedby="hasar-kvkk-hata">
    <label for="hasar-kvkk"><a href="/kvkk" target="_blank" rel="noopener">KVKK Aydınlatma Metni</a>’ni okudum. Fotoğraflar ve bilgilerimin hasar işlemleri için işlenmesini kabul ediyorum.</label>
  </div>
  <p class="field-error" id="hasar-kvkk-hata" hidden></p>
  <div class="upload-progress" data-upload-progress hidden>
    <div class="upload-bar"><span data-upload-bar></span></div>
    <p data-upload-text>Yükleniyor…</p>
  </div>
  <button class="btn btn-primary btn-block btn-lg" type="submit">${icon('upload', 'icon icon-sm')} Hasar bildirimini gönder</button>
  <p class="form-status" role="status" aria-live="polite" data-claim-status></p>
</form>
<div class="claim-success" data-claim-success hidden tabindex="-1">
  <span class="success-icon">${icon('check')}</span>
  <h3>Hasar bildiriminiz bize ulaştı</h3>
  <p>Dosya numaranız: <strong data-claim-id></strong></p>
  <p>Fotoğraflarınızı inceleyip sizi en kısa sürede arayacağız.</p>
</div>`;
}

/*
 * Kaza sonrası sayfası. Sıra, kaynak araştırmasına göre (2026-11-28, bkz. docs/proje/09-hasar-kaza-sonrasi.md):
 * güvenlik / yaralı kontrolü → ARACI OYNATMADAN fotoğraf → gerekirse kenara çek → bilgi al → tutanak → 5 iş günü içinde bildir.
 */
function accident() {
  const waHasar = whatsappLink('Merhaba, kaza / hasar bildirimi yapmak istiyorum. Fotoğrafları gönderiyorum.');
  const photos = [
    'Araçların kaza anındaki konumu, 4 farklı açıdan genel görünüm',
    'İki aracın plakası',
    'Hasar gören bölgeler, yakından',
    'Yol çizgileri, trafik işaretleri ve varsa fren izleri',
    'Karşı tarafın ehliyeti, ruhsatı ve sigorta poliçesi',
  ];
  const info = ['Ad soyad ve telefon', 'Plaka, araç marka ve modeli', 'Trafik sigortası şirketi ve poliçe numarası', 'Varsa tanıkların iletişim bilgisi'];
  const callPolice = [
    'Yaralanma ya da ölüm varsa',
    'Taraflar kusur konusunda anlaşamıyorsa',
    'Alkol, uyuşturucu ya da ehliyetsiz sürücü şüphesi varsa',
    'Karşı tarafın trafik sigortası yoksa',
    'Kamu malına zarar verildiyse',
    'Tek taraflı kazalarda (direğe, bariyere çarpma vb.)',
  ];
  const digital = [
    'Kazaya yalnızca 2 araç karışmış olmalı',
    'Yaralanma ya da ölüm olmamalı',
    'Alkol veya uyuşturucu kullanımı olmamalı',
    'Kamu malına ya da üçüncü kişilere zarar verilmemiş olmalı',
    'İki aracın da trafik sigortası olmalı',
    'Sürücülerin araca uygun ehliyeti olmalı',
    'Telefonda konum açık, e-Devlet’te iki aşamalı doğrulama aktif olmalı',
  ];

  const steps = [
    {
      t: 'Durun ve güvenliği kontrol edin',
      d: 'Dörtlüleri yakın. Siz ve diğer kişiler yaralı mı, kontrol edin.',
      extra: `<p class="step-alert">${icon('alert', 'icon icon-sm')}<span><strong>Yaralı varsa:</strong> hemen <a href="tel:112">112</a>’yi arayın. Araçlara dokunmayın, yerinden oynatmayın ve yetkilileri bekleyin.</span></p>`,
    },
    {
      t: 'Aracı oynatmadan fotoğraf çekin',
      d: 'Yalnızca maddi hasar varsa, araçlar <strong>yerinden oynatılmadan önce</strong> telefonunuzla fotoğraf çekin. Araç kenara çekildikten sonra kaza anındaki konum kanıtlanamaz, kusur oranına itiraz zorlaşır.',
      extra: `<ul class="photo-list">${photos.map((p) => `<li>${icon('camera', 'icon icon-sm')}<span>${p}</span></li>`).join('')}</ul>
        <p class="step-tip">İpucu: Kısa bir video da çekin. Çevreyi tek seferde gösterir.</p>
        <a class="btn btn-ghost" href="#hasar-bildir">${icon('camera', 'icon icon-sm')} Fotoğrafları buradan çekip gönderin</a>`,
    },
    {
      t: 'Trafiği engelliyorsa aracı kenara çekin',
      d: 'Fotoğrafları çektikten sonra, araçlar trafiği engelliyorsa güvenli bir yere çekin. Reflektörü (üçgen) aracın yaklaşık 30 metre gerisine koyun ve yol kenarında güvenli bir yerde bekleyin.',
    },
    {
      t: 'Karşı tarafın bilgilerini alın',
      d: 'Tartışmaya girmeden şu bilgileri not alın ya da fotoğraflayın:',
      extra: `<ul class="check-list">${info.map((i) => `<li>${icon('check', 'icon icon-sm')}${i}</li>`).join('')}</ul>`,
    },
    {
      t: 'Tutanak düzenleyin ya da 112’yi arayın',
      d: 'Yalnızca maddi hasar varsa ve taraflar anlaşıyorsa birlikte <strong>anlaşmalı kaza tespit tutanağı</strong> doldurun. Kâğıt tutanakta iki tarafın da imzası olmalı. Aşağıdaki durumlardan biri varsa tutanak yerine 112 üzerinden polis ya da jandarma çağırın:',
      extra: `<ul class="police-list">${callPolice.map((c) => `<li>${icon('alert', 'icon icon-sm')}${c}</li>`).join('')}</ul>`,
    },
    {
      t: 'En geç 5 iş günü içinde bize bildirin',
      d: 'Tutanağı ve fotoğrafları WhatsApp’tan gönderin ya da hasar hattımızı arayın. Hasar dosyasını sizin için birlikte açalım. Bildirim süresi poliçe şartlarına göre değişebilir, ne kadar erken o kadar iyi.',
      extra: `<div class="inline-actions"><a class="btn btn-primary" href="#hasar-bildir">${icon('upload', 'icon icon-sm')} Hasar bildirimi gönder</a><a class="btn btn-ghost" href="${waHasar}" target="_blank" rel="noopener">${icon('whatsapp', 'icon icon-sm')} WhatsApp</a><a class="btn btn-ghost" href="${site.phoneHref}">${icon('phone', 'icon icon-sm')} ${site.phoneDisplay}</a></div>`,
    },
  ];

  const body = `
<section class="page-hero">
  <div class="container narrow">
    <a class="emergency-bar" href="tel:112">${icon('alert', 'icon icon-sm')}<span><strong>Yaralı varsa</strong> hemen 112’yi arayın</span><span class="emergency-call">${icon('phone', 'icon icon-sm')} 112</span></a>
    <h1>Kaza sonrası ne yapmalı?</h1>
    <p class="lead">Sakin olun. Adımları sırayla izleyin, takıldığınız yerde bizi arayın.</p>
    <div class="inline-actions">
      <a class="btn btn-primary btn-lg" href="${site.phoneHref}">${icon('phone', 'icon icon-sm')} Hasar hattı: ${site.phoneDisplay}</a>
      <a class="btn btn-ghost btn-lg" href="${waHasar}" target="_blank" rel="noopener">${icon('whatsapp', 'icon icon-sm')} WhatsApp</a>
    </div>
    <div class="page-hero-banner">${photo('kaza', { sizes: '(max-width: 820px) 100vw, 780px', eager: true })}</div>
  </div>
</section>

<section class="section section-tight">
  <div class="container narrow">
    <h2 class="sr-only">Önce durumu belirleyin</h2>
    <div class="triage">
      <div class="triage-card triage-urgent">
        <span class="triage-icon">${icon('alert')}</span>
        <div>
          <h3>Yaralı var</h3>
          <p>Hemen <strong>112</strong>’yi arayın. Araçları yerinden oynatmayın, yetkilileri bekleyin.</p>
          <a class="btn btn-danger" href="tel:112">${icon('phone', 'icon icon-sm')} 112’yi ara</a>
        </div>
      </div>
      <div class="triage-card">
        <span class="triage-icon">${icon('camera')}</span>
        <div>
          <h3>Yalnızca maddi hasar</h3>
          <p>Aracı oynatmadan <strong>önce fotoğraf çekin</strong>, ardından aşağıdaki adımları izleyin.</p>
          <div class="inline-actions"><a class="btn btn-primary" href="#hasar-bildir">${icon('camera', 'icon icon-sm')} Fotoğraf çek ve gönder</a><a class="btn btn-ghost" href="#adimlar">Adımlar ${icon('arrow', 'icon icon-xs')}</a></div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="adimlar" aria-labelledby="adimlar-baslik">
  <div class="container narrow">
    <h2 id="adimlar-baslik" class="section-title">Adım adım</h2>
    <ol class="steps steps-vertical accident-steps">${steps
      .map((s, i) => `<li class="step"><span class="step-no" aria-hidden="true">${i + 1}</span><div><h3>${s.t}</h3><p>${s.d}</p>${s.extra || ''}</div></li>`)
      .join('')}</ol>

    <div class="card info-card">
      <h2>${icon('phone', 'icon')} Dijital kaza tutanağı</h2>
      <p>Anlaşmalı tutanağı kâğıt yerine telefondan, <strong>e-Devlet Kapısı mobil uygulamasındaki kaza tutanağı hizmetiyle</strong> doldurabilirsiniz. Tutanak doğrudan SBM kayıtlarına ve sigorta şirketlerine iletilir. Kullanabilmek için:</p>
      <ul class="check-list">${digital.map((d) => `<li>${icon('check', 'icon icon-sm')}${d}</li>`).join('')}</ul>
      <p class="note">Bu şartlardan biri sağlanmıyorsa kâğıt tutanak doldurun ya da 112’yi arayın. Zincirleme kazalarda (3 veya daha fazla araç) dijital tutanak kullanılamaz. Şartlar 2024 tarihli resmî duyuruya dayanır, yayından önce güncel hâli kontrol edilecek.</p>
      <p class="tag tag-warn">Doğrudan bağlantı, resmî adres teyit edilince eklenecek</p>
    </div>
  </div>
</section>

<section class="section section-alt" id="hasar-bildir" aria-labelledby="hasar-baslik">
  <div class="container narrow">
    <h2 id="hasar-baslik" class="section-title">Hasar bildirimi gönderin</h2>
    <p class="section-sub">${badge247()} Telefonunuzun kamerasıyla fotoğrafları çekin ya da galeriden seçin. Formu dilediğiniz saatte gönderin, dosyanızı biz açalım.</p>
    <div class="card claim-card">${claimForm()}</div>
  </div>
</section>
${contactCta({
  title: 'Kazadan sonra hangi adımı atacağınızdan emin değil misiniz?',
  text: `Tutanak, fotoğraf, çekici ya da evrak konusunda takıldığınız her adımda bize sorun. Hasar bildirimi ve WhatsApp hattımız <strong>7/24 açık</strong>, mesai saatlerinde (${esc(site.hoursInline)}) telefonla da yanınızdayız.`,
  waText: 'Merhaba, kaza / hasar süreciyle ilgili bir sorum var.',
})}`;
  return layout({ title: 'Kaza Sonrası', description: 'Trafik kazası sonrası adım adım ne yapmalı: güvenlik, fotoğraf, tutanak ve hasar bildirimi.', path: '/kaza-sonrasi', body });
}

/*
 * Hakkımızda. Kaynak: eski sitedeki "Şirketimiz" sayfası (handesigorta.com.tr/sirketimiz.html), 2026-11-28.
 * Bilgiler oradan alındı, metin yeniden yazıldı. Eski sayfadaki "Generali" ibaresi bilerek ALINMADI
 * (site sahibi yalnızca AXA ile çalıştıklarını söyledi). Slogan firmanın kendi sloganıdır.
 */
function about() {
  const since = 1994;
  const axaSince = 2001;
  const years = new Date().getFullYear() - since;
  const stats = [
    [String(since), 'Kuruluş yılı'],
    [`${Math.floor(years / 5) * 5}+ yıl`, 'Sektör deneyimi'],
    [String(axaSince), 'Yılından beri AXA Sigorta yetkili acentesi'],
    ['Aile', 'şirketi'],
  ];
  const ways = [
    ['heart', 'Önce sizi dinleriz', 'Ailenizin, aracınızın, evinizin ya da işyerinizin risklerini birlikte değerlendiririz.'],
    ['shield', 'Size uygun poliçeyi hazırlarız', 'İhtiyacınıza en uygun ve ekonomik poliçeyi, sade bir dille anlatarak hazırlarız.'],
    ['alert', 'Hasarda yanınızdayız', 'İşimiz poliçe satmakla bitmez. Hasar anında süreci en az formaliteyle sizin için takip ederiz.'],
  ];
  const body = `
<section class="page-hero">
  <div class="container">
    <p class="eyebrow eyebrow-sm">${since}’ten beri</p>
    <h1>Hakkımızda</h1>
    <p class="lead">Hande Sigorta, ${since} yılında kurulmuş bir aile şirketidir. ${axaSince} yılından bu yana AXA Sigorta yetkili acentesi olarak ailelerin ve işletmelerin değerlerini koruyoruz.</p>
  </div>
</section>

<section class="section section-tight">
  <div class="container">
    <ul class="stats">${stats.map(([v, l]) => `<li><strong>${esc(v)}</strong><span>${esc(l)}</span></li>`).join('')}</ul>
  </div>
</section>

<section class="section">
  <div class="container two-col about-story">
    <div class="prose">
      <h2>Bir aile şirketi</h2>
      <p>Hande Sigorta Aracılık Hizmetleri Ltd. Şti. bir aile şirketidir. Müşterilerimizi de ailemizin bir parçası olarak görürüz. İlişkimizi yalnızca ticari bir anlayışla değil, dost ve arkadaş samimiyetiyle kurarız.</p>
      <p>AXA Sigorta yetkili acentesi olarak sizinle sigorta şirketi arasında bir köprü görevi görürüz. Tamamlayıcı ve özel sağlık sigortasından kaskoya, konuttan işyerine kadar ihtiyacınız olan güvenceyi birlikte seçeriz.</p>
      <p>Bizim için sigorta, poliçe imzalandığında bitmez. Asıl önemli olan, bir hasar yaşadığınızda yanınızda olmak ve süreci en az formaliteyle sonuçlandırmaktır.</p>
      <p class="tag tag-warn">AXA adının kullanım biçimi AXA’nın onayını bekliyor</p>
    </div>
    <figure class="about-photo">${photo('hakkimizda', { sizes: '(max-width: 900px) 100vw, 480px' })}<figcaption>Temsilî fotoğraf. Gerçek ofis ve ekip fotoğraflarıyla değiştirilecek.</figcaption></figure>
  </div>
</section>

<section class="section section-tight">
  <div class="container narrow">
    <figure class="motto">
      <blockquote><p>Siz, çalışarak var ettiğiniz değerleri yükseltmek; biz bu değerleri korumak için varız.</p></blockquote>
      <figcaption>Misyonumuz</figcaption>
    </figure>
  </div>
</section>

<section class="section" aria-labelledby="nasil-calisiriz">
  <div class="container">
    <h2 id="nasil-calisiriz" class="section-title">Nasıl çalışırız?</h2>
    <ul class="reasons reasons-3">${ways
      .map(([ic, t, d]) => `<li class="reason"><span class="reason-icon">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></li>`)
      .join('')}</ul>
  </div>
</section>

<section class="section section-alt" aria-labelledby="ziyaret-baslik">
  <div class="container visit">
    <div class="visit-info">
      <h2 id="ziyaret-baslik">Bizi ziyaret edin</h2>
      <p>Ofisimiz İstanbul Zincirlikuyu’da. Bir çay içmeye, sigortalarınızı yüz yüze konuşmaya bekleriz.</p>
      <ul class="footer-contact visit-list">
        <li>${icon('pin', 'icon icon-sm')}<span>${esc(site.address)}</span></li>
        <li>${icon('clock', 'icon icon-sm')}<span>Mesai saatleri: ${esc(site.hours)}</span></li>
        <li>${icon('phone', 'icon icon-sm')}<a href="${site.phoneHref}">${site.phoneDisplay}</a></li>
        <li>${icon('check', 'icon icon-sm')}<span><strong>7/24</strong> online teklif ve WhatsApp</span></li>
      </ul>
    </div>
    ${mapWidget()}
  </div>
</section>
${contactCta()}`;
  return layout({
    title: 'Hakkımızda',
    description: `Hande Sigorta: ${since}’ten beri hizmet veren aile şirketi, ${axaSince}’den bu yana AXA Sigorta yetkili acentesi.`,
    path: '/hakkimizda',
    body,
  });
}

function contact({ errors = {}, values = {} } = {}) {
  const body = `
<section class="page-hero">
  <div class="container">
    <div class="page-hero-split">
      <div><h1>İletişim</h1>
      ${badge247('badge-247-lg')}
      <p class="lead">Teklif formu ve WhatsApp hattımız <strong>7/24 açık</strong>. Dilediğiniz saatte yazın, size dönelim. Telefonla mesai saatlerinde (${esc(site.hoursInline)}) ulaşabilirsiniz.</p></div>
      <div class="page-hero-photo">${photo('iletisim', { sizes: '(max-width: 900px) 100vw, 460px', eager: true })}</div>
    </div>
  </div>
</section>
<section class="section">
  <div class="container two-col">
    <div>
      <ul class="contact-cards">
        <li><a class="contact-card" href="${site.phoneHref}">${icon('phone')}<span><strong>Telefon</strong>${site.phoneDisplay}</span></a></li>
        <li><a class="contact-card" href="${whatsappLink()}" target="_blank" rel="noopener">${icon('whatsapp')}<span><strong>WhatsApp</strong>Hemen yazın</span></a></li>
        <li><a class="contact-card" href="mailto:${site.email}">${icon('mail')}<span><strong>E-posta</strong>${site.email}</span></a></li>
        <li><div class="contact-card">${icon('pin')}<span><strong>Adres</strong>${esc(site.address)}</span></div></li>
        <li><div class="contact-card">${icon('clock')}<span><strong>Mesai saatleri</strong>${esc(site.hours)}</span></div></li>
        <li class="contact-card-wide"><a class="contact-card contact-card-247" href="/teklif">${icon('check')}<span><strong>7/24 açık</strong>Online teklif formu, WhatsApp ve hasar bildirimi her saat açık.</span></a></li>
      </ul>
      ${mapWidget()}
    </div>
    <div class="card">
      <h2 class="card-title">Bize yazın</h2>
      ${quoteForm({ id: 'if', errors, values, source: '/iletisim', allowGeneral: true })}
    </div>
  </div>
</section>`;
  return layout({ title: 'İletişim', path: '/iletisim', body });
}

function legal(kind) {
  const { title, path, description, body: text } = LEGAL[kind];
  const body = `
<section class="page-hero"><div class="container narrow">
  <nav class="breadcrumb" aria-label="Sayfa konumu"><ol><li><a href="/">Ana sayfa</a></li><li aria-current="page">${title}</li></ol></nav>
  <h1>${title}</h1>
</div></section>
<section class="section"><div class="container narrow">
  <nav class="legal-nav" aria-label="Yasal metinler"><ul>${LEGAL_PAGES.map(([href, label]) => `<li><a href="${href}"${href === path ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul></nav>
  <article class="prose legal">${text()}</article>
</div></section>`;
  return layout({ title, description, path, body });
}

function notFound() {
  const body = `
<section class="section"><div class="container narrow center">
  <h1>Sayfa bulunamadı</h1>
  <p class="lead">Aradığınız sayfa taşınmış ya da kaldırılmış olabilir.</p>
  <div class="inline-actions center"><a class="btn btn-primary" href="/">Ana sayfa</a><a class="btn btn-ghost" href="/#urunler">Ürünlerimiz</a></div>
</div></section>`;
  return layout({ title: 'Sayfa bulunamadı', path: '/404', body });
}

/* ---------- yerel kayıt görüntüleyici (yalnızca prototip) ---------- */

function adminBar(user) {
  return `<form class="inline-actions" action="/yonetim/cikis" method="post"><span class="muted">Giriş yapan: ${esc(user)}</span> <button class="btn btn-ghost" type="submit">Çıkış yap</button></form>`;
}

// GEÇİCİ giriş (karar #44): hesaplar prototip/hesaplar.json içinde düz metin durur.
function adminLogin({ error = '', eposta = '' } = {}) {
  const body = `
<section class="section"><div class="container narrow"><div class="card">
  <h1>Yönetim girişi <span class="tag tag-warn">yalnızca prototip</span></h1>
  <form class="quote-form" action="/yonetim/giris" method="post">
    ${error ? `<div class="form-alert" role="alert">${esc(error)}</div>` : ''}
    <div class="field">
      <label for="giris-eposta">E-posta</label>
      <input id="giris-eposta" name="eposta" type="email" autocomplete="username" maxlength="120" required value="${esc(eposta)}">
    </div>
    <div class="field">
      <label for="giris-sifre">Şifre</label>
      <input id="giris-sifre" name="sifre" type="password" autocomplete="current-password" maxlength="200" required>
    </div>
    <button class="btn btn-primary btn-block btn-lg" type="submit">Giriş yap</button>
  </form>
</div></div></section>`;
  return layout({ title: error ? 'Hata: Yönetim girişi' : 'Yönetim girişi', path: '/yonetim', body });
}

function leadsAdmin(leads, { onlyConsent, user = '' }) {
  const productName = (slug) => (findProduct(slug) || { name: slug === 'genel' ? 'Genel' : slug }).name;
  const rows = leads
    .map(
      (l) => `<tr><td>${esc(new Date(l.tarih).toLocaleString('tr-TR'))}</td><td>${esc(l.ad)}</td><td>${esc(l.telefon)}</td><td>${esc(productName(l.urun))}</td><td>${l.pazarlamaOnay ? '<span class="tag tag-ok">Var</span>' : '<span class="tag">Yok</span>'}</td><td>${esc(l.kaynak)}</td><td>${esc(l.not)}</td></tr>`
    )
    .join('');
  const body = `
<section class="section"><div class="container">
  ${adminBar(user)}
  <h1>Teklif talepleri <span class="tag tag-warn">yalnızca prototip</span></h1>
  <p class="muted">Yayın sürümünde bu liste WordPress içinde Flamingo ile tutulacak. Buradaki kayıtlar <code>prototip/veri/teklifler.jsonl</code> dosyasındadır.</p>
  <div class="inline-actions">
    <a class="btn ${onlyConsent ? 'btn-ghost' : 'btn-primary'}" href="/yonetim/teklifler">Tümü</a>
    <a class="btn ${onlyConsent ? 'btn-primary' : 'btn-ghost'}" href="/yonetim/teklifler?onayli=1">Yalnızca pazarlama izni olanlar</a>
    <a class="btn btn-ghost" href="/yonetim/teklifler.csv${onlyConsent ? '?onayli=1' : ''}">CSV indir</a>
    <a class="btn btn-ghost" href="/yonetim/hasar">Hasar bildirimleri</a>
  </div>
  <div class="table-wrap"><table class="data-table">
    <caption class="sr-only">Teklif talepleri</caption>
    <thead><tr><th scope="col">Tarih</th><th scope="col">Ad</th><th scope="col">Telefon</th><th scope="col">Ürün</th><th scope="col">Pazarlama izni</th><th scope="col">Kaynak</th><th scope="col">Not</th></tr></thead>
    <tbody>${rows || '<tr><td colspan="7">Henüz kayıt yok.</td></tr>'}</tbody>
  </table></div>
</div></section>`;
  return layout({ title: 'Teklif talepleri', path: '/yonetim', body });
}

function claimsAdmin(claims, { user = '' } = {}) {
  const rows = claims
    .map(
      (c) => `<article class="card claim-admin">
      <header><h2>${esc(c.id)}</h2><p class="muted">${esc(new Date(c.tarih).toLocaleString('tr-TR'))}</p></header>
      <p><strong>${esc(c.ad)}</strong> · ${esc(c.telefon)}${c.plaka ? ` · ${esc(c.plaka)}` : ''}</p>
      ${c.kaza ? `<dl class="facts">${[
        ['Kaza tarihi', [c.kaza.tarih, c.kaza.saat].filter(Boolean).join(' ')],
        ['Yer', c.kaza.yer],
        ...['tur', 'yarali', 'tutanak', 'police', 'arac'].map((k) => [k, (claimQuestions[k].find(([v]) => v === c.kaza[k]) || [])[1]]),
      ]
        .filter(([, v]) => v)
        .map(([k, v]) => `<div><dt>${esc({ tur: 'Kaza türü', yarali: 'Yaralı', tutanak: 'Tutanak', police: 'Sigorta', arac: 'Araç' }[k] || k)}</dt><dd>${esc(v)}</dd></div>`)
        .join('')}</dl>` : ''}
      ${c.aciklama ? `<p>${esc(c.aciklama)}</p>` : ''}
      <ul class="claim-admin-photos">${c.fotograflar
        .map((f) => `<li><a href="/yonetim/hasar/${esc(c.id)}/${esc(f)}" target="_blank" rel="noopener"><img src="/yonetim/hasar/${esc(c.id)}/${esc(f)}" alt="${esc(c.id)} ${esc(f)}" loading="lazy"></a></li>`)
        .join('')}</ul>
    </article>`
    )
    .join('');
  const body = `
<section class="section"><div class="container">
  ${adminBar(user)}
  <h1>Hasar bildirimleri <span class="tag tag-warn">yalnızca prototip</span></h1>
  <p class="muted">Kayıtlar <code>prototip/veri/hasar/</code> klasöründedir. Yayın sürümünde nerede tutulacağı henüz kararlaştırılmadı (bkz. docs/proje/09).</p>
  <div class="inline-actions"><a class="btn btn-ghost" href="/yonetim/teklifler">Teklif talepleri</a></div>
  <div class="claim-admin-list">${rows || '<p>Henüz hasar bildirimi yok.</p>'}</div>
</div></section>`;
  return layout({ title: 'Hasar bildirimleri', path: '/yonetim', body });
}

module.exports = { home, product, quote, thanks, accident, about, contact, legal, notFound, adminLogin, leadsAdmin, claimsAdmin };
