import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import {
  ArrowRight,
  Landmark,
  AlertTriangle,
  BarChart3,
  Route,
  Compass,
  FileCheck,
  TrendingUp,
  Clock,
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
    icon: Landmark,
    text: "Companies approach public markets without the financial infrastructure institutional investors expect",
  },
  {
    icon: AlertTriangle,
    text: "Governance and reporting gaps surface late, delaying or derailing the process",
  },
  {
    icon: BarChart3,
    text: "Founders don't know how to position the company's growth story for public investors",
  },
  {
    icon: Route,
    text: "Pre-IPO capital raises get structured without a clear path to listing",
  },
  {
    icon: Compass,
    text: "Timing and readiness decisions get made without experienced guidance",
  },
];

const whatWeDo = [
  "Prepare companies for pre-IPO readiness, including financial and governance structuring",
  "Structure pre-IPO capital raises",
  "Advise on timing and positioning ahead of a public listing",
  "Build the financial narrative for public market investors",
  "Support founders through the full pre-IPO planning process",
];

const caseStudies = [
  { metric: "ASX", description: "Supported an Australian graphite mining company through a pre-IPO listing on the ASX" },
];

const capabilities = [
  {
    icon: FileCheck,
    title: "Pre-IPO Readiness",
    description: "Prepare companies for public markets with financial and governance structuring that meets institutional standards.",
  },
  {
    icon: TrendingUp,
    title: "Pre-IPO Capital Raises",
    description: "Structure pre-IPO capital raises with a clear path to listing and terms that set the company up for success.",
  },
  {
    icon: Clock,
    title: "Timing & Positioning",
    description: "Advise on the right timing and positioning ahead of a public listing so the company goes to market at its strongest.",
  },
  {
    icon: BarChart3,
    title: "Financial Narrative",
    description: "Build the financial narrative and materials that public market investors and institutions expect to see.",
  },
];

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=2000&q=80";
const MID_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2400&q=80";

export default function PreIPOReadiness() {
  return (
    <Layout>
      <Helmet>
        <title>Pre-IPO Advisory | Zenith</title>
        <meta
          name="description"
          content="Prepare your company for public markets with financial infrastructure, governance structuring, and investor-ready narrative."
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
              Pre-IPO Advisory.
            </h1>
            <p className="text-foreground/80 mt-6 max-w-2xl text-lg leading-relaxed">
              Prepare your company for public markets with financial infrastructure, governance structuring, and investor-ready narrative.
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
              alt="Stock exchange and financial markets"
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
            <SectionLabel>Challenges</SectionLabel>
            <h2 className="heading-lg mt-4">
              What Companies Deal With{" "}
              <span className="italic-emphasis">Ahead of an IPO</span>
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
              <span className="italic-emphasis">pre-IPO execution.</span>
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
            alt="Corporate boardroom and public markets"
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
                old: "Approach public markets without institutional-grade financial infrastructure",
                zenith: "Prepare audit-ready financial and governance infrastructure before approaching markets",
              },
              {
                old: "Governance and reporting gaps surface late, derailing the process",
                zenith: "Build reporting structure early so gaps never delay or derail the listing",
              },
              {
                old: "No clear growth story for public market investors",
                zenith: "Build the financial narrative public market investors expect from day one",
              },
              {
                old: "Capital raises structured without a clear path to listing",
                zenith: "Structure every pre-IPO raise with the public listing as the end goal",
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
              <span className="italic-emphasis">pre-IPO capabilities</span>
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
              Ready to Go Public?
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
