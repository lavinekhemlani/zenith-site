import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AboutCards,
  BarChart,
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
  money,
  pct,
  useCompleted,
  type Source,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { borrowingBase } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/borrowing-base-calculator";
const SLUG = "borrowing-base-calculator";
const NAME = "Borrowing Base Calculator";

/* Figures: the visitor's inputs. The advance-rate ranges quoted in the copy come from one public source, read 28 Dec 2026:
   Office of the Comptroller of the Currency, Comptroller's Handbook, "Asset-Based Lending", version 1.1 (January 2017),
   section "Advance Rates and Ineligible Receivables" and the inventory section that follows:
     "Common advance rates range from 70 percent to 85 percent of eligible accounts receivable. Some banks establish
      advance rates of up to 90 percent of eligible business-to-business accounts receivable."
     "A bank typically advances up to 65 percent of the book value of eligible inventory, or 80 percent of the NOLV."
     Ineligible receivables listed there: delinquent, over concentration limits, affiliate, foreign, contra-accounts,
     unbilled, government. Work-in-process "is frequently excluded".
   The default rates in the form (85% and 50%) are example inputs inside or below those ranges; the visitor replaces them. */
const SRC: Source = {
  label: "Office of the Comptroller of the Currency, Comptroller's Handbook: Asset-Based Lending (advance rates and ineligible collateral)",
  url: "https://www.occ.treas.gov/publications-and-resources/publications/comptrollers-handbook/files/asset-based-lending/pub-ch-asset-based-lending.pdf",
  year: "version 1.1, January 2017",
};

const FAQ: ToolFaq[] = [
  {
    question: "What is a borrowing base?",
    answer:
      "A borrowing base is the most a lender will let you draw on an asset-based facility at a given date. It is eligible receivables and eligible inventory, each multiplied by an advance rate, less any reserves the lender holds back. It is recalculated as the collateral changes, often monthly.",
  },
  {
    question: "How do you calculate a borrowing base?",
    answer:
      "Take receivables, remove the ineligible ones and multiply by the receivables advance rate. Do the same for inventory. Add the two and subtract reserves. With US$3.4M of eligible receivables at 85% and US$2.5M of eligible inventory at 50%, less US$150K of reserves, the borrowing base is US$3.99M.",
  },
  {
    question: "What advance rates do lenders use?",
    answer:
      "The OCC's handbook for US bank examiners says common advance rates run from 70% to 85% of eligible receivables, and up to 90% for some business-to-business receivables. On inventory it says a bank typically advances up to 65% of book value, or 80% of net orderly liquidation value.",
  },
  {
    question: "Which receivables are ineligible?",
    answer:
      "The OCC lists receivables that are delinquent, over a customer concentration limit, owed by affiliates, owed by foreign customers without cover, unbilled, or owed by a customer you also buy from. Each facility agreement sets its own list and its own ageing cut-off.",
  },
  {
    question: "What is the difference between the borrowing base and availability?",
    answer:
      "The borrowing base is what the collateral supports. Availability is what you can still draw: the lower of the borrowing base and the facility limit, less what is already drawn. A US$3.99M base with US$2.5M drawn leaves US$1.49M available.",
  },
];

