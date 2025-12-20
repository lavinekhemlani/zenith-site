import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { TrendingUp, Target, FileCheck, ArrowRight } from "lucide-react";

const stages = [
  {
    id: "raising",
    label: "Raising Capital",
    icon: TrendingUp,
    problem: {
      title: "Fundraising Without Financial Discipline",
      before: "Investors poking holes in your model, diligence dragging on for months",
      after: "Close rounds 40% faster with institutional-grade financials",
      solution: "We build three-statement models tracking ARR growth, churn, and expansion revenue—so you own every diligence question before it's asked.",
    },
  },
  {
    id: "scaling",
    label: "Scaling Operations",
    icon: Target,
    problem: {
      title: "Scaling Blindly",
      before: "Hiring, expanding, spending without visibility into what drives profit",
      after: "Unit-level profitability that shows exactly where to deploy capital",
      solution: "We identify where your margins are leaking and build systems to track CAC, LTV, and contribution margin in real-time.",
    },
  },
  {
    id: "exit",
    label: "Preparing for Exit",
    icon: FileCheck,
    problem: {
      title: "Unprepared for Exit",
      before: "Scrambling to clean financials when buyer interest emerges",
      after: "Audit-ready books from day one, exit at premium multiples",
      solution: "We maintain institutional-grade documentation and financial hygiene so you're always ready when opportunities arise.",
    },
  },
];

export function ProblemsSection() {
  const [activeStage, setActiveStage] = useState("raising");
  const activeData = stages.find((s) => s.id === activeStage)!;

  return (
    <section className="section-padding bg-muted/30">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="body-sm text-muted-foreground uppercase tracking-wider mb-4">
            Our Services
          </p>
          <h2 className="heading-lg">
            The challenges <span className="italic-emphasis">we solve</span>.
          </h2>
        </motion.div>

        {/* Interactive stage selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {stages.map((stage) => {
            const Icon = stage.icon;
            const isActive = activeStage === stage.id;
            return (
              <button
                key={stage.id}
                onClick={() => setActiveStage(stage.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full border transition-all duration-300 ${
                  isActive
                    ? "bg-foreground text-background border-foreground"
                    : "bg-background text-foreground border-border hover:border-foreground/50"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="body-sm font-medium">{stage.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Dynamic content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="max-w-4xl mx-auto"
          >
            <div className="zenith-card border-dashed">
              <h3 className="heading-md mb-8">{activeData.problem.title}</h3>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {/* Before */}
                <div className="relative">
                  <div className="absolute -left-3 top-0 bottom-0 w-0.5 bg-destructive/40" />
                  <p className="body-sm text-muted-foreground uppercase tracking-wider mb-2">
                    Before
                  </p>
                  <p className="body-md text-muted-foreground">
                    {activeData.problem.before}
                  </p>
                </div>

                {/* After */}
                <div className="relative">
                  <div className="absolute -left-3 top-0 bottom-0 w-0.5 bg-zenith-gold" />
                  <p className="body-sm text-muted-foreground uppercase tracking-wider mb-2">
                    After
                  </p>
                  <p className="body-md font-medium">
                    {activeData.problem.after}
                  </p>
                </div>
              </div>

              {/* Solution */}
              <div className="pt-6 border-t border-border">
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 mt-0.5 text-zenith-gold flex-shrink-0" />
                  <p className="body-sm text-muted-foreground">
                    {activeData.problem.solution}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
