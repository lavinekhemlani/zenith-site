import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";

const comparisonData = {
  zenith: [
    "Starting at $2,500/month",
    "Active delivery in 24 hours",
    "Full Finance team + AI tools",
    "Fundraising, M&A, forecasting, scenario modeling",
  ],
  fullTime: [
    "$200K+ annual salary + benefits + equity",
    "3–6 month search + onboarding",
    "Single person's expertise",
    "Limited to their individual experience",
  ],
  bookkeeper: [
    "$3K–8K/month (books only)",
    "2–4 weeks (limited scope)",
    "Transactional accounting only",
    "Historical data tracking",
  ],
};

export function ComparisonSection() {
  return (
    <section className="section-padding bg-zenith-light-gray">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <SectionLabel>Comparison</SectionLabel>
          <h2 className="heading-lg">
            Why founders choose <span className="italic-emphasis">Zenith</span>.
          </h2>
          <p className="body-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
            Get elite finance expertise in 24 hours, not 2 weeks. For a fraction of the cost. With zero hiring risk.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Zenith Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="zenith-card bg-background"
          >
            <h3 className="heading-sm mb-6">Zenith</h3>
            <ul className="space-y-4">
              {comparisonData.zenith.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-foreground mt-0.5 flex-shrink-0" />
                  <span className="body-sm">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Full-Time CFO Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="zenith-card"
          >
            <h3 className="heading-sm mb-6">Full-Time CFO</h3>
            <ul className="space-y-4">
              {comparisonData.fullTime.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Minus className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <span className="body-sm text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Bookkeeper Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="zenith-card"
          >
            <h3 className="heading-sm mb-6">Bookkeeper</h3>
            <ul className="space-y-4">
              {comparisonData.bookkeeper.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Minus className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <span className="body-sm text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 text-center"
        >
          <div className="inline-block zenith-card bg-background">
            <p className="body-md">
              Average client saves <span className="font-semibold">$175K/year</span> vs hiring full-time
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
