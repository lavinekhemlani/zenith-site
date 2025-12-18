import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CTASection } from "@/components/sections/CTASection";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Strategic CFO",
    description: "Provides high-level financial leadership to guide business strategy and decision-making.",
    features: ["Financial strategy development", "Board presentation support", "KPI tracking & analysis"],
  },
  {
    title: "Investor Relations",
    description: "Manage communications with investors and stakeholders, ensuring transparency and trust.",
    features: ["Investor deck creation", "Data room preparation", "Due diligence support"],
  },
  {
    title: "Growth Finance",
    description: "Turn complex financial data into actionable insights, helping leaders make smarter decisions.",
    features: ["Revenue forecasting", "Unit economics analysis", "Scenario modeling"],
  },
  {
    title: "Tax Planning",
    description: "Optimize tax strategy, compliance, and liability to improve financial efficiency.",
    features: ["Tax optimization strategies", "R&D tax credits", "Entity structuring"],
  },
  {
    title: "M&A Support",
    description: "Expert guidance through mergers, acquisitions, and exit planning processes.",
    features: ["Valuation analysis", "Deal structuring", "Post-merger integration"],
  },
  {
    title: "Cash & Runway",
    description: "Real-time visibility into your cash position and runway to make confident decisions.",
    features: ["13-week cash forecasting", "Burn rate analysis", "Runway optimization"],
  },
];

const blogs = [
  {
    title: "Fractional CFO vs. Full-Time CFO: Which Is Right for You?",
    excerpt: "Understanding when to hire fractional finance leadership vs building an in-house team.",
  },
  {
    title: "5 Red Flags Your Startup Needs Financial Leadership",
    excerpt: "Warning signs that indicate it's time to bring in professional finance expertise.",
  },
  {
    title: "Why Most 7-Figure Founders Still Feel Broke",
    excerpt: "The hidden cash flow challenges that plague growing businesses.",
  },
];

export default function Services() {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h1 className="heading-xl">Our Services</h1>
            <p className="body-lg text-muted-foreground mt-4">
              Explore how Zenith helps businesses simplify financial complexity, protect margins, and drive growth across industries.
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

      {/* Services Grid */}
      <section className="section-padding bg-zenith-light-gray">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <p className="body-sm text-muted-foreground uppercase tracking-wider">Services</p>
            <h2 className="heading-lg mt-2">Zenith</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="zenith-card-hover bg-background group"
              >
                <div className="flex justify-between items-start">
                  <h3 className="heading-sm">{service.title}</h3>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
                <p className="body-md text-muted-foreground mt-4">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="body-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1 h-1 bg-foreground rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link 
                    to="/contact" 
                    className="body-sm font-medium hover:underline underline-offset-4"
                  >
                    Learn More →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Blogs */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="heading-lg">Featured Blogs</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {blogs.map((blog, index) => (
              <motion.article
                key={blog.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="zenith-card-hover group cursor-pointer"
              >
                <div className="aspect-video bg-muted rounded-sm mb-4" />
                <h3 className="heading-sm group-hover:underline underline-offset-4">{blog.title}</h3>
                <p className="body-sm text-muted-foreground mt-2">{blog.excerpt}</p>
                <p className="body-sm font-medium mt-4">Read More →</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}
