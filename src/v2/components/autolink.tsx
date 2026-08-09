import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { glossary } from "@/content";

/**
 * Auto-links glossary terms inline on their FIRST use in a body of prose.
 * This is what makes the glossary support the service pages rather than sit
 * inert. Matching is longest-term-first, word-boundary, case-insensitive.
 */
function linkParagraph(text: string, used: Set<string>): ReactNode[] {
  const terms = glossary
    .filter((g) => !used.has(g.slug))
    .sort((a, b) => b.term.length - a.term.length);

  for (const g of terms) {
    const re = new RegExp(`\\b${g.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    const m = text.match(re);
    if (!m || m.index === undefined) continue;
    used.add(g.slug);
    const before = text.slice(0, m.index);
    const after = text.slice(m.index + m[0].length);
    return [
      ...linkParagraph(before, used),
      <Link key={g.slug} to={`/v2/glossary/${g.slug}`} className="glossary-link">
        {m[0]}
      </Link>,
      ...linkParagraph(after, used),
    ];
  }
  return [text];
}

export function Prose({ text, used }: { text: string; used?: Set<string> }) {
  const seen = used ?? new Set<string>();
  const paragraphs = text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return (
    <>
      {paragraphs.map((p, i) => (
        <p key={i} className="small" style={{ color: "var(--ink-80)", marginTop: 18 }}>
          {linkParagraph(p, seen).map((node, j) => (
            <Fragment key={j}>{node}</Fragment>
          ))}
        </p>
      ))}
    </>
  );
}
