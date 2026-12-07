import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRight, Download } from "@/components/icons";
import { Action, H2, PageHead, TextLink, wrap } from "@/components/ui";
import { site } from "@/data/site";
import { OVERLEAF_PAGE, courseCodes, exampleSource, imageSize, templateInfo } from "@/lib/template";

export const metadata: Metadata = {
  title: "Template and formatting",
  description:
    "Download the Math Mentors LaTeX template, open it in Overleaf and format a guide, note or problem with it.",
};

const contents = [
  { id: "setup", label: "Setup" },
  { id: "files", label: "Files you can edit" },
  { id: "cover", label: "Cover page" },
  { id: "structure", label: "Sections and contents" },
  { id: "about-page", label: "About page" },
  { id: "boxes", label: "Boxes and labels" },
  { id: "math", label: "Equations" },
  { id: "figures", label: "Figures and tables" },
  { id: "references", label: "Cross-references and sources" },
  { id: "packages", label: "Extra packages" },
  { id: "writing", label: "Writing and notation" },
  { id: "errors", label: "Common errors" },
  { id: "checklist", label: "Checklist before sending" },
];

const files = [
  {
    name: "main.tex",
    edit: true,
    text: "Your document. Fill in the cover details at the top and replace the sample text with your own.",
  },
  {
    name: "Image files",
    edit: true,
    text: "Add your own next to main.tex. Use names without spaces, such as unit-circle.png.",
  },
  {
    name: "mathmentors.cls",
    edit: false,
    text: "The class file. It sets the fonts, colors, margins, cover, headers and boxes for every Math Mentors PDF, and it adds the About page at the end.",
  },
  {
    name: "fonts/",
    edit: false,
    text: "The font files and their licenses. The class file loads them by name from this folder, so the document stops compiling if the folder is renamed or moved.",
  },
];

const coverFields = [
  { cmd: "\\title{...}", text: "The title. It is also printed at the top right of every page, so keep it short enough for one line." },
  { cmd: "\\author{...}", text: "Your first name or a username, the same as in your submission email." },
  { cmd: "\\grade{...}", text: 'Your grade, written as "Grade 10". Delete the line to leave it out.' },
  { cmd: "\\date{...}", text: 'The day you finished this version, written as "4 Dec 2026".' },
  { cmd: "\\type{...}", text: "Guide, Course Guide, Problem Spotlight or Short Note, spelled exactly like this. The label in the corner turns it into GD, CG, PS or SN." },
  { cmd: "\\topic{...}", text: "The course or topic. If it is already on the Courses page, use the same name." },
  { cmd: "\\level{...}", text: "Beginner, Intermediate or Advanced. Beginner posts are listed under Intro on this site." },
  { cmd: "\\topiccode{...}", text: "A short code for the topic in capitals. Codes of up to 10 characters fit on one line of the label." },
  { cmd: "\\resourceno{...}", text: "Leave the braces empty. An editor adds the number when the post is published." },
  { cmd: "\\description{...}", text: "Two short paragraphs: what the document covers, then what the reader should already know. Leave a blank line between them." },
];

const errors: { message: ReactNode; fix: ReactNode }[] = [
  {
    message: <Code>{'The font "SourceSerif4-Regular" cannot be found'}</Code>,
    fix: "The fonts folder is missing, renamed or in the wrong place. It has to sit next to main.tex. Download the template again and copy the folder back.",
  },
  {
    message: "The PDF compiles but the fonts do not match the pictures on this page",
    fix: "The compiler is pdfLaTeX, which uses substitute fonts. Change it to XeLaTeX.",
  },
  {
    message: <Code>{"Command \\proof already defined"}</Code>,
    fix: (
      <>
        Remove <Code>{"\\usepackage{amsthm}"}</Code>. The class file has its own theorem and proof environments.
      </>
    ),
  },
  {
    message: (
      <>
        Many errors after <Code>{"\\begin{description}"}</Code>
      </>
    ),
    fix: (
      <>
        The template uses <Code>{"\\description"}</Code> for the cover text, so the LaTeX list with that name does not
        work. Use <Code>itemize</Code> and make the first words bold with <Code>{"\\textbf{...}"}</Code>.
      </>
    ),
  },
  {
    message: <>A reference prints as ??</>,
    fix: (
      <>
        The name in <Code>{"\\ref{...}"}</Code> does not match any <Code>{"\\label{...}"}</Code>, or the document has
        only been compiled once. Check the spelling and compile again.
      </>
    ),
  },
];

