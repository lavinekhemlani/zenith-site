import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import {
  ArrowRight,
  Check,
  Wrench,
  TrendingUp,
  DoorOpen,
  Stethoscope,
  Sparkles,
  Scissors,
  Activity,
  Heart,
  PawPrint,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import medspaImg from "@/assets/scale-medspa.jpg";
import vetImg from "@/assets/scale-vet.jpg";
import dermImg from "@/assets/scale-derm.jpg";
import physioImg from "@/assets/scale-physio.jpg";
import wellnessImg from "@/assets/scale-wellness.jpg";
import dashboardImg from "@/assets/scale-dashboard.jpg";
import heroImg from "@/assets/scale-hero.jpg";
import heroClinic from "@/assets/scale-hero-clinic.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const clinicVerticals = [
  { name: "Dental", icon: Stethoscope, image: heroImg, desc: "Solo practices to multi-location DSOs" },
  { name: "MedSpa & Aesthetics", icon: Sparkles, image: medspaImg, desc: "Botox, filler, laser, IV therapy clinics" },
  { name: "Dermatology", icon: Scissors, image: dermImg, desc: "Medical & cosmetic derm practices" },
  { name: "Physical Therapy", icon: Activity, image: physioImg, desc: "Rehab, sports medicine, chiro clinics" },
  { name: "Wellness & Integrative", icon: Heart, image: wellnessImg, desc: "Functional medicine, naturopathic, holistic" },
  { name: "Veterinary", icon: PawPrint, image: vetImg, desc: "General practice, specialty, emergency" },
];

const buildPoints = [
  "AI-powered scheduling, billing, and patient follow-up automation",
  "Fractional CFO to clean up your books and build investor-grade financials",
  "KPI dashboards so you actually know what's driving (or killing) your margins",
  "Operational playbooks that reduce your dependency on any one person",
];

const scalePoints = [
  "Patient acquisition campaigns — paid, organic, referral systems",
  "Local SEO and reputation management",
  "Retention and reactivation programs for your existing patient base",
  "Multi-location expansion playbook — whether you're opening a second clinic or acquiring one",
];

const exitPoints = [
  "Exit readiness assessment — what a buyer will see vs. what they should see",
  "EBITDA optimization to move you from a 3x to a 5–7x multiple",
  "Confidential Information Memorandum (CIM) prep",
  "Buyer/PE introductions through our network",
  "Deal structuring and negotiation support",
];

const icpPoints = [
  "Single-location owners doing $500K–$5M who want to professionalize operations and grow",
  "Multi-location operators looking to tighten the portfolio and prep for a platform exit",
  "Clinicians ready to step back from day-to-day but want to maximize value before they do",
  "Owners getting acquisition offers who don't know if the number is right — or if they should be the ones acquiring instead",
];

const faqs = [
  {
    q: "I'm not looking to sell. Is this still for me?",
    a: "Absolutely. The Build and Scale phases improve your profitability and quality of life regardless of exit plans. And if you ever do decide to sell, you'll be ready.",
  },
  {
    q: "What kinds of AI tools do you deploy?",
    a: "It depends on the practice, but common implementations include automated appointment scheduling and reminders, billing and claims automation, patient communication flows, and real-time financial dashboards. We don't sell software — we implement the right tools for your specific setup.",
  },
  {
    q: "How is this different from hiring a marketing agency or a fractional CFO separately?",
    a: "Those are point solutions. We integrate finance, operations, marketing, and deal advisory into one engagement so your growth strategy, margin improvement, and exit prep are all aligned. No handoff gaps, no misaligned incentives.",
  },
  {
    q: "What does it cost?",
    a: "Engagements are structured as a monthly retainer with optional success-based fees on transactions (exits, acquisitions). We scope everything after the initial strategy call.",
  },
  {
    q: "Do you work with clinics outside the US?",
    a: "Yes. We operate across the US, Middle East, and Asia with teams in New York, Dubai, and Hong Kong.",
  },
];

