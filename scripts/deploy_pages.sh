#!/usr/bin/env bash
# Publish _pages/ to the gh-pages branch as a new commit. GitHub Pages must be set to serve that branch.
set -euo pipefail
cd "$(dirname "$0")/.."

./scripts/build_pages.sh
sha=$(git rev-parse --short HEAD)
tmp=$(mktemp -d)
trap 'git worktree remove --force "$tmp" >/dev/null 2>&1 || true' EXIT

git fetch origin gh-pages
git worktree add --detach "$tmp" origin/gh-pages
find "$tmp" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -R _pages/. "$tmp/"
git -C "$tmp" add -A
if git -C "$tmp" diff --cached --quiet; then
  echo "gh-pages is already up to date."
  exit 0
fi
git -C "$tmp" commit -q -m "Deploy site from $sha"
git -C "$tmp" push origin HEAD:gh-pages
echo "Published $sha to gh-pages."
