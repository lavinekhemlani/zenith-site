import type { BodySection, MandateRole, Tombstone } from "./types";
import { cases as jsonCases, lastReviewed, type Case } from "@/content";

/**
 * The published case library lives in /src/content/cases.json; never inline
 * here. This module only adapts the JSON records into the `Tombstone` shape
 * the v2 templates render.
 */

const STATUS_LABEL: Record<Case["status"], string> = {
  secured: "Secured",
  live: "Current mandate",
  closed: "Completed",
  advised: "Advised",
  ongoing: "Current mandate",
};

/** Fixed section order. A missing section is skipped, never placeholdered. */
function sections(c: Case): BodySection[] {
  const out: [string, string | undefined][] = [
    ["The situation", c.body.situation],
    ["The constraint", c.body.constraint],
    ["What Zenith built", c.body.whatWeBuilt],
    ["Where it landed", c.body.outcome],
    ["The transferable point", c.body.transferablePoint],
  ];
  return out
    .filter(([, text]) => Boolean(text && text.trim()))
    .map(([heading, text]) => ({
      heading,
      paragraphs: (text as string).split(/\n{2,}/).map((p) => p.trim()).filter(Boolean),
    }));
}

/** US-first ordering; otherwise the order in cases.json. Facts are unchanged. */
const isUS = (c: Case) => /United States/.test(c.geography);
const ordered = [...jsonCases.filter(isUS), ...jsonCases.filter((c) => !isUS(c))];

export const cases: Tombstone[] = ordered.map((c) => ({
  slug: c.slug,
  amount: c.amount ?? null,
  currency: c.currency ?? "USD",
  amount_label: c.amountLabel,
  headline: c.headline,
  structure_line: c.structureLine,
  sector: c.sector,
  service: c.service,
  geography: c.geography,
  role: c.role as MandateRole,
  counterparty_type: c.counterpartyType ?? "",
  status: c.status,
  status_label: STATUS_LABEL[c.status],
  is_live: c.status === "live" || c.status === "ongoing",
  is_named: false,
  body_sections: sections(c),
  published_at: c.publishedAt ?? c.updatedAt,
  updated_at: c.updatedAt,
}));

export { lastReviewed };
