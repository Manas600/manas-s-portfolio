import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import Equalizer from "@/components/Equalizer";

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Off-Duty", href: "#creative" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Trigger the float effect slightly earlier for a better feel
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-4" : "py-6"
        }`}
    >
      <div
        className={`mx-auto px-6 transition-all duration-500 ${scrolled
            ? "bg-background/70 backdrop-blur-xl border border-border/50 shadow-[0_8px_32px_rgba(0,0,0,0.12)] rounded-2xl max-w-4xl"
            : "bg-transparent max-w-5xl"
          }`}
      >
        <div className="flex items-center justify-between h-14">
          {/* Logo Section */}
          <a href="#hero" className="flex items-center gap-3 group outline-none">
            <span className="font-display font-bold text-foreground text-xl tracking-tighter group-hover:text-primary transition-colors">
              MH<span className="text-primary">.</span>
            </span>
            <Equalizer barCount={3} className="h-4 opacity-60 group-hover:opacity-100 transition-opacity" />
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="relative font-mono text-sm text-muted-foreground hover:text-foreground transition-colors group py-2 outline-none"
              >
                {l.label}
                {/* Animated underline effect */}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full rounded-full"></span>
              </a>
            ))}

            {/* Resume Button */}
            <a
              href="/Manas_Hardikar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 px-4 py-2 rounded-lg font-mono text-sm transition-all duration-300 hover:shadow-[0_0_15px_rgba(var(--primary),0.3)] outline-none"
            >
              <Download className="w-4 h-4" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-foreground p-2 rounded-md hover:bg-white/5 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2 bg-background/95 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-2">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 font-mono text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-all"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="/Manas_Hardikar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 mt-2 bg-primary/10 text-primary border border-primary/20 px-4 py-3 rounded-lg font-mono text-sm transition-all hover:bg-primary/20"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;