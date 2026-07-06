import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import { ArrowRight, Check } from "lucide-react";
import FoundersDealWith from "@/components/FoundersDealWith";

const eppPains = [
  { problem: "Capital-intensive projects need financing structured around long build timelines that generalist advisors don't understand", help: "We build models around capex phasing and technical milestones, not standard startup timelines" },
  { problem: "Lenders and investors misprice technical risk because they don't understand the underlying engineering", help: "We prepare technical financial models that hold up under lender and investor scrutiny" },
  { problem: "Founders don't know whether project finance, equity, or debt fits their stage", help: "We structure the capital stack around what the project actually needs, not a default option" },
  { problem: "Long project timelines make it hard to keep investors engaged through to financial close", help: "We stay involved through close and into operational ramp-up" },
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
      "Real engagement experience across climate tech, drilling technology, and industrial products",
  },
  {
    title: "Cross-Industry Structuring",
    description:
      "Debt, equity, and M&A expertise applied consistently, not reinvented per client",
  },
];

const specializations = [
  {
    title: "Climate Tech & Clean Energy",
    description:
      "Technical financial models built around efficiency and carbon credit economics",
  },
  {
    title: "Drilling & Extraction Technology",
    description:
      "Fundraising support for capital-intensive extraction and drilling ventures",
  },
  {
    title: "Power Generation & Distribution",
    description:
      "Capital structuring for generation and grid infrastructure projects",
  },
  {
    title: "Industrial Products & Materials",
    description:
      "Financing models for industrial product and materials businesses",
  },
  {
    title: "Renewable Infrastructure",
    description:
      "Project finance for renewable energy builds and long-term concessions",
  },
];

const howWeWork = [
  {
    title: "Technical & Financial Audit",
    description:
      "We start by understanding the engineering and the numbers together, not separately",
  },
  {
    title: "Capital Structuring",
    description:
      "We build the model suited to your project's capex phasing and risk profile",
  },
  {
    title: "Investor Positioning",
    description:
      "We prepare you for investors and lenders who already understand energy and infrastructure economics",
  },
  {
    title: "Close & Beyond",
    description:
      "We stay involved through financial close and into operational ramp-up",
  },
];

const valueDelivered = [
  {
    title: "Financial models that hold up under technical and lender scrutiny",
    description:
      "",
  },
  {
    title: "Fundraising and financing materials built for energy-literate investors",
    description:
      "",
  },
  {
    title: "Faster diligence cycles because the numbers are already investor-ready",
    description:
      "",
  },
  {
    title: "A structuring partner who stays through close, not just to the pitch",
    description:
      "",
  },
];

const transactions = [
  {
    image:
      "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=800&q=80",
    caption:
      "$32M fundraise support for a geothermal drilling technology company",
  },
  {
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    caption:
      "Technical financial modeling for a climate tech company, from electrolyzer efficiency to carbon credit monetization",
  },
  {
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80",
    caption:
      "Technical financial model for a green hydrogen plant, from electrolyzer efficiency to carbon credit monetization",
  },
  {
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    caption:
      "Infrastructure financial model for an airport, capturing capex phasing and concession economics",
  },
  {
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    caption: "Debt raise for a steel and mining business",
  },
  {
    image:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=800&q=80",
    caption:
      "Helped a graphite processing plant in Southeast Asia raise 20M in capital.",
  },
];

export default function EPP() {
  return (
    <Layout>
      <Helmet>
        <title>
          Energy, Power &amp; Products | Zenith — The Capital Behind the
          World's Energy Transition
        </title>
        <meta
          name="description"
          content="Zenith structures capital around the real unit economics of energy and industrial product companies, from electrolyzer efficiency to long-term concession value."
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
              Industries · Energy, Power &amp; Products
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
              The Capital Behind the World's Energy Transition.
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative w-full aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-border"
          >
            <img
              src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80"
              alt="Wind turbines and renewable energy infrastructure"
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
                Energy and power businesses run on capital-intensive economics most advisors have never actually financed. Capex phasing, offtake agreements, and technical risk get mispriced by generalist advisors who've never closed a deal like this before.
              </p>
              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed">
                Zenith structures capital around the real unit economics of energy and industrial product companies, from electrolyzer efficiency to long-term concession value, whether the client is an early-stage climate tech company or a large-scale energy project.
              </p>
              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed">
                That means financial models that hold up under technical scrutiny, and fundraising materials built for investors who already understand energy and infrastructure risk.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <FoundersDealWith title="What Energy and Power Founders Deal With" items={eppPains} />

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
              Our EPP{" "}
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
            src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600&q=80"
            alt="Power generation and energy infrastructure facility"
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
                header: "Early Stage",
                bullets: [
                  "Technical Financial Model",
                  "Capex & Timeline Analysis",
                  "Offtake Agreement Structuring",
                  "Grant & Non-Dilutive Capital Mapping",
                ],
              },
              {
                header: "Growth Stage",
                bullets: [
                  "Commercialization Financial Model",
                  "Structured Debt Arrangement",
                  "Offtake & Revenue Contract Negotiation Support",
                  "Equity Structuring for Growth Capital",
                ],
              },
              {
                header: "Project Finance / Maturity",
                bullets: [
                  "Multi-Year Concession Model",
                  "Structured Debt & Lender Syndication Support",
                  "Risk & Sensitivity Analysis",
                  "Financial Close & Refinancing Support",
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
