// Writes the release schedule (src/content/release-schedule.json) from one rule, and prints it.
//
//   bun run scripts/release-plan.ts --start 2026-12-29                 one post a day, tools stay live
//   bun run scripts/release-plan.ts --start 2026-12-29 --per-day 2     two a day
//   bun run scripts/release-plan.ts --start 2026-12-29 --tools         a tool and its post go live together
//   bun run scripts/release-plan.ts --start 2026-12-29 --dry-run       print only, write nothing
//   bun run scripts/release-plan.ts --clear                            empty schedule: everything live
//   bun run scripts/release-plan.ts --status                           what the current file holds back today
//
// Options:
//   --start YYYY-MM-DD   first release day (required unless --clear or --status)
//   --per-day N          items per day, default 1
//   --tools              gate the tools too; one item = a tool and its paired post. Default: posts only.
//   --order tools-json   (default) the order of zenith-tools.json, which leads with tools for CFOs and
//                        founders raising credit. Looked up at --tools-json, $ZENITH_TOOLS_JSON,
//                        ../../mastery-hq/zenith-tools.json, then ~/Desktop/cockpit/mastery-hq/zenith-tools.json.
//   --order insights     the order of src/content/insights.json
//   --tools-json PATH    where zenith-tools.json is
//
// Always live, in every mode: any page without a paired tool post, and the pages that were live before
// 28 Dec 2026 (the 8 original tools below and the 15 older insights; main at b38a6384, 26 Dec 2026).
// All eight batches of tools and posts went to main on 28 Dec 2026, so all of them are in scope.
//
// The build reads the file: `bun run build:pages` on a given day builds what is due that day (UTC+4).
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { resolve } from "node:path";
import insightsJson from "../src/content/insights.json";
import { SCHEDULE_FILE, releaseDate, releaseGate, toolFiles } from "./release.mjs";

/** The 8 tools that were live before 28 Dec 2026. Never scheduled. */
const ALWAYS_LIVE_TOOLS = new Set([
  "/credit-readiness-score",
  "/quality-of-earnings-precheck",
  "/fractional-cfo-cost-calculator",
  "/13-week-cash-flow-template",
  "/valuation-multiples",
  "/us-private-credit-map",
  "/nav-financing-check",
  "/term-sheet-decoder",
]);

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const opt = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const fail = (msg: string): never => {
  console.error(`release-plan: ${msg}`);
  process.exit(1);
};

type Post = { slug: string; title: string; tool?: { path: string; name: string } };
const posts = insightsJson as unknown as Post[];
const toolPaths = new Set(toolFiles().map((t: { path: string }) => t.path));

/** In scope: every post paired with a tool that is not one of the original 8. */
const inScope = posts.filter((p) => p.tool && toolPaths.has(p.tool.path) && !ALWAYS_LIVE_TOOLS.has(p.tool.path));

function status() {
  const gate = releaseGate();
  const rows = Object.entries(gate.schedule as Record<string, string>).sort((a, b) => a[1].localeCompare(b[1]) || a[0].localeCompare(b[0]));
  const held = rows.filter(([r]) => !gate.isLive(r));
  console.log(`Build date ${gate.today} (UTC+4${process.env.RELEASE_DATE ? ", from RELEASE_DATE" : ""}). ${rows.length} scheduled routes: ${rows.length - held.length} live, ${held.length} held back.`);
  const due = rows.filter(([, d]) => d === gate.today);
  if (due.length) console.log(`Due today:\n${due.map(([r]) => `  ${r}`).join("\n")}`);
  const next = held[0];
  if (next) console.log(`Next: ${next[1]}  ${held.filter(([, d]) => d === next[1]).map(([r]) => r).join("  ")}`);
  if (held.length) console.log(`Last: ${held[held.length - 1][1]}`);
}

function toolsJsonOrder(): string[] | null {
  const tried = [opt("tools-json"), process.env.ZENITH_TOOLS_JSON, resolve("../../mastery-hq/zenith-tools.json"), resolve(homedir(), "Desktop/cockpit/mastery-hq/zenith-tools.json")].filter(Boolean) as string[];
  const file = tried.find((f) => existsSync(f));
  if (!file) return null;
  console.log(`Order: ${file}`);
  return (JSON.parse(readFileSync(file, "utf8")) as { id: string }[]).map((t) => `/${t.id}`);
}

function ordered(): Post[] {
  const order = opt("order") ?? "tools-json";
  if (order === "insights") return inScope;
  if (order !== "tools-json") fail(`--order must be tools-json or insights, got "${order}"`);
  const paths = toolsJsonOrder();
  if (!paths) fail("zenith-tools.json not found. Pass --tools-json PATH, or use --order insights.");
  const rank = new Map(paths!.map((p, i) => [p, i]));
  // Posts whose tool is not in the file keep their insights.json order, after the rest.
  return [...inScope].sort((a, b) => (rank.get(a.tool!.path) ?? Infinity) - (rank.get(b.tool!.path) ?? Infinity));
}

function addDays(iso: string, n: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function main() {
  if (flag("status")) return status();
  if (flag("clear")) {
    writeFileSync(SCHEDULE_FILE, "{}\n");
    console.log("Schedule cleared: every page is live.");
    return;
  }
  const start = opt("start");
  if (!start || !/^\d{4}-\d{2}-\d{2}$/.test(start) || Number.isNaN(new Date(`${start}T00:00:00Z`).getTime())) fail("--start YYYY-MM-DD is required (or --clear, --status)");
  const perDay = Number(opt("per-day") ?? 1);
  if (!Number.isInteger(perDay) || perDay < 1) fail("--per-day must be a whole number, 1 or more");
  const withTools = flag("tools");

  const schedule: Record<string, string> = {};
  const lines: string[] = [];
  ordered().forEach((post, i) => {
    const date = addDays(start!, Math.floor(i / perDay));
    schedule[`/insights/${post.slug}`] = date;
    if (withTools) schedule[post.tool!.path] = date;
    lines.push(`${date}  /insights/${post.slug}${withTools ? `  +  ${post.tool!.path}` : ""}`);
  });

  const dates = Object.values(schedule).sort();
  console.log(lines.join("\n"));
  console.log(
    `\n${inScope.length} posts${withTools ? ` and ${inScope.length} tools` : " (tools stay live)"}, ${perDay} a day, ${dates[0]} to ${dates[dates.length - 1]}.` +
      ` Always live: ${ALWAYS_LIVE_TOOLS.size} original tools, ${posts.length - inScope.length} other posts.`,
  );
  const today = releaseDate();
  const held = Object.values(schedule).filter((d) => d > today).length;
  console.log(`A build today (${today}) would hold back ${held} of ${Object.keys(schedule).length} scheduled routes.`);

  if (flag("dry-run")) return console.log("Dry run: nothing written.");
  writeFileSync(SCHEDULE_FILE, `${JSON.stringify(schedule, null, 2)}\n`);
  console.log(`Written: ${SCHEDULE_FILE}`);
}

main();
