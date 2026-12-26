import { Layout } from "@/components/Layout";
import blogPosts from "@/data/blogPosts.json";
import { motion } from "framer-motion";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { canonicalFor, DEFAULT_OG_IMAGE, seoFor, SITE_URL } from "@/lib/seo";
import { addInternalLinks } from "@/lib/blogLinks";
import { useEffect } from "react";
import { marked } from "marked";
import DOMPurify from "isomorphic-dompurify";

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
  // Mounted under the /v1 basename: the public URL is /v1/blog/<slug>.
  const pathname = `/v1/blog/${slug}`;

  const { data: post, isLoading, error } = useQuery({
    queryKey: ["blog-post", slug],
    queryFn: async () => ((blogPosts as unknown as BlogPost[]).find((p) => p.slug === slug) ?? null),
    // Static data: render it immediately so the prerendered HTML has the article, not the loading state.
    initialData: () => (blogPosts as unknown as BlogPost[]).find((p) => p.slug === slug) ?? null,
  });

  useEffect(() => {
    if (!isLoading && !post && !error) {
      navigate("/blog", { replace: true });
    }
  }, [isLoading, post, error, navigate]);

  if (isLoading) {
    return (
      <Layout>
        <section className="pt-24 md:pt-32 pb-16">
          <div className="max-w-2xl mx-auto px-6">
            <Skeleton className="h-5 w-32 mb-6" />
            <Skeleton className="h-10 w-full mb-3" />
            <Skeleton className="h-10 w-3/4 mb-8" />
            <Skeleton className="h-5 w-48 mb-12" />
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
  // Search title/description from src/content/seo.json when set; the visible headline is untouched.
  const override = seoFor(pathname);
  const metaTitle = override?.title ?? `${post.title} | Zenith Resources`;
  const metaDescription = override?.description ?? post.description;
  const canonical = canonicalFor(pathname);
  const shareImage = post.featured_image ? new URL(post.featured_image, SITE_URL).href : DEFAULT_OG_IMAGE;

  return (
    <Layout>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={shareImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={shareImage} />
      </Helmet>

      <article className="pt-24 md:pt-32 pb-16">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Back Link */}
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              All posts
            </Link>

            {/* Meta row */}
            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-6">
              <span>{format(new Date(post.published_at || post.created_at), "MMMM d, yyyy")}</span>
              <span className="text-muted-foreground/40">·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {readTime} min read
              </span>
            </div>

            {/* Title */}
            <h1 className="font-serif text-3xl md:text-4xl lg:text-[48px] font-normal leading-tight tracking-tight mb-6">
              {post.title}
            </h1>

            {/* Description/Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              {post.description}
            </p>

            {/* Author card */}
            <div className="flex items-center gap-4 pb-8 mb-8 border-b border-border">
              {post.author_image ? (
                <img
                  src={post.author_image}
                  alt={post.author_name}
                  className="w-12 h-12 rounded-full object-cover"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-sm font-medium text-muted-foreground">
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

          {/* Featured Image */}
          {post.featured_image && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-10 -mx-6 md:mx-0"
            >
              <img
                src={post.featured_image}
                alt={post.title}
                className="w-full rounded-none md:rounded-xl object-cover aspect-[16/9]"
              />
            </motion.div>
          )}

          {/* Content - Newsletter style prose */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="prose prose-lg max-w-none 
              prose-headings:font-serif 
              prose-headings:font-normal 
              prose-headings:tracking-tight
              prose-h2:text-2xl 
              prose-h2:md:text-3xl 
              prose-h2:mt-12 
              prose-h2:mb-4
              prose-h3:text-xl 
              prose-h3:md:text-2xl 
              prose-h3:mt-10 
              prose-h3:mb-4
              prose-p:text-muted-foreground 
              prose-p:leading-[1.8] 
              prose-p:mb-6
              prose-a:text-primary 
              prose-a:underline 
              prose-a:underline-offset-4
              prose-a:decoration-primary/40
              hover:prose-a:decoration-primary
              prose-strong:text-foreground 
              prose-strong:font-semibold
              prose-blockquote:border-l-2
              prose-blockquote:border-primary
              prose-blockquote:pl-6
              prose-blockquote:py-1
              prose-blockquote:text-muted-foreground 
              prose-blockquote:font-normal
              prose-blockquote:not-italic
              prose-blockquote:my-8
              prose-ul:my-6 
              prose-ul:pl-0
              prose-ul:list-none
              prose-ol:my-6 
              prose-ol:pl-6
              prose-li:my-3
              prose-li:pl-0
              prose-li:text-muted-foreground
              prose-li:leading-relaxed
              prose-code:bg-muted
              prose-code:px-1.5
              prose-code:py-0.5
              prose-code:rounded
              prose-code:text-sm
              prose-code:font-normal
              prose-code:before:content-none
              prose-code:after:content-none
              prose-pre:bg-muted
              prose-pre:rounded-lg
              prose-pre:p-4
              prose-img:rounded-lg
              prose-img:my-8
              prose-hr:border-border
              prose-hr:my-12
            "
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(marked.parse(addInternalLinks(post.content), { breaks: true }) as string, { FORBID_ATTR: ["style"] }) }}
          />

          {/* Bottom divider */}
          <div className="border-t border-border mt-12 pt-12">
            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-muted/50 rounded-xl p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-xl font-normal mb-1">Need help with your financials?</h3>
                  <p className="text-muted-foreground text-sm">
                    Let's build your financial foundation together.
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-foreground text-background rounded-lg font-medium text-sm hover:bg-foreground/90 transition-colors whitespace-nowrap"
                >
                  Book a Call
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Back to blog */}
            <div className="mt-8 text-center">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to all posts
              </Link>
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
}
