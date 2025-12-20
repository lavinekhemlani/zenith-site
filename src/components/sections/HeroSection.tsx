import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, Users, Heart, TrendingUp, Sparkles } from "lucide-react";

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
            {/* Stacked dashboard composition */}
            <div className="relative">
              {/* Background layer - spreadsheet/model hint */}
              <motion.div
                className="absolute -top-4 -right-4 w-72 h-48 bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl border border-border/50 p-4 shadow-lg"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 0.8, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                {/* Mini spreadsheet grid */}
                <div className="grid grid-cols-4 gap-1 opacity-60">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div key={i} className="h-4 bg-muted/50 rounded-sm" />
                  ))}
                </div>
              </motion.div>

              {/* Main dashboard card */}
              <motion.div
                className="relative bg-card border border-border rounded-2xl p-5 shadow-2xl z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {/* Header with team avatars */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-xs text-muted-foreground">Q4 Performance</p>
                    <p className="text-lg font-semibold text-foreground">Revenue Dashboard</p>
                  </div>
                  <div className="flex -space-x-2">
                    {["from-rose-400 to-pink-500", "from-violet-400 to-purple-500", "from-amber-400 to-orange-500"].map((gradient, i) => (
                      <motion.div
                        key={i}
                        className={`w-8 h-8 rounded-full bg-gradient-to-br ${gradient} border-2 border-card flex items-center justify-center shadow-sm`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5 + i * 0.1, type: "spring" }}
                      >
                        <span className="text-white text-xs font-medium">
                          {["S", "J", "A"][i]}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Main metric */}
                <div className="mb-5">
                  <div className="flex items-baseline gap-2">
                    <motion.span
                      className="text-4xl font-bold text-foreground"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      $2.4M
                    </motion.span>
                    <span className="text-sm font-medium text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      +34%
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Annual Recurring Revenue</p>
                </div>

                {/* Chart */}
                <div className="h-24 flex items-end gap-1.5 mb-5">
                  {[28, 35, 32, 45, 52, 48, 62, 58, 72, 68, 78, 85].map((height, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-violet-500 to-rose-400"
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: 0.5 + i * 0.05, duration: 0.4 }}
                    />
                  ))}
                </div>

                {/* Bottom row - mini metrics with people */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
                  <div className="text-center">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 mx-auto mb-1 flex items-center justify-center">
                      <TrendingUp className="w-3 h-3 text-white" />
                    </div>
                    <p className="text-sm font-bold text-foreground">18mo</p>
                    <p className="text-xs text-muted-foreground">Runway</p>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-400 to-purple-500 mx-auto mb-1 flex items-center justify-center">
                      <Users className="w-3 h-3 text-white" />
                    </div>
                    <p className="text-sm font-bold text-foreground">247</p>
                    <p className="text-xs text-muted-foreground">Customers</p>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 mx-auto mb-1 flex items-center justify-center">
                      <Heart className="w-3 h-3 text-white" />
                    </div>
                    <p className="text-sm font-bold text-foreground">98%</p>
                    <p className="text-xs text-muted-foreground">Retention</p>
                  </div>
                </div>
              </motion.div>

              {/* Side floating cards */}
              <motion.div
                className="absolute -left-6 top-1/3 bg-card border border-border rounded-xl p-3 shadow-xl z-20"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">CF</span>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Cash Flow</p>
                    <p className="text-sm font-bold text-emerald-500">+$142K</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -right-4 bottom-8 bg-card border border-border rounded-xl p-3 shadow-xl z-20"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Forecast</p>
                    <p className="text-sm font-bold text-foreground">$4.2M</p>
                  </div>
                </div>
              </motion.div>

              {/* Decorative gradient blurs */}
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-br from-rose-400/20 to-pink-500/10 rounded-full blur-2xl -z-10" />
              <div className="absolute -top-8 -right-8 w-40 h-40 bg-gradient-to-br from-violet-400/20 to-purple-500/10 rounded-full blur-2xl -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
