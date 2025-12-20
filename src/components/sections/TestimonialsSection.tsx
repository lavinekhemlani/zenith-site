import { motion } from "framer-motion";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

const testimonials = [
  {
    quote: "Zenith showed us exactly which expenses to cut without hurting the business. Their fractional CFO model gave us enterprise-level financial strategy at a fraction of the cost.",
    author: "Brandon Weaver",
    role: "Founder, Navigate",
    initials: "BW",
    position: { top: "8%", left: "5%" },
  },
  {
    quote: "Zenith helped us build professional forecasts that impressed investors and structured our cap table properly. Got our seed round done faster than expected.",
    author: "Leon Fischer-Brocks",
    role: "Co-Founder, Bloxley",
    initials: "LF",
    position: { top: "35%", left: "2%" },
  },
  {
    quote: "The financial clarity Zenith provided helped us make confident decisions about scaling. They understood our industry challenges immediately.",
    author: "Sarah Chen",
    role: "CEO, TechFlow",
    initials: "SC",
    position: { top: "18%", left: "18%" },
  },
  {
    quote: "Working with Zenith transformed how we approach financial planning. Their strategic insights were invaluable during our Series A.",
    author: "Michael Torres",
    role: "Founder, DataPulse",
    initials: "MT",
    position: { top: "5%", left: "35%" },
  },
  {
    quote: "Zenith's team became an extension of ours. They helped us navigate complex financial decisions with confidence and clarity.",
    author: "Emily Zhang",
    role: "COO, CloudSync",
    initials: "EZ",
    position: { top: "25%", left: "42%" },
  },
  {
    quote: "The ROI on working with Zenith was immediate. They identified savings we never knew existed and optimized our burn rate.",
    author: "David Park",
    role: "CEO, Momentum",
    initials: "DP",
    position: { top: "8%", left: "55%" },
  },
  {
    quote: "Zenith brought enterprise-level financial expertise to our startup. Game-changer for our investor relations.",
    author: "Rachel Kim",
    role: "Founder, Elevate",
    initials: "RK",
    position: { top: "30%", left: "60%" },
  },
  {
    quote: "Their fractional model gave us exactly what we needed - strategic CFO support without the full-time cost.",
    author: "James Liu",
    role: "CEO, NextStep",
    initials: "JL",
    position: { top: "5%", left: "72%" },
  },
  {
    quote: "Zenith helped us prepare for due diligence like pros. Our acquisition went smoothly thanks to their preparation.",
    author: "Anna Rodriguez",
    role: "Founder, Catalyst",
    initials: "AR",
    position: { top: "22%", left: "78%" },
  },
  {
    quote: "From cash flow management to investor updates, Zenith handles it all with precision and professionalism.",
    author: "Chris Thompson",
    role: "CEO, Horizon",
    initials: "CT",
    position: { top: "38%", left: "85%" },
  },
];

export function TestimonialsSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container-wide">
        {/* Floating testimonial avatars */}
        <div className="relative h-[500px] md:h-[600px]">
          {testimonials.map((testimonial, index) => (
            <HoverCard key={testimonial.author} openDelay={100} closeDelay={100}>
              <HoverCardTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="absolute cursor-pointer group"
                  style={{
                    top: testimonial.position.top,
                    left: testimonial.position.left,
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.1, y: -5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-2xl bg-gradient-to-br from-muted to-muted/50 border border-border/50 flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:border-primary/30 transition-all duration-300"
                  >
                    <span className="font-serif text-lg md:text-xl lg:text-2xl text-foreground/80 group-hover:text-primary transition-colors">
                      {testimonial.initials}
                    </span>
                  </motion.div>
                </motion.div>
              </HoverCardTrigger>
              <HoverCardContent 
                className="w-80 p-5 bg-card/95 backdrop-blur-sm border-border/50 shadow-2xl"
                side="bottom"
                sideOffset={8}
              >
                <div className="space-y-3">
                  <div className="text-2xl text-muted-foreground/40 font-serif leading-none">"</div>
                  <p className="body-sm text-foreground/90 leading-relaxed">
                    {testimonial.quote}
                  </p>
                  <div className="pt-2 border-t border-border/50">
                    <p className="font-medium text-sm">{testimonial.author}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </HoverCardContent>
            </HoverCard>
          ))}

          {/* Center text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4"
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-border bg-background/80 backdrop-blur-sm body-sm text-muted-foreground mb-6">
              Testimonials
            </span>
            <h2 className="heading-lg max-w-2xl">
              Trusted by leaders
              <span className="block text-muted-foreground">from various industries</span>
            </h2>
            <p className="body-md text-muted-foreground mt-4 max-w-xl">
              Learn why founders trust Zenith to transform their financial operations and accelerate growth.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
