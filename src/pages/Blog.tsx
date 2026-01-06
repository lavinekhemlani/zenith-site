import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  description: string;
  featured_image: string | null;
  author_name: string;
  author_role: string | null;
  author_image: string | null;
  published_at: string | null;
  created_at: string;
}

export default function Blog() {
  const { data: posts, isLoading } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("id, title, slug, description, featured_image, author_name, author_role, author_image, published_at, created_at")
        .eq("published", true)
        .order("published_at", { ascending: false });

      if (error) throw error;
      return data as BlogPost[];
    },
  });

  return (
    <Layout>
      <Helmet>
        <title>Blog | Zenith - Financial Insights for Founders</title>
        <meta name="description" content="Expert financial insights, startup advice, and fundraising strategies from the Zenith team. Learn from operators who've been in the trenches." />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-20 bg-gradient-to-br from-background via-background to-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              Insights
            </span>
            <h1 className="heading-xl">
              Financial Wisdom for <span className="text-primary">Ambitious Founders</span>
            </h1>
            <p className="body-lg text-muted-foreground mt-4">
              Practical insights on fundraising, financial modeling, and startup finance from operators who've been in your seat.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 md:py-24">
        <div className="container-wide">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-[16/10] w-full rounded-xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ))}
            </div>
          ) : posts && posts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group"
                >
                  <Link to={`/blog/${post.slug}`} className="block">
                    {/* Featured Image */}
                    <div className="aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-muted">
                      {post.featured_image ? (
                        <img
                          src={post.featured_image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-muted-foreground/10">
                          <span className="font-serif text-4xl text-muted-foreground/30">Z</span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="space-y-3">
                      <p className="body-sm text-muted-foreground">
                        {format(new Date(post.published_at || post.created_at), "MMMM d, yyyy")}
                      </p>
                      <h2 className="heading-sm group-hover:text-primary transition-colors">
                        {post.title}
                      </h2>
                      <p className="body-md text-muted-foreground line-clamp-2">
                        {post.description}
                      </p>

                      {/* Author */}
                      <div className="flex items-center gap-3 pt-2">
                        {post.author_image ? (
                          <img
                            src={post.author_image}
                            alt={post.author_name}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-xs font-medium text-primary">
                              {post.author_name.split(" ").map((n) => n[0]).join("")}
                            </span>
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium">{post.author_name}</p>
                          {post.author_role && (
                            <p className="text-xs text-muted-foreground">{post.author_role}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
                <span className="font-serif text-2xl text-muted-foreground">Z</span>
              </div>
              <h3 className="heading-sm mb-2">No posts yet</h3>
              <p className="body-md text-muted-foreground">
                Check back soon for insights and updates from the Zenith team.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-foreground text-background">
        <div className="container-narrow text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-lg mb-4">Ready to Level Up Your Financials?</h2>
            <p className="body-lg text-background/70 mb-6 max-w-xl mx-auto">
              Get personalized financial strategy from our team of operators.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-background text-foreground rounded-sm font-medium hover:bg-background/90 transition-colors"
            >
              Book a Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}