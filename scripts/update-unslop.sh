#!/usr/bin/env bash
# Refresh the vendored unslop skill from github.com/heydamir/unslop.
# Shows what changed; review it, then commit through a PR (never on main).
set -euo pipefail
root="$(git rev-parse --show-toplevel)"
dest="$root/.claude/skills/unslop"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
git clone -q --depth 1 https://github.com/heydamir/unslop "$tmp/unslop"
sha="$(git -C "$tmp/unslop" rev-parse HEAD)"
rsync -a --delete --exclude agents/ --exclude UPSTREAM.md --exclude LICENSE \
  "$tmp/unslop/skills/unslop/" "$dest/" 2>/dev/null || {
  # rsync missing (Git Bash on Windows): plain copy
  find "$dest" -mindepth 1 -maxdepth 1 ! -name UPSTREAM.md ! -name LICENSE -exec rm -rf {} +
  cp -r "$tmp/unslop/skills/unslop/." "$dest/"; rm -rf "$dest/agents"; }
cp "$tmp/unslop/LICENSE" "$dest/LICENSE"
sed -i -E "s/\`[0-9a-f]{40}\`/\`$sha\`/" "$dest/UPSTREAM.md"
echo "unslop now at $sha. Review: git -C \"$root\" diff --stat -- .claude/skills/unslop"
