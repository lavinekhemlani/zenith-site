import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import {
  ArrowRight,
  Check,
  Stethoscope,
  Building2,
  TrendingUp,
  Scale,
  LineChart,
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
    icon: Stethoscope,
    text: "Practice owners are excellent clinically but often have no formal financial structure to support a sale or investment",
  },
  {
    icon: Building2,
    text: "Multi-location practices struggle to show investors clean, location-level profitability",
  },
  {
    icon: Scale,
    text: "Owners looking to scale don't know whether to raise, take on debt, or bring in a partner, and end up guessing",
  },
  {
    icon: LineChart,
    text: "Valuation gets left to chance because there's no clear financial story built ahead of a sale",
  },
  {
    icon: TrendingUp,
    text: "Growth stalls because reinvestment decisions aren't backed by real financial modeling",
  },
];

const whatWeDo = [
  "Build financial models and reporting structures for multi-location healthcare practices",
  "Structure growth capital and debt for practice expansion",
  "Prepare practices for sale, including valuation positioning and buyer-ready financials",
  "Advise on partnership and equity structuring for practice groups",
  "Support practices scaling from single-location to multi-site operations",
];

const capabilities = [
  { title: "Financial Modeling", desc: "Multi-location P&Ls, location-level profitability, and reporting structures investors trust." },
  { title: "Growth Capital", desc: "Structure equity, debt, and hybrid capital for practice expansion and new sites." },
  { title: "Sale Readiness", desc: "Valuation positioning and buyer-ready financials built well before you go to market." },
  { title: "Partnership Structuring", desc: "Equity, buy-in, and partner economics for practice groups and multi-owner setups." },
  { title: "Scale Operations", desc: "Systems and finance discipline to move from single-location to multi-site." },
  { title: "Reinvestment Strategy", desc: "Modeled decisions on where to deploy capital next, backed by real financial analysis." },
];

const comparisonRows = [
  { old: "Books built for taxes, not decisions", zenith: "Financials built for growth and diligence" },
  { old: "Consolidated P&L hides weak locations", zenith: "Clean, location-level profitability" },
  { old: "Guessing between raise, debt, or partner", zenith: "Modeled options with clear tradeoffs" },
  { old: "Valuation set by the first buyer that shows up", zenith: "Financial story built ahead of the sale" },
];

export default function Healthcare() {
  return (
    <Layout>
      <Helmet>
        <title>Healthcare | Zenith — Financial Strategy for Practice Owners</title>
        <meta
          name="description"
          content="Zenith helps healthcare practice owners build the financial structure to scale, raise, and sell — location-level profitability, growth capital, and sale readiness under one roof."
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
              Industries · Healthcare
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
              Turning Great Practices Into{" "}
              <span className="italic-emphasis text-foreground/60">Great Growth</span>.
            </h1>
            <p className="text-foreground/80 mt-6 max-w-2xl text-lg leading-relaxed">
              Running a healthcare practice means managing patient care and business operations at the same time. We bring the financial discipline that lets practice owners see their real margins, plan multi-location growth, and prepare for an eventual sale, without stepping away from patients to do it.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative w-full aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-border"
          >
            <img
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=80"
              alt="Modern healthcare clinic interior"
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* PAIN POINTS */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12">
            <SectionLabel>Challenges</SectionLabel>
            <h2 className="heading-lg mt-4">
              What Healthcare Practice Owners{" "}
              <span className="italic-emphasis">Deal With</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {painPoints.map((card, i) => {
              const Icon = card.icon;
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
                  <p className="text-foreground/80 text-base leading-relaxed">{card.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="max-w-4xl">
            <SectionLabel>What We Do</SectionLabel>
            <h2 className="heading-lg mt-4">
              What <span className="italic-emphasis">We Do</span>
            </h2>
            <ul className="mt-8 space-y-4">
              {whatWeDo.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <Check className="h-5 w-5 text-foreground/50 mt-0.5 shrink-0" />
                  <span className="text-foreground/80 text-lg leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* IMAGE BAND */}
      <section className="border-t border-border">
        <div className="relative w-full h-[320px] md:h-[460px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80"
            alt="Physical therapy session in a modern practice"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Comparison</SectionLabel>
            <h2 className="heading-lg mt-4">
              Goodbye Consulting.{" "}
              <span className="italic-emphasis">Welcome Embedded Operators.</span>
            </h2>
          </motion.div>

          <div className="max-w-5xl mx-auto overflow-hidden rounded-xl border border-border shadow-2xl">
            <div className="grid grid-cols-2 bg-foreground text-background">
              <div className="p-4 md:p-6 border-r border-background/10">
                <p className="font-sem fonts text-base md:text-lg tracking-tight">The Old Way</p>
              </div>
              <div className="p-4 md:p-6">
                <p className="font-serif font-medium text-base md:text-lg tracking-tight">Zenith</p>
              </div>
            </div>
            {comparisonRows.map((row, i) => (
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

      {/* CAPABILITIES */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Capabilities</SectionLabel>
            <h2 className="heading-lg mt-4">
              Forward Deployed Operators,{" "}
              <span className="italic-emphasis">Matched to Your Stage</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
              >
                <h3 className="font-serif text-lg md:text-xl font-medium mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <CaseStudies
        items={[
          {
            metric: "Scale",
            description:
              "Helped a healthcare practice group scale from single-location to multi-site operations.",
          },
        ]}
      />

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
