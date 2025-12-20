import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { TrendingUp, Wallet, Brain, BarChart3, Bot, DoorOpen, Search, Calculator } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";

const services = [
  { 
    name: "Investor Relations", 
    icon: TrendingUp,
    description: "Strategic investor communication & fundraising support",
    details: [
      "Pitch deck development & refinement",
      "Financial model preparation for due diligence",
      "Investor update reports & dashboards",
      "Cap table management & scenario modeling",
      "Term sheet negotiation support"
    ]
  },
  { 
    name: "Cash & Runway", 
    icon: Wallet,
    description: "Real-time visibility into your financial lifeline",
    details: [
      "13-week cash flow forecasting",
      "Burn rate optimization strategies",
      "Runway extension planning",
      "Working capital management",
      "Emergency cash planning protocols"
    ]
  },
  { 
    name: "Strategic CFO", 
    icon: Brain,
    description: "Executive-level financial leadership on demand",
    details: [
      "Board meeting preparation & attendance",
      "Strategic financial planning (3-5 year)",
      "KPI framework development",
      "Financial operations optimization",
      "Leadership team financial coaching"
    ]
  },
  { 
    name: "Growth Finance", 
    icon: BarChart3,
    description: "Fuel your expansion with data-driven insights",
    details: [
      "Unit economics deep dives",
      "Pricing strategy optimization",
      "Revenue forecasting models",
      "Growth scenario planning",
      "Market expansion financial analysis"
    ]
  },
  { 
    name: "AI Finance Assistant", 
    icon: Bot,
    description: "24/7 intelligent financial insights at your fingertips",
    details: [
      "Natural language financial queries",
      "Automated anomaly detection",
      "Real-time metric monitoring",
      "Predictive cash flow alerts",
      "Smart document analysis"
    ]
  },
  { 
    name: "Exit Planning", 
    icon: DoorOpen,
    description: "Maximize value when it's time to transition",
    details: [
      "Valuation optimization roadmap",
      "M&A readiness assessment",
      "Financial due diligence prep",
      "Deal structure advisory",
      "Post-exit tax planning"
    ]
  },
  { 
    name: "Research", 
    icon: Search,
    description: "Deep market & competitive intelligence",
    details: [
      "Industry benchmark analysis",
      "Competitor financial profiling",
      "Market sizing & TAM analysis",
      "Investment landscape mapping",
      "Regulatory impact assessment"
    ]
  },
  { 
    name: "Tax Planning", 
    icon: Calculator,
    description: "Strategic tax optimization for startups",
    details: [
      "R&D tax credit maximization",
      "Entity structure optimization",
      "State tax nexus planning",
      "Equity compensation tax strategy",
      "International tax structuring"
    ]
  },
];

export function ServicesPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex];

  return (
    <section className="section-padding bg-zenith-light-gray">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <SectionLabel>Services</SectionLabel>
          <h2 className="heading-lg">
            Your own <span className="italic-emphasis">finance team</span>.
          </h2>
          <p className="body-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Built for founders who need CFO-level guidance without CFO-level complexity.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-stretch">
          {/* Left: Service List with fade masks */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-fit lg:h-[420px]"
          >
            {/* Top fade */}
            <div className="hidden lg:block absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-zenith-light-gray to-transparent z-10 pointer-events-none" />
            {/* Bottom fade */}
            <div className="hidden lg:block absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-zenith-light-gray to-transparent z-10 pointer-events-none" />
            
            <div className="lg:h-full lg:overflow-y-auto space-y-2 lg:py-2 scrollbar-none">
              {services.map((service, index) => {
                const Icon = service.icon;
                const isActive = index === activeIndex;
                
                return (
                  <motion.button
                    key={service.name}
                    onClick={() => setActiveIndex(index)}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex items-center gap-4 group ${
                      isActive 
                        ? "bg-primary text-primary-foreground shadow-lg" 
                        : "bg-background hover:bg-muted"
                    }`}
                    whileHover={{ x: isActive ? 0 : 8 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <div className={`p-2.5 rounded-lg transition-colors ${
                      isActive ? "bg-primary-foreground/20" : "bg-muted group-hover:bg-primary/10"
                    }`}>
                      <Icon className={`w-5 h-5 ${isActive ? "" : "text-primary"}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-medium ${isActive ? "" : "text-foreground"}`}>
                        {service.name}
                      </h3>
                      <p className={`text-sm mt-0.5 ${
                        isActive ? "text-primary-foreground/80" : "text-muted-foreground"
                      }`}>
                        {service.description}
                      </p>
                    </div>
                    <motion.div
                      animate={{ scale: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
                      className="w-2 h-2 rounded-full bg-primary-foreground"
                    />
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Detail Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:sticky lg:top-32"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="bg-background rounded-2xl p-8 shadow-xl border border-border/50"
              >
                <div className="flex items-center gap-4 mb-6">
                  <motion.div 
                    className="p-4 rounded-xl bg-primary/10"
                    initial={{ rotate: -10, scale: 0.8 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                  >
                    <activeService.icon className="w-8 h-8 text-primary" />
                  </motion.div>
                  <div>
                    <motion.h3 
                      className="text-2xl font-semibold text-foreground"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 }}
                    >
                      {activeService.name}
                    </motion.h3>
                    <motion.p 
                      className="text-muted-foreground"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      {activeService.description}
                    </motion.p>
                  </div>
                </div>

                <div className="space-y-3">
                  {activeService.details.map((detail, idx) => (
                    <motion.div
                      key={detail}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.25 + idx * 0.08, ease: "easeOut" }}
                      className="flex items-start gap-3 group"
                    >
                      <motion.div 
                        className="mt-2 w-2 h-2 rounded-full bg-primary flex-shrink-0"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3 + idx * 0.08, type: "spring", stiffness: 500 }}
                      />
                      <p className="text-foreground/80 group-hover:text-foreground transition-colors">
                        {detail}
                      </p>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-8"
                >
                  <Link 
                    to="/services" 
                    className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
                  >
                    Learn more about {activeService.name}
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    >
                      →
                    </motion.span>
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
