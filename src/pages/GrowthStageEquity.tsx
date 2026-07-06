import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import {
  ArrowRight,
  TrendingUp,
  FileCheck,
  Compass,
  Handshake,
  Users,
  Scale,
  FileWarning,
  TrendingDown,
} from "lucide-react";
import { CaseStudies } from "@/components/CaseStudies";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const painPoints = [
  {
    icon: Users,
    text: "Founders raise from whoever shows interest, not the investors who actually fit their stage",
  },
  {
    icon: Scale,
    text: "Deal terms get set without anyone negotiating on the founder's behalf",
  },
  {
    icon: FileWarning,
    text: "Financial models aren't built to withstand investor scrutiny, which slows or kills the raise",
  },
  {
    icon: Compass,
    text: "Founders don't know how to position the business for the round they're actually ready for",
  },
  {
    icon: TrendingDown,
    text: "Repeated fundraising cycles happen without a clear long-term capital strategy",
  },
];

const whatWeDo = [
  "Structure growth-stage equity raises from seed to Series B and beyond",
  "Build investor-ready financial models and materials",
  "Position companies for the right investors at the right stage",
  "Negotiate terms on behalf of founders",
  "Advise on long-term capital strategy across multiple raises",
];

const caseStudies = [
  { metric: "2.5M", description: "Helped a fintech company raise 2.5M in seed equity" },
  { metric: "25M", description: "Helped a biotech company raise 25M in Series B funding" },
  { metric: "20M", description: "Helped a graphite processing plant in Southeast Asia raise 20M in capital" },
  { metric: "110M", description: "Helped raise 110M in equity from state governments for a steel plant" },
  { metric: "32M", description: "Helped a geothermal drilling technology company raise 32M in growth capital" },
  { metric: "20M", description: "Helped an immersive entertainment venture raise 20M from a family office" },
  { metric: "500K", description: "Helped an events business raise 500K from a top-tier family office" },
  { metric: "Series A", description: "Supported an AI company through a Series A raise" },
  { metric: "Growth Capital", description: "Built the fundraise package for a mining company's growth capital raise" },
  { metric: "Pre-Seed", description: "Built the pre-seed fundraising package for a fintech company, from financial model to pitch deck financials" },
];

const capabilities = [
  {
    icon: TrendingUp,
    title: "Growth-Stage Equity",
    description: "Seed to Series B and beyond — structured raises matched to the right investors at the right stage.",
  },
  {
    icon: FileCheck,
    title: "Investor-Ready Models",
    description: "Financial models and materials built to withstand scrutiny and accelerate diligence.",
  },
  {
    icon: Compass,
    title: "Stage-Right Positioning",
    description: "Position the business for the round it's actually ready for, not the one that sounds impressive.",
  },
  {
    icon: Handshake,
    title: "Term Negotiation",
    description: "Negotiate terms on behalf of founders so deal terms reflect what's right for the company.",
  },
];

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=2000&q=80";
const MID_IMAGE =
  "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=2400&q=80";

