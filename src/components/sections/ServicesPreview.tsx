import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const services = [
  { name: "Investor Relations", href: "/services" },
  { name: "Cash & Runway", href: "/services" },
  { name: "Strategic CFO", href: "/services" },
  { name: "Growth Finance", href: "/services" },
  { name: "AI Finance Assistant", href: "/services" },
  { name: "Exit Planning", href: "/services" },
  { name: "Research", href: "/services" },
  { name: "Tax Planning", href: "/services" },
];

export function ServicesPreview() {
  return (
    <section className="section-padding bg-zenith-light-gray">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="heading-lg">
            Your own <span className="italic-emphasis">finance team</span>.
          </h2>
          <p className="body-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Built for founders who need CFO-level guidance without CFO-level complexity.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          {services.map((service, index) => (
            <Link
              key={service.name}
              to={service.href}
              className="service-pill"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {service.name}
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
