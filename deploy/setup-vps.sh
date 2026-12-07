#!/usr/bin/env bash
# Persiapan VPS untuk KOMITS 2025. Jalankan SEKALI sebagai root di VPS baru (Ubuntu / Debian):
#
#   curl -fsSL https://raw.githubusercontent.com/FikriAuliaa/komits2025/main/deploy/setup-vps.sh -o setup-vps.sh
#   sudo SITE_DOMAIN=komits2025.contoh.id bash setup-vps.sh "ssh-ed25519 AAAA... github-actions-komits"
#
# Argumen: kunci PUBLIK SSH untuk GitHub Actions (lihat docs/deploy-vps.md, langkah 1).
# Aman dijalankan ulang: yang sudah ada tidak ditimpa (.env dan kunci storage tidak diganti).
#
# Yang dilakukan:
#   1. Install Docker + docker compose
#   2. Buat user "deploy" (anggota grup docker) dan pasang kunci SSH GitHub Actions
#   3. Firewall (UFW): hanya SSH, HTTP (80) dan HTTPS (443) yang dibuka
#   4. Swap 2 GB bila RAM kecil dan belum ada swap
#   5. Folder /opt/komits2025 berisi .env dan konfigurasi storage dengan kata sandi acak

set -euo pipefail

APP_DIR=/opt/komits2025
DEPLOY_USER=deploy
PUBKEY="${1:-}"

if [ "$(id -u)" -ne 0 ]; then
  echo "Jalankan sebagai root: sudo bash $0 \"<kunci publik SSH>\"" >&2
  exit 1
fi

if [ -z "$PUBKEY" ]; then
  echo "Peringatan: kunci publik SSH tidak diberikan. User '$DEPLOY_USER' dibuat tanpa kunci;"
  echo "tambahkan nanti ke /home/$DEPLOY_USER/.ssh/authorized_keys."
fi

log() { printf '\n==> %s\n' "$*"; }
rand() { openssl rand -hex "$1"; }

# --- 1. Paket dasar & Docker -------------------------------------------------
log "Paket dasar"
export DEBIAN_FRONTEND=noninteractive
APT="apt-get -o DPkg::Lock::Timeout=600"   # tunggu bila unattended-upgrades sedang berjalan
$APT update -y
$APT install -y ca-certificates curl openssl ufw

if ! command -v docker >/dev/null 2>&1; then
  log "Install Docker"
  curl -fsSL https://get.docker.com | sh
else
  log "Docker sudah terpasang: $(docker --version)"
fi
systemctl enable --now docker

if ! docker compose version >/dev/null 2>&1; then
  $APT install -y docker-compose-plugin
fi

# --- 2. User deploy ----------------------------------------------------------
log "User $DEPLOY_USER"
if ! id "$DEPLOY_USER" >/dev/null 2>&1; then
  adduser --disabled-password --gecos "" "$DEPLOY_USER"
fi
usermod -aG docker "$DEPLOY_USER"

install -d -m 700 -o "$DEPLOY_USER" -g "$DEPLOY_USER" "/home/$DEPLOY_USER/.ssh"
AUTH="/home/$DEPLOY_USER/.ssh/authorized_keys"
touch "$AUTH"
if [ -n "$PUBKEY" ] && ! grep -qxF "$PUBKEY" "$AUTH"; then
  echo "$PUBKEY" >> "$AUTH"
  echo "Kunci SSH ditambahkan."
fi
chown "$DEPLOY_USER:$DEPLOY_USER" "$AUTH"
chmod 600 "$AUTH"

# --- 3. Firewall -------------------------------------------------------------
log "Firewall"
SSH_PORT=$( (sshd -T 2>/dev/null || true) | awk '/^port /{print $2}' | head -1)
SSH_PORT=${SSH_PORT:-22}
ufw allow "$SSH_PORT/tcp" comment 'SSH'
ufw allow 80/tcp comment 'HTTP'
ufw allow 443 comment 'HTTPS'
ufw --force enable
ufw status verbose

