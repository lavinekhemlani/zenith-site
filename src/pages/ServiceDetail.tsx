import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link, useParams, Navigate } from "react-router-dom";
import { CTASection } from "@/components/sections/CTASection";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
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

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                {service.tagline}
              </span>
              <h1 className="heading-xl">{service.title}</h1>
              <p className="body-lg text-muted-foreground mt-6 max-w-xl">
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

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-8 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 rounded-3xl blur-2xl" />
              
              <div className="relative grid grid-cols-1 gap-4">
                {service.stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="bg-card border border-border rounded-xl p-6 flex items-center gap-6"
                  >
                    <div className={`text-4xl font-serif font-medium bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
                      {stat.value}
                    </div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="section-padding bg-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg">What's Included</h2>
            <p className="body-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Everything you need to transform your financial operations.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 flex items-start gap-4"
              >
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0`}>
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-medium text-lg">{feature}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg">The Benefits</h2>
            <p className="body-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              How {service.title} transforms your business.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {service.benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-card to-muted/50 border border-border rounded-2xl p-8 h-full">
                  {/* Number indicator */}
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}>
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                  
                  <h3 className="heading-sm mb-4">{benefit.title}</h3>
                  <p className="body-md text-muted-foreground">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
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

      {/* Other Services */}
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
                <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${prevService.color} flex items-center justify-center`}>
                      <prevService.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">Previous</p>
                      <h3 className="font-medium text-lg group-hover:text-primary transition-colors">
                        {prevService.title}
                      </h3>
                    </div>
                    <ArrowLeft className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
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
                <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    <div className="flex-1 text-right">
                      <p className="text-sm text-muted-foreground">Next</p>
                      <h3 className="font-medium text-lg group-hover:text-primary transition-colors">
                        {nextService.title}
                      </h3>
                    </div>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${nextService.color} flex items-center justify-center`}>
                      <nextService.icon className="w-6 h-6 text-white" />
                    </div>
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
