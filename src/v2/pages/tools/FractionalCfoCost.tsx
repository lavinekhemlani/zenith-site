import { useState } from "react";
import {
  BarChart,
  Block,
  FaqBlock,
  MethodBlock,
  SourcesBlock,
  HowZenithHelps,
  NumField,
  SendPanel,
  ToolCTA,
  ToolFine,
  ToolPage,
  usd,
  usdShort,
  type Source,
  type ToolFaq,
} from "@/v2/components/toolkit";

export const TOOL_PATH = "/fractional-cfo-cost-calculator";
const SLUG = "fractional-cfo-cost-calculator";
const NAME = "Fractional CFO Cost Calculator";

/** Fractional engagements start from US$6,000 a month. Scope and cadence set the final fee. */
const FRACTIONAL_FROM = 6000;

type Role = { id: string; name: string; salary: number; count: number };

/* Defaults: illustrative US figures, all editable on the page. Context from public sources in SOURCES below.
   The team starts at zero so the headline compares one CFO with one CFO. */
const DEFAULTS = {
  cfoSalary: 250000,
  bonusPct: 20,
  benefitsPct: 30,
  recruitPct: 33,
  team: [
    { id: "controller", name: "Controller", salary: 150000, count: 0 },
    { id: "fpa", name: "FP&A analyst", salary: 105000, count: 0 },
    { id: "staff", name: "Staff accountant", salary: 85000, count: 0 },
  ] as Role[],
};

const SOURCES: Source[] = [
  { label: "US Bureau of Labor Statistics, Occupational Outlook Handbook: Financial Managers (median US$166,570; top 10% above US$323,270)", url: "https://www.bls.gov/ooh/management/financial-managers.htm", year: "May 2025 data" },
  { label: "US Bureau of Labor Statistics, Occupational Outlook Handbook: Financial Analysts (median US$103,570)", url: "https://www.bls.gov/ooh/business-and-financial/financial-analysts.htm", year: "May 2025 data" },
  { label: "US Bureau of Labor Statistics, Occupational Outlook Handbook: Accountants and Auditors (median US$83,680)", url: "https://www.bls.gov/ooh/business-and-financial/accountants-and-auditors.htm", year: "May 2025 data" },
  { label: "US Bureau of Labor Statistics, Employer Costs for Employee Compensation: private industry wages US$33.17 and benefits US$14.22 per hour worked", url: "https://www.bls.gov/news.release/ecec.nr0.htm", year: "September 2026" },
  { label: "CTPartners Executive Search, Form 10-K: retained search fee typically 33% of first-year total cash compensation", url: "https://www.sec.gov/Archives/edgar/data/0001439199/000095012311028494/l42220e10vk.htm", year: "fiscal 2010" },
];

const FAQ: ToolFaq[] = [
  {
    question: "How much does a full-time CFO cost in the US?",
    answer:
      "More than the salary. Add a bonus, benefits and payroll taxes, and a one-time search fee. On this page's illustrative defaults (US$250,000 base, 20% bonus, 30% benefits, 33% search fee) year one comes to US$474,000 and each later year to US$375,000, before equity. BLS puts the May 2025 median for all financial managers at US$166,570, with the top 10% above US$323,270.",
  },
  {
    question: "What does a fractional CFO cost?",
    answer:
      "Zenith fractional CFO engagements start from US$6,000 a month, or US$72,000 a year. The final fee depends on scope and cadence, and is agreed in writing before work begins.",
  },
  {
    question: "Does a fractional CFO replace my controller or bookkeeper?",
    answer:
      "No. A fractional CFO owns the model, cash, lenders and investors. The close and the books still need a controller, an accountant or an outsourced team. That is why the calculator shows the finance team as a separate line: you would need it with either kind of CFO.",
  },
  {
    question: "When does a full-time CFO make more sense than a fractional one?",
    answer:
      "Usually when finance work fills every week: daily treasury, a large finance team, many entities and currencies, a listing, or transactions back to back. Before that, a fractional CFO gives senior judgment for a few days a month and can help hire the full-time successor.",
  },
  {
    question: "Does the calculator include equity?",
    answer:
      "No. Full-time CFOs at growth-stage companies often receive equity, which can be the largest part of the package. Its cost depends on your valuation and dilution, so add it to your own comparison.",
  },
];

