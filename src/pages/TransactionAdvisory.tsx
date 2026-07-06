import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import {
  ArrowRight,
  Landmark,
  TrendingUp,
  GitMerge,
  Globe,
  Layers,
  ClipboardList,
  Users,
  ShieldCheck,
  Compass,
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
    text: "Founders don't know which capital structure fits their stage until it's too late",
  },
  {
    icon: Users,
    text: "Deal terms get set by whoever's in the room, not by what's actually right for the company",
  },
  {
    icon: Layers,
    text: "Multiple financing options exist, but no one is helping compare them side by side",
  },
  {
    icon: ClipboardList,
    text: "Poor preparation kills deals before they reach the table",
  },
  {
    icon: ShieldCheck,
    text: "Founders navigate debt, equity, and M&A processes without anyone who's done all three",
  },
];

const whatWeDo = [
  "Structure and close debt raises",
  "Structure and close growth-stage equity raises",
  "Advise on M&A transactions, both buy-side and sell-side",
  "Prepare companies for pre-IPO readiness",
  "Support founders across the full transaction lifecycle, from planning to close",
];

const caseStudies = [
  { metric: "2.5M", description: "Helped a fintech company raise 2.5M in seed equity." },
  { metric: "25M", description: "Helped a biotech company raise 25M in Series B funding." },
  { metric: "500M", description: "Helped raise 500M project finance to build a steel production plant." },
  { metric: "20M", description: "Helped a graphite processing plant in Southeast Asia raise 20M in capital." },
  { metric: "ASX", description: "Supported an Australian graphite mining company through a pre-IPO listing on the ASX." },
  { metric: "Amer", description: "Assisted a family office buying a government-authorized service hub." },
];

const capabilities = [
  {
    icon: Landmark,
    title: "Debt",
    description: "Working capital facilities, term loans, refinancing, and structured credit.",
    href: "/debt",
  },
  {
    icon: TrendingUp,
    title: "Growth Stage Equity",
    description: "Growth and expansion capital raises, matched to the right investors.",
    href: "/growth-equity",
  },
  {
    icon: GitMerge,
    title: "M&A",
    description: "Buy-side and sell-side support, from targeting through close.",
    href: "/ma-transaction-advisory",
  },
  {
    icon: Globe,
    title: "Pre-IPO",
    description: "Readiness, structuring, and positioning ahead of a public listing.",
    href: "/pre-ipo",
  },
];

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=2000&q=80";
const MID_IMAGE =
  "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=2400&q=80";

export default function TransactionAdvisory() {
  return (
    <Layout>
      <Helmet>
        <title>Transaction Advisory | Zenith</title>
        <meta
          name="description"
          content="Debt, equity, M&A, and pre-IPO execution for companies that need capital moving, not paperwork sitting."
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
              Transaction Advisory.
            </h1>
            <p className="text-foreground/80 mt-6 max-w-2xl text-lg leading-relaxed">
              Debt, equity, M&A, and pre-IPO execution for companies that need capital moving, not paperwork sitting.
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
              alt="Executives closing a deal at a boardroom table"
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
              What Companies Deal With When{" "}
              <span className="italic-emphasis">Raising or Closing a Deal</span>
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
              <span className="italic-emphasis">transaction execution.</span>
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
            alt="Deal negotiation and closing at the table"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </motion.div>
      </section>

      {/* CASE STUDIES */}
      <CaseStudies items={caseStudies} />

      {/* CAPABILITIES */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Capabilities</SectionLabel>
            <h2 className="heading-lg mt-4">
              Four core{" "}
              <span className="italic-emphasis">transaction capabilities</span>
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
                >
                  <Link
                    to={area.href}
                    className="group block border border-border rounded-2xl p-8 md:p-10 bg-background shadow-sm hover:border-foreground/40 hover:shadow-lg transition-all duration-300 h-full"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="w-14 h-14 rounded-xl bg-muted/60 flex items-center justify-center shrink-0">
                        <Icon className="w-7 h-7 text-foreground/70" />
                      </div>
                      <ArrowRight className="w-6 h-6 text-muted-foreground mt-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                    <h3 className="font-serif text-xl md:text-2xl font-medium mt-5">
                      {area.title}
                    </h3>
                    <p className="text-muted-foreground mt-3 text-lg leading-relaxed">
                      {area.description}
                    </p>
                  </Link>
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
              Ready to Move Capital?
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
