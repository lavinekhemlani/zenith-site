// One-off: move every font-size and font-weight in source onto the deck scale (21 Dec 2026).
import fs from "node:fs";
import path from "node:path";
import { snap } from "./type_scale.mjs";
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk("src").filter((f) => /\.(css|tsx|ts)$/.test(f));
const W = (w) => (w <= 350 ? 300 : w <= 450 ? 400 : 500);
let n = 0;
const px = (v) => { const s = snap(parseFloat(v)); if (s !== parseFloat(v)) n++; return `${s}px`; };
for (const f of files) {
  let s = fs.readFileSync(f, "utf8");
  const o = s;
  // CSS font-size declarations and clamp() bounds
  s = s.replace(/font-size:\s*([^;}"]+)/g, (m, v) => m.replace(v, v.replace(/(\d+(?:\.\d+)?)px/g, (_, x) => px(x))));
  // React inline fontSize: 34 | "34px" | "clamp(...)"
  s = s.replace(/fontSize:\s*(\d+(?:\.\d+)?)(?![\w.%])/g, (m, v) => { const r = snap(+v); if (r !== +v) n++; return `fontSize: ${r}`; });
  s = s.replace(/fontSize:\s*(["'`])([^"'`]+)\1/g, (m, q, v) => `fontSize: ${q}${v.replace(/(\d+(?:\.\d+)?)px/g, (_, x) => px(x))}${q}`);
  // Tailwind arbitrary sizes text-[13.5px]
  s = s.replace(/text-\[(\d+(?:\.\d+)?)px\]/g, (m, v) => `text-[${px(v)}]`);
  // weights
  s = s.replace(/font-weight:\s*(\d{3})/g, (m, v) => { const r = W(+v); if (r !== +v) n++; return `font-weight: ${r}`; });
  s = s.replace(/fontWeight:\s*(\d{3})/g, (m, v) => { const r = W(+v); if (r !== +v) n++; return `fontWeight: ${r}`; });
  if (s !== o) { fs.writeFileSync(f, s); console.log("snapped", f); }
}
console.log("changes", n);