const phases = [
  {
    num: 1,
    label: "Phase 1",
    title: "BUILD",
    icon: Wrench,
    tagline: "Fix the engine before you step on the gas.",
    description:
      "We embed with your team and deploy AI tools that cut overhead, automate the stuff burning your staff out, and give you real-time visibility into your numbers.",
    points: buildPoints,
    outcome:
      "The goal: your clinic runs tighter, throws off more cash, and doesn't fall apart when you take a week off.",
  },
  {
    num: 2,
    label: "Phase 2",
    title: "SCALE",
    icon: TrendingUp,
    tagline: "Profitable growth — not just more volume.",
    description:
      "Once your margins are locked in, we turn on the growth engine. More patients, more revenue, better unit economics.",
    points: scalePoints,
    outcome:
      "We also work with clinic owners looking to roll up: identifying acquisition targets, running financial diligence, building the model for the combined entity, and structuring the deal. You don't have to be the one getting acquired.",
  },
  {
    num: 3,
    label: "Phase 3",
    title: "EXIT",
    icon: DoorOpen,
    tagline: "Leave on your terms — whenever that is.",
    description:
      "Whether you want to sell in 6 months or 6 years, the prep starts now. We make sure your practice tells a story that buyers pay a premium for.",
    points: exitPoints,
    outcome:
      "Not ready to sell? That's fine. The same work that preps you for an exit also makes your business worth more to hold. Every phase compounds.",
  },
];

const steps = [
  {
    num: 1,
    title: "Strategy Call (Free)",
    desc: "We run through your numbers, operations, and goals. You walk away with a clear picture of what your clinic is worth today — and what it could be worth.",
  },
  {
    num: 2,
    title: "Custom Roadmap",
    desc: "We build a phased plan across Build, Scale, and Exit tailored to your practice and timeline.",
  },
  {
    num: 3,
    title: "We Execute",
    desc: "Our team embeds with yours. Monthly CFO reviews, AI implementation, growth campaigns, and exit prep — all running in parallel.",
  },
];

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <Check className="h-5 w-5 text-zenith-lime mt-0.5 shrink-0" />
          <span className="text-foreground/80">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function HeroGraphic() {
  return (
    <div className="relative w-full h-full min-h-[400px] lg:min-h-[520px]">
      {/* Grid of floating metric cards */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="absolute top-0 right-0 w-[280px] bg-foreground text-background rounded-xl p-6 shadow-2xl"
      >
        <p className="text-xs uppercase tracking-widest text-background/50 mb-3">Revenue Growth</p>
        <p className="font-serif text-4xl font-medium text-zenith-lime">+34%</p>
        <p className="text-sm text-background/60 mt-1">YoY increase</p>
        <div className="flex gap-1 mt-4 h-12 items-end">
          {[35, 42, 38, 55, 48, 62, 58, 72, 68, 85, 78, 92].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.4, delay: 0.8 + i * 0.05 }}
              className="flex-1 bg-zenith-lime/80 rounded-sm"
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="absolute top-[180px] left-0 w-[240px] bg-foreground text-background rounded-xl p-6 shadow-2xl"
      >
        <p className="text-xs uppercase tracking-widest text-background/50 mb-3">Exit Multiple</p>
        <p className="font-serif text-4xl font-medium text-zenith-lime">5–7x</p>
        <p className="text-sm text-background/60 mt-1">EBITDA achieved</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="absolute top-[300px] right-[20px] w-[250px] bg-foreground text-background rounded-xl p-6 shadow-2xl"
      >
        <p className="text-xs uppercase tracking-widest text-background/50 mb-3">Margin Improvement</p>
        <div className="flex items-baseline gap-2">
          <p className="font-serif text-4xl font-medium text-zenith-lime">20%+</p>
          <span className="text-xs text-background/40">in 90 days</span>
        </div>
        <div className="mt-4 w-full bg-background/10 rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "72%" }}
            transition={{ duration: 1, delay: 1.2 }}
            className="h-2 bg-zenith-lime rounded-full"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="absolute top-[130px] left-[60px] w-[200px] border border-foreground/10 bg-background rounded-xl p-5 shadow-lg"
      >
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Clinics Supported</p>
        <p className="font-serif text-3xl font-medium">50+</p>
        <p className="text-xs text-muted-foreground mt-1">US, Middle East & Asia</p>
      </motion.div>

      {/* Decorative elements */}
      <div className="absolute top-[60px] left-[180px] w-20 h-20 border border-zenith-lime/20 rounded-full" />
      <div className="absolute bottom-[40px] right-[140px] w-12 h-12 border border-foreground/10 rounded-full" />
      <div className="absolute bottom-[20px] left-[100px] w-3 h-3 bg-zenith-lime/40 rounded-full" />
    </div>
  );
}

