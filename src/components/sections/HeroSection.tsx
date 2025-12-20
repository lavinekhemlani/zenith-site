import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, Users, Heart, TrendingUp, MessageCircle, Sparkles } from "lucide-react";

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
            {/* Colorful background blobs */}
            <div className="absolute -inset-8 -z-10">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-rose-400/40 to-pink-500/30 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-56 h-56 bg-gradient-to-br from-violet-400/40 to-purple-500/30 rounded-full blur-3xl" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-br from-amber-400/30 to-orange-400/20 rounded-full blur-3xl" />
            </div>

            {/* Main composition */}
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Center hub - main avatar group */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="relative">
                  {/* Stacked team avatars */}
                  <div className="flex -space-x-4">
                    {[
                      { bg: "from-rose-400 to-pink-500", initials: "SK" },
                      { bg: "from-violet-400 to-purple-500", initials: "JM" },
                      { bg: "from-emerald-400 to-teal-500", initials: "AL" },
                      { bg: "from-amber-400 to-orange-500", initials: "TR" },
                    ].map((person, i) => (
                      <motion.div
                        key={i}
                        className={`w-16 h-16 rounded-full bg-gradient-to-br ${person.bg} border-4 border-background flex items-center justify-center shadow-lg`}
                        initial={{ scale: 0, x: -20 }}
                        animate={{ scale: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
                      >
                        <span className="text-white font-bold text-sm">{person.initials}</span>
                      </motion.div>
                    ))}
                  </div>
                  
                  {/* Partnership indicator */}
                  <motion.div
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-rose-500 via-violet-500 to-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    Your Team + Ours
                  </motion.div>
                </div>
              </motion.div>

              {/* Orbiting elements */}
              {[
                { Icon: Heart, color: "from-rose-400 to-pink-500", label: "Passion", rotation: 0 },
                { Icon: TrendingUp, color: "from-emerald-400 to-teal-500", label: "Growth", rotation: 90 },
                { Icon: Users, color: "from-violet-400 to-purple-500", label: "Team", rotation: 180 },
                { Icon: Sparkles, color: "from-amber-400 to-orange-500", label: "Vision", rotation: 270 },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="absolute left-1/2 top-1/2"
                  style={{
                    transform: `rotate(${item.rotation}deg) translateY(-120px)`,
                  }}
                  animate={{ 
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    delay: i * 0.5,
                    ease: "easeInOut"
                  }}
                >
                  <div
                    className="flex flex-col items-center gap-1"
                    style={{ transform: `rotate(-${item.rotation}deg)` }}
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                      <item.Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">{item.label}</span>
                  </div>
                </motion.div>
              ))}

              {/* Floating metric cards */}
              <motion.div
                className="absolute top-0 right-0 bg-card/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-border/50"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Avg. Growth</div>
                    <div className="text-xl font-bold bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">+127%</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-4 left-0 bg-card/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-border/50"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Client Retention</div>
                    <div className="text-xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">98%</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-0 right-8 bg-card/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-border/50"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Response Time</div>
                    <div className="text-xl font-bold bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">&lt;2hrs</div>
                  </div>
                </div>
              </motion.div>

              {/* Connecting lines (subtle) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                <defs>
                  <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f43f5e" />
                    <stop offset="50%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>
                </defs>
                <circle cx="50%" cy="50%" r="120" fill="none" stroke="url(#lineGrad)" strokeWidth="1" strokeDasharray="8,8" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
