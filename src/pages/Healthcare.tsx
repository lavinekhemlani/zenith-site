import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import { ArrowRight, Check } from "lucide-react";
import FoundersDealWith from "@/components/FoundersDealWith";

const healthcarePains = [
  { problem: "Practice owners are excellent clinically but have no formal financial structure to support a raise or sale", help: "We build financial models and reporting structures suited to multi-location practices" },
  { problem: "Valuation gets left to chance because there's no financial story built ahead of time", help: "We prepare valuation-ready materials well before a sale or raise begins" },
  { problem: "Owners don't know whether to raise, take on debt, or bring in a partner", help: "We structure the right capital path based on the practice's actual financials" },
  { problem: "Growth stalls because reinvestment decisions aren't backed by real financial modeling", help: "We build the models that make reinvestment decisions clear, not guesswork" },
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
      "Real engagement experience across longevity, fertility, and healthcare platforms",
  },
  {
    title: "Cross-Industry Structuring",
    description:
      "Debt, equity, and M&A expertise applied consistently, not reinvented per client",
  },
];

const specializations = [
  {
    title: "Longevity & Wellness",
    description: "Fractional CFO support built around wellness business economics",
  },
  {
    title: "Fertility & Reproductive Health",
    description: "M&A strategy and acquisition screening for reproductive health platforms",
  },
  {
    title: "Cosmetic & Aesthetic Clinics",
    description: "Buy-side and sell-side M&A support for clinic groups",
  },
  {
    title: "Senior Care & Healthcare Platforms",
    description: "Roll-up structuring for consolidation-stage healthcare platforms",
  },
  {
    title: "Multi-Location Practice Groups",
    description: "Financial infrastructure built for scaling practice groups",
  },
];

const howWeWork = [
  {
    title: "Financial & Operational Audit",
    description:
      "We start by understanding the practice's structure and numbers together",
  },
  {
    title: "Capital & Reporting Structuring",
    description:
      "We build the models and reporting suited to your stage and goals",
  },
  {
    title: "Investor or Buyer Positioning",
    description:
      "We prepare you for the investors or acquirers relevant to your practice",
  },
  {
    title: "Close & Beyond",
    description:
      "We stay involved through close and into the next phase of growth",
  },
];

const valueDelivered = [
  {
    title: "Financial models built for multi-location and practice-based businesses",
    description: "",
  },
  {
    title: "Valuation-ready materials for sale or investment",
    description: "",
  },
  {
    title: "Faster diligence cycles because the numbers are already buyer-ready",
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
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
    caption:
      "Fractional CFO support for a longevity clinic network, tightening burn rate and building real-time cash visibility",
  },
  {
    image:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80",
    caption:
      "M&A strategy for a fertility clinic platform, screening 100+ targets and structuring $10M for deployment",
  },
  {
    image:
      "https://images.unsplash.com/photo-1505576391880-b3f9d713dc4f?auto=format&fit=crop&w=800&q=80",
    caption:
      "Buy-side M&A support for a cosmetic clinics group",
  },
  {
    image:
      "https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&w=800&q=80",
    caption:
      "Roll-up structuring for a senior healthcare platform",
  },
];

export default function Healthcare() {
  return (
    <Layout>
      <Helmet>
        <title>
          Healthcare | Zenith — Financial Infrastructure for Healthcare That Scales
        </title>
        <meta
          name="description"
          content="Zenith builds financial infrastructure for healthcare practices and platforms, from multi-location reporting to acquisition-ready financials."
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
              Financial Infrastructure for Healthcare That Scales.
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative w-full aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-border"
          >
            <img
              src="https://images.pexels.com/photos/8940023/pexels-photo-8940023.jpeg?cs=srgb&dl=pexels-vlada-karpovich-8940023.jpg&fm=jpg"
              alt="Wellness and healthcare clinic interior"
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
                Healthcare practices and platforms grow fast but often lack the financial structure investors and acquirers expect. Location-level profitability, valuation positioning, and reporting gaps get left to chance until a sale or raise is already underway.
              </p>
              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed">
                Zenith builds that infrastructure directly, from multi-location reporting to acquisition-ready financials, whether the client is a single practice preparing to scale or a platform preparing for sale.
              </p>
              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed">
                That means financial models built for how healthcare practices actually operate, and materials that hold up under buyer or investor scrutiny.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <FoundersDealWith title="What Healthcare Founders Deal With" items={healthcarePains} />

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
              Our Healthcare{" "}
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
            src="https://static.vecteezy.com/system/resources/thumbnails/036/212/975/small_2x/ai-generated-relaxation-and-harmony-in-nature-candlelit-spa-generated-by-ai-free-photo.jpg"
            alt="Medical practice and wellness interior"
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
                header: "Single-Location / Early",
                bullets: [
                  "Financial Model & Reporting Setup",
                  "Cash Flow & Burn Analysis",
                  "Growth Capital Readiness",
                  "Valuation Baseline",
                ],
              },
              {
                header: "Multi-Location / Growth",
                bullets: [
                  "Location-Level Profitability Model",
                  "Investor-Ready Data Room",
                  "Debt or Equity Structuring",
                  "Partnership Structuring",
                ],
              },
              {
                header: "Sale / Institutional Scale",
                bullets: [
                  "Buyer-Ready Financial Package",
                  "M&A Diligence Support",
                  "Valuation Positioning",
                  "Warm Buyer or Investor Introductions",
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
