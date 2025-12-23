import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";

const comparisonRows = [
  { label: "Monthly cost", zenith: "$2.5K–10K/mo", fullTime: "$300K+/year", otherFractional: "$5K–15K/mo" },
  { label: "Blended hourly rate", zenith: "$50–100/hr", fullTime: "$250–1,000/hr", otherFractional: "$250–1,000/hr" },
  { label: "Full finance team", zenith: true, fullTime: false, otherFractional: false },
  { label: "Time to start", zenith: "24 hours", fullTime: "3–6 months", otherFractional: "2–4 weeks" },
  { label: "Strategic guidance", zenith: true, fullTime: true, otherFractional: "Limited" },
  { label: "Fundraising support", zenith: true, fullTime: "Limited", otherFractional: false },
  { label: "M&A preparation", zenith: true, fullTime: "Limited", otherFractional: false },
];

function CellValue({ value, isZenith = false }: { value: boolean | string; isZenith?: boolean }) {
  if (value === true) {
    return (
      <span
        className={`inline-flex items-center justify-center w-7 h-7 rounded-full ${isZenith ? "bg-foreground text-background" : "bg-muted text-muted-foreground"}`}
      >
        <Check className="w-4 h-4" strokeWidth={3} />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-muted/50 text-muted-foreground/50">
        <X className="w-4 h-4" strokeWidth={2} />
      </span>
    );
  }
  return (
    <span className={`text-sm font-medium ${isZenith ? "text-foreground" : "text-muted-foreground"}`}>{value}</span>
  );
}

export function ComparisonSection() {
  return (
    <section className="section-padding bg-zenith-light-gray relative overflow-hidden z-20">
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
          className="max-w-5xl mx-auto"
        >
          <div className="rounded-xl md:rounded-3xl overflow-x-auto border border-border/30 shadow-2xl">
            {/* Table Header */}
            <div className="grid grid-cols-4 bg-foreground text-background items-center min-w-[600px]">
              <div className="p-3 md:p-6 font-medium text-xs md:text-sm tracking-wide uppercase opacity-70">
                Feature
              </div>
              <div className="p-3 md:p-6 text-center border-l border-background/10 flex items-center justify-center">
                <span className="font-serif text-base md:text-xl tracking-tight">Zenith</span>
              </div>
              <div className="p-3 md:p-6 text-center border-l border-background/10 font-medium text-xs md:text-sm opacity-70 flex items-center justify-center">
                Full-Time CFO
              </div>
              <div className="p-3 md:p-6 text-center border-l border-background/10 font-medium text-xs md:text-sm opacity-70 flex items-center justify-center">
                Other Fractional
              </div>
            </div>

            {/* Table Rows */}
            {comparisonRows.map((row, idx) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + idx * 0.05 }}
                className={`grid grid-cols-4 items-center transition-colors hover:bg-muted/30 min-w-[600px] ${
                  idx % 2 === 0 ? "bg-background" : "bg-muted/20"
                }`}
              >
                <div className="p-3 md:p-6 font-medium text-xs md:text-sm">{row.label}</div>
                <div className="p-3 md:p-6 flex items-center justify-center border-l border-border/20 bg-foreground/[0.02]">
                  <CellValue value={row.zenith} isZenith />
                </div>
                <div className="p-3 md:p-6 flex items-center justify-center border-l border-border/20">
                  <CellValue value={row.fullTime} />
                </div>
                <div className="p-3 md:p-6 flex items-center justify-center border-l border-border/20">
                  <CellValue value={row.otherFractional} />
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