export default function BorrowingBaseCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({
    receivables: 4000000,
    ineligibleReceivables: 600000,
    receivablesRate: 85,
    inventory: 3000000,
    ineligibleInventory: 500000,
    inventoryRate: 50,
    reserves: 150000,
    limit: 5000000,
    drawn: 2500000,
  });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = borrowingBase(v);
  const problem =
    v.receivables + v.inventory <= 0
      ? "Enter your receivables or inventory."
      : v.receivablesRate > 100 || v.inventoryRate > 100
        ? "An advance rate cannot be above 100%."
        : null;
  const limited = v.limit > 0 && r.base > v.limit;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Borrowing Base Calculator: Receivables and Inventory | Zenith"
      description="Work out a borrowing base from receivables, inventory, advance rates and reserves, and see what you can still draw. Advance-rate ranges from the OCC handbook."
      eyebrow="Free tool / Credit"
      h1="Borrowing base calculator for asset-based borrowers"
      intro="Enter receivables, inventory, what a lender would exclude, and the advance rates. The calculator returns the borrowing base, what you can still draw under your facility limit, and what share of your gross receivables and inventory the borrowing base comes to."
      answer="A borrowing base is eligible receivables and eligible inventory, each multiplied by an advance rate, less reserves. With US$3.4M of eligible receivables at 85% and US$2.5M of eligible inventory at 50%, less US$150K of reserves, the borrowing base is US$3.99M. The OCC puts common receivables advance rates at 70% to 85%."
      meta={["9 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How much can you draw against your assets?">
        <div className="t-fields">
          <NumField label="Receivables" prefix="US$" step={50000} value={v.receivables} onChange={set("receivables")} />
          <NumField label="Ineligible receivables" prefix="US$" step={50000} value={v.ineligibleReceivables} onChange={set("ineligibleReceivables")} note="Overdue, over a concentration limit, affiliates, unbilled." />
          <NumField label="Receivables advance rate" suffix="%" step={1} value={v.receivablesRate} onChange={set("receivablesRate")} />
          <NumField label="Inventory at book value" prefix="US$" step={50000} value={v.inventory} onChange={set("inventory")} />
          <NumField label="Ineligible inventory" prefix="US$" step={50000} value={v.ineligibleInventory} onChange={set("ineligibleInventory")} note="Work in progress, obsolete, on consignment." />
          <NumField label="Inventory advance rate" suffix="%" step={1} value={v.inventoryRate} onChange={set("inventoryRate")} />
          <NumField label="Reserves held by the lender" prefix="US$" step={10000} value={v.reserves} onChange={set("reserves")} />
          <NumField label="Facility limit" prefix="US$" step={100000} value={v.limit} onChange={set("limit")} note="Enter 0 if there is none yet." />
          <NumField label="Already drawn" prefix="US$" step={50000} value={v.drawn} onChange={set("drawn")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Borrowing base</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{money(r.base)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {pct(r.effectivePct, 0)} of your {money(v.receivables + v.inventory)} of gross receivables and inventory,
                after exclusions, advance rates and reserves.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: r.availability >= 0 ? `Available to draw: ${money(r.availability)}` : `Over-advanced by ${money(-r.availability)}`,
                    text: limited
                      ? `The facility limit of ${money(v.limit)} is below the borrowing base, so the limit applies. ${money(v.drawn)} is already drawn.`
                      : `The borrowing base of ${money(r.base)} less ${money(v.drawn)} already drawn.`,
                  },
                  {
                    title: `Receivables support ${money(r.arValue)}`,
                    text: `${money(r.eligibleAr)} of eligible receivables at ${pct(v.receivablesRate, 0)}. ${money(v.ineligibleReceivables)} is excluded.`,
                  },
                  {
                    title: `Inventory supports ${money(r.invValue)}`,
                    text: `${money(r.eligibleInv)} of eligible inventory at ${pct(v.inventoryRate, 0)}. ${money(v.ineligibleInventory)} is excluded.`,
                  },
                  ...(limited
                    ? [
                        {
                          title: `Collateral supports ${money(r.base - v.limit)} more than the limit`,
                          text: "The collateral would carry a larger facility. That is a reason to ask for a higher limit.",
                        },
                      ]
                    : []),
                ]}
              />
              <div style={{ maxWidth: 440 }}>
                <BarChart
                  title="From gross collateral to what you can draw."
                  format={money}
                  rows={[
                    { label: "Gross receivables and inventory", value: v.receivables + v.inventory },
                    { label: "Eligible collateral", value: r.eligibleAr + r.eligibleInv },
                    { label: "Borrowing base", value: r.base, highlight: true },
                    { label: "Available to draw", value: Math.max(0, r.availability), highlight: true },
                  ]}
                />
              </div>
            </>
          )}
          <BookStep
            slug={SLUG}
            line={
              !problem && r.availability < 0
                ? "You are drawn above the base on these numbers. Talk to a Zenith partner before the next certificate."
                : "Get this borrowing base checked against what asset-based lenders would advance."
            }
          />
          <IndicativeFine>A lender sets eligibility and advance rates after a field exam and an inventory appraisal.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A borrowing base built the way an asset-based lender builds one: eligible receivables and inventory, advance rates, reserves, then the facility limit and what is drawn."
        who="CFOs and owners of distributors, manufacturers, traders and staffing firms who borrow, or plan to borrow, against receivables and inventory."
        notFor="Service businesses with few receivables and no inventory. Lending businesses borrowing against a loan book also have a borrowing base, but with eligibility tests on the loans that this calculator does not model."
      />

      <MethodBlock
        title="How a borrowing base is worked out"
        how={
          <>
            <p>
              The calculator removes the receivables and inventory a lender would not count, then applies the advance
              rate you enter to what is left. It adds the two and subtracts reserves to get the borrowing base.
            </p>
            <p>
              Availability is the lower of the borrowing base and the facility limit, less what you have drawn. The
              headline also shows the borrowing base as a share of your gross receivables and inventory.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Eligible receivables = receivables − ineligible receivables"}</span>
            <span className="f">{"Eligible inventory = inventory − ineligible inventory"}</span>
            <span className="f">{"Borrowing base = eligible receivables × rate + eligible inventory × rate − reserves"}</span>
            <span className="f">{"Availability = lower of borrowing base and facility limit − amount drawn"}</span>
          </>
        }
        example={
          <>
            <p>
              A distributor has US$4.0M of receivables, of which US$600K is ineligible, and US$3.0M of inventory, of
              which US$500K is ineligible. At 85%, US$3.4M of eligible receivables supports US$2.89M. At 50%, US$2.5M of
              eligible inventory supports US$1.25M.
            </p>
            <p>
              Less US$150K of reserves, the borrowing base is US$3.99M, which is 57% of US$7.0M of gross collateral. The
              facility limit is US$5.0M and US$2.5M is drawn, so US$1.49M is available.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The advance rates and exclusions are yours to enter. A lender fixes them after a field exam of the
              receivables ledger and an appraisal of the inventory, and can change reserves during the life of the
              facility.
            </p>
            <p>
              Many facilities also cap the inventory part of the base, test dilution on receivables, and apply a
              concentration limit per customer. Those are not modelled here.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith arranges credit facilities and runs the lender process for founders, sponsors and owners: the lender
          pack, a shortlist across banks, asset-based lenders, private credit funds and family offices, one timeline,
          and a line-by-line comparison of term sheets.
        </p>
        <p className="t-mute">
          We act as adviser and arranger with lending partners. Zenith does not lend its own money.
        </p>
        <p>
          <Link className="t-link" to="/working-capital-calculator">
            Next: work out the working capital you need →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[SRC]}
        note="The advance-rate ranges and the list of ineligible receivables are from the OCC handbook, written for US bank examiners. The rates in the form are example inputs. Every other number is one you enter."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Take your borrowing base to asset-based lenders"
        body="Bring your receivables ageing and inventory listing. We will tell you which asset-based lenders fit, and whether another kind of facility suits you better."
      />
    </ToolPage>
  );
}
