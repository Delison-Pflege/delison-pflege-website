#!/usr/bin/env bash
# One-time setup of a fresh IONOS VPS (Ubuntu 24.04 LTS) for the DELISON website.
# Run as root ON THE SERVER, from the copied deploy/ folder:
#   sudo bash server-setup.sh
# Safe to run again: every step checks what already exists.
set -euo pipefail

APP_USER=delison
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ $EUID -ne 0 ]]; then echo "Please run as root (sudo bash server-setup.sh)"; exit 1; fi
for f in delison-web.service Caddyfile site.env.example; do
  [[ -f "$SCRIPT_DIR/$f" ]] || { echo "Missing $f next to this script"; exit 1; }
done

echo "==> 1/9 System updates and base packages"
export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get -y upgrade
apt-get install -y curl ca-certificates gnupg rsync ufw unattended-upgrades \
  debian-keyring debian-archive-keyring apt-transport-https

echo "==> 2/9 Automatic security updates"
cat > /etc/apt/apt.conf.d/20auto-upgrades <<'EOF'
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
EOF

echo "==> 3/9 Deploy user '$APP_USER' with your SSH key"
id "$APP_USER" &>/dev/null || adduser --disabled-password --gecos "" "$APP_USER"
install -d -m 700 -o "$APP_USER" -g "$APP_USER" "/home/$APP_USER/.ssh"
if [[ -s /root/.ssh/authorized_keys && ! -s "/home/$APP_USER/.ssh/authorized_keys" ]]; then
  install -m 600 -o "$APP_USER" -g "$APP_USER" /root/.ssh/authorized_keys "/home/$APP_USER/.ssh/authorized_keys"
fi
# The deploy user may restart the site service – nothing else as root.
cat > /etc/sudoers.d/delison-web <<EOF
$APP_USER ALL=(root) NOPASSWD: /usr/bin/systemctl restart delison-web, /usr/bin/systemctl status delison-web
EOF
chmod 440 /etc/sudoers.d/delison-web
visudo -cf /etc/sudoers.d/delison-web

echo "==> 4/9 SSH: keys only (only if a key is installed, so you cannot lock yourself out)"
if [[ -s "/home/$APP_USER/.ssh/authorized_keys" ]]; then
  cat > /etc/ssh/sshd_config.d/99-delison.conf <<'EOF'
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin prohibit-password
EOF
  systemctl reload ssh || systemctl reload sshd
else
  echo "    !! No SSH key found for root – password login stays ON. Add a key and re-run this script."
fi

echo "==> 5/9 Firewall: only SSH, HTTP, HTTPS"
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable

echo "==> 6/9 Swap (the build needs memory on small servers)"
if ! swapon --show | grep -q .; then
  fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
  grep -q '/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

echo "==> 7/9 Node.js 24 LTS (NodeSource)"
if ! command -v node &>/dev/null || [[ "$(node -v)" != v24* ]]; then
  curl -fsSL https://deb.nodesource.com/setup_24.x | bash -
  apt-get install -y nodejs
fi
node -v

echo "==> 8/9 Caddy web server (official repository)"
if ! command -v caddy &>/dev/null; then
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
  chmod o+r /usr/share/keyrings/caddy-stable-archive-keyring.gpg /etc/apt/sources.list.d/caddy-stable.list
  apt-get update
  apt-get install -y caddy
fi
install -d -o caddy -g caddy /var/log/caddy
install -m 644 "$SCRIPT_DIR/Caddyfile" /etc/caddy/Caddyfile
caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
systemctl reload caddy || systemctl restart caddy

echo "==> 9/9 App folders, settings file and service"
install -d -o "$APP_USER" -g "$APP_USER" /srv/delison /srv/delison/releases /srv/delison/src
install -d -m 750 -o root -g "$APP_USER" /etc/delison
if [[ ! -f /etc/delison/site.env ]]; then
  install -m 640 -o root -g "$APP_USER" "$SCRIPT_DIR/site.env.example" /etc/delison/site.env
  echo "    -> Created /etc/delison/site.env from the example – fill in the SMTP values."
fi
install -m 644 "$SCRIPT_DIR/delison-web.service" /etc/systemd/system/delison-web.service
systemctl daemon-reload
systemctl enable delison-web

echo
echo "Done. Next steps (see DEPLOYMENT.md):"
echo "  1. Edit /etc/delison/site.env   (sudo nano /etc/delison/site.env)"
echo "  2. From your Mac: DEPLOY_SERVER=$APP_USER@<server-ip> ./deploy/deploy.sh"
