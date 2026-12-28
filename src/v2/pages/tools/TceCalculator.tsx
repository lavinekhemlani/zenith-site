import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AboutCards,
  BigFigure,
  Block,
  BookStep,
  ExampleNote,
  FaqBlock,
  HowZenithHelps,
  IndicativeFine,
  MethodBlock,
  NumField,
  ResultRows,
  SourcesBlock,
  ToolCTA,
  ToolPage,
  BOOK_URL,
  usd,
  usd2,
  usdS,
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { timeCharterEquivalent } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/tce-calculator";
const SLUG = "tce-calculator";
const NAME = "Time Charter Equivalent Calculator";

/* Figures: user input only. The definition (voyage revenue less voyage expenses, divided by days) is the one in SOURCES.
   Maths (all in the browser, timeCharterEquivalent in toolMath.ts):
     gross freight = cargo x freight rate; net freight = gross freight − commission
     voyage costs = bunkers + port costs + other voyage costs
     TCE = (net freight − voyage costs) / voyage days
     result after operating costs = net voyage revenue − daily operating cost x days
     freight rate for a daily rate R = (R x days + voyage costs) / (1 − commission) / cargo */

const SOURCES = [
  { label: "Scorpio Tankers, glossary: time charter equivalent (TCE) rates", url: "https://www.scorpiotankers.com/glossary_/time-charter-equivalent-tce-rates/", year: "accessed December 2026" },
];

const FAQ: ToolFaq[] = [
  {
    question: "How is time charter equivalent calculated?",
    answer:
      "Take the freight for the voyage, deduct commission and the voyage costs you enter, such as bunkers and port charges, and divide by the number of days the voyage takes. On the example, US$843,750 over 45 days is US$18,750 a day.",
  },
  {
    question: "What is time charter equivalent used for?",
    answer:
      "It expresses what a voyage earns as a daily rate after voyage costs. That lets an operator set a voyage quoted per tonne beside a time charter rate quoted per day, and compare one voyage or period with another.",
  },
  {
    question: "Which costs are deducted to get to TCE?",
    answer:
      "This calculator deducts commission, bunkers, port charges and any other voyage costs you enter, such as canal tolls. It does not deduct crew, maintenance, insurance or other daily operating costs, and shows the result after those as a separate figure.",
  },
  {
    question: "Which days count as voyage days?",
    answer:
      "Enter all the days the voyage ties the vessel up: the ballast leg to the load port, loading, the laden passage, discharging and any waiting. The example counts 45 days. If the same voyage took 50 days, the TCE would fall from US$18,750 to US$16,875 a day.",
  },
  {
    question: "What freight rate matches a time charter offer?",
    answer:
      "The rate at which the voyage earns the same daily figure. On the example, a time charter at US$17,000 a day is matched by a freight rate of US$23.64 a tonne, against US$25.00 on offer for the voyage.",
  },
];

