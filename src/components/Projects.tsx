import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Trophy, Rocket, BarChart3, ShieldCheck, HeartPulse } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    type: "Web Application",
    timeline: "PGDM / MBA",
    title: "PrepLyt",
    description:
      "A gamified interview and Group Discussion preparation platform facilitating real-time video discussions and expert feedback.",
    tags: ["React", "Vite", "Supabase", "UI/UX Rebranding"],
    icon: ExternalLink,
    accent: "primary",
    link: "https://preplyt.vercel.app/",
  },
  {
    type: "Cybersecurity & ML",
    timeline: "B.Tech / Engineering",
    title: "Web App Intrusion Prevention System",
    description:
      "Intelligent system employing Machine Learning to analyze and detect cyber-attacks (XSS, SSTI, LFI, Command Injection). Built an API for developers.",
    tags: ["Python", "FastAPI", "React", "Machine Learning"],
    icon: ShieldCheck,
    accent: "accent",
  },
  {
    type: "Financial Analytics",
    timeline: "PGDM / MBA",
    title: "Financial Reporting Analysis",
    description:
      "In-depth ratio analysis of Mankind Pharma versus 5 key competitors. Calculated 25+ financial metrics to provide a data-driven perspective.",
    tags: ["Financial Ratios", "Corporate Finance", "Data Analysis"],
    icon: BarChart3,
    accent: "primary",
  },
  {
    type: "Mental Wellness Platform",
    timeline: "PGDM / MBA",
    title: "Aatman (SIH Project)",
    description:
      "A mental wellness and productivity platform for students. Secured 3rd rank among 80 teams at the internal Smart India Hackathon.",
    tags: ["Productivity", "Wellness", "Hackathon"],
    icon: HeartPulse,
    accent: "accent",
  },
];

const achievements = [
  { title: "1st Place — Imperium Case Competition", org: "IIM Indore", icon: Trophy },
  { title: "3rd Place — Smart India Hackathon (Internal)", org: "Welingkar", icon: Trophy },
  { title: "Finalist — ACBSP Regional Final", org: "India/Vietnam ", icon: Trophy },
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
            Engineering precision. Business strategy. Here is what I have built.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {projects.map((project, i) => {
            const CardContent = (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                className="glass-card p-6 group cursor-pointer transition-all duration-300 relative overflow-hidden h-full flex flex-col"
              >
                {/* Timeline Indicator */}
                <div className="absolute top-0 right-0 bg-secondary/50 px-3 py-1 rounded-bl-lg border-b border-l border-white/5">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-muted-foreground uppercase">
                    {project.timeline}
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-4 mt-2">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${project.accent === "primary" ? "bg-primary/10" : "bg-accent/10"
                    }`}>
                    <project.icon className={`h-4 w-4 ${project.accent === "primary" ? "text-primary" : "text-accent"
                      }`} />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                    {project.type}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-3 group-hover:text-primary transition-colors flex items-center gap-2">
                  {project.title}
                  {project.link && <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-secondary/80 text-secondary-foreground font-mono text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            );

            // Wrap in an anchor tag if a link exists
            return project.link ? (
              <a key={project.title} href={project.link} target="_blank" rel="noopener noreferrer" className="block outline-none">
                {CardContent}
              </a>
            ) : (
              CardContent
            );
          })}
        </div>

        {/* Achievement Cards */}
        <div className="grid sm:grid-cols-2 gap-6 mt-16">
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