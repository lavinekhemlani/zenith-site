import { Section, SectionHead, DataTable, MonoLink, PullQuote } from "@/v2/components/kit";
import { PageHero, V2Page, FaqList, CTASection } from "@/v2/components/pagekit";
import { IMG } from "@/v2/pages/homes/parts";
import type { FAQ } from "@/v2/data/types";

const plans = [
  {
    name: "Growth",
    price: "$6,000",
    period: "/month",
    tagline: "Early to mid-stage companies",
    description: "Scale with confidence and investor-ready financials.",
    features: [
      "Monthly financial close (P&L, Balance Sheet, Cash Flow)",
      "Midas Dashboard access with real-time insights",
      "Weekly strategy calls with your CFO",
      "Industry-specific CFO match",
      "Dedicated Associate support (10hrs/week)",
      "13-week rolling cash flow forecast",
      "Quarterly board reports & deck preparation",
      "KPI tracking dashboard (MRR, CAC, LTV, Burn)",
      "Budget vs actuals tracking",
      "Revenue recognition & deferred revenue",
      "Multi-entity consolidation",
      "Slack channel access for quick questions",
      "Cap table management assistance",
      "Investor update templates & support",
    ],
    featured: true,
    cta: "Get started",
  },
  {
    name: "Strategic",
    price: "$10,000",
    period: "/month",
    tagline: "Scaling companies",
    description: "Full finance function for companies ready to dominate.",
    features: [
      "Everything in Growth, plus:",
      "Dedicated Associate support (20hrs/week)",
      "Unlimited Slack/email access",
      "Daily/weekly strategy calls with dedicated CFO",
      "Advanced scenario modeling & sensitivity analysis",
      "Board meeting attendance & preparation",
      "Full investor relations management",
      "Custom financial dashboards & reporting",
      "FP&A function buildout",
      "Hiring support for finance team",
      "Treasury management & cash optimization",
      "Audit preparation & support",
      "SOC 2 / compliance financial support",
      "Exit planning & preparation",
    ],
    featured: false,
    cta: "Go strategic",
  },
  {
    name: "Custom",
    price: "Custom",
    period: "",
    tagline: "Project-based & specialised",
    description: "Tailored mandates for specific needs and milestones.",
    features: [
      "One-time bookkeeping cleanup",
      "Fundraising support (data room, deck, due diligence)",
      "M&A due diligence support (buy-side or sell-side)",
      "409A Valuation",
      "Audit preparation & support",
      "Pre-IPO financial readiness",
      "Custom financial model development",
      "Board meeting preparation",
      "Investor relations projects",
      "Carve-out & spin-off support",
    ],
    featured: false,
    cta: "Contact us",
  },
];

const benefits = [
  {
    label: "01",
    title: "Get started in 48 hours",
    description: "Fast onboarding means you'll have clarity on your finances within days, not months.",
  },
  {
    label: "02",
    title: "No long-term contracts",
    description: "Month-to-month billing. We earn your business every month, not lock you in.",
  },
  {
    label: "03",
    title: "Dedicated CFO match",
    description: "Work with a CFO who understands your industry and has done this before.",
  },
  {
    label: "04",
    title: "Save 70% vs full-time",
    description: "Senior CFO expertise at a fraction of the cost of a full-time hire.",
  },
];

const comparisonRows: string[][] = [
  ["Monthly cost", "$5K–$10K", "$25K–$50K", "$3K–$15K"],
  ["Industry expertise", "Yes", "Varies", "Rarely"],
  ["Fundraising support", "Yes", "Sometimes", "Extra cost"],
  ["Investor network", "Yes", "—", "—"],
  ["M&A experience", "Yes", "Varies", "Rarely"],
  ["Onboarding time", "48 hours", "3–6 months", "2–4 weeks"],
  ["Flexibility", "Month-to-month", "Salary commitment", "Varies"],
];

const testimonials = [
  {
    quote:
      "Zenith helped us raise our Series A in record time. Their financial models impressed every investor we met.",
    author: "Sarah Chen",
    role: "CEO, CloudSync",
    stat: "$8M raised",
  },
  {
    quote:
      "The Growth tier is perfect for us. We get strategic CFO guidance without the overhead of a full-time hire.",
    author: "Marcus Johnson",
    role: "Founder, TechVenture",
    stat: "70% cost savings",
  },
  {
    quote:
      "Their industry expertise in SaaS made all the difference. They understood our metrics from day one.",
    author: "Emily Zhang",
    role: "CEO, TechFlow",
    stat: "3x ARR growth",
  },
];

const faqs: FAQ[] = [
  {
    question: "What's included in your monthly service?",
    answer:
      "Each tier includes different levels of financial support, from basic bookkeeping and reporting to comprehensive CFO services including fundraising support, M&A guidance, and strategic planning. All tiers include access to our Midas Dashboard for real-time financial insights.",
  },
  {
    question: "Do you require long-term contracts?",
    answer:
      "No, we operate on a month-to-month basis. We believe in earning your business every month, not locking you into long-term commitments. You can upgrade, downgrade, or cancel at any time.",
  },
  {
    question: "How quickly can we get started?",
    answer:
      "Most clients are onboarded within 24-48 hours. We'll schedule an initial call, gather the necessary access to your financial systems, and begin delivering value immediately.",
  },
  {
    question: "What if we need more or less support as we grow?",
    answer:
      "Our tiers are designed to scale with you. You can upgrade or downgrade at any time as your needs change. Many clients start with Growth and move to Strategic as they prepare for fundraising.",
  },
  {
    question: "Do you work with pre-revenue companies?",
    answer:
      "Yes. We work with companies at all stages. Pre-revenue companies often benefit most from the Growth tier to establish strong financial foundations and prepare for future fundraising.",
  },
  {
    question: "How is this different from hiring a full-time CFO?",
    answer:
      "You get senior CFO expertise at 70-90% lower cost, with the added benefit of our team's collective experience across 100+ companies. Plus, you're not limited to one person's expertise — you get access to our entire network.",
  },
];

