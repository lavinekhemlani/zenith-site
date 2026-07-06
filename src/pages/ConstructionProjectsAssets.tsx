import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import { ArrowRight, Check } from "lucide-react";
import FoundersDealWith from "@/components/FoundersDealWith";

const constructionPains = [
  { problem: "Projects need financing structured around multi-year timelines that standard models don't capture", help: "We build models around capex phasing and long-term concession value" },
  { problem: "Regulatory and permitting complexity makes standard financial models unusable", help: "We build models that account for regulatory reality from the start" },
  { problem: "Raising capital for large projects requires investors who already understand the asset class", help: "We prepare materials for lenders and investors who understand project finance" },
  { problem: "Long project timelines make it hard to keep financing partners engaged through close", help: "We stay involved through financial close and into operations" },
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
      "Real engagement experience across infrastructure, mining, and large-scale project finance",
  },
  {
    title: "Cross-Industry Structuring",
    description:
      "Debt, equity, and M&A expertise applied consistently, not reinvented per client",
  },
];

const specializations = [
  {
    title: "Infrastructure & Transport Assets",
    description: "Financial modeling for airports and large transport infrastructure",
  },
  {
    title: "Industrial Plant Construction",
    description: "Capex and financing models for industrial plant builds",
  },
  {
    title: "Mining & Resource Projects",
    description: "Debt raises and financial modeling for mining and resource operations",
  },
  {
    title: "Project Finance & Concessions",
    description: "Long-term concession modeling and financial close support",
  },
  {
    title: "Energy Infrastructure Builds",
    description: "Technical financial models for energy infrastructure projects",
  },
];

const howWeWork = [
  {
    title: "Technical & Financial Audit",
    description:
      "We start by understanding the project's engineering and numbers together",
  },
  {
    title: "Capital Structuring",
    description:
      "We build the model suited to your project's phasing and risk profile",
  },
  {
    title: "Lender & Investor Positioning",
    description:
      "We prepare you for lenders and investors who understand project finance",
  },
  {
    title: "Close & Beyond",
    description:
      "We stay involved through financial close and into operational ramp-up",
  },
];

const valueDelivered = [
  {
    title: "Financial models built around capex phasing and long-term concession value",
    description: "",
  },
  {
    title: "Financing materials built for project finance lenders and investors",
    description: "",
  },
  {
    title: "Faster diligence cycles because the numbers are already lender-ready",
    description: "",
  },
  {
    title: "A structuring partner who stays through close, not just to the pitch",
    description: "",
  },
];

const transactions = [
  {
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    caption:
      "Infrastructure financial model for an airport, capturing capex phasing and concession economics",
  },
  {
    image:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=800&q=80",
    caption:
      "Debt raise for a steel and mining business",
  },
  {
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    caption:
      "Financial modeling supporting a mining company's fundraise",
  },
  {
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80",
    caption:
      "Technical financial model for a green hydrogen plant, from electrolyzer efficiency to carbon credit monetization",
  },
  {
    image:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=800&q=80",
    caption:
      "Helped a graphite processing plant in Southeast Asia raise 20M in capital.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    caption:
      "Supported an Australian graphite mining company through a pre-IPO listing on the ASX.",
  },
];

export default function ConstructionProjectsAssets() {
  return (
    <Layout>
      <Helmet>
        <title>
          Construction, Projects &amp; Assets | Zenith — Structuring Capital for the Built World
        </title>
        <meta
          name="description"
          content="Zenith structures financing for large-scale construction and infrastructure projects, from capex phasing through long-term operation."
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
              Industries · Construction, Projects &amp; Assets
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
              Structuring Capital for the Built World.
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative w-full aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-border"
          >
            <img
              src="https://images.unsplash.com/photo-1763887487478-dba734cd204c?auto=format&fit=crop&w=900&q=80"
              alt="Large ship under construction in a shipyard with cranes"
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
            <div className="space-y-6 mt-6">
              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed">
                Large-scale construction and infrastructure projects run on multi-year timelines and capital structures most advisors have never actually closed. Capex phasing, regulatory complexity, and concession economics get mishandled by generalist advisors.
              </p>
              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed">
                Zenith structures financing around the real economics of physical projects, from early planning through construction ramp-up and long-term operation.
              </p>
              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed">
                That means financial models that hold up under lender and investor scrutiny, and materials built for the pace and complexity of large projects.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <FoundersDealWith title="What Project Founders and Developers Deal With" items={constructionPains} />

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
              Our Construction, Projects &amp; Assets{" "}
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
                className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
              >
                <h3 className="font-serif text-lg md:text-xl font-medium mb-2">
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

      {/* IMAGE BAND */}
      <section className="border-t border-border">
        <div className="relative w-full h-[320px] md:h-[460px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
            alt="Large infrastructure and industrial project"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="py-14 md:py-20 border-t border-border bg-muted/30">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>How We Work</SectionLabel>
            <h2 className="heading-lg mt-4">How We Work</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howWeWork.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
              >
                <h3 className="font-serif text-lg md:text-xl font-medium mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUE DELIVERED */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Value</SectionLabel>
            <h2 className="heading-lg mt-4">Value Delivered</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {valueDelivered.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
              >
                <p className="font-serif text-lg md:text-xl font-medium text-foreground">
                  {item.title}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OUTCOMES ORIENTATED */}
      <section className="py-14 md:py-20 border-t border-border bg-muted/30">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Outcomes</SectionLabel>
            <h2 className="heading-lg mt-4">
              Specific deliverables.{" "}
              <span className="italic-emphasis">
                Outcomes your investors will see on day one of diligence.
              </span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                header: "Planning / Pre-Financing",
                bullets: [
                  "Technical Financial Model",
                  "Capex & Timeline Analysis",
                  "Lender-Ready Materials",
                  "Risk & Sensitivity Analysis",
                ],
              },
              {
                header: "Construction / Ramp-Up",
                bullets: [
                  "Capex Phasing Model",
                  "Investor-Ready Data Room",
                  "Debt Structuring Support",
                  "Warm Lender Introductions",
                ],
              },
              {
                header: "Operations / Exit",
                bullets: [
                  "Concession & Long-Term Model",
                  "Financial Close Support",
                  "Board-Level Reporting Package",
                  "Exit or Refinancing Positioning",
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
                <h3 className="font-serif text-lg md:text-xl font-medium mb-4">
                  {col.header}
                </h3>
                <ul className="space-y-3">
                  {col.bullets.map((bullet, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-foreground/50 mt-0.5 shrink-0" />
                      <span className="text-muted-foreground text-sm leading-relaxed">
                        {bullet}
                      </span>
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
          <div className="grid md:grid-cols-2 gap-6">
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
