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
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="heading-xl">
              <span className="whitespace-nowrap">Financial infrastructure</span>{" "}
              <span className="whitespace-nowrap">
                that scales with{" "}
                <span className="inline-block h-[1.1em] overflow-hidden align-bottom">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={rotatingWords[wordIndex]}
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-100%" }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="inline-block italic-emphasis"
                    >
                      {rotatingWords[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>
            </h1>
            <p className="body-lg text-muted-foreground mt-6 max-w-xl">
              Fractional CFO Services without the $300k salary.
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
                <Button 
                  type="submit" 
                  variant="zenith-cta" 
                  size="lg"
                  className="whitespace-nowrap"
                >
                  Get started for free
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

            <p className="body-sm text-muted-foreground mt-12">
              Trusted by 50+ founders at
            </p>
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
            <div className="bg-muted rounded-sm p-4 shadow-lg">
              <div className="bg-background rounded-sm p-4 space-y-4">
                <div className="flex items-center justify-between text-xs font-sans text-muted-foreground border-b border-border pb-2">
                  <span>Company Overview</span>
                  <span>Valuation</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <div className="h-20 bg-primary/10 rounded-sm flex items-end p-2">
                      <div className="w-full flex items-end gap-1">
                        {[40, 60, 45, 80, 70, 90].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-primary/60 rounded-t-sm"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">Revenue YoY</p>
                  </div>
                  <div className="space-y-2">
                    <div className="h-20 bg-primary/10 rounded-sm flex items-end p-2">
                      <div className="w-full flex items-end gap-1">
                        {[30, 50, 70, 65, 85, 95].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-primary/40 rounded-t-sm"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">EBITDA</p>
                  </div>
                  <div className="space-y-2">
                    <div className="h-20 bg-muted rounded-sm p-2 flex flex-col justify-center">
                      <div className="text-lg font-semibold">$4.2M</div>
                      <div className="text-xs text-green-600">+23%</div>
                    </div>
                    <p className="text-xs text-muted-foreground">ARR</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent rounded-full -z-10 opacity-50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
