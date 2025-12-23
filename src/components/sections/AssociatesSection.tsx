import { motion } from "framer-motion";
import goldmanSachsLogo from "@/assets/logos/goldman-sachs.png";
import jpMorganLogo from "@/assets/logos/jp-morgan.png";
import lazardLogo from "@/assets/logos/lazard.png";
import morganStanleyLogo from "@/assets/logos/morgan-stanley.png";
import bnpParibasLogo from "@/assets/logos/bnp-paribas.png";
import tresvistaLogo from "@/assets/logos/tresvista.png";

const companies = [
  { name: "Goldman Sachs", logo: goldmanSachsLogo },
  { name: "JP Morgan", logo: jpMorganLogo },
  { name: "Lazard", logo: lazardLogo },
  { name: "Morgan Stanley", logo: morganStanleyLogo },
  { name: "BNP Paribas", logo: bnpParibasLogo },
  { name: "TresVista", logo: tresvistaLogo },
];

export function AssociatesSection() {
  return (
    <section className="py-12 md:py-16 border-t border-border/50">
      <div className="container max-w-5xl mx-auto px-6">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="heading-sm text-center mb-8"
        >
          Our associates come from leading institutions
        </motion.h3>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-12"
        >
          {companies.map((company) => (
            <div
              key={company.name}
              className="opacity-40 hover:opacity-70 transition-opacity duration-300"
            >
              <img
                src={company.logo}
                alt={company.name}
                className="h-5 md:h-6 w-auto object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
