import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import { ArrowRight, Check } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export interface IndustryPageProps {
  title: string;
  subhead: string;
  body: string;
  whatWeHandle: string[];
  statLabels: [string, string, string];
  /** Placeholder stat values — replace with real numbers when available. */
  statValues?: [string, string, string];
  metaDescription?: string;
}

export function IndustryPage({
  title,
  subhead,
  body,
  whatWeHandle,
  statLabels,
  // PLACEHOLDER VALUES — swap these for real numbers when available.
  statValues = ["XXX+", "$XXXM+", "XXX+"],
  metaDescription,
}: IndustryPageProps) {
  return (
    <Layout>
      <Helmet>
        <title>{title} | Zenith</title>
        <meta name="description" content={metaDescription ?? subhead} />
      </Helmet>

      {/* HERO */}
      <section className="pt-10 pb-14 md:pt-14 md:pb-20">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <p className="body-sm uppercase tracking-[0.2em] text-muted-foreground mb-6">
                Industries · {title}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
                {title}
              </h1>
              <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-relaxed">
                {subhead}
              </p>
              <p className="text-foreground/80 mt-4 max-w-2xl text-lg leading-relaxed">
                {body}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              {/* PLACEHOLDER STATS — replace numbers with real values when available. */}
              <div className="bg-foreground rounded-2xl p-8">
                <p className="text-xs font-medium text-background/50 uppercase tracking-wider mb-6">
                  Track Record
                </p>
                <div className="space-y-6">
                  {statLabels.map((label, i) => (
                    <div
                      key={label}
                      className={i === 0 ? "" : "border-t border-background/10 pt-6"}
                    >
                      <p className="font-serif text-3xl font-medium text-background tracking-tight">
                        {statValues[i]}
                      </p>
                      <p className="text-sm text-background/60 mt-1">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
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
                  key={item}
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
