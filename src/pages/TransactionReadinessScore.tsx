import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import { Input } from "@/components/ui/input";

/* ==========================================================================
   SCORING MODEL — do not change weights without re-verifying the totals.
   Four dimensions, weights sum to exactly 100:
     Financial Model        Q1(12) + Q2(10) + Q5(10) = 32
     Cap Table & Docs       Q3(12) + Q8(10)          = 22
     Metrics & Visibility   Q4(10) + Q7(10) + Q9(8)  = 28
     Readiness Timeline     Q6(8)  + Q10(10)         = 18
                                               TOTAL = 100
   Each option carries its absolute point value.
   ========================================================================== */

type DimensionKey = "model" | "captable" | "metrics" | "timeline";

const DIMENSIONS: Record<DimensionKey, { name: string; max: number }> = {
  model: { name: "Financial Model", max: 32 },
  captable: { name: "Cap Table & Docs", max: 22 },
  metrics: { name: "Metrics & Visibility", max: 28 },
  timeline: { name: "Readiness Timeline", max: 18 },
};

interface Question {
  dim: DimensionKey;
  text: string;
  options: { label: string; pts: number }[];
}

const QUESTIONS: Question[] = [
  {
    dim: "model",
    text: "Do you have a three-statement financial model (P&L, balance sheet, cash flow) that updates monthly?",
    options: [
      { label: "Yes — fully integrated three-statement model, updated monthly", pts: 12 },
      { label: "P&L and cash flow updated monthly, but no integrated balance sheet", pts: 8 },
      { label: "A model exists, but it's stale or P&L-only", pts: 4 },
      { label: "No real financial model", pts: 0 },
    ],
  },
  {
    dim: "model",
    text: "When did an external party (auditor, reviewer, transaction advisor) last review your financials?",
    options: [
      { label: "Audit or formal review within the last 12 months", pts: 10 },
      { label: "External accountant compiles our books, but no formal review", pts: 6 },
      { label: "More than two years ago", pts: 3 },
      { label: "Never", pts: 0 },
    ],
  },
  {
    dim: "captable",
    text: "How clean is your cap table?",
    options: [
      { label: "Fully documented — every grant, SAFE, and conversion papered and reconciled", pts: 12 },
      { label: "Mostly documented — a few items need cleanup", pts: 8 },
      { label: "The option pool is informal — promises made, paperwork pending", pts: 4 },
      { label: "Honestly, it's messy", pts: 0 },
    ],
  },
  {
    dim: "metrics",
    text: "Could you produce revenue by customer — with cohort and concentration analysis — in under a day?",
    options: [
      { label: "Yes — it's a standard report we already run", pts: 10 },
      { label: "It would take a few days of pulling data together", pts: 6 },
      { label: "A week or more — we'd be rebuilding it manually", pts: 3 },
      { label: "We couldn't produce it reliably", pts: 0 },
    ],
  },
  {
    dim: "model",
    text: "Is your revenue recognition documented and applied consistently — including milestone, licensing, or grant revenue?",
    options: [
      { label: "Yes — written policy, applied consistently across all revenue types", pts: 10 },
      { label: "Consistent in practice, but nothing is written down", pts: 6 },
      { label: "It varies by contract — we handle each one ad hoc", pts: 3 },
      { label: "Not sure how we recognize revenue", pts: 0 },
    ],
  },
  {
    dim: "timeline",
    text: "How far out is your next transaction event (raise, debt facility, or exit)?",
    options: [
      { label: "12–24 months out — we're preparing early", pts: 8 },
      { label: "6–12 months out", pts: 5 },
      { label: "No concrete plans yet", pts: 3 },
      { label: "We're raising or selling right now", pts: 2 },
    ],
  },
  {
    dim: "metrics",
    text: "Do you know your burn rate and runway — to the week?",
    options: [
      { label: "Yes — tracked to the week, updated at least monthly", pts: 10 },
      { label: "To the month, roughly", pts: 6 },
      { label: "We have a rough idea", pts: 3 },
      { label: "We don't actively track it", pts: 0 },
    ],
  },
  {
    dim: "captable",
    text: "Are your key contracts — customers, licensing, employment, IP assignments — centralized and fully signed?",
    options: [
      { label: "All centralized, signed, and indexed in one place", pts: 10 },
      { label: "Mostly centralized — a few missing signatures or versions", pts: 6 },
      { label: "Scattered across inboxes and drives", pts: 3 },
      { label: "Some key agreements were never formally papered", pts: 0 },
    ],
  },
  {
    dim: "metrics",
    text: "Do you track unit economics — CAC, LTV, contribution margin — monthly?",
    options: [
      { label: "Yes — defined, documented, and reviewed monthly", pts: 8 },
      { label: "Quarterly, or when someone asks", pts: 5 },
      { label: "We calculated them once for a pitch deck", pts: 2 },
      { label: "We don't track them", pts: 0 },
    ],
  },
  {
    dim: "timeline",
    text: "If a buyer or investor asked for a full data room tomorrow, how long would it take to assemble?",
    options: [
      { label: "Under 48 hours — most of it already exists", pts: 10 },
      { label: "About two weeks", pts: 6 },
      { label: "A month or more", pts: 3 },
      { label: "Honestly, no idea", pts: 0 },
    ],
  },
];

