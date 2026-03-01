import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Trophy, Rocket } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    type: "project",
    title: "VachanAI Institutional Suite",
    description:
      "A B2B SaaS platform designed to make digital libraries accessible to visually impaired students. Features intelligent document parsing, audio synthesis, and institutional dashboards.",
    tags: ["React", "Python", "Flask", "PostgreSQL", "SaaS"],
    icon: Rocket,
  },
  {
    type: "project",
    title: "Marketing Research Initiative",
    description:
      "An in-depth study on consumer preferences between influencer-owned brands versus corporate brands in the Indian market, leveraging survey analytics and statistical modeling.",
    tags: ["Market Research", "Consumer Behavior", "Statistical Analysis"],
    icon: ExternalLink,
  },
];

const achievements = [
  {
    title: "1st Place — Imperium Case Competition",
    org: "IIM Indore",
    icon: Trophy,
  },
  {
    title: "3rd Place — Smart India Hackathon (Internal)",
    org: "Welingkar",
    icon: Trophy,
  },
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container max-w-5xl px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-3">Work</p>
          <h2 className="section-heading mb-12">
            Achievements &amp; <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              className="glass-card p-6 group cursor-pointer transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                  <project.icon className="h-4 w-4 text-primary" />
                </div>
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                  {project.type}
                </span>
              </div>
              <h3 className="font-mono font-bold text-lg text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="bg-secondary/80 text-secondary-foreground font-mono text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievement Cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {achievements.map((ach, i) => (
            <motion.div
              key={ach.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
              className="neon-border rounded-xl p-5 flex items-start gap-4 transition-all duration-300 hover:bg-card/40"
            >
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <ach.icon className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h4 className="font-mono font-semibold text-foreground text-sm">{ach.title}</h4>
                <p className="text-muted-foreground text-xs mt-1">{ach.org}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
