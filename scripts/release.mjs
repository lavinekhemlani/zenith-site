/**
 * The publish-date gate. One schedule file decides what is live:
 *
 *   src/content/release-schedule.json   { "<route>": "YYYY-MM-DD", ... }
 *
 * A route is a tool route ("/dscr-calculator") or a post route ("/insights/<slug>").
 * A route that is not in the file is always live. A route whose date is after the
 * build date is absent from the build: no page, no sitemap entry, no llms.txt line,
 * no index row, no link from any live page, no client route.
 *
 * The build date is today in Dubai (UTC+4). RELEASE_DATE=YYYY-MM-DD overrides it.
 *
 * Plain .mjs so the Vite config, the bun scripts and the node scripts all read the same code.
 * Write the schedule with: bun run scripts/release-plan.ts
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const SCHEDULE_FILE = resolve(ROOT, "src/content/release-schedule.json");
const TOOLS_DIR = resolve(ROOT, "src/v2/pages/tools");
const ISO = /^\d{4}-\d{2}-\d{2}$/;

/** Today in UTC+4 as YYYY-MM-DD, or RELEASE_DATE when set. */
export function releaseDate() {
  const forced = process.env.RELEASE_DATE;
  if (forced) {
    if (!ISO.test(forced)) throw new Error(`RELEASE_DATE must be YYYY-MM-DD, got "${forced}"`);
    return forced;
  }
  return new Date(Date.now() + 4 * 3600 * 1000).toISOString().slice(0, 10);
}

/** The schedule file as { route: "YYYY-MM-DD" }. Missing file = empty schedule. */
export function loadSchedule() {
  if (!existsSync(SCHEDULE_FILE)) return {};
  const raw = JSON.parse(readFileSync(SCHEDULE_FILE, "utf8"));
  const out = {};
  for (const [route, date] of Object.entries(raw)) {
    if (route.startsWith("_")) continue; // room for a "_note" key
    if (!route.startsWith("/")) throw new Error(`release-schedule.json: "${route}" is not a route (must start with /)`);
    if (typeof date !== "string" || !ISO.test(date)) throw new Error(`release-schedule.json: ${route} needs a YYYY-MM-DD date, got ${JSON.stringify(date)}`);
    out[route] = date;
  }
  return out;
}

/**
 * The gate for one build: which routes are held back, and the date of each scheduled route.
 * `today` and `schedule` default to the build date and the schedule file.
 */
export function releaseGate(today = releaseDate(), schedule = loadSchedule()) {
  const gated = new Set(Object.keys(schedule).filter((r) => schedule[r] > today));
  return {
    today,
    schedule,
    gated,
    isLive: (route) => !gated.has(route),
    /** The scheduled date of a route, or undefined when it has none. */
    publishAt: (route) => schedule[route],
  };
}

const later = (a, b) => (a && b ? (a > b ? a : b) : a || b);

/**
 * insights.json through the gate: held posts are dropped; a live post loses its link to a held
 * tool and to held related posts; a scheduled post carries its release date as publishAt and
 * publishedAt (so the page, the Article schema and the sitemap all show that date).
 */
export function gateInsights(list, gate = releaseGate()) {
  return list
    .filter((i) => gate.isLive(`/insights/${i.slug}`))
    .map((i) => {
      const at = gate.publishAt(`/insights/${i.slug}`);
      const out = { ...i };
      if (at) {
        out.publishAt = at;
        out.publishedAt = at;
        out.updatedAt = later(i.updatedAt, at);
      }
      if (out.tool && !gate.isLive(out.tool.path)) delete out.tool;
      if (out.related) out.related = out.related.filter((slug) => gate.isLive(`/insights/${slug}`));
      return out;
    });
}

/** seo.json through the gate: titles and descriptions of held routes are left out. */
export function gateSeo(seo, gate = releaseGate()) {
  return Object.fromEntries(Object.entries(seo).filter(([k]) => gate.isLive(k)));
}

/** services.json through the gate: a service page does not list a held tool. */
export function gateServices(services, gate = releaseGate()) {
  return services.map((s) => (Array.isArray(s.tools) ? { ...s, tools: s.tools.filter((t) => gate.isLive(t.path)) } : s));
}

/** Every tool page: [{ file, path }] read from `export const TOOL_PATH = "/..."`. */
export function toolFiles() {
  if (!existsSync(TOOLS_DIR)) return [];
  return readdirSync(TOOLS_DIR)
    .filter((f) => f.endsWith(".tsx"))
    .sort()
    .map((f) => ({ file: f, path: readFileSync(resolve(TOOLS_DIR, f), "utf8").match(/export const TOOL_PATH = "([^"]+)"/)?.[1] }))
    .filter((t) => Boolean(t.path));
}

/** llms.txt through the gate: a line that points at a held route is removed. */
export function gateLlms(text, gate = releaseGate()) {
  if (!gate.gated.size) return text;
  return text
    .split("\n")
    .filter((line) => {
      for (const m of line.matchAll(/https:\/\/zenithglobal\.io(\/[^\s)"'<>]*)/g)) {
        if (gate.gated.has(m[1].replace(/\/$/, "") || "/")) return false;
      }
      return true;
    })
    .join("\n");
}

/**
 * The Vite side of the gate. Runs before every other plugin, in the browser build and in the
 * prerender build, so held content never reaches the bundle:
 *  - insights.json, seo.json, services.json are filtered as they are loaded;
 *  - a held tool page becomes an empty module (no route, no code shipped);
 *  - toolkit.tsx gets the held tool paths as __HELD_TOOLS__ and drops them from TOOLS,
 *    so related-tool cards and inline tool links skip them.
 */
export function releaseGatePlugin() {
  const gate = releaseGate();
  const norm = (id) => id.split("?")[0].replace(/\\/g, "/");
  return {
    name: "zenith-release-gate",
    enforce: "pre",
    config() {
      const held = toolFiles().map((t) => t.path).filter((p) => gate.gated.has(p));
      return { define: { __HELD_TOOLS__: JSON.stringify(held) } };
    },
    buildStart() {
      if (gate.gated.size) console.log(`[release] ${gate.today}: ${gate.gated.size} scheduled routes held back`);
    },
    transform(code, rawId) {
      if (!gate.gated.size && !Object.keys(gate.schedule).length) return null;
      const id = norm(rawId);
      if (id.endsWith("/src/content/insights.json")) return { code: JSON.stringify(gateInsights(JSON.parse(code), gate)), map: null };
      if (!gate.gated.size) return null;
      if (id.endsWith("/src/content/seo.json")) return { code: JSON.stringify(gateSeo(JSON.parse(code), gate)), map: null };
      if (id.endsWith("/src/content/services.json")) return { code: JSON.stringify(gateServices(JSON.parse(code), gate)), map: null };
      if (/\/src\/v2\/pages\/tools\/[^/]+\.tsx$/.test(id)) {
        const path = code.match(/export const TOOL_PATH = "([^"]+)"/)?.[1];
        if (path && gate.gated.has(path)) return { code: "export const TOOL_PATH = null;\nexport default null;\n", map: null };
        return null;
      }
      return null;
    },
  };
}
