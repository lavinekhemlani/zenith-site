import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Target, FileCheck, ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";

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

function StageCard({ stage, index, totalCards }: { stage: typeof stages[0]; index: number; totalCards: number }) {
  const Icon = stage.icon;
  const topOffset = 100 + index * 24; // Each card sticks slightly lower

  return (
    <div
      className="sticky h-[460px] md:h-[390px] mb-6"
      style={{ top: `${topOffset}px` }}
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="zenith-card border-dashed bg-background shadow-lg"
        style={{
          transform: `scale(${1 - (totalCards - 1 - index) * 0.02})`,
        }}
      >
        {/* Stage indicator */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center">
            <Icon className="w-5 h-5" />
          </div>
          <span className="body-sm text-muted-foreground uppercase tracking-wider">
            {stage.label}
          </span>
        </div>

        <h3 className="heading-md mb-6">{stage.problem.title}</h3>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Before */}
          <div className="relative">
            <div className="absolute -left-3 top-0 bottom-0 w-0.5 bg-destructive/40" />
            <p className="body-sm text-muted-foreground uppercase tracking-wider mb-2">
              Before
            </p>
            <p className="body-md text-muted-foreground">
              {stage.problem.before}
            </p>
          </div>

          {/* After */}
          <div className="relative">
            <div className="absolute -left-3 top-0 bottom-0 w-0.5 bg-zenith-gold" />
            <p className="body-sm text-muted-foreground uppercase tracking-wider mb-2">
              After
            </p>
            <p className="body-md font-medium">
              {stage.problem.after}
            </p>
          </div>
        </div>

        {/* Solution */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-start gap-3">
            <ArrowRight className="w-5 h-5 mt-0.5 text-zenith-gold flex-shrink-0" />
            <p className="body-sm text-muted-foreground">
              {stage.problem.solution}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ProblemsSection() {
  return (
    <section className="section-padding bg-muted/30 relative z-10">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <SectionLabel>Our Services</SectionLabel>
          <h2 className="heading-lg">
            The challenges <span className="italic-emphasis">we solve</span>.
          </h2>
        </motion.div>

        {/* Stacking cards */}
        <div className="max-w-4xl mx-auto">
          {stages.map((stage, index) => (
            <StageCard 
              key={stage.id} 
              stage={stage} 
              index={index} 
              totalCards={stages.length} 
            />
          ))}
        </div>
      </div>
      {/* Bottom cover to hide sticky cards when scrolling past */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted/30" />
    </section>
  );
}
