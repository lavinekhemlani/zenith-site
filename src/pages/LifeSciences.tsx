import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import { ArrowRight, Check, Microscope, Dna, HeartPulse, Pill, Activity, FileWarning, EyeOff, UserX, Landmark, TrendingDown } from "lucide-react";
import heroImg from "@/assets/life-sciences-hero.jpg";

const founderChallenges = [
  {
    icon: Activity,
    title: "Clinical Execution Gaps",
    description: "CRO overcharges, delayed site activations, and poor trial design drain programs before key data readouts.",
  },
  {
    icon: FileWarning,
    title: "Investor Unreadiness",
    description: "Messy books, no milestone model, and a data room assembled weeks before the pitch. Investors notice.",
  },
  {
    icon: EyeOff,
    title: "Operational Blind Spots",
    description: "Wrong hires, missed regulatory windows, IP structuring errors. The science is right; the company isn't.",
  },
  {
    icon: UserX,
    title: "Expert Gaps at the Wrong Time",
    description: "You need a CMO strategist or grant specialist for a few months, not full-time, and can't find one fast enough.",
  },
  {
    icon: Landmark,
    title: "Market Access Confusion",
    description: "Reimbursement strategy, pricing, payer engagement, all deferred until commercialization, when it's too late.",
  },
  {
    icon: TrendingDown,
    title: "Capital Strategy Misaligned",
    description: "Equity vs. non-dilutive tradeoffs, grant timing, and round sizing decisions made reactively rather than by design.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const sectors = [
  {
    icon: Microscope,
    title: "Life Sciences",
    description: "Biotech startups, research platforms, and translational science companies turning discovery into product.",
  },
  {
    icon: Pill,
    title: "Biopharma",
    description: "Preclinical and clinical-stage companies navigating regulatory pathways, CMC, and capital strategy.",
  },
  {
    icon: HeartPulse,
    title: "Digital Health",
    description: "Healthtech, telemedicine, and AI-driven diagnostics building scalable, compliant revenue models.",
  },
  {
    icon: Dna,
    title: "Medical Devices",
    description: "From concept to commercialisation — financial roadmaps for R&D-heavy device development.",
  },
];

export default function LifeSciences() {
  return (
    <Layout>
      <Helmet>
        <title>Life Sciences & Healthcare | Zenith — Turning Great Science Into Great Companies</title>
        <meta name="description" content="Zenith helps life sciences, biopharma, digital health and medical device founders accelerate the science while we handle the company-building — finance, clinical strategy, and capital, all under one roof." />
      </Helmet>

      {/* HERO */}
      <section className="pt-10 pb-14 md:pt-14 md:pb-20">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="body-sm uppercase tracking-[0.2em] text-muted-foreground mb-6">
                Industries · Healthcare & Life Sciences
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
                Turning Great Science Into{" "}
                <span className="italic-emphasis text-foreground/60">Great Companies</span>
              </h1>
              <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-relaxed">
                Life Sciences | Biopharma | Digital Health | Medical Devices
              </p>
              <p className="text-foreground/80 mt-4 max-w-xl text-lg leading-relaxed">
                We help founders accelerate the science while we handle the company-building — finance, clinical strategy, and capital, all under one roof.
              </p>
              <div className="mt-10">
                <Button variant="zenith-cta" size="xl" asChild className="group">
                  <Link to="/contact">
                    Book a Consultation
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              <img
                src={heroImg}
                alt="Scientists working in a modern biotechnology laboratory"
                className="w-full rounded-2xl shadow-2xl"
                width={1280}
                height={854}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOUNDER CHALLENGES */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12">
            <SectionLabel>Challenges</SectionLabel>
            <h2 className="heading-lg mt-4">
              What Life Science Founders{" "}
              <span className="italic-emphasis">Deal With</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
              Most founders drown in company-building while they need to accelerate their science.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {founderChallenges.map((card, i) => {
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
                  <h3 className="font-serif text-lg md:text-xl font-medium mb-2">{card.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{card.description}</p>
                </motion.div>
              );
            })}
          </div>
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
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
              Zenith's forward-deployed operators work inside your organization, not alongside it.
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto overflow-hidden rounded-xl border border-border shadow-2xl">
            {/* Header */}
            <div className="grid grid-cols-2 bg-foreground text-background">
              <div className="p-4 md:p-6 border-r border-background/10">
                <p className="font-sem fonts text-base md:text-lg tracking-tight">The Old Way</p>
              </div>
              <div className="p-4 md:p-6">
                <p className="font-serif fonts text-base md:text-lg tracking-tight text-zenith-lime">The Zenith Way</p>
              </div>
            </div>
            {/* Rows */}
            {[
              {
                old: "Sends a memo, then leaves",
                zenith: "Joins your team and executes",
              },
              {
                old: "Fills gaps after you feel them",
                zenith: "Deploys ahead of every milestone",
              },
              {
                old: "One generic playbook for everyone",
                zenith: "Matched to your exact stage",
              },
              {
                old: "Hands off at the finish line",
                zenith: "Arrives with real relationships",
              },
            ].map((row, i) => (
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

      {/* THREE-STAGE MODEL */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>How We Work</SectionLabel>
            <h2 className="heading-lg mt-4">
              You Handle the Science.{" "}
              <span className="italic-emphasis">We Handle the Rest.</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
              Strategy, clinical, and commercial — all connected, all accountable, all under one roof.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                label: "ESTABLISH",
                stage: "Pre-Seed · IND Filing",
                header: "Build before you raise.",
                bullets: [
                  "Financial architecture & investor-ready models",
                  "Grants, non-dilutive capital strategy",
                  "Ops, governance & organizational design",
                ],
              },
              {
                label: "ACCELERATE",
                stage: "Series A · Phase I–II",
                header: "Every dollar mapped to a milestone.",
                bullets: [
                  "Clinical strategy, CRO selection & oversight",
                  "Regulatory pathway & filing support",
                  "Program management & medical writing",
                ],
              },
              {
                label: "COMMERCIALIZE",
                stage: "Series B · Pre-NDA & Exit",
                header: "Approval is not the exit. We start earlier.",
                bullets: [
                  "Market access, payer strategy & pricing",
                  "KOL engagement & brand positioning",
                  "M&A readiness, partnership & BD",
                ],
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm flex flex-col"
              >
                <p className="text-xs font-semibold tracking-[0.15em] text-muted-foreground uppercase mb-2">
                  {card.label}
                </p>
                <p className="text-xs font-medium tracking-tight text-zenith-lime mb-4">
                  {card.stage}
                </p>
                <h3 className="font-serif text-xl md:text-2xl font-medium mb-4">
                  {card.header}
                </h3>
                <ul className="space-y-3 mt-auto">
                  {card.bullets.map((bullet, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-zenith-lime mt-0.5 shrink-0" />
                      <span className="text-muted-foreground text-sm leading-relaxed">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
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
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
              From scientific validation and clinical strategy to fundraising, market access, and scale.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Operations & Finance", desc: "Investor-ready finance, compliant operations, and diligence-ready infrastructure." },
              { title: "Grants & Non-Dilutive Capital", desc: "Identify, secure, and manage grants that extend runway without dilution." },
              { title: "Clinical Strategy", desc: "Design milestone-driven clinical programs aligned with regulatory and investor expectations." },
              { title: "Strategic Advisory", desc: "Board-level strategy with operator-led execution across science and capital." },
              { title: "Organizational Build", desc: "Source and deploy the right leadership and specialists at every stage." },
              { title: "Market Intelligence", desc: "Map markets, competitors, and investor dynamics to drive confident decisions." },
              { title: "Partnership & BD", desc: "Secure licensing, strategic partnerships, and commercial opportunities." },
              { title: "Global Market Access", desc: "Navigate reimbursement, regulation, and international market expansion." },
              { title: "Commercial Launch", desc: "Build go-to-market, KOL, access, and positioning strategies for commercialization." },
            ].map((item, i) => (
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

      {/* OUTCOMES */}
      <section className="py-14 md:py-20 border-t border-border bg-muted/30">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Outcomes</SectionLabel>
            <h2 className="heading-lg mt-4">
              Specific deliverables.{" "}
              <span className="italic-emphasis">Outcomes your investors will see on day one of diligence.</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                header: "Before You Raise",
                bullets: [
                  "Clinical trial financial model",
                  "Diligence-ready data room",
                  "Milestone-mapped runway model",
                  "Non-dilutive capital strategy",
                ],
              },
              {
                header: "While You're Building",
                bullets: [
                  "CRO contract review and audit",
                  "Protocol design review",
                  "IND strategy document",
                  "Grant application support",
                ],
              },
              {
                header: "When You're Ready to Raise",
                bullets: [
                  "Investor narrative and materials",
                  "Warm introductions matched by stage and therapeutic area",
                  "CRO selection shortlist",
                  "Investor-ready data room",
                ],
              },
            ].map((col, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
              >
                <h3 className="font-serif text-lg md:text-xl font-medium mb-4">{col.header}</h3>
                <ul className="space-y-3">
                  {col.bullets.map((bullet, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-zenith-lime mt-0.5 shrink-0" />
                      <span className="text-muted-foreground text-sm leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF POINTS */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12">
            <SectionLabel>Results</SectionLabel>
            <h2 className="heading-lg mt-4">Results</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              "Supported a pre-Series A biotech in closing their round ahead of schedule by rebuilding their clinical trial financial model and investor narrative.",
              "Identified significant cost savings in a CRO contract before signing, and recovered additional costs mid-trial through renegotiation.",
            ].map((quote, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
              >
                <p className="text-foreground/80 text-base leading-relaxed">{quote}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="py-14 md:py-20 bg-foreground">
        <div className="container-narrow text-center">
          <motion.div {...fadeUp}>
            <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight leading-[1.1] text-background">
              Let's Turn Your Science Into{" "}
              <span className="italic-emphasis text-zenith-lime">a Great Company.</span>
            </h2>
            <div className="mt-10">
              <Button variant="zenith-cta" size="xl" asChild className="group">
                <Link to="/contact">
                  Book a Consultation
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="py-14 md:py-20 border-t border-border bg-muted/30">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-10 md:mb-14">
            <SectionLabel>Sectors</SectionLabel>
            <h2 className="heading-lg mt-4">
              We speak the language of{" "}
              <span className="italic-emphasis">science and capital.</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {sectors.map((sector, i) => {
              const Icon = sector.icon;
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
                  <h3 className="font-serif text-xl md:text-2xl font-medium mb-2">{sector.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{sector.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW WE HELP */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            <motion.div {...fadeUp}>
              <SectionLabel>How We Help</SectionLabel>
              <h2 className="heading-lg mt-4">
                One partner for{" "}
                <span className="italic-emphasis">finance and strategy.</span>
              </h2>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
              <ul className="space-y-4">
                {[
                  "CFO function built for R&D-stage and revenue-stage life sciences companies",
                  "Clinical trial budgeting, burn-rate forecasting, and milestone-based capital planning",
                  "Regulatory pathway financial modelling — FDA, EMA, and GCC health authority submissions",
                  "Investor readiness for venture, corporate venture, and strategic pharma partnerships",
                  "Valuation support for licensing deals, co-development agreements, and M&A exits",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-zenith-lime mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="py-14 md:py-20 bg-foreground">
        <div className="container-narrow text-center">
          <motion.div {...fadeUp}>
            <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight leading-[1.1] text-background">
              Great science deserves{" "}
              <span className="italic-emphasis text-zenith-lime">great company-building.</span>
            </h2>
            <p className="text-background/70 mt-6 max-w-xl mx-auto text-lg leading-relaxed">
              Let&apos;s talk about how Zenith can support your next milestone — whether it&apos;s a raise, a licensing deal, or an exit.
            </p>
            <div className="mt-10">
              <Button variant="zenith-cta" size="xl" asChild className="group">
                <Link to="/contact">
                  Book a Consultation
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
