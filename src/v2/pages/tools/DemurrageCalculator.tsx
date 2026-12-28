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
  useCompleted,
  type ToolFaq,
} from "@/v2/components/toolkit";
import { laytimeDemurrage } from "@/v2/lib/toolMath";

export const TOOL_PATH = "/demurrage-calculator";
const SLUG = "demurrage-calculator";
const NAME = "Laytime and Demurrage Calculator";

/* Figures: user input only. The meanings of laytime, demurrage and despatch, and the rule that laytime exceptions do not
   apply to demurrage unless the charter party says so, are from BIMCO's Laytime Definitions for Charter Parties 2013 (SOURCES).
   Maths (all in the browser, laytimeDemurrage in toolMath.ts):
     laytime allowed (hours) = cargo / rate per day x 24
     time counted = hours from start of laytime to completion − excepted hours
     demurrage = hours over / 24 x daily rate; despatch = hours saved / 24 x daily rate x despatch share */

const SOURCES = [
  { label: "BIMCO, Laytime Definitions for Charter Parties 2013 (text at Trans-Lex)", url: "https://www.trans-lex.org/803720/", year: "2013" },
];

const days = (h: number) => `${(h / 24).toFixed(2)} days`;

const FAQ: ToolFaq[] = [
  {
    question: "How is demurrage calculated?",
    answer:
      "Take the time counted against laytime, deduct the laytime allowed, and multiply the excess by the daily demurrage rate. This calculator charges part of a day pro rata. On the example, 168 hours counted against 120 allowed is 48 hours over, which is 2.00 days and US$40,000 at US$20,000 a day.",
  },
  {
    question: "What is laytime?",
    answer:
      "BIMCO's Laytime Definitions for Charter Parties 2013 define it as the period agreed between the parties during which the owner makes and keeps the vessel available for loading or discharging without payment additional to the freight. Here it is 50,000 tonnes at 10,000 tonnes a day, which is 5 days.",
  },
  {
    question: "What is despatch?",
    answer:
      "The BIMCO definitions describe despatch as an agreed amount payable by the owner if the vessel completes loading or discharging before the laytime has expired. The rate is set in the charter party. The example uses half the demurrage rate, US$10,000 a day.",
  },
  {
    question: "Do weekends and bad weather count as laytime?",
    answer:
      "It depends on the charter party. Enter the hours your charter party excludes as excepted time. On the example, 18 excepted hours cut the time counted from 186 hours to 168, which lowers the demurrage from US$55,000 to US$40,000.",
  },
  {
    question: "Do laytime exceptions still apply once a vessel is on demurrage?",
    answer:
      "Under the BIMCO definitions, demurrage is not subject to exceptions which apply to laytime unless the charter party specifically says so. Count excepted hours only up to the point laytime runs out, unless your charter party states otherwise.",
  },
];

