MATH MENTORS LATEX TEMPLATE

Full instructions: https://math-mentors.org/template

EDIT
  main.tex    Your document. Fill in the cover details at the top, then
              replace the sample text with your own.

DO NOT EDIT, RENAME OR MOVE
  mathmentors.cls    Sets the fonts, colors, margins, cover and boxes.
  fonts/             The font files that mathmentors.cls loads.

ABOUT PAGE
  mathmentors.cls adds the "About Math Mentors" page at the end of the PDF.
  You do not need to write it.

COMPILER
  Use XeLaTeX. In Overleaf: File > Settings > Compiler > XeLaTeX.
  On your own computer: latexmk -xelatex main.tex

SENDING YOUR WORK
  Email the PDF, main.tex and your image files to contact@math-mentors.org.
  Editors compile main.tex with the original mathmentors.cls and fonts, so
  changes to those files will not appear in the published PDF.
