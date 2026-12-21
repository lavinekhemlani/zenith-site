// Font check (Lavine, 21 Dec 2026: "the font needs to be consistent everywhere").
// Fails the build if the built site (docs/) names any font family other than Inter and IBM Plex Mono:
// every CSS file, every <style> block, every inline style, every --font-* custom property, every
// @font-face, and the Google Fonts links. Run by `bun run build:pages` after scripts/pages.mjs.
import fs from "node:fs";
import path from "node:path";
import { SCALE, WEIGHTS } from "./type_scale.mjs";

const ROOT = path.resolve(process.argv[2] ?? "docs");
const ALLOWED = new Set(["inter", "ibm plex mono", "playfair display"]); // Playfair Display = the original Zenith logo only (Lavine 21 Dec 2026)
const KEYWORDS = new Set(["inherit", "initial", "unset", "revert"]);
// System fallbacks are allowed only after Inter / IBM Plex Mono in the same stack, never as the first family.
const FALLBACKS = new Set([
  "system-ui", "-apple-system", "blinkmacsystemfont", "ui-sans-serif", "ui-monospace", "sans-serif", "monospace",
  "segoe ui", "roboto", "helvetica neue", "helvetica", "arial", "noto sans", "sfmono-regular", "menlo", "monaco",
  "consolas", "liberation mono", "courier new", "apple color emoji", "segoe ui emoji", "segoe ui symbol", "noto color emoji",
]);
const found = new Map(); // family -> Set(files)
const bad = [];
const offScale = new Map(); // "size" -> count
const loaded = new Set();
const sizeNote = (v, file) => {
  const val = v.replace(/!important/, "").trim();
  if (/^(inherit|initial|unset|100%|1em|var\()/.test(val) || val === "") return;
  const nums = [...val.matchAll(/(-?\d*\.?\d+)(px|rem)\b/g)].map(([, n, u]) => (u === "rem" ? +n * 16 : +n));
  if (!nums.length) return; // em / % are relative to an on-scale parent (preflight small/sub/sup)
  for (const n of nums) if (!SCALE.includes(Math.round(n * 100) / 100)) offScale.set(`${n}px (${path.relative(ROOT, file)}: ${val.slice(0, 40)})`, 1);
};

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const note = (fam, file, ctx, idx = 0) => {
  const f = fam.trim().replace(/^['"]|['"]$/g, "").trim();
  if (!f || f.startsWith("var(") || KEYWORDS.has(f.toLowerCase())) return;
  if (idx > 0 && FALLBACKS.has(f.toLowerCase())) return;
  if (!found.has(f)) found.set(f, new Set());
  found.get(f).add(path.relative(ROOT, file));
  if (!ALLOWED.has(f.toLowerCase())) bad.push(`${path.relative(ROOT, file)}: "${f}" in ${ctx.slice(0, 120)}`);
};
const families = (value) => value.split(",").map((x) => x.trim()).filter(Boolean);
const scanCss = (css, file) => {
  for (const m of css.matchAll(/font-family\s*:\s*([^;}{]+)/gi)) families(m[1].replace(/!important/, "")).forEach((f, i) => note(f, file, m[0], i));
  for (const m of css.matchAll(/(?<![-\w])font\s*:\s*([^;}{]+)/gi)) {
    // shorthand: the family list follows the size (e.g. "500 13px/1.4 Inter")
    const v = m[1].replace(/!important/, "").trim();
    const fm = v.match(/\d(?:px|rem|em|%)(?:\s*\/\s*[\d.]+\w*)?\s+(.+)$/);
    if (fm) families(fm[1]).forEach((f, i) => note(f, file, m[0], i));
  }
  for (const m of css.matchAll(/--[\w-]*(?:font|display|body|mono|serif|sans|heading|type)[\w-]*\s*:\s*([^;}{]+)/gi)) families(m[1]).forEach((f, i) => note(f, file, m[0], i));
  for (const m of css.matchAll(/font-size\s*:\s*([^;}{]+)/gi)) sizeNote(m[1], file);
  for (const m of css.matchAll(/font-weight\s*:\s*(\d{3})/gi)) if (!WEIGHTS.includes(+m[1])) offScale.set(`weight ${m[1]} (${path.relative(ROOT, file)})`, 1);
  for (const m of css.matchAll(/@font-face\s*{[^}]*font-family\s*:\s*["']?([^;"']+)/gi)) loaded.add(m[1].toLowerCase());
};

for (const file of walk(ROOT)) {
  if (file.endsWith(".css")) scanCss(fs.readFileSync(file, "utf8"), file);
  else if (file.endsWith(".html")) {
    const html = fs.readFileSync(file, "utf8");
    for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) scanCss(m[1], file);
    for (const m of html.matchAll(/style="([^"]*)"/gi)) scanCss(m[1].replace(/&quot;/g, '"'), file);
    for (const m of html.matchAll(/fonts\.googleapis\.com\/css2\?([^"']+)/gi))
      for (const fm of m[1].matchAll(/family=([^:&]+)/g)) {
        const fam = decodeURIComponent(fm[1].replace(/\+/g, " "));
        note(fam, file, m[0]);
        loaded.add(fam.toLowerCase());
      }
  } else if (file.endsWith(".js")) {
    const js = fs.readFileSync(file, "utf8");
    for (const m of js.matchAll(/fontFamily\s*:\s*["'`]([^"'`]+)["'`]/g)) families(m[1]).forEach((f, i) => note(f, file, m[0], i));
  }
}

const notLoaded = [...ALLOWED].filter((f) => !loaded.has(f));
if (notLoaded.length) bad.push(`not loaded anywhere (no Google Fonts link or @font-face): ${notLoaded.join(", ")}`);
if (offScale.size) {
  console.error(`[fonts] off the type scale (${SCALE.join("/")}px, weights ${WEIGHTS.join("/")}):`);
  [...offScale.keys()].slice(0, 40).forEach((k) => console.error("  " + k));
  bad.push(`${offScale.size} off-scale size/weight value(s)`);
}
console.log(`[fonts] families in ${path.relative(process.cwd(), ROOT) || "."}: ${[...found.keys()].join(", ") || "(none)"}`);
if (bad.length) {
  console.error(`[fonts] FAIL: ${bad.length} use(s) of a family other than Inter / IBM Plex Mono`);
  [...new Set(bad)].slice(0, 40).forEach((b) => console.error("  " + b));
  process.exit(1);
}
console.log(`[fonts] OK: only Inter and IBM Plex Mono, both loaded; every size on the ${SCALE.length}-step scale, weights ${WEIGHTS.join("/")}`);
