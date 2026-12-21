import { useState } from "react";
import {
  Block,
  FaqBlock,
  HowZenithHelps,
  NumField,
  SendPanel,
  ToolCTA,
  ToolFine,
  ToolPage,
  usd,
  type ToolFaq,
} from "@/v2/components/toolkit";

export const TOOL_PATH = "/fractional-cfo-cost-calculator";
const SLUG = "fractional-cfo-cost-calculator";
const NAME = "Fractional CFO Cost Calculator";

/** Fractional engagements start from US$6,000 a month. Scope and cadence set the final fee. */
const FRACTIONAL_FROM = 6000;

type Role = { id: string; name: string; salary: number; count: number };

/* Assumptions: sensible US defaults, all editable on the page. Not survey data. */
const DEFAULTS = {
  cfoSalary: 250000,
  bonusPct: 20,
  benefitsPct: 30,
  recruitPct: 25,
  team: [
    { id: "controller", name: "Controller", salary: 150000, count: 1 },
    { id: "fpa", name: "FP&A analyst", salary: 110000, count: 1 },
    { id: "staff", name: "Staff accountant", salary: 75000, count: 0 },
  ] as Role[],
};

const FAQ: ToolFaq[] = [
  {
    question: "How much does a full-time CFO cost in the US?",
    answer:
      "The full cost is more than the salary: add a bonus, benefits and payroll taxes, and a one-time recruiting fee, usually charged as a percentage of first-year cash compensation. A CFO also needs a team to run the close and the model. This calculator lets you set each figure; the defaults are assumptions, not survey data.",
  },
  {
    question: "What does a fractional CFO cost?",
    answer:
      "Zenith fractional CFO engagements start from US$6,000 a month. The final fee depends on scope and cadence, and is agreed in writing before work begins.",
  },
  {
    question: "When does a full-time CFO make more sense than a fractional one?",
    answer:
      "Usually when finance work fills a full week, every week: daily treasury or a large finance team, multiple entities and currencies, a public listing or a long run of back-to-back transactions. Before that, a fractional CFO gives senior judgment at a fraction of the cost, and can help hire the full-time successor.",
  },
  {
    question: "Does the calculator include equity?",
    answer:
      "No. Full-time CFOs at growth-stage companies often receive equity, which can be the largest part of the package. It is left out because its cost depends on your valuation and dilution; add it to your own comparison.",
  },
  {
    question: "Is this a quote?",
    answer: "No. It is an estimate built from the inputs you enter. Fractional fees are agreed per engagement.",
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

  const ongoing = cfoSalary + cfoBonus + cfoBenefits + teamSalary + teamBenefits;
  const recruiting = cfoRecruit + teamRecruit;
  const year1 = ongoing + recruiting;
  const threeYear = ongoing * 3 + recruiting;
  const fractionalYear = FRACTIONAL_FROM * 12;
  const gapYear1 = year1 - fractionalYear;
  const heads = 1 + team.reduce((s, r) => s + r.count, 0);

  const resultText = [
    `${NAME}: full-time CFO${heads > 1 ? ` plus ${heads - 1} finance hires` : ""} costs ${usd(year1)} in year one (${usd(Math.round(year1 / 12))} a month), ${usd(ongoing)} a year after that.`,
    `Fractional engagements from ${usd(FRACTIONAL_FROM)} a month (${usd(fractionalYear)} a year).`,
  ].join("\n");
  const answers = [
    `CFO base salary ${usd(cfoSalary)}; bonus ${bonusPct}%; benefits and payroll taxes ${benefitsPct}%; recruiting fee ${recruitPct}%.`,
    ...team.map((r) => `${r.name}: ${r.count} x ${usd(r.salary)}`),
  ].join("\n");

  const rows: [string, number][] = [
    ["CFO base salary", cfoSalary],
    [`CFO bonus (${bonusPct}% of base)`, cfoBonus],
    [`CFO benefits and payroll taxes (${benefitsPct}%)`, cfoBenefits],
    ...teamRows.map((r): [string, number] => [`${r.name}${r.count > 1 ? ` x ${r.count}` : ""} salary`, r.salaryTotal]),
    ...(teamRows.length ? ([[`Team benefits and payroll taxes (${benefitsPct}%)`, teamBenefits]] as [string, number][]) : []),
  ];

  return (
    <ToolPage
      title="Fractional CFO Cost Calculator: Full-Time vs Fractional | Zenith"
      description="Compare the full cost of a full-time US CFO and finance team (salary, bonus, benefits, recruiting) with Zenith fractional CFO engagements from US$6K a month."
      eyebrow="Free tool / Office of the CFO"
      h1="Fractional CFO Cost Calculator"
      intro="A full-time CFO with a small team typically costs far more than the salary once bonus, benefits and recruiting are added, while Zenith fractional CFO engagements start from US$6K a month. Set your own numbers below to see the full-time cost in year one and every year after."
      meta={["Editable US defaults", "No sign-up", "Result updates as you type"]}
    >
      <Block label="Your inputs" title="The full-time hire." lead="Defaults are assumptions for a US growth-stage company. Change any of them.">
        <div className="t-split">
          <div style={{ display: "grid", gap: 22 }}>
            <p className="t-label" style={{ borderTop: "2px solid var(--t-ink)", paddingTop: 14 }}>
              Chief Financial Officer
            </p>
            <NumField label="Base salary" prefix="US$" step={5000} value={cfoSalary} onChange={setCfoSalary} note="Assumption: US$250,000" />
            <div className="t-fields">
              <NumField label="Annual bonus (% of base)" suffix="%" value={bonusPct} onChange={setBonusPct} note="Assumption: 20%" />
              <NumField label="Benefits and payroll taxes" suffix="%" value={benefitsPct} onChange={setBenefitsPct} note="Assumption: 30% of salary" />
            </div>
            <NumField
              label="Recruiting fee, one-time (% of first-year cash)"
              suffix="%"
              value={recruitPct}
              onChange={setRecruitPct}
              note="Assumption: 25%, typical of a search firm fee. Applied to every hire."
            />
          </div>
          <div style={{ display: "grid", gap: 22, alignContent: "start" }}>
            <p className="t-label" style={{ borderTop: "2px solid var(--t-ink)", paddingTop: 14 }}>
              Finance team under the CFO
            </p>
            {team.map((r) => (
              <div className="t-fields" key={r.id} style={{ gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)" }}>
                <NumField
                  label={`${r.name} salary`}
                  prefix="US$"
                  step={5000}
                  value={r.salary}
                  onChange={(n) => setRole(r.id, { salary: n })}
                  note={`Assumption: ${usd(DEFAULTS.team.find((d) => d.id === r.id)!.salary)}`}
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

      <Block tone="panel" id="result" label="The comparison" title="Full-time against fractional.">
        <div className="t-cards">
          <div className="t-card">
            <p className="t-label">Full-time, year one</p>
            <p className="t-big">{usd(year1)}</p>
            <p className="t-mute t-small">
              {usd(Math.round(year1 / 12))} a month, including {usd(recruiting)} of one-time recruiting.{" "}
              {heads > 1 ? `${heads} people.` : "CFO only."}
            </p>
          </div>
          <div className="t-card">
            <p className="t-label">Full-time, each year after</p>
            <p className="t-big">{usd(ongoing)}</p>
            <p className="t-mute t-small">{usd(threeYear)} over three years, before equity and raises.</p>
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
            <p className="t-label">Year-one difference at the entry engagement</p>
            <p className="t-big">{usd(Math.max(0, gapYear1))}</p>
            <p className="t-mute t-small">Full-time year one, less twelve months of a fractional engagement at US$6K.</p>
          </div>
        </div>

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
                {rows.map(([k, v]) => (
                  <tr key={k}>
                    <td>{k}</td>
                    <td className="num">{usd(v)}</td>
                  </tr>
                ))}
                <tr className="total">
                  <td>Ongoing annual cost</td>
                  <td className="num">{usd(ongoing)}</td>
                </tr>
                <tr>
                  <td>Recruiting fees, year one only ({recruitPct}% of first-year cash)</td>
                  <td className="num">{usd(recruiting)}</td>
                </tr>
                <tr className="total">
                  <td>Year-one total</td>
                  <td className="num">{usd(year1)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ToolFine>
            Estimates from the inputs above. Equity, raises, software, office and the months a search can take are
            not included. Defaults are assumptions, not survey data.
          </ToolFine>
        </div>

        <div style={{ marginTop: 48 }}>
          <SendPanel slug={SLUG} toolName={NAME} answers={answers} result={resultText} />
        </div>
      </Block>

      <Block label="Choosing" title="When each one fits.">
        <div className="t-split">
          <div className="t-card">
            <h3>Fractional fits when</h3>
            <ul className="t-list" style={{ marginTop: 14 }}>
              <li>You need senior judgment on the model, cash, lenders and investors, not a full week of it.</li>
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

      <ToolCTA
        toolName={NAME}
        title="Senior finance, sized to the work."
        body="Send us your numbers and what the next 12 months look like. We will tell you whether fractional fits, and what scope would make sense."
      />
    </ToolPage>
  );
}
