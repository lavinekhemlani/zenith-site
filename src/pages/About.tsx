import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { CTASection } from "@/components/sections/CTASection";
import { ArrowRight, TrendingUp, Users, Target, Zap, Shield } from "lucide-react";
import lavineCeo from "@/assets/team/lavine-ceo.jpeg";
import robertEdwards from "@/assets/team/robert-edwards.jpeg";
import alanChau from "@/assets/team/alan-chau.jpeg";
import mattVisser from "@/assets/team/matt-visser.jpeg";
import shreyasManchanda from "@/assets/team/shreyas-manchanda.png";
import mayankMihir from "@/assets/team/mayank-mihir.jpeg";
import samarthSrivastava from "@/assets/team/samarth-srivastava.jpeg";
import kirthigaDhinakaran from "@/assets/team/kirthiga-dhinakaran.jpeg";
import anirudhKumar from "@/assets/team/anirudh-kumar.jpeg";
import evanMeagher from "@/assets/founders/evan-meagher.jpg";
import richardPattle from "@/assets/founders/richard-pattle.jpg";
import mattSinger from "@/assets/board/matt-singer.jpeg";
import nikhilArora from "@/assets/board/nikhil-arora.jpeg";
import jimmyKu from "@/assets/board/jimmy-ku.jpeg";
import manuelSanMiguel from "@/assets/board/manuel-san-miguel.jpeg";

const values = [
  {
    icon: Users,
    title: "Founder First",
    description:
      "Your goals drive everything. We build financial strategies that help you raise capital, extend runway, and make confident decisions.",
  },
  {
    icon: Target,
    title: "Clear Over Clever",
    description: "No jargon, no fluff. Just straightforward financial answers you can act on today.",
  },
  {
    icon: Zap,
    title: "Fast Execution",
    description: "We work in days, not weeks. When you need financials ready for investors, we deliver.",
  },
  {
    icon: Shield,
    title: "Ownership Mindset",
    description: "We treat your financials like our own. Every model, every report, every decision matters.",
  },
  {
    icon: TrendingUp,
    title: "Built for Growth",
    description: "Every analysis we create helps you make decisions that move your business forward.",
  },
];

const stats = [
  { value: "$500M+", label: "Capital Raised for Clients" },
  { value: "50+", label: "Founders Served" },
  { value: "5+", label: "Successful Exits" },
  { value: "15+", label: "Industries Covered" },
];

const team = [
  { name: "Lavine Hemlani", role: "Chief Executive Officer", image: lavineCeo },
  { name: "Robert Edwards", role: "Managing Director", image: robertEdwards },
  { name: "Anirudh Kumar", role: "Chief Technology Officer", image: anirudhKumar },
  { name: "Shreyas Manchanda", role: "Chief Growth Officer", image: shreyasManchanda },
  { name: "Alan Chau", role: "Business Development Lead (East Coast)", image: alanChau },
  { name: "Matt Visser", role: "Business Development Lead (West Coast)", image: mattVisser },
  { name: "Mayank Mihir", role: "Head of Operations", image: mayankMihir },
  { name: "Kirthiga Dhinakaran", role: "Head of Finance", image: kirthigaDhinakaran },
  { name: "Samarth Srivastava", role: "Investment Research Associate", image: samarthSrivastava },
];

