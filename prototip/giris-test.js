'use strict';

/*
 * Yönetim girişinin küçük denetimi. Çalıştırma: node prototip/giris-test.js
 * Geçici bir hesap dosyasıyla sunucuyu ayrı bir portta açar; gerçek hesaplar.json dosyasına dokunmaz.
 */

const assert = require('node:assert');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const PORT = 3939;
const BASE = `http://127.0.0.1:${PORT}`;
const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'giris-')), 'hesaplar.json');
fs.writeFileSync(tmp, JSON.stringify([{ ad: 'Test', eposta: 'test@ornek.test', sifre: 'dogru-sifre' }]));

const server = spawn(process.execPath, [path.join(__dirname, 'server.js')], { env: { ...process.env, PORT, HOST: '127.0.0.1', HESAPLAR: tmp }, stdio: 'ignore' });

const post = (url, body, headers = {}) =>
  fetch(BASE + url, { method: 'POST', redirect: 'manual', headers: { Origin: BASE, 'Content-Type': 'application/x-www-form-urlencoded', ...headers }, body: new URLSearchParams(body) });
const get = (url, cookie = '') => fetch(BASE + url, { redirect: 'manual', headers: { cookie } });

(async () => {
  for (let i = 0; i < 40; i++) {
    try {
      await fetch(BASE + '/');
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }

  // Giriş yapmadan hiçbir yönetim sayfası açılmaz.
  for (const p of ['/yonetim', '/yonetim/teklifler', '/yonetim/teklifler.csv', '/yonetim/hasar', '/yonetim/hasar/H-20260101-ABCDEF/foto-01.jpg']) {
    const r = await get(p);
    assert.strictEqual(r.status, 303, p);
    assert.strictEqual(r.headers.get('location'), '/yonetim/giris', p);
  }
  assert.strictEqual((await get('/yonetim/giris')).status, 200);

  // Yanlış şifre ve olmayan hesap aynı yanıtı verir.
  assert.strictEqual((await post('/yonetim/giris', { eposta: 'test@ornek.test', sifre: 'yanlis' })).status, 401);
  assert.strictEqual((await post('/yonetim/giris', { eposta: 'yok@ornek.test', sifre: 'dogru-sifre' })).status, 401);

  // Başka siteden gelen istek reddedilir (CSRF).
  assert.strictEqual((await post('/yonetim/giris', { eposta: 'test@ornek.test', sifre: 'dogru-sifre' }, { Origin: 'http://kotu.example' })).status, 403);

  // Doğru şifre: çerez gelir, sayfalar açılır.
  const ok = await post('/yonetim/giris', { eposta: 'TEST@ornek.test', sifre: 'dogru-sifre' });
  assert.strictEqual(ok.status, 303);
  const cookie = ok.headers.get('set-cookie').split(';')[0];
  assert.match(ok.headers.get('set-cookie'), /HttpOnly; SameSite=Strict/);
  assert.strictEqual((await get('/yonetim/teklifler', cookie)).status, 200);
  assert.strictEqual((await get('/yonetim/hasar', cookie)).status, 200);
  assert.strictEqual((await get('/yonetim/teklifler.csv', cookie)).status, 200);

  // Çıkış: aynı çerez artık geçersiz.
  assert.strictEqual((await post('/yonetim/cikis', {}, { cookie })).status, 303);
  assert.strictEqual((await get('/yonetim/teklifler', cookie)).status, 303);

  // 5 hatalı denemeden sonra hesap kilitlenir; doğru şifre de kabul edilmez.
  for (let i = 0; i < 5; i++) await post('/yonetim/giris', { eposta: 'test@ornek.test', sifre: 'yanlis' });
  assert.strictEqual((await post('/yonetim/giris', { eposta: 'test@ornek.test', sifre: 'dogru-sifre' })).status, 429);

  // Site sayfaları girişten etkilenmez.
  assert.strictEqual((await get('/')).status, 200);

  console.log('giris-test: hepsi geçti');
})()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => {
    server.kill();
    fs.rmSync(path.dirname(tmp), { recursive: true, force: true });
  });
