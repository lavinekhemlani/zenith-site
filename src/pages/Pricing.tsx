import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CTASection } from "@/components/sections/CTASection";
import { Check, ArrowRight, Zap, Shield, Clock, Users, Star, TrendingUp, Calendar, MessageSquare } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Image imports
import workspaceHeroImg from "@/assets/pricing/workspace-hero.jpg";

const plans = [
  {
    name: "Essentials",
    price: "$2,500",
    period: "/month",
    tagline: "For early-stage startups",
    description: "Get your financial foundation right from the start.",
    features: [
      "Monthly financial close (P&L, Balance Sheet, Cash Flow)",
      "Midas Dashboard access with real-time insights",
      "Bi-weekly strategy calls with your CFO",
      "Industry-specific CFO match",
      "Bookkeeping cleanup & ongoing maintenance",
      "KPI tracking dashboard (MRR, CAC, LTV, Burn)",
      "Basic financial model & projections",
      "Vendor & expense management support",
      "Bank reconciliation & accounts payable",
      "Email support (24hr response)",
      "Quarterly business reviews",
    ],
    popular: false,
    cta: "Start with Essentials",
  },
  {
    name: "Growth",
    price: "$5,000",
    period: "/month",
    tagline: "Most popular for Series A-B",
    description: "Scale with confidence and investor-ready financials.",
    features: [
      "Everything in Essentials, plus:",
      "Dedicated Associate support (10hrs/week)",
      "13-week rolling cash flow forecast",
      "Quarterly board reports & deck preparation",
      "Full fundraising support (data room, deck, due diligence)",
      "M&A support (buy-side or sell-side)",
      "Budget vs actuals tracking",
      "Revenue recognition & deferred revenue",
      "Multi-entity consolidation",
      "Slack channel access for quick questions",
      "Weekly strategy calls with CFO",
      "Cap table management assistance",
      "Investor update templates & support",
    ],
    popular: true,
    cta: "Get Started",
  },
  {
    name: "Strategic",
    price: "$10,000",
    period: "/month",
    tagline: "For scaling companies",
    description: "Full finance function for companies ready to dominate.",
    features: [
      "Everything in Growth, plus:",
      "Dedicated Associate support (20hrs/week)",
      "Unlimited Slack/email access",
      "Daily/weekly strategy calls with dedicated CFO",
      "Advanced scenario modeling & sensitivity analysis",
      "Board meeting attendance & preparation",
      "Full investor relations management",
      "Custom financial dashboards & reporting",
      "FP&A function buildout",
      "Hiring support for finance team",
      "Treasury management & cash optimization",
      "Audit preparation & support",
      "SOC 2 / compliance financial support",
      "M&A deal support & negotiations",
      "Exit planning & preparation",
    ],
    popular: false,
    cta: "Go Strategic",
  },
];

const addOns = [
  { 
    name: "One-time bookkeeping cleanup", 
    price: "$1,500-$5,000",
    description: "Clean up messy books and establish proper accounting practices."
  },
  { 
    name: "Fundraising support package", 
    price: "$5,000-$15,000",
    description: "Complete data room, financial model, and investor deck preparation."
  },
  { 
    name: "M&A due diligence support", 
    price: "$5,000-$10,000",
    description: "Buy-side or sell-side financial due diligence and deal support."
  },
  { 
    name: "409A Valuation", 
    price: "$2,500",
    description: "IRS-compliant 409A valuations for stock option pricing."
  },
];

const benefits = [
  {
    icon: Zap,
    title: "Get Started in 48 Hours",
    description: "Fast onboarding means you'll have clarity on your finances within days, not months.",
  },
  {
    icon: Shield,
    title: "No Long-Term Contracts",
    description: "Month-to-month billing. We earn your business every month, not lock you in.",
  },
  {
    icon: Users,
    title: "Dedicated CFO Match",
    description: "Work with a CFO who understands your industry and has done this before.",
  },
  {
    icon: Clock,
    title: "Save 70% vs Full-Time",
    description: "Get senior CFO expertise at a fraction of the cost of a full-time hire.",
  },
];

const comparisons = [
  { feature: "Monthly cost", zenith: "$2.5K-$10K", fullTime: "$25K-$50K", other: "$3K-$15K" },
  { feature: "Industry expertise", zenith: true, fullTime: "Varies", other: "Rarely" },
  { feature: "Fundraising support", zenith: true, fullTime: "Sometimes", other: "Extra cost" },
  { feature: "Investor network", zenith: true, fullTime: false, other: false },
  { feature: "M&A experience", zenith: true, fullTime: "Varies", other: "Rarely" },
  { feature: "Onboarding time", zenith: "48 hours", fullTime: "3-6 months", other: "2-4 weeks" },
  { feature: "Flexibility", zenith: "Month-to-month", fullTime: "Salary commitment", other: "Varies" },
];

