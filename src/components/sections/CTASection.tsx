import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function CTASection() {
  return (
    <section className="section-padding">
      <div className="container-narrow text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-lg">
            Thinking of working with us?
          </h2>
          <p className="body-lg text-muted-foreground mt-4">
            Get in touch for a quick conversation.
          </p>
          <div className="mt-8">
            <Button variant="zenith" size="lg" asChild>
              <Link to="/contact">
                Book a consultation
                <span className="ml-1">›</span>
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
