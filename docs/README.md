# docs/: Dosya Kütüğü

Bu klasör, proje boyunca **üretilen** ve **tüketilen** tüm dosyaların tek adresidir.

```
docs/
├── README.md          ← bu dosya (kurallar)
├── proje/             ← proje bilgisi: özet, kararlar, açık işler, konu dosyaları
├── gelen/             ← site sahibinin verdiği dosyalar (Claude TÜKETİR)
│   ├── ekran-goruntuleri/
│   ├── marka/         ← logo, renk, fotoğraf
│   └── icerik/        ← rakamlar, yorumlar, SSS eklemeleri, AXA/hukuk cevapları
├── giden/             ← Claude'un ürettiği teslim dosyaları (site sahibi TÜKETİR)
│   ├── metinler/      ← sayfa metinleri (.md)
│   ├── kod/           ← tema, .htaccess, yönlendirme kuralları
│   └── talimatlar/    ← panelde yapılacak adım adım işlemler
├── plans/             ← ileri planlar: yönetim paneli, dağıtım, güvenlik, veri (bkz. plans/README.md)
├── ozel/              ← işletmeye özel belgeler (DEPOYA GİRMEZ, bkz. ozel/README.md)
└── arsiv/             ← işlenmiş ya da eskimiş dosyalar
```

## Akış

1. **Site sahibi** bir dosya verecekse `gelen/` altındaki ilgili klasöre koyar.
2. **Claude** dosyayı okur, işler ve sonucu ilgili `proje/` dosyasına yazar (ör. logo geldi → `06-marka-ve-tasarim.md` güncellenir). Ardından `acik-isler.md` içinde ilgili kutuyu işaretler.
3. **Claude** bir teslim dosyası üretince `giden/` altına koyar ve aşağıdaki kütük tablosuna ekler.
4. Kullanılan ya da yerine yenisi gelen dosya `arsiv/` klasörüne taşınır. Silinmez.

## Adlandırma

`YYYY-AA-GG_kisa-aciklama.uzanti`

Örnekler:
- `gelen/ekran-goruntuleri/2026-11-28_pagespeed-mobil.png`
- `giden/kod/2026-11-30_htaccess-301.txt`

## Asla konmayacaklar

- Şifre, kullanıcı adı, `cpsess…` oturum bağlantıları, API anahtarları
- Müşterilerin kişisel verileri (form kayıtları, müşteri listeleri). Bunlar WordPress içinde kalır, bu klasöre kopyalanmaz.

Ekran görüntülerinde şifre ya da kişisel veri görünüyorsa, dosya konmadan önce o alan karartılır.

## Kütük

Her yeni dosya buraya bir satır olarak eklenir.

| Tarih | Yön | Dosya | Açıklama | Durum |
|---|---|---|---|---|
| 2026-11-28 | — | `proje/*` | claude.ai sohbetinden aktarılan proje bilgisi | Güncel |
| 2026-11-28 | Giden | `giden/metinler/2026-11-28_hosting-firmasi-sorulari.md` | Hosting firmasına sunucu, PHP, yama, yedek soruları | Gönderilmeyi bekliyor |
| 2026-11-28 | Giden | `../prototip/`, `../baslat.bat`, `../durdur.bat` | Yerel prototip (localhost:3030) | Geri bildirim bekleniyor |
| 2026-11-28 | Giden | `giden/metinler/2026-11-28_stok-fotograf-secimi.md` | 14 stok fotoğraf seçimi | Onaylandı, indirildi |
| 2026-11-28 | Gelen | `../assets/img/` (eski yeri: prototip/public/img/) | Unsplash'tan indirilen 28 dosya (14 fotoğraf × 2 boyut) | Kullanımda |
| 2026-11-28 | Giden | `giden/metinler/2026-11-28_yerli-fotograf-secimi.md` | 7 fotoğrafın yerli görünümlüleriyle değişimi | Onaylandı, indirildi |
| 2026-12-01 | Giden | `ozel/2026-12-01_levha-kayit-ve-axa-ibaresi.md` | Levha kayıt no ve AXA ibaresi: ne, nereden alınır (depoya girmez) | Site sahibinden bilgi bekleniyor |
| 2026-12-01 | — | `proje/14-gitignore-kilavuzu.md`, `../.gitignore` | Depoya girmeyecek dosyalar ve kılavuzu | Güncel |
| 2026-12-01 | — | `plans/*` (9 dosya) | NOTLAR'daki ileri planlar: kapsam, mimari, güvenlik, veri, panel, ziyaretçi arayüzü, verilmiş kararlar, açık konular | Site sahibi onayı bekliyor |
| 2026-12-01 | Giden | `../prototip/yasal.js` | KVKK, gizlilik, çerez, ticari ileti metinleri (taslak) | Hukukçu/AXA kontrolü bekliyor |
