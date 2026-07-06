import { Layout } from "@/components/Layout";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CTASection } from "@/components/sections/CTASection";
import { 
  ArrowRight, 
  Shield, 
  Users, 
  LineChart, 
  BarChart3, 
  ShoppingCart, 
  Briefcase, 
  Package,
  TrendingUp,
  Target,
  CheckCircle2,
  HeartPulse,
  Landmark,
  Building2,
  Leaf,
  Microscope,
  Cpu,
  Flame,
  Stethoscope,
  HardHat
} from "lucide-react";
import { useState, useEffect } from "react";

// Image imports
import industryHeroImg from "@/assets/industries/industry-hero.jpg";
import approach1 from "@/assets/industries/approach-1.jpeg";
import approach2 from "@/assets/industries/approach-2.jpg";
import approach3 from "@/assets/industries/approach-3.jpeg";
import approach4 from "@/assets/industries/approach-4.jpeg";
import approach5 from "@/assets/industries/approach-5.jpeg";
import approach6 from "@/assets/industries/approach-6.jpeg";

const approachImages = [
  { src: approach1, delay: 0 },
  { src: approach2, delay: 0.1 },
  { src: approach3, delay: 0.2 },
  { src: approach4, delay: 0.15 },
  { src: approach5, delay: 0.25 },
  { src: approach6, delay: 0.3 },
];

const industries = [
  {
    name: "Life Sciences",
    shortName: "Life Sciences",
    icon: Microscope,
    description: "From pre-seed to exit, we help life sciences founders translate scientific progress into investor-ready financial infrastructure.",
    challenges: ["Clinical trial financial modeling", "Milestone-based capital planning", "Investor-ready data rooms", "Regulatory-aware financial structuring"],
    stats: { raised: "[TBD]", clients: "[TBD]", exits: "[TBD]" },
    color: "from-blue-500/20 to-indigo-500/10",
    accentColor: "text-blue-600",
  },
  {
    name: "Deep Tech",
    shortName: "Deep Tech",
    icon: Cpu,
    description: "From AI to frontier infrastructure, we help deep tech founders structure capital around technical milestones and R&D burn.",
    challenges: ["Technical milestone-based modeling", "R&D burn structuring", "Investor narrative for complex tech", "Scaling through M&A and roll-ups"],
    stats: { raised: "[TBD]", clients: "[TBD]", exits: "[TBD]" },
    color: "from-violet-500/20 to-purple-500/10",
    accentColor: "text-violet-600",
  },
  {
    name: "Energy Power & Products (EPP)",
    shortName: "EPP",
    icon: Flame,
    description: "We structure project finance, equity, and debt for capital-intensive energy and industrial ventures.",
    challenges: ["Capex phasing and project finance", "Technical risk modeling", "Long-timeline capital structuring", "Operational ramp-up support"],
    stats: { raised: "[TBD]", clients: "[TBD]", exits: "[TBD]" },
    color: "from-amber-500/20 to-orange-500/10",
    accentColor: "text-amber-600",
  },
  {
    name: "Financial Institutes (Banking and Non-Banking)",
    shortName: "Financial",
    icon: Landmark,
    description: "We help fintech, digital banks, and non-bank lenders build investor-ready financial infrastructure and secure structured capital.",
    challenges: ["Regulatory-aware fundraising", "Non-standard lending model structuring", "Investor reporting infrastructure", "Cross-market capital and compliance"],
    stats: { raised: "[TBD]", clients: "[TBD]", exits: "[TBD]" },
    color: "from-cyan-500/20 to-sky-500/10",
    accentColor: "text-cyan-600",
  },
  {
    name: "Healthcare",
    shortName: "Healthcare",
    icon: Stethoscope,
    description: "We help practice owners and healthcare platforms build financial structure for raises, sales, and multi-location expansion.",
    challenges: ["Multi-location practice modeling", "Valuation-ready materials", "Capital path structuring", "Reinvestment decision modeling"],
    stats: { raised: "[TBD]", clients: "[TBD]", exits: "[TBD]" },
    color: "from-red-500/20 to-rose-500/10",
    accentColor: "text-red-600",
  },
  {
    name: "Consumer & Retail",
    shortName: "Consumer",
    icon: ShoppingCart,
    description: "We help consumer brands and retail operators optimize cash flow, structure raises, and navigate multi-channel growth.",
    challenges: ["Channel-specific profitability modeling", "Cash flow optimization", "Debt and equity structuring", "Early restructuring support"],
    stats: { raised: "[TBD]", clients: "[TBD]", exits: "[TBD]" },
    color: "from-emerald-500/20 to-teal-500/10",
    accentColor: "text-emerald-600",
  },
  {
    name: "Construction Projects & Assets",
    shortName: "Construction",
    icon: HardHat,
    description: "We structure financing for large-scale projects, from infrastructure and transport to industrial plants and mining assets.",
    challenges: ["Multi-year capex phasing models", "Regulatory and permitting financial planning", "Project finance investor positioning", "Financial close and operational support"],
    stats: { raised: "[TBD]", clients: "[TBD]", exits: "[TBD]" },
    color: "from-slate-500/20 to-gray-500/10",
    accentColor: "text-slate-600",
  },
  {
    name: "Private Equity",
    shortName: "Private Equity",
    icon: Briefcase,
    description: "We support private equity and transaction advisory across debt, growth equity, M&A, and pre-IPO readiness.",
    challenges: ["Transaction advisory and deal structuring", "Growth-stage equity raises", "M&A support and roll-ups", "Pre-IPO readiness and listing"],
    stats: { raised: "[TBD]", clients: "[TBD]", exits: "[TBD]" },
    color: "from-indigo-500/20 to-blue-500/10",
    accentColor: "text-indigo-600",
  },
];

