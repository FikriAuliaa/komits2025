#!/usr/bin/env bash
# Backup database + semua file unggahan ke repositori restic (terenkripsi).
#
#   /opt/komits2025/bin/backup.sh                 # backup harian (dijalankan cron)
#   /opt/komits2025/bin/backup.sh sebelum-deploy  # dipanggil workflow Deploy sebelum versi baru dijalankan
#
# Repositori default: /var/backups/komits2025/restic (di server ini). Agar ada salinan di luar server,
# isi RESTIC_REPOSITORY (mis. Cloudflare R2) di operasional.env atau tarik salinannya dengan tarik-backup.sh.
# Retensi: 7 harian, 4 mingguan, 6 bulanan. Panduan lengkap: docs/backup-dan-migrasi.md

# shellcheck source=deploy/lib-operasional.sh
. "$(dirname "$0")/lib-operasional.sh"
baca_env

LABEL="${1:-harian}"
: "${RESTIC_PASSWORD:?RESTIC_PASSWORD belum diisi di $APP_DIR/operasional.env (jalankan pasang-operasional.sh)}"

gagal() {
  kabari "Backup ($LABEL) GAGAL di baris $1. Cek log: $BACKUP_DIR/backup.log"
  if [ -n "${HEALTHCHECK_URL:-}" ]; then curl -fsS -m 10 --retry 3 "$HEALTHCHECK_URL/fail" >/dev/null || true; fi
}
trap 'gagal $LINENO' ERR

STAGING="$BACKUP_DIR/staging"
rm -rf "${STAGING:?}"
mkdir -p "$STAGING/berkas"

echo "==> $(date '+%F %T') backup $LABEL"

echo "==> Database"
dc exec -T postgres pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc > "$STAGING/database.dump"
[ -s "$STAGING/database.dump" ]

echo "==> File unggahan (bucket $S3_BUCKET)"
rclone_storage copy ":s3:$S3_BUCKET" /backup/staging/berkas
JUMLAH_FILE=$(find "$STAGING/berkas" -type f | wc -l | tr -d ' ')
echo "    $JUMLAH_FILE file"

echo "==> Simpan ke restic"
restic cat config >/dev/null 2>&1 || restic init
restic backup --tag "$LABEL" /backup/staging
restic forget --keep-daily 7 --keep-weekly 4 --keep-monthly 6 --prune

rm -rf "${STAGING:?}"
UKURAN=$(du -sh "$BACKUP_DIR" | cut -f1)
echo "==> Selesai: $JUMLAH_FILE file + database. Ukuran folder backup: $UKURAN"
if [ -n "${HEALTHCHECK_URL:-}" ]; then curl -fsS -m 10 --retry 3 "$HEALTHCHECK_URL" >/dev/null || true; fi
