import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { CTASection, FaqAccordion, FaqSchema, V2Page } from "@/v2/components/pagekit";
import { PeopleGrid, type Person } from "@/v2/components/PersonCard";
import { ChipLinks, StoryHero, StoryProblem, StorySection, StorySteps } from "@/v2/components/story";
import { THESES, thesisBySlug, thesisImage, thesisLeads, type Thesis } from "@/v2/data/theses";
import { NewsletterForm } from "@/v2/components/NewsletterForm";
import { DealFlow, ThesisChart, Timeline } from "@/v2/components/ThesisVisuals";

const PILLAR_NAME = { "investment-banking": "Investment Banking", "investment-management": "Investment Management" } as const;

/**
 * Thesis pages (Lavine, 26 Dec 2026): same story layout as the industry pages, so a visitor can't tell
 * they were made separately. Words come only from src/content/theses.json.
 * v2 (26 Dec 2026): sections learned from a study of ~190 peer sites (fit, credit sources, lender view,
 * sell or borrow, caveats, deal card, what to send). Each is optional and only renders when the thesis has it.
 */
type Block = { label: string; node: ReactNode };

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="th-rows">
      {rows.map(([k, v]) => (
        <div key={k} className="th-row">
          <dt className="mono">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Cards({ items }: { items: [string, string][] }) {
  return (
    <div className="st-fits th-arrange">
      {items.map(([name, line]) => (
        <div key={name} className="st-fit">
          <h3>{name}</h3>
          <p className="small">{line}</p>
        </div>
      ))}
    </div>
  );
}

function blocks(t: Thesis, story: any, leads: Person[], faq: { question: string; answer: string }[]): Block[] {
  const b: (Block | false | undefined)[] = [
    { label: "The gap", node: <StoryProblem story={story} /> },
    t.viz && { label: "The market", node: <div className="tv-narrow"><ThesisChart d={t.viz.market} /></div> },
    t.who && { label: "Who it is for", node: <Cards items={t.who} /> },
    t.uses && { label: "What the cash is for", node: <Cards items={t.uses} /> },
    {
      label: t.doLabel ?? "What we arrange",
      node: (
        <>
          <Cards items={t.do} />
          {t.doNote && <p className="lede th-note">{t.doNote}</p>}
        </>
      ),
    },
    t.viz && { label: "How the deal works", node: <DealFlow d={t.viz.flow} id={`flow-${t.id}`} /> },
    t.fit && { label: t.fitLabel ?? "Deals we fit", node: <Rows rows={t.fit} /> },
    t.sources && {
      label: "Where the credit comes from",
      node: (
        <>
          <Cards items={t.sources.items} />
          {t.sources.note && <p className="lede th-note">{t.sources.note}</p>}
        </>
      ),
    },
    t.sister && {
      label: t.sister.label,
      node: (
        <div className="th-split">
          <div>
            <h2 className="th-h">{t.sister.title}</h2>
            <p className="lede th-sister-text">{t.sister.text}</p>
          </div>
          <ul className="th-list th-sister">
            {t.sister.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      ),
    },
    t.lenders && {
      label: t.lenders.label,
      node: (
        <div className="th-split">
          <h2 className="th-h">{t.lenders.title}</h2>
          <p className="lede">{t.lenders.text}</p>
        </div>
      ),
    },
    t.compare && {
      label: t.compare.label,
      node: (
        <>
          <div className="th-table-wrap">
            <table className="th-compare">
              <thead>
                <tr>
                  <th />
                  <th className="mono">{t.compare.cols[0]}</th>
                  <th className="mono">{t.compare.cols[1]}</th>
                </tr>
              </thead>
              <tbody>
                {t.compare.rows.map(([k, a, c]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td data-l={t.compare!.cols[0]}>{a}</td>
                    <td data-l={t.compare!.cols[1]}>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {t.compare.note && <p className="lede th-note">{t.compare.note}</p>}
          {t.example && (
            <div className="th-example">
              <p className="mono th-example-l">{t.example.label}</p>
              <Rows rows={t.example.rows} />
            </div>
          )}
        </>
      ),
    },
    t.viz && { label: "The structure", node: <div className="tv-narrow"><ThesisChart d={t.viz.structure} /></div> },
    {
      label: "How it works",
      node: (
        <>
          <StorySteps steps={t.steps.map(([label, line]) => ({ label, line }))} />
          {t.viz && (
            <div className="tv-after-steps">
              <Timeline d={t.viz.timeline} />
            </div>
          )}
        </>
      ),
    },
    t.caveats && {
      label: "What to know before you borrow",
      node: (
        <ul className="th-list">
          {t.caveats.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      ),
    },
    {
      label: "Where we are",
      node: (
        <div className={t.deal ? "th-proofgrid" : undefined}>
          {t.deal && (
            <div className="st-tile st-tile-fig th-deal">
              <span className="st-tile-num">{t.deal.fig}</span>
              <span className="mono st-tile-meta">{t.deal.label}</span>
              <span className="st-tile-head">{t.deal.head}</span>
            </div>
          )}
          <div>
            <p className="lede th-proof">{t.proof}</p>
            {(t.tool || t.links) && (
              <ChipLinks items={[...(t.tool ? [t.tool] : []), ...(t.links ?? [])].map(([to, label]) => ({ to, label }))} />
            )}
          </div>
        </div>
      ),
    },
    leads.length > 0 && { label: "Who leads it", node: <PeopleGrid people={leads} /> },
    { label: "Common questions", node: <FaqAccordion faq={faq} /> },
    t.newsletter && { label: "Newsletter", node: <NewsletterForm d={t.newsletter} source={t.path} /> },
    t.send && {
      label: "What to send us",
      node: (
        <div className="th-split">
          <ol className="th-list th-ol">
            {t.send.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ol>
          <p className="lede">{t.send.reply}</p>
        </div>
      ),
    },
  ];
  return b.filter(Boolean) as Block[];
}

export default function ThesisPage({ id }: { id: string }) {
  const t = thesisBySlug(id);
  if (!t) return <Navigate to="/" replace />;
  const faq = t.faq.map(([question, answer]) => ({ question, answer }));
  const leads = thesisLeads(t);
  const story = {
    // Short heading like the industry pages: the gap's first sentence; the rest stays as the lines.
    problem: (() => {
      if (t.gapTitle) return { heading: t.gapTitle, lines: t.gap };
      const [first, ...rest] = t.gap[0].split(/(?<=\.)\s+/);
      return { heading: first, lines: [rest.join(" "), ...t.gap.slice(1)].filter(Boolean) };
    })(),
    visual: { type: "flow" as const, title: t.tab, nodes: t.pic.map((title, i) => ({ title, sub: t.picNote[i], tags: t.picTags?.[i] })), gap: t.picGap },
  };
  const others = THESES.filter((x) => x.id !== t.id).map((x) => ({ to: x.path, label: x.tab }));
  const list = blocks(t, story, leads, faq);

  return (
    <V2Page title={`${t.tab} | Zenith`} description={t.lede.slice(0, 155)}>
      <FaqSchema faq={faq} />
      <StoryHero eyebrow={`${PILLAR_NAME[t.pillar]} / ${t.tab}`} title={t.h1} lede={t.lede} image={thesisImage(t.id)} />

      {list.map((x, i) => (
        <StorySection key={x.label} label={x.label} tone={i % 2 ? "band" : undefined}>
          {x.node}
        </StorySection>
      ))}

      {t.risk && (
        <StorySection label="Important information" tone={list.length % 2 ? "band" : undefined}>
          <p className="small th-risk">{t.risk}</p>
        </StorySection>
      )}

      <StorySection label="Related">
        <ChipLinks items={others} />
      </StorySection>

      <CTASection body={t.cta} {...(t.ctaLink ? { linkTo: t.ctaLink[0], linkLabel: t.ctaLink[1] } : {})} />
    </V2Page>
  );
}
