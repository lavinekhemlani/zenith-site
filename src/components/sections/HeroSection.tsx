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
            className="relative flex items-center justify-center"
          >
            {/* Clean illustration-style graphic */}
            <div className="relative w-full max-w-md aspect-square">
              {/* Soft gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-rose-50 to-violet-100 dark:from-amber-900/20 dark:via-rose-900/20 dark:to-violet-900/20 rounded-3xl" />
              
              {/* Main scene container */}
              <div className="relative h-full p-8 flex flex-col items-center justify-center">
                
                {/* Top floating elements */}
                <motion.div
                  className="absolute top-8 left-8"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 shadow-lg shadow-emerald-500/30 flex items-center justify-center">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                </motion.div>

                <motion.div
                  className="absolute top-12 right-10"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 shadow-lg shadow-violet-500/30 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                </motion.div>

                {/* Center: People illustration */}
                <div className="relative">
                  {/* Main person silhouette - large */}
                  <motion.div
                    className="relative z-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="flex items-end justify-center gap-3">
                      {/* Person 1 */}
                      <div className="flex flex-col items-center">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 shadow-lg" />
                        <div className="w-20 h-28 rounded-t-3xl bg-gradient-to-br from-rose-400 to-pink-500 mt-2" />
                      </div>
                      
                      {/* Person 2 - taller */}
                      <div className="flex flex-col items-center -mb-2">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-400 to-purple-500 shadow-lg" />
                        <div className="w-24 h-36 rounded-t-3xl bg-gradient-to-br from-violet-400 to-purple-500 mt-2" />
                      </div>
                      
                      {/* Person 3 */}
                      <div className="flex flex-col items-center">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg" />
                        <div className="w-20 h-28 rounded-t-3xl bg-gradient-to-br from-amber-400 to-orange-500 mt-2" />
                      </div>
                    </div>
                  </motion.div>

                  {/* Growth chart behind people */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-64 h-20 -z-10">
                    <svg className="w-full h-full" viewBox="0 0 200 60">
                      <defs>
                        <linearGradient id="chartGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#f43f5e" />
                          <stop offset="50%" stopColor="#8b5cf6" />
                          <stop offset="100%" stopColor="#f59e0b" />
                        </linearGradient>
                      </defs>
                      <motion.path
                        d="M0,50 Q30,45 50,35 T100,25 T150,15 T200,5"
                        fill="none"
                        stroke="url(#chartGrad)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                      />
                    </svg>
                  </div>
                </div>

                {/* Bottom floating elements */}
                <motion.div
                  className="absolute bottom-10 left-10"
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 shadow-lg shadow-rose-500/30 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                </motion.div>

                <motion.div
                  className="absolute bottom-8 right-8"
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/30 flex items-center justify-center">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                </motion.div>

                {/* Decorative dots */}
                <div className="absolute top-20 left-1/4 w-2 h-2 rounded-full bg-rose-400" />
                <div className="absolute top-32 right-1/4 w-3 h-3 rounded-full bg-violet-400" />
                <div className="absolute bottom-24 left-1/3 w-2 h-2 rounded-full bg-amber-400" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
