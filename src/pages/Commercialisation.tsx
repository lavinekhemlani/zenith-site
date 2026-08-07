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
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    alt: "Global network infrastructure representing enterprise technology sold into banks",
  },
  {
    sector: "B2B sales enablement",
    challenge: "Teams selling complex products without a repeatable way to explain or close them.",
    action: "Built and ran training programmes tied to live pipeline, not classroom theory.",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80",
    alt: "Sales team working through a pipeline session in a meeting room",
  },
  {
    sector: "Brand commercialisation",
    challenge: "Established brands taking product to market alongside large-name partners.",
    action: "Ran commercialisation across pharmaceutical, consumer and technology partnerships.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    alt: "Retail storefront representing consumer brand commercialisation",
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
    "w-full bg-transparent border-b border-foreground/15 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-zenith-copper transition-colors";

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

      <div className="bg-background text-foreground">
        {/* HERO */}
        <section className="pt-10 pb-14 md:pt-14 md:pb-20">
          <div className="container-wide grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <p className="body-sm uppercase tracking-[0.2em] text-muted-foreground mb-6">
                Growth &amp; Commercialisation
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
                We don't send consultants. We embed an operator who already knows
                your market.
              </h1>
              <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
                They sit inside your business and own go-to-market — your category,
                your buyers, your number.
              </p>
              <div className="mt-12">
                <Button size="lg" className="rounded-full px-8" asChild>
                  <a href="#contact">Book a 30-minute call</a>
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80"
                alt="Embedded operator working alongside a founding team"
                loading="lazy"
                className="w-full h-[320px] md:h-[420px] lg:h-[520px] object-cover rounded-xl"
              />
            </motion.div>
          </div>
        </section>


        {/* PROBLEM */}
        <section className="py-20 md:py-28 border-t border-border">
          <div className="container-wide">
            <motion.h2 {...fadeUp} className="font-serif text-3xl md:text-4xl tracking-tight max-w-2xl">
              The three ways this usually goes wrong.
            </motion.h2>
            <div className="mt-14 grid md:grid-cols-3 gap-6">
              {problems.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="p-8 md:p-10 border border-border rounded-xl"
                >
                  <h3 className="font-serif text-xl md:text-2xl leading-snug">{p.title}</h3>
                  <p className="mt-4 text-muted-foreground leading-relaxed max-w-[38ch]">{p.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-20 md:py-28 border-t border-border">
          <div className="container-wide">
            <motion.h2 {...fadeUp} className="font-serif text-3xl md:text-4xl tracking-tight max-w-2xl">
              How it works.
            </motion.h2>
            <div className="mt-14 space-y-0">
              {steps.map((s, i) => (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="grid md:grid-cols-12 gap-6 md:gap-10 py-8 md:py-10 border-t border-border"
                >
                  <p className="md:col-span-2 text-sm tracking-[0.2em] text-muted-foreground">{s.n}</p>
                  <h3 className="md:col-span-4 font-serif text-2xl leading-snug">{s.title}</h3>
                  <p className="md:col-span-6 text-muted-foreground leading-relaxed max-w-[52ch]">{s.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* BANNER */}
        <section className="border-t border-border">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80"
            alt="Corporate towers representing the enterprise markets our operators sell into"
            loading="lazy"
            className="w-full h-[260px] md:h-[420px] object-cover"
          />
        </section>

        {/* TRACK RECORD */}
        <section className="py-20 md:py-28 border-t border-border">
          <div className="container-wide">
            <motion.div {...fadeUp} className="border-y border-border py-12 md:py-16 text-center">
              <p className="font-serif text-6xl md:text-8xl tracking-tight leading-none">100+</p>
              <p className="mt-5 text-xs uppercase tracking-[0.28em] text-muted-foreground">
                Fractional engagements
              </p>
            </motion.div>

            <div className="mt-16 grid md:grid-cols-3 gap-6">
              {cases.map((c, i) => (
                <motion.article
                  key={c.sector}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="flex flex-col border border-border rounded-xl overflow-hidden"
                >
                  <img
                    src={c.image}
                    alt={c.alt}
                    loading="lazy"
                    className="w-full h-52 object-cover"
                  />
                  <div className="p-8 md:p-10">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{c.sector}</p>
                    <div className="mt-8 space-y-6 text-[15px] leading-relaxed">
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Challenge</p>
                        <p className="mt-2 text-foreground/80">{c.challenge}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">What we did</p>
                        <p className="mt-2 text-foreground/80">{c.action}</p>
                      </div>
                    </div>
                  </div>
                </motion.article>

              ))}
            </div>
          </div>
        </section>

        {/* SECTORS */}
        <section className="py-20 md:py-28 border-t border-border">
          <div className="container-wide">
            <motion.h2 {...fadeUp} className="font-serif text-3xl md:text-4xl tracking-tight max-w-2xl">
              Sectors we operate in.
            </motion.h2>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-xl overflow-hidden">
              {sectors.map((s) => (
                <div key={s} className="bg-background px-6 py-8 md:py-10">
                  <p className="text-base md:text-lg text-foreground/80">{s}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHO THIS IS FOR */}
        <section className="py-20 md:py-28 border-t border-border">
          <div className="container-wide grid md:grid-cols-12 gap-10">
            <motion.h2 {...fadeUp} className="md:col-span-5 font-serif text-3xl md:text-4xl tracking-tight">
              Who this is for.
            </motion.h2>
            <motion.div {...fadeUp} className="md:col-span-7 space-y-6 text-lg text-muted-foreground leading-relaxed max-w-[52ch]">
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
        <section id="contact" className="py-20 md:py-32 border-t border-border">
          <div className="container-wide grid md:grid-cols-12 gap-14">
            <motion.div {...fadeUp} className="md:col-span-5">
              <h2 className="font-serif text-3xl md:text-5xl tracking-tight leading-[1.06]">
                Tell us what you're trying to sell, and to whom.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed max-w-[38ch]">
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
                  <label htmlFor="name" className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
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
                  <label htmlFor="company" className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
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
                <label htmlFor="email" className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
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
                <label htmlFor="problem" className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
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
              <Button type="submit" size="lg" className="rounded-full px-8">
                Book a 30-minute call
              </Button>
            </motion.form>
          </div>
        </section>
      </div>
    </Layout>
  );
}