# --- 4. Swap -----------------------------------------------------------------
MEM_MB=$(awk '/MemTotal/{print int($2/1024)}' /proc/meminfo)
if [ "$MEM_MB" -lt 3000 ] && [ -z "$(swapon --show --noheadings)" ]; then
  log "Swap 2 GB (RAM ${MEM_MB} MB)"
  fallocate -l 2G /swapfile
  chmod 600 /swapfile
  mkswap /swapfile
  swapon /swapfile
  grep -q '^/swapfile ' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

# --- 5. Folder aplikasi & konfigurasi ----------------------------------------
log "Folder $APP_DIR"
install -d -m 750 -o "$DEPLOY_USER" -g "$DEPLOY_USER" "$APP_DIR"

if [ ! -f "$APP_DIR/seaweedfs-s3.json" ]; then
  S3_KEY="komits-$(rand 6)"
  S3_SECRET="$(rand 24)"
  cat > "$APP_DIR/seaweedfs-s3.json" <<JSON
{
  "identities": [
    {
      "name": "komits",
      "credentials": [{ "accessKey": "$S3_KEY", "secretKey": "$S3_SECRET" }],
      "actions": ["Admin", "Read", "List", "Tagging", "Write"]
    }
  ]
}
JSON
  echo "Kunci storage dibuat."
else
  S3_KEY=$(sed -n 's/.*"accessKey": *"\([^"]*\)".*/\1/p' "$APP_DIR/seaweedfs-s3.json")
  S3_SECRET=$(sed -n 's/.*"secretKey": *"\([^"]*\)".*/\1/p' "$APP_DIR/seaweedfs-s3.json")
  echo "Konfigurasi storage sudah ada, tidak diubah."
fi

if [ ! -f "$APP_DIR/.env" ]; then
  # Domain publik (DNS A record harus sudah mengarah ke IP server). HTTPS dipasang otomatis oleh Caddy.
  SITE_DOMAIN="${SITE_DOMAIN:?Isi SITE_DOMAIN, mis. sudo SITE_DOMAIN=komits2025.contoh.id bash $0 ...}"
  DB_PASS="$(rand 24)"
  cat > "$APP_DIR/.env" <<ENV
# Dibuat oleh deploy/setup-vps.sh. JANGAN di-commit / dibagikan.
# Bila domain diganti: ubah SITE_DOMAIN dan NEXT_PUBLIC_SERVER_URL di sini DAN variable SERVER_URL di GitHub.
SITE_DOMAIN=$SITE_DOMAIN
NEXT_PUBLIC_SERVER_URL=https://$SITE_DOMAIN
PAYLOAD_SECRET=$(rand 32)

POSTGRES_USER=komits
POSTGRES_PASSWORD=$DB_PASS
POSTGRES_DB=komits
# Untuk seed dari laptop lewat SSH tunnel (lihat docs/deploy-vps.md). Di dalam Docker nilai ini diganti otomatis.
DATABASE_URL=postgres://komits:$DB_PASS@localhost:5432/komits

S3_BUCKET=komits
S3_REGION=auto
S3_ENDPOINT=http://localhost:8333
S3_ACCESS_KEY_ID=$S3_KEY
S3_SECRET_ACCESS_KEY=$S3_SECRET
S3_FORCE_PATH_STYLE=true

NEXT_PUBLIC_GA_ID=
ENV
  echo ".env dibuat (https://$SITE_DOMAIN)."
else
  echo ".env sudah ada, tidak diubah."
fi

chown "$DEPLOY_USER:$DEPLOY_USER" "$APP_DIR/.env" "$APP_DIR/seaweedfs-s3.json"
chmod 600 "$APP_DIR/.env" "$APP_DIR/seaweedfs-s3.json"

log "Selesai"
cat <<INFO
VPS siap. Langkah berikutnya ada di docs/deploy-vps.md:
  - Isi secrets & variable di GitHub, lalu push ke main (atau jalankan workflow "Deploy" manual).
  - Periksa / ubah konfigurasi: sudo -u $DEPLOY_USER nano $APP_DIR/.env
INFO
