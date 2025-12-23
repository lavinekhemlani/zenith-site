import { motion } from "framer-motion";

const companies = [
  { name: "Goldman Sachs", logo: "https://upload.wikimedia.org/wikipedia/commons/6/61/Goldman_Sachs.svg" },
  { name: "JP Morgan", logo: "https://upload.wikimedia.org/wikipedia/commons/a/af/J.P._Morgan_Logo_2008_1.svg" },
  { name: "Lazard", logo: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Lazard_logo.svg" },
  { name: "Morgan Stanley", logo: "https://upload.wikimedia.org/wikipedia/commons/3/34/Morgan_Stanley_Logo_1.svg" },
  { name: "BNP Paribas", logo: "https://upload.wikimedia.org/wikipedia/en/b/b4/BNP_Paribas_Logo.svg" },
  { name: "TresVista", logo: "https://www.tresvista.com/wp-content/uploads/2023/02/TresVista-Logo-1.svg" },
];

export function AssociatesSection() {
  return (
    <section className="py-12 md:py-16 border-t border-border/50">
      <div className="container max-w-5xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="body-sm text-muted-foreground text-center mb-8"
        >
          Our associates come from leading institutions
        </motion.p>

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
