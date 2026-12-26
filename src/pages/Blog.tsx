import { Layout } from "@/components/Layout";
import blogPosts from "@/data/blogPosts.json";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { canonicalFor, DEFAULT_OG_IMAGE, seoFor } from "@/lib/seo";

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
  // Mounted under the /v1 basename: the public URL is /v1/blog.
  const pathname = "/v1/blog";
  const override = seoFor(pathname);
  const metaTitle = override?.title ?? "Resources | Zenith - Financial Insights for Founders";
  const metaDescription =
    override?.description ??
    "Expert financial insights, startup advice, and fundraising strategies from the Zenith team. Learn from operators who've been in the trenches.";
  const { data: posts, isLoading } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: async () => blogPosts as unknown as BlogPost[],
    // Static data: render it immediately so the prerendered HTML has the list, not the loading state.
    initialData: blogPosts as unknown as BlogPost[],
  });

  return (
    <Layout>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalFor(pathname)} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonicalFor(pathname)} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
      </Helmet>

      {/* Hero Section - Luma style: centered, minimal */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-16">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="font-serif text-4xl md:text-5xl font-normal tracking-tight mb-4">
              Insights
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Practical advice on fundraising, financial modeling, and startup finance from operators who've been in your seat.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-2xl mx-auto px-6">
        <div className="border-b border-border" />
      </div>

      {/* Blog Posts - Single column, newsletter style */}
      <section className="py-12 md:py-16">
        <div className="max-w-2xl mx-auto px-6">
          {isLoading ? (
            <div className="space-y-12">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="h-8 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ))}
            </div>
          ) : posts && posts.length > 0 ? (
            <div className="space-y-0">
              {posts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                >
                  <Link 
                    to={`/blog/${post.slug}`} 
                    className="block py-8 border-b border-border group hover:bg-muted/30 -mx-6 px-6 transition-colors"
                  >
                    {/* Date */}
                    <p className="text-sm text-muted-foreground mb-3">
                      {format(new Date(post.published_at || post.created_at), "MMMM d, yyyy")}
                    </p>

                    {/* Title */}
                    <h2 className="font-serif text-xl md:text-2xl font-normal mb-3 group-hover:text-primary transition-colors leading-snug">
                      {post.title}
                    </h2>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                      {post.description}
                    </p>

                    {/* Author row */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {post.author_image ? (
                          <img
                            src={post.author_image}
                            alt={post.author_name}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                            <span className="text-xs font-medium text-muted-foreground">
                              {post.author_name.split(" ").map((n) => n[0]).join("")}
                            </span>
                          </div>
                        )}
                        <span className="text-sm text-muted-foreground">{post.author_name}</span>
                      </div>

                      {/* Read arrow */}
                      <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors flex items-center gap-1">
                        Read <ArrowRight className="w-3.5 h-3.5" />
                      </span>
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
              <p className="text-muted-foreground">
                No posts yet. Check back soon for insights from the Zenith team.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section - Minimal newsletter style */}
      <section className="py-12 md:py-16">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-foreground text-background rounded-xl p-8 md:p-10 text-center"
          >
            <h2 className="font-serif text-2xl md:text-3xl font-normal mb-3">
              Ready to level up your financials?
            </h2>
            <p className="text-background/70 mb-6 max-w-md mx-auto">
              Get personalized financial strategy from our team of operators.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-background text-foreground rounded-lg font-medium hover:bg-background/90 transition-colors"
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
