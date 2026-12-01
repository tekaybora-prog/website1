# 10 · Yasal ve Uyum

> Bu dosyadaki bilgiler genel bilgidir, hukuki görüş değildir. Güncel yükümlülükler için AXA'ya ve bir hukukçuya danışılmalı.

## Sitede bulunması gerekenler

- [~] KVKK aydınlatma metni: taslak `/kvkk` (2026-12-01)
- [ ] Açık rıza metni (form). Teklif için hukuki sebep "sözleşmenin kurulması" (md. 5/2-c) olarak yazıldı; formdaki onay kutusu metni hukukçuyla netleşmeli
- [~] Ayrı, isteğe bağlı ticari ileti onayı: taslak `/ticari-ileti-onayi`, formda bağlantılı
- [~] Çerez bildirimi ve çerez tercihleri: tam ekran panel + `/cerez-politikasi`. Google Haritalar listede. Yayın sürümünde rıza kayıtları saklanmalı
- [~] Gizlilik politikası: taslak `/gizlilik-politikasi`
- [ ] Acente unvanı ve levha kayıt numarası (alt bilgide yer tutucu)
- [ ] Bağlı olunan sigorta şirketi ve yetkiler (Yönetmelik md. 19/6: sitede yayımlanmalı)

`[~]` = taslak hazır, hukukçu/AXA kontrolü bekliyor.

## Dayanaklar (2026-12-01 araştırması)

- **KVKK Çerez Uygulamaları Hakkında Rehber** (2022, Temmuz 2025 güncellemesi): https://kvkk.gov.tr/Icerik/7353/Cerez-Uygulamalari-Hakkinda-Rehber. Kabul / Ret / Tercihler eşit görünmeli, rıza gerektiren çerezler varsayılan kapalı, geri alma kolay, rıza hizmetin ön şartı yapılamaz (çerez duvarı), rıza kayıtları saklanmalı.
- **Sigorta Acenteleri Yönetmeliği** (22.01.2025 değişikliği): md. 19/1 internet sayfasında unvan; 19/3 yanıltıcı logo/unvan yasak; 19/6 aracılık edilen şirketler ve yetkiler sitede yayımlanır. Levha sorgu: https://sigorta.tobb.org.tr/publicagencylicenselist
- **Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ**: yazılı, KEP, güvenli e-imza, mobil imza, kayıtlı e-posta; en geç 30 gün, ücretsiz.
- Yapı örnekleri: AXA, Allianz, Türkiye Sigorta aydınlatma ve çerez metinleri (yalnızca başlık sırası ve işlev)

## Sorulacaklar

| Soru | Kime |
|---|---|
| İYS kaydı gerekiyor mu? | Hukukçu / AXA |
| Veri saklama süresi ne olmalı? | Hukukçu |
| Form verisinin AXA ile paylaşımı, veri sorumluluğu | AXA |
| AXA logo/ad kullanımı ve acente logosu kuralları | AXA (bkz. [06](06-marka-ve-tasarim.md)) |
| Ürün metinlerinin AXA onayı gerektirip gerektirmediği | AXA |

## Güvenlik ilkeleri

- Şifre, kullanıcı adı ve oturum bağlantıları (`cpsess…`) yazılı olarak hiçbir yerde paylaşılmaz. Ekran görüntüsü yeterlidir.
- Daha önce sohbette paylaşılmış cPanel şifresi **değiştirilmeli**.
- WordPress, tema ve eklentiler güncel tutulur. Düzenli yedekleme yapılır.
