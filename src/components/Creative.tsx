import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Music, Gamepad2, Film, Trophy } from "lucide-react";

const hobbies = [
  {
    id: "drumming",
    title: "Rhythm & Live Performance",
    subtitle: "10+ Years · Octavium Band",
    description: "Over a decade behind the kit and managing a 21-piece college band. Playing live and competing in Battle of the Bands taught me collaboration, rapid improvisation, and reading the room—skills that translate directly to business leadership.",
    icon: Music,
    colSpan: "md:col-span-2",
    color: "primary",
    bgGradient: "from-primary/20 via-primary/5 to-transparent",
  },
  {
    id: "gaming",
    title: "Strategy Gaming",
    subtitle: "Action & Choice-Based",
    description: "Whether running deep campaigns or action-heavy scenarios on my rig, gaming sharpens my real-time problem solving and resource management under pressure.",
    icon: Gamepad2,
    colSpan: "md:col-span-1",
    color: "accent",
    bgGradient: "from-accent/20 via-accent/5 to-transparent",
  },
  {
    id: "movies",
    title: "Cinema & Culture",
    subtitle: "Storytelling & Nostalgia",
    description: "A deep appreciation for the film industry. I analyze how cinema weaves nostalgia into storytelling, which heavily influences my perspective on consumer connection.",
    icon: Film,
    colSpan: "md:col-span-1",
    color: "accent",
    bgGradient: "from-accent/20 via-accent/5 to-transparent",
  },
  {
    id: "cricket",
    title: "Cricket",
    subtitle: "Pitch & Strategy",
    description: "A passionate follower of the game. Beyond the entertainment, I view it as a real-time masterclass in momentum shifts, tactical positioning, and executing long-term strategy.",
    icon: Trophy,
    colSpan: "md:col-span-2",
    color: "primary",
    bgGradient: "from-primary/20 via-primary/5 to-transparent",
  },
];

const Creative = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="creative" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container max-w-5xl px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#fbbf24] font-mono text-sm tracking-[0.3em] uppercase mb-3">// off-duty</p>
          <h2 className="section-heading mb-4">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fbbf24] to-primary drop-shadow-sm">Creative</span> Side
          </h2>
          <p className="text-muted-foreground text-sm font-mono mb-12">
            When the spreadsheets close, the speakers open.
          </p>
        </motion.div>

        {/* Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {hobbies.map((hobby, i) => (
            <motion.div
              key={hobby.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-8 transition-all duration-500 hover:shadow-2xl hover:border-white/10 ${hobby.colSpan}`}
            >
              {/* Dynamic Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${hobby.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-background border border-border shadow-sm group-hover:scale-110 transition-transform duration-500`}>
                    <hobby.icon className={`h-6 w-6 ${hobby.color === "primary" ? "text-primary" : "text-accent"}`} />
                  </div>
                  
                  {/* Small decorative element (like an equalizer or a pulse) */}
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {[1, 2, 3].map((bar) => (
                      <div 
                        key={bar} 
                        className={`w-1 rounded-full ${hobby.color === "primary" ? "bg-primary" : "bg-accent"} animate-pulse`} 
                        style={{ height: `${Math.random() * 16 + 8}px`, animationDelay: `${bar * 0.15}s` }} 
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-auto">
                  <h3 className="font-display font-bold text-2xl text-foreground mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/70 transition-all">
                    {hobby.title}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4">
                    {hobby.subtitle}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed group-hover:text-white/80 transition-colors duration-300">
                    {hobby.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Creative;