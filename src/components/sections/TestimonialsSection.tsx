import { motion } from "framer-motion";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { SectionLabel } from "@/components/ui/section-label";

import brandonWeaver from "@/assets/founders/brandon-weaver.jpg";
import leonFischer from "@/assets/founders/leon-fischer.jpg";
import sarahChen from "@/assets/founders/sarah-chen.jpg";
import michaelTorres from "@/assets/founders/michael-torres.jpg";
import emilyZhang from "@/assets/founders/emily-zhang.jpg";
import davidPark from "@/assets/founders/david-park.jpg";
import rachelKim from "@/assets/founders/rachel-kim.jpg";
import jamesLiu from "@/assets/founders/james-liu.jpg";
import annaRodriguez from "@/assets/founders/anna-rodriguez.jpg";
import chrisThompson from "@/assets/founders/chris-thompson.jpg";

const testimonials = [
  {
    quote: "Zenith showed us exactly which expenses to cut without hurting the business. Their fractional CFO model gave us enterprise-level financial strategy at a fraction of the cost.",
    author: "Brandon Weaver",
    role: "Founder, Navigate",
    image: brandonWeaver,
    position: { top: "5%", left: "8%" },
    side: "left" as const,
  },
  {
    quote: "Zenith helped us build professional forecasts that impressed investors and structured our cap table properly. Got our seed round done faster than expected.",
    author: "Leon Fischer-Brocks",
    role: "Co-Founder, Bloxley",
    image: leonFischer,
    position: { top: "28%", left: "2%" },
    side: "left" as const,
  },
  {
    quote: "The financial clarity Zenith provided helped us make confident decisions about scaling. They understood our industry challenges immediately.",
    author: "Sarah Chen",
    role: "CEO, TechFlow",
    image: sarahChen,
    position: { top: "15%", left: "22%" },
    side: "left" as const,
  },
  {
    quote: "Working with Zenith transformed how we approach financial planning. Their strategic insights were invaluable during our Series A.",
    author: "Michael Torres",
    role: "Founder, DataPulse",
    image: michaelTorres,
    position: { top: "52%", left: "5%" },
    side: "left" as const,
  },
  {
    quote: "Zenith's team became an extension of ours. They helped us navigate complex financial decisions with confidence and clarity.",
    author: "Emily Zhang",
    role: "COO, CloudSync",
    image: emilyZhang,
    position: { top: "45%", left: "20%" },
    side: "left" as const,
  },
  {
    quote: "The ROI on working with Zenith was immediate. They identified savings we never knew existed and optimized our burn rate.",
    author: "David Park",
    role: "CEO, Momentum",
    image: davidPark,
    position: { top: "8%", left: "62%" },
    side: "right" as const,
  },
  {
    quote: "Zenith brought enterprise-level financial expertise to our startup. Game-changer for our investor relations.",
    author: "Rachel Kim",
    role: "Founder, Elevate",
    image: rachelKim,
    position: { top: "25%", left: "75%" },
    side: "right" as const,
  },
  {
    quote: "Their fractional model gave us exactly what we needed - strategic CFO support without the full-time cost.",
    author: "James Liu",
    role: "CEO, NextStep",
    image: jamesLiu,
    position: { top: "18%", left: "88%" },
    side: "right" as const,
  },
  {
    quote: "Zenith helped us prepare for due diligence like pros. Our acquisition went smoothly thanks to their preparation.",
    author: "Anna Rodriguez",
    role: "Founder, Catalyst",
    image: annaRodriguez,
    position: { top: "48%", left: "68%" },
    side: "right" as const,
  },
  {
    quote: "From cash flow management to investor updates, Zenith handles it all with precision and professionalism.",
    author: "Chris Thompson",
    role: "CEO, Horizon",
    image: chrisThompson,
    position: { top: "42%", left: "85%" },
    side: "right" as const,
  },
];

// Faded placeholder squares for visual depth
const placeholderSquares = [
  // Left side placeholders
  { top: "-2%", left: "18%", size: "lg", opacity: 0.2 },
  { top: "35%", left: "25%", size: "md", opacity: 0.12 },
  { top: "65%", left: "8%", size: "sm", opacity: 0.15 },
  { top: "70%", left: "22%", size: "md", opacity: 0.1 },
  // Right side placeholders  
  { top: "0%", left: "72%", size: "md", opacity: 0.15 },
  { top: "35%", left: "58%", size: "sm", opacity: 0.12 },
  { top: "62%", left: "78%", size: "lg", opacity: 0.1 },
  { top: "68%", left: "92%", size: "sm", opacity: 0.08 },
];

const sizeClasses: Record<string, string> = {
  sm: "w-12 h-12 md:w-16 md:h-16",
  md: "w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24",
  lg: "w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28",
};

export function TestimonialsSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container-wide">
        {/* Floating testimonial avatars */}
        <div className="relative h-[550px] md:h-[650px]">
          
          {/* Faded placeholder squares */}
          {placeholderSquares.map((square, idx) => (
            <motion.div
              key={`placeholder-${idx}`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: square.opacity, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              className={`absolute rounded-2xl bg-muted border border-border/30 ${sizeClasses[square.size]}`}
              style={{
                top: square.top,
                left: square.left,
              }}
            />
          ))}

          {/* Testimonial cards */}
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
                    whileHover={{ scale: 1.08, y: -5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="w-16 h-16 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-2xl overflow-hidden border-2 border-border/30 shadow-lg group-hover:shadow-xl group-hover:border-primary/40 transition-all duration-300"
                  >
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.author}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </motion.div>
              </HoverCardTrigger>
              <HoverCardContent 
                className="w-80 p-5 bg-card/95 backdrop-blur-sm border-border/50 shadow-2xl"
                side={testimonial.side === "left" ? "right" : "left"}
                sideOffset={12}
              >
                <div className="space-y-3">
                  <div className="text-2xl text-muted-foreground/40 font-serif leading-none">"</div>
                  <p className="body-sm text-foreground/90 leading-relaxed">
                    {testimonial.quote}
                  </p>
                  <div className="pt-2 border-t border-border/50 flex items-center gap-3">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.author}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-sm">{testimonial.author}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    </div>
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
            <SectionLabel>Testimonials</SectionLabel>
            <h2 className="heading-lg max-w-lg">
              Trusted by leaders
              <span className="block text-muted-foreground">from various industries</span>
            </h2>
            <p className="body-md text-muted-foreground mt-4 max-w-md">
              Learn why founders trust Zenith to transform their financial operations.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
