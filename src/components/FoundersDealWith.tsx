import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/section-label";

export interface PainPoint {
  problem: string;
  help: string;
}

interface Props {
  title: string;
  items: PainPoint[];
}

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function FoundersDealWith({ title, items }: Props) {
  return (
    <section className="py-14 md:py-20 border-t border-border">
      <div className="container-wide">
        <motion.div {...fadeUp} className="max-w-3xl mb-12 md:mb-16">
          <SectionLabel>Founder Reality</SectionLabel>
          <h2 className="heading-lg mt-4">{title}</h2>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="border border-border rounded-xl overflow-hidden bg-background shadow-sm"
            >
              <div className="p-6 md:p-8 border-b border-border">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  Problem
                </div>
                <p className="font-serif text-lg md:text-xl leading-snug text-foreground">
                  {item.problem}
                </p>
              </div>
              <div className="p-6 md:p-8 bg-muted/30">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  How We Help
                </div>
                <p className="text-foreground/80 leading-relaxed">
                  {item.help}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