const Scale = () => {
  return (
    <Layout>
      <Helmet>
        <title>Build. Scale. Exit. | Zenith Strategic Consulting</title>
        <meta
          name="description"
          content="We help clinic owners tighten operations with AI, grow revenue, and exit at multiples they didn't think were possible."
        />
      </Helmet>

      {/* ─── HERO ─── */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="body-sm uppercase tracking-[0.2em] text-muted-foreground mb-6">
                Build · Scale · Exit
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
                Your clinic is worth more than you think.{" "}
                <span className="italic-emphasis text-zenith-lime">We'll prove it.</span>
              </h1>
              <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-relaxed">
                We help clinic owners tighten operations with AI, grow revenue, and
                exit at multiples they didn't think were possible — or acquire more
                clinics along the way.
              </p>
              <div className="mt-10">
                <Button variant="zenith-cta" size="xl" asChild className="group">
                  <Link to="/contact">
                    Book a Free Strategy Call
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="hidden lg:block"
            >
              <HeroGraphic />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── PROBLEM ─── */}
      <section className="py-20 md:py-28 border-t border-border">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <motion.div {...fadeUp}>
              <SectionLabel>The Problem</SectionLabel>
              <h2 className="heading-lg mt-4">
                You didn't start a clinic to stare at spreadsheets.
              </h2>
              <p className="body-md text-muted-foreground mt-6 mb-6">
                You're a great clinician. But somewhere between managing payroll,
                chasing no-shows, and figuring out why last month's margins dipped
                — you stopped practicing and started just operating.
              </p>
              <p className="body-md text-muted-foreground mb-4">Meanwhile:</p>
              <ul className="space-y-3 mb-8">
                {[
                  "Your overhead keeps creeping up",
                  "You're turning away patients because ops can't keep up",
                  "You're getting acquisition offers but have no idea if the number is fair",
                  "You know the business could run better, but you don't have time to fix it",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2.5 shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="body-md font-medium text-foreground">
                You don't need another consultant telling you what's broken. You
                need a team that actually fixes it — and builds something worth a
                real exit.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={dashboardImg}
                alt="Team reviewing clinic analytics dashboards"
                className="rounded-lg w-full shadow-2xl"
                loading="lazy"
                width={1200}
                height={800}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── WHO WE SERVE ─── */}
      <section className="py-20 md:py-28 bg-muted/30 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionLabel>Who We Serve</SectionLabel>
            <h2 className="heading-lg mt-4">
              We work across <span className="italic-emphasis">every clinic vertical.</span>
            </h2>
            <p className="body-md text-muted-foreground mt-4 max-w-2xl mx-auto">
              From solo practices to multi-location groups — if you're a clinic owner doing $500K–$5M, we've helped someone just like you.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {clinicVerticals.map((vertical, i) => {
              const Icon = vertical.icon;
              return (
                <motion.div
                  key={vertical.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group relative overflow-hidden rounded-lg border border-border bg-background"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={vertical.image}
                      alt={vertical.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      width={800}
                      height={600}
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-9 h-9 rounded-full bg-foreground text-background flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-serif text-lg font-medium">{vertical.name}</h3>
                    </div>
                    <p className="body-sm text-muted-foreground">{vertical.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── THE FRAMEWORK ─── */}
      <section className="py-20 md:py-28 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionLabel>The Framework</SectionLabel>
            <h2 className="heading-lg mt-4">
              Three phases. One outcome:{" "}
              <span className="italic-emphasis">a more valuable practice.</span>
            </h2>
          </motion.div>

          <div className="space-y-8 max-w-4xl mx-auto">
            {phases.map((phase, idx) => {
              const Icon = phase.icon;
              return (
                <motion.div
                  key={phase.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="border border-border rounded-xl p-8 md:p-10 bg-background hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-full bg-foreground text-background flex items-center justify-center shrink-0">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="body-sm uppercase tracking-[0.15em] text-muted-foreground">
                        {phase.label}
                      </p>
                      <h3 className="font-serif text-2xl md:text-3xl font-medium">
                        {phase.title}
                      </h3>
                    </div>
                  </div>

                  <p className="body-lg font-medium text-foreground mb-2">
                    {phase.tagline}
                  </p>
                  <p className="body-md text-muted-foreground mb-6">
                    {phase.description}
                  </p>

                  <p className="body-sm uppercase tracking-[0.12em] text-muted-foreground mb-4">
                    What this looks like:
                  </p>
                  <BulletList items={phase.points} />

                  <p className="body-md text-muted-foreground mt-6 pt-6 border-t border-border italic">
                    {phase.outcome}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── DIFFERENTIATOR ─── */}
      <section className="py-20 md:py-28 bg-muted/30 border-t border-border">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <motion.div {...fadeUp}>
              <SectionLabel>Why Us</SectionLabel>
              <h2 className="heading-lg mt-4">Why us vs. everyone else?</h2>
              <p className="body-md text-muted-foreground mt-6 mb-6">
                Most advisory firms do one thing. Your accountant does the books.
                Your marketing agency runs ads. Your broker tries to sell your
                practice. None of them talk to each other.
              </p>
              <p className="body-md text-foreground font-medium mb-6">
                We sit across the entire P&L — finance, operations, marketing, AI,
                and deal execution — in one engagement. That means your growth
                strategy is actually connected to your financial model, which is
                actually connected to your exit plan.
              </p>
              <p className="body-md text-muted-foreground">
                We're not coaches. We're not a course. We're a team that embeds
                with you and does the work.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={medspaImg}
                alt="Premium clinic reception"
                className="rounded-lg w-full shadow-xl"
                loading="lazy"
                width={800}
                height={600}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── WHO THIS IS FOR ─── */}
      <section className="py-20 md:py-28 border-t border-border">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">
            <motion.div {...fadeUp}>
              <SectionLabel>Who This Is For</SectionLabel>
              <h2 className="heading-lg mt-4">
                Built for clinic owners who are serious about what comes next.
              </h2>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
              <BulletList items={icpPoints} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── SOCIAL PROOF ─── */}
      <section className="py-20 md:py-28 bg-foreground text-background">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionLabel>Track Record</SectionLabel>
            <h2 className="heading-lg mt-4 text-background">
              We've done this before.
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { stat: "$10M+", label: "Advisory engagements across healthcare & clinic verticals" },
              { stat: "50+", label: "Clinics supported across the US, Middle East & Asia" },
              { stat: "20%+", label: "Average margin improvement within the first 90 days" },
              { stat: "3 HQs", label: "Operating across New York, Dubai & Hong Kong" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="border border-background/15 rounded-xl p-8"
              >
                <p className="font-serif text-3xl md:text-4xl font-medium text-zenith-lime">
                  {item.stat}
                </p>
                <p className="body-sm text-background/60 mt-3">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-20 md:py-28 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionLabel>How It Works</SectionLabel>
            <h2 className="heading-lg mt-4">
              Start with a free strategy call.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10 max-w-4xl mx-auto">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.12 }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-full bg-foreground text-background flex items-center justify-center font-serif text-xl font-semibold mx-auto mb-5">
                  {step.num}
                </div>
                <h3 className="font-serif text-lg font-medium mb-3">
                  {step.title}
                </h3>
                <p className="body-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp} className="text-center mt-14">
            <Button variant="zenith-cta" size="xl" asChild className="group">
              <Link to="/contact">
                Book Your Free Strategy Call
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-20 md:py-28 bg-muted/30 border-t border-border">
        <div className="container-narrow">
          <motion.div {...fadeUp} className="text-center mb-14">
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="heading-lg mt-4">Common questions.</h2>
          </motion.div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-left font-serif text-lg">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground body-md">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ─── CLOSING CTA ─── */}
      <section className="py-20 md:py-28 bg-foreground">
        <div className="container-narrow text-center">
          <motion.div {...fadeUp}>
            <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight leading-[1.1] text-background">
              Your clinic is already generating value.{" "}
              <span className="italic-emphasis text-zenith-lime">Let's make sure you capture it.</span>
            </h2>
            <div className="mt-10">
              <Button variant="zenith-cta" size="xl" asChild className="group">
                <Link to="/contact">
                  Book a Free Strategy Call
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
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
