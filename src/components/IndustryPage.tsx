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
  /** Optional Unsplash (or other) image URLs used for hero side image and mid-page feature. */
  heroImage?: string;
  heroImageAlt?: string;
  midImage?: string;
  midImageAlt?: string;
  midImageCaption?: string;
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
  heroImage,
  heroImageAlt,
  midImage,
  midImageAlt,
  midImageCaption,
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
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
