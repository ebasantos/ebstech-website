#!/bin/bash
# Compila o site e publica em https://ebstech.app.br (branch gh-pages). Uso: ./site/publicar.sh
set -e
cd "$(dirname "$0")"
export PATH=/opt/homebrew/bin:$PATH
[ -d node_modules ] || npm ci
npm run build
echo ebstech.app.br > dist/CNAME
touch dist/.nojekyll
export GH_TOKEN=$(gh auth token --user ebasantos)
TMP=$(mktemp -d)
cp -R dist/. "$TMP"
cd "$TMP"
git init -q -b gh-pages
git add -A
git -c user.name="Erik Santos" -c user.email="eriksantoz@icloud.com" commit -q -m "Publica o site $(date '+%d/%m/%Y %H:%M')"
git -c credential.helper= -c credential.helper='!gh auth git-credential' push -q -f https://github.com/ebasantos/ebstech-website.git gh-pages
echo "Enviado. Em cerca de 1 minuto aparece em https://ebstech.app.br"
