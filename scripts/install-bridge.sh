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
  launcher="$HOME/.local/share/applications/Member Berry.desktop"
  [[ -f "$launcher.bak" ]] && mv "$launcher.bak" "$launcher" && echo "Restored the previous desktop launcher."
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

# Point the desktop launcher at the bridge (same origin as the chat endpoint).
launcher="$HOME/.local/share/applications/Member Berry.desktop"
if [[ -f "$launcher" ]] && grep -q "nebulusneighbor.github.io/member-berry-app" "$launcher"; then
  cp "$launcher" "$launcher.bak"
  sed -i 's#https://nebulusneighbor.github.io/member-berry-app/\?#http://127.0.0.1:8787/#' "$launcher"
  echo "Desktop launcher now opens http://127.0.0.1:8787/ (old one saved as $launcher.bak)."
fi
echo
echo "Installed. Open Member Berry from the launcher or http://127.0.0.1:8787/"
echo "Progress is stored per address: to bring progress from the old desktop app, use"
echo "Settings → Export backup there, then Settings → Import backup in the new one."
