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
  // Left column - stacked
  {
    quote: "Zenith showed us exactly which expenses to cut without hurting the business. Their fractional CFO model gave us enterprise-level financial strategy at a fraction of the cost.",
    author: "Brandon Weaver",
    role: "Founder, Navigate",
    image: brandonWeaver,
    position: { top: "8%", left: "2%" },
    size: "lg",
  },
  {
    quote: "Zenith helped us build professional forecasts that impressed investors and structured our cap table properly. Got our seed round done faster than expected.",
    author: "Leon Fischer-Brocks",
    role: "Co-Founder, Bloxley",
    image: leonFischer,
    position: { top: "52%", left: "0%" },
    size: "md",
  },
  // Left-center column
  {
    quote: "The financial clarity Zenith provided helped us make confident decisions about scaling. They understood our industry challenges immediately.",
    author: "Sarah Chen",
    role: "CEO, TechFlow",
    image: sarahChen,
    position: { top: "18%", left: "12%" },
    size: "md",
  },
  {
    quote: "Working with Zenith transformed how we approach financial planning. Their strategic insights were invaluable during our Series A.",
    author: "Michael Torres",
    role: "Founder, DataPulse",
    image: michaelTorres,
    position: { top: "55%", left: "10%" },
    size: "sm",
  },
  // Center-left
  {
    quote: "Zenith's team became an extension of ours. They helped us navigate complex financial decisions with confidence and clarity.",
    author: "Emily Zhang",
    role: "COO, CloudSync",
    image: emilyZhang,
    position: { top: "5%", left: "24%" },
    size: "lg",
  },
  // Center-right
  {
    quote: "The ROI on working with Zenith was immediate. They identified savings we never knew existed and optimized our burn rate.",
    author: "David Park",
    role: "CEO, Momentum",
    image: davidPark,
    position: { top: "8%", left: "68%" },
    size: "lg",
  },
  // Right-center column
  {
    quote: "Zenith brought enterprise-level financial expertise to our startup. Game-changer for our investor relations.",
    author: "Rachel Kim",
    role: "Founder, Elevate",
    image: rachelKim,
    position: { top: "15%", left: "80%" },
    size: "md",
  },
  {
    quote: "Their fractional model gave us exactly what we needed - strategic CFO support without the full-time cost.",
    author: "James Liu",
    role: "CEO, NextStep",
    image: jamesLiu,
    position: { top: "50%", left: "82%" },
    size: "sm",
  },
  // Right column - stacked
  {
    quote: "Zenith helped us prepare for due diligence like pros. Our acquisition went smoothly thanks to their preparation.",
    author: "Anna Rodriguez",
    role: "Founder, Catalyst",
    image: annaRodriguez,
    position: { top: "5%", left: "92%" },
    size: "md",
  },
  {
    quote: "From cash flow management to investor updates, Zenith handles it all with precision and professionalism.",
    author: "Chris Thompson",
    role: "CEO, Horizon",
    image: chrisThompson,
    position: { top: "48%", left: "93%" },
    size: "lg",
  },
];

// Faded placeholder rectangles matching reference layout
const placeholderRects = [
  // Top row placeholders
  { top: "0%", left: "14%", size: "sm", opacity: 0.12 },
  { top: "2%", left: "36%", size: "sm", opacity: 0.1 },
  { top: "0%", left: "56%", size: "sm", opacity: 0.08 },
  { top: "3%", left: "76%", size: "sm", opacity: 0.1 },
  // Middle placeholders
  { top: "35%", left: "22%", size: "md", opacity: 0.06 },
  { top: "38%", left: "72%", size: "sm", opacity: 0.08 },
  // Bottom placeholders
  { top: "68%", left: "18%", size: "sm", opacity: 0.1 },
  { top: "70%", left: "78%", size: "md", opacity: 0.08 },
];

const sizeClasses: Record<string, { width: string; height: string }> = {
  sm: { width: "w-20 md:w-24 lg:w-28", height: "h-24 md:h-32 lg:h-36" },
  md: { width: "w-24 md:w-32 lg:w-36", height: "h-32 md:h-40 lg:h-44" },
  lg: { width: "w-28 md:w-36 lg:w-40", height: "h-36 md:h-44 lg:h-52" },
};

export function TestimonialsSection() {
  return (
    <section className="py-12 md:py-16 relative overflow-hidden">
      <div className="container-wide">
        {/* Floating testimonial avatars */}
        <div className="relative h-[420px] md:h-[480px]">
          
          {/* Faded placeholder rectangles */}
          {placeholderRects.map((rect, idx) => (
            <motion.div
              key={`placeholder-${idx}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: rect.opacity, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.03 }}
              className={`absolute rounded-xl bg-muted/60 border border-border/20 ${sizeClasses[rect.size].width} ${sizeClasses[rect.size].height}`}
              style={{
                top: rect.top,
                left: rect.left,
              }}
            />
          ))}

          {/* Testimonial cards */}
          {testimonials.map((testimonial, index) => (
            <HoverCard key={testimonial.author} openDelay={100} closeDelay={100}>
              <HoverCardTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="absolute cursor-pointer group"
                  style={{
                    top: testimonial.position.top,
                    left: testimonial.position.left,
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.05, y: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`${sizeClasses[testimonial.size].width} ${sizeClasses[testimonial.size].height} rounded-xl overflow-hidden border-2 border-border/20 shadow-lg group-hover:shadow-xl group-hover:border-primary/30 transition-all duration-300`}
                  >
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.author}
                      className="w-full h-full object-cover object-top"
                    />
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
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4"
            style={{ top: "30%" }}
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
