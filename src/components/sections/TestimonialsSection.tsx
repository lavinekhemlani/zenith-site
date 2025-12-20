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
  // Far left column
  {
    quote: "Zenith showed us exactly which expenses to cut without hurting the business. Their fractional CFO model gave us enterprise-level financial strategy at a fraction of the cost.",
    author: "Brandon Weaver",
    role: "Founder, Navigate",
    image: brandonWeaver,
    position: { top: "15%", left: "1%" },
  },
  {
    quote: "Zenith helped us build professional forecasts that impressed investors and structured our cap table properly. Got our seed round done faster than expected.",
    author: "Leon Fischer-Brocks",
    role: "Co-Founder, Bloxley",
    image: leonFischer,
    position: { top: "55%", left: "3%" },
  },
  // Left-center area
  {
    quote: "The financial clarity Zenith provided helped us make confident decisions about scaling. They understood our industry challenges immediately.",
    author: "Sarah Chen",
    role: "CEO, TechFlow",
    image: sarahChen,
    position: { top: "5%", left: "14%" },
  },
  {
    quote: "Working with Zenith transformed how we approach financial planning. Their strategic insights were invaluable during our Series A.",
    author: "Michael Torres",
    role: "Founder, DataPulse",
    image: michaelTorres,
    position: { top: "48%", left: "12%" },
  },
  // Center-left
  {
    quote: "Zenith's team became an extension of ours. They helped us navigate complex financial decisions with confidence and clarity.",
    author: "Emily Zhang",
    role: "COO, CloudSync",
    image: emilyZhang,
    position: { top: "22%", left: "26%" },
  },
  // Center-right
  {
    quote: "The ROI on working with Zenith was immediate. They identified savings we never knew existed and optimized our burn rate.",
    author: "David Park",
    role: "CEO, Momentum",
    image: davidPark,
    position: { top: "18%", left: "64%" },
  },
  // Right-center area
  {
    quote: "Zenith brought enterprise-level financial expertise to our startup. Game-changer for our investor relations.",
    author: "Rachel Kim",
    role: "Founder, Elevate",
    image: rachelKim,
    position: { top: "8%", left: "77%" },
  },
  {
    quote: "Their fractional model gave us exactly what we needed - strategic CFO support without the full-time cost.",
    author: "James Liu",
    role: "CEO, NextStep",
    image: jamesLiu,
    position: { top: "52%", left: "75%" },
  },
  // Far right column
  {
    quote: "Zenith helped us prepare for due diligence like pros. Our acquisition went smoothly thanks to their preparation.",
    author: "Anna Rodriguez",
    role: "Founder, Catalyst",
    image: annaRodriguez,
    position: { top: "0%", left: "90%" },
  },
  {
    quote: "From cash flow management to investor updates, Zenith handles it all with precision and professionalism.",
    author: "Chris Thompson",
    role: "CEO, Horizon",
    image: chrisThompson,
    position: { top: "42%", left: "88%" },
  },
];

// Faded placeholder rectangles - scattered at varying heights
const placeholderRects = [
  { top: "-5%", left: "8%", opacity: 0.15 },
  { top: "38%", left: "0%", opacity: 0.08 },
  { top: "0%", left: "22%", opacity: 0.1 },
  { top: "60%", left: "20%", opacity: 0.06 },
  { top: "-3%", left: "70%" , opacity: 0.12 },
  { top: "35%", left: "66%", opacity: 0.08 },
  { top: "25%", left: "82%", opacity: 0.1 },
  { top: "65%", left: "92%", opacity: 0.08 },
];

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
              className="absolute w-24 md:w-32 lg:w-36 h-28 md:h-40 lg:h-44 rounded-xl bg-muted/50 border border-border/20"
              style={{
                top: rect.top,
                left: rect.left,
              }}
            />
          ))}

          {/* Testimonial cards - all same size */}
          {testimonials.map((testimonial, index) => (
            <HoverCard key={testimonial.author} openDelay={100} closeDelay={100}>
              <HoverCardTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="absolute cursor-pointer group"
                  style={{
                    top: testimonial.position.top,
                    left: testimonial.position.left,
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.05, y: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="w-24 md:w-32 lg:w-36 h-28 md:h-40 lg:h-44 rounded-xl overflow-hidden border-2 border-border/20 shadow-lg group-hover:shadow-xl group-hover:border-primary/30 transition-all duration-300"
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
            style={{ top: "25%" }}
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
