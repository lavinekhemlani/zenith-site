// Run: node scripts/build-tool-og.mjs (needs puppeteer-core installed and Google Chrome). Output is committed.
// Renders 1200x630 share images for the tool pages into public/og/tools/<slug>.png (new deck design).
import puppeteer from "puppeteer-core";
import fs from "node:fs";
const REPO = "/Users/lavinehemlani/Desktop/cockpit/data/zenith-site-lm";
const src = fs.readFileSync(`${REPO}/src/v2/components/toolkit.tsx`, "utf8");
const tools = [...src.matchAll(/\{ path: "([^"]+)", file: "[^"]+", name: "([^"]+)", line: "([^"]+)"/g)].map((m) => ({ path: m[1], name: m[2], line: m[3] }));
const interW = (w) => `${REPO}/node_modules/@fontsource/inter/files/inter-latin-${w}-normal.woff2`;
const ff = [300, 400, 500].map((w) => `@font-face{font-family:Inter;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(interW(w)).toString("base64")}) format("woff2")}`).join("");
const pw = fs.readFileSync(`${REPO}/node_modules/@fontsource/playfair-display/files/playfair-display-latin-500-normal.woff2`).toString("base64");
const html = (t) => `<!doctype html><html><head><style>${ff}@font-face{font-family:PF;font-weight:500;src:url(data:font/woff2;base64,${pw}) format("woff2")}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#FBFBF8;color:#161616;font-family:Inter;position:relative;overflow:hidden}
.top{position:absolute;left:72px;right:72px;top:64px;display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid #CFCDC7;padding-bottom:22px}
.logo{font-family:PF;font-weight:500;font-size:40px;letter-spacing:-0.025em}.tag{font-size:17px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:#5E5D59}
h1{position:absolute;left:72px;right:300px;top:190px;font-weight:300;font-size:76px;line-height:1.04;letter-spacing:-0.03em}
p{position:absolute;left:72px;right:300px;bottom:72px;font-weight:300;font-size:32px;line-height:1.3;color:#5E5D59;border-top:2px solid #161616;padding-top:22px}
.mark{position:absolute;right:72px;bottom:72px;width:168px;height:168px;border:1px solid #161616;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:500;letter-spacing:.1em;text-transform:uppercase}
</style></head><body><div class="top"><span class="logo">Zenith</span><span class="tag">Free tool · zenithglobal.io</span></div>
<h1>${t.name}</h1><p>${t.line}</p><div class="mark">Free</div></body></html>`;
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });
for (const t of tools) {
  await page.setContent(html(t), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const out = `${REPO}/public/og/tools${t.path}.png`;
  await page.screenshot({ path: out });
  console.log(out);
}
await browser.close();
