import { motion } from "framer-motion";

interface SectionLabelProps {
  children: React.ReactNode;
}

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="inline-block px-4 py-1.5 rounded-full border border-border bg-background/80 backdrop-blur-sm body-sm text-muted-foreground mb-6"
    >
      {children}
    </motion.span>
  );
}
