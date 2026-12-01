#!/usr/bin/env bash
# Hande Sigorta Prototip - Güncelle (Linux / macOS)
# Windows'taki guncelle.bat dosyasının karşılığıdır.
# GitHub'daki en yeni sürümü indirip bu klasörü günceller.
# Depoya girmeyen dosyalara (prototip/veri, prototip/hesaplar.json, docs/ozel ...) dokunmaz.
set -u -o pipefail

REPO="tekaybora-prog/website1"
BRANCH="main"
PORT="${PORT:-3030}"

fail() {
  echo
  echo "[HATA] $1"
  echo
  read -r -p "Kapatmak için Enter'a basın..." _
  exit 1
}

# Bu dosya güncelleme sırasında değişebilir; bash tüm gövdeyi baştan okusun diye main() içinde.
main() {
  DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
  cd "$DIR" || exit 1

  # Prototip çalışıyorsa önce durdur, güncellemeden sonra yeniden başlat
  RUNNING=0
  if ss -ltn 2>/dev/null | awk 'NR>1 {print $4}' | grep -qE "[:.]${PORT}\$" ||
    lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
    RUNNING=1
    ./durdur.sh
  fi

  if [ -d .git ] && command -v git >/dev/null 2>&1; then
    echo "Git ile güncelleniyor..."
    git pull --ff-only "https://github.com/$REPO.git" "$BRANCH" ||
      fail "Güncelleme yapılamadı. Bu klasördeki dosyalar elle değiştirilmiş olabilir."
  else
    echo "En yeni sürüm indiriliyor..."
    TMP="$(mktemp -d)"
    trap 'rm -rf "$TMP"' EXIT
    curl -fsSL "https://github.com/$REPO/archive/refs/heads/$BRANCH.tar.gz" | tar -xz -C "$TMP" ||
      fail "İndirme başarısız. İnternet bağlantısını kontrol edip tekrar deneyin."
    cp -R "$TMP"/*/. "$DIR"/ || fail "Dosyalar kopyalanamadı."
  fi

  echo "Güncelleme tamamlandı."
  if [ "$RUNNING" -eq 1 ]; then
    ./baslat.sh
  else
    sleep 3
  fi
  exit 0
}

main "$@"
