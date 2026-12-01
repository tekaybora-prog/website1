'use strict';

(function () {
  /* ---------- mobil menü ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('ana-menu');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
      toggle.querySelector('.sr-only').textContent = open ? 'Menüyü aç' : 'Menüyü kapat';
    });
  }

  /* ---------- ürünler alt menüsü ---------- */
  const subToggle = document.querySelector('.sub-toggle');
  const subMenu = document.getElementById('urun-menu');
  function setSub(open) {
    if (!subToggle) return;
    subToggle.setAttribute('aria-expanded', String(open));
    subMenu.classList.toggle('is-open', open);
  }
  if (subToggle && subMenu) {
    subToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setSub(subToggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('click', (e) => {
      if (!subMenu.contains(e.target)) setSub(false);
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (subToggle && subToggle.getAttribute('aria-expanded') === 'true') {
      setSub(false);
      subToggle.focus();
    }
  });

  /* ---------- teklif formları ---------- */
  function clearErrors(form) {
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    form.querySelectorAll('.field-error').forEach((el) => {
      el.textContent = '';
      el.hidden = true;
    });
    const alert = form.querySelector('.form-alert');
    if (alert) alert.remove();
  }

  function showErrors(form, errors) {
    let first = null;
    Object.entries(errors).forEach(([name, msg]) => {
      const input = form.querySelector(`[name="${name}"]`);
      if (!input) return;
      input.setAttribute('aria-invalid', 'true');
      const err = document.getElementById(`${input.id}-hata`);
      if (err) {
        err.textContent = msg;
        err.hidden = false;
      }
      if (!first) first = input;
    });
    if (first) first.focus();
  }

  function clientCheck(form) {
    const errors = {};
    const v = (n) => (form.elements[n] ? String(form.elements[n].value || '').trim() : '');
    if (!v('urun')) errors.urun = 'Lütfen bir sigorta türü seçin.';
    if (v('ad').length < 3) errors.ad = 'Lütfen adınızı ve soyadınızı yazın.';
    const digits = v('telefon').replace(/\D/g, '').replace(/^90(?=5\d{9}$)/, '').replace(/^0(?=5\d{9}$)/, '');
    if (!/^5\d{9}$/.test(digits)) errors.telefon = 'Lütfen geçerli bir cep telefonu yazın (05XX XXX XX XX).';
    if (form.elements.kvkk && !form.elements.kvkk.checked) errors.kvkk = 'Devam etmek için KVKK Aydınlatma Metni’ni onaylamanız gerekiyor.';
    return errors;
  }

  document.querySelectorAll('[data-quote-form]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors(form);
      const status = form.querySelector('.form-status');
      const errors = clientCheck(form);
      if (Object.keys(errors).length) {
        showErrors(form, errors);
        status.textContent = 'Lütfen işaretli alanları kontrol edin.';
        return;
      }
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      status.textContent = 'Gönderiliyor…';
      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(new FormData(form)).toString(),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) {
          window.location.href = data.yonlendir || '/tesekkurler';
          return;
        }
        if (data.hatalar) showErrors(form, data.hatalar);
        status.textContent = 'Lütfen işaretli alanları kontrol edin.';
      } catch {
        status.textContent = 'Bağlantı hatası. Lütfen tekrar deneyin ya da bizi arayın.';
      } finally {
        btn.disabled = false;
      }
    });
  });

  /* ---------- çerez tercihleri ---------- */
  // Tercih birinci taraf, zorunlu bir çerezde tutulur: hs_cerez_tercihi=v1.islevsel-0.analitik-0.pazarlama-0
  const COOKIE = 'hs_cerez_tercihi';
  const OPTIONAL = ['islevsel', 'analitik', 'pazarlama'];

  function readConsent() {
    const m = document.cookie.match(new RegExp('(?:^|; )' + COOKIE + '=([^;]*)'));
    if (!m || !m[1].startsWith('v1.')) return null;
    const c = {};
    OPTIONAL.forEach((k) => (c[k] = m[1].includes(`.${k}-1`)));
    return c;
  }

  function writeConsent(c) {
    const value = 'v1.' + OPTIONAL.map((k) => `${k}-${c[k] ? 1 : 0}`).join('.');
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${COOKIE}=${value}; Max-Age=${180 * 24 * 3600}; Path=/; SameSite=Lax${secure}`;
  }

  const panel = document.querySelector('[data-cookie-panel]');
  if (panel) {
    const dialog = panel.querySelector('[role="dialog"]');
    const options = panel.querySelector('[data-cookie-options]');
    const customize = panel.querySelector('[data-cookie="customize"]');
    const save = panel.querySelector('[data-cookie="save"]');
    const docked = panel.classList.contains('cookie-docked');
    let opener = null;

    function setInert(on) {
      if (docked) return;
      Array.from(document.body.children).forEach((el) => {
        if (el !== panel) el.inert = on;
      });
      document.documentElement.classList.toggle('cookie-lock', on);
    }

    function showOptions(show) {
      options.hidden = !show;
      save.hidden = !show;
      customize.hidden = show;
      customize.setAttribute('aria-expanded', String(show));
    }

    function open({ expanded = false } = {}) {
      const current = readConsent() || {};
      OPTIONAL.forEach((k) => (panel.querySelector(`input[name="${k}"]`).checked = !!current[k]));
      showOptions(expanded);
      panel.hidden = false;
      setInert(true);
      dialog.focus();
    }

    function close(consent) {
      writeConsent(consent);
      panel.hidden = true;
      setInert(false);
      applyConsent(consent);
      if (opener) opener.focus();
      opener = null;
    }

    panel.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cookie]');
      if (!btn) return;
      const action = btn.dataset.cookie;
      if (action === 'customize') {
        showOptions(true);
        panel.querySelector('input[name="islevsel"]').focus();
        return;
      }
      const consent = {};
      OPTIONAL.forEach((k) => {
        consent[k] = action === 'accept' ? true : action === 'reject' ? false : panel.querySelector(`input[name="${k}"]`).checked;
      });
      close(consent);
    });

    // Tercih daha önce verilmişse (yalnızca "Çerez ayarları" ile açıldığında) Esc paneli kapatır.
    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && readConsent()) close(readConsent());
    });

    document.querySelectorAll('[data-cookie-open]').forEach((btn) =>
      btn.addEventListener('click', () => {
        opener = btn;
        open({ expanded: true });
      })
    );

    const saved = readConsent();
    if (saved) applyConsent(saved);
    else open();
  }

  /* ---------- Google Haritalar: tıklayınca ya da işlevsel çerez izniyle yükle ---------- */
  function applyConsent(c) {
    if (c.islevsel) document.querySelectorAll('[data-map]').forEach((map) => loadMap(map, false));
  }

  function loadMap(map, focus) {
    const consent = map.querySelector('[data-map-consent]');
    if (!consent) return; // zaten yüklü
    const frame = document.createElement('iframe');
    frame.src = map.dataset.src;
    frame.title = 'Hande Sigorta ofisinin konumu (Google Haritalar)';
    frame.loading = 'lazy';
    frame.referrerPolicy = 'no-referrer-when-downgrade';
    frame.allowFullscreen = true;
    frame.className = 'map-frame';
    // Harita, yerini aldığı önizleme kutusuyla aynı yükseklikte açılsın (alan küçülmesin)
    frame.style.height = consent.offsetHeight + 'px';
    consent.replaceWith(frame);
    if (focus) frame.focus();
  }

  document.querySelectorAll('[data-map]').forEach((map) => {
    const btn = map.querySelector('[data-map-load]');
    if (btn) btn.addEventListener('click', () => loadMap(map, true));
  });

  /* ---------- hasar bildirimi: fotoğraf çek / seç, küçült, yükle ---------- */
  const MAX_PHOTOS = 10;
  const MAX_EDGE = 1600; // en uzun kenar (px)
  const RAW_LIMIT = 8 * 1024 * 1024; // küçültülemeyen fotoğraf için üst sınır

  // Fotoğrafı tarayıcıda küçült. EXIF yönü modern iOS Safari / Android Chrome'da otomatik uygulanır.
  async function shrinkImage(file) {
    try {
      let src;
      if ('createImageBitmap' in window) {
        src = await createImageBitmap(file, { imageOrientation: 'from-image' });
      } else {
        src = await new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = URL.createObjectURL(file);
        });
      }
      const w = src.width;
      const h = src.height;
      const scale = Math.min(1, MAX_EDGE / Math.max(w, h));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      canvas.getContext('2d').drawImage(src, 0, 0, canvas.width, canvas.height);
      if (src.close) src.close();
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.82));
      if (blob && blob.size > 0) return blob;
    } catch (e) {
      /* çözülemeyen biçim (ör. bazı tarayıcılarda HEIC): aşağıda ham dosyayı dene */
    }
    if (file.size <= RAW_LIMIT) return file;
    throw new Error('too-big');
  }

  document.querySelectorAll('[data-claim-form]').forEach((form) => {
    const photos = []; // { blob, url }
    const list = form.querySelector('[data-photo-list]');
    const count = form.querySelector('[data-photo-count]');
    const status = form.querySelector('[data-claim-status]');
    const photoErr = document.getElementById('hasar-fotograf-hata');
    const progress = form.querySelector('[data-upload-progress]');
    const bar = form.querySelector('[data-upload-bar]');
    const progressText = form.querySelector('[data-upload-text]');
    const success = form.parentElement.querySelector('[data-claim-success]');
    const inputs = form.querySelectorAll('[data-photo-input]');

    // Dokunmatik olmayan cihazlarda "Kamerayla çek" gereksiz: gizle, galeri düğmesini "Fotoğraf seç" yap.
    const touch = window.matchMedia('(pointer: coarse)').matches;
    if (!touch) {
      form.querySelector('.photo-btn-camera').hidden = true;
      form.querySelector('[data-gallery-label]').textContent = 'Fotoğraf seç';
      const gal = form.querySelector('.photo-btn-gallery');
      gal.classList.remove('btn-ghost');
      gal.classList.add('btn-primary');
    }

    function render() {
      list.innerHTML = '';
      photos.forEach((p, i) => {
        const li = document.createElement('li');
        const img = document.createElement('img');
        img.src = p.url;
        img.alt = `Fotoğraf ${i + 1}`;
        const rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'photo-remove';
        rm.setAttribute('aria-label', `Fotoğraf ${i + 1}’i kaldır`);
        rm.textContent = '×';
        rm.addEventListener('click', () => {
          URL.revokeObjectURL(p.url);
          photos.splice(i, 1);
          render();
        });
        li.append(img, rm);
        list.append(li);
      });
      count.textContent = photos.length
        ? `${photos.length} fotoğraf eklendi${photos.length < MAX_PHOTOS ? '. Daha fazla ekleyebilirsiniz.' : ' (en fazla).'}`
        : 'Henüz fotoğraf eklenmedi.';
      inputs.forEach((inp) => (inp.disabled = photos.length >= MAX_PHOTOS));
    }

    inputs.forEach((input) => {
      input.addEventListener('change', async () => {
        const files = Array.from(input.files || []);
        input.value = ''; // aynı kamera düğmesine tekrar basılabilsin
        photoErr.hidden = true;
        for (const file of files) {
          if (photos.length >= MAX_PHOTOS) {
            photoErr.textContent = `En fazla ${MAX_PHOTOS} fotoğraf ekleyebilirsiniz.`;
            photoErr.hidden = false;
            break;
          }
          if (file.type && !file.type.startsWith('image/')) continue;
          count.textContent = 'Fotoğraf hazırlanıyor…';
          try {
            const blob = await shrinkImage(file);
            photos.push({ blob, url: URL.createObjectURL(blob) });
          } catch {
            photoErr.textContent = 'Bir fotoğraf çok büyük olduğu için eklenemedi.';
            photoErr.hidden = false;
          }
          render();
        }
      });
    });

    // Radyo grubunda (RadioNodeList) hata işareti fieldset'e konur
    const field = (name) => {
      const el = form.elements[name];
      return el && !el.tagName ? document.getElementById(`hasar-${name}`) : el;
    };

    function setErr(name, msg) {
      const el = document.getElementById(`hasar-${name}-hata`);
      const input = field(name);
      if (el) {
        el.textContent = msg || '';
        el.hidden = !msg;
      }
      if (input && input.setAttribute) msg ? input.setAttribute('aria-invalid', 'true') : input.removeAttribute('aria-invalid');
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      ['fotograf', 'tarih', 'tur', 'yarali', 'ad', 'telefon', 'kvkk'].forEach((n) => setErr(n, ''));
      const errors = {};
      const ad = form.elements.ad.value.trim();
      const tel = form.elements.telefon.value.replace(/\D/g, '').replace(/^90(?=5\d{9}$)/, '').replace(/^0(?=5\d{9}$)/, '');
      if (!photos.length) errors.fotograf = 'En az bir fotoğraf ekleyin.';
      if (!form.elements.tarih.value) errors.tarih = 'Lütfen kaza tarihini seçin.';
      if (!form.elements.tur.value) errors.tur = 'Lütfen kazanın nasıl gerçekleştiğini seçin.';
      if (!form.elements.yarali.value) errors.yarali = 'Lütfen yaralı olup olmadığını belirtin.';
      if (ad.length < 3) errors.ad = 'Lütfen adınızı ve soyadınızı yazın.';
      if (!/^5\d{9}$/.test(tel)) errors.telefon = 'Lütfen geçerli bir cep telefonu yazın (05XX XXX XX XX).';
      if (!form.elements.kvkk.checked) errors.kvkk = 'Devam etmek için KVKK Aydınlatma Metni’ni onaylamanız gerekiyor.';
      if (Object.keys(errors).length) {
        Object.entries(errors).forEach(([k, v]) => setErr(k, v));
        status.textContent = 'Lütfen işaretli alanları kontrol edin.';
        const key = Object.keys(errors)[0];
        const el = form.elements[key];
        const first = errors.fotograf ? form.querySelector('.photo-btn:not([hidden])') : el && !el.tagName ? el[0] : el;
        if (first) first.focus();
        return;
      }

      // Tüm alanlar formdan alınır; dosya alanları boşaltılıp küçültülmüş fotoğraflar eklenir.
      const fd = new FormData(form);
      fd.delete('fotograf');
      photos.forEach((p, i) => fd.append('fotograf', p.blob, `foto-${i + 1}.jpg`));

      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      status.textContent = '';
      progress.hidden = false;
      bar.style.width = '0%';

      // XHR: yükleme yüzdesini göstermek için (mobil veride önemli)
      const xhr = new XMLHttpRequest();
      xhr.open('POST', form.action);
      xhr.setRequestHeader('Accept', 'application/json');
      xhr.upload.onprogress = (ev) => {
        if (!ev.lengthComputable) return;
        const pct = Math.round((ev.loaded / ev.total) * 100);
        bar.style.width = pct + '%';
        progressText.textContent = `Yükleniyor… %${pct}`;
      };
      xhr.onload = () => {
        btn.disabled = false;
        progress.hidden = true;
        let data = {};
        try {
          data = JSON.parse(xhr.responseText);
        } catch {}
        if (xhr.status === 200 && data.ok) {
          success.querySelector('[data-claim-id]').textContent = data.dosyaNo || '';
          form.hidden = true;
          success.hidden = false;
          success.focus();
          photos.forEach((p) => URL.revokeObjectURL(p.url));
          return;
        }
        if (data.hatalar) Object.entries(data.hatalar).forEach(([k, v]) => setErr(k, v));
        status.textContent = data.mesaj || 'Gönderilemedi. Lütfen tekrar deneyin ya da bizi arayın.';
      };
      xhr.onerror = () => {
        btn.disabled = false;
        progress.hidden = true;
        status.textContent = 'Bağlantı hatası. İnternetinizi kontrol edip tekrar deneyin ya da fotoğrafları WhatsApp’tan gönderin.';
      };
      xhr.send(fd);
    });
  });
})();
