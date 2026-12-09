#!/usr/bin/env bash
# Switch the live site back to the previous release. Run FROM YOUR MAC:
#   DEPLOY_SERVER=delison@<server-ip> ./deploy/rollback.sh
set -euo pipefail
SERVER="${DEPLOY_SERVER:?Set DEPLOY_SERVER, e.g. DEPLOY_SERVER=delison@203.0.113.10}"

ssh "$SERVER" 'bash -s' <<'REMOTE'
set -euo pipefail
CURRENT="$(readlink -f /srv/delison/current)"
PREVIOUS="$(ls -1dt /srv/delison/releases/* | grep -vx "$CURRENT" | head -n 1 || true)"
if [[ -z "$PREVIOUS" ]]; then echo "No previous release to roll back to."; exit 1; fi
ln -sfn "$PREVIOUS" /srv/delison/current
sudo /usr/bin/systemctl restart delison-web
sleep 3
curl -fsS -o /dev/null http://127.0.0.1:3000/ && echo "==> Rolled back to $PREVIOUS"
REMOTE
