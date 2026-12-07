#!/bin/bash
# Rebuilds everything the /template page serves. Run it after changing anything
# in template/. Needs TeX Live (xelatex, pdfcrop) and Ghostscript.
#
#   template/math-mentors-template/  ->  public/template/math-mentors-template.zip
#   template/examples/*.tex          ->  public/template/<name>.png
#   the template's own main.tex      ->  public/template/page-1.png, page-2.png, ...
#   main.tex, class file and fonts   ->  public/template/open-in-overleaf.html

set -euo pipefail
cd "$(dirname "$0")/.."
root=$PWD
src=$root/template/math-mentors-template
out=$root/public/template
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
rm -rf "$out"
mkdir -p "$out"

compile() { # runs twice so references and the contents list are right
  for _ in 1 2; do
    xelatex -interaction=nonstopmode -halt-on-error "$1" >"$tmp/log.txt" || { tail -30 "$tmp/log.txt"; exit 1; }
  done
}

# Pages of the unedited template. The PDF also goes in the zip as the preview.
cp -R "$src" "$tmp/pages"
cd "$tmp/pages"
compile main.tex
cp main.pdf "$src/math-mentors-template-preview.pdf"
gs -q -dNOPAUSE -dBATCH -sDEVICE=png16m -r480 -dDownScaleFactor=4 \
  -sOutputFile="$out/page-%d.png" main.pdf

# One cropped image per example, set with the real class file.
left=72
right=373
cp "$root"/template/examples/* "$tmp/pages/"
for f in "$root"/template/examples/*.tex; do
  name=$(basename "$f" .tex)
  cat >"ex-$name.tex" <<EOF
\\documentclass{mathmentors}
\\newgeometry{left=2.6cm, textwidth=10.5cm, top=2.8cm, bottom=2.6cm}
\\pagestyle{empty}
\\begin{document}
\\setcounter{section}{1}
\\input{$name.tex}
\\end{document}
EOF
  compile "ex-$name.tex"
  # Crop the height to the content but keep the full text width, so every
  # image has the same scale. The text block starts 2.6cm (73.7pt) from the left.
  # Only page 1 is used, because the class adds the About page after it.
  read -r _ _ y0 _ y1 < <(gs -q -dNOPAUSE -dBATCH -dLastPage=1 -sDEVICE=bbox "ex-$name.pdf" 2>&1 | grep '^%%BoundingBox')
  pdfcrop --bbox "$left $((y0 - 3)) $right $((y1 + 3))" "ex-$name.pdf" crop.pdf >/dev/null
  gs -q -dNOPAUSE -dBATCH -dLastPage=1 -sDEVICE=pngalpha -r220 -dTextAlphaBits=4 -dGraphicsAlphaBits=4 \
    -sOutputFile="$out/$name.png" crop.pdf
done

# The zip. Protected files are read-only, so editors on a computer warn before
# saving over them. (Overleaf ignores file permissions.)
cp -R "$src" "$tmp/math-mentors-template"
cd "$tmp"
find math-mentors-template -name .DS_Store -delete
chmod 444 math-mentors-template/mathmentors.cls math-mentors-template/fonts/*
zip -qrX "$out/math-mentors-template.zip" math-mentors-template

# A page that sends the template to Overleaf. The files are inside the page, so
# Overleaf does not have to download them from the live site.
# https://www.overleaf.com/devs (Base64 data URLs)
cd math-mentors-template
zip -qrX "$tmp/overleaf.zip" main.tex mathmentors.cls fonts
cat >"$out/open-in-overleaf.html" <<EOF
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Opening the template in Overleaf | Math Mentors</title>
<style>
  body { margin: 0; padding: 4rem 1.25rem; background: #e6e9e4; color: #1b2232; font: 1.05rem/1.6 system-ui, sans-serif; }
  main { max-width: 34rem; margin: 0 auto; }
  h1 { font-size: 1.6rem; line-height: 1.2; }
  button { min-height: 2.75rem; padding: 0 1rem; border: 0; border-radius: 3px; background: #1b2232; color: #fbfcfa; font: inherit; font-weight: 600; cursor: pointer; }
  a { color: inherit; }
  :focus-visible { outline: 2px solid #c4302b; outline-offset: 2px; }
</style>
<main>
  <h1>Opening the template in Overleaf</h1>
  <p>Overleaf should open in a few seconds. It may ask you to log in first. If nothing happens, use the button.</p>
  <form method="post" action="https://www.overleaf.com/docs">
    <input type="hidden" name="engine" value="xelatex">
    <input type="hidden" name="main_document" value="main.tex">
    <input type="hidden" name="snip_uri" value="data:application/zip;base64,$(base64 <"$tmp/overleaf.zip" | tr -d '\n')">
    <button>Open in Overleaf</button>
  </form>
  <p>If Overleaf shows an error, <a href="/template/math-mentors-template.zip" download>download the zip</a> and upload it in Overleaf with New project, then Existing project (.zip).</p>
</main>
<script>document.forms[0].submit()</script>
</html>
EOF
ls -la "$out"
