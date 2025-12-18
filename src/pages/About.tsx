import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { CTASection } from "@/components/sections/CTASection";

const values = [
  {
    number: "01",
    title: "Founder First.",
    description: "Your goals drive everything we do. We build what helps you raise capital, manage cash flow.",
  },
  {
    number: "02",
    title: "Clear Over Clever.",
    description: "Just straightforward financial answers you can act on.",
  },
  {
    number: "03",
    title: "Fast Execution.",
    description: "We work in days, not weeks. When you need financials ready, we deliver them quickly.",
  },
  {
    number: "04",
    title: "Ownership Mindset.",
    description: "We own every part of the client, CFO and team experience with measurable results.",
  },
  {
    number: "05",
    title: "Built for Action.",
    description: "Every model and analysis we create helps you make a decision that moves your business forward.",
  },
];

const team = [
  { name: "Lavine Hemlani", role: "Chief Executive Officer" },
  { name: "Robert Edwards", role: "Managing Director" },
  { name: "Anirudh Kumar", role: "Chief Technology Officer" },
  { name: "Shreyas Manchanda", role: "Chief Growth Officer" },
  { name: "Mayank Mihir", role: "Head of Operations" },
  { name: "Kirthiga Dhinakaran", role: "Head of Finance" },
  { name: "Samarth Srivastava", role: "Investment Research Associate" },
];

const board = [
  { name: "Evan Meagher", role: "Board Member" },
  { name: "Jimmy Ku", role: "Board Member" },
  { name: "Nikhil Arora", role: "Board Member" },
  { name: "Manuel San Miguel", role: "Board Member" },
  { name: "Richard Pattle", role: "Board Member" },
  { name: "Matt Singer", role: "Board Member" },
];

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h1 className="heading-xl">About Us</h1>
            <p className="heading-md text-muted-foreground mt-4">
              We've closed the deals. Now we help close yours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Founder Message */}
      <section className="section-padding bg-zenith-light-gray">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="body-sm text-muted-foreground uppercase tracking-wider mb-4">
                A message from our founder,
              </p>
              <p className="body-lg leading-relaxed">
                I built Zenith because smart founders kept losing deals over problems I could fix in a weekend.
              </p>
              <p className="body-md text-muted-foreground mt-6">
                That's why I created Zenith — a partner who knows the struggles because we've lived them too. From fundraising to managing cash flow, right through to exit planning, we handle the numbers so you can focus on building your business.
              </p>
              <p className="body-md text-muted-foreground mt-4">
                We guide you at every stage, helping you make confident decisions when it matters most.
              </p>
              <p className="body-md mt-6">
                If your finances are slowing you down instead of speeding you up, let's fix that.
              </p>
              <p className="font-serif italic mt-8">
                —Lavine Hemlani<br />
                <span className="text-muted-foreground not-italic body-sm">Founder & CEO, Zenith</span>
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-muted rounded-sm flex items-center justify-center">
                <span className="font-serif text-8xl text-muted-foreground/20">LH</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="heading-lg">Our Values.</h2>
            <p className="body-lg text-muted-foreground mt-4 max-w-3xl">
              We are a team of financial strategists, data scientists, and growth obsessives who believe founders deserve better than cookie-cutter advice and outdated spreadsheets.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="border-l-2 border-foreground/20 pl-6"
              >
                <span className="body-sm text-muted-foreground">{value.number}</span>
                <h3 className="heading-sm mt-2">{value.title}</h3>
                <p className="body-sm text-muted-foreground mt-2">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-zenith-light-gray">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="heading-lg">Our Story</h2>
            <p className="heading-md text-muted-foreground mt-4">
              We've Walked the Path You're On
            </p>
            <p className="body-md text-muted-foreground mt-6">
              We built Zenith because we've been there. You need a partner who truly understands what you're going through. That's us.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="heading-lg">Our Team.</h2>
            <p className="body-lg text-muted-foreground mt-4">
              Meet the people driving our mission and growth.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <div className="aspect-square bg-muted rounded-sm flex items-center justify-center mb-4">
                  <span className="font-serif text-4xl text-muted-foreground/30">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="font-medium body-sm">{member.name}</h3>
                <p className="body-sm text-muted-foreground">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Board */}
      <section className="section-padding bg-zenith-light-gray">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="heading-lg">Our Board.</h2>
            <p className="body-lg text-muted-foreground mt-4">
              Meet our board members.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {board.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <div className="aspect-square bg-muted rounded-sm flex items-center justify-center mb-4">
                  <span className="font-serif text-3xl text-muted-foreground/30">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="font-medium body-sm">{member.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}
