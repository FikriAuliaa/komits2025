#!/usr/bin/env bash
# Menarik salinan repositori backup (terenkripsi) dari VPS ke laptop. Jalankan dari LAPTOP, mis. seminggu sekali:
#
#   bash deploy/tarik-backup.sh root@203.0.113.10
#   TUJUAN=/Volumes/Diskku/komits2025-backup bash deploy/tarik-backup.sh root@203.0.113.10
#
# Isinya tetap terenkripsi; untuk membukanya perlu RESTIC_PASSWORD dari operasional.env.
# Salinan ini juga bisa dikirim ke server baru saat migrasi (docs/backup-dan-migrasi.md).

set -euo pipefail

TARGET="${1:?Pakai: bash deploy/tarik-backup.sh user@IP-VPS [port-ssh]}"
SSH_PORT="${2:-22}"
TUJUAN="${TUJUAN:-$HOME/Backup/komits2025-restic}"

mkdir -p "$TUJUAN"
rsync -az --delete -e "ssh -p $SSH_PORT" "$TARGET:/var/backups/komits2025/restic/" "$TUJUAN/"
echo "Salinan backup ada di $TUJUAN ($(du -sh "$TUJUAN" | cut -f1))"
