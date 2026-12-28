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
  pct,
  usd2,
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { fobToCif } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/fob-to-cif-calculator";
const SLUG = "fob-to-cif-calculator";
const NAME = "FOB to CIF Calculator";

/* Figures: user input only. The insured value percentage (110% in the example) is an input, not a rule stated here.
   What FOB and CIF require of the seller is from the ICC Incoterms 2020 page and the ICC Academy article in SOURCES.
   Maths (all in the browser, fobToCif in toolMath.ts):
     CIF = (FOB + freight) / (1 − insurance rate x insured value percentage)
     insurance = CIF − FOB − freight; insured value = CIF x insured value percentage */

const SOURCES = [
  { label: "International Chamber of Commerce, Incoterms 2020: FOB and CIF", url: "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/", year: "2020" },
  { label: "ICC Academy, CFR and CIF Incoterms 2020 explained", url: "https://academy.iccwbo.org/incoterms/article/incoterms-2020-cfr-or-cif/", year: "2024" },
];

const FAQ: ToolFaq[] = [
  {
    question: "How do you convert an FOB price to CIF?",
    answer:
      "Add freight to the port of destination and the cargo insurance premium to the FOB value. On the example, US$200,000 FOB plus US$12,000 of freight plus US$936.92 of insurance is a CIF value of US$212,936.92.",
  },
  {
    question: "What is the formula for CIF from FOB?",
    answer:
      "When the premium is a percentage of an insured value that is itself based on CIF, the formula is CIF = (FOB + freight) ÷ (1 − insurance rate × insured value percentage). At 0.4% on 110% of CIF the divisor is 1 − 0.0044 = 0.9956.",
  },
  {
    question: "What is the difference between FOB and CIF?",
    answer:
      "Under FOB the seller delivers the goods on board the vessel the buyer has nominated at the port of shipment. Under CIF the seller also pays the freight to the port of destination and buys minimum cargo insurance. Both definitions are from the ICC's Incoterms 2020 rules.",
  },
  {
    question: "Why is insurance worked out on more than the cargo value?",
    answer:
      "The premium is charged on the insured value, and a policy or sales contract can set that above the CIF value. The example uses 110% of CIF, which makes the insured value US$234,230.61. Enter 100 if your cargo is insured for its CIF value.",
  },
  {
    question: "How do I get the CIF price per tonne?",
    answer:
      "Divide the CIF value by the number of tonnes. On the example, US$212,936.92 across 1,000 tonnes is US$212.94 a tonne, against US$200.00 a tonne FOB.",
  },
];