const testimonials = [
  {
    quote: "Zenith helped us raise our Series A in record time. Their financial models impressed every investor we met.",
    author: "Sarah Chen",
    role: "CEO, CloudSync",
    stat: "$8M raised",
  },
  {
    quote: "The Growth tier is perfect for us. We get strategic CFO guidance without the overhead of a full-time hire.",
    author: "Marcus Johnson",
    role: "Founder, TechVenture",
    stat: "70% cost savings",
  },
  {
    quote: "Their industry expertise in SaaS made all the difference. They understood our metrics from day one.",
    author: "Emily Zhang",
    role: "CEO, TechFlow",
    stat: "3x ARR growth",
  },
];

const faqs = [
  {
    question: "What's included in your monthly service?",
    answer: "Each tier includes different levels of financial support, from basic bookkeeping and reporting to comprehensive CFO services including fundraising support, M&A guidance, and strategic planning. All tiers include access to our Midas Dashboard for real-time financial insights.",
  },
  {
    question: "Do you require long-term contracts?",
    answer: "No, we operate on a month-to-month basis. We believe in earning your business every month, not locking you into long-term commitments. You can upgrade, downgrade, or cancel at any time.",
  },
  {
    question: "How quickly can we get started?",
    answer: "Most clients are onboarded within 24-48 hours. We'll schedule an initial call, gather the necessary access to your financial systems, and begin delivering value immediately.",
  },
  {
    question: "What if we need more or less support as we grow?",
    answer: "Our tiers are designed to scale with you. You can upgrade or downgrade at any time as your needs change. Many clients start with Essentials and move to Growth as they prepare for fundraising.",
  },
  {
    question: "Do you work with pre-revenue startups?",
    answer: "Yes! We work with companies at all stages. Pre-revenue startups often benefit most from our Essentials tier to establish strong financial foundations and prepare for future fundraising.",
  },
  {
    question: "How is this different from hiring a full-time CFO?",
    answer: "You get senior CFO expertise at 70-90% lower cost, with the added benefit of our team's collective experience across 100+ companies. Plus, you're not limited to one person's expertise — you get access to our entire network.",
  },
];

