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

/** Published US fractional CFO fee ranges (US$ a month). Provider guides, so each is one firm's read of the market. */
const MARKET: { who: string; lo: number; hi: number; typical?: [number, number]; hourly?: [number, number]; url: string; date: string }[] = [
  { who: "Pilot, Fractional CFO cost guide", lo: 3000, hi: 12000, typical: [5000, 8000], url: "https://pilot.com/blog/fractional-cfo-cost-guide", date: "August 2025" },
  { who: "Preferred CFO, How much does a fractional CFO cost?", lo: 3000, hi: 10000, typical: [5000, 7000], url: "https://preferredcfo.com/how-much-does-a-fractional-cfo-cost", date: "June 2025" },
  { who: "Kruze Consulting, How much do startup CFOs charge?", lo: 8000, hi: 16000, hourly: [250, 350], url: "https://kruzeconsulting.com/blog/startup-cfo-charges/", date: "August 2024" },
];
const MARKET_LO = Math.min(...MARKET.map((m) => m.lo));
const MARKET_HI = Math.max(...MARKET.map((m) => m.hi));
const TYPICAL: [number, number] = [5000, 8000];
const HOURLY: [number, number] = [250, 350];
/** A full-time year: 40 hours x 52 weeks, before holidays. Used only for the per-hour comparison. */
const FT_HOURS = 2080;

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
  ...MARKET.map((m) => ({
    label: `${m.who}: US$${m.lo / 1000}K to US$${m.hi / 1000}K a month${m.typical ? `, most often US$${m.typical[0] / 1000}K to US$${m.typical[1] / 1000}K` : ""}${m.hourly ? `; US$${m.hourly[0]} to US$${m.hourly[1]} an hour` : ""}`,
    url: m.url,
    year: m.date,
  })),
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
      "Published US provider guides put fractional CFO fees between US$3,000 and US$16,000 a month, most often US$5,000 to US$8,000 (Pilot 2025, Preferred CFO 2025, Kruze 2024), with hourly rates of about US$250 to US$350. Zenith fractional CFO engagements start from US$6,000 a month. Scope and cadence set the final fee.",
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
  const [fee, setFee] = useState(FRACTIONAL_FROM);

  const setRole = (id: string, patch: Partial<Role>) =>
    setTeam((t) => t.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const reset = () => {
    setCfoSalary(DEFAULTS.cfoSalary);
    setBonusPct(DEFAULTS.bonusPct);
    setBenefitsPct(DEFAULTS.benefitsPct);
    setRecruitPct(DEFAULTS.recruitPct);
    setTeam(DEFAULTS.team);
    setFee(FRACTIONAL_FROM);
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
  const fractionalYear = Math.max(0, fee) * 12;
  const ftHourly = cfoOngoing / FT_HOURS;
  const hoursLo = fee / HOURLY[1];
  const hoursHi = fee / HOURLY[0];
  const gapYear1 = cfoYear1 - fractionalYear;
  const gapLater = cfoOngoing - fractionalYear;
  const teamHeads = team.reduce((s, r) => s + r.count, 0);

  const resultText = [
    `${NAME}: a full-time CFO costs ${usd(cfoYear1)} in year one and ${usd(cfoOngoing)} a year after that, before equity.`,
    `Fractional CFO at ${usd(fee)} a month (${usd(fractionalYear)} a year); published market range US$3K to US$16K a month. Year-one difference: ${usd(Math.max(0, gapYear1))}.`,
    teamHeads ? `Finance team (${teamHeads} people, needed with either option): ${usd(teamYear1)} in year one.` : "",
  ].filter(Boolean).join("\n");
  const answers = [
    `Fractional fee ${usd(fee)} a month. CFO base salary ${usd(cfoSalary)}; bonus ${bonusPct}%; benefits and payroll taxes ${benefitsPct}%; recruiting fee ${recruitPct}%.`,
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
    { label: `Fractional at ${usdShort(fee)} a month, a year`, value: fractionalYear, highlight: true },
    { label: "Fractional at US$8K a month, top of the typical band", value: TYPICAL[1] * 12 },
    { label: "Fractional at US$16K a month, top of the published range", value: MARKET_HI * 12 },
    ...(teamHeads ? [{ label: "Finance team, either way", value: teamYear1 }] : []),
  ];

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Fractional CFO Cost vs Full-Time CFO Calculator | Zenith"
      description="What a fractional CFO costs (published US range US$3K to US$16K a month) against a full-time CFO's salary, bonus, benefits and search fee. Free calculator."
      eyebrow="Free tool / Office of the CFO"
      h1="Fractional CFO Cost Calculator"
      intro="A full-time CFO costs well above the salary once bonus, benefits and a search fee are added. Published US guides put fractional fees at US$3K to US$16K a month. Enter any fractional quote, including Zenith's from US$6K, to compare one CFO with one CFO, per year and per hour."
      answer="A fractional CFO typically costs US$3,000 to US$16,000 a month in published US provider guides, most often US$5,000 to US$8,000, or about US$250 to US$350 an hour. A full-time US CFO costs about US$474,000 in year one on this page's illustrative defaults, with bonus, benefits and a search fee, then US$375,000 a year."
      meta={["CFO against CFO", "Published market fee range", "BLS pay data", "No sign-up"]}
    >
      <Block label="Your inputs" title="The full-time hire." lead="Defaults are illustrative figures for a US growth-stage company, with public pay data alongside. Change any of them.">
        <div className="t-split">
          <div style={{ display: "grid", gap: 22 }}>
            <p className="t-label" style={{ borderTop: "2px solid var(--t-ink)", paddingTop: 14 }}>
              Fractional CFO quote
            </p>
            <NumField
              label="Fractional fee per month"
              prefix="US$"
              step={500}
              value={fee}
              onChange={setFee}
              note="Default US$6,000, Zenith's entry fee. Published US range US$3,000 to US$16,000; most often US$5,000 to US$8,000."
            />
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
            <p className="t-label">Fractional CFO, your quote</p>
            <p className="t-big">{usd(fee)}</p>
            <p className="t-mute t-small">
              A month ({usd(fractionalYear)} a year). {fee >= TYPICAL[0] && fee <= TYPICAL[1] ? "Inside" : fee >= MARKET_LO && fee <= MARKET_HI ? "Inside the published range, outside" : "Outside"} the most common
              published band of US$5K to US$8K a month.
            </p>
          </div>
        </div>

        <div style={{ marginTop: 40 }} className="t-cards">
          <div className="t-card">
            <p className="t-label">Year-one difference, CFO against CFO</p>
            <p className="t-big">{usd(Math.max(0, gapYear1))}</p>
            <p className="t-mute t-small">
              Full-time CFO year one, less twelve months of your fractional quote. Later years: {usd(Math.max(0, gapLater))}.
            </p>
          </div>
          <div className="t-card">
            <p className="t-label">Like for like, per hour</p>
            <p className="t-big">{usd(ftHourly)}</p>
            <p className="t-mute t-small">
              Full-time CFO cost per hour over a {FT_HOURS.toLocaleString("en-US")}-hour year, before equity. At
              published fractional rates of US$250 to US$350 an hour, your quote buys about {Math.round(hoursLo)} to{" "}
              {Math.round(hoursHi)} hours a month.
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

      <Block label="The market" title="What fractional CFOs charge in the US." lead="Fee ranges published by three US providers. Each is one firm's read of the market, not an independent survey, so the table shows all three side by side.">
        <div className="t-table-wrap">
          <table className="t-table">
            <thead>
              <tr>
                <th>Published by</th>
                <th className="num">Monthly range</th>
                <th className="num">Most common</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {MARKET.map((m) => (
                <tr key={m.who}>
                  <td>
                    <a href={m.url} target="_blank" rel="noopener noreferrer">
                      {m.who}
                    </a>
                    {m.hourly && <div className="t-note" style={{ marginTop: 4 }}>Hourly: US${m.hourly[0]} to US${m.hourly[1]}</div>}
                  </td>
                  <td className="num">
                    {usdShort(m.lo)} to {usdShort(m.hi)}
                  </td>
                  <td className="num">{m.typical ? `${usdShort(m.typical[0])} to ${usdShort(m.typical[1])}` : "not stated"}</td>
                  <td>{m.date}</td>
                </tr>
              ))}
              <tr className="total">
                <td>Across the three</td>
                <td className="num">
                  {usdShort(MARKET_LO)} to {usdShort(MARKET_HI)}
                </td>
                <td className="num">US$5K to US$8K</td>
                <td>2024 to 2025</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ToolFine>
          A year at the market range is US$36K to US$192K, against US$375K a year for the full-time default. Like for
          like: a fractional fee buys a share of a senior CFO's time, so compare cost per hour (shown above) as well as
          cost per year. Zenith engagements start from US$6K a month, inside the most common published band.
        </ToolFine>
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
Year-one difference = CFO year one - fractional year
Full-time cost per hour = CFO ongoing / 2,080 hours
Fractional hours bought = monthly fee / US$350 to US$250 an hour`}</span>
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
              Twelve months at US$6,000, Zenith's entry fee and inside the most common published band of US$5,000 to
              US$8,000, is US$72,000. The year-one difference is US$402,000, and US$303,000 in each later year. Per hour,
              the full-time CFO costs US$375,000 / 2,080 = about US$180; at published rates of US$250 to US$350 an
              hour, US$6,000 buys about 17 to 24 hours a month.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Hours differ. A full-time CFO works every week; a fractional CFO works the days the scope needs. The
              yearly comparison is cost for a senior finance lead; the per-hour card shows the same comparison per hour
              worked. The market fee ranges come from provider guides, not an independent survey.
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
  const base = 330; // baseline y, leaves room for the total label above the stack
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
      <svg className="cfo-d" viewBox="0 0 640 390" role="img" aria-labelledby="cfo-stack-t" style={{ width: "100%", height: "auto", maxWidth: 760 }}>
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
        <text x="40" y="382" fontSize="12" fill="#6b6b6b">
          Illustrative defaults. Later years drop the search fee: US$375K.
        </text>
      </svg>
      <figcaption className="t-note">How a full-time CFO cost stacks up in year one, against a year of the entry fractional fee.</figcaption>
    </figure>
  );
}
