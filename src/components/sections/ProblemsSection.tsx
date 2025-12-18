import { motion } from "framer-motion";

const problems = [
  {
    title: "Team Expansion",
    problem: '"Should we hire three more people or are we about to be broke in six months?"',
    why: "You're hiring on gut, not on math. Every new role compounds your burn, but you're building models for metrics you've never tracked.",
    solution: "We model your fully-loaded costs against cash position that shows exactly when you hit break-even or need to raise.",
  },
  {
    title: "Fundraising Mode",
    problem: '"How do I forecast revenue when we\'re still figuring out our pricing model?"',
    why: "Investors want your path to profitability with defensible assumptions. You're flying blind on runway impact.",
    solution: "We build three-statement models tracking ARR growth, churn, and expansion revenue, so you own every diligence question.",
  },
  {
    title: "Optimizing Margins",
    problem: '"We\'re growing but our margins are shrinking. Where is the money going?"',
    why: "You're adding customers and headcount without tracking unit economics. Hidden costs are eating your growth.",
    solution: "We identify where your margins are leaking and build systems to track CAC, LTV, and contribution margin in real-time.",
  },
];

export function ProblemsSection() {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="body-sm text-muted-foreground uppercase tracking-wider mb-4">
            Our Services
          </p>
          <h2 className="heading-lg">
            What we do <span className="italic-emphasis">for founders</span>.
          </h2>
          <p className="body-md text-muted-foreground mt-4">
            Here's the problems we solve for you and how.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="zenith-card border-dashed"
            >
              <h3 className="heading-sm mb-6">{item.title}</h3>
              
              <div className="space-y-6">
                <div className="pl-4 border-l-2 border-foreground/20">
                  <p className="body-sm text-muted-foreground uppercase tracking-wider mb-2">
                    The Problem
                  </p>
                  <p className="body-md italic">{item.problem}</p>
                </div>

                <div className="pl-4 border-l-2 border-foreground/20">
                  <p className="body-sm text-muted-foreground uppercase tracking-wider mb-2">
                    Why it's happening
                  </p>
                  <p className="body-sm text-muted-foreground">{item.why}</p>
                </div>

                <div className="pl-4 border-l-2 border-foreground">
                  <p className="body-sm text-muted-foreground uppercase tracking-wider mb-2">
                    The Solution
                  </p>
                  <p className="body-sm">{item.solution}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
