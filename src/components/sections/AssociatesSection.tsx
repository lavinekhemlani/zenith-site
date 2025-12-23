import { motion } from "framer-motion";
import goldmanSachsLogo from "@/assets/logos/goldman-sachs.png";
import jpMorganLogo from "@/assets/logos/jp-morgan.png";
import lazardLogo from "@/assets/logos/lazard.png";
import morganStanleyLogo from "@/assets/logos/morgan-stanley.png";
import bnpParibasLogo from "@/assets/logos/bnp-paribas.png";
import tresvistaLogo from "@/assets/logos/tresvista.png";
import hsbcLogo from "@/assets/logos/hsbc.png";
import standardCharteredLogo from "@/assets/logos/standard-chartered.png";

const companies = [
  { name: "Goldman Sachs", logo: goldmanSachsLogo, height: "h-8 sm:h-12 md:h-16" },
  { name: "JP Morgan", logo: jpMorganLogo, height: "h-6 sm:h-10 md:h-12" },
  { name: "Lazard", logo: lazardLogo, height: "h-5 sm:h-8 md:h-10" },
  { name: "Morgan Stanley", logo: morganStanleyLogo, height: "h-6 sm:h-10 md:h-12" },
  { name: "BNP Paribas", logo: bnpParibasLogo, height: "h-12 sm:h-20 md:h-24" },
  { name: "TresVista", logo: tresvistaLogo, height: "h-8 sm:h-12 md:h-16" },
  { name: "HSBC", logo: hsbcLogo, height: "h-6 sm:h-10 md:h-12" },
  { name: "Standard Chartered", logo: standardCharteredLogo, height: "h-8 sm:h-12 md:h-16" },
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
          className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 md:gap-12"
        >
          {companies.map((company) => (
            <div
              key={company.name}
              className="opacity-40 hover:opacity-70 transition-opacity duration-300"
            >
              <img
                src={company.logo}
                alt={company.name}
                className={`${company.height} w-auto object-contain`}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
