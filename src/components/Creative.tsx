import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Music, Gamepad2, Drum, Trophy as CricketIcon } from "lucide-react";

const interests = [
  {
    icon: Drum,
    title: "Drumming",
    description:
      "10 years behind the kit—from college band gigs to late-night jam sessions. Rhythm is how I think.",
    accent: "primary",
  },
  {
    icon: Music,
    title: "Music Production",
    description:
      "Crafting beats and soundscapes in FL Studio. From lo-fi to electronic, music is my creative outlet.",
    accent: "accent",
  },
  {
    icon: Gamepad2,
    title: "Gaming",
    description:
      "Strategy and action games sharpen my tactical thinking. Every session is a new puzzle to solve.",
    accent: "primary",
  },
  {
    icon: CricketIcon,
    title: "Cricket & Sports",
    description:
      "An active player and avid fan—cricket teaches teamwork, patience, and split-second decisions.",
    accent: "accent",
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
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-3">Off-Duty</p>
          <h2 className="section-heading mb-12">
            The <span className="gradient-text">Creative</span> Side
          </h2>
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
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${
                  item.accent === "primary" ? "bg-primary/10" : "bg-accent/10"
                }`}
              >
                <item.icon
                  className={`h-5 w-5 ${
                    item.accent === "primary" ? "text-primary" : "text-accent"
                  }`}
                />
              </div>
              <h3 className="font-mono font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Creative;
