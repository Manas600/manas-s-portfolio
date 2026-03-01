import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, BarChart3, Brain } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Computer Engineering",
    description: "Strong foundation in software development, system design, and full-stack engineering.",
  },
  {
    icon: BarChart3,
    title: "Business Analytics",
    description: "PGDM specializing in research & analytics—bridging data with strategic decision-making.",
  },
  {
    icon: Brain,
    title: "Data-Driven Thinking",
    description: "Passionate about macroeconomics, business statistics, and turning insights into impact.",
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
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-3">About Me</p>
          <h2 className="section-heading mb-8">
            Where <span className="gradient-text">Technology</span> Meets Strategy
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-muted-foreground text-lg leading-relaxed max-w-3xl mb-16"
        >
          With a background in Computer Engineering and a current pursuit of a PGDM in Research &amp; Business Analytics,
          I sit at the intersection of technology and business strategy. I'm driven by a passion for data-driven
          decision-making, leveraging analytical precision to solve complex business problems—from macroeconomic
          modeling to consumer behavior research.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
              className="glass-card p-6 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-mono font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