const TIERS = [
  {
    min: 0,
    max: 40,
    tone: "text-destructive border-destructive/50",
    label: "Not transaction-ready",
    sub: "In institutional diligence today, your numbers would stall the process — and hand the other side of the table the leverage.",
  },
  {
    min: 41,
    max: 70,
    tone: "text-amber-600 border-amber-600/50",
    label: "Gaps that will cost you terms",
    sub: "You'd survive diligence, but the gaps below are exactly where investors negotiate price and buyers extend timelines.",
  },
  {
    min: 71,
    max: 100,
    tone: "text-green-700 border-green-700/50",
    label: "Close — an audit would sharpen the edges",
    sub: "You're in better shape than most. The remaining gaps are fixable fast — and worth fixing before you're across the table.",
  },
];

const COST_LINES: Record<DimensionKey, { lead: string; text: string }> = {
  model: {
    lead: "Financial Model:",
    text: "a model that can't survive diligence adds 4–6 weeks to any process — and invites investors to rebuild your numbers on their assumptions, not yours.",
  },
  captable: {
    lead: "Cap Table & Docs:",
    text: "cap table surprises and unpapered agreements are the most common reason term sheets get repriced after signing. Buyers discount what they can't verify.",
  },
  metrics: {
    lead: "Metrics & Visibility:",
    text: "if you can't produce revenue by customer and unit economics on demand, investors assume concentration risk and price it in — often 10–20% off the valuation.",
  },
  timeline: {
    lead: "Readiness Timeline:",
    text: "founders who start diligence prep 12+ months before the event close 30–40% faster and on better terms. Scrambling after a term sheet arrives is where deals die.",
  },
};

const CLEAN_LINE =
  "No major exposure across the four dimensions — the audit at this stage is about sharpening terms, not fixing gaps.";

function tierFor(score: number) {
  return TIERS.find((t) => score >= t.min && score <= t.max) ?? TIERS[0];
}

function computeScores(answers: (number | null)[]) {
  let total = 0;
  const dims: Record<DimensionKey, number> = { model: 0, captable: 0, metrics: 0, timeline: 0 };
  QUESTIONS.forEach((q, qi) => {
    const ai = answers[qi];
    const pts = ai === null || ai === undefined ? 0 : q.options[ai].pts;
    total += pts;
    dims[q.dim] += pts;
  });
  return { total, dims };
}

type Screen = "intro" | "quiz" | "result";

