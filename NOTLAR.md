# Eklenecekler
- (Şu an bekleyen madde yok. 2026-12-01'de işlenen maddeler: NOTLAR/2026-12-01_NOTLAR.md)

# İleri Planlar
> 2026-12-01: Aşağıdaki iki madde planlandı, henüz uygulanmadı. Belgeler: `docs/plans/` (önce `README.md`). Verilen kararlar `07`, açık konular `08` içinde.
- Bir admin paneli yapılacak. Bu paenl henüz basit bir şkilde erişilebilir olacak, ancak ilerleyen zamanlarda, e-mal 2-Step Authentication ile korumalı bir admin giriş (e-mail ve şifre, ve sonrasında e-posta onay kodu), özelliğine sahip olacak. Burada, websitenin, güncel poliçe seçenekleri, iletişim bilgileri, sayfaların ve sekmelerinin görünürlükleri, sayfa içerikleri gibi şeylerin, kolaylıkla elle değiştirilip, yüklenebileceği özellikler olacak. Panel, harici bir betik ile çalıştırılabilir.
- Bir önceki maddede belirtiln farklı betikleri, tek bir shell/bat ile daemon olarak çalıştırabilen/durdurabilen tek halde bir program geliştirilecek. Böylelikle, bu proje kütüğü, kolaylıkla birden fazla bilgisayara bir arada çalışabilmeleri için (kimisi anasayfayı, kimisi admin panelini, kimisi de güvenli veri tabanları) dağıtılabilinecek. Ancak bu işlemden önce, önemli stack, donanım ve veriiletişim planları yapılacak.
