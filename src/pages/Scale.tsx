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
import seanImg from "@/assets/sean-connoty.avif";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const clinicVerticals = [
  { name: "Dental", icon: Stethoscope, image: heroImg, desc: "Solo practices to multi-location DSOs" },
  { name: "MedSpa & Aesthetics", icon: Sparkles, image: medspaImg, desc: "Botox, filler, laser, IV therapy practices" },
  { name: "Dermatology", icon: Scissors, image: dermImg, desc: "Medical & cosmetic derm practices" },
  { name: "Physical Therapy", icon: Activity, image: physioImg, desc: "Rehab, sports medicine, chiro practices" },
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
  "Multi-location operators looking to tighten the portfolio and prep for an exit",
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
    q: "Do you work with practices outside the US?",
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
      "The goal: your practice runs tighter, throws off more cash, and doesn't fall apart when you take a week off.",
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
    title: "Discovery Call",
    desc: "We run through your numbers, operations, and goals. You walk away with a clear picture of where your practice stands today — and what it could be worth.",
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
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <img
          src={heroClinic}
          alt="Modern premium clinic interior"
          className="w-full rounded-2xl shadow-2xl"
          width={1024}
          height={1024}
        />
      </motion.div>
      {/* Floating stat overlay */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="absolute -bottom-6 -left-6 bg-foreground text-background px-6 py-4 rounded-xl shadow-2xl"
      >
        <p className="font-serif text-3xl font-medium text-zenith-lime">20%+</p>
        <p className="text-xs text-background/60">avg margin improvement</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="absolute -top-6 -right-6 bg-foreground text-background px-6 py-4 rounded-xl shadow-2xl"
      >
        <p className="font-serif text-3xl font-medium text-zenith-lime">5–7x</p>
        <p className="text-xs text-background/60">exit multiples achieved</p>
      </motion.div>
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
          content="We help practice owners tighten operations with AI, grow revenue, and exit at multiples they didn't think were possible."
        />
      </Helmet>

      {/* ─── HERO ─── */}
      <section className="pt-10 pb-14 md:pt-14 md:pb-20">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="body-sm uppercase tracking-[0.2em] text-muted-foreground mb-6">
                Build · Scale · Exit
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
                Your practice is worth more than you think.{" "}
                <span className="italic-emphasis text-foreground/60">We'll prove it.</span>
              </h1>
              <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-relaxed">
                We help practice owners tighten operations with AI, grow revenue, and
                exit at multiples they didn't think were possible — or acquire more
                practices along the way.
              </p>
              <div className="mt-10">
                <Button variant="zenith-cta" size="xl" asChild className="group">
                  <Link to="/contact">
                    Book a Discovery Call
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
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <motion.div {...fadeUp}>
              <SectionLabel>The Problem</SectionLabel>
              <h2 className="heading-lg mt-4">
                You didn't start a practice to stare at spreadsheets.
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
      <section className="py-14 md:py-20 bg-muted/30 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-10">
            <SectionLabel>Who We Serve</SectionLabel>
            <h2 className="heading-lg mt-4">
              We work across <span className="italic-emphasis">every practice vertical.</span>
            </h2>
            <p className="body-md text-muted-foreground mt-4 max-w-2xl mx-auto">
              From solo practices to multi-location groups — if you're a practice owner doing $500K–$5M, we've helped someone just like you.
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
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-10">
            <SectionLabel>The Framework</SectionLabel>
            <h2 className="heading-lg mt-4">
              Three phases. One outcome:{" "}
              <span className="italic-emphasis">a more valuable practice.</span>
            </h2>
          </motion.div>

          <div className="space-y-5 max-w-4xl mx-auto">
            {phases.map((phase, idx) => {
              const Icon = phase.icon;
              return (
                <motion.div
                  key={phase.num}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -60 : 60, rotateY: idx % 2 === 0 ? -3 : 3 }}
                  whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                  whileHover={{ y: -4, transition: { duration: 0.25 } }}
                  className="border border-border rounded-xl p-8 md:p-10 bg-background shadow-sm hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.3 + idx * 0.1, type: "spring", stiffness: 200 }}
                      className="w-14 h-14 rounded-full bg-foreground text-background flex items-center justify-center shrink-0"
                    >
                      <Icon className="w-7 h-7" />
                    </motion.div>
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
      <section className="py-14 md:py-20 bg-muted/30 border-t border-border">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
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

      {/* ─── TESTIMONIAL ─── */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="grid md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr] gap-0 rounded-2xl overflow-hidden border border-border/50 bg-card shadow-lg">
            <div className="relative h-64 md:h-auto">
              <img
                src={seanImg}
                alt="Sean Connoty"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <div className="text-6xl text-muted-foreground/15 font-serif leading-none mb-4">"</div>
              <p className="text-xl md:text-2xl lg:text-[1.65rem] text-foreground/90 leading-relaxed font-light">
                Zenith restructured our entire P&L, automated half our admin with AI, and positioned us for an acquisition we didn't even know was possible. We went from burning out running one clinic to confidently scaling into three — with a clear exit strategy on the table.
              </p>
              <div className="mt-8 pt-6 border-t border-border/40">
                <p className="font-medium text-lg">Sean Connoty</p>
                <p className="text-sm text-muted-foreground mt-0.5">CEO, HealthStay</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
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
      <section className="py-14 md:py-20 bg-foreground text-background">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-10">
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
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-10">
            <SectionLabel>How It Works</SectionLabel>
            <h2 className="heading-lg mt-4">
              Start with a free strategy call.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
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

          <motion.div {...fadeUp} className="text-center mt-10">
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
      <section className="py-14 md:py-20 bg-muted/30 border-t border-border">
        <div className="container-narrow">
          <motion.div {...fadeUp} className="text-center mb-10">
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
      <section className="py-14 md:py-20 bg-foreground">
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
