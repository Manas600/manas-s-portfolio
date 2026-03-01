import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, BarChart3, Brain } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";

const highlights = [
  {
    icon: Code2,
    title: "Engineering",
    description: "Full-stack development with React, Python, Flask & PostgreSQL—building products that matter.",
    color: "primary",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "PGDM specializing in research & analytics—finding the signal in the noise.",
    color: "accent",
  },
  {
    icon: Brain,
    title: "Strategy",
    description: "Macroeconomics, business statistics, and turning complex data into clear action.",
    color: "primary",
  },
];

const stats = [
  { value: 10, suffix: "+", label: "Years of Drumming" },
  { value: 2, suffix: "", label: "Case Competition Wins" },
  { value: 3, suffix: "+", label: "Major Projects" },
  { value: 1, suffix: "st", label: "Place — IIM Indore" },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container max-w-5xl px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm tracking-[0.3em] uppercase mb-3">// about</p>
          <h2 className="section-heading mb-8">
            Where <span className="gradient-text-gold">Rhythm</span> Meets{" "}
            <span className="gradient-text-cyan">Reason</span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-muted-foreground text-lg leading-relaxed max-w-3xl mb-16"
        >
          Like a great composition, great analytics requires timing, pattern recognition, and knowing when to
          improvise. With a Computer Engineering background and a PGDM in Research &amp; Business Analytics,
          I bring the discipline of a musician and the precision of a data analyst to every challenge—finding
          the beat in the data and the story in the numbers.
        </motion.p>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="text-center"
            >
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              <p className="text-muted-foreground text-xs font-mono mt-2 tracking-wide uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Highlight Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
              className={`glass-card p-6 transition-all duration-300`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${
                item.color === "primary" ? "bg-primary/10" : "bg-accent/10"
              }`}>
                <item.icon className={`h-5 w-5 ${item.color === "primary" ? "text-primary" : "text-accent"}`} />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
