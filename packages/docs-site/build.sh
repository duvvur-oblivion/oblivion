#!/bin/bash
# Builds the Oblivion docs site into ./site (static files; open site/index.html via any static server).
# Needs: node + esbuild (npx), python3 with `markdown`.
set -e
cd "$(dirname "$0")"
mkdir -p site
python3 build_content.py ../../docs/skill/oblivion site/content.json
python3 - <<'PY'
import re
css = open('../tokens/v29/oblivion.css').read()
m = re.search(r'\[data-theme="light"\] \{\n(.*?)\n\}', css, re.S)
open('site/light-system.css', 'w').write('@media (prefers-color-scheme: light) {\n  :root:not([data-theme="dark"]) {\n' + m.group(1) + '\n  }\n}\n')
PY
npx esbuild app.tsx --bundle --minify --outfile=site/app.js --jsx=automatic --loader:.json=json --define:process.env.NODE_ENV='"production"'
cp ../tokens/v29/oblivion.css site/oblivion.css
cp ../react/src/styles.css site/components.css
cp docs.css site/docs.css
cat > site/index.html <<'HTML'
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Oblivion Design System</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Urbanist:wght@400;500;600&display=swap">
<link rel="stylesheet" href="oblivion.css"><link rel="stylesheet" href="light-system.css"><link rel="stylesheet" href="components.css"><link rel="stylesheet" href="docs.css">
</head><body><div id="root"></div><script src="app.js"></script></body></html>
HTML
echo "Built site/ — serve it with: npx serve site"
