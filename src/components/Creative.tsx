import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Music, Gamepad2, Drum, Disc3 } from "lucide-react";
import Equalizer from "@/components/Equalizer";

const interests = [
  {
    icon: Drum,
    title: "Drumming",
    subtitle: "10 years & counting",
    description:
      "From college stages to studio sessions—rhythm is my first language. Every fill is a thesis, every beat is data.",
    accent: "primary",
    showEq: true,
  },
  {
    icon: Disc3,
    title: "Music Production",
    subtitle: "FL Studio",
    description:
      "Producing beats and soundscapes in FL Studio. Layering tracks is a lot like layering data—pattern on pattern until the picture clicks.",
    accent: "accent",
    showEq: false,
  },
  {
    icon: Gamepad2,
    title: "Gaming",
    subtitle: "Strategy & Action",
    description:
      "Strategy games are case studies in real-time. Every session sharpens my decision-making under pressure.",
    accent: "accent",
    showEq: false,
  },
  {
    icon: Music,
    title: "Live Performance",
    subtitle: "Band & Stage",
    description:
      "Playing in college bands taught me collaboration, improvisation, and reading the room—skills that transfer directly to business.",
    accent: "primary",
    showEq: true,
  },
];

const Creative = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="creative" className="py-24 md:py-32">
      <div className="container max-w-5xl px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm tracking-[0.3em] uppercase mb-3">// off-duty</p>
          <h2 className="section-heading mb-4">
            The <span className="gradient-text-gold">Creative</span> Side
          </h2>
          <p className="text-muted-foreground text-sm font-mono mb-12">
            When the spreadsheets close, the speakers open.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {interests.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
              className="glass-card p-6 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  item.accent === "primary" ? "bg-primary/10" : "bg-accent/10"
                }`}>
                  <item.icon className={`h-5 w-5 ${
                    item.accent === "primary" ? "text-primary" : "text-accent"
                  }`} />
                </div>
                {item.showEq && <Equalizer barCount={5} className="h-6 opacity-60" />}
              </div>
              <h3 className="font-display font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-xs font-mono text-muted-foreground mb-3">{item.subtitle}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Creative;
