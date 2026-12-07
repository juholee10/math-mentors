% mathmentors.cls - Math Mentors document class, version 2.1
% Matches the look of math-mentors.org. Do not edit in your own project.
% Compile with XeLaTeX (the template project is already set to it).
\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{mathmentors}[2026/12/07 v2.1 Math Mentors]
\LoadClass[11pt,a4paper]{article}

\RequirePackage{iftex}
\RequirePackage{amsmath,amssymb}
\RequirePackage{xcolor}
\RequirePackage{tikz}
\RequirePackage[many]{tcolorbox}
\RequirePackage{enumitem}
\RequirePackage{booktabs}
\RequirePackage{graphicx}
\RequirePackage{etoolbox}

% ---- Fonts (the same as the website) --------------------------------
% Body: Source Serif 4. Headings: Libre Franklin. Labels: Courier Prime.
% Math stays in the standard LaTeX font, like on the website.
\ifPDFTeX
  \RequirePackage[T1]{fontenc}
  \IfFileExists{sourceserifpro.sty}{\RequirePackage{sourceserifpro}}{}
  \IfFileExists{librefranklin.sty}
    {\newcommand\mm@sans{\fontfamily{LibreFranklin-TLF}\selectfont}}
    {\newcommand\mm@sans{\sffamily}}
  \newcommand\mm@mono{\fontfamily{pcr}\selectfont}
\else
  \RequirePackage{fontspec}
  \defaultfontfeatures{Ligatures=TeX}
  \setmainfont{SourceSerif4}[Path=fonts/, Extension=.ttf,
    UprightFont=*-Regular, ItalicFont=*-Italic,
    BoldFont=*-Semibold, BoldItalicFont=*-BoldItalic]
  \newfontfamily\mm@sans{LibreFranklin}[Path=fonts/, Extension=.ttf,
    UprightFont=*-Medium, BoldFont=*-Bold]
  \newfontfamily\mm@sanssemi{LibreFranklin-SemiBold}[Path=fonts/, Extension=.ttf]
  \newfontfamily\mm@mono{CourierPrime}[Path=fonts/, Extension=.ttf,
    UprightFont=*-Regular, BoldFont=*-Bold]
\fi
\providecommand\mm@sanssemi{\mm@sans\bfseries}
\linespread{1.15}

% ---- Colours (from the website) --------------------------------------
\definecolor{mmink}{HTML}{1B2232}
\definecolor{mmmuted}{HTML}{48526A}
\definecolor{mmfaint}{HTML}{5F6878}
\definecolor{mmedge}{HTML}{C9CEC6}
\definecolor{mmred}{HTML}{C4302B}
\definecolor{mmground}{HTML}{E6E9E4}
\definecolor{mmcard}{HTML}{FBFCFA}
\AtBeginDocument{\color{mmink}}

% ---- Page ------------------------------------------------------------
\RequirePackage[top=2.8cm, bottom=2.6cm, left=2.6cm, right=2.6cm,
  headsep=0.7cm, footskip=1.2cm]{geometry}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0.65em plus 0.2em}
\setlist{itemsep=0.2em, topsep=0.3em}

% The logo, drawn so that no image file is needed. #1 = height.
\newcommand\mmlogo[1][1em]{\tikz[baseline=0pt, x=#1/128, y=#1/128]{%
  \fill (7,5.5)--(21,5.5)--(21,61)--(39.5,23.5)--(70,86)--(120.5,86)
    --(120.5,100)--(61,100)--(39.5,55.5)--(7,122)--cycle;
  \fill (71,5.5)--(82,5.5)--(82,42)--(90,30)--(99.5,30)--(107,41)
    --(107,5.5)--(117.5,5.5)--(117.5,63)--(108.5,67)--(94.5,44.5)
    --(81.5,67)--(71,63)--cycle;}}

% ---- Header and footer -----------------------------------------------
\RequirePackage{fancyhdr}
\pagestyle{fancy}
\fancyhf{}
\renewcommand{\headrule}{\vspace{2pt}{\color{mmink}\hrule height 0.5pt}}
\fancyhead[L]{\mm@sanssemi\small\mmlogo[0.95em]\hspace{0.45em}Math Mentors}
\fancyhead[R]{\mm@sans\small\color{mmmuted}\@title}
\fancyfoot[L]{\mm@sans\footnotesize\color{mmfaint}math-mentors.org}
\fancyfoot[R]{\mm@mono\small\color{mmmuted}\thepage}
\fancypagestyle{plain}{}

