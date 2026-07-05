import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import { ArrowRight, Check, Landmark } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const whatWeHandle = [
  "Financial modeling built for lender diligence",
  "Lender outreach and process management",
  "Term negotiation",
  "Refinancing and restructuring",
];

export default function DebtAdvisory() {
  return (
    <Layout>
      <Helmet>
        <title>Debt Advisory | Zenith</title>
        <meta name="description" content="Speed and hands on execution on working capital, term loans, refinancing, and structured credit." />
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
              Debt Advisory
            </h1>
            <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-relaxed">
              Speed and hands on execution on working capital, term loans, refinancing, and structured credit.
            </p>
            <p className="text-foreground/80 mt-4 max-w-2xl text-lg leading-relaxed">
              We help businesses raise and restructure debt: working capital facilities, term loans, refinancing, and structured credit. We build the financial model and materials lenders actually want to see, run the outreach process, and manage negotiation through to close.
            </p>
          </motion.div>
        </div>
      </section>

      {/* WHAT WE HANDLE */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="max-w-4xl">
            <SectionLabel>Capabilities</SectionLabel>
            <h2 className="heading-lg mt-4">
              What We <span className="italic-emphasis">Handle</span>
            </h2>
            <ul className="mt-8 space-y-4">
              {whatWeHandle.map((item, i) => (
                <motion.li
                  key={i}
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

      {/* PROOF POINT */}
      <section className="py-14 md:py-20 border-t border-border bg-muted/30">
        <div className="container-wide">
          <motion.div {...fadeUp} className="max-w-4xl">
            <SectionLabel>Proof Point</SectionLabel>
            <div className="mt-6 border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-muted/60 flex items-center justify-center shrink-0">
                  <Landmark className="w-5 h-5 text-foreground/70" />
                </div>
                <p className="text-foreground/80 text-lg leading-relaxed">
                  Advised a regional operating business on a multi-million dollar credit facility refinancing, coordinating between the client's finance team and lender counsel to compress a multi-month process into weeks.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="py-14 md:py-20 bg-foreground">
        <div className="container-narrow text-center">
          <motion.div {...fadeUp}>
            <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight leading-[1.1] text-background">
              Ready to Restructure or Raise Debt?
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
