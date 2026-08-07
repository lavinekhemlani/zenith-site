import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const problems = [
  {
    title: "Agencies run someone else's playbook",
    body: "The deck was written for a different company. You pay to have it re-skinned.",
  },
  {
    title: "Consultants spend six weeks learning your category",
    body: "You fund the education, then they hand back a strategy document.",
  },
  {
    title: "A full-time CMO is a twelve-month bet",
    body: "Long search, heavy comp, and no proof of fit until the year is gone.",
  },
];

const steps = [
  {
    n: "01",
    title: "Match the operator to your category",
    body: "We place someone who has already sold your kind of product to your kind of buyer. No ramp-up on the basics.",
  },
  {
    n: "02",
    title: "Embed them into your team",
    body: "They sit inside the business, not beside it. Your systems, your standups, your pipeline, your accountability.",
  },
  {
    n: "03",
    title: "First 90 days shipped, not scoped",
    body: "The mandate is execution against revenue, not a roadmap. You see work in market inside the first quarter.",
  },
];

const cases = [
  {
    sector: "Deep tech → financial institutions",
    challenge: "COBOL-related technology sold into banks, with technical buyers and long procurement cycles.",
    action: "Embedded an operator who built the enterprise motion, positioning and buyer navigation end to end.",
    outcome: "[OUTCOME PLACEHOLDER — metric to be confirmed]",
  },
  {
    sector: "B2B sales enablement",
    challenge: "Teams selling complex products without a repeatable way to explain or close them.",
    action: "Built and ran training programmes tied to live pipeline, not classroom theory.",
    outcome: "[OUTCOME PLACEHOLDER — metric to be confirmed]",
  },
  {
    sector: "Brand commercialisation",
    challenge: "Established brands taking product to market alongside large-name partners.",
    action: "Ran commercialisation across pharmaceutical, consumer and technology partnerships.",
    outcome: "[OUTCOME PLACEHOLDER — metric to be confirmed]",
  },
];

const sectors = [
  "Deep Tech",
  "Financial Institutions",
  "Enterprise Software",
  "Pharmaceutical & Life Sciences",
  "Consumer & Retail",
  "Industrials",
  "Energy & Infrastructure",
  "Fintech",
];

const formSchema = z.object({
  name: z.string().trim().nonempty({ message: "Name is required" }).max(100),
  company: z.string().trim().nonempty({ message: "Company is required" }).max(120),
  email: z.string().trim().email({ message: "Enter a valid email" }).max(255),
  problem: z.string().trim().nonempty({ message: "Tell us what you're solving" }).max(1000),
});

