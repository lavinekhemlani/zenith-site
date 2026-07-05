import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/section-label";

export interface CaseStudyItem {
  /** Large bold serif hook — e.g. "2.5M", "$500M", "25M". */
  metric: string;
  /** Full outcome sentence displayed below the metric. */
  description: string;
}

interface CaseStudiesProps {
  items: CaseStudyItem[];
  eyebrow?: string;
  heading?: React.ReactNode;
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export function CaseStudies({
  items,
  eyebrow = "Case Studies",
  heading = (
    <>
      Selected <span className="italic-emphasis">Engagements</span>
    </>
  ),
}: CaseStudiesProps) {
  if (!items?.length) return null;

  return (
    <section className="py-14 md:py-20 border-t border-border bg-foreground text-background">
      <div className="container-wide">
        <motion.div {...fadeUp} className="max-w-3xl mb-12 md:mb-16">
          <SectionLabel className="text-background/60">{eyebrow}</SectionLabel>
          <h2 className="heading-lg mt-4 text-background">{heading}</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="border border-background/15 rounded-xl p-8 md:p-10 bg-background/[0.03] backdrop-blur-sm flex flex-col"
            >
              <p className="font-serif font-medium tracking-tight leading-none text-background text-6xl md:text-7xl lg:text-8xl">
                {item.metric}
              </p>
              <p className="mt-8 md:mt-10 text-background/70 text-base md:text-lg leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
