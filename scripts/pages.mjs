// Copy the built site into docs/ for GitHub Pages (main branch, /docs). Run via `bun run build:pages`.
import { cpSync, rmSync, writeFileSync, existsSync, mkdirSync, copyFileSync, readFileSync } from "node:fs";
rmSync("docs", { recursive: true, force: true });
cpSync("dist", "docs", { recursive: true });
writeFileSync("docs/CNAME", "zenithglobal.io\n");
writeFileSync("docs/.nojekyll", "");
if (!existsSync("docs/404.html")) copyFileSync("docs/index.html", "docs/404.html");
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
console.log(`[pages] docs/ ready (${routes.size} routes checked)`);