export default function Commercialisation() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", company: "", email: "", problem: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = formSchema.safeParse(form);
    if (!parsed.success) {
      toast({
        title: "Check the form",
        description: parsed.error.errors[0]?.message ?? "Please review your details.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Thanks — we'll be in touch",
      description: "We reply to every enquiry within one business day.",
    });
    setForm({ name: "", company: "", email: "", problem: "" });
  };

  const field =
    "w-full bg-transparent border-b border-background/25 py-3 text-background placeholder:text-background/40 focus:outline-none focus:border-zenith-copper transition-colors";

  return (
    <Layout>
      <Helmet>
        <title>Growth & Commercialisation | Zenith</title>
        <meta
          name="description"
          content="We embed an operator who already knows your industry, market and product, and they own go-to-market inside your business."
        />
        <meta property="og:title" content="Growth & Commercialisation | Zenith" />
        <meta
          property="og:description"
          content="An embedded operator who owns go-to-market inside your business — not an agency, not a consultant."
        />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <div className="bg-foreground text-background">
        {/* HERO */}
        <section className="pt-20 pb-24 md:pt-32 md:pb-36">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl"
            >
              <p className="text-xs uppercase tracking-[0.28em] text-zenith-copper mb-8">
                Growth &amp; Commercialisation
              </p>
              <h1 className="font-serif font-medium tracking-tight leading-[1.03] text-4xl md:text-6xl lg:text-7xl">
                We don't send consultants. We embed an operator who already knows
                your market.
              </h1>
              <p className="mt-8 max-w-2xl text-lg md:text-xl text-background/65 leading-relaxed">
                They sit inside your business and own go-to-market — your category,
                your buyers, your number.
              </p>
              <div className="mt-12">
                <Button
                  size="lg"
                  className="bg-background text-foreground hover:bg-background/90 rounded-none px-8"
                  asChild
                >
                  <a href="#contact">Book a 30-minute call</a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="py-20 md:py-28 border-t border-background/12">
          <div className="container-wide">
            <motion.h2 {...fadeUp} className="font-serif text-3xl md:text-4xl tracking-tight max-w-2xl">
              The three ways this usually goes wrong.
            </motion.h2>
            <div className="mt-14 grid md:grid-cols-3 gap-px bg-background/12 border border-background/12">
              {problems.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="bg-foreground p-8 md:p-10"
                >
                  <h3 className="font-serif text-xl md:text-2xl leading-snug">{p.title}</h3>
                  <p className="mt-4 text-background/60 leading-relaxed max-w-[38ch]">{p.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-20 md:py-28 border-t border-background/12">
          <div className="container-wide">
            <motion.h2 {...fadeUp} className="font-serif text-3xl md:text-4xl tracking-tight max-w-2xl">
              How it works.
            </motion.h2>
            <div className="mt-14 space-y-px">
              {steps.map((s, i) => (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="grid md:grid-cols-12 gap-6 md:gap-10 py-8 md:py-10 border-t border-background/12"
                >
                  <p className="md:col-span-2 text-sm tracking-[0.2em] text-zenith-copper">{s.n}</p>
                  <h3 className="md:col-span-4 font-serif text-2xl leading-snug">{s.title}</h3>
                  <p className="md:col-span-6 text-background/60 leading-relaxed max-w-[52ch]">{s.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TRACK RECORD */}
        <section className="py-20 md:py-28 border-t border-background/12">
          <div className="container-wide">
            <motion.div {...fadeUp} className="border-y border-background/20 py-12 md:py-16 text-center">
              <p className="font-serif text-6xl md:text-8xl tracking-tight leading-none">100+</p>
              <p className="mt-5 text-xs uppercase tracking-[0.28em] text-background/55">
                Fractional engagements
              </p>
            </motion.div>

            <div className="mt-16 grid md:grid-cols-3 gap-px bg-background/12 border border-background/12">
              {cases.map((c, i) => (
                <motion.article
                  key={c.sector}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="bg-foreground p-8 md:p-10 flex flex-col"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-zenith-copper">{c.sector}</p>
                  <div className="mt-8 space-y-6 text-[15px] leading-relaxed">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-background/40">Challenge</p>
                      <p className="mt-2 text-background/75">{c.challenge}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-background/40">What we did</p>
                      <p className="mt-2 text-background/75">{c.action}</p>
                    </div>
                    <div className="pt-2">
                      <p className="text-xs uppercase tracking-[0.18em] text-background/40">Outcome</p>
                      <p className="mt-2 text-zenith-copper border border-dashed border-zenith-copper/40 px-3 py-2 inline-block">
                        {c.outcome}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTORS */}
        <section className="py-20 md:py-28 border-t border-background/12">
          <div className="container-wide">
            <motion.h2 {...fadeUp} className="font-serif text-3xl md:text-4xl tracking-tight max-w-2xl">
              Sectors we operate in.
            </motion.h2>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-background/12 border border-background/12">
              {sectors.map((s) => (
                <div key={s} className="bg-foreground px-6 py-8 md:py-10">
                  <p className="text-base md:text-lg text-background/80">{s}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHO THIS IS FOR */}
        <section className="py-20 md:py-28 border-t border-background/12">
          <div className="container-wide grid md:grid-cols-12 gap-10">
            <motion.h2 {...fadeUp} className="md:col-span-5 font-serif text-3xl md:text-4xl tracking-tight">
              Who this is for.
            </motion.h2>
            <motion.div {...fadeUp} className="md:col-span-7 space-y-6 text-lg text-background/65 leading-relaxed max-w-[52ch]">
              <p>
                Founders and CEOs scaling into the US, Series A onward — where the
                next stage of revenue needs an operator, not another advisor.
              </p>
              <p>
                If you are pre-revenue or still searching for product-market fit,
                this is the wrong engagement and we will say so.
              </p>
            </motion.div>
          </div>
        </section>

        {/* CTA + FORM */}
        <section id="contact" className="py-20 md:py-32 border-t border-background/12">
          <div className="container-wide grid md:grid-cols-12 gap-14">
            <motion.div {...fadeUp} className="md:col-span-5">
              <h2 className="font-serif text-3xl md:text-5xl tracking-tight leading-[1.06]">
                Tell us what you're trying to sell, and to whom.
              </h2>
              <p className="mt-6 text-background/60 leading-relaxed max-w-[38ch]">
                A 30-minute call. If we have the right operator for your category,
                we'll say so. If we don't, we'll say that too.
              </p>
            </motion.div>

            <motion.form
              {...fadeUp}
              onSubmit={onSubmit}
              className="md:col-span-7 space-y-8 max-w-xl"
            >
              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <label htmlFor="name" className="text-xs uppercase tracking-[0.2em] text-background/45">
                    Name
                  </label>
                  <input
                    id="name"
                    className={field}
                    value={form.name}
                    maxLength={100}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="company" className="text-xs uppercase tracking-[0.2em] text-background/45">
                    Company
                  </label>
                  <input
                    id="company"
                    className={field}
                    value={form.company}
                    maxLength={120}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="text-xs uppercase tracking-[0.2em] text-background/45">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className={field}
                  value={form.email}
                  maxLength={255}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="problem" className="text-xs uppercase tracking-[0.2em] text-background/45">
                  What you're solving
                </label>
                <textarea
                  id="problem"
                  rows={4}
                  className={`${field} resize-none`}
                  value={form.problem}
                  maxLength={1000}
                  onChange={(e) => setForm({ ...form, problem: e.target.value })}
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="bg-background text-foreground hover:bg-background/90 rounded-none px-8"
              >
                Book a 30-minute call
              </Button>
            </motion.form>
          </div>
        </section>
      </div>
    </Layout>
  );
}
