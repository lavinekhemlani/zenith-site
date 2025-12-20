import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, Suspense } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight } from "lucide-react";
import { FinancialTrajectory3D } from "@/components/FinancialTrajectory3D";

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
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0a1628] to-[#0f2744] border border-primary/10"
          >
            <Suspense fallback={
              <div className="w-full min-h-[400px] lg:min-h-[450px] flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            }>
              <FinancialTrajectory3D />
            </Suspense>
            
            {/* Labels overlay */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between text-xs text-muted-foreground/70">
              <span>Pre-seed</span>
              <span>Growth</span>
              <span>Exit</span>
            </div>
            
            {/* Decorative corner glow */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary/20 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
