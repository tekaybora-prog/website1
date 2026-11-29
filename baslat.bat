@echo off
chcp 65001 >nul
setlocal
title Hande Sigorta Prototip - Baslat
set "PORT=3030"
set "URL=http://localhost:%PORT%"
cd /d "%~dp0prototip"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo [HATA] Node.js bulunamadı. https://nodejs.org adresinden LTS sürümünü kurup tekrar deneyin.
  echo.
  pause
  exit /b 1
)

powershell -NoProfile -Command "if (Get-NetTCPConnection -LocalPort %PORT% -State Listen -ErrorAction SilentlyContinue) { exit 0 } else { exit 1 }"
if not errorlevel 1 (
  echo Prototip zaten çalışıyor: %URL%
  start "" "%URL%"
  timeout /t 3 >nul
  exit /b 0
)

echo Prototip başlatılıyor...
start "Hande Sigorta Prototip - kapatmak icin durdur.bat" /min node server.js

rem Sunucunun açılmasını bekle (en fazla ~10 saniye)
set /a TRIES=0
:bekle
set /a TRIES+=1
powershell -NoProfile -Command "if (Get-NetTCPConnection -LocalPort %PORT% -State Listen -ErrorAction SilentlyContinue) { exit 0 } else { Start-Sleep -Milliseconds 500; exit 1 }"
if not errorlevel 1 goto hazir
if %TRIES% lss 20 goto bekle
echo [HATA] Sunucu başlamadı. Küçültülmüş pencereyi açıp hata mesajına bakın.
pause
exit /b 1

:hazir
echo Çalışıyor: %URL%
echo Durdurmak için: durdur.bat
start "" "%URL%"
timeout /t 3 >nul
exit /b 0
