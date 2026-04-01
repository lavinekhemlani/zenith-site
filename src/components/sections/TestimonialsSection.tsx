import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { SectionLabel } from "@/components/ui/section-label";
import { ChevronLeft, ChevronRight } from "lucide-react";
import seanConnoty from "@/assets/founders/sean-connoty.avif";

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

// Flat array of all testimonials for mobile carousel
const allTestimonials = [
  { image: brandonWeaver, author: "Brandon Weaver", role: "Founder, Navigate", quote: "Zenith showed us exactly which expenses to cut without hurting the business. Their fractional CFO model gave us enterprise-level financial strategy at a fraction of the cost." },
  { image: sarahChen, author: "Leon Fischer-Brocks", role: "CEO, Bloxley", quote: "The financial clarity Zenith provided helped us make confident decisions about scaling. They understood our industry challenges immediately." },
  { image: emilyZhang, author: "Emily Zhang", role: "COO, CloudSync", quote: "Zenith's team became an extension of ours. They helped us navigate complex financial decisions with confidence and clarity." },
  { image: rachelKim, author: "Rachel Kim", role: "Founder, Elevate", quote: "Zenith brought enterprise-level financial expertise to our startup. Game-changer for our investor relations." },
  { image: michaelTorres, author: "Michael Watford", role: "CEO, TENT", quote: "Zenith was instrumental in helping us close our $2M round. Their financial expertise and investor-ready materials gave us the edge we needed." },
  { image: davidPark, author: "Kevin Cho", role: "CEO, Peeba", quote: "Zenith was instrumental in helping us close our $10M round. Their financial modeling and investor-ready materials gave us the credibility we needed to secure top-tier investors." },
  { image: seanConnoty, author: "Sean Connoty", role: "CEO, HealthStay", quote: "Zenith helped us streamline our financial operations during a critical growth phase. Their strategic guidance gave us the confidence to make bigger moves." },
];

// Organized in 6 columns - 3 on left, 3 on right with center gap
const columns = [
  // LEFT SIDE (Columns 1-3)
  // Column 1
  {
    left: "0%",
    items: [
      { image: brandonWeaver, author: "Brandon Weaver", role: "Founder, Navigate", quote: "Zenith showed us exactly which expenses to cut without hurting the business. Their fractional CFO model gave us enterprise-level financial strategy at a fraction of the cost.", offsetY: 40 },
      { image: leonFischer, author: "Sidhant Gupta", role: "Founder, ClearBot", quote: "Zenith helped us build professional forecasts that impressed investors and structured our cap table properly. Got our seed round done faster than expected.", offsetY: 200 },
    ],
  },
  // Column 2
  {
    left: "10%",
    items: [
      { image: sarahChen, author: "Leon Fischer-Brocks", role: "CEO, Bloxley", quote: "The financial clarity Zenith provided helped us make confident decisions about scaling. They understood our industry challenges immediately.", offsetY: 0 },
      { image: michaelTorres, author: "Michael Watford", role: "CEO, TENT", quote: "Zenith was instrumental in helping us close our $2M round. Their financial expertise and investor-ready materials gave us the edge we needed.", offsetY: 180 },
    ],
  },
  // Column 3
  {
    left: "20%",
    items: [
      { image: emilyZhang, author: "Emily Zhang", role: "COO, CloudSync", quote: "Zenith's team became an extension of ours. They helped us navigate complex financial decisions with confidence and clarity.", offsetY: 60 },
      { image: davidPark, author: "Kevin Cho", role: "CEO, Peeba", quote: "Zenith was instrumental in helping us close our $10M round. Their financial modeling and investor-ready materials gave us the credibility we needed to secure top-tier investors.", offsetY: 240 },
    ],
  },
  // RIGHT SIDE (Columns 4-6)
  // Column 4
  {
    left: "70%",
    items: [
      { image: rachelKim, author: "Rachel Kim", role: "Founder, Elevate", quote: "Zenith brought enterprise-level financial expertise to our startup. Game-changer for our investor relations.", offsetY: 10 },
      { image: seanConnoty, author: "Sean Connoty", role: "CEO, HealthStay", quote: "Zenith helped us streamline our financial operations during a critical growth phase. Their strategic guidance gave us the confidence to make bigger moves.", offsetY: 190 },
    ],
  },
  // Column 5
  {
    left: "80%",
    items: [
      { image: annaRodriguez, author: "Anna Rodriguez", role: "Founder, Catalyst", quote: "Zenith helped us prepare for due diligence like pros. Our acquisition went smoothly thanks to their preparation.", offsetY: 60 },
      { image: chrisThompson, author: "Chris Thompson", role: "CEO, Horizon", quote: "From cash flow management to investor updates, Zenith handles it all with precision and professionalism.", offsetY: 240 },
    ],
  },
  // Column 6
  {
    left: "90%",
    items: [
      { image: sarahChen, author: "Sarah Chen", role: "CEO, TechFlow", quote: "Zenith transformed our financial operations. Their strategic insights helped us achieve 40% growth.", offsetY: 30 },
      { image: michaelTorres, author: "David Kim", role: "Founder, Pulse", quote: "Professional, responsive, and deeply knowledgeable. Zenith exceeded all our expectations.", offsetY: 210 },
    ],
  },
];

