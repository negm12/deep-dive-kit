#!/usr/bin/env bash
# Rebuild the installable .skill files in dist/ from skills/<name>/SKILL.md.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p dist
for dir in skills/*/; do
  name="$(basename "$dir")"
  rm -f "dist/$name.skill"
  (cd skills && zip -qr "../dist/$name.skill" "$name")
  echo "built dist/$name.skill"
done
