/**
 * Internal links for the legacy blog posts (geo/keywords-2026-12-26): the first
 * mention of a service or tool phrase becomes a link to that page. Words are
 * unchanged; only an anchor is added. Headings and existing links are skipped.
 */
const RULES: { re: RegExp; to: string }[] = [
  { re: /\bfractional CFOs?\b/i, to: "/office-of-the-cfo/fractional-cfo" },
  { re: /\bquality of earnings\b/i, to: "/quality-of-earnings-precheck" },
  { re: /\bvaluation multiples?\b/i, to: "/valuation-multiples" },
  { re: /\b13-week cash flow\b/i, to: "/13-week-cash-flow-template" },
  { re: /\bterm sheets?\b/i, to: "/term-sheet-decoder" },
  { re: /\bdata rooms?\b/i, to: "/office-of-the-cfo/fundraise-readiness" },
  { re: /\b(?:bookkeeping|monthly close)\b/i, to: "/office-of-the-cfo/finance-operations-and-bookkeeping" },
  { re: /\b(?:due diligence|M&A)\b/, to: "/investment-banking/transaction-advisory" },
];
const MAX_LINKS = 4;

export function addInternalLinks(markdown: string): string {
  const isHtml = /<(p|div|h[1-6]|ul|ol|li|br)\b[^>]*>/i.test(markdown);
  const used = new Set<string>();
  let count = 0;
  return markdown
    .split("\n")
    .map((line) => {
      if (count >= MAX_LINKS || /^\s*(#|>|\||```)/.test(line) || /^\s*\*\*[^*]+\*\*\s*$/.test(line)) return line;
      for (const rule of RULES) {
        if (count >= MAX_LINKS || used.has(rule.to)) continue;
        // Mask existing links and inline code so we never nest an anchor.
        const masked = line.replace(/<a\b[\s\S]*?<\/a>|<h[1-6]\b[\s\S]*?<\/h[1-6]>|\[[^\]]*\]\([^)]*\)|`[^`]*`|<[^>]+>/gi, (m) => "\u0000".repeat(m.length));
        const m = rule.re.exec(masked);
        if (!m) continue;
        const text = line.slice(m.index, m.index + m[0].length);
        // Posts stored as HTML are not parsed as markdown, so they get an HTML anchor.
        const anchor = isHtml ? `<a href="${rule.to}">${text}</a>` : `[${text}](${rule.to})`;
        line = `${line.slice(0, m.index)}${anchor}${line.slice(m.index + m[0].length)}`;
        used.add(rule.to);
        count++;
      }
      return line;
    })
    .join("\n");
}