// Faded placeholder rectangles in empty spaces
const placeholderRects = [
  { top: 80, left: "10%", opacity: 0.1 },
  { top: 220, left: "22%", opacity: 0.08 },
  { top: 100, left: "70%", opacity: 0.06 },
  { top: 260, left: "80%", opacity: 0.08 },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % allTestimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + allTestimonials.length) % allTestimonials.length);
  };

  return (
    <section className="py-12 md:py-16 relative overflow-hidden">
      <div className="container-wide">
        {/* Mobile Carousel - visible only on small screens */}
        <div className="sm:hidden">
          <div className="text-center mb-6">
            <SectionLabel>Testimonials</SectionLabel>
            <h2 className="heading-md">
              Trusted by leaders
              <span className="block text-muted-foreground">from various industries</span>
            </h2>
          </div>
          
          <div className="relative px-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="bg-card border border-border/50 rounded-2xl p-5 shadow-lg"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={allTestimonials[currentIndex].image} 
                    alt={allTestimonials[currentIndex].author}
                    className="w-14 h-14 rounded-full object-cover border-2 border-border/30"
                  />
                  <div>
                    <p className="font-medium text-sm">{allTestimonials[currentIndex].author}</p>
                    <p className="text-xs text-muted-foreground">{allTestimonials[currentIndex].role}</p>
                  </div>
                </div>
                <p className="body-sm text-foreground/90 leading-relaxed">
                  "{allTestimonials[currentIndex].quote}"
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            <div className="flex justify-center items-center gap-4 mt-5">
              <button 
                onClick={prevTestimonial}
                className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              {/* Dots indicator */}
              <div className="flex gap-2">
                {allTestimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      idx === currentIndex ? 'bg-primary' : 'bg-muted-foreground/30'
                    }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>
              
              <button 
                onClick={nextTestimonial}
                className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop layout - hidden on mobile */}
        <div className="hidden sm:block relative h-[380px] md:h-[420px]">
          
          {/* Faded placeholder rectangles */}
          {placeholderRects.map((rect, idx) => (
            <motion.div
              key={`placeholder-${idx}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: rect.opacity, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.03 }}
              className="absolute z-0 w-20 md:w-28 lg:w-32 h-24 md:h-36 lg:h-40 rounded-xl bg-muted/50 border border-border/20"
              style={{
                top: `${rect.top}px`,
                left: rect.left,
              }}
            />
          ))}

          {/* Testimonial columns */}
          {columns.map((column, colIdx) => (
            <div
              key={colIdx}
              className="absolute"
              style={{ left: column.left }}
            >
              {column.items.map((item, itemIdx) => (
                <HoverCard key={item.author} openDelay={100} closeDelay={100}>
                  <HoverCardTrigger asChild>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: (colIdx * 0.08) + (itemIdx * 0.05) }}
                      className="absolute z-10 cursor-pointer group"
                      style={{ top: `${item.offsetY}px` }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.05, y: -4 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="w-20 md:w-28 lg:w-32 h-24 md:h-36 lg:h-40 rounded-xl overflow-hidden border-2 border-border/20 shadow-lg group-hover:shadow-xl group-hover:border-primary/30 transition-all duration-300"
                      >
                        <img 
                          src={item.image} 
                          alt={item.author}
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
                        {item.quote}
                      </p>
                      <div className="pt-2 border-t border-border/50 flex items-center gap-3">
                        <img 
                          src={item.image} 
                          alt={item.author}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-medium text-sm">{item.author}</p>
                          <p className="text-xs text-muted-foreground">{item.role}</p>
                        </div>
                      </div>
                    </div>
                  </HoverCardContent>
                </HoverCard>
              ))}
            </div>
          ))}

          {/* Center text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute inset-0 z-20 flex items-center justify-center px-4 pointer-events-none"
          >
            <div className="text-center max-w-lg rounded-3xl bg-background/80 backdrop-blur-sm border border-border/40 shadow-lg px-6 py-7 md:px-10 md:py-9">
              <SectionLabel>Testimonials</SectionLabel>
              <h2 className="heading-lg">
                Trusted by leaders
                <span className="block text-muted-foreground">from various industries</span>
              </h2>
              <p className="body-md text-muted-foreground mt-4">
                Learn why founders trust Zenith to transform their financial operations.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}