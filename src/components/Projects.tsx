import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Trophy, Rocket } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    type: "project",
    title: "VachanAI Institutional Suite",
    description:
      "A B2B SaaS platform making digital libraries accessible to visually impaired students. Intelligent document parsing, audio synthesis, and institutional dashboards.",
    tags: ["React", "Python", "Flask", "PostgreSQL", "SaaS"],
    icon: Rocket,
    accent: "primary",
  },
  {
    type: "research",
    title: "Marketing Research Initiative",
    description:
      "Consumer preference study: influencer-owned vs corporate brands in the Indian market. Survey analytics, statistical modeling, and actionable insights.",
    tags: ["Market Research", "Consumer Behavior", "Statistical Analysis"],
    icon: ExternalLink,
    accent: "accent",
  },
];

const achievements = [
  { title: "1st Place — Imperium Case Competition", org: "IIM Indore", icon: Trophy },
  { title: "3rd Place — Smart India Hackathon (Internal)", org: "Welingkar", icon: Trophy },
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
          <p className="text-accent font-mono text-sm tracking-[0.3em] uppercase mb-3">// tracklist</p>
          <h2 className="section-heading mb-4">
            Projects &amp; <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-muted-foreground text-sm font-mono mb-12">
            Every project is a track. Every win is a drop.
          </p>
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
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                  project.accent === "primary" ? "bg-primary/10" : "bg-accent/10"
                }`}>
                  <project.icon className={`h-4 w-4 ${
                    project.accent === "primary" ? "text-primary" : "text-accent"
                  }`} />
                </div>
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                  {project.type}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="bg-secondary/80 text-secondary-foreground font-mono text-xs">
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
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <ach.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-foreground text-sm">{ach.title}</h4>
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
