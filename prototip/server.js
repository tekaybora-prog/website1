'use strict';

/*
 * Hande Sigorta prototip sunucusu.
 * Bağımlılık yok, yalnızca Node.js (18+) gerekir.
 * Varsayılan olarak yalnızca bu bilgisayardan erişilir (127.0.0.1).
 * Telefonda denemek için: HOST=0.0.0.0 (bkz. telefonda-test.bat), yalnızca güvenilir ev/ofis ağında.
 *
 *   node server.js            -> http://localhost:3030
 *   PORT=4000 node server.js  -> farklı port
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const pages = require('./pages');
const { products, findProduct, claimQuestions } = require('./content');

const PORT = Number(process.env.PORT) || 3030;
const HOST = process.env.HOST || '127.0.0.1';
const PUBLIC_DIR = path.join(__dirname, 'public');
const ASSETS_DIR = path.join(__dirname, '..', 'assets'); // görseller, sembol, font, belgeler: /assets/... adresinden sunulur
const DATA_DIR = path.join(__dirname, 'veri');
const LEADS_FILE = path.join(DATA_DIR, 'teklifler.jsonl');
const MAX_BODY = 10 * 1024;
const CLAIMS_DIR = path.join(DATA_DIR, 'hasar');
const MAX_PHOTOS = 10;
const MAX_PHOTO_BYTES = 8 * 1024 * 1024; // tarayıcı küçültemezse ham fotoğraf için üst sınır
const MAX_UPLOAD = MAX_PHOTOS * MAX_PHOTO_BYTES + 64 * 1024;

const MIME = {
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.heic': 'image/heic',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.pdf': 'application/pdf',
};

// Eski sitenin adreslerinden yenilerine 301 örneği (bkz. docs/proje/08-yonlendirmeler-301.md)
const REDIRECTS = {
  '/index.html': '/',
  '/sirketimiz.html': '/hakkimizda',
  '/iletisim.html': '/iletisim',
  '/hasar_islemleri.html': '/kaza-sonrasi',
  '/index_hizmet.html': '/#urunler',
  '/tekne_sigortasi.html': '/sigorta/tekne-sigortasi',
  '/tekne_sigortasi_2.html': '/sigorta/tekne-sigortasi',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(self), microphone=(), geolocation=()',
  'Content-Security-Policy':
    "default-src 'self'; img-src 'self' data: blob:; style-src 'self'; script-src 'self'; form-action 'self'; frame-src https://www.google.com https://maps.google.com; frame-ancestors 'none'; base-uri 'self'",
};

function send(res, status, body, type = 'text/html; charset=utf-8', extra = {}) {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', ...SECURITY_HEADERS, ...extra });
  res.end(body);
}

function redirect(res, status, location) {
  res.writeHead(status, { Location: location, ...SECURITY_HEADERS });
  res.end();
}

function serveStatic(req, res, pathname) {
  const isAsset = pathname.startsWith('/assets/');
  const root = isAsset ? ASSETS_DIR : PUBLIC_DIR;
  const filePath = path.normalize(path.join(root, decodeURIComponent(isAsset ? pathname.slice(7) : pathname)));
  if (!filePath.startsWith(root + path.sep)) return false;
  let stat;
  try {
    stat = fs.statSync(filePath);
  } catch {
    return false;
  }
  if (!stat.isFile()) return false;
  const type = MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': type, 'Content-Length': stat.size, 'Cache-Control': 'no-cache', ...SECURITY_HEADERS });
  if (req.method === 'HEAD') return res.end(), true;
  fs.createReadStream(filePath).pipe(res);
  return true;
}

function readRaw(req, limit) {
  return new Promise((resolve, reject) => {
    const declared = Number(req.headers['content-length'] || 0);
    if (declared > limit) {
      reject(Object.assign(new Error('Gövde çok büyük'), { status: 413 }));
      req.resume();
      return;
    }
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) {
        reject(Object.assign(new Error('Gövde çok büyük'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

async function readBody(req) {
  return (await readRaw(req, MAX_BODY)).toString('utf8');
}

function parseForm(req, raw) {
  const type = (req.headers['content-type'] || '').split(';')[0].trim();
  if (type === 'application/json') {
    try {
      return JSON.parse(raw) || {};
    } catch {
      return {};
    }
  }
  return Object.fromEntries(new URLSearchParams(raw));
}

/* ---------- teklif doğrulama ---------- */

