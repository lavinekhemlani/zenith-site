import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight } from "lucide-react";
import cfoProfessional from "@/assets/cfo-professional.png";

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
            <h1 className="heading-xl">
              <span className="lg:whitespace-nowrap">Financial infrastructure</span>
              <br />
              <span className="lg:whitespace-nowrap">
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
            {/* Financial model + person composition */}
            <div className="relative">
              {/* Main dashboard panel */}
              <div className="bg-slate-900 rounded-2xl p-4 shadow-2xl overflow-hidden">
                {/* Header bar */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="ml-3 text-xs text-slate-400">Financial Model — Q4 2024</span>
                </div>

                {/* Top metrics row */}
                <div className="grid grid-cols-4 gap-2 mb-4">
                  {[
                    { label: "Revenue", value: "$2.4M", change: "+34%" },
                    { label: "EBITDA", value: "$892K", change: "+28%" },
                    { label: "Runway", value: "18mo", change: "" },
                    { label: "Valuation", value: "$12M", change: "+2.1x" },
                  ].map((metric, i) => (
                    <motion.div
                      key={i}
                      className="bg-slate-800/80 rounded-lg p-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                    >
                      <p className="text-[10px] text-slate-400">{metric.label}</p>
                      <p className="text-sm font-bold text-white">{metric.value}</p>
                      {metric.change && (
                        <p className="text-[10px] text-emerald-400">{metric.change}</p>
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* Charts row */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {/* Revenue chart */}
                  <div className="bg-slate-800/60 rounded-lg p-3">
                    <p className="text-[10px] text-slate-400 mb-2">Revenue vs EV/Revenue</p>
                    <div className="h-20 flex items-end gap-1">
                      {[30, 38, 42, 48, 55, 62, 70, 78, 85, 92].map((h, i) => (
                        <motion.div
                          key={i}
                          className="flex-1 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-sm"
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ delay: 0.5 + i * 0.05, duration: 0.4 }}
                        />
                      ))}
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-[8px] text-slate-500">2019</span>
                      <span className="text-[8px] text-slate-500">2028</span>
                    </div>
                  </div>

                  {/* EBITDA chart */}
                  <div className="bg-slate-800/60 rounded-lg p-3">
                    <p className="text-[10px] text-slate-400 mb-2">EBITDA Growth</p>
                    <div className="h-20 flex items-end gap-1">
                      {[20, 25, 32, 40, 52, 58, 68, 75, 82, 90].map((h, i) => (
                        <motion.div
                          key={i}
                          className="flex-1 bg-gradient-to-t from-rose-600 to-rose-400 rounded-t-sm"
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ delay: 0.6 + i * 0.05, duration: 0.4 }}
                        />
                      ))}
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-[8px] text-slate-500">2019</span>
                      <span className="text-[8px] text-slate-500">2028</span>
                    </div>
                  </div>
                </div>

                {/* Data table */}
                <div className="bg-slate-800/40 rounded-lg p-2 text-[9px]">
                  <div className="grid grid-cols-5 gap-2 text-slate-400 border-b border-slate-700 pb-1 mb-1">
                    <span>Metric</span>
                    <span className="text-right">2024</span>
                    <span className="text-right">2025</span>
                    <span className="text-right">2026</span>
                    <span className="text-right">2027</span>
                  </div>
                  {[
                    { metric: "Revenue", values: ["$2.4M", "$3.2M", "$4.8M", "$7.2M"] },
                    { metric: "Gross Margin", values: ["68%", "71%", "74%", "76%"] },
                    { metric: "Net Income", values: ["$320K", "$580K", "$920K", "$1.4M"] },
                  ].map((row, i) => (
                    <motion.div
                      key={i}
                      className="grid grid-cols-5 gap-2 text-slate-300 py-0.5"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                    >
                      <span className="text-slate-400">{row.metric}</span>
                      {row.values.map((val, j) => (
                        <span key={j} className="text-right font-medium">{val}</span>
                      ))}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Person overlay */}
              <motion.div
                className="absolute right-0 -bottom-4 w-40 h-56 z-20"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <div className="relative w-full h-full">
                  <img
                    src={cfoProfessional}
                    alt="CFO Professional"
                    className="w-full h-full object-cover object-top rounded-2xl shadow-2xl"
                  />
                  {/* Gradient fade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent rounded-2xl" />
                  <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent rounded-2xl" />
                </div>
              </motion.div>

              {/* Floating card */}
              <motion.div
                className="absolute left-4 bottom-4 bg-card border border-border rounded-xl p-3 shadow-xl z-30"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Model Updated</p>
                    <p className="text-sm font-bold text-foreground">Just now</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
