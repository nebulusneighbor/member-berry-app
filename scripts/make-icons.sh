#!/usr/bin/env bash
# Render the blueberry app icon (resources/blueberry*.svg, web/icons/icon.svg) to every PNG
# the web app and Android need. Committed output; re-run after editing the SVGs.
# Needs rsvg-convert (librsvg).
set -euo pipefail
cd "$(dirname "$0")/.."
rsvg-convert -w 512 -h 512 web/icons/icon.svg -o web/icons/icon-512.png
rsvg-convert -w 192 -h 192 web/icons/icon.svg -o web/icons/icon-192.png
out=resources/android/res
declare -A legacy=([mdpi]=48 [hdpi]=72 [xhdpi]=96 [xxhdpi]=144 [xxxhdpi]=192)
declare -A fg=([mdpi]=108 [hdpi]=162 [xhdpi]=216 [xxhdpi]=324 [xxxhdpi]=432)
for d in "${!legacy[@]}"; do
  mkdir -p "$out/mipmap-$d"
  rsvg-convert -w "${legacy[$d]}" -h "${legacy[$d]}" web/icons/icon.svg -o "$out/mipmap-$d/ic_launcher.png"
  cp "$out/mipmap-$d/ic_launcher.png" "$out/mipmap-$d/ic_launcher_round.png"
  rsvg-convert -w "${fg[$d]}" -h "${fg[$d]}" resources/blueberry-foreground.svg -o "$out/mipmap-$d/ic_launcher_foreground.png"
done
mkdir -p "$out/values"
cat > "$out/values/ic_launcher_background.xml" <<'XML'
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#14161C</color>
</resources>
XML
echo "icons written"