export default function TransactionReadinessScore() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => new Array<number | null>(QUESTIONS.length).fill(null)
  );
  const [unlocked, setUnlocked] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState(false);
  const [copied, setCopied] = useState(false);

  const { total: finalScore, dims: finalDims } = computeScores(answers);
  const tier = tierFor(finalScore);

  const start = () => {
    setAnswers(new Array<number | null>(QUESTIONS.length).fill(null));
    setCurrent(0);
    setUnlocked(false);
    setEmail("");
    setEmailError(false);
    setScreen("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectOption = (i: number) => {
    const next = [...answers];
    next[current] = i;
    setAnswers(next);
    setTimeout(() => {
      if (current < QUESTIONS.length - 1) {
        setCurrent((c) => c + 1);
      } else {
        setScreen("result");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 220);
  };

  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
    if (!valid) {
      setEmailError(true);
      return;
    }
    setEmailError(false);

    /* ======================================================================
       TODO (wire-up): send this lead to Supabase / ESP.
       The Supabase client is available (import { supabase } from
       "@/integrations/supabase/client") but no leads/contacts table exists
       yet — only blog_posts. Once a `trs_leads` table (or ESP webhook) is
       created, replace the `void payload` below with e.g.:

         await supabase.from("trs_leads").insert(payload);

       The per-dimension scores are strong segmentation data — low cap-table
       scores should get the cap-table follow-up sequence.
       ====================================================================== */
    const payload = {
      email: trimmed,
      score: finalScore,
      tier: tier.label,
      dimensions: finalDims,
      source: "transaction-readiness-score",
      ts: new Date().toISOString(),
    };
    void payload; // placeholder — remove once the insert above is wired

    setUnlocked(true);
  };

  const shareText = `We scored ${finalScore}/100 on transaction readiness. Get your score: https://zenithglobal.io/transaction-readiness-score`;

  const copyShare = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = shareText;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        /* noop */
      }
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  // Cost lines: lowest 2 dimensions always; a 3rd only if it also scores below 70%.
  const ranked = (Object.keys(DIMENSIONS) as DimensionKey[])
    .map((k) => ({ key: k, pct: Math.round((finalDims[k] / DIMENSIONS[k].max) * 100) }))
    .sort((a, b) => a.pct - b.pct);
  let picked = ranked.filter((d) => d.pct < 100).slice(0, 3);
  if (picked.length > 2 && picked[2].pct >= 70) picked = picked.slice(0, 2);

  const progressPct = Math.round((current / QUESTIONS.length) * 100);
  const q = QUESTIONS[current];

  return (
    <Layout>
      <Helmet>
        <title>Transaction Readiness Score | Zenith</title>
        <meta
          name="description"
          content="Score your company's transaction readiness in 3 minutes. 10 questions, scored out of 100 — the same dimensions institutional investors check in due diligence."
        />
      </Helmet>

      {/* ============ INTRO ============ */}
      {screen === "intro" && (
        <>
          <section className="pt-10 pb-8 md:pt-14 md:pb-12">
            <div className="container-narrow">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <SectionLabel>Free self-assessment · 3 minutes</SectionLabel>
                <h1 className="heading-xl">
                  What's your{" "}
                  <span className="italic-emphasis text-foreground/60">
                    Transaction Readiness Score?
                  </span>
                </h1>
                <p className="body-lg text-foreground/80 mt-6 max-w-2xl">
                  Ten questions. Scored out of 100. The same dimensions institutional investors
                  and acquirers check in due diligence — before you find out the expensive way.
                </p>
                <p className="body-md text-muted-foreground mt-4 max-w-2xl">
                  Built for growth-stage founders preparing for an equity raise, debt facility,
                  or exit. No signup required to start.
                </p>
                <div className="mt-8">
                  <Button variant="zenith-filled" size="lg" onClick={start}>
                    Start the assessment →
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Static SEO content — what the score measures */}
          <section className="py-12 md:py-16 border-t border-border">
            <div className="container-narrow">
              <SectionLabel>What It Measures</SectionLabel>
              <h2 className="heading-lg mt-2">The four dimensions of transaction readiness</h2>
              <div className="mt-8 grid md:grid-cols-2 gap-6">
                <div className="zenith-card">
                  <h3 className="font-serif text-lg md:text-xl font-medium mb-2">
                    Financial Model (32 points)
                  </h3>
                  <p className="text-muted-foreground text-base leading-relaxed">
                    Whether a three-statement model exists, updates monthly, has been externally
                    reviewed, and applies revenue recognition consistently — the foundation every
                    diligence process tests first.
                  </p>
                </div>
                <div className="zenith-card">
                  <h3 className="font-serif text-lg md:text-xl font-medium mb-2">
                    Metrics & Visibility (28 points)
                  </h3>
                  <p className="text-muted-foreground text-base leading-relaxed">
                    Revenue by customer with cohorts and concentration, burn and runway tracked to
                    the week, and unit economics reviewed monthly — the numbers investors rebuild
                    from raw data.
                  </p>
                </div>
                <div className="zenith-card">
                  <h3 className="font-serif text-lg md:text-xl font-medium mb-2">
                    Cap Table & Docs (22 points)
                  </h3>
                  <p className="text-muted-foreground text-base leading-relaxed">
                    A fully papered cap table and centralized, signed key contracts — the most
                    common reason term sheets get repriced after signing.
                  </p>
                </div>
                <div className="zenith-card">
                  <h3 className="font-serif text-lg md:text-xl font-medium mb-2">
                    Readiness Timeline (18 points)
                  </h3>
                  <p className="text-muted-foreground text-base leading-relaxed">
                    How far out your next capital event sits and how fast you could assemble a
                    full data room — preparation lead time is where terms are actually won.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ============ QUIZ ============ */}
      {screen === "quiz" && (
        <section className="pt-10 pb-16 md:pt-14 md:pb-24">
          <div className="container-narrow max-w-2xl">
            <div className="flex justify-between items-center mb-3">
              <span className="body-sm uppercase tracking-[0.14em] text-muted-foreground">
                Question {current + 1} of {QUESTIONS.length}
              </span>
              <span className="body-sm uppercase tracking-[0.14em] text-muted-foreground">
                {progressPct}%
              </span>
            </div>
            <div className="h-1 bg-muted rounded-full overflow-hidden mb-10">
              <div
                className="h-full bg-foreground rounded-full transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <motion.div
              key={current}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <p className="body-sm uppercase tracking-[0.16em] text-muted-foreground mb-4">
                {DIMENSIONS[q.dim].name}
              </p>
              <h2 className="heading-md mb-8">{q.text}</h2>
              <div className="flex flex-col gap-3">
                {q.options.map((opt, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => selectOption(i)}
                    className={`text-left text-base leading-relaxed border rounded-sm px-5 py-4 transition-all duration-200 ${
                      answers[current] === i
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background text-foreground/80 hover:border-foreground/60 hover:text-foreground"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </motion.div>

            <div className="mt-8">
              {current > 0 && (
                <Button
                  variant="zenith-ghost"
                  size="sm"
                  onClick={() => setCurrent((c) => c - 1)}
                >
                  ← Back
                </Button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ============ RESULT ============ */}
      {screen === "result" && (
        <section className="pt-10 pb-16 md:pt-14 md:pb-24">
          <div className="container-narrow max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <p className="body-sm uppercase tracking-[0.18em] text-muted-foreground mb-2">
                Your Transaction Readiness Score
              </p>
              <p className="font-serif text-7xl md:text-8xl font-medium tracking-tight">
                {finalScore}
                <span className="text-2xl md:text-3xl text-muted-foreground font-normal">
                  {" "}
                  / 100
                </span>
              </p>
              <span
                className={`inline-block mt-5 px-5 py-2 rounded-full border text-sm font-semibold tracking-wide ${tier.tone}`}
              >
                {tier.label}
              </span>
              <p className="body-md text-foreground/80 mt-4 max-w-lg mx-auto">{tier.sub}</p>
            </motion.div>

            {/* Email gate */}
            {!unlocked && (
              <div className="zenith-card mt-10">
                <h3 className="font-serif text-xl font-medium mb-2">See your full breakdown</h3>
                <p className="body-sm text-muted-foreground mb-5">
                  Enter your work email to unlock your per-dimension analysis — where you'd get
                  flagged in diligence, and what it costs you in a deal.
                </p>
                <form className="flex flex-col sm:flex-row gap-3" onSubmit={handleGateSubmit} noValidate>
                  <Input
                    type="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit" variant="zenith-filled">
                    Unlock breakdown
                  </Button>
                </form>
                {emailError && (
                  <p className="text-destructive text-sm mt-3">Please enter a valid work email.</p>
                )}
                <p className="text-muted-foreground/70 text-xs mt-4">
                  No spam. We'll send your score and one follow-up. That's it.
                </p>
              </div>
            )}

            {/* Gated content */}
            {unlocked && (
              <div>
                <div className="mt-12">
                  <p className="body-sm uppercase tracking-[0.18em] text-muted-foreground border-b border-border pb-3 mb-6">
                    Breakdown by dimension
                  </p>
                  {(Object.keys(DIMENSIONS) as DimensionKey[]).map((k) => {
                    const got = finalDims[k];
                    const max = DIMENSIONS[k].max;
                    const pct = Math.round((got / max) * 100);
                    const barColor =
                      pct < 45 ? "bg-destructive" : pct < 75 ? "bg-amber-500" : "bg-green-600";
                    return (
                      <div key={k} className="mb-6">
                        <div className="flex justify-between items-baseline mb-2">
                          <span className="text-base font-semibold">{DIMENSIONS[k].name}</span>
                          <span className="text-sm text-muted-foreground tabular-nums">
                            {got} / {max}
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-700 ${barColor}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-12">
                  <p className="body-sm uppercase tracking-[0.18em] text-muted-foreground border-b border-border pb-3 mb-6">
                    What this costs you in a deal
                  </p>
                  {picked.length === 0 ? (
                    <div className="zenith-card border-l-4 border-l-green-600 mb-4">
                      <p className="text-base text-foreground/80 leading-relaxed">✓ {CLEAN_LINE}</p>
                    </div>
                  ) : (
                    picked.map((d) => (
                      <div key={d.key} className="zenith-card border-l-4 border-l-foreground mb-4">
                        <p className="text-base text-foreground/80 leading-relaxed">
                          <strong className="text-foreground">{COST_LINES[d.key].lead}</strong>{" "}
                          {COST_LINES[d.key].text}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                {/* CTA */}
                <div className="mt-14 text-center border border-border rounded-sm p-8 md:p-10 bg-muted/20">
                  <h3 className="heading-md mb-3">Fix it before an investor finds it.</h3>
                  <p className="body-md text-muted-foreground max-w-md mx-auto mb-7">
                    Book a free 20-minute Transaction Readiness Audit. You'll leave with the top 3
                    vulnerabilities that would flag in institutional diligence — specific to your
                    numbers. No pitch, no deck. Just the findings.
                  </p>
                  <Button variant="zenith-filled" size="lg" asChild>
                    <a
                      href="https://calendly.com/hemlani-lavine"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Book the free audit →
                    </a>
                  </Button>
                  <p className="text-muted-foreground/70 text-xs mt-4">
                    5 audits per week. Zenith — transaction advisory for growth-stage companies.
                  </p>
                </div>

                {/* Share */}
                <div className="mt-10 border border-dashed border-border rounded-sm px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <p className="body-sm text-foreground/80 italic">
                    "We scored {finalScore}/100 on transaction readiness."
                  </p>
                  <Button variant="zenith-ghost" size="sm" onClick={copyShare}>
                    {copied ? "Copied" : "Copy"}
                  </Button>
                </div>

                <div className="mt-9 text-center">
                  <Button variant="zenith-ghost" size="sm" onClick={start}>
                    Retake the assessment
                  </Button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </Layout>
  );
}
