import { Layout } from "@/components/Layout";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What does Zenith do?",
    a: "Zenith is a transaction advisory and CFO services firm. We prepare growth-stage companies for capital events — equity raises, credit raises, and M&A exits — and match founders with industry-specific fractional CFOs within 24 hours. We serve growth-stage companies across the United States, with specialist depth in life sciences at $2–20M ARR.",
  },
  {
    q: "What is transaction readiness?",
    a: "Transaction readiness means your financials would survive institutional due diligence today — clean three-statement models, a defensible cap table, documented revenue recognition, and audit-ready books. Companies that fix diligence issues before going to market close rounds materially faster and on better terms than those who scramble after a term sheet arrives.",
  },
  {
    q: "When should a startup hire a fractional CFO?",
    a: "Typically between $1M and $20M in revenue — when financial decisions (pricing, hiring, fundraising, runway) exceed what a bookkeeper or controller can own, but a $300K+ full-time CFO isn't justified. The strongest trigger is a capital event on the 6–18 month horizon: a raise, a credit facility, or an exit conversation.",
  },
  {
    q: "How much does a fractional CFO cost compared to a full-time CFO?",
    a: "A full-time CFO at a growth-stage company costs $250K–$450K per year plus equity. A fractional CFO typically runs 20–40% of that for the strategic layer that actually moves outcomes — modeling, fundraising support, board reporting, and transaction preparation.",
  },
  {
    q: "What financial documents do investors ask for in due diligence?",
    a: "A three-statement financial model, historical monthly P&L, revenue by customer (cohorts and concentration), cap table with option pool detail, key contracts, burn and runway analysis, and metric definitions (ARR, churn, CAC, LTV). Gaps or inconsistencies in any of these extend diligence by weeks and erode terms.",
  },
  {
    q: "What is a CIM (Confidential Information Memorandum)?",
    a: "A CIM is the 50–150 page document a sell-side advisor prepares to present a company to potential buyers — covering the business model, financials, market, team, and growth story. It follows a teaser and NDA in the M&A process and typically takes 2–8 weeks to prepare well.",
  },
  {
    q: "How long does M&A due diligence take?",
    a: "Typically 6–12 weeks for a lower-middle-market deal — longer if financials are messy. The single biggest driver of timeline is preparation: companies with clean data rooms and reconciled numbers compress diligence; companies that rebuild financials mid-process stall and invite price renegotiation.",
  },
  {
    q: "What makes life sciences transactions different?",
    a: "Life sciences diligence adds layers most generalist advisors miss: milestone-based revenue recognition, grant accounting, clinical-stage burn profiles, licensing and royalty structures, and regulatory timelines that drive valuation. Zenith's life sciences practice focuses on companies at $2–20M ARR preparing for a raise or exit.",
  },
  {
    q: "What is the difference between transaction advisory and fractional CFO services?",
    a: "Transaction advisory is event-driven: preparing for and executing a specific raise, credit facility, or exit. Fractional CFO service is ongoing: monthly strategic finance leadership. Most Zenith clients start with a transaction and keep the CFO layer after the event.",
  },
  {
    q: "How does Zenith match CFOs to companies?",
    a: "By industry and stage — a CFO who has built what you're building, in your sector, at your revenue stage, matched within 24 hours. Our bench includes operators with $200M IPO M&A experience and the former CFO of CoreWeave ($23B IPO).",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

export default function FAQ() {
  return (
    <Layout>
      <Helmet>
        <title>FAQ | Zenith — Transaction Advisory & Fractional CFO Questions</title>
        <meta
          name="description"
          content="Answers to common questions about transaction readiness, fractional CFO cost and timing, due diligence, CIMs, M&A timelines, and how Zenith matches CFOs to founders."
        />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      {/* HERO */}
      <section className="pt-10 pb-8 md:pt-14 md:pb-12">
        <div className="container-narrow text-center">
          <SectionLabel>Frequently Asked Questions</SectionLabel>
          <h1 className="heading-xl">
            Transaction advisory & fractional CFO,{" "}
            <span className="italic-emphasis text-foreground/60">answered.</span>
          </h1>
          <p className="body-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
            Straight answers on capital events, diligence, and finance leadership —
            for founders deciding whether, when, and how to get transaction-ready.
          </p>
        </div>
      </section>

      {/* FAQ LIST */}
      <section className="section-padding pt-4">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left body-lg font-medium">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="body-md text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-narrow text-center">
          <h2 className="heading-lg">Ready to get transaction-ready?</h2>
          <p className="body-lg text-muted-foreground mt-4">
            Book a Transaction Readiness Audit — a focused conversation on where you
            stand and what a capital event will require.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="zenith" size="lg" asChild>
              <Link to="/contact">
                Book a Transaction Readiness Audit
                <span className="ml-1">›</span>
              </Link>
            </Button>
            <Button variant="zenith-ghost" size="lg" asChild>
              <Link to="/transaction-readiness-score">
                Get your free Transaction Readiness Score
                <span className="ml-1">›</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
