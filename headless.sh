#!/usr/bin/env bash
# Hande Sigorta Prototip - Headless (Ubuntu Server, ekransız)
# Tarayıcı açmaz, Enter beklemez; SSH oturumu kapansa da çalışmaya devam eder.
#
#   ./headless.sh start     başlat (varsayılan)
#   ./headless.sh stop      durdur (durdur.sh'yi çağırır)
#   ./headless.sh restart   yeniden başlat
#   ./headless.sh status    çalışıyor mu?
#   ./headless.sh log       sunucu günlüğünü canlı izle
#
# Varsayılan olarak yalnızca sunucunun kendisinden erişilir (127.0.0.1).
# Kendi bilgisayarınızdan açmak için SSH tüneli kullanın:
#   ssh -L 3030:localhost:3030 kullanici@sunucu   ->  http://localhost:3030
# /yonetim sayfaları e-posta + şifre ister (prototip/hesaplar.json), ama bağlantı düz HTTP'dir:
# HOST=0.0.0.0 yalnızca güvenilir ağda kullanılır.
set -u

PORT="${PORT:-3030}"
HOST="${HOST:-127.0.0.1}"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOG="$DIR/prototip/.prototip.log"

port_listening() {
  ss -ltn 2>/dev/null | awk 'NR>1 {print $4}' | grep -qE "[:.]${PORT}\$"
}

start() {
  if ! command -v node >/dev/null 2>&1; then
    echo "[HATA] Node.js bulunamadı. Kurulum: sudo apt install nodejs (18 veya üstü)" >&2
    exit 1
  fi
  local major
  major="$(node -p 'process.versions.node.split(".")[0]')"
  if [ "$major" -lt 18 ]; then
    echo "[HATA] Node.js $major çok eski, en az 18 gerekir." >&2
    exit 1
  fi
  if [ "$(id -u)" -eq 0 ]; then
    echo "[HATA] sudo/root ile çalıştırmayın; dosyalar root'a geçer. Normal kullanıcıyla çalıştırın." >&2
    exit 1
  fi
  if port_listening; then
    echo "Zaten çalışıyor: http://$HOST:$PORT"
    exit 0
  fi
  if ! { : >>"$LOG"; } 2>/dev/null; then
    echo "[HATA] $LOG dosyasına yazılamıyor (dosya başka kullanıcıya ait)." >&2
    echo "Düzeltmek için: sudo chown -R $(id -un): $DIR" >&2
    exit 1
  fi
  if [ "$HOST" != "127.0.0.1" ] && [ "$HOST" != "localhost" ]; then
    echo "[UYARI] HOST=$HOST: site ve /yonetim girişi ağa açılıyor (düz HTTP, şifre ağda okunabilir)."
  fi

  cd "$DIR/prototip" || exit 1
  HOST="$HOST" PORT="$PORT" setsid nohup node server.js >>"$LOG" 2>&1 </dev/null &

  for _ in $(seq 20); do
    if port_listening; then
      echo "Çalışıyor: http://$HOST:$PORT  (günlük: $LOG)"
      exit 0
    fi
    sleep 0.5
  done
  echo "[HATA] Sunucu başlamadı. Son günlük satırları:" >&2
  tail -n 20 "$LOG" >&2
  exit 1
}

case "${1:-start}" in
start) start ;;
stop) "$DIR/durdur.sh" ;;
restart) "$DIR/durdur.sh" && start ;;
status)
  if port_listening; then echo "Çalışıyor (port $PORT)"; else echo "Kapalı"; exit 1; fi
  ;;
log) touch "$LOG" && tail -n 50 -f "$LOG" ;;
*)
  echo "Kullanım: $0 {start|stop|restart|status|log}" >&2
  exit 2
  ;;
esac