% ---- Headings --------------------------------------------------------
\RequirePackage{titlesec}
\titleformat{\section}{\mm@sans\bfseries\LARGE}{\thesection}{0.6em}{}
\titleformat{\subsection}{\mm@sanssemi\large}{\thesubsection}{0.6em}{}
\titleformat{\subsubsection}[runin]{\mm@sanssemi}{}{0pt}{}[.]
\titlespacing*{\section}{0pt}{2.2em}{0.6em}
\titlespacing*{\subsection}{0pt}{1.4em}{0.3em}

\RequirePackage{tocloft}
\renewcommand{\cfttoctitlefont}{\mm@sans\bfseries\LARGE}
\renewcommand{\cftsecfont}{\mm@sanssemi}
\renewcommand{\cftsecpagefont}{\mm@mono}
\renewcommand{\cftsubsecpagefont}{\mm@mono}
\renewcommand{\cftsecleader}{\hfill}
\renewcommand{\cftsubsecleader}{\hfill}
\renewcommand{\cftsubsecfont}{\color{mmmuted}}
\setlength{\cftbeforesecskip}{0.6em}

% ---- Cover information -----------------------------------------------
\def\mm@type{Guide}\def\mm@topic{}\def\mm@level{}\def\mm@grade{}
\def\mm@no{}\def\mm@code{}\def\mm@description{}
\newcommand{\type}[1]{\def\mm@type{#1}}
\newcommand{\topic}[1]{\def\mm@topic{#1}}
\newcommand{\level}[1]{\def\mm@level{#1}}
\newcommand{\grade}[1]{\def\mm@grade{#1}}
\newcommand{\resourceno}[1]{\def\mm@no{#1}}
\newcommand{\topiccode}[1]{\def\mm@code{#1}}
\renewcommand{\description}[1]{\def\mm@description{#1}}

% Short codes for the label in the top right corner, as on the website.
\newcommand\mm@typecode{%
  \ifdefstring{\mm@type}{Guide}{GD}{%
  \ifdefstring{\mm@type}{Course Guide}{CG}{%
  \ifdefstring{\mm@type}{Problem Spotlight}{PS}{%
  \ifdefstring{\mm@type}{Short Note}{SN}{\MakeUppercase{\mm@type}}}}}}
\newcommand\mm@levelcode{%
  \ifdefstring{\mm@level}{Beginner}{BEGIN}{%
  \ifdefstring{\mm@level}{Intermediate}{INTER}{%
  \ifdefstring{\mm@level}{Advanced}{ADV}{\MakeUppercase{\mm@level}}}}}

\newcommand\mm@dot{\enspace\textperiodcentered\enspace}

\renewcommand{\maketitle}{%
  \begin{titlepage}
  \newgeometry{top=1.6cm, bottom=2cm, left=2.6cm, right=2.6cm}
  \pagecolor{mmground}%
  \setlength{\parskip}{0pt}%
  % top bar
  {\mm@sans\bfseries\large\mmlogo[1.05em]\hspace{0.5em}Math Mentors\par}
  \vspace{0.55cm}{\color{mmink}\hrule height 0.6pt}
  \vspace{4cm}
  % title and label
  \begin{minipage}[t]{0.72\linewidth}
    {\mm@sans\small\color{mmmuted}Resources\ifx\mm@topic\@empty\else
      \enspace/\enspace\mm@topic\fi\par}
    \vspace{0.5cm}
    {\mm@sans\bfseries\fontsize{34}{39}\selectfont\raggedright\@title\par}
    \vspace{0.45cm}
    {\mm@sans\color{mmmuted}\mm@type
      \ifx\mm@topic\@empty\else\mm@dot\mm@topic\fi
      \ifx\mm@level\@empty\else\mm@dot\mm@level\fi\par}
    \vspace{0.15cm}
    {\color{mmmuted}\@author\ifx\mm@grade\@empty\else, \mm@grade\fi
      \mm@dot{\mm@mono\small\@date}\par}
  \end{minipage}\hfill
  \begin{minipage}[t]{0.2\linewidth}\raggedleft
    \vspace{0pt}
    \fcolorbox{mmedge}{mmcard}{\parbox{2.1cm}{\vspace{0.15cm}\mm@mono\footnotesize
      \baselineskip=1.4em\leftskip=0.15cm\mm@typecode\par
      \ifx\mm@code\@empty\else\mm@code\par\fi
      \ifx\mm@level\@empty\else\mm@levelcode\par\fi
      \ifx\mm@no\@empty\else No.~\mm@no\fi\par\vspace{0.1cm}}}
  \end{minipage}
  \vspace{1.4cm}
  % description card
  \ifx\mm@description\@empty\else
  \begin{tcolorbox}[enhanced, sharp corners, colback=mmcard, colframe=mmedge,
    boxrule=0.6pt, left=0.8cm, right=0.8cm, top=0.6cm, bottom=0.6cm]
    \setlength{\parskip}{0.6em}\mm@description
  \end{tcolorbox}
  \fi
  \vfill
  {\color{mmink}\hrule height 0.6pt}\vspace{0.3cm}
  {\mm@sans\footnotesize\color{mmfaint}math-mentors.org\hfill
   Short math resources written by high school students\par}
  \end{titlepage}
  \restoregeometry
  \nopagecolor
  \setcounter{page}{1}}

% ---- Boxes -----------------------------------------------------------
% definition and theorem look like the cards on the website:
% a label, a thin red line, then the text.
% Write the name in square brackets: \begin{definition}[Complex number]
\newcounter{mmbox}[section]
\renewcommand{\themmbox}{\thesection.\arabic{mmbox}}
\newcommand\mm@label[2]{% #1 word, #2 optional name
  \refstepcounter{mmbox}%
  {\mm@sanssemi #1 \themmbox}%
  \if\relax\detokenize{#2}\relax\else
    {\mm@sans\color{mmmuted}\enspace#2}\fi}

\newcommand\mm@card[2]{%
  \newenvironment{#1}[1][]{%
    \refstepcounter{mmbox}%
    \begin{tcolorbox}[enhanced, breakable, sharp corners,
      colback=mmcard, colframe=mmedge, boxrule=0.6pt,
      colbacktitle=mmcard, coltitle=mmink,
      titlerule=1pt, titlerule style={mmred},
      left=0.45cm, right=0.45cm, top=0.35cm, bottom=0.4cm,
      toptitle=0.25cm, bottomtitle=0.2cm,
      before skip=1em, after skip=1em,
      title={{\mm@sanssemi #2 \themmbox}%
        \if\relax\detokenize{##1}\relax\else
          {\mm@sans\color{mmmuted}\enspace##1}\fi}]}
    {\end{tcolorbox}}}
\mm@card{definition}{Definition}
\mm@card{theorem}{Theorem}
\mm@card{formula}{Formula}

% example: no box, just a label.
\newenvironment{example}[1][]
  {\par\medskip\mm@label{Example}{#1}\par\nopagebreak\smallskip}
  {\par\medskip}
\newenvironment{solution}
  {\par\smallskip{\mm@sanssemi Solution.}\enspace\ignorespaces}
  {\par}
\newenvironment{proof}
  {\par\smallskip{\mm@sanssemi Proof.}\enspace\ignorespaces}
  {\hfill$\square$\par}
\newenvironment{note}
  {\par\medskip{\mm@sanssemi Note.}\enspace\color{mmmuted}\ignorespaces}
  {\par\medskip}

% problem lists: \begin{problems} \item ... \end{problems}
\newlist{problems}{enumerate}{2}
\setlist[problems,1]{label={\mm@sanssemi\arabic*.}, leftmargin=2em, itemsep=0.8em}
\setlist[problems,2]{label=(\alph*), leftmargin=2em, itemsep=0.2em}

\RequirePackage[hidelinks]{hyperref}

% ---- About page ------------------------------------------------------
% Added after the last page of every document.
\newcommand\mm@link[2]{\mbox{\href{#1}{\mm@sanssemi\small #2}}}
\newcommand\mm@email{\mm@link{mailto:contact@math-mentors.org}{contact@math-mentors.org}}
\newcommand\mm@site[1]{\mm@link{https://math-mentors.org#1}{math-mentors.org#1}}
\AtEndDocument{%
  \clearpage
  \normalfont\normalsize\color{mmink}\raggedright
  \phantomsection
  \addcontentsline{toc}{section}{About Math Mentors}%
  \section*{About Math Mentors}
  Math Mentors is a student-run volunteer group. We write math guides, notes
  and worked problems for other students. Our mission is to give every student
  clear math resources for free. They are all on \mm@site{}, and you do not
  need an account. An editor checks each one before it goes up.

  \subsection*{Sending Your Own Work}
  Any student can send a guide, a note or a worked problem. Email it to
  \mm@email{} with your first name or a username and your grade. The rules and
  the full list of what to write in the email are on \mm@site{/contribute}.
  The \LaTeX{} template used for this document is on \mm@site{/template}.

  \subsection*{Reporting a Mistake}
  If you find a mistake in this document, email \mm@email{}. Write the title,
  the page number and what is wrong. Corrected versions are posted on
  \mm@site{}.\par}
\endinput