const reasons = [
  {
    icon: Shield,
    title: "Battle-Tested Experience",
    description: "We've closed deals, navigated due diligence, and prepared exits across every major sector. Your challenges aren't new to us — they're familiar territory.",
    stat: "[TBD]",
    statLabel: "Founders Served",
  },
  {
    icon: Users,
    title: "Dependable CFO Function",
    description: "Consistent, reliable financial oversight without the full-time cost. We become an extension of your team, not just a vendor.",
    stat: "[TBD]",
    statLabel: "Client Retention",
  },
  {
    icon: LineChart,
    title: "Investor-Ready Clarity",
    description: "Every model, every report, every data room — built to the standards that sophisticated investors expect and respect.",
    stat: "[TBD]",
    statLabel: "Capital Raised",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discovery Call",
    description: "30-minute conversation to understand your business, challenges, and goals.",
  },
  {
    number: "02", 
    title: "Industry Assessment",
    description: "We analyze your financials through the lens of industry-specific benchmarks.",
  },
  {
    number: "03",
    title: "Custom Roadmap",
    description: "Receive a tailored financial strategy aligned with your sector's best practices.",
  },
  {
    number: "04",
    title: "Ongoing Partnership",
    description: "Continuous support that evolves as your business grows and scales.",
  },
];

