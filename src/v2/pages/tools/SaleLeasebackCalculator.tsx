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
  money,
  pct,
  usd,
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { saleLeaseback } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/sale-leaseback-calculator";
const SLUG = "sale-leaseback-calculator";
const NAME = "Sale and Leaseback Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, saleLeaseback in toolMath.ts). Rent is paid at each year end:
     rent in year k = first-year rent x (1 + escalator)^(k − 1)
     implied rate = the yearly rate at which the rents, plus the asset value given up at the end of the lease,
                    are worth the sale price today (found by bisection)
     loan = sale price x loan-to-value; first-year interest = loan x loan rate */

const FAQ: ToolFaq[] = [
  {
    question: "What is a sale and leaseback?",
    answer:
      "The owner of a property or other asset sells it to an investor and signs a long lease to keep using it. The seller receives the sale price in cash and pays rent from then on. At the end of the lease the asset belongs to the investor.",
  },
  {
    question: "How is the implied rate of a sale and leaseback worked out?",
    answer:
      "It is the yearly rate at which the rents, plus the value of the asset you no longer own at the end of the lease, are worth the sale price today. In the example, US$750,000 of rent rising 2.5% a year for 15 years and a US$10.0M property given up equal a rate of 8.64% on US$10.0M received.",
  },
  {
    question: "Why count the value of the asset at the end of the lease?",
    answer:
      "Because it is the main difference from a loan. A borrower who repays a loan still owns the property. A tenant whose lease ends does not. Leaving that value out makes the lease look far cheaper than it is.",
  },
  {
    question: "Does a sale and leaseback count as borrowing?",
    answer:
      "Lease accounting standards put most long leases on the tenant's balance sheet as a lease liability. Whether your loan covenants count that liability depends on the definitions in each loan agreement, so read them before you sign the lease.",
  },
  {
    question: "What costs does this calculator leave out?",
    answer:
      "Tax on any gain from the sale, the tax deduction for rent, legal and broker costs, and repairs and insurance, which a triple net lease leaves with the tenant. Ask your accountant to add tax before you compare offers.",
  },
];

