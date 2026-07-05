import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import { ArrowRight, Check, Quote } from "lucide-react";
import { CaseStudies, type CaseStudyItem } from "@/components/CaseStudies";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface PackageLandingProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  metaTitle: string;
  metaDescription: string;
  pullQuote?: string;
  whoFor: { intro: string; items: string[]; situations?: string[] };
  painPointsSubtitle?: React.ReactNode;
  painPoints: { heading: string; quotes: string[] }[];
  costTable?: { heading: string; intro: string; rows: { gap: string; impact: string }[]; close?: string };
  delivers: { heading: string; intro?: string; highlight?: string; phases: { label: string; bullets: string[] }[] };
  pricing: { subtitle?: React.ReactNode; rows: { structure: string; amount: string; when: string }[]; example: string[]; note?: string; footnote?: string };
  proofPoints: string[];
  faqs?: { q: string; a: string }[];
  closingHeadline: React.ReactNode;
  caseStudies?: CaseStudyItem[];
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export function PackageLanding(p: PackageLandingProps) {
  return (
    <Layout>
      <Helmet>
        <title>{p.metaTitle}</title>
        <meta name="description" content={p.metaDescription} />
      </Helmet>

      {/* HERO */}
      <section className="pt-10 pb-14 md:pt-14 md:pb-20">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="body-sm uppercase tracking-[0.2em] text-muted-foreground mb-6">{p.eyebrow}</p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
                {p.title}
              </h1>
              <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-relaxed">{p.subtitle}</p>
              <div className="mt-10">
                <Button variant="zenith-cta" size="xl" asChild className="group">
                  <Link to="/contact">
                    Book a Discovery Call
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="hidden lg:block">
              <img src={p.heroImage} alt={p.heroAlt} className="w-full rounded-2xl shadow-2xl" width={1280} height={960} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* PULL QUOTE */}
      {p.pullQuote && (
        <section className="py-14 md:py-20 border-t border-border bg-muted/30">
          <div className="container-narrow text-center">
            <motion.div {...fadeUp}>
              <Quote className="w-10 h-10 mx-auto mb-6 text-zenith-lime" />
              <p className="font-serif text-2xl md:text-3xl lg:text-4xl font-medium leading-tight italic-emphasis text-foreground/90">
                {p.pullQuote}
              </p>
            </motion.div>
          </div>
        </section>
      )}

      {/* WHO IT'S FOR */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            <motion.div {...fadeUp}>
              <SectionLabel>Who It's For</SectionLabel>
              <h2 className="heading-lg mt-4">{p.whoFor.intro}</h2>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
              <ul className="space-y-3">
                {p.whoFor.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-zenith-lime mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
              {p.whoFor.situations && p.whoFor.situations.length > 0 && (
                <div className="mt-8 pt-6 border-t border-border">
                  <p className="body-sm uppercase tracking-[0.15em] text-muted-foreground mb-4">Common situations</p>
                  <ul className="space-y-3">
                    {p.whoFor.situations.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-zenith-lime mt-0.5 shrink-0" />
                        <span className="text-foreground/80">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* PAIN POINTS */}
      <section className="py-14 md:py-20 bg-muted/30 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-10">
            <SectionLabel>What We Hear</SectionLabel>
            <h2 className="heading-lg mt-4">
              {p.painPointsSubtitle ?? <>The exact words <span className="italic-emphasis">owners use.</span></>}
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {p.painPoints.map((g, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="border border-border rounded-xl p-6 md:p-8 bg-background"
              >
                <p className="body-sm uppercase tracking-[0.15em] text-muted-foreground mb-4">{g.heading}</p>
                <ul className="space-y-3">
                  {g.quotes.map((q, j) => (
                    <li key={j} className="text-foreground/80 italic">"{q}"</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COST OF NOT */}
      {p.costTable && (
        <section className="py-14 md:py-20 border-t border-border">
          <div className="container-wide">
            <motion.div {...fadeUp} className="max-w-3xl mb-10">
              <SectionLabel>The Real Cost</SectionLabel>
              <h2 className="heading-lg mt-4">{p.costTable.heading}</h2>
              <p className="body-md text-muted-foreground mt-4">{p.costTable.intro}</p>
            </motion.div>
            <motion.div {...fadeUp} className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full">
                <thead className="bg-muted/40">
                  <tr>
                    <th className="text-left p-4 font-serif text-base font-medium">Gap</th>
                    <th className="text-left p-4 font-serif text-base font-medium">Impact</th>
                  </tr>
                </thead>
                <tbody>
                  {p.costTable.rows.map((r, i) => (
                    <tr key={i} className="border-t border-border">
                      <td className="p-4 text-foreground/80">{r.gap}</td>
                      <td className="p-4 text-muted-foreground">{r.impact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
            {p.costTable.close && (
              <motion.p {...fadeUp} className="body-md text-foreground font-medium mt-8 max-w-3xl">
                {p.costTable.close}
              </motion.p>
            )}
          </div>
        </section>
      )}

      {/* WHAT IT DELIVERS */}
      <section className="py-14 md:py-20 bg-muted/30 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-10 max-w-3xl mx-auto">
            <SectionLabel>What You Get</SectionLabel>
            <h2 className="heading-lg mt-4">{p.delivers.heading}</h2>
            {p.delivers.intro && <p className="body-md text-muted-foreground mt-4">{p.delivers.intro}</p>}
            {p.delivers.highlight && (
              <p className="mt-6 inline-block border-l-2 border-zenith-lime pl-4 text-left font-serif text-lg md:text-xl text-foreground/90 italic-emphasis">
                {p.delivers.highlight}
              </p>
            )}
          </motion.div>
          <div className="space-y-5 max-w-4xl mx-auto">
            {p.delivers.phases.map((phase, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className="border border-border rounded-xl p-7 md:p-9 bg-background shadow-sm"
              >
                <div className="flex items-baseline gap-4 mb-5">
                  <span className="font-serif text-3xl text-zenith-lime font-medium">0{i + 1}</span>
                  <h3 className="font-serif text-xl md:text-2xl font-medium">{phase.label}</h3>
                </div>
                <ul className="space-y-3">
                  {phase.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-zenith-lime mt-0.5 shrink-0" />
                      <span className="text-foreground/80">{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-10">
            <SectionLabel>Pricing</SectionLabel>
            <h2 className="heading-lg mt-4">
              {p.pricing.subtitle ?? <>Transparent <span className="italic-emphasis">structure.</span></>}
            </h2>
          </motion.div>
          <motion.div {...fadeUp} className="overflow-x-auto rounded-xl border border-border max-w-4xl mx-auto">
            <table className="w-full">
              <thead className="bg-muted/40">
                <tr>
                  <th className="text-left p-4 font-serif text-base font-medium">Structure</th>
                  <th className="text-left p-4 font-serif text-base font-medium">Amount</th>
                  <th className="text-left p-4 font-serif text-base font-medium">When paid</th>
                </tr>
              </thead>
              <tbody>
                {p.pricing.rows.map((r, i) => (
                  <tr key={i} className="border-t border-border">
                    <td className="p-4 text-foreground/90 font-medium">{r.structure}</td>
                    <td className="p-4 text-foreground/80">{r.amount}</td>
                    <td className="p-4 text-muted-foreground">{r.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
          <motion.div {...fadeUp} className="max-w-4xl mx-auto mt-10 grid md:grid-cols-2 gap-6">
            <div className="border border-border rounded-xl p-6 bg-muted/20">
              <p className="body-sm uppercase tracking-[0.15em] text-muted-foreground mb-3">Example economics</p>
              <ul className="space-y-2">
                {p.pricing.example.map((line, i) => (
                  <li key={i} className="text-foreground/80 text-sm">{line}</li>
                ))}
              </ul>
            </div>
            {p.pricing.note && (
              <div className="border border-border rounded-xl p-6 bg-foreground text-background">
                <p className="body-sm uppercase tracking-[0.15em] text-background/50 mb-3">How to think about it</p>
                <p className="text-background/90 text-sm leading-relaxed">{p.pricing.note}</p>
              </div>
            )}
          </motion.div>
          {p.pricing.footnote && (
            <motion.p {...fadeUp} className="max-w-4xl mx-auto mt-6 text-sm text-muted-foreground text-center">
              {p.pricing.footnote}
            </motion.p>
          )}
        </div>
      </section>

      {/* PROOF */}
      <section className="py-14 md:py-20 bg-foreground text-background">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-10">
            <SectionLabel>Why Now</SectionLabel>
            <h2 className="heading-lg mt-4 text-background">The market is moving.</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {p.proofPoints.map((pt, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="border border-background/15 rounded-lg p-5 flex gap-3 items-start"
              >
                <Check className="h-5 w-5 text-zenith-lime mt-0.5 shrink-0" />
                <span className="text-background/85 text-sm leading-relaxed">{pt}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {p.faqs && p.faqs.length > 0 && (
        <section className="py-14 md:py-20 bg-muted/30 border-t border-border">
          <div className="container-narrow">
            <motion.div {...fadeUp} className="text-center mb-10">
              <SectionLabel>FAQ</SectionLabel>
              <h2 className="heading-lg mt-4">Common questions.</h2>
            </motion.div>
            <Accordion type="single" collapsible className="w-full">
              {p.faqs.map((f, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left font-serif text-lg">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground body-md">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      )}

      {p.caseStudies && p.caseStudies.length > 0 && <CaseStudies items={p.caseStudies} />}

      {/* CLOSING CTA */}
      <section className="py-14 md:py-20 bg-foreground">
        <div className="container-narrow text-center">
          <motion.div {...fadeUp}>
            <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight leading-[1.1] text-background">
              {p.closingHeadline}
            </h2>
            <div className="mt-10">
              <Button variant="zenith-cta" size="xl" asChild className="group">
                <Link to="/contact">
                  Book a Discovery Call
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
