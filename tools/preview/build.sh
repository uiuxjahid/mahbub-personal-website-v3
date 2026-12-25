#!/bin/sh
# Makes a preview copy of the site in /preview: one script, one stylesheet, the pictures and index.html.
set -e
cd "$(dirname "$0")/../.."
npm run build
rm -rf preview && mkdir preview
npx esbuild dist/assets/index-*.js --format=iife --minify --outfile=preview/site.js
cp dist/assets/index-*.css preview/site.css
cp -r dist/images preview/images
cp tools/preview/index.html preview/index.html
echo "Ready: preview/"