function normalizePhone(input) {
  let d = String(input || '').replace(/\D/g, '');
  if (d.startsWith('90') && d.length === 12) d = d.slice(2);
  if (d.startsWith('0') && d.length === 11) d = d.slice(1);
  if (!/^5\d{9}$/.test(d)) return null;
  return `+90 ${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 8)} ${d.slice(8)}`;
}

function validateLead(input) {
  const errors = {};
  const ad = String(input.ad || '').trim().replace(/\s+/g, ' ');
  const urun = String(input.urun || '').trim();
  const not = String(input.not || '').trim().slice(0, 500);
  const telefon = normalizePhone(input.telefon);
  const truthy = (v) => v === true || v === '1' || v === 'on' || v === 'true';

  if (ad.length < 3 || ad.length > 80) errors.ad = 'Lütfen adınızı ve soyadınızı yazın.';
  if (!telefon) errors.telefon = 'Lütfen geçerli bir cep telefonu yazın (05XX XXX XX XX).';
  if (!(urun === 'genel' || findProduct(urun))) errors.urun = 'Lütfen bir sigorta türü seçin.';
  if (!truthy(input.kvkk)) errors.kvkk = 'Devam etmek için KVKK Aydınlatma Metni’ni onaylamanız gerekiyor.';

  const kaynak = String(input.kaynak || '').startsWith('/') ? String(input.kaynak).slice(0, 100) : '/';
  return {
    errors,
    values: { ad, telefon: input.telefon || '', urun, not, kvkk: truthy(input.kvkk), pazarlama: truthy(input.pazarlama) },
    record: {
      id: crypto.randomUUID(),
      tarih: new Date().toISOString(),
      ad,
      telefon,
      urun,
      not,
      kvkkOnay: true,
      pazarlamaOnay: truthy(input.pazarlama),
      kaynak,
    },
  };
}

function saveLead(record) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.appendFileSync(LEADS_FILE, JSON.stringify(record) + '\n', 'utf8');
}

function readLeads() {
  try {
    return fs
      .readFileSync(LEADS_FILE, 'utf8')
      .split('\n')
      .filter(Boolean)
      .map((line) => {
        try {
          return JSON.parse(line);
        } catch {
          return null;
        }
      })
      .filter(Boolean)
      .reverse();
  } catch {
    return [];
  }
}

function toCsv(leads) {
  const head = ['Tarih', 'Ad', 'Telefon', 'Ürün', 'Pazarlama izni', 'Kaynak', 'Not'];
  const cell = (v) => {
    let s = String(v ?? '');
    if (/^[=+\-@]/.test(s)) s = "'" + s; // Excel formül enjeksiyonuna karşı
    return `"${s.replace(/"/g, '""')}"`;
  };
  const name = (slug) => (findProduct(slug) || { name: slug }).name;
  const lines = leads.map((l) =>
    [new Date(l.tarih).toLocaleString('tr-TR'), l.ad, l.telefon, name(l.urun), l.pazarlamaOnay ? 'Var' : 'Yok', l.kaynak, l.not]
      .map(cell)
      .join(';')
  );
  return '﻿' + [head.map(cell).join(';'), ...lines].join('\r\n');
}

async function handleLead(req, res) {
  const wantsJson = (req.headers.accept || '').includes('application/json');
  let input;
  try {
    input = parseForm(req, await readBody(req));
  } catch (err) {
    return send(res, err.status || 400, 'Geçersiz istek', 'text/plain; charset=utf-8');
  }

  // Bot tuzağı: dolu gelirse sessizce başarılı say, kaydetme.
  if (input.web_sitesi) {
    return wantsJson ? send(res, 200, JSON.stringify({ ok: true }), 'application/json') : redirect(res, 303, '/tesekkurler');
  }

  const { errors, values, record } = validateLead(input);
  if (Object.keys(errors).length) {
    if (wantsJson) return send(res, 422, JSON.stringify({ ok: false, hatalar: errors }), 'application/json');
    const src = record.kaynak;
    const slug = src.startsWith('/sigorta/') ? src.slice('/sigorta/'.length) : '';
    const p = findProduct(slug);
    const html = p ? pages.product(p, { errors, values }) : src === '/iletisim' ? pages.contact({ errors, values }) : pages.quote({ errors, values });
    return send(res, 422, html);
  }

  saveLead(record);
  console.log(`[teklif] ${record.tarih} ${record.urun} pazarlama=${record.pazarlamaOnay}`);
  return wantsJson ? send(res, 200, JSON.stringify({ ok: true, yonlendir: '/tesekkurler' }), 'application/json') : redirect(res, 303, '/tesekkurler');
}

