import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, Check, TrendingUp, Zap, Package, CalendarDays } from "lucide-react";

const profitPoints = [
  "Improve pricing, margins, and overall profitability",
  "Increase AOV with smarter bundles, upsells, and cross-sells",
  "Improve retention, reduce churn, and keep customers for longer",
  "Improve conversion so more traffic becomes customers",
  "Cut costs across your team, agencies, vendors, and tools",
  "Reduce shipping, packaging, and fulfillment costs",
  "Improve cash flow and operational efficiency",
];

const scalePoints = [
  "Use AI and automation to create ads, content, and workflows faster — with less reliance on agencies, creators, and large teams",
  "Test creatives, offers, and messaging faster to find what works sooner",
  "Improve landing pages, funnels, and checkout flows so traffic converts better",
  "Build outbound systems with AI and automation for lead generation, prospecting, outreach, and follow-up",
  "Reduce reliance on large sales and marketing teams by automating work",
  "Develop stronger wholesale, retail, partnership, and growth strategies",
  "Get the business better prepared for expansion and future financing conversations",
  "Find what is already making money and scale it faster",
];

const deliverables = [
  { icon: CalendarDays, title: "90-Day Roadmap", desc: "A clear, prioritized action plan built around your business." },
  { icon: Package, title: "Weekly Calls", desc: "Consistent strategic check-ins to keep momentum." },
  { icon: TrendingUp, title: "Strategic Audits & Reviews", desc: "Deep dives into what's working, what's leaking, and what to fix." },
  { icon: Zap, title: "Actionable Systems", desc: "Frameworks and automations you keep forever." },
];

const bestFit = [
  "Ecommerce, consumer, SaaS, AI, app, and service companies",
  "Past the pure startup phase — already have traction",
  "Founder, CEO, or operator-led decision making",
  "Already spending money on team, vendors, ads, tools, or operations",
  "Have inefficiencies in pricing, conversion, retention, sales, or execution",
  "Need senior problem solving, not cheap labor",
  "Enough business complexity that better systems create real ROI",
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const Scale = () => {
  return (
    <Layout>
      <Helmet>
        <title>The Profit & Scale System | Zenith</title>
        <meta name="description" content="Keep more money. Scale faster. $5,000/month for 3 months. A system built for businesses ready to grow." />
      </Helmet>

      {/* Hero */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-narrow text-center">
          <motion.div {...fadeUp}>
            <p className="body-sm uppercase tracking-[0.2em] text-background/50 mb-6">
              A System by Zenith
            </p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.05]">
              The Profit &<br />Scale System
            </h1>
            <p className="body-lg text-background/60 mt-8 max-w-xl mx-auto text-lg md:text-xl">
              Keep more money. Move faster. Grow more. Do it for less.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="zenith-cta" size="xl" asChild>
                <Link to="/contact">
                  Apply Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works intro */}
      <section className="section-padding">
        <div className="container-narrow text-center">
          <motion.div {...fadeUp}>
            <p className="body-sm uppercase tracking-[0.2em] text-muted-foreground mb-4">How It Works</p>
            <h2 className="heading-lg">Two levers. One system.</h2>
            <p className="body-lg text-muted-foreground mt-4 max-w-lg mx-auto">
              We find the money you're leaving on the table, then we help you multiply it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Profit Section */}
      <section className="py-16 md:py-24 border-t border-border">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <motion.div {...fadeUp}>
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center font-serif text-lg font-semibold">1</span>
                <span className="body-sm uppercase tracking-[0.15em] text-muted-foreground">Lever One</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-medium tracking-tight">Profit</h2>
              <p className="body-lg text-muted-foreground mt-4">
                Keep more money, cut unnecessary costs, and improve the bottom line.
              </p>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
              <ul className="space-y-4">
                {profitPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-zenith-lime mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Scale Section */}
      <section className="py-16 md:py-24 bg-muted border-t border-border">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <motion.div {...fadeUp}>
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center font-serif text-lg font-semibold">2</span>
                <span className="body-sm uppercase tracking-[0.15em] text-muted-foreground">Lever Two</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-medium tracking-tight">Scale</h2>
              <p className="body-lg text-muted-foreground mt-4">
                Move faster, grow more, and do it for less money.
              </p>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
              <ul className="space-y-4">
                {scalePoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-zenith-lime mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="section-padding border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center font-serif text-lg font-semibold">3</span>
              <span className="body-sm uppercase tracking-[0.15em] text-muted-foreground">What You Get</span>
            </div>
            <h2 className="heading-lg">
              The tools, strategies, and systems to make more money and scale with less friction.
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {deliverables.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="border border-border rounded-sm p-8 text-center hover:border-foreground/30 transition-colors"
              >
                <item.icon className="h-8 w-8 mx-auto mb-4 text-foreground/70" />
                <h3 className="font-serif text-lg font-medium mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-narrow text-center">
          <motion.div {...fadeUp}>
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-10 h-10 rounded-full bg-background text-foreground flex items-center justify-center font-serif text-lg font-semibold">4</span>
              <span className="body-sm uppercase tracking-[0.15em] text-background/50">Pricing</span>
            </div>
            <h2 className="font-serif text-4xl md:text-6xl font-medium tracking-tight">
              $5,000<span className="text-background/40">/month</span>
            </h2>
            <p className="text-background/50 text-lg mt-4">3-month system</p>
            <div className="mt-4 inline-block border border-background/20 rounded-sm px-6 py-3">
              <p className="text-background/70 text-sm">
                One good fix can make or save you far more than $5K.
              </p>
            </div>
            <div className="mt-10">
              <Button variant="zenith-cta" size="xl" asChild>
                <Link to="/contact">
                  Apply Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Best Fit */}
      <section className="section-padding border-t border-border">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <motion.div {...fadeUp}>
              <p className="body-sm uppercase tracking-[0.2em] text-muted-foreground mb-4">Who This Is For</p>
              <h2 className="heading-lg">Built for businesses with real revenue and real bottlenecks.</h2>
              <p className="body-lg text-muted-foreground mt-4">
                You're already spending money on team, vendors, ads, tools, or operations. You need senior-level problem solving to unlock the next level.
              </p>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
              <ul className="space-y-4">
                {bestFit.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-zenith-lime mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-muted">
        <div className="container-narrow text-center">
          <motion.div {...fadeUp}>
            <h2 className="heading-lg">Ready to stop leaving money on the table?</h2>
            <p className="body-lg text-muted-foreground mt-4">
              Let's talk about what's costing you the most — and fix it.
            </p>
            <div className="mt-8">
              <Button variant="zenith" size="xl" asChild>
                <Link to="/contact">
                  Book a Call
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Scale;
