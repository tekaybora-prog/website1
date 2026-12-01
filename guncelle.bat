@echo off
chcp 65001 >nul
setlocal
title Hande Sigorta Prototip - Guncelle
rem GitHub'daki en yeni sürümü indirip bu klasörü günceller.
rem Depoya girmeyen dosyalara (prototip\veri, prototip\hesaplar.json, docs\ozel ...) dokunmaz.
rem Windows 10 (1803) ve sonrası gerekir: curl.exe ve tar.exe Windows ile gelir.
set "REPO=tekaybora-prog/website1"
set "BRANCH=main"
set "PORT=3030"

rem Bu dosya güncelleme sırasında değişebilir; bu yüzden geçici bir kopyasından çalışır.
if /i not "%~1"=="--kopya" (
  copy /y "%~f0" "%TEMP%\hande-guncelle.bat" >nul
  call "%TEMP%\hande-guncelle.bat" --kopya "%~dp0"
  exit /b
)
set "DIR=%~2"
set "DIR=%DIR:~0,-1%"
cd /d "%DIR%"

rem Prototip çalışıyorsa önce durdur, güncellemeden sonra yeniden başlat
set "RUNNING=0"
powershell -NoProfile -Command "if (Get-NetTCPConnection -LocalPort %PORT% -State Listen -ErrorAction SilentlyContinue) { exit 0 } else { exit 1 }"
if not errorlevel 1 (
  set "RUNNING=1"
  call "%DIR%\durdur.bat"
)

if not exist ".git" goto zip_ile
where git >nul 2>nul
if errorlevel 1 goto zip_ile

echo Git ile güncelleniyor...
git pull --ff-only "https://github.com/%REPO%.git" %BRANCH%
if errorlevel 1 (
  set "MSG=Güncelleme yapılamadı. Bu klasördeki dosyalar elle değiştirilmiş olabilir."
  goto hata
)
goto bitti

:zip_ile
echo En yeni sürüm indiriliyor...
set "TMPD=%TEMP%\hande-guncelle"
if exist "%TMPD%" rmdir /s /q "%TMPD%"
mkdir "%TMPD%"
set "MSG=İndirme başarısız. İnternet bağlantısını kontrol edip tekrar deneyin."
curl.exe -fsSL -o "%TMPD%\paket.zip" "https://github.com/%REPO%/archive/refs/heads/%BRANCH%.zip"
if errorlevel 1 goto hata
tar.exe -xf "%TMPD%\paket.zip" -C "%TMPD%"
if errorlevel 1 goto hata
for /d %%D in ("%TMPD%\*") do set "SRC=%%D"
robocopy "%SRC%" "%DIR%" /E /NFL /NDL /NJH /NJS /NP >nul
if errorlevel 8 (
  set "MSG=Dosyalar kopyalanamadı."
  goto hata
)
rmdir /s /q "%TMPD%"

:bitti
echo Güncelleme tamamlandı.
if "%RUNNING%"=="1" call "%DIR%\baslat.bat"
timeout /t 3 >nul
exit /b 0

:hata
echo.
echo [HATA] %MSG%
echo.
pause
exit /b 1
