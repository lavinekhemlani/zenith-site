import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import {
  ArrowRight,
  Compass,
  Layers,
  Users,
  ShieldCheck,
  TrendingDown,
  GitMerge,
  FileCheck,
  Handshake,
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
    icon: Compass,
    text: "Buyers and sellers often don't have a clear valuation story going into negotiations",
  },
  {
    icon: Layers,
    text: "Deal structuring gets rushed, leaving value on the table for one side",
  },
  {
    icon: Users,
    text: "Family offices and private buyers often lack the advisory support institutional buyers have",
  },
  {
    icon: ShieldCheck,
    text: "Complex deal terms get missed without experienced negotiation on the buyer or seller's side",
  },
  {
    icon: TrendingDown,
    text: "Poor preparation leads to deals falling through late in the process",
  },
];

const whatWeDo = [
  "Advise on buy-side and sell-side M&A transactions",
  "Support family offices and private buyers through acquisitions",
  "Structure deal terms to protect value for our client",
  "Build valuation and deal materials for negotiation",
  "Guide transactions from initial interest through close",
];

const caseStudies = [
  { metric: "Amer", description: "Assisted a family office in buying a government-authorized service hub." },
  { metric: "100+", description: "Screened 100+ fertility clinics and structured 10M for deployment across acquisition targets" },
  { metric: "E-Commerce", description: "Supported an e-commerce and apparel business through an acquisition process" },
  { metric: "Cosmetic", description: "Led buy-side M&A support for a cosmetic clinics group" },
  { metric: "Healthcare", description: "Supported an infertility-focused healthcare business through an acquisition" },
  { metric: "Enterprise", description: "Structured a roll-up strategy for an enterprise software consolidation platform" },
  { metric: "Senior Care", description: "Structured a roll-up strategy for a senior healthcare consolidation platform" },
];

const capabilities = [
  {
    icon: GitMerge,
    title: "Buy-Side & Sell-Side Advisory",
    description: "Advise on both sides of M&A transactions, from target identification through close.",
  },
  {
    icon: Users,
    title: "Family Office & Private Buyer Support",
    description: "Dedicated advisory for family offices and private buyers who need institutional-level support.",
  },
  {
    icon: ShieldCheck,
    title: "Deal Structuring & Negotiation",
    description: "Structure deal terms to protect value and negotiate complex terms on behalf of our clients.",
  },
  {
    icon: FileCheck,
    title: "Valuation & Deal Materials",
    description: "Build valuation models and deal materials that withstand scrutiny and anchor negotiations.",
  },
];

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=2000&q=80";
const MID_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2400&q=80";

export default function MAAdvisory() {
  return (
    <Layout>
      <Helmet>
        <title>M&A Advisory | Zenith</title>
        <meta
          name="description"
          content="Buy-side and sell-side M&A advisory for companies, family offices, and private buyers."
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
              M&A Advisory.
            </h1>
            <p className="text-foreground/80 mt-6 max-w-2xl text-lg leading-relaxed">
              Buy-side and sell-side M&A advisory for companies, family offices, and private buyers.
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
              alt="Corporate acquisition meeting and business handshake"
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
              <span className="italic-emphasis">During M&A</span>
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
              Full-lifecycle{" "}
              <span className="italic-emphasis">M&A execution.</span>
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
            alt="Deal negotiation and closing in a boardroom"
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
                old: "No clear valuation story going into negotiations",
                zenith: "Build valuation and deal materials before the first conversation",
              },
              {
                old: "Deal structuring gets rushed, leaving value on the table",
                zenith: "Structure terms to protect value for our client",
              },
              {
                old: "Family offices and private buyers lack advisory support",
                zenith: "Dedicated advisory for family offices and private buyers",
              },
              {
                old: "Deals fall through late in the process from poor preparation",
                zenith: "Guide transactions from initial interest through close",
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
              <span className="italic-emphasis">M&A capabilities</span>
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
              Ready to Execute an M&A Transaction?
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