/* ---------- hasar bildirimi + fotoğraf yükleme ---------- */

// Dosya türünü uzantıya ya da istemcinin söylediğine değil, ilk baytlara bakarak belirle.
function sniffImage(buf) {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (buf.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  if (buf.toString('ascii', 4, 8) === 'ftyp' && /^(heic|heix|hevc|hevx|mif1|msf1)$/.test(buf.toString('ascii', 8, 12))) return 'heic';
  return null;
}

function newClaimId() {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  return `H-${ymd}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}

async function handleClaim(req, res) {
  const wantsJson = (req.headers.accept || '').includes('application/json');
  const fail = (status, hatalar, mesaj) =>
    wantsJson
      ? send(res, status, JSON.stringify({ ok: false, hatalar, mesaj }), 'application/json')
      : send(res, status, mesaj || 'Lütfen formu kontrol edin.', 'text/plain; charset=utf-8');

  const type = req.headers['content-type'] || '';
  if (!type.startsWith('multipart/form-data')) return fail(415, {}, 'Geçersiz istek türü.');

  let form;
  try {
    const raw = await readRaw(req, MAX_UPLOAD);
    // Node'un yerleşik (undici) multipart ayrıştırıcısı: ek paket gerekmez.
    form = await new Response(raw, { headers: { 'content-type': type } }).formData();
  } catch (err) {
    return fail(err.status || 400, {}, err.status === 413 ? 'Fotoğraflar çok büyük. Daha az fotoğrafla tekrar deneyin.' : 'Form okunamadı.');
  }

  if (form.get('web_sitesi')) return wantsJson ? send(res, 200, JSON.stringify({ ok: true }), 'application/json') : redirect(res, 303, '/tesekkurler');

  const errors = {};
  const ad = String(form.get('ad') || '').trim().replace(/\s+/g, ' ');
  const telefon = normalizePhone(form.get('telefon'));
  const plaka = String(form.get('plaka') || '').toUpperCase().replace(/[^0-9A-ZÇĞİÖŞÜ ]/g, '').trim().slice(0, 12);
  const aciklama = String(form.get('aciklama') || '').trim().slice(0, 1000);
  const kvkk = ['1', 'on', 'true'].includes(String(form.get('kvkk')));
  if (ad.length < 3 || ad.length > 80) errors.ad = 'Lütfen adınızı ve soyadınızı yazın.';
  if (!telefon) errors.telefon = 'Lütfen geçerli bir cep telefonu yazın (05XX XXX XX XX).';
  if (!kvkk) errors.kvkk = 'Devam etmek için KVKK Aydınlatma Metni’ni onaylamanız gerekiyor.';

  // Kazaya özel sorular: seçmeli alanlarda yalnızca listedeki değerler kabul edilir.
  const pick = (name) => {
    const v = String(form.get(name) || '');
    return claimQuestions[name].some(([k]) => k === v) ? v : '';
  };
  const tarihRaw = String(form.get('tarih') || '');
  const tarihOk = /^\d{4}-\d{2}-\d{2}$/.test(tarihRaw) && !Number.isNaN(Date.parse(tarihRaw)) && Date.parse(tarihRaw) <= Date.now() + 864e5;
  const saatRaw = String(form.get('saat') || '');
  const kaza = {
    tarih: tarihOk ? tarihRaw : '',
    saat: /^([01]\d|2[0-3]):[0-5]\d$/.test(saatRaw) ? saatRaw : '',
    yer: String(form.get('yer') || '').trim().replace(/\s+/g, ' ').slice(0, 120),
    tur: pick('tur'),
    yarali: pick('yarali'),
    tutanak: pick('tutanak'),
    police: pick('police'),
    arac: pick('arac'),
  };
  if (!kaza.tarih) errors.tarih = 'Lütfen kaza tarihini seçin (bugün ya da önceki bir gün).';
  if (!kaza.tur) errors.tur = 'Lütfen kazanın nasıl gerçekleştiğini seçin.';
  if (!kaza.yarali) errors.yarali = 'Lütfen yaralı olup olmadığını belirtin.';

  const files = form.getAll('fotograf').filter((f) => f && typeof f === 'object' && typeof f.arrayBuffer === 'function' && f.size > 0);
  const photos = [];
  if (files.length === 0) errors.fotograf = 'En az bir fotoğraf ekleyin.';
  else if (files.length > MAX_PHOTOS) errors.fotograf = `En fazla ${MAX_PHOTOS} fotoğraf gönderebilirsiniz.`;
  else {
    for (const f of files) {
      if (f.size > MAX_PHOTO_BYTES) {
        errors.fotograf = 'Fotoğraflardan biri çok büyük (en fazla 8 MB).';
        break;
      }
      const buf = Buffer.from(await f.arrayBuffer());
      const ext = sniffImage(buf);
      if (!ext) {
        errors.fotograf = 'Yalnızca fotoğraf (JPG, PNG, WEBP, HEIC) gönderebilirsiniz.';
        break;
      }
      photos.push({ buf, ext });
    }
  }

  if (Object.keys(errors).length) return fail(422, errors, 'Lütfen işaretli alanları kontrol edin.');

  const id = newClaimId();
  const dir = path.join(CLAIMS_DIR, id);
  fs.mkdirSync(dir, { recursive: true });
  const names = photos.map((p, i) => {
    const name = `foto-${String(i + 1).padStart(2, '0')}.${p.ext}`;
    fs.writeFileSync(path.join(dir, name), p.buf);
    return name;
  });
  const record = { id, tarih: new Date().toISOString(), ad, telefon, plaka, aciklama, kaza, kvkkOnay: true, fotograflar: names };
  fs.writeFileSync(path.join(dir, 'bilgi.json'), JSON.stringify(record, null, 2), 'utf8');
  console.log(`[hasar] ${id} ${names.length} fotoğraf`);

  return wantsJson ? send(res, 200, JSON.stringify({ ok: true, dosyaNo: id }), 'application/json') : redirect(res, 303, `/tesekkurler?hasar=${encodeURIComponent(id)}`);
}

function readClaims() {
  try {
    return fs
      .readdirSync(CLAIMS_DIR)
      .filter((d) => /^H-\d{8}-[0-9A-F]{6}$/.test(d))
      .map((d) => {
        try {
          return JSON.parse(fs.readFileSync(path.join(CLAIMS_DIR, d, 'bilgi.json'), 'utf8'));
        } catch {
          return null;
        }
      })
      .filter(Boolean)
      .sort((a, b) => b.tarih.localeCompare(a.tarih));
  } catch {
    return [];
  }
}

/* ---------- yönetim girişi (GEÇİCİ, karar #44) ----------
 * Hesaplar prototip/hesaplar.json içinde DÜZ METİN durur: yalnızca prototip ve örnek şifreler için.
 * Gerçek veriyle kullanmadan önce docs/plans/03-siber-guvenlik.md (P10–P15) uygulanır.
 */

const ACCOUNTS_FILE = process.env.HESAPLAR || path.join(__dirname, 'hesaplar.json');
const SESSION_MS = 8 * 60 * 60 * 1000;
const MAX_FAILS = 5;
const LOCK_MS = 15 * 60 * 1000;
const sessions = new Map(); // ponytail: bellekte; sunucu yeniden başlayınca herkes çıkar. Kalıcı depo: P13.
const failures = new Map(); // e-posta -> { n, until }

// Her girişte yeniden okunur: dosya değişince sunucuyu yeniden başlatmak gerekmez.
function readAccounts() {
  try {
    const list = JSON.parse(fs.readFileSync(ACCOUNTS_FILE, 'utf8'));
    return Array.isArray(list) ? list.filter((a) => a && a.eposta && a.sifre) : [];
  } catch {
    return [];
  }
}

const digest = (s) => crypto.createHash('sha256').update(String(s)).digest();

function checkLogin(eposta, sifre) {
  const acc = readAccounts().find((a) => String(a.eposta).toLowerCase() === eposta);
  // Hesap yoksa da karşılaştırma yapılır: yanıt süresi hesabın var olup olmadığını ele vermesin.
  const ok = crypto.timingSafeEqual(digest(sifre), digest(acc ? acc.sifre : crypto.randomUUID()));
  return acc && ok ? acc : null;
}

function sessionUser(req) {
  const m = /(?:^|;\s*)hs_oturum=([a-f0-9]{64})/.exec(req.headers.cookie || '');
  const s = m && sessions.get(m[1]);
  if (!s) return null;
  if (s.exp < Date.now()) {
    sessions.delete(m[1]);
    return null;
  }
  return { ...s, id: m[1] };
}

// CSRF: istek yalnızca kendi sayfalarımızdan gelebilir (P14).
function sameOrigin(req) {
  const site = req.headers['sec-fetch-site'];
  if (site) return site === 'same-origin';
  try {
    return new URL(req.headers.origin).host === req.headers.host;
  } catch {
    return false;
  }
}

const sessionCookie = (id, maxAge) => `hs_oturum=${id}; HttpOnly; SameSite=Strict; Path=/yonetim; Max-Age=${maxAge}`;
const plain = (res, status, msg) => send(res, status, msg, 'text/plain; charset=utf-8');

async function handleLogin(req, res) {
  if (!sameOrigin(req)) return plain(res, 403, 'Geçersiz istek');
  let input;
  try {
    input = parseForm(req, await readBody(req));
  } catch (err) {
    return plain(res, err.status || 400, 'Geçersiz istek');
  }
  const eposta = String(input.eposta || '').trim().toLowerCase().slice(0, 120);
  const f = failures.get(eposta);
  if (f && f.until > Date.now()) {
    return send(res, 429, pages.adminLogin({ error: 'Çok fazla hatalı deneme. 15 dakika sonra tekrar deneyin.', eposta }));
  }
  const acc = checkLogin(eposta, input.sifre || '');
  if (!acc) {
    if (failures.size > 1000) failures.clear(); // ponytail: kaba bellek sınırı
    const n = (f ? f.n : 0) + 1;
    failures.set(eposta, { n, until: n >= MAX_FAILS ? Date.now() + LOCK_MS : 0 });
    console.log('[giris] başarısız deneme');
    return send(res, 401, pages.adminLogin({ error: 'E-posta veya şifre hatalı.', eposta }));
  }
  failures.delete(eposta);
  const id = crypto.randomBytes(32).toString('hex');
  sessions.set(id, { eposta: acc.eposta, ad: acc.ad || acc.eposta, exp: Date.now() + SESSION_MS });
  console.log(`[giris] ${acc.eposta}`);
  res.writeHead(303, { Location: '/yonetim/teklifler', 'Set-Cookie': sessionCookie(id, SESSION_MS / 1000), ...SECURITY_HEADERS });
  res.end();
}

async function handleAdmin(req, res, url, pathname) {
  const user = sessionUser(req);

  if (pathname === '/yonetim/giris') {
    if (req.method === 'POST') return handleLogin(req, res);
    if (user) return redirect(res, 303, '/yonetim/teklifler');
    const error = readAccounts().length ? '' : 'Hesap dosyası bulunamadı ya da boş: prototip/hesaplar.json';
    return send(res, 200, pages.adminLogin({ error }));
  }
  if (pathname === '/yonetim/cikis' && req.method === 'POST') {
    if (!sameOrigin(req)) return plain(res, 403, 'Geçersiz istek');
    if (user) sessions.delete(user.id);
    res.writeHead(303, { Location: '/yonetim/giris', 'Set-Cookie': sessionCookie('', 0), ...SECURITY_HEADERS });
    return res.end();
  }

  // Buradan sonrası yalnızca giriş yapmış kullanıcı içindir.
  if (!user) return redirect(res, 303, '/yonetim/giris');
  if (req.method !== 'GET' && req.method !== 'HEAD') return plain(res, 405, 'İzin verilmeyen yöntem');
  if (pathname === '/yonetim') return redirect(res, 303, '/yonetim/teklifler');

  if (pathname === '/yonetim/hasar') return send(res, 200, pages.claimsAdmin(readClaims(), { user: user.ad }));
  const claimFile = pathname.match(/^\/yonetim\/hasar\/(H-\d{8}-[0-9A-F]{6})\/(foto-\d{2}\.(?:jpg|png|webp|heic))$/);
  if (claimFile) {
    const fp = path.join(CLAIMS_DIR, claimFile[1], claimFile[2]);
    if (fs.existsSync(fp)) {
      res.writeHead(200, { 'Content-Type': MIME['.' + claimFile[2].split('.').pop()] || 'application/octet-stream', 'Cache-Control': 'no-store', ...SECURITY_HEADERS });
      return fs.createReadStream(fp).pipe(res);
    }
  }

  if (pathname === '/yonetim/teklifler' || pathname === '/yonetim/teklifler.csv') {
    const onlyConsent = url.searchParams.get('onayli') === '1';
    const leads = readLeads().filter((l) => !onlyConsent || l.pazarlamaOnay);
    if (pathname.endsWith('.csv')) {
      return send(res, 200, toCsv(leads), 'text/csv; charset=utf-8', { 'Content-Disposition': 'attachment; filename="teklifler.csv"' });
    }
    return send(res, 200, pages.leadsAdmin(leads, { onlyConsent, user: user.ad }));
  }

  return send(res, 404, pages.notFound());
}

/* ---------- yönlendirici ---------- */

const ROUTES = {
  '/': () => pages.home(),
  '/kaza-sonrasi': () => pages.accident(),
  '/hakkimizda': () => pages.about(),
  '/iletisim': () => pages.contact(),
  '/kvkk': () => pages.legal('kvkk'),
  '/cerez-politikasi': () => pages.legal('cerez'),
  '/gizlilik-politikasi': () => pages.legal('gizlilik'),
  '/ticari-ileti-onayi': () => pages.legal('ticari'),
  '/tesekkurler': (url) => pages.thanks({ hasar: url.searchParams.get('hasar') }),
};

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    let pathname = url.pathname;
    if (pathname.length > 1 && pathname.endsWith('/')) pathname = pathname.slice(0, -1);

    if (req.method === 'POST' && pathname === '/api/teklif') return handleLead(req, res);
    if (req.method === 'POST' && pathname === '/api/hasar') return handleClaim(req, res);
    if (pathname === '/yonetim' || pathname.startsWith('/yonetim/')) return await handleAdmin(req, res, url, pathname);
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'İzin verilmeyen yöntem', 'text/plain; charset=utf-8', { Allow: 'GET, HEAD, POST' });

    if (REDIRECTS[pathname]) return redirect(res, 301, REDIRECTS[pathname]);
    if (ROUTES[pathname]) return send(res, 200, ROUTES[pathname](url));

    if (pathname === '/teklif') return send(res, 200, pages.quote({ urun: url.searchParams.get('urun') || '' }));

    // Ürün sayfası: /sigorta/<ürün> = "Teklif Al" sekmesi, /sigorta/<ürün>/detaylar = "Detaylar" sekmesi
    const productMatch = pathname.match(/^\/sigorta\/([a-z0-9-]+)(?:\/(detaylar))?$/);
    if (productMatch) {
      const p = findProduct(productMatch[1]);
      if (p) return send(res, 200, pages.product(p, { tab: productMatch[2] ? 'detaylar' : 'teklif' }));
    }

    if (serveStatic(req, res, pathname)) return;
    return send(res, 404, pages.notFound());
  } catch (err) {
    console.error(err);
    if (!res.headersSent) send(res, 500, 'Sunucu hatası', 'text/plain; charset=utf-8');
  }
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`[hata] ${PORT} portu kullanımda. Prototip zaten açık olabilir; önce durdur.bat çalıştırın.`);
  } else {
    console.error(err);
  }
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`Hande Sigorta prototipi çalışıyor: http://localhost:${PORT}`);
  console.log(`Ürün sayısı: ${products.length}. Durdurmak için durdur.bat veya Ctrl+C.`);
});

process.on('SIGINT', () => server.close(() => process.exit(0)));
process.on('SIGTERM', () => server.close(() => process.exit(0)));
