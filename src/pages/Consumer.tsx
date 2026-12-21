import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import { ArrowRight, Check } from "lucide-react";
import FoundersDealWith from "@/components/FoundersDealWith";

const consumerPains = [
  { problem: "Revenue scales fast but margins lag, and the business can't show investors a clean path to profitability", help: "We build channel-specific models that show investors where the real margin sits" },
  { problem: "Multi-channel businesses can't prove which channels actually work", help: "We break down profitability by channel so the real picture is clear" },
  { problem: "Businesses default to expensive credit or bad terms because no one is structuring the raise for them", help: "We structure credit and equity raises on the business's behalf" },
  { problem: "Restructuring conversations get delayed until the business is already in distress", help: "We help businesses restructure early, while better options still exist" },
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
      "Real engagement experience across e-commerce, retail, jewelry, and entertainment brands",
  },
  {
    title: "Cross-Industry Structuring",
    description:
      "Credit, equity, and M&A expertise applied consistently, not reinvented per client",
  },
];

const specializations = [
  {
    title: "E-commerce & DTC Brands",
    description: "Cash flow optimization and channel-level financial modeling",
  },
  {
    title: "Fashion, Apparel & Jewelry",
    description: "Credit and equity structuring for fashion and luxury goods brands",
  },
  {
    title: "Gaming & Entertainment",
    description: "Fundraising support for gaming and entertainment ventures",
  },
  {
    title: "Events & Experiential",
    description: "Financial planning built around seasonal and event-based revenue",
  },
  {
    title: "Multi-Channel Retail",
    description: "Financial infrastructure for brands operating across DTC, wholesale, and marketplace",
  },
];

const howWeWork = [
  {
    title: "Financial & Channel Audit",
    description:
      "We start by understanding the business's channels and numbers together",
  },
  {
    title: "Capital Structuring",
    description:
      "We build the model suited to your channel mix and growth stage",
  },
  {
    title: "Investor Positioning",
    description:
      "We prepare you for investors who understand consumer economics",
  },
  {
    title: "Close & Beyond",
    description:
      "We stay involved through close and into your next stage of growth",
  },
];

const valueDelivered = [
  {
    title: "Channel-specific financial models showing where real margin sits",
    description: "",
  },
  {
    title: "Fundraising or restructuring materials built for consumer investors",
    description: "",
  },
  {
    title: "Faster diligence cycles because the numbers are already investor-ready",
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
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
    caption:
      "Extended runway through cash flow optimization for a multi-channel consumer brand across US and international operations",
  },
  {
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80",
    caption:
      "Completed an acquisition for an e-commerce and apparel business",
  },
  {
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    caption:
      "Closed a credit raise for a luxury jewelry business",
  },
  {
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80",
    caption:
      "Raised $20M for an immersive entertainment venture",
  },
  {
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    caption:
      "Secured $500K from a top-tier family office for an events business",
  },
];

export default function Consumer() {
  return (
    <Layout>
      <Helmet>
        <title>
          Consumer &amp; Retail | Zenith — The Numbers Behind Every Great Consumer Brand
        </title>
        <meta
          name="description"
          content="Zenith builds the financial clarity behind consumer brands, from single-channel DTC to multi-channel retail operations."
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
              Industries · Consumer &amp; Retail
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
              The Numbers Behind Every Great Consumer Brand.
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative w-full aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-border"
          >
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80"
              alt="Modern retail store interior"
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
                Consumer and retail brands scale revenue fast, but margins and channel profitability often stay unclear until an investor asks the wrong question. Multi-channel businesses especially struggle to show which parts of the business actually work.
              </p>
              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed">
                Zenith builds the financial clarity behind consumer brands, from single-channel DTC to multi-channel retail operations, so founders know their numbers before an investor tests them.
              </p>
              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed">
                That means channel-specific financial models, and fundraising or restructuring materials built for how consumer businesses actually make money.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <FoundersDealWith title="What Consumer Businesses Deal With" items={consumerPains} />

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
              Our Consumer &amp; Retail{" "}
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
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80"
            alt="E-commerce warehouse and consumer brand operations"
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
                header: "Early DTC",
                bullets: [
                  "Channel-Level Financial Model",
                  "Cash Flow & Burn Analysis",
                  "Pitch Deck Financials",
                  "Unit Economics Model",
                ],
              },
              {
                header: "Multi-Channel Growth",
                bullets: [
                  "Channel Profitability Breakdown",
                  "Investor-Ready Data Room",
                  "Credit or Equity Structuring",
                  "Warm Investor Introductions",
                ],
              },
              {
                header: "Scale / Exit",
                bullets: [
                  "Multi-Year Financial Model",
                  "M&A or Restructuring Readiness",
                  "Board-Level Reporting Package",
                  "Exit-Ready Valuation Positioning",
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
