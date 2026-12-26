#!/usr/bin/env bash
# Memulihkan database + file unggahan dari backup restic. Dipakai saat data rusak atau saat pindah server.
#
#   /opt/komits2025/bin/pulihkan.sh             # pulihkan snapshot terbaru
#   /opt/komits2025/bin/pulihkan.sh 1a2b3c4d    # pulihkan snapshot tertentu (lihat: daftar-backup.sh)
#
# PERHATIAN: database di server ini DIHAPUS dan diganti isi backup. Aplikasi berhenti sebentar.
# Ketik PULIHKAN saat diminta, atau jalankan dengan YA=1 untuk melewati konfirmasi.

# shellcheck source=deploy/lib-operasional.sh
. "$(dirname "$0")/lib-operasional.sh"
baca_env

SNAPSHOT="${1:-latest}"
: "${RESTIC_PASSWORD:?RESTIC_PASSWORD belum diisi di $APP_DIR/operasional.env}"

PULIH="$BACKUP_DIR/pulih"
rm -rf "${PULIH:?}"
mkdir -p "$PULIH"

echo "==> Ambil snapshot $SNAPSHOT dari restic"
restic restore "$SNAPSHOT" --target /backup/pulih
DATA="$PULIH/backup/staging"
[ -s "$DATA/database.dump" ] || { echo "database.dump tidak ada di snapshot." >&2; exit 1; }
echo "    $(find "$DATA/berkas" -type f | wc -l | tr -d ' ') file, database $(du -h "$DATA/database.dump" | cut -f1)"

if [ "${YA:-}" != 1 ]; then
  printf 'Database "%s" di server ini akan DIHAPUS dan diganti backup. Ketik PULIHKAN untuk lanjut: ' "$POSTGRES_DB"
  read -r JAWAB
  [ "$JAWAB" = PULIHKAN ] || { echo "Dibatalkan."; exit 1; }
fi

echo "==> Hentikan aplikasi"
dc stop app

echo "==> Ganti database"
dc exec -T postgres psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d postgres \
  -c "DROP DATABASE IF EXISTS \"$POSTGRES_DB\" WITH (FORCE)" \
  -c "CREATE DATABASE \"$POSTGRES_DB\" OWNER \"$POSTGRES_USER\""
dc exec -T postgres pg_restore --no-owner --role="$POSTGRES_USER" -U "$POSTGRES_USER" -d "$POSTGRES_DB" < "$DATA/database.dump"

echo "==> Salin file unggahan ke bucket $S3_BUCKET"
dc up -d storage-init >/dev/null 2>&1 || true
rclone_storage copy /backup/pulih/backup/staging/berkas ":s3:$S3_BUCKET"

echo "==> Jalankan aplikasi"
dc up -d app
rm -rf "${PULIH:?}"
echo "==> Selesai. Cek situs dan panel admin."
