import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { useEffect } from "react";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  featured_image: string | null;
  author_name: string;
  author_role: string | null;
  author_image: string | null;
  published_at: string | null;
  created_at: string;
}

function estimateReadTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const { data: post, isLoading, error } = useQuery({
    queryKey: ["blog-post", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();

      if (error) throw error;
      return data as BlogPost | null;
    },
  });

  useEffect(() => {
    if (!isLoading && !post && !error) {
      navigate("/blog", { replace: true });
    }
  }, [isLoading, post, error, navigate]);

  if (isLoading) {
    return (
      <Layout>
        <section className="section-padding">
          <div className="container-narrow">
            <Skeleton className="h-8 w-32 mb-8" />
            <Skeleton className="h-12 w-3/4 mb-4" />
            <Skeleton className="h-6 w-1/2 mb-8" />
            <Skeleton className="aspect-[16/9] w-full rounded-xl mb-8" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  if (!post) {
    return null;
  }

  const readTime = estimateReadTime(post.content);

  return (
    <Layout>
      <Helmet>
        <title>{post.title} | Zenith Blog</title>
        <meta name="description" content={post.description} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        {post.featured_image && <meta property="og:image" content={post.featured_image} />}
      </Helmet>

      <article>
        {/* Header */}
        <section className="pt-24 md:pt-32 pb-8">
          <div className="container-narrow">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Back Link */}
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>

              {/* Meta */}
              <div className="flex items-center gap-4 text-muted-foreground body-sm mb-6">
                <span>{format(new Date(post.published_at || post.created_at), "MMMM d, yyyy")}</span>
                <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {readTime} min read
                </span>
              </div>

              {/* Title */}
              <h1 className="heading-xl mb-6">{post.title}</h1>

              {/* Description */}
              <p className="body-lg text-muted-foreground mb-8">{post.description}</p>

              {/* Author */}
              <div className="flex items-center gap-4">
                {post.author_image ? (
                  <img
                    src={post.author_image}
                    alt={post.author_name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-medium text-primary">
                      {post.author_name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                )}
                <div>
                  <p className="font-medium">{post.author_name}</p>
                  {post.author_role && (
                    <p className="text-sm text-muted-foreground">{post.author_role}</p>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Featured Image */}
        {post.featured_image && (
          <section className="pb-12">
            <div className="container-wide">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="aspect-[21/9] rounded-xl overflow-hidden"
              >
                <img
                  src={post.featured_image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </section>
        )}

        {/* Content */}
        <section className="py-12 md:py-16">
          <div className="container-narrow">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-normal prose-headings:mt-12 prose-headings:mb-5 prose-h2:text-2xl md:prose-h2:text-3xl prose-h3:text-xl md:prose-h3:text-2xl prose-h3:font-medium prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-6 prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-foreground prose-blockquote:border-primary prose-blockquote:text-muted-foreground prose-blockquote:font-serif prose-blockquote:italic prose-blockquote:my-8 prose-ul:my-6 prose-li:my-2"
              dangerouslySetInnerHTML={{ __html: formatContent(post.content) }}
            />
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container-narrow">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-foreground text-background rounded-xl"
            >
              <div>
                <h3 className="heading-sm mb-2">Need help with your financials?</h3>
                <p className="body-md text-background/70">
                  Let&apos;s build your financial foundation together.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-background text-foreground rounded-sm font-medium hover:bg-background/90 transition-colors whitespace-nowrap"
              >
                Book a Call
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>
      </article>
    </Layout>
  );
}

function formatContent(content: string): string {
  // Convert line breaks to paragraphs
  const paragraphs = content.split(/\n\n+/);
  
  return paragraphs
    .map((p) => {
      // Check if it's a heading (starts with ###, ##, or #)
      if (p.startsWith("### ")) {
        return `<h3>${p.slice(4)}</h3>`;
      }
      if (p.startsWith("## ")) {
        return `<h2>${p.slice(3)}</h2>`;
      }
      if (p.startsWith("# ")) {
        return `<h1>${p.slice(2)}</h1>`;
      }
      // Check if it's a blockquote
      if (p.startsWith("> ")) {
        return `<blockquote>${p.slice(2)}</blockquote>`;
      }
      // Check if it's a list
      if (p.startsWith("- ") || p.startsWith("* ")) {
        const items = p.split(/\n/).map((item) => `<li>${item.slice(2)}</li>`).join("");
        return `<ul>${items}</ul>`;
      }
      // Regular paragraph
      return `<p>${p}</p>`;
    })
    .join("");
}