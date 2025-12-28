import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link, useParams, Navigate } from "react-router-dom";
import { CTASection } from "@/components/sections/CTASection";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { services } from "@/data/services";
import { Helmet } from "react-helmet-async";

export default function ServiceDetail() {
  const { serviceId } = useParams<{ serviceId: string }>();
  
  const service = services.find(s => s.id === serviceId);
  const currentIndex = services.findIndex(s => s.id === serviceId);
  const nextService = services[(currentIndex + 1) % services.length];
  const prevService = services[(currentIndex - 1 + services.length) % services.length];

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <Layout>
      <Helmet>
        <title>{service.title} | Zenith - Financial Strategy for Startups</title>
        <meta name="description" content={service.longDescription} />
      </Helmet>

      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-background via-background to-muted/30 overflow-hidden">
        <div className="container-wide">
          {/* Back Link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link 
              to="/services" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              All Services
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${service.color}`} />
                <span className="text-sm text-muted-foreground font-medium">0{currentIndex + 1} / 0{services.length}</span>
              </div>

              <h1 className="heading-xl mb-4">{service.title}</h1>
              <p className="text-xl text-muted-foreground font-light italic mb-6">
                {service.tagline}
              </p>
              <p className="body-lg text-muted-foreground max-w-2xl">
                {service.longDescription}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Button variant="zenith-cta" size="lg" asChild>
                  <Link to="/contact">
                    Get Started
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/pricing">
                    View Pricing
                  </Link>
                </Button>
              </div>
            </motion.div>

            {/* Stats Panel */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="bg-foreground text-background rounded-2xl p-8 lg:p-10">
                <div className="text-sm text-background/60 mb-6 uppercase tracking-wide">Key Metrics</div>
                <div className="space-y-6">
                  {service.stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                      className="flex items-baseline justify-between border-b border-background/10 pb-4 last:border-0"
                    >
                      <span className="text-background/70">{stat.label}</span>
                      <span className="text-3xl font-serif">{stat.value}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="section-padding bg-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="heading-lg mb-4">What You'll Get</h2>
            <p className="body-lg text-muted-foreground max-w-2xl">
              Comprehensive deliverables tailored to your needs and stage.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.deliverables.map((deliverable, index) => (
              <motion.div
                key={deliverable.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 hover:shadow-sm transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0 opacity-80 group-hover:opacity-100 transition-opacity`}>
                    <span className="text-white font-medium text-sm">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-lg mb-2 group-hover:text-primary transition-colors">
                      {deliverable.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {deliverable.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4"
            >
              <div className="lg:sticky lg:top-32">
                <h2 className="heading-lg mb-4">Why It Matters</h2>
                <p className="body-lg text-muted-foreground">
                  The tangible impact of working with us on {service.title.toLowerCase()}.
                </p>
              </div>
            </motion.div>

            <div className="lg:col-span-8 space-y-8">
              {service.benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-6 pb-8 border-b border-border last:border-0"
                >
                  <div className="text-4xl font-serif text-muted-foreground/30">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="heading-sm mb-3">{benefit.title}</h3>
                    <p className="body-md text-muted-foreground">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-narrow text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-lg mb-6">
              Ready to Transform Your {service.title.includes("&") ? service.title : service.title + " Strategy"}?
            </h2>
            <p className="body-lg text-background/70 mb-8 max-w-xl mx-auto">
              Book a free 30-minute consultation to discuss how we can help.
            </p>
            <Button variant="outline" size="lg" className="border-background/20 text-background hover:bg-background hover:text-foreground" asChild>
              <Link to="/contact">
                Schedule Your Call
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Other Services Navigation */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="heading-lg">Explore Other Services</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Link to={`/services/${prevService.id}`} className="block group">
                <div className="border border-border rounded-xl p-6 hover:border-primary/50 hover:bg-muted/30 transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <ArrowLeft className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:-translate-x-1 transition-all" />
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">Previous Service</p>
                      <h3 className="font-medium text-lg group-hover:text-primary transition-colors">
                        {prevService.title}
                      </h3>
                    </div>
                    <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${prevService.color}`} />
                  </div>
                </div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Link to={`/services/${nextService.id}`} className="block group">
                <div className="border border-border rounded-xl p-6 hover:border-primary/50 hover:bg-muted/30 transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${nextService.color}`} />
                    <div className="flex-1 text-right">
                      <p className="text-sm text-muted-foreground mb-1">Next Service</p>
                      <h3 className="font-medium text-lg group-hover:text-primary transition-colors">
                        {nextService.title}
                      </h3>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}