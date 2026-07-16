import { Layout } from "@/components/Layout";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import { Check, ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { ProgrammaticPageData } from "@/data/programmatic-pages";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

interface ProgrammaticPageProps {
  page: ProgrammaticPageData;
}

export default function ProgrammaticPage({ page }: ProgrammaticPageProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <Layout>
      <Helmet>
        <title>{page.title}</title>
        <meta name="description" content={page.metaDescription} />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      {/* HERO — answer first */}
      <section className="pt-10 pb-8 md:pt-14 md:pb-12">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="body-sm uppercase tracking-[0.2em] text-muted-foreground mb-6">
              {page.kicker}
            </p>
            <h1 className="heading-xl">{page.h1}</h1>
            <p className="body-lg text-foreground/80 mt-6 max-w-3xl">{page.intro}</p>
          </motion.div>
        </div>
      </section>

      {/* METRICS */}
      <section className="py-12 md:py-16 border-t border-border">
        <div className="container-narrow">
          <motion.div {...fadeUp}>
            <SectionLabel>{page.kind === "industry" ? "The Numbers" : "The Bar"}</SectionLabel>
            <h2 className="heading-lg mt-2">{page.metricsHeading}</h2>
            <ul className="mt-8 space-y-5">
              {page.metrics.map((m) => (
                <li key={m.name} className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-foreground/50 mt-1 shrink-0" />
                  <p className="text-foreground/80 text-lg leading-relaxed">
                    <strong className="font-semibold text-foreground">{m.name}</strong> — {m.why}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* DILIGENCE TRAPS */}
      <section className="py-12 md:py-16 border-t border-border">
        <div className="container-narrow">
          <motion.div {...fadeUp}>
            <SectionLabel>Due Diligence</SectionLabel>
            <h2 className="heading-lg mt-2">{page.trapsHeading}</h2>
            <div className="mt-8 space-y-6">
              {page.traps.map((t, i) => (
                <div key={i} className="zenith-card">
                  <p className="text-foreground text-base md:text-lg font-medium leading-relaxed">
                    {i + 1}. {t.trap}
                  </p>
                  <p className="text-muted-foreground text-base leading-relaxed mt-3">
                    <span className="font-semibold text-foreground/70">What it costs:</span>{" "}
                    {t.cost}
                  </p>
                  <p className="text-muted-foreground text-base leading-relaxed mt-2">
                    <span className="font-semibold text-foreground/70">The pre-emption:</span>{" "}
                    {t.fix}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROOF */}
      <section className="py-12 md:py-16 border-t border-border">
        <div className="container-narrow">
          <motion.div {...fadeUp}>
            <SectionLabel>Who You Get</SectionLabel>
            <h2 className="heading-lg mt-2">
              Operators, <span className="italic-emphasis text-foreground/60">not advisors.</span>
            </h2>
            <p className="body-lg text-foreground/80 mt-6 max-w-3xl">
              Zenith's bench includes operators with $200M IPO M&A experience and the former CFO
              of CoreWeave ($23B IPO) — matched to your industry and stage, not assigned from a
              generalist pool. You get someone who has already built what you're building.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-16 border-t border-border">
        <div className="container-narrow">
          <motion.div {...fadeUp}>
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="heading-lg mt-2">Common questions</h2>
            <Accordion type="single" collapsible className="w-full mt-6">
              {page.faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left body-lg font-medium">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="body-md text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding border-t border-border">
        <div className="container-narrow text-center">
          <motion.div {...fadeUp}>
            <h2 className="heading-lg">Fix it before an investor finds it.</h2>
            <p className="body-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Book a free 20-minute Transaction Readiness Audit — the 3 things that would flag in
              your diligence, before an investor finds them.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="zenith" size="lg" asChild>
                <Link to="/contact">
                  Book a Transaction Readiness Audit
                  <span className="ml-1">›</span>
                </Link>
              </Button>
              <Button variant="zenith-ghost" size="lg" asChild>
                <Link to="/transaction-readiness-score">
                  Get your Transaction Readiness Score
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* RELATED / INTERLINKS */}
      <section className="py-10 md:py-12 border-t border-border">
        <div className="container-narrow">
          <p className="body-sm uppercase tracking-[0.2em] text-muted-foreground mb-5">
            {page.kind === "industry" ? "Related industries" : "Explore"}
          </p>
          <div className="flex flex-wrap gap-3">
            {page.related.map((r) => (
              <Link key={r.path} to={r.path} className="service-pill">
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
