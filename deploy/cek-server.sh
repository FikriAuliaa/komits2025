#!/usr/bin/env bash
# Pemeriksaan ringan (cron tiap 15 menit): disk, RAM, swap, dan kontainer.
# Mengirim Telegram bila ada masalah (TELEGRAM_BOT_TOKEN dan TELEGRAM_CHAT_ID di operasional.env).
# Pesan yang sama tidak diulang sampai kondisinya pulih.

# shellcheck source=deploy/lib-operasional.sh
. "$(dirname "$0")/lib-operasional.sh"
baca_env

BATAS_DISK=${BATAS_DISK:-75}       # persen terpakai
BATAS_RAM_MB=${BATAS_RAM_MB:-300}  # MemAvailable minimum
BATAS_SWAP_MB=${BATAS_SWAP_MB:-500}

masalah=()
DISK=$(df --output=pcent / | tail -1 | tr -dc '0-9')
[ "$DISK" -ge "$BATAS_DISK" ] && masalah+=("disk terpakai ${DISK}%")
RAM=$(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo)
[ "$RAM" -lt "$BATAS_RAM_MB" ] && masalah+=("RAM tersedia ${RAM} MB")
SWAP=$(awk '/SwapTotal/{t=$2} /SwapFree/{f=$2} END{print int((t-f)/1024)}' /proc/meminfo)
[ "$SWAP" -gt "$BATAS_SWAP_MB" ] && masalah+=("swap terpakai ${SWAP} MB")
for s in app postgres storage; do
  [ "$(dc ps --status running -q "$s" | wc -l)" -ge 1 ] || masalah+=("kontainer $s tidak berjalan")
done

STATUS_FILE="$BACKUP_DIR/.status-server"
if [ ${#masalah[@]} -gt 0 ]; then
  PESAN="Perlu dicek: $(IFS=', '; echo "${masalah[*]}")"
  [ "$(cat "$STATUS_FILE" 2>/dev/null)" = "$PESAN" ] || kabari "$PESAN"
  echo "$PESAN" > "$STATUS_FILE"
else
  if [ -s "$STATUS_FILE" ]; then kabari "Server kembali normal (disk ${DISK}%, RAM tersedia ${RAM} MB)."; fi
  : > "$STATUS_FILE"
fi
