import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AboutCards,
  BigFigure,
  Block,
  BookStep,
  Chips,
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
import { exitWaterfall } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/exit-waterfall-calculator";
const SLUG = "exit-waterfall-calculator";
const NAME = "Exit Proceeds Calculator";

/* Figures: user input only. No outside figure is used on this page.
   Maths (all in the browser, exitWaterfall in toolMath.ts):
     proceeds to shareholders = sale price − net borrowings − sale price x deal costs
     preference = preferred investment x preference multiple
     non-participating: preferred take the larger of the preference and their share of the proceeds as converted;
       if they take the preference, ordinary holders split the rest pro rata
     participating: preferred take the preference, then their share of the rest
     conversion price = (preference / preferred share + net borrowings) / (1 − deal costs) */

const FAQ: ToolFaq[] = [
  {
    question: "What is a liquidation preference?",
    answer:
      "A right that lets preferred shareholders take a set amount from a sale before ordinary shareholders receive anything. A 1x preference returns the amount invested. It is paid from what is left after the company's loans are repaid.",
  },
  {
    question: "What is the difference between participating and non-participating preferred?",
    answer:
      "Non-participating holders choose between their preference and converting to ordinary shares, and take whichever is worth more. Participating holders take the preference first and then share in the rest. In the example the founder receives US$12,693,333 with non-participating preferred and US$9,520,000 with participating.",
  },
  {
    question: "When does a preference stop affecting the founder?",
    answer:
      "With non-participating preferred, once converting is worth more than the preference. In the example that happens above a sale price of about US$46.4M. Above that price every holder is paid according to percentage ownership.",
  },
  {
    question: "Why are loans paid before shareholders?",
    answer:
      "Lenders rank ahead of every class of share. When a company is priced free of cash and borrowings, net borrowings are repaid from the price at closing. Deal costs such as adviser and legal fees also come out first.",
  },
  {
    question: "What does this calculator leave out?",
    answer:
      "Several classes of preferred with different terms, caps on participation, accrued dividends, option exercise, management bonus pools, escrows, earn-outs and tax. For a real sale, model the terms in your shareholder agreement class by class.",
  },
];

type Kind = "non" | "part";

