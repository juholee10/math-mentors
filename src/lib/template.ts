// Facts about the LaTeX template, read from the files themselves so the
// /template page stays correct when the template changes. Run
// `npm run template` after editing anything in template/.

import fs from "node:fs";
import path from "node:path";
import courseInfo from "../../content/courses.json";

const ROOT = process.cwd();
const ZIP = "/template/math-mentors-template.zip";

/** LaTeX source of one example, from template/examples. */
export function exampleSource(name: string) {
  return fs.readFileSync(path.join(ROOT, "template", "examples", `${name}.tex`), "utf8").trimEnd();
}

/** Pixel size of an image in public/template, from the PNG header. */
export function imageSize(name: string) {
  const png = fs.readFileSync(path.join(ROOT, "public", "template", `${name}.png`));
  return { width: png.readUInt32BE(16), height: png.readUInt32BE(20) };
}

export function templateInfo() {
  const cls = fs.readFileSync(path.join(ROOT, "template", "math-mentors-template", "mathmentors.cls"), "utf8");
  const version = cls.match(/\\ProvidesClass\{mathmentors\}\[\S+ v([\d.]+)/)?.[1];
  if (!version) throw new Error("mathmentors.cls: no version found in \\ProvidesClass.");
  const kb = Math.round(fs.statSync(path.join(ROOT, "public", ZIP)).size / 1024);
  return { version, zip: ZIP, size: `${kb} KB` };
}

/** A page that sends the template files to Overleaf. Built by `npm run template`. */
export const OVERLEAF_PAGE = "/template/open-in-overleaf.html";

export const courseCodes = Object.entries(courseInfo as Record<string, { code?: string }>).flatMap(([name, c]) =>
  c.code ? [{ name, code: c.code }] : []
);
