import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { SectionLabel } from "@/components/ui/section-label";
import { ArrowRight, Check } from "lucide-react";
import FoundersDealWith from "@/components/FoundersDealWith";

const fiPains = [
  { problem: "Generalist investors don't understand regulatory risk, so raises stall on compliance questions", help: "We build fundraising materials for investors who already understand fintech and regulatory risk" },
  { problem: "Non-standard lending models make it hard to find lenders who understand the business", help: "We structure debt around the business's actual lending model, not a generic template" },
  { problem: "Companies don't have the reporting infrastructure institutional investors expect", help: "We build investor-ready financial models and data rooms from day one" },
  { problem: "Scaling across markets adds regulatory and financial complexity most advisors miss", help: "We structure capital and reporting to hold up across every market the business operates in" },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const whyZenith = [
  {
    title: "Embedded, Not Advisory",
    description:
      "Operators who work inside the deal, not just advise from a distance",
  },
  {
    title: "Anonymized Track Record",
    description:
      "Real engagement experience across fintech, crypto, and non-banking lenders",
  },
  {
    title: "Cross-Industry Structuring",
    description:
      "Debt, equity, and M&A expertise applied consistently, not reinvented per client",
  },
];

const bankingSpecializations = [
  {
    title: "Digital Banking Platforms",
    description:
      "End-to-end advisory for licensed digital banks, from capital structuring to regulatory readiness and investor positioning",
  },
  {
    title: "Payments & Financial Infrastructure",
    description:
      "Full-service support for payments platforms, covering financing, compliance strategy, and growth planning",
  },
];

const nonBankingSpecializations = [
  {
    title: "Fintech Platforms",
    description:
      "One-stop advisory for fintech companies, from fundraising strategy to financial infrastructure and investor relations",
  },
  {
    title: "Non-Bank Lenders (NBFIs)",
    description:
      "Complete advisory across debt structuring, lending model design, and lender negotiations",
  },
  {
    title: "Crypto & Digital Assets",
    description:
      "Full-scope advisory covering tokenomics, liquidity strategy, investor readiness, and regulatory positioning",
  },
  {
    title: "Family Office & Fund Structuring",
    description:
      "End-to-end support for fund formation, partnership structuring, and institutional capital raising",
  },
];

const howWeWork = [
  {
    title: "Regulatory & Financial Audit",
    description:
      "We start by understanding the compliance environment and the numbers together",
  },
  {
    title: "Capital Structuring",
    description:
      "We build the model suited to your licensing status and lending model",
  },
  {
    title: "Investor Positioning",
    description:
      "We prepare you for investors who already understand fintech and regulatory risk",
  },
  {
    title: "Close & Beyond",
    description:
      "We stay involved through close and into your next raise",
  },
];

const valueDelivered = [
  {
    title: "Financial models that account for regulatory and compliance realities",
    description: "",
  },
  {
    title: "Fundraising materials built for fintech-literate investors",
    description: "",
  },
  {
    title: "Faster diligence cycles because the numbers are already investor-ready",
    description: "",
  },
  {
    title: "A structuring partner who stays through close, not just to the pitch",
    description: "",
  },
];

const engagements = [
  {
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80",
    caption: "Secured institutional backing from a family office for a crypto platform",
  },
  {
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80",
    caption: "Launched a crypto fund with institutional backing",
  },
  {
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80",
    caption: "Closed a pre-seed funding round for a fintech platform",
  },
  {
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    caption: "Raised $500K in capital for a fintech company",
  },
  {
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    caption: "Structured debt financing for a non-banking financial institution's lending operations",
  },
  {
    image: "https://bvvrmgiqvemyomylbhqo.supabase.co/storage/v1/object/public/blog-images/blog/1767590138266-nkl6f.jpg",
    caption: "How We Helped Bloxley Raise $2.5M: A Fractional CFO Case Study",
    link: "/blog/how-we-helped-bloxley-raise-25m-a-fractional-cfo-case-study",
  },
];

export default function FinancialInstitutes() {
  return (
    <Layout>
      <Helmet>
        <title>
          Financial Institutes | Zenith — Capital Infrastructure for Financial Innovators
        </title>
        <meta
          name="description"
          content="Zenith structures capital for banking and non-banking financial institutions, from fintech platforms to non-banking lenders, with regulatory complexity built in from day one."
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
              Industries · Financial Institutes
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
              Financial Institutes (Banking and Non-Banking).
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative w-full aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-border"
          >
            <img
              src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80"
              alt="Fintech dashboard and digital trading screens"
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="max-w-4xl">
            <SectionLabel>Approach</SectionLabel>
            <div className="space-y-6 mt-6">
              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed">
                Financial institutions, from fintech platforms to non-banking lenders, operate under regulatory complexity most advisors don't understand well enough to finance properly. Compliance risk and unconventional lending models get mispriced by generalist funds and advisors.
              </p>
              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed">
                Zenith structures capital for banking and non-banking financial institutions with that complexity built in from day one, whether the client is a fintech platform raising seed capital or a lender structuring debt around its own book.
              </p>
              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed">
                That means financial models that account for regulatory reality, and fundraising materials built for investors who already understand fintech and lending economics.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <FoundersDealWith title="What Financial Institutions Deal With" items={fiPains} />

      {/* WHY ZENITH */}
      <section className="py-14 md:py-20 border-t border-border bg-muted/30">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Why Zenith</SectionLabel>
            <h2 className="heading-lg mt-4">Why Zenith</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {whyZenith.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
              >
                <h3 className="font-serif text-lg md:text-xl font-medium mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALIZATION GRID */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Coverage</SectionLabel>
            <h2 className="heading-lg mt-4">
              Our Financial Institutes{" "}
              <span className="italic-emphasis">Coverage</span>
            </h2>
          </motion.div>
          <div className="mb-16">
            <h3 className="font-serif text-2xl md:text-3xl font-medium mb-6 text-center">Banking</h3>
            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {bankingSpecializations.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
                >
                  <h3 className="font-serif text-lg md:text-xl font-medium mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-serif text-2xl md:text-3xl font-medium mb-6 text-center">Non-Banking</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {nonBankingSpecializations.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
                >
                  <h3 className="font-serif text-lg md:text-xl font-medium mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE BAND */}
      <section className="border-t border-border">
        <div className="relative w-full h-[320px] md:h-[460px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&q=80"
            alt="Fintech and digital finance workspace"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="py-14 md:py-20 border-t border-border bg-muted/30">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>How We Work</SectionLabel>
            <h2 className="heading-lg mt-4">How We Work</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howWeWork.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
              >
                <h3 className="font-serif text-lg md:text-xl font-medium mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUE DELIVERED */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Value</SectionLabel>
            <h2 className="heading-lg mt-4">Value Delivered</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {valueDelivered.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="border border-border rounded-xl p-6 md:p-8 bg-background shadow-sm"
              >
                <p className="font-serif text-lg md:text-xl font-medium text-foreground">
                  {item.title}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OUTCOMES ORIENTATED */}
      <section className="py-14 md:py-20 border-t border-border bg-muted/30">
        <div className="container-wide">
          <motion.div {...fadeUp} className="text-center mb-12 md:mb-16">
            <SectionLabel>Outcomes</SectionLabel>
            <h2 className="heading-lg mt-4">
              Specific deliverables.{" "}
              <span className="italic-emphasis">
                Outcomes your investors will see on day one of diligence.
              </span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                header: "Pre-Seed / Seed",
                bullets: [
                  "Investor-Ready Financial Model",
                  "Regulatory Cost Mapping",
                  "Pitch Deck Financials",
                  "Cap Table Structuring",
                ],
              },
              {
                header: "Growth Stage",
                bullets: [
                  "Unit Economics & Lending Model",
                  "Investor-Ready Data Room",
                  "Debt Structuring Support",
                  "Warm Investor Introductions",
                ],
              },
              {
                header: "Institutional Scale",
                bullets: [
                  "Multi-Cycle Financial Model",
                  "Fund & Partnership Structuring",
                  "Board-Level Reporting Package",
                  "Institutional Investor Narrative",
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
                <h3 className="font-serif text-lg md:text-xl font-medium mb-4">
                  {col.header}
                </h3>
                <ul className="space-y-3">
                  {col.bullets.map((bullet, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-foreground/50 mt-0.5 shrink-0" />
                      <span className="text-muted-foreground text-sm leading-relaxed">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <motion.div {...fadeUp} className="text-center mt-12 md:mt-16">
            <p className="text-muted-foreground text-lg leading-relaxed">
              Every engagement starts with a free audit. Every deliverable is built before you speak to a single investor.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SELECTED ENGAGEMENTS */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <motion.div {...fadeUp} className="mb-12 md:mb-16">
            <SectionLabel>Selected Engagements</SectionLabel>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {engagements.map((tile, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {tile.link ? (
                  <Link to={tile.link} className="block group cursor-pointer">
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border group-hover:border-primary/30 transition-colors">
                      <img
                        src={tile.image}
                        alt={tile.caption}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover"
                        style={{ objectFit: 'cover' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />
                    </div>
                    <p className="mt-4 text-foreground/80 text-sm md:text-base leading-relaxed group-hover:text-primary transition-colors">
                      {tile.caption}
                    </p>
                  </Link>
                ) : (
                  <>
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border">
                      <img
                        src={tile.image}
                        alt={tile.caption}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />
                    </div>
                    <p className="mt-4 text-foreground/80 text-sm md:text-base leading-relaxed">
                      {tile.caption}
                    </p>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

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
