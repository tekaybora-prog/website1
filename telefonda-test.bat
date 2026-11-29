@echo off
chcp 65001 >nul
setlocal
title Hande Sigorta Prototip - Telefonda Test
set "PORT=3030"
cd /d "%~dp0prototip"

echo.
echo  Telefonda test modu
echo  -------------------
echo  Prototip, aynı Wi-Fi ağındaki telefonunuzdan açılabilecek şekilde başlatılır.
echo  YALNIZCA ev veya ofis gibi güvendiğiniz bir ağda kullanın. İş bitince durdur.bat çalıştırın.
echo  Windows Güvenlik Duvarı izin isterse yalnızca "Özel ağlar" seçeneğini işaretleyin.
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [HATA] Node.js bulunamadı.
  pause
  exit /b 1
)

powershell -NoProfile -Command "if (Get-NetTCPConnection -LocalPort %PORT% -State Listen -ErrorAction SilentlyContinue) { exit 0 } else { exit 1 }"
if not errorlevel 1 (
  echo Prototip zaten çalışıyor. Önce durdur.bat ile kapatıp bu dosyayı tekrar çalıştırın.
  pause
  exit /b 1
)

set "HOST=0.0.0.0"
start "Hande Sigorta Prototip (telefon testi) - kapatmak icin durdur.bat" /min node server.js
timeout /t 2 /nobreak >nul

echo  Telefonunuzun tarayıcısına aşağıdaki adreslerden birini yazın:
echo.
powershell -NoProfile -Command "Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' -and $_.PrefixOrigin -ne 'WellKnown' } | ForEach-Object { '    http://' + $_.IPAddress + ':%PORT%/kaza-sonrasi    (' + $_.InterfaceAlias + ')' }"
echo.
echo  Telefonda denenecekler:
echo    1. "Kamerayla çek" doğrudan arka kamerayı açıyor mu?
echo    2. "Galeriden seç" ile birden fazla fotoğraf seçilebiliyor mu?
echo    3. Gönderdikten sonra dosya numarası çıkıyor mu?
echo    4. Kırmızı "112" çubuğu arama ekranını açıyor mu? (Aramayı başlatmadan geri dönün.)
echo  Gelen bildirimler bilgisayarda: http://localhost:%PORT%/yonetim/hasar
echo.
pause
