import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CTASection } from "@/components/sections/CTASection";
import { Check } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const plans = [
  {
    name: "Essentials",
    price: "$2,500",
    period: "/month",
    description: "We provide:",
    features: [
      "Monthly financial close (P&L, Balance Sheet, Cash Flow)",
      "Midas Dashboard access",
      "Monthly review call (30 min)",
      "Bookkeeping cleanup (if needed)",
    ],
    popular: false,
  },
  {
    name: "Growth",
    price: "$5,000",
    period: "/month",
    description: "Everything in essentials, plus:",
    features: [
      "13-week cash flow forecasting",
      "Quarterly board reports",
      "Industry-specific CFO match",
      "Fundraising support (data room, investor deck, due diligence)",
      "M&A support (buy-side or sell-side)",
    ],
    popular: true,
  },
  {
    name: "Strategic",
    price: "$10,000",
    period: "/month",
    description: "Everything in growth, plus:",
    features: [
      "Budget vs actuals tracking",
      "Unlimited Slack/email access",
      "Weekly strategy calls",
      "Scenario modeling & sensitivity analysis",
    ],
    popular: false,
  },
];

const addOns = [
  { name: "One-time bookkeeping cleanup", price: "$1,500-$5,000" },
  { name: "Fundraising support package", price: "$5,000-$15,000" },
];

const faqs = [
  {
    question: "What's included in your monthly service?",
    answer: "Each tier includes different levels of financial support, from basic bookkeeping and reporting to comprehensive CFO services including fundraising support, M&A guidance, and strategic planning.",
  },
  {
    question: "Do you require long-term contracts?",
    answer: "No, we operate on a month-to-month basis. We believe in earning your business every month, not locking you into long-term commitments.",
  },
  {
    question: "How quickly can we get started?",
    answer: "Most clients are onboarded within 24-48 hours. We'll schedule an initial call, gather the necessary access, and begin delivering value immediately.",
  },
  {
    question: "What if we need more or less support as we grow?",
    answer: "Our tiers are designed to scale with you. You can upgrade or downgrade at any time as your needs change.",
  },
  {
    question: "Do you work with pre-revenue startups?",
    answer: "Yes! We work with companies at all stages. Pre-revenue startups often benefit most from our Essentials tier to establish strong financial foundations.",
  },
];

export default function Pricing() {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="heading-xl">Pricing</h1>
            <p className="heading-md text-muted-foreground mt-4">
              Transparent pricing that scales with you.
            </p>
            <p className="body-md text-muted-foreground mt-4">
              Not sure which tier you need? We'll help you figure it out in your free consultation.
            </p>
            <div className="mt-8">
              <Button variant="zenith" size="lg" asChild>
                <Link to="/contact">
                  Book a Consultation
                  <span className="ml-1">›</span>
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding bg-zenith-light-gray">
        <div className="container-wide">
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`zenith-card bg-background relative ${plan.popular ? 'border-foreground' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-foreground text-background px-3 py-1 text-xs font-medium rounded-sm">
                      Most Popular
                    </span>
                  </div>
                )}
                <h3 className="heading-sm">{plan.name}</h3>
                <div className="mt-4">
                  <span className="text-4xl font-serif">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="body-sm text-muted-foreground mt-4">{plan.description}</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span className="body-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button 
                    variant={plan.popular ? "zenith-filled" : "zenith"} 
                    className="w-full" 
                    asChild
                  >
                    <Link to="/contact">Get Started</Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="section-padding">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="heading-lg">Add-Ons Available:</h2>
          </motion.div>

          <div className="space-y-4">
            {addOns.map((addon, index) => (
              <motion.div
                key={addon.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex justify-between items-center py-4 border-b border-border"
              >
                <span className="body-md">{addon.name}</span>
                <span className="body-md font-medium">{addon.price}</span>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="body-sm text-muted-foreground text-center mt-8"
          >
            Not sure which tier you need? We'll help you figure it out in your consultation.
          </motion.p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-zenith-light-gray">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="heading-lg">FAQ</h2>
            <p className="body-md text-muted-foreground mt-2">
              Common questions about pricing.
            </p>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border border-border rounded-sm px-6 bg-background"
              >
                <AccordionTrigger className="body-md font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="body-sm text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}
