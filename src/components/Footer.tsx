import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Github, Linkedin, Mail, Send, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import Equalizer from "@/components/Equalizer";

// 👇 INSERT YOUR ACTUAL LINKS HERE 👇
const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/manas-hardikar-206aba37a/" },
  { icon: Github, label: "GitHub", href: "https://github.com/Manas600" },
  { icon: Mail, label: "Email", href: "mailto:hmanas991@gmail.com" },
];

const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! I'll get back to you soon.");
    setName("");
    setEmail("");
    setMessage("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="relative py-24 md:py-32 border-t border-white/5 overflow-hidden bg-background">
      {/* Ambient Floor Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[300px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container max-w-5xl px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <div>
            <p className="text-primary font-mono text-sm tracking-[0.3em] uppercase mb-3">// contact</p>
            <h2 className="section-heading text-5xl">
              Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fbbf24] to-primary">Jam</span>
            </h2>
          </div>
          <Equalizer barCount={4} className="h-10 opacity-70 hidden sm:flex ml-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          {/* Glassmorphism Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5 p-8 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-xl shadow-2xl"
          >
            <div className="relative group">
              <Input
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="bg-black/20 border-white/10 focus:border-primary/50 text-foreground placeholder:text-muted-foreground/50 h-12 rounded-xl transition-all font-sans"
              />
            </div>
            <div className="relative group">
              <Input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-black/20 border-white/10 focus:border-primary/50 text-foreground placeholder:text-muted-foreground/50 h-12 rounded-xl transition-all font-sans"
              />
            </div>
            <div className="relative group">
              <Textarea
                placeholder="Your Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={4}
                className="bg-black/20 border-white/10 focus:border-primary/50 text-foreground placeholder:text-muted-foreground/50 rounded-xl transition-all font-sans resize-none"
              />
            </div>
            <Button
              type="submit"
              className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-mono text-sm tracking-wide rounded-xl shadow-[0_0_20px_hsl(var(--primary)/0.3)] hover:shadow-[0_0_30px_hsl(var(--primary)/0.5)] transition-all hover:-translate-y-1"
            >
              <Send className="mr-2 h-4 w-4" />
              Send Message
            </Button>
          </motion.form>

          {/* Connect Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col justify-between py-4"
          >
            <div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-4">Hit the right notes.</h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-md">
                Whether it's a project collab, a research opportunity, or just talking music, strategy, and data—I'm all ears.
              </p>

              <div className="flex gap-4">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="group relative w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-300 border border-white/10 hover:border-primary/50 hover:bg-primary/10 hover:-translate-y-2 hover:shadow-[0_10px_20px_rgba(var(--primary),0.2)] outline-none"
                  >
                    <s.icon className="h-6 w-6 transition-transform group-hover:scale-110" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-16 flex items-end justify-between border-t border-white/10 pt-8">
              <p className="text-muted-foreground/40 text-xs font-mono uppercase tracking-wider">
                © {new Date().getFullYear()} Manas Hardikar. <br /> Beats, bytes, and everything in between.
              </p>

              <button
                onClick={scrollToTop}
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 border border-white/10 transition-all hover:-translate-y-1 outline-none"
                aria-label="Scroll to top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;