export default function FobToCifCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ fob: 200000, freight: 12000, ratePct: 0.4, upliftPct: 110, units: 1000 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = fobToCif(v);
  const problem =
    v.fob <= 0
      ? "Enter the FOB value."
      : v.upliftPct <= 0
        ? "Enter the insured value as a percentage of CIF. Use 100 if the cargo is insured for its CIF value."
        : r.k >= 1
          ? "The insurance rate is too high to give a result."
          : null;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="FOB to CIF Calculator: Freight and Insurance | Zenith"
      description="Convert an FOB value to CIF: add freight and the cargo insurance premium, with the insured value, the share of each part and the CIF price per tonne."
      eyebrow="Free tool / Trade"
      h1="FOB to CIF calculator for importers"
      intro="Enter the FOB value, the freight and the insurance rate. The calculator returns the CIF value, the insurance premium, the share of each part and the CIF price per tonne."
      answer="CIF is the FOB value plus freight plus cargo insurance. On goods worth US$200,000 FOB with US$12,000 of freight, insured at 0.4% on 110% of the CIF value, CIF is US$212,000 ÷ 0.9956 = US$212,936.92. Insurance is US$936.92. Across 1,000 tonnes that is US$212.94 a tonne CIF against US$200.00 FOB."
      meta={["5 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How do I convert an FOB price to CIF?">
        <div className="t-fields">
          <NumField label="FOB value" prefix="US$" step={5000} value={v.fob} onChange={set("fob")} note="Your supplier's FOB price for the whole shipment." />
          <NumField label="Freight" prefix="US$" step={500} value={v.freight} onChange={set("freight")} note="Sea freight to the port of destination." />
          <NumField label="Insurance rate" suffix="% of insured value" step={0.05} value={v.ratePct} onChange={set("ratePct")} note="The premium rate your insurer or broker quotes." />
          <NumField label="Insured value" suffix="% of CIF" step={5} value={v.upliftPct} onChange={set("upliftPct")} note="Set by your policy or sales contract." />
          <NumField label="Quantity" suffix="tonnes" step={100} value={v.units} onChange={set("units")} note="Enter 0 to skip the price per tonne." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">CIF value</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd2(r.cif)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {pct(r.upliftOverFobPct, 2)} above the FOB value of {usd2(v.fob)}.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Insurance is ${usd2(r.insurance)}`,
                    text: `${pct(v.ratePct, 2)} of an insured value of ${usd2(r.insuredValue)}, which is ${pct(v.upliftPct, 0)} of CIF.`,
                  },
                  {
                    title: `Freight is ${pct(r.freightSharePct, 2)} of the CIF value`,
                    text: `Goods are ${pct(r.fobSharePct, 2)}, freight ${pct(r.freightSharePct, 2)} and insurance ${pct(r.insuranceSharePct, 2)}.`,
                  },
                  {
                    title: `Applying the rate to ${pct(v.upliftPct, 0)} of FOB plus freight gives ${usd2(r.simpleInsurance)}`,
                    text: `That is ${usd2(r.insurance - r.simpleInsurance)} less than the full figure, because the insured value also includes the premium itself.`,
                  },
                  ...(v.units > 0
                    ? [
                        {
                          title: `The CIF price is ${usd2(r.perUnit)} a tonne`,
                          text: `Against ${usd2(r.fobPerUnit)} a tonne FOB, across ${v.units.toLocaleString("en-US")} tonnes.`,
                        },
                      ]
                    : []),
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Part</th>
                      <th className="num">Amount</th>
                      <th className="num">Share</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>FOB value</td>
                      <td className="num">{usd2(v.fob)}</td>
                      <td className="num">{pct(r.fobSharePct, 2)}</td>
                    </tr>
                    <tr>
                      <td>Freight</td>
                      <td className="num">{usd2(v.freight)}</td>
                      <td className="num">{pct(r.freightSharePct, 2)}</td>
                    </tr>
                    <tr>
                      <td>Insurance</td>
                      <td className="num">{usd2(r.insurance)}</td>
                      <td className="num">{pct(r.insuranceSharePct, 2)}</td>
                    </tr>
                    <tr className="total">
                      <td>CIF value</td>
                      <td className="num">{usd2(r.cif)}</td>
                      <td className="num">100.00%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this CIF value and the financing of the shipment reviewed by a Zenith partner before you open the letter of credit." />
          <IndicativeFine kind="advice">The premium is taken as one rate on the insured value. Duties, taxes and charges after arrival are not included.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A conversion from an FOB value to a CIF value, showing the insurance premium, the insured value and the share of goods, freight and insurance."
        who="Importers comparing an FOB quote with a CIF quote, and finance teams working out the value of a shipment for a letter of credit or a cost sheet."
        notFor="Working out customs duty. It does not cover inland transport, unloading or clearance costs at destination."
      />

      <MethodBlock
        title="How FOB is converted to CIF"
        how={
          <>
            <p>
              CIF is the FOB value plus freight plus insurance. The premium is a rate on the insured value, and the
              insured value is a percentage of CIF, so CIF sits on both sides of the sum.
            </p>
            <p>
              The calculator solves for CIF directly by dividing FOB plus freight by one minus the rate times the
              insured value percentage. Insurance is then the difference.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"CIF = (FOB + freight) ÷ (1 − insurance rate × insured value %)"}</span>
            <span className="f">{"Insurance = CIF − FOB − freight"}</span>
            <span className="f">{"Insured value = CIF × insured value %"}</span>
          </>
        }
        example={
          <>
            <p>
              An importer is quoted US$200,000 FOB for 1,000 tonnes. Sea freight is US$12,000, so FOB plus freight is
              US$212,000.
            </p>
            <p>
              The insurer charges 0.4% on an insured value of 110% of CIF. The rate times the percentage is 0.004 ×
              1.1 = 0.0044. CIF is US$212,000 ÷ (1 − 0.0044) = US$212,936.92.
            </p>
            <p>
              Insurance is US$936.92. As a check, the insured value is US$212,936.92 × 1.1 = US$234,230.61, and 0.4%
              of that is US$936.92. The CIF price is US$212.94 a tonne.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The calculator uses one premium rate. A policy may add a minimum premium, war risk cover or a policy
              fee, and those have to be added by hand.
            </p>
            <p>
              Under the ICC's Incoterms 2020 rules, CIF requires the seller to buy minimum cargo insurance, Institute
              Cargo Clauses (C), and the parties can agree a higher level of cover.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges trade finance for mid-sized commodity traders with banks and private credit funds:
          transactional lines for single cargoes and standing facilities where the volume supports one.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/thesis/commodities">
            Read how we approach commodities and trade finance →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={SOURCES}
        note="The definitions of FOB and CIF are from the two ICC sources above. Every figure on the page is a user input, including the insured value percentage."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out how to finance your imports from shipment to sale"
        body="Bring your last year of shipments with supplier terms and how each was paid for. We will tell you which lenders fund imports like yours and on what terms."
      />
    </ToolPage>
  );
}
