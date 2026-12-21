// Copy the built site into docs/ for GitHub Pages (main branch, /docs). Run via `bun run build:pages`.
import { cpSync, rmSync, writeFileSync, existsSync, mkdirSync, copyFileSync, readFileSync } from "node:fs";
rmSync("docs", { recursive: true, force: true });
cpSync("dist", "docs", { recursive: true });
writeFileSync("docs/CNAME", "zenithglobal.io\n");
writeFileSync("docs/.nojekyll", "");
if (!existsSync("docs/404.html")) copyFileSync("docs/index.html", "docs/404.html");
// Permanent moves: static redirect pages (GitHub Pages has no server redirects).
const REDIRECTS = { community: "/community-and-impact", nextgen: "/community-and-impact", pricing: "/office-of-the-cfo" };
for (const d of JSON.parse(readFileSync("src/content/divisions.json", "utf8"))) {
  for (const old of d.legacy) REDIRECTS[`industries/${old}`] = `/industries/${d.slug}`;
}
const redirectHtml = (to) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title><meta name="robots" content="noindex"><link rel="canonical" href="https://zenithglobal.io${to}"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)}+location.search+location.hash)</script></head><body><p>This page has moved to <a href="${to}">${to}</a>.</p></body></html>`;
for (const [from, to] of Object.entries(REDIRECTS)) {
  rmSync(`docs/${from}`, { recursive: true, force: true });
  rmSync(`docs/${from}.html`, { force: true });
  mkdirSync(`docs/${from}`, { recursive: true });
  writeFileSync(`docs/${from}/index.html`, redirectHtml(to));
  writeFileSync(`docs/${from}.html`, redirectHtml(to));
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
console.log(`[pages] docs/ ready (${routes.size} routes checked, ${Object.keys(REDIRECTS).length} redirects)`);
