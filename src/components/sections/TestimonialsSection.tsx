import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Zenith showed us exactly which expenses to cut without hurting the business. Their fractional CFO model gave us enterprise-level financial strategy at a fraction of the cost of a CFO here in LA.",
    author: "Brandon Weaver",
    role: "Founder, Navigate",
    company: "Navigate",
  },
  {
    quote: "Zenith helped us build professional forecasts that impressed investors and structured our cap table properly. Got our seed round done faster than expected.",
    author: "Leon Fischer-Brocks & Imanuel Kaiser",
    role: "Founders, Bloxley",
    company: "Bloxley",
  },
];

export function TestimonialsSection() {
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
            Testimonials
          </p>
          <h2 className="heading-lg">
            Loved by founders who've been in your shoes.
          </h2>
          <p className="body-md text-muted-foreground mt-4 max-w-3xl mx-auto">
            Behind every number is a story of resilience, smart decisions, and financial clarity. These founders turned uncertainty into momentum with Zenith as their financial partner.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="zenith-card"
            >
              <div className="text-4xl text-muted-foreground/30 font-serif mb-4">"</div>
              <blockquote className="body-md leading-relaxed">
                {testimonial.quote}
              </blockquote>
              <div className="mt-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                    <span className="font-serif text-lg">{testimonial.author[0]}</span>
                  </div>
                  <div>
                    <p className="font-medium body-sm">{testimonial.author}</p>
                    <p className="body-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <div className="border border-border rounded-full px-3 py-1">
                  <span className="body-sm text-muted-foreground">{testimonial.company}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
