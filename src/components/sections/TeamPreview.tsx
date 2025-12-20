import { motion } from "framer-motion";
import { TrendingUp, Target, Settings, Handshake } from "lucide-react";

const services = [
  {
    title: "Strategic Capital",
    subtitle: "Capital strategy & fundraising",
    description: "From pitch to term sheet",
    icon: TrendingUp,
  },
  {
    title: "Growth Economics",
    subtitle: "Unit economics & profitability",
    description: "Know what drives returns",
    icon: Target,
  },
  {
    title: "Financial Operations",
    subtitle: "Accounting & compliance",
    description: "Institutional-grade infrastructure",
    icon: Settings,
  },
  {
    title: "Transaction Advisory",
    subtitle: "M&A & exit preparation",
    description: "Maximize your outcome",
    icon: Handshake,
  },
];

export function TeamPreview() {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="body-sm text-muted-foreground uppercase tracking-wider mb-4">
            What We Deliver
          </p>
          <h2 className="heading-lg">
            Complete financial infrastructure, <br className="hidden md:block" />
            <span className="italic-emphasis">not just advice</span>.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative"
              >
                {/* Gradient border effect */}
                <div className="absolute -inset-[1px] bg-gradient-to-br from-zenith-gold/50 via-transparent to-zenith-gold/20 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative bg-foreground text-background p-8 rounded-sm transition-transform duration-300 group-hover:-translate-y-1">
                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
                    className="w-12 h-12 rounded-full bg-background/10 flex items-center justify-center mb-6 group-hover:bg-zenith-gold/20 transition-colors duration-300"
                  >
                    <Icon className="w-6 h-6 text-zenith-gold" />
                  </motion.div>

                  <h3 className="heading-sm mb-2">{service.title}</h3>
                  <p className="body-md text-background/80 mb-1">{service.subtitle}</p>
                  <p className="body-sm text-background/50">{service.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
