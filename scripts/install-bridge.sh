#!/usr/bin/env bash
# Install the Member Berry ⇄ Claude Code bridge as a systemd user service, so
# "Ask Claude" in the desktop app uses your Claude Code login whenever you're
# logged in to this computer. Remove with: scripts/install-bridge.sh --uninstall
set -euo pipefail

unit="$HOME/.config/systemd/user/member-berry-bridge.service"

if [[ "${1:-}" == "--uninstall" ]]; then
  systemctl --user disable --now member-berry-bridge.service 2>/dev/null || true
  rm -f "$unit"
  systemctl --user daemon-reload
  echo "Removed the Member Berry bridge service."
  exit 0
fi

repo="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
node_bin="$(command -v node)" || { echo "node not found on PATH" >&2; exit 1; }
claude_bin="$(command -v claude)" || { echo "claude (Claude Code CLI) not found on PATH" >&2; exit 1; }

mkdir -p "$(dirname "$unit")"
cat > "$unit" <<UNIT
[Unit]
Description=Member Berry bridge to Claude Code (127.0.0.1:8787)
After=default.target

[Service]
ExecStart=$node_bin $repo/scripts/claude-bridge.mjs
Environment=CLAUDE_BIN=$claude_bin
Environment=PATH=$(dirname "$claude_bin"):$(dirname "$node_bin"):/usr/local/bin:/usr/bin:/bin
Restart=on-failure
RestartSec=5

[Install]
WantedBy=default.target
UNIT

systemctl --user daemon-reload
systemctl --user enable --now member-berry-bridge.service
sleep 1
systemctl --user --no-pager --lines=3 status member-berry-bridge.service || true
echo
echo "Installed. Check it with: curl -s -H 'Origin: http://localhost' http://127.0.0.1:8787/health"