export default function TceCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ cargo: 60000, freightRate: 25, commissionPct: 3.75, bunkers: 420000, port: 180000, other: 0, days: 45, opex: 6500, tcRate: 17000 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = timeCharterEquivalent(v);
  const problem =
    v.cargo <= 0
      ? "Enter the cargo quantity in tonnes."
      : v.freightRate <= 0
        ? "Enter the freight rate per tonne."
        : v.days <= 0
          ? "Enter the voyage days."
          : v.commissionPct >= 100
            ? "Commission has to be below 100%."
            : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Time Charter Equivalent (TCE) Calculator | Zenith"
      description="Work out the time charter equivalent of a voyage: freight less commission, bunkers and port costs, divided by voyage days, with the result after operating costs."
      eyebrow="Free tool / Maritime"
      h1="Time charter equivalent calculator for ship operators"
      intro="Enter the cargo, the freight rate, commission, bunkers, port costs and the voyage days. The calculator returns the TCE per day, the voyage result after operating costs and the freight rate that matches a time charter offer."
      answer="Time charter equivalent is voyage freight less commission and voyage costs, divided by voyage days. A 60,000-tonne cargo at US$25 a tonne earns US$1,500,000. After 3.75% commission, US$420,000 of bunkers and US$180,000 of port costs, US$843,750 is left. Over 45 days the TCE is US$18,750 a day."
      meta={["9 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What is the time charter equivalent of this voyage?">
        <div className="t-fields">
          <NumField label="Cargo" suffix="tonnes" step={1000} value={v.cargo} onChange={set("cargo")} />
          <NumField label="Freight rate" prefix="US$" suffix="a tonne" step={0.5} value={v.freightRate} onChange={set("freightRate")} note="For a lump sum, enter the lump sum divided by the cargo." />
          <NumField label="Commission" suffix="% of freight" step={0.25} value={v.commissionPct} onChange={set("commissionPct")} note="Address and brokerage commission together." />
          <NumField label="Bunkers" prefix="US$" step={10000} value={v.bunkers} onChange={set("bunkers")} note="Fuel for the whole voyage, ballast leg included." />
          <NumField label="Port costs" prefix="US$" step={10000} value={v.port} onChange={set("port")} note="Load and discharge ports." />
          <NumField label="Other voyage costs" prefix="US$" step={10000} value={v.other} onChange={set("other")} note="Canal tolls, extra insurance, cargo costs." />
          <NumField label="Voyage days" suffix="days" step={1} value={v.days} onChange={set("days")} note="Ballast, loading, laden passage, discharging and waiting." />
          <NumField label="Operating costs" prefix="US$" suffix="a day" step={250} value={v.opex} onChange={set("opex")} note="Crew, maintenance, insurance. Enter 0 to skip." />
          <NumField label="Time charter rate on offer" prefix="US$" suffix="a day" step={250} value={v.tcRate} onChange={set("tcRate")} note="Enter 0 to skip the comparison." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Time charter equivalent</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usdS(r.tce)} a day</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {usdS(r.netRevenue)} of net voyage revenue over {v.days} days.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Commission and voyage costs take ${usd(r.commission + r.voyageCosts)} of the freight`,
                    text: `Gross freight is ${usd(r.gross)}. Commission is ${usd(r.commission)}, bunkers ${usd(v.bunkers)}, port costs ${usd(v.port)}${v.other > 0 ? ` and other voyage costs ${usd(v.other)}` : ""}.`,
                  },
                  ...(v.opex > 0
                    ? [
                        {
                          title:
                            r.result >= 0
                              ? `After operating costs the voyage makes ${usd(r.result)}`
                              : `After operating costs the voyage loses ${usd(-r.result)}`,
                          text: `Operating costs of ${usd(v.opex)} a day come to ${usd(r.opexTotal)}. That leaves ${usdS(r.resultPerDay)} a day before financing and depreciation. A freight rate of ${usd2(r.freightForOpex)} a tonne would cover voyage costs and operating costs, with nothing left over.`,
                        },
                      ]
                    : []),
                  ...(v.tcRate > 0
                    ? [
                        {
                          title:
                            r.vsTcPerDay >= 0
                              ? `The voyage earns ${usd(r.vsTcPerDay)} a day more than the time charter`
                              : `The voyage earns ${usd(-r.vsTcPerDay)} a day less than the time charter`,
                          text: `${usd(Math.abs(r.vsTcTotal))} over ${v.days} days against ${usd(v.tcRate)} a day. A freight rate of ${usd2(r.freightForTc)} a tonne would match the time charter.`,
                        },
                      ]
                    : []),
                  ...(r.tce > 0
                    ? [
                        {
                          title: `One more day on the voyage cuts the TCE to ${usd(r.tceOneMoreDay)}`,
                          text: `The same net voyage revenue spread over ${v.days + 1} days, before any extra fuel or demurrage.`,
                        },
                      ]
                    : []),
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th className="num">Amount</th>
                      <th className="num">A day</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Gross freight</td>
                      <td className="num">{usd(r.gross)}</td>
                      <td className="num">{usd(r.gross / v.days)}</td>
                    </tr>
                    <tr>
                      <td>Commission</td>
                      <td className="num">({usd(r.commission)})</td>
                      <td className="num">({usd(r.commission / v.days)})</td>
                    </tr>
                    <tr>
                      <td>Voyage costs</td>
                      <td className="num">({usd(r.voyageCosts)})</td>
                      <td className="num">({usd(r.voyageCosts / v.days)})</td>
                    </tr>
                    <tr className="total">
                      <td>Net voyage revenue</td>
                      <td className="num">{usdS(r.netRevenue)}</td>
                      <td className="num">{usdS(r.tce)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this TCE reviewed by a Zenith partner before you take the vessel's earnings to lenders." />
          <IndicativeFine kind="advice">Voyage days and costs are your own estimates. Demurrage, despatch and off-hire are left out.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="The daily earnings of one voyage after commission and voyage costs, set beside the vessel's operating costs and a time charter rate."
        who="Ship operators and owners choosing between a voyage charter and a time charter, and finance teams reporting vessel earnings to lenders."
        notFor="Fleet-level TCE in company accounts, which averages many voyages and follows the company's own accounting policy. It does not plan routes or fuel consumption."
      />

      <MethodBlock
        title="How time charter equivalent is worked out"
        how={
          <>
            <p>
              Gross freight is the cargo times the freight rate. The calculator deducts commission, then bunkers,
              port costs and other voyage costs, and divides what is left by the voyage days.
            </p>
            <p>
              It then deducts your daily operating costs to show the voyage result, and works backwards from a time
              charter rate to the freight rate that would earn the same per day.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Net freight = cargo × freight rate × (1 − commission)"}</span>
            <span className="f">{"TCE = (net freight − voyage costs) ÷ voyage days"}</span>
            <span className="f">{"Voyage result = net voyage revenue − operating costs × days"}</span>
            <span className="f">{"Matching freight rate = (daily rate × days + voyage costs) ÷ (1 − commission) ÷ cargo"}</span>
          </>
        }
        example={
          <>
            <p>
              An operator is offered 60,000 tonnes at US$25 a tonne, US$1,500,000 of gross freight. Commission of
              3.75% is US$56,250, which leaves US$1,443,750.
            </p>
            <p>
              Bunkers are US$420,000 and port costs US$180,000, so voyage costs are US$600,000. Net voyage revenue
              is US$843,750. The voyage takes 45 days, so the TCE is US$843,750 ÷ 45 = US$18,750 a day.
            </p>
            <p>
              Operating costs of US$6,500 a day come to US$292,500, which leaves US$551,250. The alternative is a
              time charter at US$17,000 a day. The voyage earns US$1,750 a day more, US$78,750 over the 45 days.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The result depends on the day count. Port delays, weather and waiting for a berth add days and fuel,
              and the calculator takes your estimate as given.
            </p>
            <p>
              The comparison with a time charter ignores commission on the hire and the cost of positioning the
              vessel for delivery. A time charter can also run for longer than one voyage, which the daily
              comparison does not show.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith works with shipowners and operators on vessel finance: the lender pack, the structure of the loan
          and a process run across several lenders on one timeline.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/thesis/maritime">
            Read how we approach ship finance →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={SOURCES}
        note="The definition of time charter equivalent follows the source above. This calculator also deducts commission. Every figure on the page is a user input."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out what your vessel's earnings support in a loan"
        body="Bring the vessel's particulars, its last year of voyages and its operating costs. We will tell you how lenders are likely to read the earnings."
      />
    </ToolPage>
  );
}
