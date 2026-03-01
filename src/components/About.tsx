import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, BarChart3, Target } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Engineering",
    institution: "KJ Somaiya College of Engineering",
    timeline: "2021 — 2025",
    description: "B.Tech in Computer Engineering with Honors in Data Science. Full-stack development with React, Python, Flask & PostgreSQL—building products that matter.",
    color: "primary",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    institution: "WeSchool, Mumbai",
    timeline: "2025 — 2027",
    description: "PGDM specializing in Research & Business Analytics—finding the signal in the noise through advanced statistical modeling and data interpretation.",
    color: "accent",
  },
  {
    icon: Target,
    title: "Marketing",
    institution: "PGDM Specialization",
    timeline: "2025 — 2027",
    description: "Specializing in consumer behavior, brand dynamics, and exploring innovative trends like nostalgia marketing.",
    color: "primary",
  },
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

        {/* Highlight Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
              className={`glass-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col`}
            >
              {/* Header: Icon & Timeline */}
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                  }`}>
                  <item.icon className={`h-5 w-5 ${item.color === "primary" ? "text-primary" : "text-accent"}`} />
                </div>
                <span className="text-[10px] font-mono tracking-wider px-2.5 py-1 rounded-full bg-secondary/50 text-muted-foreground border border-white/5 uppercase">
                  {item.timeline}
                </span>
              </div>

              {/* Titles & Institution */}
              <h3 className="font-display font-bold text-foreground text-xl mb-1">{item.title}</h3>
              <p className={`font-mono text-xs uppercase tracking-wider mb-4 ${item.color === "primary" ? "text-primary/80" : "text-accent/80"
                }`}>
                @ {item.institution}
              </p>

              {/* Divider */}
              <div className="w-full h-px bg-gradient-to-r from-border/50 to-transparent mb-4" />

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;