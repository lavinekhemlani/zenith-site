import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CTASection } from "@/components/sections/CTASection";
import { ArrowRight } from "lucide-react";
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

      {/* Hero Section */}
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

            {/* Premium Dashboard Visual */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              {/* Glow effect behind */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/10 blur-3xl -z-10" />
              
              {/* Main container with glass effect */}
              <div className="relative rounded-3xl bg-gradient-to-br from-foreground via-foreground to-foreground/95 p-1 shadow-2xl">
                <div className="rounded-[22px] bg-gradient-to-br from-foreground to-foreground/98 p-6 overflow-hidden">
                  
                  {/* Header bar */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                      <span className="text-background/90 text-sm font-medium">Zenith Dashboard</span>
                    </div>
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-background/20" />
                      <div className="w-2.5 h-2.5 rounded-full bg-background/20" />
                      <div className="w-2.5 h-2.5 rounded-full bg-background/20" />
                    </div>
                  </div>

                  {/* Main stats row */}
                  <div className="grid grid-cols-3 gap-3 mb-5">
                    <motion.div 
                      className="col-span-2 rounded-xl bg-gradient-to-br from-primary to-primary/80 p-5"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="text-primary-foreground/70 text-xs uppercase tracking-wider mb-1">Total Raised</div>
                      <div className="text-primary-foreground text-3xl font-bold font-serif">$500M+</div>
                      <div className="flex items-center gap-2 mt-3">
                        <div className="h-1 flex-1 bg-primary-foreground/20 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-primary-foreground rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: "85%" }}
                            transition={{ delay: 0.8, duration: 1 }}
                          />
                        </div>
                        <span className="text-primary-foreground text-xs">85%</span>
                      </div>
                    </motion.div>
                    
                    <div className="space-y-3">
                      <div className="rounded-xl bg-background/10 p-4">
                        <div className="text-background/50 text-xs mb-1">Founders</div>
                        <div className="text-background text-xl font-bold">50+</div>
                      </div>
                      <div className="rounded-xl bg-background/10 p-4">
                        <div className="text-background/50 text-xs mb-1">Exits</div>
                        <div className="text-background text-xl font-bold">5+</div>
                      </div>
                    </div>
                  </div>

                  {/* Services grid */}
                  <div className="grid grid-cols-4 gap-2">
                    {services.slice(0, 4).map((service, i) => (
                      <motion.div
                        key={service.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 + i * 0.1 }}
                        className="rounded-lg bg-background/5 hover:bg-background/10 transition-colors p-3 group cursor-pointer"
                      >
                        <motion.div 
                          className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${service.color} mb-2`}
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                        />
                        <div className="text-background text-xs font-medium leading-tight">{service.title}</div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Bottom row */}
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-background/10">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {[0, 1, 2].map((i) => (
                          <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-background/30 to-background/10 border-2 border-foreground" />
                        ))}
                      </div>
                      <span className="text-background/60 text-xs">+47 founders</span>
                    </div>
                    <motion.div 
                      className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {services.length} Services
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Floating accent elements */}
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -right-4 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium shadow-xl shadow-primary/30"
              >
                Live Dashboard
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-3 -left-3 px-3 py-1.5 rounded-lg bg-card border border-border text-xs font-medium shadow-lg"
              >
                Updated in real-time
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services - Editorial Layout */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              What We Offer
            </span>
            <div className="grid lg:grid-cols-2 gap-4 lg:gap-16 items-end">
              <h2 className="heading-lg">Everything Your Finance Team Should Handle</h2>
              <p className="body-lg text-muted-foreground">
                Comprehensive financial services designed specifically for high-growth startups. 
                Each service tailored to your stage and needs.
              </p>
            </div>
          </motion.div>

          {/* Services List - Alternating Layout */}
          <div className="space-y-32">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className={`grid lg:grid-cols-12 gap-8 lg:gap-12 items-start ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Service Header */}
                <div className={`lg:col-span-4 ${index % 2 === 1 ? "lg:col-start-9" : ""}`}>
                  <div className="lg:sticky lg:top-32">
                    <motion.div 
                      className="inline-flex items-center gap-2 text-sm font-medium mb-4"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                    >
                      <motion.span 
                        className={`w-3 h-3 rounded-full bg-gradient-to-r ${service.color}`}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.2, type: "spring", stiffness: 200 }}
                      />
                      <span className="text-muted-foreground">0{index + 1}</span>
                    </motion.div>
                    
                    <motion.h3 
                      className="heading-md mb-3"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.15 }}
                    >
                      {service.title}
                    </motion.h3>
                    
                    <motion.p 
                      className="body-md text-muted-foreground mb-6"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      {service.longDescription}
                    </motion.p>
                    
                    {/* Stats */}
                    <motion.div 
                      className="flex flex-wrap gap-6 mb-6 py-6 border-y border-border"
                      initial={{ opacity: 0, scaleX: 0.8 }}
                      whileInView={{ opacity: 1, scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.25 }}
                    >
                      {service.stats.map((stat, statIndex) => (
                        <motion.div 
                          key={stat.label}
                          initial={{ opacity: 0, y: 15 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: 0.3 + statIndex * 0.1 }}
                        >
                          <div className={`text-2xl font-serif font-medium bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
                            {stat.value}
                          </div>
                          <div className="text-sm text-muted-foreground">{stat.label}</div>
                        </motion.div>
                      ))}
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.4 }}
                    >
                      <Link 
                        to={`/services/${service.id}`}
                        className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all group"
                      >
                        Learn more about {service.title}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </motion.div>
                  </div>
                </div>

                {/* Deliverables Grid */}
                <div className={`lg:col-span-8 ${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.deliverables.map((deliverable, i) => (
                      <motion.div
                        key={deliverable.title}
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 0.5, 
                          delay: 0.1 + i * 0.08,
                          ease: [0.25, 0.1, 0.25, 1]
                        }}
                        whileHover={{ 
                          y: -4, 
                          transition: { duration: 0.2 } 
                        }}
                        className="group p-5 rounded-lg bg-muted/30 hover:bg-muted/60 border border-transparent hover:border-border transition-all duration-300"
                      >
                        <motion.h4 
                          className="font-medium mb-2 group-hover:text-primary transition-colors"
                        >
                          {deliverable.title}
                        </motion.h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {deliverable.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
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
                Why Founders Choose <span className="italic-emphasis">Zenith</span>
              </h2>
              <p className="body-lg text-background/70 mb-8">
                We're not just consultants — we're operators who've sat in your seat. 
                Our team has raised capital, managed burn, and navigated exits.
              </p>

              <div className="space-y-8">
                {[
                  { 
                    number: "01",
                    title: "Startup-First Approach", 
                    description: "Built specifically for high-growth companies, not adapted from enterprise solutions." 
                  },
                  { 
                    number: "02",
                    title: "Operator Experience", 
                    description: "Every team member has direct startup experience — we speak your language." 
                  },
                  { 
                    number: "03",
                    title: "Speed & Quality", 
                    description: "We work in days, not weeks. Your time is too valuable for anything less." 
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex gap-6"
                  >
                    <div className="text-sm text-background/40 font-medium">{item.number}</div>
                    <div>
                      <h3 className="font-medium text-lg mb-1">{item.title}</h3>
                      <p className="text-background/60">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Button variant="outline" size="lg" className="mt-10 border-background/20 text-background hover:bg-background/10" asChild>
                <Link to="/contact">
                  Schedule a Call
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: "48hr", label: "Average Turnaround" },
                  { value: "97%", label: "Client Satisfaction" },
                  { value: "15+", label: "Industries Served" },
                  { value: "24/7", label: "Support Available" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="bg-background/5 backdrop-blur border border-background/10 rounded-lg p-6"
                  >
                    <div className="text-4xl font-serif font-medium text-background mb-2">
                      {stat.value}
                    </div>
                    <div className="text-background/60 text-sm">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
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
                    <div className="aspect-[16/10] rounded-lg overflow-hidden mb-5 bg-muted">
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