export default function FractionalCfoCost() {
  const [cfoSalary, setCfoSalary] = useState(DEFAULTS.cfoSalary);
  const [bonusPct, setBonusPct] = useState(DEFAULTS.bonusPct);
  const [benefitsPct, setBenefitsPct] = useState(DEFAULTS.benefitsPct);
  const [recruitPct, setRecruitPct] = useState(DEFAULTS.recruitPct);
  const [team, setTeam] = useState<Role[]>(DEFAULTS.team);

  const setRole = (id: string, patch: Partial<Role>) =>
    setTeam((t) => t.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const reset = () => {
    setCfoSalary(DEFAULTS.cfoSalary);
    setBonusPct(DEFAULTS.bonusPct);
    setBenefitsPct(DEFAULTS.benefitsPct);
    setRecruitPct(DEFAULTS.recruitPct);
    setTeam(DEFAULTS.team);
  };

  const cfoBonus = (cfoSalary * bonusPct) / 100;
  const cfoBenefits = (cfoSalary * benefitsPct) / 100;
  const cfoRecruit = ((cfoSalary + cfoBonus) * recruitPct) / 100;
  const teamRows = team
    .filter((r) => r.count > 0)
    .map((r) => {
      const salary = r.salary * r.count;
      return {
        ...r,
        salaryTotal: salary,
        benefits: (salary * benefitsPct) / 100,
        recruit: (salary * recruitPct) / 100,
      };
    });
  const teamSalary = teamRows.reduce((s, r) => s + r.salaryTotal, 0);
  const teamBenefits = teamRows.reduce((s, r) => s + r.benefits, 0);
  const teamRecruit = teamRows.reduce((s, r) => s + r.recruit, 0);

  /* Headline compares one CFO with one CFO. The team is shown apart: it is needed with either kind of CFO. */
  const cfoOngoing = cfoSalary + cfoBonus + cfoBenefits;
  const cfoYear1 = cfoOngoing + cfoRecruit;
  const teamOngoing = teamSalary + teamBenefits;
  const teamYear1 = teamOngoing + teamRecruit;
  const fractionalYear = FRACTIONAL_FROM * 12;
  const gapYear1 = cfoYear1 - fractionalYear;
  const gapLater = cfoOngoing - fractionalYear;
  const teamHeads = team.reduce((s, r) => s + r.count, 0);

  const resultText = [
    `${NAME}: a full-time CFO costs ${usd(cfoYear1)} in year one and ${usd(cfoOngoing)} a year after that, before equity.`,
    `Zenith fractional CFO from ${usd(FRACTIONAL_FROM)} a month (${usd(fractionalYear)} a year). Year-one difference: ${usd(Math.max(0, gapYear1))}.`,
    teamHeads ? `Finance team (${teamHeads} people, needed with either option): ${usd(teamYear1)} in year one.` : "",
  ].filter(Boolean).join("\n");
  const answers = [
    `CFO base salary ${usd(cfoSalary)}; bonus ${bonusPct}%; benefits and payroll taxes ${benefitsPct}%; recruiting fee ${recruitPct}%.`,
    ...team.map((r) => `${r.name}: ${r.count} x ${usd(r.salary)}`),
  ].join("\n");

  const cfoRows: [string, number][] = [
    ["CFO base salary", cfoSalary],
    [`CFO bonus (${bonusPct}% of base)`, cfoBonus],
    [`CFO benefits and payroll taxes (${benefitsPct}%)`, cfoBenefits],
  ];
  const teamTableRows: [string, number][] = [
    ...teamRows.map((r): [string, number] => [`${r.name}${r.count > 1 ? ` x ${r.count}` : ""} salary`, r.salaryTotal]),
    ...(teamRows.length ? ([[`Team benefits and payroll taxes (${benefitsPct}%)`, teamBenefits]] as [string, number][]) : []),
  ];

  const chartRows = [
    { label: "Full-time CFO, year one", value: cfoYear1, highlight: true },
    { label: "Full-time CFO, later years", value: cfoOngoing },
    { label: "Zenith fractional, a year", value: fractionalYear, highlight: true },
    ...(teamHeads ? [{ label: "Finance team, either way", value: teamYear1 }] : []),
  ];

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Fractional CFO Cost vs Full-Time CFO Calculator | Zenith"
      description="What a fractional CFO costs against a full-time US CFO: salary, bonus, benefits and a one-third search fee, with BLS pay data. Free, editable, no sign-up."
      eyebrow="Free tool / Office of the CFO"
      h1="Fractional CFO Cost Calculator"
      intro="A full-time CFO costs well above the salary once bonus, benefits and a search fee are added. Zenith fractional CFO engagements start from US$6K a month. Set your own numbers below to compare one CFO with one CFO, in year one and every year after."
      answer="A fractional CFO is paid a monthly fee instead of a salary package. On this page's illustrative defaults, a full-time US CFO costs about US$474,000 in year one once a 20% bonus, 30% benefits and a one-third search fee are added, then US$375,000 a year. Zenith fractional CFO engagements start from US$6,000 a month, or US$72,000 a year."
      meta={["CFO against CFO", "BLS pay data", "No sign-up", "Updates as you type"]}
    >
      <Block label="Your inputs" title="The full-time hire." lead="Defaults are illustrative figures for a US growth-stage company, with public pay data alongside. Change any of them.">
        <div className="t-split">
          <div style={{ display: "grid", gap: 22 }}>
            <p className="t-label" style={{ borderTop: "2px solid var(--t-ink)", paddingTop: 14 }}>
              Chief Financial Officer
            </p>
            <NumField
              label="Base salary"
              prefix="US$"
              step={5000}
              value={cfoSalary}
              onChange={setCfoSalary}
              note="Illustrative: US$250,000. BLS May 2025 median for all financial managers: US$166,570; top 10% above US$323,270."
            />
            <div className="t-fields">
              <NumField label="Annual bonus (% of base)" suffix="%" value={bonusPct} onChange={setBonusPct} note="Illustrative: 20%" />
              <NumField
                label="Benefits and payroll taxes"
                suffix="%"
                value={benefitsPct}
                onChange={setBenefitsPct}
                note="Illustrative: 30% of salary. The BLS private industry average is about 43% of wages (Sept 2026); executive pay runs lower as payroll tax caps apply."
              />
            </div>
            <NumField
              label="Recruiting fee, one-time (% of first-year cash)"
              suffix="%"
              value={recruitPct}
              onChange={setRecruitPct}
              note="Default 33%: a retained search fee is typically one-third of first-year total cash (CTPartners 10-K). Applied to every hire."
            />
          </div>
          <div style={{ display: "grid", gap: 22, alignContent: "start" }}>
            <p className="t-label" style={{ borderTop: "2px solid var(--t-ink)", paddingTop: 14 }}>
              Optional: finance team under the CFO
            </p>
            <p className="t-note">
              Set to zero by default. A fractional CFO does not replace the close or the books, so a team you need shows
              as a separate line that applies with either kind of CFO.
            </p>
            {team.map((r) => (
              <div className="t-fields" key={r.id} style={{ gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)" }}>
                <NumField
                  label={`${r.name} salary`}
                  prefix="US$"
                  step={5000}
                  value={r.salary}
                  onChange={(n) => setRole(r.id, { salary: n })}
                  note={`Illustrative: ${usd(DEFAULTS.team.find((d) => d.id === r.id)!.salary)}`}
                />
                <NumField label="People" value={r.count} onChange={(n) => setRole(r.id, { count: Math.max(0, Math.round(n)) })} />
              </div>
            ))}
            <p>
              <button type="button" className="t-chip" onClick={reset}>
                Reset to defaults
              </button>
            </p>
          </div>
        </div>
      </Block>

      <Block tone="panel" id="result" label="The comparison" title="One CFO against one CFO.">
        <div className="t-cards">
          <div className="t-card">
            <p className="t-label">Full-time CFO, year one</p>
            <p className="t-big">{usd(cfoYear1)}</p>
            <p className="t-mute t-small">
              {usd(Math.round(cfoYear1 / 12))} a month, including {usd(cfoRecruit)} of one-time search fee.
            </p>
          </div>
          <div className="t-card">
            <p className="t-label">Full-time CFO, each year after</p>
            <p className="t-big">{usd(cfoOngoing)}</p>
            <p className="t-mute t-small">{usd(cfoOngoing * 3 + cfoRecruit)} over three years, before equity and raises.</p>
          </div>
          <div className="t-card">
            <p className="t-label">Zenith fractional CFO</p>
            <p className="t-big">From {usd(FRACTIONAL_FROM)}</p>
            <p className="t-mute t-small">
              A month ({usd(fractionalYear)} a year). Scope and cadence set the final fee, agreed in writing.
            </p>
          </div>
        </div>

        <div style={{ marginTop: 40 }} className="t-cards">
          <div className="t-card">
            <p className="t-label">Year-one difference, CFO against CFO</p>
            <p className="t-big">{usd(Math.max(0, gapYear1))}</p>
            <p className="t-mute t-small">
              Full-time CFO year one, less twelve months at the US$6K entry engagement. Later years: {usd(Math.max(0, gapLater))}.
            </p>
          </div>
          {teamHeads > 0 && (
            <div className="t-card">
              <p className="t-label">Finance team: you would need this either way</p>
              <p className="t-big">{usd(teamYear1)}</p>
              <p className="t-mute t-small">
                {teamHeads} {teamHeads === 1 ? "person" : "people"} in year one, including {usd(teamRecruit)} of recruiting.{" "}
                {usd(teamOngoing)} a year after. Not part of the difference above.
              </p>
            </div>
          )}
        </div>

        <BarChart
          title="Annual cost in US$, from your inputs. Bars redraw as you type."
          rows={chartRows}
          format={usdShort}
        />

        <div style={{ marginTop: 48 }}>
          <p className="t-label" style={{ marginBottom: 12 }}>
            Full-time breakdown
          </p>
          <div className="t-table-wrap">
            <table className="t-table">
              <thead>
                <tr>
                  <th>Line</th>
                  <th className="num">Per year</th>
                </tr>
              </thead>
              <tbody>
                {cfoRows.map(([k, v]) => (
                  <tr key={k}>
                    <td>{k}</td>
                    <td className="num">{usd(v)}</td>
                  </tr>
                ))}
                <tr className="total">
                  <td>CFO ongoing annual cost</td>
                  <td className="num">{usd(cfoOngoing)}</td>
                </tr>
                <tr>
                  <td>CFO search fee, year one only ({recruitPct}% of first-year cash)</td>
                  <td className="num">{usd(cfoRecruit)}</td>
                </tr>
                <tr className="total">
                  <td>CFO year-one total</td>
                  <td className="num">{usd(cfoYear1)}</td>
                </tr>
                {teamTableRows.map(([k, v]) => (
                  <tr key={k}>
                    <td>{k} (either way)</td>
                    <td className="num">{usd(v)}</td>
                  </tr>
                ))}
                {teamHeads > 0 && (
                  <tr className="total">
                    <td>Finance team year-one total, including {usd(teamRecruit)} recruiting (either way)</td>
                    <td className="num">{usd(teamYear1)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <ToolFine>
            Estimates from the inputs above. Equity, raises, software, office and the months a search can take are not
            included. Defaults are illustrative; pay context is from the BLS and other sources listed at the foot of the page.
          </ToolFine>
        </div>

        <div style={{ marginTop: 48 }}>
          <SendPanel slug={SLUG} toolName={NAME} answers={answers} result={resultText} />
        </div>
      </Block>

      <MethodBlock
        title="How the comparison is built."
        diagram={<CostStackDiagram />}
        how={
          <>
            <p>
              The calculator adds up what a full-time CFO costs the company, line by line, and sets it against twelve
              months of a fractional engagement at the entry fee. Each input is yours to change, and every figure
              redraws as you type.
            </p>
            <p>
              The headline compares one CFO with one CFO. A controller, an FP&amp;A analyst or a staff accountant is a
              separate decision: a fractional CFO owns the model, cash and lenders, while the close and the books still
              need people. Add them in the optional team panel and they appear on their own line.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{`Bonus = base salary x bonus %
Benefits = base salary x benefits %
Search fee = (base salary + bonus) x recruiting %
CFO ongoing = base salary + bonus + benefits
CFO year one = CFO ongoing + search fee
Fractional year = monthly fee x 12
Year-one difference = CFO year one - fractional year`}</span>
          </>
        }
        example={
          <>
            <p>
              Base salary US$250,000. A 20% bonus adds US$50,000 and 30% benefits add US$75,000, so the ongoing cost
              is US$375,000 a year. The search fee is 33% of first-year cash of US$300,000: US$99,000. Year one comes to
              US$474,000, or US$39,500 a month.
            </p>
            <p>
              Twelve months of a Zenith engagement at US$6,000 is US$72,000. The year-one difference is US$402,000,
              and US$303,000 in each later year.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Hours differ. A full-time CFO works every week; a fractional CFO works the days the scope needs. The
              comparison is cost for a senior finance lead, not hours bought.
            </p>
            <p>
              Equity is left out, and at growth-stage companies it can be the largest part of a CFO package. BLS pay data
              covers all financial managers, so it is a floor for CFO pay at funded companies, not a CFO survey. Search
              fees vary by firm and by how cash compensation is defined.
            </p>
          </>
        }
      />

      <Block label="Choosing" title="When each one fits.">
        <div className="t-split">
          <div className="t-card">
            <h3>Fractional fits when</h3>
            <ul className="t-list" style={{ marginTop: 14 }}>
              <li>You need senior judgment on the model, cash, lenders and investors for a few days a month.</li>
              <li>A raise, a credit facility or a sale is 6 to 24 months away and the numbers must be ready.</li>
              <li>You want a CFO now and a full-time hire later, with help writing the role and the handover.</li>
            </ul>
          </div>
          <div className="t-card">
            <h3>Full-time fits when</h3>
            <ul className="t-list" style={{ marginTop: 14 }}>
              <li>Finance work fills every week: daily treasury, many entities, a large team to lead.</li>
              <li>You are preparing for a listing or running transactions back to back.</li>
              <li>The role needs someone in the building every day.</li>
            </ul>
          </div>
        </div>
      </Block>

      <HowZenithHelps to="/office-of-the-cfo/fractional-cfo" linkLabel="Fractional CFO at Zenith">
        <p>
          Zenith embeds one CFO-level operator, supported by an analyst where scope requires, who owns the model,
          the monthly close, cash and covenant management, and the lender or investor relationship.
        </p>
        <p className="t-mute">
          When the company is ready for a permanent CFO, we help write the specification, support the search and
          overlap for the handover.
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={SOURCES}
        note="Default inputs are illustrative. Public figures above give context for them; none is a quote for any company."
      />

      <ToolCTA
        toolName={NAME}
        title="Senior finance, sized to the work."
        body="Send us your numbers and what the next 12 months look like. We will tell you whether fractional fits, and what scope would make sense."
      />
    </ToolPage>
  );
}

const STACK_TITLE =
  "Cost stack: a full-time CFO in year one is base salary US$250K plus bonus US$50K, benefits US$75K and a search fee of US$99K, US$474K in total, against US$72K a year for a fractional engagement.";

/** Method diagram: the cost stack of a full-time CFO hire against a fractional fee, on the default figures.
    Desktop: a vertical stack. Phones: one horizontal bar with a key. */
function CostStackDiagram() {
  // US$ thousands, defaults: 250 base, 50 bonus, 75 benefits, 99 search fee; fractional 72.
  const scale = 0.62; // px per US$1K
  const base = 300; // baseline y
  const parts = [
    { k: "Base salary", v: 250, fill: "#161616", text: "#fff" },
    { k: "Bonus 20%", v: 50, fill: "#474747", text: "#fff" },
    { k: "Benefits 30%", v: 75, fill: "#6b6b6b", text: "#fff" },
    { k: "Search fee 33%, year one", v: 99, fill: "#c4c2bc", text: "#161616" },
  ];
  let y = base;
  const blocks = parts.map((p) => {
    const h = p.v * scale;
    y -= h;
    return { ...p, y, h };
  });
  const top = y;
  const fracH = 72 * scale;
  return (
    <figure>
      <style>{`.cfo-m{display:none}@media (max-width:640px){.cfo-d{display:none}.cfo-m{display:block}}`}</style>
      <svg className="cfo-m" viewBox="0 0 340 250" role="img" aria-labelledby="cfo-stack-tm" style={{ width: "100%", height: "auto" }}>
        <title id="cfo-stack-tm">{STACK_TITLE}</title>
        <text x="12" y="18" fontSize="13" fill="#474747">Full-time CFO, year one</text>
        <text x="328" y="18" textAnchor="end" fontSize="13" fontWeight="500" fill="#161616">US$474K</text>
        {(() => {
          let x = 12;
          return parts.map((p) => {
            const w = p.v * 0.66;
            const r = <rect key={p.k} x={x} y="28" width={w} height="26" fill={p.fill} />;
            x += w;
            return r;
          });
        })()}
        {parts.map((p, i) => (
          <g key={p.k}>
            <rect x="12" y={74 + i * 22} width="12" height="12" fill={p.fill} />
            <text x="32" y={84 + i * 22} fontSize="12" fill="#474747">
              {p.k}: US${p.v}K
            </text>
          </g>
        ))}
        <text x="12" y="186" fontSize="13" fill="#474747">Zenith fractional, 12 x US$6K</text>
        <text x="328" y="186" textAnchor="end" fontSize="13" fontWeight="500" fill="#161616">US$72K</text>
        <rect x="12" y="196" width={72 * 0.66} height="26" fill="#fff" stroke="#161616" />
        <text x="12" y="244" fontSize="12" fill="#6b6b6b">Illustrative defaults. Later years: US$375K.</text>
      </svg>
      <svg className="cfo-d" viewBox="0 0 640 360" role="img" aria-labelledby="cfo-stack-t" style={{ width: "100%", height: "auto", maxWidth: 760 }}>
        <title id="cfo-stack-t">{STACK_TITLE}</title>
        <line x1="40" x2="600" y1={base} y2={base} stroke="#161616" strokeWidth="1" />
        {blocks.map((b) => (
          <g key={b.k}>
            <rect x="80" y={b.y} width="150" height={b.h} fill={b.fill} />
            <text x="155" y={b.y + b.h / 2 + 5} textAnchor="middle" fontSize="13" fontWeight="500" fill={b.text}>
              US${b.v}K
            </text>
            <line x1="236" x2="256" y1={b.y + b.h / 2} y2={b.y + b.h / 2} stroke="#9a9893" strokeWidth="1" />
            <text x="262" y={b.y + b.h / 2 + 5} fontSize="13" fill="#474747">
              {b.k}
            </text>
          </g>
        ))}
        <text x="155" y={top - 12} textAnchor="middle" fontSize="17" fontWeight="400" fill="#161616">
          US$474K
        </text>
        <rect x="460" y={base - fracH} width="110" height={fracH} fill="#fff" stroke="#161616" strokeWidth="1" />
        <text x="515" y={base - fracH - 12} textAnchor="middle" fontSize="17" fontWeight="400" fill="#161616">
          US$72K
        </text>
        <text x="155" y={base + 26} textAnchor="middle" fontSize="13" fill="#6b6b6b">
          Full-time CFO, year one
        </text>
        <text x="515" y={base + 26} textAnchor="middle" fontSize="13" fill="#6b6b6b">
          Fractional, 12 x US$6K
        </text>
        <text x="40" y="350" fontSize="12" fill="#6b6b6b">
          Illustrative defaults. Later years drop the search fee: US$375K.
        </text>
      </svg>
      <figcaption className="t-note">How a full-time CFO cost stacks up in year one, against a year of the entry fractional fee.</figcaption>
    </figure>
  );
}
