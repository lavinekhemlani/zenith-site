import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import {
  ArrowRight,
  Check,
  TrendingDown,
  Layers,
  FileWarning,
  AlertTriangle,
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
    icon: TrendingDown,
    text: "Consumer brands scale revenue fast but margins lag, and founders don't have the financial infrastructure to show investors a clean path to profitability",
  },
  {
    icon: Layers,
    text: "Multi-channel businesses struggle to prove channel-level profitability, so investors can't tell which parts of the business actually work",
  },
  {
    icon: FileWarning,
    text: "Brands raising growth capital often don't have the reporting structure institutional investors expect, which slows or kills deals",
  },
  {
    icon: AlertTriangle,
    text: "Founders default to overly generous terms or expensive debt because they don't have someone structuring the raise on their side",
  },
  {
    icon: Clock,
    text: "Restructuring conversations get delayed until the business is in distress, when better options existed earlier",
  },
];

const whatWeDo = [
  "Structure growth equity and debt raises for consumer brands",
  "Build channel-specific financial models that show investors where the real margin sits",
  "Support brand restructuring, including renegotiating terms and repositioning the business for a stronger raise",
  "Advise on growth strategy tied directly to what makes a business fundable",
  "Prepare consumer brands for exit or next-round readiness",
];

const capabilities = [
  {
    title: "Growth Equity & Debt Raises",
    desc: "Structure growth equity and debt raises tailored to consumer brand trajectories.",
  },
  {
    title: "Channel-Level Modeling",
    desc: "Build channel-specific financial models that show investors where the real margin sits.",
  },
  {
    title: "Brand Restructuring",
    desc: "Support restructuring, including renegotiating terms and repositioning the business for a stronger raise.",
  },
  {
    title: "Growth Strategy Advisory",
    desc: "Advise on growth strategy tied directly to what makes a consumer business fundable.",
  },
  {
    title: "Exit & Round Readiness",
    desc: "Prepare consumer brands for exit or next-round readiness with investor-grade materials.",
  },
  {
    title: "Consumer Sector Expertise",
    desc: "Deep expertise in unit economics, inventory discipline, and customer acquisition efficiency.",
  },
];

const comparisonRows = [
  { old: "Sends a memo, then leaves", zenith: "Joins your team and executes" },
  { old: "Fills gaps after you feel them", zenith: "Deploys ahead of every milestone" },
  { old: "One generic playbook for everyone", zenith: "Matched to your exact stage" },
  { old: "Hands off at the finish line", zenith: "Arrives with real relationships" },
];

export default function Consumer() {
  return (
    <Layout>
      <Helmet>
        <title>Consumer | Zenith</title>
        <meta
          name="description"
          content="Financial infrastructure for consumer brands and direct-to-consumer businesses."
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
              Industries · Consumer
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
              Turning Great Brands Into{" "}
              <span className="italic-emphasis text-foreground/60">Great Leaders</span>.
            </h1>
            <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-relaxed">
              Financial infrastructure for consumer brands and direct-to-consumer businesses.
            </p>
            <p className="text-foreground/80 mt-4 max-w-2xl text-lg leading-relaxed">
              Consumer businesses live and die by unit economics, inventory discipline, and customer acquisition efficiency. We help brands understand exactly where their margin comes from and how to scale it profitably.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative w-full aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-border"
          >
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80"
              alt="Modern consumer retail store interior"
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
              What Consumer Brands{" "}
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
                  <p className="text-foreground/80 text-base leading-relaxed">
                    {card.text}
                  </p>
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
                  <span className="text-foreground/80 text-lg leading-relaxed">
                    {item}
                  </span>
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
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80"
            alt="Consumer goods warehouse and e-commerce operations"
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
              <span className="italic-emphasis">
                Welcome Embedded Operators.
              </span>
            </h2>
          </motion.div>

          <div className="max-w-5xl mx-auto overflow-hidden rounded-xl border border-border shadow-2xl">
            <div className="grid grid-cols-2 bg-foreground text-background">
              <div className="p-4 md:p-6 border-r border-background/10">
                <p className="font-sem fonts text-base md:text-lg tracking-tight">
                  The Old Way
                </p>
              </div>
              <div className="p-4 md:p-6">
                <p className="font-serif font-medium text-base md:text-lg tracking-tight">
                  Zenith
                </p>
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
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {row.old}
                  </p>
                </div>
                <div className="p-4 md:p-6">
                  <p className="text-sm md:text-base text-foreground leading-relaxed font-medium">
                    {row.zenith}
                  </p>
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
                <h3 className="font-serif text-lg md:text-xl font-medium mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <CaseStudies
        items={[
          {
            metric: "30M",
            description:
              "Helped a consumer brand raise 30M to date through a restructuring process.",
          },
          {
            metric: "Scale",
            description:
              "Helped a consumer brand scale through growth strategy and financial planning.",
          },
        ]}
      />

      {/* CLOSING CTA */}
      <section className="py-14 md:py-20 bg-foreground">
        <div className="container-narrow text-center">
          <motion.div {...fadeUp}>
            <Button
              variant="zenith-cta"
              size="xl"
              asChild
              className="group"
            >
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
