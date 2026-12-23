// Build the free PDF of the US Private Credit Map from the same data as the page.
//   node scripts/build-private-credit-map-pdf.mjs
// Writes public/downloads/zenith-us-private-credit-map.pdf (needs Google Chrome installed).
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), "..");
const map = JSON.parse(readFileSync(join(ROOT, "src/v2/pages/tools/us-private-credit-map.json"), "utf8"));
const OUT = join(ROOT, "public/downloads/zenith-us-private-credit-map.pdf");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const FIELDS = [
  ["funds", "What it funds"],
  ["ticket", "Typical ticket"],
  ["tenor", "Typical tenor"],
  ["structures", "Structures"],
  ["needs", "What they need to see"],
  ["watch", "Watch for"],
];

const cards = map.lenders
  .map(
    (l, i) => `<article class="lender">
  <p class="label">${String(i + 1).padStart(2, "0")} &nbsp; ${esc(l.kind)}</p>
  <h2>${esc(l.name)}</h2>
  <dl>${FIELDS.map(([k, label]) => `<dt>${label}</dt><dd>${esc(l[k])}</dd>`).join("")}</dl>
</article>`,
  )
  .join("\n");

const needs = map.needs
  .map((n) => {
    const who = map.lenders.filter((l) => l.uses.includes(n.id)).map((l) => esc(l.name));
    return `<tr><td>${esc(n.label)}</td><td>${who.join(", ")}</td></tr>`;
  })
  .join("");

const html = `<!doctype html><html><head><meta charset="utf-8"><title>Who Lends to What: US Private Credit Map | Zenith</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
<style>
@page { size: Letter; margin: 0.6in 0.6in 0.7in; }
:root { --ink:#161616; --paper:#FBFBF8; --panel:#F4F3F0; --mute:#5E5D59; --rule:#CFCDC7; }
* { box-sizing: border-box; }
body { margin:0; font-family: Inter, Arial, sans-serif; font-weight:300; color:var(--ink); font-size:10.5pt; line-height:1.45; }
.label { font-family:Inter, Arial, sans-serif; font-weight:500; font-size:7.5pt; letter-spacing:.12em; text-transform:uppercase; color:var(--mute); margin:0; }
h1 { font-weight:300; font-size:30pt; letter-spacing:-.02em; line-height:1.08; margin:14px 0 12px; }
h2 { font-weight:500; font-size:14pt; margin:8px 0 10px; letter-spacing:-.01em; }
.lead { color:var(--mute); font-size:12pt; max-width:6.4in; margin:0; }
.cover { border-top:2px solid var(--ink); padding-top:18px; margin-bottom:26px; }
table { width:100%; border-collapse:collapse; margin-top:10px; }
td { border-bottom:1px solid var(--rule); padding:7px 10px 7px 0; vertical-align:top; font-size:9.5pt; }
td:first-child { width:2.1in; font-weight:500; }
.lender { border-top:2px solid var(--ink); padding-top:12px; margin-top:22px; break-inside:avoid; }
dl { display:grid; grid-template-columns:1.8in 1fr; margin:0; }
dt { font-family:Inter, Arial, sans-serif; font-weight:500; font-size:7.5pt; letter-spacing:.1em; text-transform:uppercase; color:var(--mute); padding:6px 0; border-top:1px solid var(--rule); }
dd { margin:0; padding:5px 0; border-top:1px solid var(--rule); font-size:9.5pt; }
.fine { color:var(--mute); font-size:8pt; margin-top:26px; border-top:1px solid var(--rule); padding-top:10px; }
.brk { break-before:page; }
</style></head><body>
<section class="cover">
  <p class="label">Zenith &nbsp;/&nbsp; Free guide &nbsp;/&nbsp; Updated ${esc(map.updated)}</p>
  <h1>Who Lends to What:<br>US Private Credit Map</h1>
  <p class="lead">A guide to US lender types, not named lenders: what each funds, typical ticket sizes and tenors, the structures they use and what they need to see. Ranges are typical market descriptions, not quotes.</p>
</section>
<p class="label">Start with the need</p>
<table>${needs}</table>
${cards}
<p class="fine">Zenith arranges and structures credit with lending partners. Zenith is not running a fund and does not lend its own balance sheet. This guide describes lender types in general terms; it is not an offer, a quote or advice, and individual lenders vary widely. Ranges marked typical or commonly are illustrative descriptions of market practice, not survey data. Sources: SBA 7(a) maximum of US$5M, sba.gov/funding-programs/loans/7a-loans (2026); owner guarantees at 20% or more, 13 CFR 120.160. zenithglobal.io/us-private-credit-map &nbsp;·&nbsp; lavine@zenith-grp.co</p>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), "zen-pcm-"));
const src = join(dir, "map.html");
writeFileSync(src, html);
execFileSync(
  CHROME,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--virtual-time-budget=6000",
    `--user-data-dir=${join(dir, "profile")}`,
    `--print-to-pdf=${OUT}`,
    `file://${src}`,
  ],
  { stdio: "ignore", timeout: 90000 },
);
rmSync(dir, { recursive: true, force: true });
console.log(`wrote ${OUT}`);
