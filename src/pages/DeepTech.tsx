import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import { ArrowRight, Check } from "lucide-react";
import FoundersDealWith from "@/components/FoundersDealWith";

const deepTechPains = [
  { problem: "Investors don't understand the technology, so raises stall on questions a technical investor wouldn't ask", help: "We build financial models and narratives for investors who already understand deep tech risk" },
  { problem: "R&D burn doesn't fit a standard startup financial model, so runway projections are often wrong", help: "We model burn around technical milestones, not generic growth curves" },
  { problem: "Founders spend months explaining their own business model instead of raising capital", help: "We position the raise so investors arrive already understanding the space" },
  { problem: "Scaling requires roll-up or M&A structuring most technical founders have never done", help: "We bring deal structuring experience so founders don't have to learn it under pressure" },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const whyZenith = [
  {
    title: "Embedded, Not Advisory",
    description:
      "Operators who work inside the deal, not just advise from a distance",
  },
  {
    title: "Anonymized Track Record",
    description:
      "Real engagement experience across enterprise software, AI, and proptech companies",
  },
  {
    title: "Cross-Industry Structuring",
    description:
      "Debt, equity, and M&A expertise applied consistently, not reinvented per client",
  },
];

const specializations = [
  "Enterprise Software",
  "Artificial Intelligence",
  "PropTech & Data Platforms",
  "Wearable & Consumer Tech",
  "Frontier & Deep Tech Infrastructure",
];

const transactions = [
  {
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    caption: "Completed a fundraise and structured a roll-up strategy for an enterprise software company",
  },
  {
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    caption: "Extended an AI company's runway through cash flow and tax restructuring",
  },
  {
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    caption:
      "Cut costs 40% and extended runway by 9 months for a proptech platform",
  },
];

export default function DeepTech() {
  return (
    <Layout>
      <Helmet>
        <title>Deep Tech | Zenith — Financing the Technology Others Can't Underwrite</title>
        <meta
          name="description"
          content="Zenith works with founders building in AI, enterprise software, and frontier technology, structuring capital around technical risk that traditional lenders and investors often misprice."
        />
      </Helmet>

      {/* HERO */}
      <section className="pt-10 pb-14 md:pt-14 md:pb-20">
        <div className="container-wide grid md:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="body-sm uppercase tracking-[0.2em] text-muted-foreground mb-6">
              Industries · Deep Tech
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
              Financing the Technology Others Can't Underwrite.
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative w-full aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-border"
          >
            <img
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80"
              alt="Server room and data center infrastructure"
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="max-w-4xl">
            <SectionLabel>Approach</SectionLabel>
            <p className="text-foreground/80 text-lg md:text-xl leading-relaxed mt-6">
              Deep tech companies build technology most generalist advisors don't understand well enough to finance properly. Zenith works with founders building in AI, enterprise software, and frontier technology, structuring capital around technical risk that traditional lenders and investors often misprice.
            </p>
          </motion.div>
        </div>
      </section>

      <FoundersDealWith title="What Deep Tech Founders Deal With" items={deepTechPains} />

      {/* WHY ZENITH */}
      <section className="py-14 md:py-20 border-t border-border bg-muted/30">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Why Zenith</SectionLabel>
            <h2 className="heading-lg mt-4">Why Zenith</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {whyZenith.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
              >
                <h3 className="font-serif text-lg md:text-xl font-medium mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALIZATION GRID */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Coverage</SectionLabel>
            <h2 className="heading-lg mt-4">
              Our Deep Tech{" "}
              <span className="italic-emphasis">Coverage</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {specializations.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm flex items-center justify-center text-center"
              >
                <h3 className="font-serif text-lg md:text-xl font-medium">{item}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE BAND */}
      <section className="border-t border-border">
        <div className="relative w-full h-[320px] md:h-[460px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80"
            alt="AI and tech workspace"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </section>

      {/* OUTCOMES ORIENTATED */}
      <section className="py-14 md:py-20 border-t border-border bg-muted/30">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Outcomes</SectionLabel>
            <h2 className="heading-lg mt-4">
              Specific deliverables.{" "}
              <span className="italic-emphasis">Outcomes your investors will see on day one of diligence.</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                header: "Pre-Seed / MVP",
                bullets: [
                  "Technical Financial Model",
                  "Burn Rate & Runway Analysis",
                  "Cap Table Structuring",
                  "Pitch Deck Financials",
                ],
              },
              {
                header: "Seed / Early Traction",
                bullets: [
                  "SaaS Metrics Dashboard (CAC, LTV, Churn)",
                  "Investor-Ready Data Room",
                  "Unit Economics Model",
                  "Warm Investor Introductions",
                ],
              },
              {
                header: "Series A / Scale",
                bullets: [
                  "Multi-Year Financial Model",
                  "Roll-Up and M&A Readiness",
                  "Board-Level Reporting Package",
                  "Series A Investor Narrative",
                ],
              },
            ].map((col, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
              >
                <h3 className="font-serif text-lg md:text-xl font-medium mb-4">{col.header}</h3>
                <ul className="space-y-3">
                  {col.bullets.map((bullet, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-foreground/50 mt-0.5 shrink-0" />
                      <span className="text-muted-foreground text-sm leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <motion.div {...fadeUp} className="text-center mt-12 md:mt-16">
            <p className="text-muted-foreground text-lg leading-relaxed">
              Every engagement starts with a free audit. Every deliverable is built before you speak to a single investor.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SELECT TRANSACTIONS */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="mb-12 md:mb-16">
            <SectionLabel>Select Transactions</SectionLabel>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {transactions.map((tile, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border">
                  <img
                    src={tile.image}
                    alt={tile.caption}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />
                </div>
                <p className="mt-4 text-foreground/80 text-sm md:text-base leading-relaxed">
                  {tile.caption}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="py-14 md:py-20 bg-foreground">
        <div className="container-narrow text-center">
          <motion.div {...fadeUp}>
            <Button variant="zenith-cta" size="xl" asChild className="group">
              <Link to="/contact">
                Book a Consultation
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