export default function IndustryOverviewDraft() {
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % industries.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Layout footerDescription="Zenith is a specialist merchant bank providing transaction advisory across debt, growth-stage equity, M&A, and pre-IPO for companies in complex, regulated industries.">
      {/* Hero Section with Image */}
      <section className="relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={industryHeroImg} 
            alt="" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80" />
        </div>

        <div className="section-padding relative z-10">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <span className="inline-block px-4 py-1.5 bg-primary/10 text-foreground rounded-full text-sm font-medium mb-6">
                  Industry Expertise
                </span>
                <h1 className="heading-xl">
                  Financial Strategy for{" "}
                  <span className="inline-flex min-w-[8ch] align-baseline">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={industries[heroIndex].shortName}
                        initial={{ opacity: 0, filter: "blur(8px)", y: 10 }}
                        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                        exit={{ opacity: 0, filter: "blur(8px)", y: -10 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="inline-block italic-emphasis"
                      >
                        {industries[heroIndex].shortName}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </h1>
                <p className="body-lg text-muted-foreground mt-6 max-w-xl">
                  Every industry has unique financial dynamics. We bring specialized expertise 
                  that translates directly into better decisions, faster fundraises, and stronger exits.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Button variant="zenith" size="lg" asChild>
                    <Link to="/contact">
                      Book a Consultation
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link to="/services">
                      View Services
                    </Link>
                  </Button>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border">
                  {[
                    { value: "[TBD]", label: "Industries Served" },
                    { value: "[TBD]", label: "Capital Raised" },
                    { value: "[TBD]", label: "Founders Helped" },
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    >
                      <div className="heading-md text-foreground">{stat.value}</div>
                      <div className="body-sm text-muted-foreground mt-1">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Interactive Industry Cards Preview */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative"
              >
                <div className="relative h-[420px]">
                  <div className="absolute -inset-8 bg-gradient-to-br from-muted/50 to-transparent rounded-3xl blur-3xl" />
                  
                  <div className="relative h-full">
                    <AnimatePresence mode="wait">
                      {[0, 1, 2].map((offset) => {
                        const industryIndex = (heroIndex + offset) % industries.length;
                        const industry = industries[industryIndex];
                        const Icon = industry.icon;
                        
                        return (
                          <motion.div
                            key={`${heroIndex}-${offset}`}
                            initial={{ opacity: 0, y: 30, scale: 0.95 }}
                            animate={{ 
                              opacity: offset === 0 ? 1 : 1 - offset * 0.2,
                              y: offset * 16,
                              scale: 1 - offset * 0.04,
                            }}
                            exit={{ opacity: 0, y: -30, scale: 0.95 }}
                            transition={{ 
                              duration: 0.5, 
                              ease: "easeOut",
                              delay: offset * 0.05
                            }}
                            className="absolute inset-0 bg-card border border-border rounded-2xl shadow-lg overflow-hidden"
                            style={{
                              zIndex: 10 - offset,
                            }}
                          >
                            {offset === 0 && (
                              <div className="p-8 h-full flex flex-col">
                                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${industry.color} flex items-center justify-center mb-6 shrink-0`}>
                                  <Icon className={`w-7 h-7 ${industry.accentColor}`} />
                                </div>
                                <h3 className="heading-sm mb-3">{industry.name}</h3>
                                <p className="body-sm text-muted-foreground mb-6 line-clamp-2">{industry.description}</p>
                                
                                <div className="flex flex-wrap gap-2 mb-6">
                                  {industry.challenges.slice(0, 3).map((challenge) => (
                                    <span 
                                      key={challenge}
                                      className="px-3 py-1.5 bg-muted rounded-full text-xs font-medium"
                                    >
                                      {challenge}
                                    </span>
                                  ))}
                                </div>

                                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border mt-auto">
                                  <div>
                                    <div className="font-serif text-xl font-medium">{industry.stats.raised}</div>
                                    <div className="text-xs text-muted-foreground">Raised</div>
                                  </div>
                                  <div>
                                    <div className="font-serif text-xl font-medium">{industry.stats.clients}</div>
                                    <div className="text-xs text-muted-foreground">Clients</div>
                                  </div>
                                  <div>
                                    <div className="font-serif text-xl font-medium">{industry.stats.exits}</div>
                                    <div className="text-xs text-muted-foreground">Exits</div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                    
                    {/* Industry indicator dots */}
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
                      {industries.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setHeroIndex(index)}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            index === heroIndex 
                              ? "bg-foreground w-6" 
                              : "bg-foreground/20 hover:bg-foreground/40"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Strategy Image Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {/* Simple inline grid */}
              <div className="grid grid-cols-3 gap-4">
                {approachImages.map((img, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative aspect-square rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
                  >
                    <img src={img.src} alt="Team member" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 flex items-end justify-center p-2">
                      <span className="bg-amber-500/90 text-white text-[9px] font-bold px-2 py-1 rounded uppercase tracking-wide">
                        [PLACEHOLDER - CONFIRM BEFORE LAUNCH]
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-foreground rounded-full text-sm font-medium mb-6">
                Our Approach
              </span>
              <h2 className="heading-lg mb-6">
                Deep expertise. <span className="italic-emphasis">Real results.</span>
              </h2>
              <p className="body-lg text-muted-foreground mb-8">
                We don't just understand finance — we understand <em>your</em> industry. Our team brings 
                decades of combined experience across sectors, giving you insights that generic 
                CFO services simply can't match.
              </p>
              <div className="space-y-4">
                {[
                  "Industry-specific benchmarking and KPIs",
                  "Sector-tailored financial models",
                  "Network of industry-focused investors",
                  "Deep understanding of your business model"
                ].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-foreground" />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg text-background">Industries We Serve</h2>
            <p className="body-lg text-background/60 mt-4 max-w-2xl mx-auto">
              Deep expertise across eight core sectors, with specialized financial 
              strategies for each unique business model.
            </p>
          </motion.div>

          {/* Industry Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {industries.map((industry, index) => (
              <motion.button
                key={industry.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                onClick={() => setActiveIndustry(index)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeIndustry === index
                    ? "bg-background text-foreground"
                    : "bg-background/10 text-background/70 hover:bg-background/20"
                }`}
              >
                <industry.icon className="w-4 h-4" />
                {industry.name}
              </motion.button>
            ))}
          </div>

          {/* Active Industry Detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustry}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <div>
                <div className={`w-16 h-16 rounded-2xl bg-background/10 flex items-center justify-center mb-6`}>
                  {(() => {
                    const Icon = industries[activeIndustry].icon;
                    return <Icon className="w-8 h-8 text-background" />;
                  })()}
                </div>
                <h3 className="heading-md text-background mb-4">
                  {industries[activeIndustry].name}
                </h3>
                <p className="body-lg text-background/70 mb-8">
                  {industries[activeIndustry].description}
                </p>

                <div className="space-y-4">
                  {industries[activeIndustry].challenges.map((challenge, i) => (
                    <motion.div
                      key={challenge}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-background/60" />
                      <span className="text-background/80">{challenge}</span>
                    </motion.div>
                  ))}
                </div>

                <Button 
                  variant="outline" 
                  size="lg" 
                  className="mt-8 border-background/30 text-background hover:bg-background hover:text-foreground"
                  asChild
                >
                  <Link to="/contact">
                    Discuss Your {industries[activeIndustry].name} Needs
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>

              {/* Stats Card */}
              <div className="bg-background/5 border border-background/10 rounded-2xl p-8 backdrop-blur-sm">
                <h4 className="text-sm font-medium text-background/50 uppercase tracking-wider mb-8">
                  Our {industries[activeIndustry].name.split(" ")[0]} Track Record
                </h4>
                
                <div className="space-y-8">
                  <div className="flex items-center justify-between pb-6 border-b border-background/10">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-background/10 flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-background" />
                      </div>
                      <div>
                        <div className="text-background/60 text-sm">Capital Raised</div>
                        <div className="heading-md text-background">{industries[activeIndustry].stats.raised}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pb-6 border-b border-background/10">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-background/10 flex items-center justify-center">
                        <Users className="w-6 h-6 text-background" />
                      </div>
                      <div>
                        <div className="text-background/60 text-sm">Clients Served</div>
                        <div className="heading-md text-background">{industries[activeIndustry].stats.clients}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-background/10 flex items-center justify-center">
                        <Target className="w-6 h-6 text-background" />
                      </div>
                      <div>
                        <div className="text-background/60 text-sm">Successful Exits</div>
                        <div className="heading-md text-background">{industries[activeIndustry].stats.exits}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Why Choose Zenith */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg">
              Why Companies Across Industries <span className="italic-emphasis">Choose Zenith</span>
            </h2>
            <p className="body-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              We're committed to delivering exceptional results and building lasting partnerships.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative"
              >
                <div className="zenith-card h-full hover:border-foreground/30 transition-all duration-300">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                      <reason.icon className="w-7 h-7" />
                    </div>
                    <div className="text-right">
                      <div className="heading-md">{reason.stat}</div>
                      <div className="text-xs text-muted-foreground">{reason.statLabel}</div>
                    </div>
                  </div>
                  <h3 className="heading-sm mb-4">{reason.title}</h3>
                  <p className="body-sm text-muted-foreground">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg">How We Work With You</h2>
            <p className="body-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              A streamlined process designed to get you results quickly, regardless of your industry.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-card border border-border rounded-xl p-6 h-full hover:border-foreground/30 transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-4xl font-serif text-muted-foreground/30">{step.number}</span>
                    {index < processSteps.length - 1 && (
                      <div className="hidden lg:block absolute top-10 right-0 w-full">
                        <ArrowRight className="w-5 h-5 text-muted-foreground/30 absolute -right-3" />
                      </div>
                    )}
                  </div>
                  <h3 className="font-medium text-lg mb-2">{step.title}</h3>
                  <p className="body-sm text-muted-foreground">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Button variant="zenith" size="lg" asChild>
              <Link to="/contact">
                Start Your Journey
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonial Highlight */}
      <section className="section-padding">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-8 flex items-center justify-center">
              <span className="font-serif text-3xl text-muted-foreground">"</span>
            </div>
            <blockquote className="heading-md max-w-3xl mx-auto leading-relaxed">
              "Zenith understood our SaaS metrics from day one. They helped us build a financial 
              model that not only impressed our Series A investors but became the foundation 
              for how we run the business."
            </blockquote>
            <div className="mt-8">
              <div className="font-medium">Emily Zhang</div>
              <div className="text-muted-foreground text-sm">CEO, TechFlow (SaaS)</div>
              <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 text-amber-800 rounded-full text-xs font-semibold">
                [PLACEHOLDER - CONFIRM BEFORE LAUNCH]
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}
