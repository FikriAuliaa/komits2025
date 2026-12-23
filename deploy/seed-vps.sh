#!/usr/bin/env bash
# Mengisi data awal (seed + import-legacy) ke database & storage di VPS, dijalankan dari LAPTOP.
#
#   bash deploy/seed-vps.sh root@203.0.113.10        # atau user lain yang bisa membaca /opt/komits2025/.env
#   SKRIP=isi-penerima bash deploy/seed-vps.sh root@203.0.113.10   # hanya menjalankan satu skrip npm
#
# Cara kerja: membuka SSH tunnel ke Postgres & storage di VPS (port hanya terbuka untuk localhost VPS),
# membaca kredensial dari /opt/komits2025/.env di VPS, lalu menjalankan npm run seed & import-legacy.
# Aman diulang (kedua skrip hanya mengisi yang belum ada). .env lokal tidak diubah.

set -euo pipefail

TARGET="${1:?Pakai: bash deploy/seed-vps.sh user@IP-VPS [port-ssh]}"
SSH_PORT="${2:-22}"
LOCAL_DB=15432
LOCAL_S3=18333

cd "$(dirname "$0")/.."

echo "==> Membaca konfigurasi dari VPS"
REMOTE_ENV=$(ssh -p "$SSH_PORT" "$TARGET" 'cat /opt/komits2025/.env')
get() { printf '%s\n' "$REMOTE_ENV" | sed -n "s/^$1=//p" | tail -1; }

echo "==> Membuka SSH tunnel (DB -> localhost:$LOCAL_DB, storage -> localhost:$LOCAL_S3)"
ssh -p "$SSH_PORT" -N -o ExitOnForwardFailure=yes \
  -L "$LOCAL_DB:localhost:5432" -L "$LOCAL_S3:localhost:8333" "$TARGET" &
TUNNEL_PID=$!
trap 'kill $TUNNEL_PID 2>/dev/null || true' EXIT
sleep 3
kill -0 "$TUNNEL_PID" 2>/dev/null || { echo "Tunnel gagal dibuka." >&2; exit 1; }

PAYLOAD_SECRET="$(get PAYLOAD_SECRET)"
NEXT_PUBLIC_SERVER_URL="$(get NEXT_PUBLIC_SERVER_URL)"
DATABASE_URL="postgres://$(get POSTGRES_USER):$(get POSTGRES_PASSWORD)@localhost:$LOCAL_DB/$(get POSTGRES_DB)"
S3_BUCKET="$(get S3_BUCKET)"
S3_REGION="$(get S3_REGION)"
S3_ENDPOINT="http://localhost:$LOCAL_S3"
S3_ACCESS_KEY_ID="$(get S3_ACCESS_KEY_ID)"
S3_SECRET_ACCESS_KEY="$(get S3_SECRET_ACCESS_KEY)"
S3_FORCE_PATH_STYLE=true
export PAYLOAD_SECRET NEXT_PUBLIC_SERVER_URL DATABASE_URL S3_BUCKET S3_REGION S3_ENDPOINT \
  S3_ACCESS_KEY_ID S3_SECRET_ACCESS_KEY S3_FORCE_PATH_STYLE

if [ -n "${SKRIP:-}" ]; then
  echo "==> npm run $SKRIP"
  npm run "$SKRIP"
else
  echo "==> Seed"
  npm run seed
  echo "==> Import PDF & flyer dari situs lama"
  npm run import-legacy
fi
echo "==> Selesai"
