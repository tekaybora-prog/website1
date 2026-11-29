#!/usr/bin/env bash
# Hande Sigorta Prototip - Başlat (Linux / macOS)
# Windows'taki baslat.bat dosyasının karşılığıdır.
set -u

PORT=3030
URL="http://localhost:$PORT"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOG="$DIR/prototip/.prototip.log"

cd "$DIR/prototip" || exit 1

# 3030 portunu bir program dinliyor mu?
port_listening() {
  if command -v ss >/dev/null 2>&1; then
    ss -ltn 2>/dev/null | awk 'NR>1 {print $4}' | grep -qE "[:.]${PORT}\$"
  else
    lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1
  fi
}

# URL'yi varsayılan tarayıcıda aç
open_url() {
  if command -v xdg-open >/dev/null 2>&1; then
    xdg-open "$1" >/dev/null 2>&1 &
  elif command -v open >/dev/null 2>&1; then
    open "$1" >/dev/null 2>&1 &
  else
    echo "Tarayıcı kendiliğinden açılamadı. Adresi elle açın: $1"
  fi
}

if ! command -v node >/dev/null 2>&1; then
  echo
  echo "[HATA] Node.js bulunamadı. https://nodejs.org adresinden LTS sürümünü kurup tekrar deneyin."
  echo
  read -r -p "Kapatmak için Enter'a basın..." _
  exit 1
fi

if port_listening; then
  echo "Prototip zaten çalışıyor: $URL"
  open_url "$URL"
  sleep 3
  exit 0
fi

echo "Prototip başlatılıyor..."
nohup node server.js >>"$LOG" 2>&1 &
SERVER_PID=$!
disown "$SERVER_PID" 2>/dev/null || true

# Sunucunun açılmasını bekle (en fazla ~10 saniye)
TRIES=0
while [ "$TRIES" -lt 20 ]; do
  TRIES=$((TRIES + 1))
  if port_listening; then
    echo "Çalışıyor: $URL"
    echo "Durdurmak için: ./durdur.sh"
    open_url "$URL"
    sleep 3
    exit 0
  fi
  sleep 0.5
done

echo "[HATA] Sunucu başlamadı. Hata mesajı için $LOG dosyasına bakın."
read -r -p "Kapatmak için Enter'a basın..." _
exit 1