export default function SaleLeasebackCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ price: 10000000, rent: 750000, escalatorPct: 2.5, years: 15, endValue: 10000000, ltvPct: 65, loanRate: 7.5 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const years = Math.min(50, Math.round(v.years));
  const r = saleLeaseback({ ...v, years });
  const problem =
    v.price <= 0
      ? "Enter the sale price."
      : v.rent <= 0
        ? "Enter the first-year rent."
        : years <= 0
          ? "Enter the lease term in years."
          : !Number.isFinite(r.impliedRate)
            ? "The rents and end value are too low against the sale price to give a rate. Check the figures."
            : null;
  const gap = r.impliedRate - v.loanRate;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Sale and Leaseback Calculator: Implied Rate vs a Loan | Zenith"
      description="Compare a sale and leaseback with a loan on the same asset: cash released, total rent, the implied yearly rate of the lease and first-year cost against loan interest."
      eyebrow="Free tool / Credit"
      h1="Sale and leaseback calculator for owners"
      intro="Enter the sale price, the rent, the lease term and the loan you could take on the asset. The calculator returns the cash each route releases and the yearly rate the lease works out to."
      answer="A sale and leaseback raises the full value of an asset. A loan raises part of it and leaves you the owner. Selling a US$10.0M property and renting it back for 15 years at US$750,000 a year, rising 2.5%, has an implied rate of 8.64% once the property given up is counted. A 65% loan at 7.5% raises US$6.5M."
      meta={["7 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What does a sale and leaseback cost against a loan?">
        <div className="t-fields">
          <NumField label="Sale price" prefix="US$" step={250000} value={v.price} onChange={set("price")} />
          <NumField label="First-year rent" prefix="US$" step={25000} value={v.rent} onChange={set("rent")} />
          <NumField label="Rent increase each year" suffix="%" step={0.25} value={v.escalatorPct} onChange={set("escalatorPct")} />
          <NumField label="Lease term" suffix="years" step={1} value={v.years} onChange={set("years")} />
          <NumField label="Asset value at the end of the lease" prefix="US$" step={250000} value={v.endValue} onChange={set("endValue")} note="Your estimate. If rent rises each year, consider whether the value does too." />
          <NumField label="Loan-to-value on a loan" suffix="%" step={5} value={v.ltvPct} onChange={set("ltvPct")} note="The share of value a lender would advance." />
          <NumField label="Loan rate" suffix="%" step={0.25} value={v.loanRate} onChange={set("loanRate")} />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">Implied rate of the lease</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{pct(r.impliedRate, 2)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                A year, on {money(v.price)} received. It counts {years} years of rent and the {money(v.endValue)} asset you no longer own at the end.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not an offer of credit.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `The sale releases ${usd(v.price)}; a loan releases ${usd(r.loan)}`,
                    text: `A loan at ${pct(v.ltvPct, 0)} of value leaves you the owner. The sale raises ${usd(r.extraCash)} more.`,
                  },
                  {
                    title: `Rent comes to ${usd(r.totalRent)} over ${years} years`,
                    text: `${usd(v.rent)} in year 1, a starting yield of ${pct(r.yieldPct, 2)} on the sale price, rising to ${usd(r.lastRent)} in year ${years}.`,
                  },
                  {
                    title:
                      gap > 0.005
                        ? `The lease is ${gap.toFixed(2)} points dearer than the loan`
                        : gap < -0.005
                          ? `The lease is ${(-gap).toFixed(2)} points cheaper than the loan`
                          : "The lease and the loan cost the same rate",
                    text: `${pct(r.impliedRate, 2)} on the lease against ${pct(v.loanRate, 2)} on the loan. The lease gives you ${usd(r.extraCash)} more cash and no loan to refinance.`,
                  },
                  {
                    title:
                      r.rentOverInterest >= 0
                        ? `In year 1, rent is ${usd(r.rentOverInterest)} more than interest on the loan`
                        : `In year 1, rent is ${usd(-r.rentOverInterest)} less than interest on the loan`,
                    text: `${usd(v.rent)} of rent against ${usd(r.loanInterestYear1)} of interest. The loan's principal still has to be repaid or refinanced.`,
                  },
                ]}
              />
            </>
          )}
          <BookStep slug={SLUG} line="Get this sale and leaseback reviewed by a Zenith partner before you sign heads of terms." />
          <IndicativeFine>Rent is taken as one payment at each year end, and tax is left out.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A side-by-side of two ways to raise cash from an asset you own: sell it and rent it back, or keep it and borrow against it."
        who="Owners and CFOs of businesses that own their premises, plant or fleet and have a sale and leaseback offer, or are choosing between that and a secured loan."
        notFor="Equipment finance leases with a purchase option at the end, which behave like a loan. Home owners should not use it either: it models a commercial lease."
      />

      <MethodBlock
        title="How the lease and the loan are compared"
        how={
          <>
            <p>
              The calculator lists the rent for each year of the lease, starting from the first-year rent and applying
              the yearly increase. It adds the value you expect the asset to have when the lease ends, because on that
              day the investor owns it.
            </p>
            <p>
              It then finds the single yearly rate at which those payments are worth the sale price today. That rate
              can be read against a loan rate. For the loan it applies the loan-to-value to the same price.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Rent in year k = first-year rent × (1 + increase)^(k − 1)"}</span>
            <span className="f">{"Sale price = Σ rent in year k ÷ (1 + rate)^k + end value ÷ (1 + rate)^term"}</span>
            <span className="f">{"Loan = sale price × loan-to-value"}</span>
            <span className="f">{"Starting yield = first-year rent ÷ sale price"}</span>
          </>
        }
        example={
          <>
            <p>
              A manufacturer owns its site, worth US$10.0M. An investor offers to buy it at that price and lease it
              back for 15 years at US$750,000 a year, rising 2.5% a year. Rent reaches US$1,059,730 in year 15 and
              totals US$13,448,945.
            </p>
            <p>
              If the site is still worth US$10.0M when the lease ends, the rate that prices the rents and the site
              back to US$10.0M is 8.64%.
            </p>
            <p>
              A bank would lend 65% of value, US$6.5M, at 7.5%. First-year interest is US$487,500, which is
              US$262,500 less than the rent. The sale puts US$3.5M more cash in the business.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The end value is an estimate, and the result is sensitive to it. In the example, an end value of
              US$12.0M raises the implied rate to 9.28%, and US$8.0M lowers it to 7.92%.
            </p>
            <p>
              Rent is treated as paid once a year in arrears. In the example, rent paid monthly in advance
              would put the implied rate at about 9.04%. Both rates on this page are yearly rates. Tax, transaction costs and any option to buy the
              asset back are ignored.
            </p>
          </>
        }
      />

      <HowZenithHelps title="Credit placement at Zenith" to="/investment-banking/debt-placement" linkLabel="How credit placement works">
        <p>
          Zenith puts a sale and leaseback offer next to the secured loans the same asset could support, on one basis:
          cash raised, yearly cost, and what each does to your covenants.
        </p>
        <p className="t-mute">We act as adviser and arranger with lending partners. Zenith does not lend its own money.</p>
        <p>
          <Link className="t-link" to="/fixed-charge-coverage-ratio-calculator">
            Next: see what the new rent does to fixed charge cover →
          </Link>
        </p>
      </HowZenithHelps>

      <FaqBlock faq={FAQ} />

      <SourcesBlock
        sources={[]}
        note="No outside figures are used. Every number on this page is one you enter, and the formulas are set out under Method."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out what a lender would advance on the same asset"
        body="Bring the offer, a recent valuation and last year's accounts. We will tell you what a secured loan would raise and at what cost."
      />
    </ToolPage>
  );
}
