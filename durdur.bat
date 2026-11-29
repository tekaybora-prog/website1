@echo off
chcp 65001 >nul
setlocal
title Hande Sigorta Prototip - Durdur
set "PORT=3030"

rem Yalnızca 3030 portunu dinleyen node.exe sürecini kapatır; başka programlara dokunmaz.
powershell -NoProfile -Command ^
  "$c = Get-NetTCPConnection -LocalPort %PORT% -State Listen -ErrorAction SilentlyContinue;" ^
  "if (-not $c) { Write-Host 'Prototip zaten kapalı.'; exit 0 }" ^
  "$done = $false;" ^
  "foreach ($id in ($c.OwningProcess | Sort-Object -Unique)) {" ^
  "  $p = Get-Process -Id $id -ErrorAction SilentlyContinue;" ^
  "  if ($p -and $p.ProcessName -eq 'node') { Stop-Process -Id $id -Force; $done = $true; Write-Host ('Prototip durduruldu (PID ' + $id + ').') }" ^
  "  elseif ($p) { Write-Host ('Port %PORT% baska bir program tarafindan kullaniliyor: ' + $p.ProcessName + '. Dokunulmadi.') }" ^
  "}"

timeout /t 3 >nul
exit /b 0
