import { TrendingUp, Users, BarChart3, Calculator, Briefcase, DollarSign } from "lucide-react";

export const services = [
  {
    id: "strategic-cfo",
    title: "Strategic CFO",
    tagline: "High-level financial leadership",
    description: "Provides high-level financial leadership to guide business strategy and decision-making.",
    longDescription: "Your Strategic CFO becomes an extension of your leadership team, providing the financial expertise you need without the full-time cost. We help you make better decisions, faster — with data-driven insights that align your finances with your growth ambitions.",
    icon: TrendingUp,
    color: "from-blue-500 to-indigo-600",
    features: [
      "Financial strategy development",
      "Board presentation support",
      "KPI tracking & analysis",
      "Strategic planning sessions",
      "Executive decision support",
    ],
    benefits: [
      {
        title: "Investor-Ready Insights",
        description: "Get the same caliber of financial analysis that Series B+ companies use to close rounds."
      },
      {
        title: "Strategic Clarity",
        description: "Transform complex financial data into clear, actionable recommendations."
      },
      {
        title: "Board Confidence",
        description: "Walk into every board meeting with polished presentations and bulletproof numbers."
      }
    ],
    stats: [
      { value: "40%", label: "Faster decision-making" },
      { value: "3x", label: "Board meeting efficiency" },
      { value: "100+", label: "Board decks delivered" },
    ],
  },
  {
    id: "investor-relations",
    title: "Investor Relations",
    tagline: "Build trust with stakeholders",
    description: "Manage communications with investors and stakeholders, ensuring transparency and trust.",
    longDescription: "First impressions matter in fundraising. We prepare you to look, sound, and feel like a company that's ready for the next stage — whether you're raising your seed or preparing for an exit.",
    icon: Users,
    color: "from-emerald-500 to-teal-600",
    features: [
      "Investor deck creation",
      "Data room preparation",
      "Due diligence support",
      "Investor update templates",
      "Cap table management",
    ],
    benefits: [
      {
        title: "Faster Closes",
        description: "Organized data rooms and clear materials mean investors spend less time asking questions."
      },
      {
        title: "Professional Presentation",
        description: "Stand out with institutional-quality materials that build credibility instantly."
      },
      {
        title: "Ongoing Engagement",
        description: "Keep investors informed and excited with structured monthly updates."
      }
    ],
    stats: [
      { value: "$500M+", label: "Capital raised for clients" },
      { value: "2x", label: "Faster due diligence" },
      { value: "50+", label: "Data rooms prepared" },
    ],
  },
  {
    id: "growth-finance",
    title: "Growth Finance",
    tagline: "Data-driven growth insights",
    description: "Turn complex financial data into actionable insights, helping leaders make smarter decisions.",
    longDescription: "Growth without visibility is just gambling. We build the financial infrastructure that helps you understand exactly what's driving performance — and where to double down.",
    icon: BarChart3,
    color: "from-violet-500 to-purple-600",
    features: [
      "Revenue forecasting",
      "Unit economics analysis",
      "Scenario modeling",
      "Cohort analysis",
      "Growth benchmarking",
    ],
    benefits: [
      {
        title: "Unit Economics Clarity",
        description: "Know exactly what each customer costs and delivers — down to the cohort level."
      },
      {
        title: "Scenario Planning",
        description: "Model multiple growth paths so you're prepared for any market condition."
      },
      {
        title: "Benchmarking",
        description: "See how you stack up against top performers in your industry and stage."
      }
    ],
    stats: [
      { value: "95%", label: "Forecast accuracy" },
      { value: "15+", label: "Industries covered" },
      { value: "200+", label: "Models built" },
    ],
  },
  {
    id: "tax-planning",
    title: "Tax Planning",
    tagline: "Optimize your tax strategy",
    description: "Optimize tax strategy, compliance, and liability to improve financial efficiency.",
    longDescription: "Stop leaving money on the table. Our tax strategists work alongside your accountants to identify every opportunity — from R&D credits to optimal entity structures.",
    icon: Calculator,
    color: "from-amber-500 to-orange-600",
    features: [
      "Tax optimization strategies",
      "R&D tax credits",
      "Entity structuring",
      "Multi-state compliance",
      "Year-end tax planning",
    ],
    benefits: [
      {
        title: "R&D Credit Recovery",
        description: "Most startups leave R&D credits on the table. We help you claim what's yours."
      },
      {
        title: "Optimal Structure",
        description: "Set up your entities in ways that minimize tax burden as you scale."
      },
      {
        title: "Proactive Planning",
        description: "Plan for tax events before they happen — not after."
      }
    ],
    stats: [
      { value: "$2M+", label: "Tax savings identified" },
      { value: "100%", label: "Compliance rate" },
      { value: "30+", label: "R&D credits secured" },
    ],
  },
  {
    id: "ma-support",
    title: "M&A Support",
    tagline: "Navigate deals with confidence",
    description: "Expert guidance through mergers, acquisitions, and exit planning processes.",
    longDescription: "Whether you're acquiring, being acquired, or preparing for an exit — we've been there. Our team has closed over $200M in transactions and knows exactly what buyers and sellers need.",
    icon: Briefcase,
    color: "from-rose-500 to-pink-600",
    features: [
      "Valuation analysis",
      "Deal structuring",
      "Post-merger integration",
      "Exit planning",
      "Buyer/seller negotiations",
    ],
    benefits: [
      {
        title: "Maximum Value",
        description: "Position your company to command the highest possible valuation."
      },
      {
        title: "Smooth Process",
        description: "Reduce deal friction with organized materials and clear communication."
      },
      {
        title: "Integration Success",
        description: "Plan for Day 1 and beyond with detailed integration roadmaps."
      }
    ],
    stats: [
      { value: "5+", label: "Successful exits" },
      { value: "$200M+", label: "Transaction value" },
      { value: "90%", label: "Deal close rate" },
    ],
  },
  {
    id: "cash-runway",
    title: "Cash & Runway",
    tagline: "Real-time cash visibility",
    description: "Real-time visibility into your cash position and runway to make confident decisions.",
    longDescription: "Cash is oxygen. We build the systems that give you complete visibility into where your money goes — and how long it'll last. No more surprises, just confidence.",
    icon: DollarSign,
    color: "from-cyan-500 to-blue-600",
    features: [
      "13-week cash forecasting",
      "Burn rate analysis",
      "Runway optimization",
      "Working capital management",
      "Cash flow automation",
    ],
    benefits: [
      {
        title: "Never Be Surprised",
        description: "Know your cash position in real-time, not when your accountant tells you."
      },
      {
        title: "Extend Runway",
        description: "Identify opportunities to reduce burn without slowing growth."
      },
      {
        title: "Raise Strategically",
        description: "Time your fundraise perfectly based on accurate runway projections."
      }
    ],
    stats: [
      { value: "6mo+", label: "Average runway extended" },
      { value: "99%", label: "Forecast accuracy" },
      { value: "24/7", label: "Cash visibility" },
    ],
  },
];

export type Service = typeof services[number];
