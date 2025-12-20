import { motion } from "framer-motion";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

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
  },
  {
    quote: "Zenith helped us build professional forecasts that impressed investors and structured our cap table properly. Got our seed round done faster than expected.",
    author: "Leon Fischer-Brocks",
    role: "Co-Founder, Bloxley",
    image: leonFischer,
  },
  {
    quote: "The financial clarity Zenith provided helped us make confident decisions about scaling. They understood our industry challenges immediately.",
    author: "Sarah Chen",
    role: "CEO, TechFlow",
    image: sarahChen,
  },
  {
    quote: "Working with Zenith transformed how we approach financial planning. Their strategic insights were invaluable during our Series A.",
    author: "Michael Torres",
    role: "Founder, DataPulse",
    image: michaelTorres,
  },
  {
    quote: "Zenith's team became an extension of ours. They helped us navigate complex financial decisions with confidence and clarity.",
    author: "Emily Zhang",
    role: "COO, CloudSync",
    image: emilyZhang,
  },
  {
    quote: "The ROI on working with Zenith was immediate. They identified savings we never knew existed and optimized our burn rate.",
    author: "David Park",
    role: "CEO, Momentum",
    image: davidPark,
  },
  {
    quote: "Zenith brought enterprise-level financial expertise to our startup. Game-changer for our investor relations.",
    author: "Rachel Kim",
    role: "Founder, Elevate",
    image: rachelKim,
  },
  {
    quote: "Their fractional model gave us exactly what we needed - strategic CFO support without the full-time cost.",
    author: "James Liu",
    role: "CEO, NextStep",
    image: jamesLiu,
  },
  {
    quote: "Zenith helped us prepare for due diligence like pros. Our acquisition went smoothly thanks to their preparation.",
    author: "Anna Rodriguez",
    role: "Founder, Catalyst",
    image: annaRodriguez,
  },
  {
    quote: "From cash flow management to investor updates, Zenith handles it all with precision and professionalism.",
    author: "Chris Thompson",
    role: "CEO, Horizon",
    image: chrisThompson,
  },
];

// Grid positions for structured scattered layout - left side (5) and right side (5)
const leftPositions = [
  { row: 1, col: 1, offsetY: 20 },
  { row: 2, col: 2, offsetY: -10 },
  { row: 1, col: 2, offsetY: 40 },
  { row: 2, col: 1, offsetY: 30 },
  { row: 3, col: 1, offsetY: 0 },
];

const rightPositions = [
  { row: 1, col: 1, offsetY: 30 },
  { row: 2, col: 2, offsetY: 0 },
  { row: 1, col: 2, offsetY: 50 },
  { row: 2, col: 1, offsetY: 20 },
  { row: 3, col: 2, offsetY: 10 },
];

export function TestimonialsSection() {
  const leftTestimonials = testimonials.slice(0, 5);
  const rightTestimonials = testimonials.slice(5, 10);

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container-wide">
        <div className="relative">
          {/* Grid container */}
          <div className="grid grid-cols-[1fr_auto_1fr] gap-4 md:gap-8 items-center min-h-[500px] md:min-h-[600px]">
            
            {/* Left side - scattered grid */}
            <div className="grid grid-cols-2 gap-3 md:gap-4 relative">
              {leftTestimonials.map((testimonial, index) => (
                <HoverCard key={testimonial.author} openDelay={100} closeDelay={100}>
                  <HoverCardTrigger asChild>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="cursor-pointer group"
                      style={{
                        gridRow: leftPositions[index].row,
                        gridColumn: leftPositions[index].col,
                        transform: `translateY(${leftPositions[index].offsetY}px)`,
                      }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.05, y: -5 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-2xl overflow-hidden border-2 border-border/30 shadow-lg group-hover:shadow-xl group-hover:border-primary/40 transition-all duration-300"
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
                    side="right"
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
            </div>

            {/* Center text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col items-center justify-center text-center px-4 md:px-8 lg:px-12 py-12"
            >
              <span className="inline-block px-4 py-1.5 rounded-full border border-border bg-background/80 backdrop-blur-sm body-sm text-muted-foreground mb-6">
                Testimonials
              </span>
              <h2 className="heading-lg max-w-md">
                Trusted by leaders
                <span className="block text-muted-foreground">from various industries</span>
              </h2>
              <p className="body-md text-muted-foreground mt-4 max-w-sm">
                Learn why founders trust Zenith to transform their financial operations.
              </p>
            </motion.div>

            {/* Right side - scattered grid */}
            <div className="grid grid-cols-2 gap-3 md:gap-4 relative">
              {rightTestimonials.map((testimonial, index) => (
                <HoverCard key={testimonial.author} openDelay={100} closeDelay={100}>
                  <HoverCardTrigger asChild>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: (index + 5) * 0.1 }}
                      className="cursor-pointer group"
                      style={{
                        gridRow: rightPositions[index].row,
                        gridColumn: rightPositions[index].col,
                        transform: `translateY(${rightPositions[index].offsetY}px)`,
                      }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.05, y: -5 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-2xl overflow-hidden border-2 border-border/30 shadow-lg group-hover:shadow-xl group-hover:border-primary/40 transition-all duration-300"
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
                    side="left"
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
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
