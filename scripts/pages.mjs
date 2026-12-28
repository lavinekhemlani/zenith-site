// Copy the built site into docs/ for GitHub Pages (main branch, /docs). Run via `bun run build:pages`.
import { cpSync, rmSync, writeFileSync, existsSync, mkdirSync, copyFileSync, readFileSync } from "node:fs";
import { gateLlms, releaseGate } from "./release.mjs";
rmSync("docs", { recursive: true, force: true });
cpSync("dist", "docs", { recursive: true });
writeFileSync("docs/CNAME", "zenithglobal.io\n");
writeFileSync("docs/.nojekyll", "");
if (!existsSync("docs/404.html")) copyFileSync("docs/index.html", "docs/404.html");
// Moved pages (Shreyas, 26 Dec 2026): GitHub Pages cannot send a 301, so old URLs get a tiny page that
// points search engines at the new canonical URL and moves the visitor straight on.
const moved = [["thesis", "/"]];
for (const t of JSON.parse(readFileSync("src/content/theses.json", "utf8"))) moved.push([`thesis/${t.id}`, t.path]);
for (const [from, to] of moved) {
  const url = `https://zenithglobal.io${to}`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved | Zenith</title><link rel="canonical" href="${url}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)} + location.search + location.hash)</script></head><body><p>This page has moved to <a href="${to}">${url}</a>.</p></body></html>\n`;
  mkdirSync(`docs/${from}`, { recursive: true });
  writeFileSync(`docs/${from}/index.html`, html);
  writeFileSync(`docs/${from}.html`, html);
}
// Routes the prerender skipped get their own page so they return 200, not 404
const routes = new Set();
for (const [file, prefix] of [["src/AppRoutes.tsx", ""], ["src/V1Routes.tsx", "v1/"]]) {
  if (!existsSync(file)) continue;
  for (const m of readFileSync(file, "utf8").matchAll(/path="\/([a-z0-9/-]+)"/g)) routes.add(prefix + m[1]);
}
for (const r of routes) {
  if (existsSync(`docs/${r}.html`) || existsSync(`docs/${r}/index.html`)) continue;
  mkdirSync(`docs/${r}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${r}/index.html`);
}
// The publish-date gate (src/content/release-schedule.json): static files of a held route stay out of docs/.
const gate = releaseGate();
if (gate.gated.size) {
  if (existsSync("docs/llms.txt")) writeFileSync("docs/llms.txt", gateLlms(readFileSync("docs/llms.txt", "utf8"), gate));
  for (const route of gate.gated) {
    rmSync(`docs${route}`, { recursive: true, force: true });
    rmSync(`docs${route}.html`, { force: true });
    rmSync(`docs/og/tools${route}.png`, { force: true });
  }
  console.log(`[pages] ${gate.today}: ${gate.gated.size} scheduled routes held back`);
}
console.log(`[pages] docs/ ready (${routes.size} routes checked)`);
