import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CTASection } from "@/components/sections/CTASection";
import { ArrowRight, Shield, Users, LineChart } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Experience You Can Trust",
    description: "No matter your industry, we've worked with businesses facing challenges just like yours. We understand the pressure, the pace, and the decisions that matter and we help you navigate them with confidence.",
  },
  {
    icon: Users,
    title: "Dependable, Consistent Support",
    description: "You gain a CFO function you can count on, day in and day out. With steady execution, clear communication, and reliable financial oversight, your business operates with the consistency and confidence you need to scale.",
  },
  {
    icon: LineChart,
    title: "Clarity You Can Act On",
    description: "We break down the complex so you can stay focused on what you do best. With clear insights and reliable systems, every decision becomes easier and every step more intentional.",
  },
];

const industries = [
  {
    name: "SaaS & Technology",
    description: "Helping SaaS founders turn recurring revenue into predictable growth.",
    challenges: ["ARR forecasting", "Churn analysis", "Unit economics"],
  },
  {
    name: "E-commerce and DTC",
    description: "Giving founders the financial clarity to scale profitably and exit strategically.",
    challenges: ["Inventory management", "CAC optimization", "Margin analysis"],
  },
  {
    name: "Professional Services",
    description: "Turn billable hours into predictable profits and scalable value.",
    challenges: ["Utilization tracking", "Revenue recognition", "Cash flow management"],
  },
  {
    name: "Consumer Products & CPG",
    description: "Helping CPG leaders manage margins, inventory, and growth.",
    challenges: ["COGS optimization", "Channel profitability", "Working capital"],
  },
];

export default function Industry() {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="heading-xl">
              Solutions Built for Your <span className="italic-emphasis">Industry</span>
            </h1>
            <p className="body-lg text-muted-foreground mt-4">
              Expert guidance tailored to the unique challenges and opportunities of your sector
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

      {/* Why Choose Zenith */}
      <section className="section-padding bg-zenith-light-gray">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg">
              Why Companies Across Industries Choose Zenith
            </h2>
            <p className="body-md text-muted-foreground mt-4">
              We're committed to delivering exceptional results and building lasting partnerships.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="zenith-card bg-background"
              >
                <reason.icon className="w-8 h-8 mb-4" />
                <h3 className="heading-sm">{reason.title}</h3>
                <p className="body-sm text-muted-foreground mt-4">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="heading-lg">All industries we serve</h2>
            <p className="body-md text-muted-foreground mt-4">
              Discover how Zenith delivers specialized solutions across every major sector.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="zenith-card-hover group"
              >
                <div className="flex justify-between items-start">
                  <h3 className="heading-sm">{industry.name}</h3>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
                <p className="body-md text-muted-foreground mt-4">
                  {industry.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {industry.challenges.map((challenge) => (
                    <span 
                      key={challenge}
                      className="bg-muted px-3 py-1 rounded-sm text-xs"
                    >
                      {challenge}
                    </span>
                  ))}
                </div>
                <div className="mt-6">
                  <Link 
                    to="/contact" 
                    className="body-sm font-medium hover:underline underline-offset-4"
                  >
                    Explore Industry →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}
