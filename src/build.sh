#!/usr/bin/env bash
# Construit ../index.html à partir des fichiers de données. Usage : bash src/build.sh (depuis la racine du dépôt)
set -euo pipefail
cd "$(dirname "$0")"
node build2.js . page.html
cat head.html page.html tail.html > ../index.html
node t2.js check.js | tee /tmp/p27test.txt
if grep -q BAD /tmp/p27test.txt; then echo "ÉCHEC : 'undefined' ou 'NaN' dans le rendu"; exit 1; fi
rm -f page.html check.js
echo "OK : index.html reconstruit"
