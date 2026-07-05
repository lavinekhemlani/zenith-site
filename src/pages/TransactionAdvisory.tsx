import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import { ArrowRight, Landmark, TrendingUp, GitMerge, Globe } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const areas = [
  {
    label: "Debt",
    icon: Landmark,
    description: "Working capital facilities, term loans, refinancing, and structured credit.",
    href: "/debt",
  },
  {
    label: "Growth Stage Equity",
    icon: TrendingUp,
    description: "Growth and expansion capital raises, matched to the right investors.",
    href: "/growth-equity",
  },
  {
    label: "M&A",
    icon: GitMerge,
    description: "Buy-side and sell-side support, from targeting through close.",
    href: "/ma-transaction-advisory",
  },
  {
    label: "Pre-IPO",
    icon: Globe,
    description: "Readiness, structuring, and positioning ahead of a public listing.",
    href: "/pre-ipo",
  },
];

export default function TransactionAdvisory() {
  return (
    <Layout>
      <Helmet>
        <title>Transaction Advisory | Zenith</title>
        <meta name="description" content="Debt, equity, M&A, and pre-IPO execution for companies that need capital moving, not paperwork sitting." />
      </Helmet>

      {/* HERO */}
      <section className="pt-10 pb-14 md:pt-14 md:pb-20">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <p className="body-sm uppercase tracking-[0.2em] text-muted-foreground mb-6">
              Zenith · Transaction Advisory
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
              Transaction Advisory
            </h1>
            <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-relaxed">
              Debt, equity, M&A, and pre-IPO execution for companies that need capital moving, not paperwork sitting.
            </p>
            <p className="text-foreground/80 mt-4 max-w-2xl text-lg leading-relaxed">
              We work alongside management teams through the full transaction process — structuring, materials, outreach, negotiation, and close. No handoffs, no black box.
            </p>
          </motion.div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-14 items-start">
            <motion.div {...fadeUp} className="lg:col-span-2">
              <SectionLabel>Overview</SectionLabel>
              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed mt-6">
                Raising capital or closing a transaction is rarely the hard part. Getting it done on time, with the right terms, and without losing momentum on the rest of the business is. From seed to Series B and beyond, our transaction advisory practice covers four core areas, each staffed by people who've executed these deals themselves, not just advised on them.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              {/* PLACEHOLDER STATS — replace numbers with real values when available. */}
              <div className="bg-foreground rounded-2xl p-8">
                <p className="text-xs font-medium text-background/50 uppercase tracking-wider mb-6">
                  Track Record
                </p>
                <div className="space-y-6">
                  {[
                    { value: "XXX+", label: "Transactions Closed" },
                    { value: "$XXXM+", label: "Capital Raised" },
                    { value: "XX weeks", label: "Average Time to Close" },
                  ].map((stat, i) => (
                    <div
                      key={stat.label}
                      className={i === 0 ? "" : "border-t border-background/10 pt-6"}
                    >
                      <p className="font-serif text-3xl font-medium text-background tracking-tight">
                        {stat.value}
                      </p>
                      <p className="text-sm text-background/60 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4-CARD GRID */}
      <section className="py-14 md:py-20 bg-muted/30 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12">
            <SectionLabel>Areas</SectionLabel>
            <h2 className="heading-lg mt-4">
              Four Core <span className="italic-emphasis">Capabilities</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {areas.map((area, i) => {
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
                    className="group block border border-border rounded-2xl p-8 md:p-10 bg-background shadow-sm hover:border-foreground/40 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="w-14 h-14 rounded-xl bg-muted/60 flex items-center justify-center shrink-0">
                        <Icon className="w-7 h-7 text-foreground/70" />
                      </div>
                      <ArrowRight className="w-6 h-6 text-muted-foreground mt-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                    <h3 className="font-serif text-xl md:text-2xl font-medium mt-5">
                      {area.label}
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
