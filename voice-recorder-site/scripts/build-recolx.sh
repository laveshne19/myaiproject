#!/usr/bin/env bash
# Build the root-domain variant of the site for recolx.co.in (Netlify project
# "recolx-tap-ai", siteId 45f43c7d-294f-47ca-b882-c2217256d4ef).
#
# The repo's default build targets shivaaionline.in/voice-recorder (basePath
# "/voice-recorder"). recolx.co.in serves the same site at the domain root, so
# this script builds a copy with the basePath removed and the canonical URL
# switched. Output: dist-recolx/ (deploy this folder's contents).
set -euo pipefail
cd "$(dirname "$0")/.."

WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
mkdir -p "$WORK/site"
tar -cf - --exclude=node_modules --exclude=.next --exclude=out --exclude=dist-recolx . | tar -xf - -C "$WORK/site"
cd "$WORK/site"

# Root domain: no basePath, canonical host recolx.co.in
sed -i 's|basePath: "/voice-recorder",||' next.config.ts
sed -i 's|basePath: "/voice-recorder",|basePath: "",|' src/lib/site.ts
export NEXT_PUBLIC_SITE_URL="https://recolx.co.in"

ln -s "$OLDPWD/node_modules" node_modules
npm run build

cd "$OLDPWD"
rm -rf dist-recolx
mv "$WORK/site/out" dist-recolx
echo "Built dist-recolx/ for recolx.co.in"