export default function DemurrageCalculator() {
  // Example figures are shown on load so the page reads as a worked example; the visitor replaces them.
  const [v, setV] = useState({ cargo: 50000, ratePerDay: 10000, elapsedHours: 186, exceptedHours: 18, demRate: 20000, despatchPct: 50 });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (n: number) => {
    setTouched(true);
    setV((p) => ({ ...p, [k]: n }));
  };
  const r = laytimeDemurrage(v);
  const problem =
    v.cargo <= 0
      ? "Enter the cargo quantity in tonnes."
      : v.ratePerDay <= 0
        ? "Enter the loading or discharging rate in tonnes a day."
        : v.elapsedHours <= 0
          ? "Enter the hours from the start of laytime to completion."
          : v.exceptedHours > v.elapsedHours
            ? "Excepted time cannot be more than the time elapsed."
            : null;
  useCompleted(SLUG, touched && !problem);
  const onDem = r.overHours > 0;

  return (
    <ToolPage
      path={TOOL_PATH}
      title="Laytime and Demurrage Calculator for Voyage Charters | Zenith"
      description="Work out laytime allowed, time counted, and the demurrage or despatch due on a voyage charter from the cargo, the loading rate, the time used and the daily rate."
      eyebrow="Free tool / Maritime"
      h1="Laytime and demurrage calculator for charterers"
      intro="Enter the cargo, the loading or discharging rate, the time used, any excepted time and the demurrage rate. The calculator returns laytime allowed, time on demurrage or time saved, and the amount due."
      answer="Demurrage is the time used beyond the laytime allowed, times the daily rate. A 50,000-tonne cargo at 10,000 tonnes a day has 5 days of laytime, or 120 hours. If loading takes 186 hours and 18 are excepted, 168 hours count. That is 48 hours over, or 2.00 days. At US$20,000 a day the demurrage is US$40,000."
      meta={["6 inputs", "Runs in your browser", "Nothing stored", "No sign-up"]}
    >
      <Block narrow tone="panel" label="The calculator" title="How much demurrage is due on this voyage?">
        <div className="t-fields">
          <NumField label="Cargo" suffix="tonnes" step={1000} value={v.cargo} onChange={set("cargo")} />
          <NumField label="Loading or discharging rate" suffix="tonnes a day" step={500} value={v.ratePerDay} onChange={set("ratePerDay")} note="From the charter party. Cargo divided by this rate is the laytime allowed." />
          <NumField label="Time elapsed" suffix="hours" step={1} value={v.elapsedHours} onChange={set("elapsedHours")} note="From the start of laytime to completion of cargo work." />
          <NumField label="Excepted time before laytime ran out" suffix="hours" step={1} value={v.exceptedHours} onChange={set("exceptedHours")} note="Hours your charter party excludes. Leave out any that fell after laytime ran out, unless your charter party applies exceptions on demurrage." />
          <NumField label="Demurrage rate" prefix="US$" suffix="a day" step={500} value={v.demRate} onChange={set("demRate")} />
          <NumField label="Despatch rate" suffix="% of demurrage" step={5} value={v.despatchPct} onChange={set("despatchPct")} note="Enter 0 if the charter party pays no despatch." />
        </div>
        <ExampleNote touched={touched} />

        <div id="result" className="t-result" style={{ marginTop: 48 }} data-event="tool_completed" data-tool={SLUG}>
          <p className="t-label">{problem ? "Demurrage or despatch" : onDem ? "Demurrage due to the owner" : r.savedHours > 0 ? (r.despatchRate > 0 ? "Despatch due to the charterer" : "Despatch") : "Demurrage or despatch"}</p>
          {problem ? (
            <p className="t-mute" style={{ marginTop: 12 }}>{problem}</p>
          ) : (
            <>
              <BigFigure>{usd(onDem ? r.demurrage : r.despatch)}</BigFigure>
              <p className="t-mute" style={{ marginTop: 10 }}>
                {onDem
                  ? `${days(r.overHours)} on demurrage at ${usd(v.demRate)} a day.`
                  : r.savedHours > 0
                    ? r.despatchRate > 0
                      ? `${days(r.savedHours)} saved at ${usd(r.despatchRate)} a day.`
                      : `${days(r.savedHours)} saved. No despatch is payable at the rate entered.`
                    : "Cargo work finished exactly when laytime ran out."}
              </p>
              <p style={{ marginTop: 14 }}>
                <strong>Indicative only, not advice.</strong>
              </p>
              <ResultRows
                rows={[
                  {
                    title: `Laytime allowed is ${days(r.allowedHours)}`,
                    text: `${v.cargo.toLocaleString("en-US")} tonnes at ${v.ratePerDay.toLocaleString("en-US")} tonnes a day, which is ${Math.round(r.allowedHours * 10) / 10} hours.`,
                  },
                  {
                    title: `Time counted is ${days(r.usedHours)}`,
                    text: `${v.elapsedHours} hours elapsed less ${v.exceptedHours} excepted hours leaves ${Math.round(r.usedHours * 10) / 10} hours. This takes every excepted hour as falling before laytime ran out.`,
                  },
                  onDem
                    ? {
                        title: `Demurrage is ${usd2(r.perTonne)} a tonne of cargo`,
                        text: `${usd(r.demurrage)} across ${v.cargo.toLocaleString("en-US")} tonnes. With no excepted time it would be ${usd(r.demurrageNoExceptions)}.`,
                      }
                    : {
                        title: `Despatch is ${usd2(-r.perTonne)} a tonne of cargo`,
                        text: `${usd(r.despatch)} across ${v.cargo.toLocaleString("en-US")} tonnes, at ${v.despatchPct}% of the demurrage rate.`,
                      },
                  {
                    title: `Each further hour of delay costs ${usd2(r.perHour)}`,
                    text: `The daily rate of ${usd(v.demRate)} divided by 24. It applies once laytime has run out.`,
                  },
                ]}
              />
              <div className="t-table-wrap" style={{ marginTop: 32 }}>
                <table className="t-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th className="num">Hours</th>
                      <th className="num">Days</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Time elapsed</td>
                      <td className="num">{v.elapsedHours.toFixed(1)}</td>
                      <td className="num">{(v.elapsedHours / 24).toFixed(2)}</td>
                    </tr>
                    <tr>
                      <td>Excepted time</td>
                      <td className="num">({v.exceptedHours.toFixed(1)})</td>
                      <td className="num">({(v.exceptedHours / 24).toFixed(2)})</td>
                    </tr>
                    <tr>
                      <td>Time counted</td>
                      <td className="num">{r.usedHours.toFixed(1)}</td>
                      <td className="num">{r.usedDays.toFixed(2)}</td>
                    </tr>
                    <tr>
                      <td>Laytime allowed</td>
                      <td className="num">{r.allowedHours.toFixed(1)}</td>
                      <td className="num">{r.allowedDays.toFixed(2)}</td>
                    </tr>
                    <tr className="total">
                      <td>{onDem ? "On demurrage" : "Time saved"}</td>
                      <td className="num">{(onDem ? r.overHours : r.savedHours).toFixed(1)}</td>
                      <td className="num">{(onDem ? r.overDays : r.savedDays).toFixed(2)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          <BookStep slug={SLUG} line="Get this demurrage cost and the cargo's financing reviewed by a Zenith partner before you fix the next voyage." />
          <IndicativeFine kind="advice">The charter party decides when laytime starts, what is excepted and how despatch is counted. This is one port call on your own time figures.</IndicativeFine>
        </div>
      </Block>

      <AboutCards
        what="A laytime calculation for one port call on a voyage charter: time allowed, time counted, and the demurrage or despatch that results."
        who="Charterers, traders and shipowners checking a demurrage claim or a laytime statement, and finance teams setting aside cash for one."
        notFor="Container demurrage and detention, which are charged per container on a different basis. It is not a substitute for a laytime statement prepared from the statement of facts."
      />

      <MethodBlock
        title="How laytime and demurrage are worked out"
        how={
          <>
            <p>
              Laytime allowed is the cargo divided by the loading or discharging rate in the charter party. Time
              counted is the hours from the start of laytime to completion, less the hours the charter party
              excludes.
            </p>
            <p>
              If time counted is more than laytime allowed, the excess is charged at the demurrage rate. If it is
              less, the time saved is paid at the despatch rate.
            </p>
          </>
        }
        formula={
          <>
            <span className="f">{"Laytime allowed = cargo ÷ rate per day"}</span>
            <span className="f">{"Time counted = time elapsed − excepted time"}</span>
            <span className="f">{"Demurrage = (time counted − laytime allowed) × daily rate"}</span>
            <span className="f">{"Despatch = (laytime allowed − time counted) × despatch rate"}</span>
          </>
        }
        example={
          <>
            <p>
              A charterer loads 50,000 tonnes under a charter party that allows 10,000 tonnes a day. Laytime is 5
              days, 120 hours.
            </p>
            <p>
              Cargo work finishes 186 hours after laytime started. Rain stopped loading for 18 hours before laytime
              ran out, and the charter party excludes that time. Time counted is 168 hours, which is 7 days.
            </p>
            <p>
              The vessel is on demurrage for 48 hours, 2.00 days. At US$20,000 a day the charterer owes US$40,000,
              or US$0.80 a tonne of cargo. Had loading finished in 96 counted hours, the owner would owe one day of
              despatch at half the rate, US$10,000.
            </p>
          </>
        }
        limits={
          <>
            <p>
              The calculator takes one rate and one port call. A charter party may set separate laytime for loading
              and discharging, or let the two be added together, and each case needs its own run.
            </p>
            <p>
              When laytime starts depends on the notice of readiness and the terms around it. The calculator starts
              from the hour you choose and does not check that against the charter party. Despatch here is
              worked out on laytime saved, and a charter party may count the time saved on another basis.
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
        note="The meanings of laytime, demurrage and despatch are from the BIMCO definitions above. Every figure on the page is a user input."
      />

      <ToolCTA
        toolName={NAME}
        slug={SLUG}
        bookUrl={BOOK_URL}
        title="Find out which lenders would fund your cargoes"
        body="Bring your last six cargoes with the days each took and any demurrage paid. We will tell you which lenders fund trades like yours and on what terms."
      />
    </ToolPage>
  );
}
