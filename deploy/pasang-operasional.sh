#!/usr/bin/env bash
# Memasang backup otomatis dan pemeriksaan server. Jalankan SEKALI sebagai root di VPS,
# setelah workflow Deploy pernah berjalan (skrip-skripnya disalin ke /opt/komits2025/bin):
#
#   sudo bash /opt/komits2025/bin/pasang-operasional.sh
#
# Aman dijalankan ulang: kata sandi backup yang sudah ada tidak diganti.
#
# Yang dilakukan:
#   1. Folder /var/backups/komits2025 (milik user deploy)
#   2. /opt/komits2025/operasional.env berisi kata sandi restic acak (tampil sekali, SIMPAN di luar server)
#   3. Cron: backup tiap malam 02.30 WIB, cek-server tiap 15 menit; logrotate untuk log keduanya
#   4. Backup pertama langsung dijalankan

set -euo pipefail

APP_DIR=/opt/komits2025
DEPLOY_USER=deploy
BACKUP_DIR=/var/backups/komits2025
ENV_OPS="$APP_DIR/operasional.env"

[ "$(id -u)" -eq 0 ] || { echo "Jalankan sebagai root: sudo bash $0" >&2; exit 1; }
[ -x "$APP_DIR/bin/backup.sh" ] || { echo "$APP_DIR/bin/backup.sh belum ada. Jalankan workflow Deploy dulu." >&2; exit 1; }

install -d -m 750 -o "$DEPLOY_USER" -g "$DEPLOY_USER" "$BACKUP_DIR"

KATA_SANDI_BARU=
if [ ! -f "$ENV_OPS" ]; then
  KATA_SANDI_BARU=$(openssl rand -hex 32)
  cat > "$ENV_OPS" <<ENV
# Dibuat oleh pasang-operasional.sh. JANGAN di-commit / dibagikan.
# Tanpa RESTIC_PASSWORD, backup TIDAK BISA dibuka. Simpan salinannya di luar server (password manager).
RESTIC_PASSWORD=$KATA_SANDI_BARU

# Opsional: simpan backup di luar server, mis. Cloudflare R2 (lihat docs/backup-dan-migrasi.md).
# RESTIC_REPOSITORY=s3:https://<account-id>.r2.cloudflarestorage.com/komits2025-backup
# AWS_ACCESS_KEY_ID=
# AWS_SECRET_ACCESS_KEY=
# AWS_DEFAULT_REGION=auto

# Opsional: Healthchecks.io memberi tahu bila backup malam tidak berjalan.
# HEALTHCHECK_URL=https://hc-ping.com/<uuid>

# Opsional: notifikasi Telegram dari backup.sh dan cek-server.sh.
# TELEGRAM_BOT_TOKEN=
# TELEGRAM_CHAT_ID=
ENV
fi
chown "$DEPLOY_USER:$DEPLOY_USER" "$ENV_OPS"
chmod 600 "$ENV_OPS"

# Server memakai UTC: 19.30 UTC = 02.30 WIB.
cat > /etc/cron.d/komits2025 <<CRON
# Dibuat oleh pasang-operasional.sh
30 19 * * * $DEPLOY_USER $APP_DIR/bin/backup.sh >> $BACKUP_DIR/backup.log 2>&1
*/15 * * * * $DEPLOY_USER $APP_DIR/bin/cek-server.sh >> $BACKUP_DIR/cek-server.log 2>&1
CRON
chmod 644 /etc/cron.d/komits2025

cat > /etc/logrotate.d/komits2025 <<ROT
$BACKUP_DIR/*.log {
  weekly
  rotate 4
  compress
  missingok
  notifempty
  su $DEPLOY_USER $DEPLOY_USER
}
ROT

echo "==> Backup pertama"
sudo -u "$DEPLOY_USER" "$APP_DIR/bin/backup.sh" pemasangan

if [ -n "$KATA_SANDI_BARU" ]; then
  cat <<INFO

============================================================
KATA SANDI BACKUP (restic). Simpan sekarang di luar server:

  $KATA_SANDI_BARU

Tanpa kata sandi ini backup tidak bisa dipulihkan.
Tersimpan juga di $ENV_OPS
============================================================
INFO
fi
echo "Selesai. Jadwal: backup 02.30 WIB, cek server tiap 15 menit (/etc/cron.d/komits2025)."