const stats: [string, string][] = [
  ["70%", "Cost saving vs full-time"],
  ["48 hrs", "Time to onboard"],
  ["100+", "Companies served"],
];

export default function Pricing() {
  return (
    <V2Page
      title="Pricing | Zenith fractional CFO engagements"
      description="Transparent monthly pricing for Zenith fractional CFO mandates. Growth at $6,000/month, Strategic at $10,000/month, and project-based custom engagements."
    >
      <PageHero
        eyebrow="Engagement terms"
        title="CFO expertise, priced like a mandate."
        mark="priced like a mandate"
        lede="Transparent fees. No hidden costs. Senior financial leadership at a fraction of the cost of a full-time hire."
        image={IMG.desk}
        crumbs={[{ to: "/", label: "Zenith" }]}
      />

      {/* stat rail */}
      <section style={{ borderBottom: "1px solid var(--line)" }}>
        <div
          className="container"
          style={{
            display: "grid",
            gap: 28,
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            padding: "32px 0",
          }}
        >
          {stats.map(([value, label]) => (
            <div key={label}>
              <p
                className="num"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 40,
                  fontWeight: 800,
                  letterSpacing: "-0.035em",
                  margin: 0,
                }}
              >
                {value}
              </p>
              <p className="mono" style={{ margin: "6px 0 0" }}>
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* plans */}
      <Section>
        <SectionHead
          title="Three ways to engage"
          support="Month-to-month. Upgrade, downgrade, or step into a project mandate as the business changes."
        />
        <div
          style={{
            display: "grid",
            gap: 40,
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          {plans.map((plan) => (
            <article
              key={plan.name}
              style={{
                borderTop: `2px solid ${plan.featured ? "var(--sig)" : "var(--ink)"}`,
                paddingTop: 22,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 24 }}>
                <p className="mono" style={{ margin: 0 }}>
                  {plan.tagline}
                </p>
                {plan.featured && <span className="pill pill-live">Most selected</span>}
              </div>
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 48,
                  fontWeight: 800,
                  letterSpacing: "-0.035em",
                  lineHeight: 1.02,
                  margin: "14px 0 6px",
                }}
              >
                {plan.price}
                {plan.period && (
                  <span className="mono" style={{ fontSize: 13, marginLeft: 8 }}>
                    {plan.period}
                  </span>
                )}
              </p>
              <p style={{ fontSize: 17, fontWeight: 600, margin: "10px 0 4px" }}>{plan.name}</p>
              <p className="small" style={{ color: "var(--muted)", margin: 0 }}>
                {plan.description}
              </p>

              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "22px 0 0",
                  borderTop: "1px solid var(--line)",
                }}
              >
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="small"
                    style={{ borderBottom: "1px solid var(--line)", padding: "10px 0" }}
                  >
                    {f}
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: 20 }}>
                <MonoLink to="/contact">{plan.cta} →</MonoLink>
              </div>
            </article>
          ))}
        </div>
        <p className="mono" style={{ marginTop: 36 }}>
          Not sure which tier fits — book a discovery call and we will tell you straight.
        </p>
      </Section>

      {/* benefits */}
      <Section tone="band">
        <SectionHead
          title="Why founders engage Zenith"
          support="More than reporting. A finance function that carries the transaction."
        />
        <div
          style={{
            display: "grid",
            gap: 32,
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          }}
        >
          {benefits.map((b) => (
            <div key={b.title} className="rule-top-strong" style={{ paddingTop: 16 }}>
              <p className="mono" style={{ margin: 0 }}>
                {b.label}
              </p>
              <h3 style={{ marginTop: 8, fontSize: 20 }}>{b.title}</h3>
              <p className="small" style={{ color: "var(--ink-80)", marginTop: 10 }}>
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* comparison */}
      <Section>
        <SectionHead
          title="How we compare"
          support="Zenith against the two alternatives most companies weigh."
        />
        <DataTable
          headers={["", "Zenith", "Full-time CFO", "Other fractional"]}
          rows={comparisonRows}
        />
      </Section>

      {/* testimonials */}
      <Section tone="band">
        <SectionHead title="What clients say" />
        <div
          style={{
            display: "grid",
            gap: 40,
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          {testimonials.map((t) => (
            <div key={t.author} style={{ borderTop: "2px solid var(--sig)", paddingTop: 18 }}>
              <p className="mono" style={{ margin: 0 }}>
                {t.stat}
              </p>
              <PullQuote attribution={`${t.author} — ${t.role}`}>{t.quote}</PullQuote>
            </div>
          ))}
        </div>
      </Section>

      {/* faq */}
      <Section>
        <SectionHead title="Questions on fees" support="Everything you need to know about our pricing." />
        <FaqList faq={faqs} />
      </Section>

      <CTASection
        title="Start with the numbers, not the pitch."
        body="Tell us the stage and the timetable. If a monthly mandate is the wrong fit, we will say so."
      />
    </V2Page>
  );
}