export default function ExitWaterfallCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ price: 40000000, borrowings: 5000000, costPct: 3, invested: 10000000, prefMultiple: 1, prefPct: 25, founderPct: 40 });
  const [kind, setKind] = useState<Kind>("non");
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const participating = kind === "part";
  const r = exitWaterfall({ ...v, participating });
  const problem =
    v.price <= 0
      ? "Enter the sale price."
      : v.prefPct + v.founderPct > 100
        ? "The preferred holders' share and yours add up to more than 100%."
        : v.founderPct <= 0
          ? "Enter your ownership."
          : null;
  const prefAmount = v.invested * v.prefMultiple;
  const cost = r.noPreference - r.founder;
  useCompleted(SLUG, touched && !problem);

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Exit Waterfall Calculator: Liquidation Preference | Zenith"
      description="Work out what a founder takes home from a sale after loans, deal costs and a liquidation preference, at four sale prices, for participating or non-participating preferred."
      eyebrow="Free tool / M&A"
      h1="Exit proceeds calculator for founders"
      intro="Enter the sale price, what the company owes, the investors' preference and your ownership. The calculator returns what reaches shareholders, what the preferred holders take and what you take home."
      answer="A founder's proceeds are the sale price less net borrowings and deal costs, less whatever the liquidation preference takes first. On a US$40.0M sale with US$5.0M of net borrowings, 3% costs and a US$10.0M 1x non-participating preference held by 25% investors, a founder with 40% takes home US$12,693,333. With no preference the figure would be US$13,520,000."
      meta={["7 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="What do I take home from a sale after loans and preferences?">
        <div className="t-fields">
          <NumField label="Sale price" prefix="US$" step={1000000} value={v.price} onChange={set("price")} note="Enterprise value." />
          <NumField label="Net borrowings" prefix="US$" step={250000} value={v.borrowings} onChange={set("borrowings")} note="Loans less cash, repaid at closing." />
          <NumField label="Deal costs" suffix="% of price" step={0.5} value={v.costPct} onChange={set("costPct")} />
          <NumField label="Preferred investment" prefix="US$" step={500000} value={v.invested} onChange={set("invested")} />
          <NumField label="Preference multiple" suffix="x" step={0.5} value={v.prefMultiple} onChange={set("prefMultiple")} />
          <NumField label="Preferred holders' ownership" suffix="%" step={1} value={v.prefPct} onChange={set("prefPct")} note="As converted to ordinary shares." />
          <NumField label="Your ownership" suffix="%" step={1} value={v.founderPct} onChange={set("founderPct")} note="Of all shares, fully diluted." />
        </div>
        <div style={{ marginTop: 18 }}>
          <Chips<Kind>
            label="The preferred shares are"
            value={kind}
            options={[
              { value: "non", label: "Non-participating" },
              { value: "part", label: "Participating" },
            ]}
            onChange={(k) => {
              setTouched(true);
              setKind(k);
            }}
          />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">You take home</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(r.founder)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {pct(r.founderShareOfPrice)} of the {money(v.price)} price, for {pct(v.founderPct, 0)} of the shares. Before tax.
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `${usd(r.equity)} reaches shareholders`,
                    text: `${money(v.price)} less ${usd(Math.min(v.borrowings, v.price))} of net borrowings and ${usd((v.price * v.costPct) / 100)} of deal costs.`,
                  },
                  {
                    title: `Preferred holders take ${usd(r.preferred)}`,
                    text: participating
                      ? `Their ${v.prefMultiple.toFixed(1)}x preference of ${usd(Math.min(prefAmount, r.equity))} first, then ${pct(v.prefPct, 0)} of what is left.`
                      : r.converts
                        ? `${pct(v.prefPct, 0)} of the proceeds is worth more than their ${usd(prefAmount)} preference, so they convert to ordinary shares.`
                        : `Their ${v.prefMultiple.toFixed(1)}x preference is worth more than ${pct(v.prefPct, 0)} of the proceeds, which would be ${usd((r.equity * v.prefPct) / 100)}.`,
                  },
                  {
                    title: cost >= 0.5 ? `The preference costs you ${usd(cost)}` : "The preference costs you nothing at this price",
                    text: `With no preference your ${pct(v.founderPct, 0)} would be worth ${usd(r.noPreference)}.`,
                  },
                  ...(participating || !Number.isFinite(r.convertPrice)
                    ? []
                    : [
                        {
                          title: `Above a price of ${money(r.convertPrice)} the preference stops mattering`,
                          text: "Past that point the preferred holders do better by converting, and every holder is paid by percentage.",
                        },
                      ]),
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Sale price</th>
                      <th className="num">Preferred</th>
                      <th className="num">You</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.steps.map((s) => (
                      <tr key={s.price} className={s.price === v.price ? "is-on" : undefined}>
                        <td>{money(s.price)}</td>
                        <td className="num">{money(s.preferred)}</td>
                        <td className="num">{usd(s.founder)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get these exit proceeds reviewed by a Zenith partner before you agree a price." />
          <IndicativeFine kind="advice">One class of preferred is modelled, and tax, escrows and earn-outs are left out.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A split of a sale price between lenders, preferred investors and ordinary shareholders, shown at four prices so you can see where the preference bites."
        who="Founders and CFOs of investor-backed companies who are weighing an offer, or who want to know what a price means for them before they start a sale."
        notFor="Companies with several rounds on different terms, which need each class modelled in order. It is also not a tax calculation."
      />

      <MethodBlock
        title="How the proceeds are split"
        how={
          <>
            <p>
              The calculator starts with the sale price and takes off net borrowings and deal costs. What is left
              belongs to shareholders.
            </p>
            <p>
              With non-participating preferred it compares the preference with the investors' percentage of the
              proceeds and gives them the larger. If they keep the preference, the ordinary shareholders divide the
              rest in proportion to their holdings. With participating preferred, the investors take the preference
              and then their percentage of the rest.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Proceeds to shareholders = price − net borrowings − price × deal costs"}</span>
            <span className="f">{"Non-participating preferred = larger of (investment × multiple) and (proceeds × preferred %)"}</span>
            <span className="f">{"Founder, preference taken = (proceeds − preference) × founder % ÷ (100% − preferred %)"}</span>
            <span className="f">{"Participating preferred = preference + (proceeds − preference) × preferred %"}</span>
          </>
        }
        example={
          <>
            <p>
              A company is sold for US$40.0M. It has US$5.0M of net borrowings and pays 3% in deal costs, US$1.2M. That
              leaves US$33.8M for shareholders.
            </p>
            <p>
              Investors put in US$10.0M for 25% with a 1x non-participating preference. Converting would give them
              US$8.45M, so they take US$10.0M. The other US$23.8M goes to the holders of the remaining 75%. The
              founder owns 40 of those 75 points and receives US$12,693,333.
            </p>
            <p>
              Had the investors held ordinary shares, the founder's 40% would be US$13,520,000. The preference costs
              the founder US$826,667 at this price. At US$60.0M the investors convert and the founder receives
              US$21,280,000.
            </p>
          </>
        }
        limits={
          <>
            <p>
              Real capitalisation tables have several classes, each with its own preference, ranking and conversion
              terms. Options and warrants are exercised or cashed out at closing, which changes every percentage.
            </p>
            <p>
              Part of the price may be held in escrow or paid later as an earn-out. Tax depends on the seller and the
              country. None of that is modelled here.
            </p>
          </>
        }
      />

      <HowZenithHelps title="M&A at Zenith" to="/investment-banking/transaction-advisory" linkLabel="How M&A at Zenith works">
        <p>
          Zenith advises founders and boards through a sale: valuation, buyer outreach, the terms of the offer, and a
          class-by-class model of who receives what at each price on the table.
        </p>
        <p className="t-mute">
          The same finance team prepares the numbers a buyer's diligence will test.
        </p>
        <p>
          <Link className="t-link" to="/valuation-multiples">
            Next: see what businesses like yours have sold for →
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
        title="Find out what an offer means for each shareholder"
        body="Bring your capitalisation table, your shareholder agreement and the offer. We will show you what each class receives at the prices under discussion."
      />
    </ToolPage>
  );
}
