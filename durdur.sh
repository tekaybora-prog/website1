#!/usr/bin/env bash
# Hande Sigorta Prototip - Durdur (Linux / macOS)
# Windows'taki durdur.bat dosyasının karşılığıdır.
# Yalnızca 3030 portunu dinleyen node sürecini kapatır; başka programlara dokunmaz.
set -u

PORT=3030

# 3030 portunu dinleyen süreçlerin PID listesi
port_pids() {
  if command -v ss >/dev/null 2>&1; then
    ss -ltnp 2>/dev/null | awk -v p=":$PORT" '$4 ~ p"$"' | grep -oE 'pid=[0-9]+' | cut -d= -f2 | sort -u
  else
    lsof -nP -t -iTCP:"$PORT" -sTCP:LISTEN 2>/dev/null | sort -u
  fi
}

# Sürecin çalıştırılabilir dosya adı (node / nodejs)
proc_name() {
  local pid="$1" name=""
  if [ -r "/proc/$pid/exe" ]; then
    name="$(basename "$(readlink "/proc/$pid/exe" 2>/dev/null)")"
  fi
  if [ -z "$name" ]; then
    name="$(ps -p "$pid" -o comm= 2>/dev/null | tr -d ' ')"
  fi
  # Bazı Linux sistemlerinde ps, "node-MainThread" gibi bir ad döndürebilir
  printf '%s' "${name%%-MainThread}"
}

PIDS="$(port_pids)"

if [ -z "$PIDS" ]; then
  echo "Prototip zaten kapalı."
  exit 0
fi

STOPPED=0
for PID in $PIDS; do
  NAME="$(proc_name "$PID")"
  case "$NAME" in
  node | nodejs)
    kill "$PID" 2>/dev/null
    # Kapanması için kısa süre bekle, kapanmazsa zorla kapat
    for _ in 1 2 3 4 5 6; do
      kill -0 "$PID" 2>/dev/null || break
      sleep 0.5
    done
    if kill -0 "$PID" 2>/dev/null; then
      kill -9 "$PID" 2>/dev/null
    fi
    echo "Prototip durduruldu (PID $PID)."
    STOPPED=1
    ;;
  "")
    ;;
  *)
    echo "Port $PORT başka bir program tarafından kullanılıyor: $NAME. Dokunulmadı."
    ;;
  esac
done

if [ "$STOPPED" -eq 0 ]; then
  echo "3030 portunda kapatılacak node süreci bulunamadı."
fi

sleep 1
exit 0