export default function Pricing() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={workspaceHeroImg} 
            alt="" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
        </div>

        <div className="section-padding relative z-10">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center max-w-4xl mx-auto"
            >
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-foreground rounded-full text-sm font-medium mb-6">
                Simple, Transparent Pricing
              </span>
              <h1 className="heading-xl">
                CFO expertise that <span className="italic-emphasis">scales</span> with you.
              </h1>
              <p className="body-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
                Transparent pricing. No hidden fees. Get world-class financial 
                leadership at a fraction of the cost of a full-time hire.
              </p>
              
              {/* Quick Stats */}
              <div className="flex flex-wrap justify-center gap-8 mt-12">
                {[
                  { value: "70%", label: "Cost Savings vs Full-Time" },
                  { value: "48hrs", label: "Time to Onboard" },
                  { value: "100+", label: "Companies Served" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="heading-md">{stat.value}</div>
                    <div className="body-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding bg-muted/30">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative bg-card border rounded-2xl p-8 ${
                  plan.popular 
                    ? 'border-foreground shadow-2xl scale-105 z-10' 
                    : 'border-border hover:border-foreground/30'
                } transition-all duration-300`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-foreground text-background px-4 py-1.5 text-sm font-medium rounded-full flex items-center gap-2">
                      <Star className="w-4 h-4" />
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground">{plan.tagline}</p>
                  <h3 className="heading-md mt-2">{plan.name}</h3>
                </div>

                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-5xl font-serif">{plan.price}</span>
                  <span className="text-muted-foreground text-lg">{plan.period}</span>
                </div>
                
                <p className="body-sm text-muted-foreground mb-8">{plan.description}</p>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 mt-0.5 flex-shrink-0 text-foreground" />
                      <span className="body-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant={plan.popular ? "zenith-filled" : "zenith"} 
                  size="lg"
                  className="w-full" 
                  asChild
                >
                  <Link to="/contact">
                    {plan.cta}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center body-sm text-muted-foreground mt-12"
          >
            Not sure which tier fits? Book a free consultation and we'll help you decide.
          </motion.p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg">
              Why founders <span className="italic-emphasis">choose</span> Zenith
            </h2>
            <p className="body-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              More than just financials — we become a strategic partner in your growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-muted mx-auto mb-6 flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-all duration-300">
                  <benefit.icon className="w-7 h-7" />
                </div>
                <h3 className="heading-sm mb-3">{benefit.title}</h3>
                <p className="body-sm text-muted-foreground">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg text-background">
              How we <span className="italic-emphasis">compare</span>
            </h2>
            <p className="body-lg text-background/60 mt-4 max-w-2xl mx-auto">
              See how Zenith stacks up against traditional options.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="overflow-x-auto"
          >
            <table className="w-full">
              <thead>
                <tr className="border-b border-background/20">
                  <th className="text-left py-4 pr-8 font-medium text-background/60">Feature</th>
                  <th className="text-center py-4 px-6 font-medium">
                    <span className="bg-background text-foreground px-4 py-1.5 rounded-full text-sm">Zenith</span>
                  </th>
                  <th className="text-center py-4 px-6 font-medium text-background/60">Full-Time CFO</th>
                  <th className="text-center py-4 px-6 font-medium text-background/60">Other Fractional</th>
                </tr>
              </thead>
              <tbody>
                {comparisons.map((row, index) => (
                  <tr key={row.feature} className="border-b border-background/10">
                    <td className="py-4 pr-8 text-background/80">{row.feature}</td>
                    <td className="text-center py-4 px-6">
                      {typeof row.zenith === 'boolean' ? (
                        row.zenith ? (
                          <Check className="w-5 h-5 text-background mx-auto" />
                        ) : (
                          <span className="text-background/40">—</span>
                        )
                      ) : (
                        <span className="font-medium text-background">{row.zenith}</span>
                      )}
                    </td>
                    <td className="text-center py-4 px-6">
                      {typeof row.fullTime === 'boolean' ? (
                        row.fullTime ? (
                          <Check className="w-5 h-5 text-background/40 mx-auto" />
                        ) : (
                          <span className="text-background/40">—</span>
                        )
                      ) : (
                        <span className="text-background/60">{row.fullTime}</span>
                      )}
                    </td>
                    <td className="text-center py-4 px-6">
                      {typeof row.other === 'boolean' ? (
                        row.other ? (
                          <Check className="w-5 h-5 text-background/40 mx-auto" />
                        ) : (
                          <span className="text-background/40">—</span>
                        )
                      ) : (
                        <span className="text-background/60">{row.other}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg">
              Trusted by <span className="italic-emphasis">leading</span> founders
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="zenith-card hover:border-foreground/30 transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp className="w-5 h-5 text-muted-foreground" />
                  <span className="font-medium text-sm">{testimonial.stat}</span>
                </div>
                <blockquote className="body-md mb-6">"{testimonial.quote}"</blockquote>
                <div>
                  <div className="font-medium">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="section-padding bg-muted/30">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="heading-lg">Additional Services</h2>
            <p className="body-md text-muted-foreground mt-4">
              One-time services to complement your monthly package.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {addOns.map((addon, index) => (
              <motion.div
                key={addon.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 hover:border-foreground/30 transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-medium">{addon.name}</h3>
                  <span className="font-serif text-lg">{addon.price}</span>
                </div>
                <p className="body-sm text-muted-foreground">{addon.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="heading-lg">Frequently Asked Questions</h2>
            <p className="body-md text-muted-foreground mt-4">
              Everything you need to know about our pricing.
            </p>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <AccordionItem 
                  value={`item-${index}`}
                  className="border border-border rounded-xl px-6 bg-card"
                >
                  <AccordionTrigger className="body-md font-medium hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="body-sm text-muted-foreground pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-narrow text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-lg text-background mb-6">
              Ready to transform your <span className="italic-emphasis">finances</span>?
            </h2>
            <p className="body-lg text-background/70 mb-8 max-w-2xl mx-auto">
              Book a free 30-minute consultation. We'll discuss your needs 
              and help you find the right tier for your business.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-background/30 text-background hover:bg-background hover:text-foreground"
                asChild
              >
                <Link to="/contact">
                  <Calendar className="mr-2 w-4 h-4" />
                  Book a Consultation
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-background/30 text-background hover:bg-background hover:text-foreground"
                asChild
              >
                <Link to="/contact">
                  <MessageSquare className="mr-2 w-4 h-4" />
                  Send a Message
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
