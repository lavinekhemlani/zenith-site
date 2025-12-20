import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";

const comparisonRows = [
  { label: "Monthly cost", zenith: "$2,500/mo", fullTime: "$200K+/year", bookkeeper: "$3K–8K/mo" },
  { label: "Time to start", zenith: "24 hours", fullTime: "3–6 months", bookkeeper: "2–4 weeks" },
  { label: "Strategic guidance", zenith: true, fullTime: true, bookkeeper: false },
  { label: "Fundraising support", zenith: true, fullTime: "Limited", bookkeeper: false },
  { label: "M&A preparation", zenith: true, fullTime: "Limited", bookkeeper: false },
  { label: "AI-powered tools", zenith: true, fullTime: false, bookkeeper: false },
  { label: "Full finance team", zenith: true, fullTime: false, bookkeeper: false },
];

function CellValue({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-foreground text-background">
        <Check className="w-3.5 h-3.5" strokeWidth={3} />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-muted text-muted-foreground">
        <X className="w-3.5 h-3.5" strokeWidth={2} />
      </span>
    );
  }
  return <span className="body-sm">{value}</span>;
}

export function ComparisonSection() {
  return (
    <section className="section-padding bg-zenith-light-gray relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.03 }}
          viewport={{ once: true }}
          className="absolute top-20 left-10 w-72 h-72 rounded-full bg-foreground blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.02 }}
          viewport={{ once: true }}
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-foreground blur-3xl"
        />
      </div>

      <div className="container-wide relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <SectionLabel>Comparison</SectionLabel>
          <h2 className="heading-lg">
            Why founders choose <span className="italic-emphasis">Zenith</span>.
          </h2>
          <p className="body-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Get elite finance expertise in 24 hours, not 2 weeks. For a fraction of the cost.
          </p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl mx-auto"
        >
          <div className="rounded-2xl bg-background/80 backdrop-blur-sm border border-border/40 shadow-lg overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-4 gap-4 p-4 md:p-6 bg-muted/30 border-b border-border/40">
              <div className="body-sm text-muted-foreground font-medium">Feature</div>
              <div className="text-center">
                <span className="inline-block px-3 py-1 rounded-full bg-foreground text-background text-sm font-medium">
                  Zenith
                </span>
              </div>
              <div className="text-center body-sm text-muted-foreground font-medium">Full-Time CFO</div>
              <div className="text-center body-sm text-muted-foreground font-medium">Bookkeeper</div>
            </div>

            {/* Table Rows */}
            {comparisonRows.map((row, idx) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + idx * 0.05 }}
                className={`grid grid-cols-4 gap-4 p-4 md:px-6 md:py-4 items-center ${
                  idx !== comparisonRows.length - 1 ? "border-b border-border/20" : ""
                }`}
              >
                <div className="body-sm font-medium">{row.label}</div>
                <div className="text-center">
                  <CellValue value={row.zenith} />
                </div>
                <div className="text-center text-muted-foreground">
                  <CellValue value={row.fullTime} />
                </div>
                <div className="text-center text-muted-foreground">
                  <CellValue value={row.bookkeeper} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom stat */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-full bg-background/80 backdrop-blur-sm border border-border/40 shadow-md">
            <span className="w-2 h-2 rounded-full bg-foreground animate-pulse" />
            <p className="body-md">
              Average client saves <span className="font-semibold">$175K/year</span> vs hiring full-time
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
