#!/usr/bin/env bash
# Hande Sigorta Prototip - Telefonda Test (Linux / macOS)
# Windows'taki telefonda-test.bat dosyasının karşılığıdır.
set -u

PORT=3030
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOG="$DIR/prototip/.prototip.log"

cd "$DIR/prototip" || exit 1

port_listening() {
  if command -v ss >/dev/null 2>&1; then
    ss -ltn 2>/dev/null | awk 'NR>1 {print $4}' | grep -qE "[:.]${PORT}\$"
  else
    lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1
  fi
}

# Aynı ağdaki cihazların kullanabileceği IPv4 adresleri
# (docker, sanal makine gibi telefonun erişemeyeceği arayüzler atlanır)
local_ipv4() {
  if command -v ip >/dev/null 2>&1; then
    ip -4 -o addr show scope global 2>/dev/null |
      awk '{split($4, a, "/"); print a[1], $2}' |
      grep -vE ' (docker|veth|br-|virbr|tun|tap|cni|flannel|podman)' || true
  elif command -v ifconfig >/dev/null 2>&1; then
    ifconfig 2>/dev/null | awk '/^[a-z]/ {iface=$1} /inet / && $2 != "127.0.0.1" {print $2, iface}' |
      grep -vE ' (docker|veth|br-|virbr|tun|tap)' || true
  fi
}

echo
echo " Telefonda test modu"
echo " -------------------"
echo " Prototip, aynı Wi-Fi ağındaki telefonunuzdan açılabilecek şekilde başlatılır."
echo " YALNIZCA ev veya ofis gibi güvendiğiniz bir ağda kullanın. İş bitince durdur.sh çalıştırın."
echo " Güvenlik duvarı izin isterse yalnızca yerel/özel ağ iznini verin."
echo

if ! command -v node >/dev/null 2>&1; then
  echo "[HATA] Node.js bulunamadı."
  read -r -p "Kapatmak için Enter'a basın..." _
  exit 1
fi

if port_listening; then
  echo "Prototip zaten çalışıyor. Önce durdur.sh ile kapatıp bu dosyayı tekrar çalıştırın."
  read -r -p "Kapatmak için Enter'a basın..." _
  exit 1
fi

export HOST=0.0.0.0
nohup node server.js >>"$LOG" 2>&1 &
SERVER_PID=$!
disown "$SERVER_PID" 2>/dev/null || true
sleep 2

if ! port_listening; then
  echo "[HATA] Sunucu başlamadı. Hata mesajı için $LOG dosyasına bakın."
  read -r -p "Kapatmak için Enter'a basın..." _
  exit 1
fi

echo " Telefonunuzun tarayıcısına aşağıdaki adreslerden birini yazın:"
echo
local_ipv4 | while read -r IP IFACE; do
  echo "    http://$IP:$PORT/kaza-sonrasi    ($IFACE)"
done
echo
echo " Telefonda denenecekler:"
echo "   1. \"Kamerayla çek\" doğrudan arka kamerayı açıyor mu?"
echo "   2. \"Galeriden seç\" ile birden fazla fotoğraf seçilebiliyor mu?"
echo "   3. Gönderdikten sonra dosya numarası çıkıyor mu?"
echo "   4. Kırmızı \"112\" çubuğu arama ekranını açıyor mu? (Aramayı başlatmadan geri dönün.)"
echo " Gelen bildirimler bilgisayarda: http://localhost:$PORT/yonetim/hasar"
echo
read -r -p "Kapatmak için Enter'a basın..." _
