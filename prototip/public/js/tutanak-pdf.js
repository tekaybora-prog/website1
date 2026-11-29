/*
 * Resmî SBM "Maddi Hasarlı Trafik Kazası Tespit Tutanağı"nı (Eylül 2025 sürümü) doldurur.
 * Hem tarayıcıda (window.TutanakPDF) hem Node'da (module.exports) çalışır.
 *
 * Koordinatlar PDF'in 2. sayfasından çıkarıldı (nokta, sol-alt köşe 0,0; sayfa 595 x 842).
 * Değerler resmî formun kutularına yazılır; formun kendisi değiştirilmez.
 * İmza alanları BOŞ bırakılır: ekran imzası yalnızca SBM uygulamalarında geçerlidir,
 * bu PDF yazdırılıp iki sürücü tarafından elle imzalanmalıdır.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TutanakPDF = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SIZE = 7;
  const MIN_SIZE = 4.6;

  // Genel alanlar: etiket konumu (x, y) ve değerin sağda bitebileceği en son x
  const GENERAL = {
    tarih: { label: 'Tarih:', x: 18, y: 726, right: 174 },
    saat: { label: 'Saat:', x: 18, y: 714, right: 174 },
    il: { label: 'İl:', x: 242, y: 735, right: 384 },
    ilce: { label: 'İlçe:', x: 242, y: 726, right: 384 },
    semt: { label: 'Semt:', x: 242, y: 714, right: 384 },
    mahalle: { label: 'Mahalle:', x: 387, y: 735, right: 577 },
    cadde: { label: 'Cadde:', x: 387, y: 726, right: 577 },
    sokak: { label: 'Sokak:', x: 387, y: 714, right: 577 },
  };

  // Görgü tanıkları: iki satır, üç sütun
  const WITNESS_ROWS = [674.2, 663.2];
  const WITNESS_COLS = { ad: [18, 126], adres: [131, 466], tel: [470, 577] };

  // A ve B sütunlarındaki alanlar (etiket A için x=18, B için x=419; aynı y)
  const SIDE_X = { A: { x: 18, right: 177 }, B: { x: 419, right: 577 } };
  const SIDE = [
    ['surucuAd', 'Adı Soyadı:', 633],
    ['surucuTc', 'T.C. Kimlik No:', 621],
    ['belge', 'Sürücü Belge No. ve Sınıfı:', 612],
    ['belgeYer', 'Alındığı Yer (il/İlçe):', 600],
    ['adres', 'Adres:', 591, 2], // iki satır
    ['cep', 'Cep Tel:', 573],
    ['eposta', 'E-posta:', 561],
    ['sasi', 'Şasi No:', 540],
    ['marka', 'Marka ve Modeli:', 528],
    ['plaka', 'Plaka:', 519],
    ['kullanim', 'Kullanım Şekli:', 507],
    ['sigortaliAd', 'Sigortalının Adı Soyadı:', 486],
    ['sigortaliCep', 'Sigortalı Cep Tel:', 477],
    ['sigortaliEposta', 'Sigortalı E-posta:', 465],
    ['sigortaliTc', 'T.C. Kimlik / Vergi No:', 456],
    ['sirket', 'Sigorta Şirketinin Unvanı:', 444],
    ['acente', 'Acente No:', 432],
    ['policeNo', 'Poliçe No.:', 423],
    ['sbmPolice', 'SBM Poliçe No:', 411],
    ['policeTarih', 'Poliçenin Başlangıç-Bitiş Tarihi:', 402],
  ];

  // 7. bölüm: kutucuklar (satır ortası y). Sıra resmî formdakiyle aynı.
  const CIRCUMSTANCES = [
    ['kirmiziIsik', 'Kırmızı ışık ihlalinde bulunmak', 644.6],
    ['tasitGiremez', 'Taşıt giremez işareti bulunan karayoluna girmek', 634.1],
    ['karsiYon', 'Karşı yönden gelen trafiğin kullandığı yola girmek', 623.3],
    ['gecmeYasagi', 'Geçme yasağı (sollama yasağı) olan yerde geçiş yapmak', 612.4],
    ['kavsak', 'Kavşakta geçiş önceliğine uymamak', 602.0],
    ['arkadanCarpma', 'Aynı istikamette ve aynı şeritte giderken önündeki araca arkadan çarpmak', 587.7],
    ['durIsareti', 'Yetkili memurun dur işaretinde geçmek', 573.4],
    ['sagaDonus', 'Sağa dönüş kurallarına uymamak', 563.0],
    ['solaDonus', 'Sola dönüş kurallarına uymamak', 552.4],
    ['geriManevra', 'Geri manevra kurallarına uymamak', 542.0],
    ['gecmeKurali', 'Geçme (sollama) kurallarına uymamak', 531.4],
    ['gecisOnceligi', 'Geçiş önceliğine uymamak', 520.5],
    ['parkEtme', 'Park etme kurallarına uymamak', 509.6],
    ['duraklama', 'Duraklama kurallarına uymamak', 499.1],
    ['parkHalindeki', 'Kurallara uygun olarak park edilmiş araca çarpmak', 488.6],
  ];
  const CHECK_X = { A: 184.9, B: 409.9 };

  // Hız ve fren izi: değer birimin (km/s, m) soluna sağa yaslı yazılır
  const SPEED = { A: { right: 221, left: 192, y: 465 }, B: { right: 396, left: 330, y: 465 } };
  const BRAKE = { A: { right: 230, left: 192, y: 456 }, B: { right: 405, left: 356, y: 456 } };

  // 8. Yeşil Kart
  const GREEN = {
    yesilKartNo: { label: 'Yeşil Kart No', x: 278, y: 423, right: 403 },
    ulke: { label: 'Ülke', x: 291, y: 411, right: 403 },
    pasaport: { label: 'Pasaport No', x: 278, y: 402, right: 403 },
  };

  // 9. İlk darbe: her tarafta üç araç türü çizimi var (ön yukarıda). Sınır kutuları PDF'ten ölçüldü.
  const VEHICLES = {
    A: {
      motosiklet: { x0: 62, x1: 79, y0: 318, y1: 360 },
      otomobil: { x0: 122, x1: 150, y0: 312, y1: 366 },
      agir: { x0: 205, x1: 239, y0: 306, y1: 372 },
    },
    B: {
      agir: { x0: 356, x1: 391, y0: 306, y1: 372 },
      otomobil: { x0: 446, x1: 473, y0: 312, y1: 366 },
      motosiklet: { x0: 517, x1: 533, y0: 318, y1: 360 },
    },
  };
  const VEHICLE_TYPES = [
    ['otomobil', 'Otomobil'],
    ['motosiklet', 'Motosiklet'],
    ['agir', 'Kamyon, otobüs, minibüs'],
  ];
  const IMPACT_POINTS = ['on', 'onSag', 'sag', 'arkaSag', 'arka', 'arkaSol', 'sol', 'onSol'];

  // 10. Kroki alanı, 11. görüş alanları
  const SKETCH_BOX = { x: 18, y: 134, w: 559, h: 141 };
  const OPINION = { A: { x: 21, right: 294 }, B: { x: 303, right: 576 }, lines: [110.6, 100.1, 89.6, 78.4, 67.6] };

  const INK = [0.05, 0.12, 0.45]; // koyu mavi: elle yazıdan ayırt edilsin

  function fillTutanak(PDFLib, fontkit, pdfBytes, fontBytes, data, sketchPng) {
    const { PDFDocument, rgb } = PDFLib;
    const color = rgb(INK[0], INK[1], INK[2]);
    return PDFDocument.load(pdfBytes).then(async (pdf) => {
      pdf.registerFontkit(fontkit);
      const font = await pdf.embedFont(fontBytes, { subset: true });
      const page = pdf.getPages()[1];
      const width = (t, s) => font.widthOfTextAtSize(t, s);
      const labelEnd = (label, x) => x + width(label, SIZE) + 3;

      // Metni verilen genişliğe sığdır (gerekirse küçült, en sonda kısalt)
      function fit(text, maxW) {
        let s = SIZE;
        while (s > MIN_SIZE && width(text, s) > maxW) s -= 0.2;
        let t = text;
        while (t.length > 1 && width(t, s) > maxW) t = t.slice(0, -2) + '…';
        return { t, s };
      }
      function put(text, x, y, right) {
        text = clean(text);
        if (!text) return;
        const { t, s } = fit(text, right - x);
        page.drawText(t, { x, y, size: s, font, color });
      }
      function putRight(text, rightX, y, leftX) {
        text = clean(text);
        if (!text) return;
        const { t, s } = fit(text, rightX - leftX);
        page.drawText(t, { x: rightX - width(t, s), y, size: s, font, color });
      }
      // Kelime kaydırma: en fazla n satır
      function wrap(text, maxW, n) {
        const words = clean(text).split(/\s+/).filter(Boolean);
        const lines = [];
        let cur = '';
        for (const w of words) {
          const next = cur ? cur + ' ' + w : w;
          if (width(next, SIZE) <= maxW) cur = next;
          else {
            if (cur) lines.push(cur);
            cur = w;
          }
        }
        if (cur) lines.push(cur);
        if (lines.length > n) {
          const kept = lines.slice(0, n);
          kept[n - 1] = fit(lines.slice(n - 1).join(' '), maxW).t;
          return kept;
        }
        return lines;
      }

      const g = data.genel || {};
      for (const [k, f] of Object.entries(GENERAL)) put(g[k], labelEnd(f.label, f.x), f.y, f.right);

      (data.taniklar || []).slice(0, 2).forEach((w, i) => {
        const y = WITNESS_ROWS[i];
        put(w.ad, WITNESS_COLS.ad[0], y, WITNESS_COLS.ad[1]);
        put(w.adres, WITNESS_COLS.adres[0], y, WITNESS_COLS.adres[1]);
        put(w.tel, WITNESS_COLS.tel[0], y, WITNESS_COLS.tel[1]);
      });

      for (const side of ['A', 'B']) {
        const v = data[side] || {};
        const col = SIDE_X[side];
        for (const [key, label, y, lines] of SIDE) {
          const x = labelEnd(label, col.x);
          if (lines === 2) {
            const ls = wrap(v[key], col.right - x, 2);
            ls.forEach((l, i) => put(l, i === 0 ? x : col.x + 2, y - i * 9, col.right));
          } else put(v[key], x, y, col.right);
        }

        // 7. kutucuklar
        const checks = v.durumlar || [];
        for (const [key, , cy] of CIRCUMSTANCES) {
          if (!checks.includes(key)) continue;
          const cx = CHECK_X[side];
          const d = 3.2;
          page.drawLine({ start: { x: cx - d, y: cy - d }, end: { x: cx + d, y: cy + d }, thickness: 1.1, color });
          page.drawLine({ start: { x: cx - d, y: cy + d }, end: { x: cx + d, y: cy - d }, thickness: 1.1, color });
        }
        putRight(v.hiz, SPEED[side].right, SPEED[side].y, SPEED[side].left);
        putRight(v.frenIzi, BRAKE[side].right, BRAKE[side].y, BRAKE[side].left);

        // 9. ilk darbe oku
        const box = VEHICLES[side][v.aracTuru] || VEHICLES[side].otomobil;
        if (IMPACT_POINTS.includes(v.darbe)) drawImpactArrow(page, box, v.darbe, color);

        // 11. görüş
        wrap(v.gorus, OPINION[side].right - OPINION[side].x, OPINION.lines.length).forEach((l, i) =>
          put(l, OPINION[side].x, OPINION.lines[i], OPINION[side].right)
        );
      }

      // 8. Yeşil Kart (yalnızca doluysa)
      const gk = data.yesilKart || {};
      for (const [k, f] of Object.entries(GREEN)) put(gk[k], labelEnd(f.label, f.x), f.y, f.right);

      // 10. kroki
      if (sketchPng) {
        const img = await pdf.embedPng(sketchPng);
        const scale = Math.min(SKETCH_BOX.w / img.width, SKETCH_BOX.h / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        page.drawImage(img, { x: SKETCH_BOX.x + (SKETCH_BOX.w - w) / 2, y: SKETCH_BOX.y + (SKETCH_BOX.h - h) / 2, width: w, height: h });
      }

      pdf.setTitle('Maddi Hasarlı Trafik Kazası Tespit Tutanağı');
      pdf.setProducer('Hande Sigorta (pdf-lib)');
      return pdf.save();
    });
  }

  // Ok: aracın dışından, darbe noktasına doğru (ön yukarıda; araç sağı = sayfada sağ)
  function drawImpactArrow(page, box, pos, color) {
    const cx = (box.x0 + box.x1) / 2;
    const cy = (box.y0 + box.y1) / 2;
    const W = (box.x1 - box.x0) / 2;
    const L = (box.y1 - box.y0) / 2;
    const c = Math.min(8, L / 3); // köşeler için ön/arka uçtan içeri
    const tips = {
      on: [0, L], onSag: [W, L - c], sag: [W, 0], arkaSag: [W, -L + c],
      arka: [0, -L], arkaSol: [-W, -L + c], sol: [-W, 0], onSol: [-W, L - c],
    };
    const dirs = {
      on: [0, 1], onSag: [0.7, 0.7], sag: [1, 0], arkaSag: [0.7, -0.7],
      arka: [0, -1], arkaSol: [-0.7, -0.7], sol: [-1, 0], onSol: [-0.7, 0.7],
    };
    const [tx, ty] = tips[pos];
    const [dx, dy] = dirs[pos];
    const tip = { x: cx + tx + dx * 1.5, y: cy + ty + dy * 1.5 };
    const len = 13; // 9. bölüm kutusunun (y 289–387) dışına taşmasın
    const tail = { x: tip.x + dx * len, y: tip.y + dy * len };
    page.drawLine({ start: tail, end: tip, thickness: 1.6, color });
    // ok başı
    const ang = Math.atan2(tip.y - tail.y, tip.x - tail.x);
    for (const off of [-0.5, 0.5]) {
      page.drawLine({
        start: tip,
        end: { x: tip.x - 5 * Math.cos(ang + off), y: tip.y - 5 * Math.sin(ang + off) },
        thickness: 1.6,
        color,
      });
    }
  }

  function clean(v) {
    return String(v == null ? '' : v).replace(/[\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim();
  }

  return { fillTutanak, CIRCUMSTANCES, IMPACT_POINTS, VEHICLE_TYPES };
});
