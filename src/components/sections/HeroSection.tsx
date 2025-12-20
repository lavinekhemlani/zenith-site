import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight } from "lucide-react";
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
              <span className="inline-flex h-[1.3em] w-[10ch] overflow-hidden align-baseline">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingWords[wordIndex]}
                    initial={{
                      y: "100%",
                    }}
                    animate={{
                      y: 0,
                    }}
                    exit={{
                      y: "-100%",
                    }}
                    transition={{
                      duration: 0.4,
                      ease: "easeInOut",
                    }}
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
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
            className="relative lg:min-h-[450px] max-w-md ml-auto"
          >
            {/* Main Dashboard Card */}
            <div className="bg-gradient-to-br from-background to-muted border border-border rounded-2xl p-5 shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full bg-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Financial Dashboard</p>
                    <p className="text-xs text-muted-foreground">Real-time analytics</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs text-muted-foreground">Live</span>
                </div>
              </div>

              {/* Big Number */}
              <div className="mb-8">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Total Revenue</p>
                <div className="flex items-end gap-3">
                  <motion.span
                    className="text-5xl font-bold text-foreground"
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: 0.4,
                    }}
                  >
                    $2.4M
                  </motion.span>
                  <span className="text-lg font-medium text-green-500 mb-2">+34.2%</span>
                </div>
              </div>

              {/* Chart Area */}
              <div className="h-40 mb-6 relative">
                <svg viewBox="0 0 400 120" className="w-full h-full">
                  {/* Grid lines */}
                  {[0, 30, 60, 90].map((y) => (
                    <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="currentColor" strokeOpacity="0.1" />
                  ))}
                  {/* Area fill */}
                  <motion.path
                    d="M0,100 Q50,90 100,70 T200,50 T300,30 T400,20 L400,120 L0,120 Z"
                    fill="url(#gradient)"
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: 1,
                    }}
                    transition={{
                      delay: 0.5,
                      duration: 0.8,
                    }}
                  />
                  {/* Line */}
                  <motion.path
                    d="M0,100 Q50,90 100,70 T200,50 T300,30 T400,20"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="3"
                    initial={{
                      pathLength: 0,
                    }}
                    animate={{
                      pathLength: 1,
                    }}
                    transition={{
                      delay: 0.3,
                      duration: 1.2,
                      ease: "easeOut",
                    }}
                  />
                  {/* Gradient definition */}
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Metrics Row */}
              <div className="grid grid-cols-3 gap-4">
                <motion.div
                  className="bg-muted/50 rounded-xl p-4"
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.6,
                  }}
                >
                  <p className="text-xs text-muted-foreground mb-1">MRR</p>
                  <p className="text-xl font-bold text-foreground">$198K</p>
                  <p className="text-xs text-green-500">+12%</p>
                </motion.div>
                <motion.div
                  className="bg-muted/50 rounded-xl p-4"
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.7,
                  }}
                >
                  <p className="text-xs text-muted-foreground mb-1">Burn Rate</p>
                  <p className="text-xl font-bold text-foreground">$42K</p>
                  <p className="text-xs text-green-500">-8%</p>
                </motion.div>
                <motion.div
                  className="bg-muted/50 rounded-xl p-4"
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.8,
                  }}
                >
                  <p className="text-xs text-muted-foreground mb-1">Runway</p>
                  <p className="text-xl font-bold text-foreground">18mo</p>
                  <p className="text-xs text-green-500">+3mo</p>
                </motion.div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              className="absolute -top-4 -right-4 bg-background border border-border rounded-xl p-3 shadow-lg"
              initial={{
                opacity: 0,
                x: 20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.9,
              }}
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 text-green-500 rotate-[-45deg]" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Cash Flow</p>
                  <p className="text-sm font-semibold text-green-500">+$84K</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-4 -left-4 bg-background border border-border rounded-xl p-3 shadow-lg"
              initial={{
                opacity: 0,
                x: -20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 1,
              }}
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Investors</p>
                  <p className="text-sm font-semibold text-foreground">12 Active</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative blur */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary/20 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
