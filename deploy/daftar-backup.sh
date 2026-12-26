#!/usr/bin/env bash
# Menampilkan daftar snapshot backup dan memeriksa keutuhan repositori restic.
#   /opt/komits2025/bin/daftar-backup.sh

# shellcheck source=deploy/lib-operasional.sh
. "$(dirname "$0")/lib-operasional.sh"
baca_env
: "${RESTIC_PASSWORD:?RESTIC_PASSWORD belum diisi di $APP_DIR/operasional.env}"

restic snapshots
restic check
