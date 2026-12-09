#!/usr/bin/env bash
# Deploy the current code to the IONOS VPS. Run FROM YOUR MAC, in the project folder:
#   DEPLOY_SERVER=delison@<server-ip> ./deploy/deploy.sh
#
# What it does: uploads the source (no node_modules, no .env), builds ON THE SERVER
# (correct Linux binaries), creates a new release folder, switches to it, restarts the
# site and checks that it answers. Keeps the last 3 releases for rollback.
# The build stops – and nothing changes on the live site – if the legal launch gate
# (Impressum/Datenschutz data) is not satisfied.
set -euo pipefail

SERVER="${DEPLOY_SERVER:?Set DEPLOY_SERVER, e.g. DEPLOY_SERVER=delison@203.0.113.10}"
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "==> Uploading source to $SERVER"
rsync -az --delete \
  --exclude node_modules --exclude .next --exclude '.env*' --exclude .git \
  --exclude .DS_Store --exclude tsconfig.tsbuildinfo \
  "$PROJECT_DIR/" "$SERVER:/srv/delison/src/"

echo "==> Building and switching on the server"
ssh "$SERVER" 'bash -s' <<'REMOTE'
set -euo pipefail
cd /srv/delison/src

# NEXT_PUBLIC_* values are baked in at build time – read only those from the settings file.
while IFS='=' read -r key value; do
  [[ "$key" =~ ^NEXT_PUBLIC_[A-Z_]+$ ]] && export "$key=$value"
done < /etc/delison/site.env
[[ "${NEXT_PUBLIC_SITE_ENV:-}" == "production" ]] || echo "!! NEXT_PUBLIC_SITE_ENV is not 'production' – building as staging (noindex)."

npm ci --no-audit --no-fund
npm run build

REL="/srv/delison/releases/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$REL/.next"
cp -a .next/standalone/. "$REL/"
cp -a .next/static "$REL/.next/static"
cp -a public "$REL/public"

PREVIOUS="$(readlink -f /srv/delison/current || true)"
ln -sfn "$REL" /srv/delison/current
sudo /usr/bin/systemctl restart delison-web

# Health check – roll back automatically if the new release does not answer
for i in $(seq 1 15); do
  if curl -fsS -o /dev/null http://127.0.0.1:3000/; then
    echo "==> Live: $REL"
    ls -1dt /srv/delison/releases/* | tail -n +4 | xargs -r rm -rf
    exit 0
  fi
  sleep 2
done

echo "!! New release did not start – rolling back"
if [[ -n "$PREVIOUS" && -d "$PREVIOUS" ]]; then
  ln -sfn "$PREVIOUS" /srv/delison/current
  sudo /usr/bin/systemctl restart delison-web
fi
exit 1
REMOTE
