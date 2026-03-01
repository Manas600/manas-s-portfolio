import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download, Activity, Database, Disc3, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import Equalizer from "@/components/Equalizer";
import { useEffect, useState } from "react";

const Hero = () => {
  const { scrollY } = useScroll();
  
  // Parallax transform values (moving at different speeds on scroll)
  const y1 = useTransform(scrollY, [0, 1000], [0, 300]); // Fast down
  const y2 = useTransform(scrollY, [0, 1000], [0, -200]); // Medium up
  const y3 = useTransform(scrollY, [0, 1000], [0, 150]); // Slow down
  const y4 = useTransform(scrollY, [0, 1000], [0, -350]); // Fast up

  // Subtle mouse tracking for an interactive feel
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      
      {/* --- PARALLAX BACKGROUND ELEMENTS --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] rounded-full bg-accent/10 blur-[150px] mix-blend-screen" />

        {/* Floating Abstract "Drum/Data" Elements */}
        <motion.div style={{ y: y1, x: mousePos.x * 1.5 }} className="absolute top-[15%] left-[10%] opacity-20">
          <Disc3 className="w-32 h-32 text-primary animate-spin-slow" />
        </motion.div>
        
        <motion.div style={{ y: y2, x: mousePos.x * -1 }} className="absolute top-[60%] right-[15%] opacity-10">
          <Database className="w-48 h-48 text-accent" />
        </motion.div>

        <motion.div style={{ y: y3, x: mousePos.y * 2 }} className="absolute top-[20%] right-[20%] opacity-20">
          <Activity className="w-24 h-24 text-primary/50" />
        </motion.div>

        <motion.div style={{ y: y4, x: mousePos.y * -1.5 }} className="absolute bottom-[10%] left-[20%] opacity-15">
          <Cpu className="w-36 h-36 text-accent/60" />
        </motion.div>

        {/* Abstract "Drum Rims" / Soundwaves */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-primary/5 rounded-full"
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-accent/5 rounded-full border-dashed"
        />
      </div>
      {/* ---------------------------------- */}

      {/* Main Content */}
      <div className="relative z-10 container max-w-4xl text-center px-6 mt-16">
        {/* Equalizer decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex justify-center mb-8"
        >
          <div className="p-4 rounded-full bg-background/50 backdrop-blur-md border border-white/5 shadow-2xl">
            <Equalizer barCount={7} className="h-8 opacity-80" />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-primary font-mono text-sm md:text-base tracking-[0.3em] uppercase mb-6 drop-shadow-md"
        >
          Rhythm · Data · Strategy
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-5xl sm:text-6xl md:text-8xl font-bold font-display tracking-tight mb-6 text-foreground"
        >
          Hi, I'm <br className="sm:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#fbbf24] to-accent drop-shadow-[0_0_30px_rgba(251,191,36,0.3)]">
            Manas Hardikar.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-4 leading-relaxed font-light"
        >
          Computer Engineer | PGDM in Research &amp; Business Analytics at WeSchool.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-sm md:text-base text-muted-foreground/60 font-mono max-w-xl mx-auto mb-12 uppercase tracking-widest"
        >
          Where beats meet bytes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono text-sm tracking-wide px-8 h-14 rounded-full shadow-[0_0_30px_hsl(var(--primary)/0.4)] transition-all hover:scale-105"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View My Work
            <ArrowDown className="ml-2 h-4 w-4" />
          </Button>
          
          <a
            href="/Manas_Hardikar_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center border-2 border-primary/30 text-primary hover:bg-primary/10 font-mono text-sm tracking-wide px-8 h-14 rounded-full transition-all hover:scale-105 hover:border-primary/60 outline-none backdrop-blur-sm"
          >
            <Download className="mr-2 h-4 w-4" />
            Download Resume
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-[30px] h-[50px] border-2 border-muted-foreground/30 rounded-full flex justify-center p-2">
          <motion.div 
            className="w-1.5 h-3 bg-primary rounded-full"
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;