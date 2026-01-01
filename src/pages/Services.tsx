import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CTASection } from "@/components/sections/CTASection";
import { ArrowRight, Star } from "lucide-react";
import { services } from "@/data/services";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import { Helmet } from "react-helmet-async";

// Service founder images
import founder1 from "@/assets/services/founder-1.jpg";
import founder2 from "@/assets/services/founder-2.jpg";
import founder3 from "@/assets/services/founder-3.jpg";
import founder4 from "@/assets/services/founder-4.jpg";
import founder5 from "@/assets/services/founder-5.jpg";
import founder6 from "@/assets/services/founder-6.jpg";
import founder7 from "@/assets/services/founder-7.jpg";
import founder8 from "@/assets/services/founder-8.jpg";

const founderImages = [founder1, founder2, founder3, founder4, founder5, founder6, founder7, founder8];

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

            {/* Premium Visual - Testimonial Focus */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative hidden lg:flex flex-col gap-5"
            >
              {/* Main Testimonial Card */}
              <motion.div 
                className="relative rounded-2xl bg-gradient-to-br from-primary via-primary to-primary/90 p-8 text-primary-foreground overflow-hidden"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.12),transparent_50%)]" />
                <div className="absolute -right-16 -bottom-16 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary-foreground text-primary-foreground" />
                    ))}
                  </div>
                  
                  <blockquote className="text-lg font-serif leading-relaxed mb-6">
                    "Zenith helped us close our $10M Series A with Sequoia. Their financial models and investor prep were world-class."
                  </blockquote>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Kevin Cho</div>
                      <div className="text-primary-foreground/70 text-sm">CEO, Peeba</div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">$10M</div>
                      <div className="text-primary-foreground/70 text-xs">Series A • Sequoia</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: "$500M+", label: "Raised" },
                  { value: "50+", label: "Founders" },
                  { value: "85%", label: "Success" },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="rounded-xl bg-foreground text-background p-4 text-center"
                  >
                    <div className="text-xl font-bold font-serif">{stat.value}</div>
                    <div className="text-xs text-background/60">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Service Pills */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap gap-2"
              >
                {services.slice(0, 4).map((service, i) => (
                  <motion.div
                    key={service.id}
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border text-sm"
                  >
                    <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color}`} />
                    {service.title}
                  </motion.div>
                ))}
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-muted/50 text-muted-foreground text-sm">
                  +{services.length - 4} more
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services - Card Layout with Parallax */}
      <section className="section-padding overflow-hidden">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              What We Offer
            </span>
            <h2 className="heading-lg max-w-3xl mx-auto">Everything Your Finance Team Should Handle</h2>
            <p className="body-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Comprehensive financial services designed specifically for high-growth startups.
            </p>
          </motion.div>

          {/* Services Cards Grid */}
          <div className="space-y-8">
            {services.map((service, index) => {
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  <motion.div
                    className={`relative rounded-2xl bg-gradient-to-br ${
                      index % 2 === 0 
                        ? "from-muted/50 via-muted/30 to-background" 
                        : "from-primary/5 via-primary/[0.02] to-background"
                    } border border-border overflow-hidden`}
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="grid lg:grid-cols-12 gap-0">
                      {/* Content Side */}
                      <div className={`lg:col-span-7 p-8 lg:p-12 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                        <motion.div
                          initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: 0.2 }}
                        >
                          <div className="flex items-center gap-3 mb-4">
                            <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${service.color}`} />
                            <span className="text-sm font-medium text-muted-foreground">0{index + 1}</span>
                          </div>
                          
                          <h3 className="heading-md mb-4">{service.title}</h3>
                          <p className="body-md text-muted-foreground mb-6 leading-relaxed">
                            {service.longDescription}
                          </p>

                          {/* Stats */}
                          <div className="flex flex-wrap gap-8 mb-8 py-6 border-y border-border">
                            {service.stats.map((stat) => (
                              <div key={stat.label}>
                                <div className={`text-2xl font-serif font-medium bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
                                  {stat.value}
                                </div>
                                <div className="text-sm text-muted-foreground">{stat.label}</div>
                              </div>
                            ))}
                          </div>

                          {/* Key Deliverables */}
                          <div className="grid sm:grid-cols-2 gap-3 mb-8">
                            {service.deliverables.slice(0, 4).map((deliverable) => (
                              <div 
                                key={deliverable.title}
                                className="flex items-start gap-2 text-sm"
                              >
                                <span className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} shrink-0`} />
                                <span className="text-muted-foreground">{deliverable.title}</span>
                              </div>
                            ))}
                          </div>

                          <Link 
                            to={`/services/${service.id}`}
                            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all group"
                          >
                            Explore {service.title}
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </motion.div>
                      </div>

                      {/* Image Side with Parallax */}
                      <div className={`lg:col-span-5 relative min-h-[300px] lg:min-h-[500px] ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                        <motion.div
                          className="absolute inset-0 overflow-hidden"
                          initial={{ scale: 1.1 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                        >
                          {/* Gradient Overlay */}
                          <div className={`absolute inset-0 z-10 ${
                            index % 2 === 0 
                              ? "bg-gradient-to-r from-muted/80 via-transparent to-transparent lg:from-muted/50" 
                              : "bg-gradient-to-l from-primary/5 via-transparent to-transparent lg:from-primary/[0.02]"
                          }`} />
                          
                          {/* Founder Image with Parallax */}
                          <motion.img
                            src={founderImages[index % founderImages.length]}
                            alt={`Happy founder using ${service.title}`}
                            className="w-full h-full object-cover"
                            style={{ originY: 0.5 }}
                            initial={{ y: 30, scale: 1.15 }}
                            whileInView={{ y: 0, scale: 1.05 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                          />
                        </motion.div>

                        {/* Floating Stats Badge */}
                        <motion.div
                          className={`absolute z-20 ${
                            index % 2 === 0 ? "bottom-6 right-6" : "bottom-6 left-6"
                          } bg-background/95 backdrop-blur-sm rounded-xl p-4 border border-border shadow-lg`}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: 0.4 }}
                        >
                          <div className={`text-xl font-serif font-bold bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
                            {service.stats[0]?.value}
                          </div>
                          <div className="text-xs text-muted-foreground">{service.stats[0]?.label}</div>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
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