const board = [
  { name: "Evan Meagher", role: "Board Member", image: evanMeagher },
  { name: "Jimmy Ku", role: "Board Member", image: jimmyKu },
  { name: "Nikhil Arora", role: "Board Member", image: nikhilArora },
  { name: "Manuel San Miguel", role: "Board Member", image: manuelSanMiguel },
  { name: "Richard Pattle", role: "Board Member", image: richardPattle },
  { name: "Matt Singer", role: "Board Member", image: mattSinger },
];

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-background via-background to-muted/30 overflow-hidden">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
                Meet Zenith
              </span>
              <h1 className="heading-xl">
                The Finance Team <br />
                <span className="text-primary">Founders Deserve</span>
              </h1>
              <p className="body-lg text-muted-foreground mt-6 max-w-xl">
                We've closed the deals. Raised the rounds. Navigated the exits. Now we're here to help you do the same —
                with battle-tested financial strategy built for startups that move fast.
              </p>

              {/* Stats Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="text-center md:text-left"
                  >
                    <div className="heading-md text-primary">{stat.value}</div>
                    <div className="body-sm text-muted-foreground mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="relative">
                {/* Background decoration */}
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl blur-2xl" />

                {/* Main image */}
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
                  <img
                    src={lavineCeo}
                    alt="Lavine Hemlani, CEO of Zenith"
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />

                  {/* Caption */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white font-serif text-2xl">Lavine Hemlani</h3>
                    <p className="text-white/80 text-sm">Founder & CEO</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founder's Letter */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-block text-primary font-medium mb-6 tracking-wider text-sm uppercase">
              A Letter From Our Founder
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6 text-center"
          >
            <p className="heading-sm font-serif leading-relaxed">
              "I watched too many brilliant founders lose deals they should have won — not because of bad products, but
              because of messy financials."
            </p>

            <p className="body-md text-background/70 max-w-2xl mx-auto">
              That frustrated me. These were founders building incredible companies, solving real problems. But when it
              came time to raise, they'd scramble to put together models, projections, and data rooms that didn't
              reflect the quality of what they'd built.
            </p>

            <p className="body-md text-background/70 max-w-2xl mx-auto">
              So I built Zenith. A team of operators who've sat in your seat — negotiating term sheets, managing burn,
              preparing for due diligence. We're not here to give you generic templates. We're here to build the
              financial foundation that helps you win.
            </p>

            <div className="pt-6">
              <p className="font-serif italic text-xl">Lavine Hemlani</p>
              <p className="text-background/50 text-sm mt-1">Founder & CEO</p>
            </div>
          </motion.div>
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
            className="text-center mb-16"
          >
            <h2 className="heading-lg">How We Work</h2>
            <p className="body-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Five principles that guide everything we do for founders.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-6 rounded-xl border border-border/50 hover:border-primary/30 hover:bg-muted/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="heading-sm">{value.title}</h3>
                <p className="body-sm text-muted-foreground mt-3">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="section-padding bg-muted/30">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="heading-lg mb-8">Our Mission</h2>
            <p className="heading-md text-muted-foreground leading-relaxed">
              To give every ambitious founder access to the same financial firepower that helped unicorns become
              unicorns —<span className="text-foreground font-medium"> without the enterprise price tag</span>.
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 inline-flex items-center gap-2 text-primary hover:gap-3 transition-all cursor-pointer"
            >
              <span className="font-medium">See our services</span>
              <ArrowRight className="w-4 h-4" />
            </motion.div>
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
            <h2 className="heading-lg">The Team</h2>
            <p className="body-lg text-muted-foreground mt-4 max-w-2xl">
              Operators, strategists, and finance experts who've been in the trenches.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="group"
              >
                <div className="aspect-square bg-muted rounded-xl overflow-hidden mb-4 relative">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-muted-foreground/10">
                      <span className="font-serif text-4xl text-muted-foreground/40">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                  )}
                </div>
                <h3 className="font-medium">{member.name}</h3>
                <p className="body-sm text-muted-foreground">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Board */}
      <section className="section-padding bg-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="heading-lg">Board & Advisors</h2>
            <p className="body-lg text-muted-foreground mt-4">
              Backed by leaders from top investment banks and venture firms.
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
                <div className="aspect-square bg-background rounded-xl overflow-hidden mb-4 border border-border/50">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="font-serif text-2xl text-muted-foreground/50">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                  )}
                </div>
                <h3 className="font-medium body-sm">{member.name}</h3>
                <p className="text-xs text-muted-foreground">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}
