# shellcheck shell=bash
# Fungsi bersama untuk backup.sh, pulihkan.sh, dan cek-server.sh. Di-source, bukan dijalankan.
# Di VPS semua skrip ini ada di /opt/komits2025/bin (disalin otomatis oleh workflow Deploy).

# -E: trap ERR juga berlaku di dalam fungsi (mis. kegagalan restic).
set -Eeuo pipefail

APP_DIR="${APP_DIR:-/opt/komits2025}"
# docker compose membaca COMPOSE_FILE (boleh beberapa file, dipisah ":") dan COMPOSE_PROJECT_NAME.
export COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"
BACKUP_DIR="${BACKUP_DIR:-/var/backups/komits2025}"
RESTIC_IMAGE=restic/restic:0.17.3
RCLONE_IMAGE=rclone/rclone:1.68

cd "$APP_DIR"

# Nilai dari .env aplikasi (database, storage) dan operasional.env (backup, notifikasi).
baca_env() {
  set -a
  # shellcheck disable=SC1091
  . ./.env
  # shellcheck disable=SC1091
  if [ -f operasional.env ]; then . ./operasional.env; fi
  set +a
}

dc() { docker compose "$@"; }

# Network Docker tempat service storage berada, agar rclone bisa memanggil http://storage:8333.
network_storage() {
  docker inspect -f '{{range $k, $v := .NetworkSettings.Networks}}{{$k}} {{end}}' "$(dc ps -q storage)" | awk '{print $1}'
}

# Container dijalankan sebagai user pemanggil agar file di $BACKUP_DIR tidak dimiliki root.
restic() {
  docker run --rm -i --user "$(id -u):$(id -g)" --hostname komits2025 \
    -e RESTIC_PASSWORD -e RESTIC_REPOSITORY="${RESTIC_REPOSITORY:-/backup/restic}" \
    -e RESTIC_CACHE_DIR=/backup/.cache -e AWS_ACCESS_KEY_ID -e AWS_SECRET_ACCESS_KEY -e AWS_DEFAULT_REGION \
    -v "$BACKUP_DIR:/backup" "$RESTIC_IMAGE" "$@"
}

rclone_storage() {
  docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp --network "$(network_storage)" \
    -v "$BACKUP_DIR:/backup" "$RCLONE_IMAGE" "$@" \
    --s3-provider Other --s3-endpoint http://storage:8333 --s3-force-path-style \
    --s3-access-key-id "$S3_ACCESS_KEY_ID" --s3-secret-access-key "$S3_SECRET_ACCESS_KEY"
}

# Kirim pesan ke Telegram bila TELEGRAM_BOT_TOKEN dan TELEGRAM_CHAT_ID diisi di operasional.env.
kabari() {
  echo "$1"
  if [ -n "${TELEGRAM_BOT_TOKEN:-}" ] && [ -n "${TELEGRAM_CHAT_ID:-}" ]; then
    curl -fsS -m 15 "https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage" \
      --data-urlencode "chat_id=${TELEGRAM_CHAT_ID}" --data-urlencode "text=[KOMITS 2025] $1" >/dev/null || true
  fi
}
