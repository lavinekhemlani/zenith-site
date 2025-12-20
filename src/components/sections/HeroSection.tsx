import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, TrendingUp, Shield, Zap } from "lucide-react";

const rotatingWords = ["ambition", "growth", "complexity", "you"];
export function HeroSection() {
  const [email, setEmail] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const { toast } = useToast();
  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Thanks for your interest!",
        description: "We'll be in touch shortly.",
      });
      setEmail("");
    }
  };
  return (
    <section className="section-padding">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 xl:gap-24 items-center">
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <h1 className="heading-xl lg:whitespace-nowrap">
              Financial infrastructure
              <br />
              that scales with{" "}
              <span className="inline-flex w-[10ch] align-baseline">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingWords[wordIndex]}
                    initial={{ opacity: 0, filter: "blur(8px)", scale: 0.95 }}
                    animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                    exit={{ opacity: 0, filter: "blur(8px)", scale: 1.05 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="inline-block italic-emphasis"
                  >
                    {rotatingWords[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>
            <p className="body-lg text-muted-foreground mt-6 max-w-2xl text-lg">
              From cash flow clarity to exit maximization - we remove the anxiety
            </p>

            {/* Email CTA */}
            <form onSubmit={handleSubmit} className="mt-8">
              <div className="flex flex-col sm:flex-row gap-3 max-w-lg">
                <Input
                  type="email"
                  placeholder="What's your work email?"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 h-12 bg-background border-border rounded-sm px-4"
                  required
                />
                <Button type="submit" variant="zenith-cta" size="lg" className="whitespace-nowrap">
                  Talk to Our Team
                </Button>
              </div>
            </form>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 mt-6 body-sm text-muted-foreground hover:text-foreground transition-colors group"
            >
              Explore services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <p className="body-sm text-muted-foreground mt-12">Trusted by 50+ founders at</p>
            <div className="flex items-center gap-8 mt-4">
              <span className="font-serif text-lg border border-border rounded-full px-4 py-1">Navigate</span>
              <span className="font-serif text-lg border border-border rounded-full px-4 py-1">clearbot</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Stacked glass cards */}
            <div className="relative">
              {/* Background card (deepest) */}
              <motion.div
                className="absolute top-8 left-8 right-0 bottom-0 bg-muted/30 backdrop-blur-sm border border-border/50 rounded-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 0.6, y: 0 }}
                transition={{ delay: 0.4 }}
              />
              
              {/* Middle card */}
              <motion.div
                className="absolute top-4 left-4 right-4 bottom-4 bg-muted/50 backdrop-blur-sm border border-border/50 rounded-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 0.8, y: 0 }}
                transition={{ delay: 0.3 }}
              />
              
              {/* Main card (front) */}
              <motion.div
                className="relative bg-gradient-to-br from-card to-muted/80 border border-border rounded-2xl p-6 shadow-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Financial Overview</p>
                      <p className="text-xs text-muted-foreground">Real-time metrics</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-muted-foreground">Live</span>
                  </div>
                </div>

                {/* Main metric */}
                <div className="mb-8">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Annual Revenue</p>
                  <div className="flex items-baseline gap-3">
                    <motion.span
                      className="text-5xl font-bold text-foreground tracking-tight"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      $2.4M
                    </motion.span>
                    <motion.span
                      className="text-lg font-semibold text-green-500"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                    >
                      +34%
                    </motion.span>
                  </div>
                </div>

                {/* Mini chart area */}
                <div className="h-20 mb-6 flex items-end gap-1">
                  {[35, 42, 38, 52, 48, 58, 62, 55, 68, 72, 78, 85].map((height, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 bg-primary/20 rounded-t relative overflow-hidden"
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: 0.6 + i * 0.04, duration: 0.4, ease: "easeOut" }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-primary to-primary/60"
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        transition={{ delay: 0.8 + i * 0.04, duration: 0.3 }}
                      />
                    </motion.div>
                  ))}
                </div>

                {/* Bottom metrics */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/50">
                  {[
                    { icon: Shield, label: "Runway", value: "18mo" },
                    { icon: Zap, label: "Burn", value: "$42K" },
                    { icon: TrendingUp, label: "MRR", value: "$198K" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      className="text-center"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 + i * 0.1 }}
                    >
                      <item.icon className="w-4 h-4 text-muted-foreground mx-auto mb-1" />
                      <p className="text-lg font-bold text-foreground">{item.value}</p>
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/5 rounded-full blur-xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
