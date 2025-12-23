import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";

import abiAdeoti from "@/assets/founders/abi-adeoti.jpg";
import karlJohansson from "@/assets/founders/karl-johansson.jpg";
import richardPattle from "@/assets/founders/richard-pattle.jpg";
import evanMeagher from "@/assets/founders/evan-meagher.jpg";

const teamMembers = [
  { name: "Richard Pattle", role: "Ex-Vice Chairman Standard Chartered (Strategic Finance)", image: richardPattle, imageStyle: "object-[50%_15%] scale-150" },
  { name: "Karl Johansson", role: "41+ Years Experience, $200M IPO (M&A)", image: karlJohansson, imageStyle: "object-[50%_25%] scale-110" },
  { name: "Abi Adeoti", role: "20+ years of success scaling global FP&A functions", image: abiAdeoti, imageStyle: "object-[50%_20%] scale-125" },
  { name: "Evan Meagher", role: "Former CFO of CoreWeave ($23B IPO)", image: evanMeagher, imageStyle: "object-[50%_20%] scale-125" },
];

export function TeamPreview() {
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
          <SectionLabel>Team</SectionLabel>
          <h2 className="heading-lg">
            Your finance team. <span className="italic-emphasis">Their lessons.</span>
          </h2>
          <p className="body-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
            CFOs who've built what you're building, in your industry, at your stage, matched to you in hours, not
            months.
          </p>
          <div className="mt-8">
            <Button variant="zenith" asChild>
              <Link to="/contact">Book a Consultation</Link>
            </Button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="aspect-[3/4] bg-muted rounded-sm overflow-hidden relative">
                {member.image ? (
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className={`w-full h-full object-cover ${member.imageStyle || ""}`}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-serif text-6xl text-muted-foreground/30">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4">
                  <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="font-medium">{member.name}</h3>
                <p className="body-sm text-muted-foreground mt-1">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
