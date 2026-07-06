import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import {
  ArrowRight,
  Check,
  FileWarning,
  Users,
  Layers,
  TrendingDown,
  Clock,
} from "lucide-react";
import { CaseStudies } from "@/components/CaseStudies";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const painPoints = [
  {
    icon: FileWarning,
    text: "Founders take on debt terms that don't fit their business because no one structured the deal for their actual cash flow",
  },
  {
    icon: Users,
    text: "Non-standard lending models make it hard to find lenders who understand the business",
  },
  {
    icon: Layers,
    text: "Project-based debt requires financial packaging most companies don't have in-house",
  },
  {
    icon: TrendingDown,
    text: "Poor debt structuring early on limits flexibility for future raises",
  },
  {
    icon: Clock,
    text: "Founders default to the first lender who says yes, not the one offering the best terms",
  },
];

const whatWeDo = [
  "Structure debt raises for companies across industrials, fintech, and consumer sectors",
  "Arrange project finance for large-scale capital needs",
  "Negotiate terms suited to the company's actual cash flow and growth plans",
  "Support non-banking financial institutions with debt financing structured around their lending model",
  "Advise on debt restructuring when terms need to change",
];

const capabilities = [
  {
    title: "Debt Raise Structuring",
    desc: "Structure debt raises for companies across industrials, fintech, and consumer sectors.",
  },
  {
    title: "Project Finance",
    desc: "Arrange project finance for large-scale capital needs with tailored financial packaging.",
  },
  {
    title: "Term Negotiation",
    desc: "Negotiate terms suited to the company's actual cash flow and growth plans.",
  },
  {
    title: "NBFI Debt Financing",
    desc: "Support non-banking financial institutions with debt financing structured around their lending model.",
  },
  {
    title: "Debt Restructuring",
    desc: "Advise on debt restructuring when terms need to change to preserve flexibility.",
  },
  {
    title: "Cash-Flow Matching",
    desc: "Structure deals around actual cash flow so debt terms fit the business, not the other way around.",
  },
];

const comparisonRows = [
  { old: "Sends a memo, then leaves", zenith: "Joins your team and executes" },
  { old: "Fills gaps after you feel them", zenith: "Deploys ahead of every milestone" },
  { old: "One generic playbook for everyone", zenith: "Matched to your exact stage" },
  { old: "Hands off at the finish line", zenith: "Arrives with real relationships" },
];

export default function DebtAdvisory() {
  return (
    <Layout>
      <Helmet>
        <title>Debt Advisory | Zenith</title>
        <meta
          name="description"
          content="Zenith helps companies structure, raise, and restructure debt — from project finance and term loans to non-banking financial institution financing."
        />
      </Helmet>

      {/* HERO */}
      <section className="pt-10 pb-14 md:pt-14 md:pb-20">
        <div className="container-wide grid md:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="body-sm uppercase tracking-[0.2em] text-muted-foreground mb-6">
              Industries · Debt Advisory
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
              Debt Advisory
            </h1>
            <p className="text-foreground/80 mt-6 max-w-2xl text-lg leading-relaxed">
              We help companies structure, raise, and restructure debt — from project finance and term loans to non-banking financial institution financing.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative w-full aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-border"
          >
            <img
              src="https://static.vecteezy.com/system/resources/previews/048/587/371/non_2x/modern-bank-building-entrance-free-photo.jpeg"
              alt="Modern bank building entrance"
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* PAIN POINTS */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12">
            <SectionLabel>Challenges</SectionLabel>
            <h2 className="heading-lg mt-4">
              What Companies Deal With{" "}
              <span className="italic-emphasis">When Raising Debt</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {painPoints.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-muted/60 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-foreground/70" />
                  </div>
                  <p className="text-foreground/80 text-base leading-relaxed">{card.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="max-w-4xl">
            <SectionLabel>What We Do</SectionLabel>
            <h2 className="heading-lg mt-4">
              What <span className="italic-emphasis">We Do</span>
            </h2>
            <ul className="mt-8 space-y-4">
              {whatWeDo.map((item, i) => (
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

      {/* IMAGE BAND */}
      <section className="border-t border-border">
        <div className="relative w-full h-[320px] md:h-[460px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80"
            alt="Corporate finance and debt advisory"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Comparison</SectionLabel>
            <h2 className="heading-lg mt-4">
              Goodbye Consulting.{" "}
              <span className="italic-emphasis">Welcome Embedded Operators.</span>
            </h2>
          </motion.div>

          <div className="max-w-5xl mx-auto overflow-hidden rounded-xl border border-border shadow-2xl">
            <div className="grid grid-cols-2 bg-foreground text-background">
              <div className="p-4 md:p-6 border-r border-background/10">
                <p className="font-sem fonts text-base md:text-lg tracking-tight">The Old Way</p>
              </div>
              <div className="p-4 md:p-6">
                <p className="font-serif font-medium text-base md:text-lg tracking-tight">Zenith</p>
              </div>
            </div>
            {comparisonRows.map((row, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`grid grid-cols-2 ${i % 2 === 0 ? "bg-background" : "bg-muted/20"}`}
              >
                <div className="p-4 md:p-6 border-r border-border/30">
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{row.old}</p>
                </div>
                <div className="p-4 md:p-6">
                  <p className="text-sm md:text-base text-foreground leading-relaxed font-medium">{row.zenith}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Capabilities</SectionLabel>
            <h2 className="heading-lg mt-4">
              Forward Deployed Operators,{" "}
              <span className="italic-emphasis">Matched to Your Stage</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
              >
                <h3 className="font-serif text-lg md:text-xl font-medium mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <CaseStudies
        items={[
          {
            metric: "500M",
            description:
              "Helped an industrial manufacturer raise 500M in project finance to build a steel production plant.",
          },
          {
            metric: "Onward Lending",
            description:
              "Helped a non-banking financial institution raise debt financing to support its lending operations.",
          },
          {
            metric: "AI Infra",
            description:
              "Helped raise debt financing for an AI infrastructure and data center project in Virginia, USA.",
          },
          {
            metric: "100M",
            description:
              "Helped raise 100M in debt financing for a real estate refinancing transaction.",
          },
        ]}
      />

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