export default function GrowthStageEquity() {
  return (
    <Layout>
      <Helmet>
        <title>Growth Stage Equity | Zenith</title>
        <meta
          name="description"
          content="Growth-stage equity raises built around a real investor process, from seed to Series B and beyond."
        />
      </Helmet>

      {/* HERO */}
      <section className="pt-10 pb-14 md:pt-14 md:pb-20">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="body-sm uppercase tracking-[0.2em] text-muted-foreground mb-6">
              Zenith · Transaction Advisory
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
              Growth Stage Equity.
            </h1>
            <p className="text-foreground/80 mt-6 max-w-2xl text-lg leading-relaxed">
              Growth-stage equity raises built around a real investor process, from seed to Series B and beyond.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-10 md:mt-14 rounded-2xl overflow-hidden border border-border shadow-xl"
          >
            <img
              src={HERO_IMAGE}
              alt="Startup pitch meeting with investors"
              className="w-full h-[320px] md:h-[520px] object-cover"
              loading="eager"
            />
          </motion.div>
        </div>
      </section>

      {/* PAIN POINTS */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Founder Reality</SectionLabel>
            <h2 className="heading-lg mt-4">
              What Founders Deal With When{" "}
              <span className="italic-emphasis">Raising Growth Capital</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {painPoints.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-muted/60 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-foreground/70" />
                  </div>
                  <p className="text-foreground/80 text-base leading-relaxed">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="py-14 md:py-20 border-t border-border bg-muted/30">
        <div className="container-wide">
          <motion.div {...fadeUp} className="max-w-3xl mb-12 md:mb-16">
            <SectionLabel>What We Do</SectionLabel>
            <h2 className="heading-lg mt-4">
              End-to-end{" "}
              <span className="italic-emphasis">growth equity execution.</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-5xl">
            {whatWeDo.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex items-start gap-4 border border-border rounded-xl p-6 bg-background shadow-sm"
              >
                <div className="mt-1 w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center shrink-0 font-serif text-sm">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-foreground/80 text-base md:text-lg leading-relaxed">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FULL-WIDTH IMAGE */}
      <section className="border-t border-border">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative w-full h-[280px] md:h-[520px] overflow-hidden"
        >
          <img
            src={MID_IMAGE}
            alt="Deal negotiation and closing handshake"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </motion.div>
      </section>

      {/* COMPARISON */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Comparison</SectionLabel>
            <h2 className="heading-lg mt-4">
              The Old Way vs{" "}
              <span className="italic-emphasis">Zenith</span>
            </h2>
          </motion.div>

          <div className="max-w-5xl mx-auto overflow-hidden rounded-xl border border-border shadow-2xl">
            {/* Header */}
            <div className="grid grid-cols-2 bg-foreground text-background">
              <div className="p-4 md:p-6 border-r border-background/10">
                <p className="font-sem fonts text-base md:text-lg tracking-tight">The Old Way</p>
              </div>
              <div className="p-4 md:p-6">
                <p className="font-serif font-medium text-base md:text-lg tracking-tight">Zenith</p>
              </div>
            </div>
            {/* Rows */}
            {[
              {
                old: "Raise from whoever responds first",
                zenith: "Target investors matched to stage and sector",
              },
              {
                old: "Terms set by the lead investor alone",
                zenith: "Terms negotiated with founder interests protected",
              },
              {
                old: "Financial model thrown together last minute",
                zenith: "Investor-ready models built before outreach",
              },
              {
                old: "One round at a time with no long-term plan",
                zenith: "Capital strategy across multiple raises",
              },
            ].map((row, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`grid grid-cols-2 ${i % 2 === 0 ? "bg-background" : "bg-muted/20"}`}
              >
                <div className="p-4 md:p-6 border-r border-border/30">
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{row.old}</p>
                </div>
                <div className="p-4 md:p-6">
                  <p className="text-sm md:text-base text-foreground leading-relaxed font-medium">{row.zenith}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <CaseStudies items={caseStudies} />

      {/* CAPABILITIES */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Capabilities</SectionLabel>
            <h2 className="heading-lg mt-4">
              Core{" "}
              <span className="italic-emphasis">growth equity capabilities</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {capabilities.map((area, i) => {
              const Icon = area.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="border border-border rounded-2xl p-8 md:p-10 bg-background shadow-sm"
                >
                  <div className="w-14 h-14 rounded-xl bg-muted/60 flex items-center justify-center shrink-0">
                    <Icon className="w-7 h-7 text-foreground/70" />
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl font-medium mt-5">
                    {area.title}
                  </h3>
                  <p className="text-muted-foreground mt-3 text-lg leading-relaxed">
                    {area.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="py-14 md:py-20 bg-foreground">
        <div className="container-narrow text-center">
          <motion.div {...fadeUp}>
            <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight leading-[1.1] text-background">
              Ready to Raise Growth Capital?
            </h2>
            <div className="mt-10">
              <Button variant="zenith-cta" size="xl" asChild className="group">
                <Link to="/contact">
                  Book a Consultation
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
