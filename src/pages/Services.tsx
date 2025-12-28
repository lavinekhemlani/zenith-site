import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CTASection } from "@/components/sections/CTASection";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/data/services";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import { Helmet } from "react-helmet-async";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  description: string;
  featured_image: string | null;
  author_name: string;
  published_at: string | null;
  created_at: string;
}

export default function Services() {
  const { data: posts } = useQuery({
    queryKey: ["featured-blog-posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("id, title, slug, description, featured_image, author_name, published_at, created_at")
        .eq("published", true)
        .order("published_at", { ascending: false })
        .limit(3);

      if (error) throw error;
      return data as BlogPost[];
    },
  });

  return (
    <Layout>
      <Helmet>
        <title>Services | Zenith - Financial Strategy for Startups</title>
        <meta name="description" content="From Strategic CFO to M&A support, discover how Zenith helps startups simplify financial complexity and drive growth." />
      </Helmet>

      {/* Hero Section - Matching About page style */}
      <section className="section-padding bg-gradient-to-br from-background via-background to-muted/30 overflow-hidden">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
                Our Services
              </span>
              <h1 className="heading-xl">
                Financial Strategy <br />
                <span className="text-primary">That Scales With You</span>
              </h1>
              <p className="body-lg text-muted-foreground mt-6 max-w-xl">
                From seed to Series C and beyond — get the financial infrastructure, 
                expertise, and strategy that helps founders make confident decisions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Button variant="zenith-cta" size="lg" asChild>
                  <Link to="/contact">
                    Book a Consultation
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/pricing">
                    View Pricing
                  </Link>
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-border">
                <div>
                  <div className="heading-md text-primary">50+</div>
                  <div className="body-sm text-muted-foreground">Founders Served</div>
                </div>
                <div>
                  <div className="heading-md text-primary">$500M+</div>
                  <div className="body-sm text-muted-foreground">Capital Raised</div>
                </div>
                <div>
                  <div className="heading-md text-primary">5+</div>
                  <div className="body-sm text-muted-foreground">Exits Completed</div>
                </div>
              </div>
            </motion.div>

            {/* Visual Element - Service Icons Grid */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative">
                {/* Background decoration */}
                <div className="absolute -inset-8 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 rounded-3xl blur-2xl" />
                
                {/* Service Icons Grid */}
                <div className="relative grid grid-cols-2 gap-4">
                  {services.slice(0, 4).map((service, index) => (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                    >
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center mb-4`}>
                        <service.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-medium text-lg">{service.title}</h3>
                      <p className="body-sm text-muted-foreground mt-1">{service.tagline}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Floating elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-4 -right-4 bg-gradient-to-br from-emerald-500 to-teal-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg"
                >
                  Trusted by 50+ founders
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              What We Offer
            </span>
            <h2 className="heading-lg">Everything Your Finance <br />Team Should Handle</h2>
            <p className="body-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Comprehensive financial services designed specifically for high-growth startups.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Link to={`/services/${service.id}`} className="block h-full">
                  <div className="h-full bg-card border border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                    {/* Icon */}
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5`}>
                      <service.icon className="w-7 h-7 text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="heading-sm group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="body-sm text-muted-foreground mt-2 mb-4">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2 mb-6">
                      {service.features.slice(0, 3).map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Zenith */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="heading-lg mb-6">
                Why Founders Choose <span className="text-primary">Zenith</span>
              </h2>
              <p className="body-lg text-background/70 mb-8">
                We're not just consultants — we're operators who've sat in your seat. 
                Our team has raised capital, managed burn, and navigated exits.
              </p>

              <div className="space-y-6">
                {[
                  { title: "Startup-First Approach", description: "Built specifically for high-growth companies, not adapted from enterprise solutions." },
                  { title: "Operator Experience", description: "Every team member has direct startup experience — we speak your language." },
                  { title: "Speed & Quality", description: "We work in days, not weeks. Your time is too valuable for anything less." },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-lg">{item.title}</h3>
                      <p className="text-background/60 mt-1">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Button variant="outline" size="lg" className="mt-8 border-background/20 text-background hover:bg-background/10" asChild>
                <Link to="/contact">
                  Schedule a Call
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: "48hr", label: "Average Turnaround", color: "from-blue-500 to-indigo-600" },
                { value: "97%", label: "Client Satisfaction", color: "from-emerald-500 to-teal-600" },
                { value: "15+", label: "Industries Served", color: "from-violet-500 to-purple-600" },
                { value: "24/7", label: "Support Available", color: "from-amber-500 to-orange-600" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="bg-background/5 backdrop-blur border border-background/10 rounded-xl p-6"
                >
                  <div className={`text-4xl font-serif font-medium bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    {stat.value}
                  </div>
                  <div className="text-background/60 mt-2">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Blogs */}
      {posts && posts.length > 0 && (
        <section className="section-padding">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-end justify-between mb-12"
            >
              <div>
                <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                  From Our Blog
                </span>
                <h2 className="heading-lg">Latest Insights</h2>
              </div>
              <Link 
                to="/blog" 
                className="hidden sm:flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
              >
                View All Posts
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {posts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group"
                >
                  <Link to={`/blog/${post.slug}`}>
                    <div className="aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-muted">
                      {post.featured_image ? (
                        <img
                          src={post.featured_image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-primary/10">
                          <span className="font-serif text-4xl text-muted-foreground/30">Z</span>
                        </div>
                      )}
                    </div>
                    <p className="body-sm text-muted-foreground mb-2">
                      {format(new Date(post.published_at || post.created_at), "MMMM d, yyyy")}
                    </p>
                    <h3 className="heading-sm group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="body-sm text-muted-foreground mt-2 line-clamp-2">
                      {post.description}
                    </p>
                  </Link>
                </motion.article>
              ))}
            </div>

            <div className="sm:hidden mt-8 text-center">
              <Link 
                to="/blog" 
                className="inline-flex items-center gap-2 text-primary font-medium"
              >
                View All Posts
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </Layout>
  );
}