const checklist = [
  "The document compiles with XeLaTeX and shows no errors.",
  "The cover has your own title, author, date, type, topic, level and description, and the resource number is empty.",
  "None of the sample text from main.tex is left.",
  "The last page is About Math Mentors.",
  "mathmentors.cls and the fonts folder are the ones from the download.",
  "Every example has a full solution, and every problem set has solutions.",
  "Every figure and every quoted result that is not yours has a source.",
  "No line of math or text runs past the right margin.",
];

export default function TemplatePage() {
  const info = templateInfo();

  return (
    <div className={wrap}>
      <PageHead title="Template and formatting">
        <p>
          Math Mentors PDFs are made with one LaTeX template, which sets the cover, fonts, colors and boxes. You write
          in <Code>main.tex</Code> and leave the other files alone. This page explains how to open the template and what
          each command does.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Action href={info.zip} download>
            <Download className="h-4 w-4" />
            Download template (.zip)
          </Action>
          <Action href={OVERLEAF_PAGE} variant="plain" newTab>
            Open in Overleaf
            <ArrowUpRight className="h-4 w-4" />
          </Action>
        </div>
        <p className="typed mt-3 text-[0.84rem] text-faint">
          Version {info.version} · {info.size}
        </p>
      </PageHead>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
        <PageImage name="page-1" alt="Cover page of the template with the title, author, level, catalog label and description" caption="Cover, made from the details at the top of main.tex" />
        <PageImage name="page-3" alt="First content page of the template with a definition box, an example, a note and a problem list" caption="First section of the sample text" />
        <PageImage name="page-4" alt="Last page of the template, About Math Mentors, with how to send work and report a mistake" caption="About page, added at the end of every PDF" />
      </ul>

      <div className="mt-16 grid gap-x-14 gap-y-10 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <nav aria-label="On this page" className="lg:sticky lg:top-20 lg:self-start">
          <p className="font-display text-[0.95rem] font-semibold">On this page</p>
          <ul className="mt-2 gap-x-8 font-display text-[0.92rem] sm:columns-2 lg:columns-1">
            {contents.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`} className="inline-flex min-h-9 items-center text-muted hover:text-ink hover:underline lg:min-h-8">
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-16">
          <Section id="setup" title="Setup">
            <H3>In Overleaf</H3>
            <Steps>
              <li>
                Select Open in Overleaf at the top of this page and log in if Overleaf asks you to. It copies the
                template into a new project in your account.
              </li>
              <li>
                If Overleaf shows an error, download the zip. In Overleaf, choose New project, then Existing project
                (.zip), and select the file. You do not need to unzip it.
              </li>
              <li>
                Open File, then Settings, and check that Compiler is set to <strong>XeLaTeX</strong>. Overleaf usually
                starts new projects with pdfLaTeX, which changes the fonts.
              </li>
              <li>Rename the project to the title of your document and recompile.</li>
            </Steps>

            <H3>On your own computer</H3>
            <P>
              Install TeX Live or MacTeX, unzip the template and run this command in its folder. In an editor such as
              TeXstudio or VS Code, choose XeLaTeX as the compiler.
            </P>
            <Pre>latexmk -xelatex main.tex</Pre>
          </Section>

          <Section id="files" title="Files you can edit">
            <P>
              Only <Code>main.tex</Code> and your own images should change. Do not edit, rename, move or delete the class
              file or the fonts.
            </P>
            <dl className="mt-5 divide-y divide-ruling border-y border-ruling">
              {files.map((f) => (
                <div key={f.name} className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[15rem_1fr]">
                  <dt className="flex items-baseline justify-between gap-4">
                    <span className="typed text-[0.92rem]">{f.name}</span>
                    <span className={`font-display text-[0.9rem] font-semibold ${f.edit ? "" : "text-rule"}`}>
                      {f.edit ? "Edit" : "Do not edit"}
                    </span>
                  </dt>
                  <dd className="text-[0.98rem] leading-[1.6] text-muted">{f.text}</dd>
                </div>
              ))}
            </dl>
            <P>README.txt and the preview PDF in the zip are only for reference. You can delete them.</P>
            <P>
              Editors compile your <Code>main.tex</Code> with the original class file and fonts before publishing.
              Changes to those files will not appear in the published PDF, and a document that depends on them may not
              compile.
            </P>
            <P>
              The same applies to commands in <Code>main.tex</Code> that override the format. Do not change the margins,
              fonts, line spacing, heading styles, header, footer or the template colors. If your document needs
              something the template cannot do, email{" "}
              <TextLink href={`mailto:${site.contactEmail}?subject=${encodeURIComponent("Template question")}`}>
                {site.contactEmail}
              </TextLink>
              .
            </P>
          </Section>

          <Section id="cover" title="Cover page">
            <P>
              The cover is built from the commands above <Code>{"\\begin{document}"}</Code>. Change the text inside the
              braces and keep the command names.
            </P>
            <dl className="mt-5 divide-y divide-ruling border-y border-ruling">
              {coverFields.map((f) => (
                <div key={f.cmd} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[11rem_1fr]">
                  <dt className="typed text-[0.9rem] leading-[1.7]">{f.cmd}</dt>
                  <dd className="text-[0.98rem] leading-[1.6] text-muted">{f.text}</dd>
                </div>
              ))}
            </dl>
            <H3>Topic codes already in use</H3>
            <P>Use the matching code if your topic is in this list. For a new topic, choose a code that is not taken.</P>
            <dl className="mt-4 grid max-w-[40rem] gap-x-10 sm:grid-cols-2">
              {courseCodes.map((c) => (
                <div key={c.code} className="flex items-baseline justify-between gap-4 border-b border-ruling py-2">
                  <dt className="text-[0.98rem] text-muted">{c.name}</dt>
                  <dd className="typed text-[0.88rem]">{c.code}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="structure" title="Sections and contents">
            <P>
              Use <Code>{"\\section{...}"}</Code> for the main parts and <Code>{"\\subsection{...}"}</Code> for the parts
              inside them. LaTeX numbers both (1, 1.1, 1.2) and adds them to the contents page, so do not type numbers
              yourself. <Code>{"\\subsubsection{...}"}</Code> prints a bold heading at the start of a paragraph and adds
              the period for you.
            </P>
            <P>
              Capitalize the main words of a heading, as in {'"Adding Complex Numbers"'}, and keep it to about five
              words. Start the first section with the math. The cover description already says what the document is
              about.
            </P>
            <P>
              Keep <Code>{"\\maketitle"}</Code> in every document. A document of three pages or less does not need a
              contents page, so delete these two lines from it:
            </P>
            <Pre>{"\\tableofcontents\n\\newpage"}</Pre>
          </Section>

          <Section id="about-page" title="About page">
            <P>
              The last page of every PDF is titled {'"About Math Mentors"'}. It says what Math Mentors is, how to send
              your own work and how to report a mistake. The class file adds the page and lists it in the contents, so
              there is nothing to write in <Code>main.tex</Code>.
            </P>
            <P>
              Do not add your own section about Math Mentors or about joining. Contact details belong only on this page.
            </P>
          </Section>

          <Section id="boxes" title="Boxes and labels">
            <P>
              Each environment below has one use. Do not put text in a box only to make it stand out. The name in square
              brackets is optional. Definitions, theorems, formulas and examples share one set of numbers that restarts
              in each section, so Definition 1.1 can be followed by Example 1.2.
            </P>
            <Example name="definition" title="Definition" alt="A bordered box labeled Definition 1.1, Even function">
              The exact meaning of a new term. Define a term before you use it.
            </Example>
            <Example name="theorem" title="Theorem and proof" alt="A bordered box labeled Theorem 1.1, followed by a proof that ends with a square">
              A statement that is always true. Put the proof after the box. The square at the end is added for you.
            </Example>
            <Example name="formula" title="Formula" alt="A bordered box labeled Formula 1.1 with the quadratic formula">
              A formula the reader will come back to. Say what each letter means and when the formula applies.
            </Example>
            <Example name="example" title="Example and solution" alt="Example 1.1, Factoring, with a worked solution">
              A problem you solve in full. The solution goes inside the example.
            </Example>
            <Example name="note" title="Note" alt="A short note in gray text">
              A short comment, such as a common mistake. Keep it to one or two sentences.
            </Example>
            <Example name="problems" title="Problem lists" alt="A numbered problem list with parts (a) and (b)">
              Exercises for the reader. A second list inside an item makes parts (a), (b) and so on. Put the solutions in
              a separate subsection after the problems.
            </Example>
          </Section>

          <Section id="math" title="Equations">
            <P>
              Put short math in the sentence with <Code>$...$</Code>. Put a longer equation on its own line with{" "}
              <Code>{"\\[ ... \\]"}</Code>. Avoid <Code>$$...$$</Code>, which can give uneven spacing in LaTeX.
            </P>
            <Example name="align" title="Calculations with several steps" alt="A three-line calculation lined up at the equals signs">
              Use <Code>align*</Code> with one step on each line. Put <Code>&amp;</Code> before each equals sign so the
              signs line up, and end every line except the last with <Code>{"\\\\"}</Code>.
            </Example>
            <P>
              Use the commands for function names: <Code>{"\\sin x"}</Code>, <Code>{"\\ln x"}</Code> and{" "}
              <Code>{"\\lim"}</Code>. Typing <Code>{"sin\u00a0x"}</Code> in math mode prints the letters in italics, as if s, i
              and n were multiplied.
            </P>
          </Section>

          <Section id="figures" title="Figures and tables">
            <Example name="figure" title="Figures" alt="A centered graph of a parabola with the caption Figure 1">
              Upload the image next to <Code>main.tex</Code>. LaTeX adds {'"Figure 1:"'} to the caption, so write only
              the description.
            </Example>
            <P>
              Draw your own figures, for example with TikZ (already loaded), GeoGebra or Desmos. Export graphs as PDF, or
              as PNG at least 1200 pixels wide. Do not use screenshots of textbooks or other websites. If an image has a
              license that allows reuse, name the author and the license in the caption.
            </P>
            <Example name="table" title="Tables" alt="A table with three columns and horizontal lines only">
              Use <Code>{"\\toprule"}</Code>, <Code>{"\\midrule"}</Code> and <Code>{"\\bottomrule"}</Code> for the lines,
              and no vertical lines.
            </Example>
          </Section>

          <Section id="references" title="Cross-references and sources">
            <P>
              To refer to a numbered box, add a label right after its first line and use the label in the text. The
              number updates if you add a box before it.
            </P>
            <Pre>{`\\begin{definition}[Even function]\\label{def:even}
...
\\end{definition}

By Definition~\\ref{def:even}, $x^2$ is even.`}</Pre>
            <P>
              Start labels with <Code>def:</Code>, <Code>thm:</Code>, <Code>for:</Code>, <Code>ex:</Code> or{" "}
              <Code>fig:</Code> so they are easy to find. In a figure, the label goes after the caption.
            </P>
            <P>
              List the books, papers and websites you used at the end of the document, and cite them in the text with{" "}
              <Code>{"\\cite{...}"}</Code>.
            </P>
            <Pre>{`\\begin{thebibliography}{9}
\\bibitem{needham} T. Needham, \\textit{Visual Complex
  Analysis}, Oxford University Press, 1997.
\\end{thebibliography}`}</Pre>
          </Section>

          <Section id="packages" title="Extra packages">
            <P>
              The class file already loads these packages, so you do not need to add them: <Code>amsmath</Code>,{" "}
              <Code>amssymb</Code>, <Code>xcolor</Code>, <Code>tikz</Code>, <Code>tcolorbox</Code>, <Code>enumitem</Code>,{" "}
              <Code>booktabs</Code>, <Code>graphicx</Code> and <Code>hyperref</Code>.
            </P>
            <P>
              You can add a package that gives you new symbols or layouts, such as <Code>esint</Code> for surface
              integrals or <Code>multicol</Code> for columns. Put it on the line after{" "}
              <Code>{"\\documentclass{mathmentors}"}</Code>. Do not add <Code>amsthm</Code>, <Code>geometry</Code>,{" "}
              <Code>fancyhdr</Code>, <Code>titlesec</Code> or font packages, because they conflict with the template or
              change its format.
            </P>
          </Section>

          <Section id="writing" title="Writing and notation">
            <P>Many readers are studying in a second language, so the wording should be as plain as the math allows.</P>
            <Bullets>
              <li>Keep most sentences under 20 words and give one instruction in each.</li>
              <li>{'Write instructions directly: "Multiply both sides by 2."'}</li>
              <li>{'Use one word for one thing. If you call it a "factor" once, do not call it a "divisor" later.'}</li>
              <li>Avoid idioms and jokes that only work in English.</li>
              <li>Show every step of a calculation, including the ones that seem obvious to you.</li>
            </Bullets>
            <H3>Notation</H3>
            <Bullets>
              <li>Write decimals with a point (3.5) and open intervals with parentheses, as in (a, b).</li>
              <li>
                Multiply numbers with <Code>{"\\cdot"}</Code>, and write nothing between a number and a letter (3x).
              </li>
              <li>
                Write <Code>{"\\tan x"}</Code> for tangent and <Code>{"\\ln x"}</Code> for the natural logarithm.
              </li>
              <li>
                Use SI units in upright letters with a space before them, as in <Code>{"$5~\\mathrm{cm}$"}</Code>.
              </li>
            </Bullets>
          </Section>

          <Section id="errors" title="Common errors">
            <dl className="mt-4 max-w-[46rem] divide-y divide-ruling border-y border-ruling">
              {errors.map((e, i) => (
                <div key={i} className="py-4">
                  <dt className="font-display font-semibold">{e.message}</dt>
                  <dd className="mt-1.5 text-[0.98rem] leading-[1.6] text-muted">{e.fix}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="checklist" title="Checklist before sending">
            <Bullets>
              {checklist.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </Bullets>
            <P>
              Then email the PDF, <Code>main.tex</Code> and your image files. You do not need to send the class file or
              the fonts. The <TextLink href="/contribute">Contribute</TextLink> page lists what else to write in the
              email.
            </P>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <H2 id={id} className="scroll-mt-20 border-t border-ink/70 pt-6">
        {title}
      </H2>
      {children}
    </section>
  );
}

function H3({ children }: { children: ReactNode }) {
  return <h3 className="mt-8 font-display text-[1.08rem] font-semibold">{children}</h3>;
}

function P({ children }: { children: ReactNode }) {
  return <p className="mt-4 max-w-[68ch] text-[1.02rem] leading-[1.7] text-muted">{children}</p>;
}

function Code({ children }: { children: ReactNode }) {
  return <code className="typed text-[0.92em] break-words text-ink">{children}</code>;
}

function Pre({ children }: { children: string }) {
  return (
    <pre
      tabIndex={0}
      className="typed mt-4 max-w-[46rem] overflow-x-auto rounded-[3px] border border-edge bg-card px-4 py-3.5 text-[0.86rem] leading-[1.65]"
    >
      {children}
    </pre>
  );
}

const listText = "mt-4 max-w-[66ch] space-y-2 pl-5 text-[1.02rem] leading-[1.65] text-muted";

function Steps({ children }: { children: ReactNode }) {
  return <ol className={`list-decimal marker:font-display marker:text-faint ${listText}`}>{children}</ol>;
}

function Bullets({ children }: { children: ReactNode }) {
  return <ul className={`list-disc ${listText}`}>{children}</ul>;
}

/** One template element: when to use it, its LaTeX, and what the template prints. */
function Example({ name, title, alt, children }: { name: string; title: string; alt: string; children: ReactNode }) {
  return (
    <div className="mt-9">
      <h3 className="font-display text-[1.08rem] font-semibold">{title}</h3>
      <p className="mt-1.5 max-w-[68ch] text-[1.02rem] leading-[1.65] text-muted">{children}</p>
      <div className="mt-4 grid overflow-hidden rounded-[3px] border border-edge md:grid-cols-2">
        <pre tabIndex={0} className="typed overflow-x-auto bg-card px-4 py-4 text-[0.82rem] leading-[1.65]">
          {exampleSource(name)}
        </pre>
        <div className="flex items-center border-t border-edge bg-white px-5 py-5 md:border-t-0 md:border-l">
          <Image src={`/template/${name}.png`} alt={alt} {...imageSize(name)} sizes="(min-width: 768px) 24rem, 90vw" className="h-auto w-full max-w-[26rem]" />
        </div>
      </div>
    </div>
  );
}

function PageImage({ name, alt, caption }: { name: string; alt: string; caption: string }) {
  return (
    <li>
      <Image src={`/template/${name}.png`} alt={alt} {...imageSize(name)} sizes="(min-width: 1152px) 22rem, (min-width: 640px) 33vw, 50vw" className="h-auto w-full border border-edge" />
      <p className="mt-2 text-[0.9rem] leading-[1.5] text-muted">{caption}</p>
    </li>
  );
}
