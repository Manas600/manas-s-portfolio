import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import Equalizer from "@/components/Equalizer";

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/" },
  { icon: Github, label: "GitHub", href: "https://github.com/" },
  { icon: Mail, label: "Email", href: "mailto:manas@example.com" },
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

  return (
    <footer id="contact" className="py-24 md:py-32 border-t border-border/50">
      <div className="container max-w-5xl px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <div>
            <p className="text-primary font-mono text-sm tracking-[0.3em] uppercase mb-3">// contact</p>
            <h2 className="section-heading">
              Let's <span className="gradient-text">Jam</span>
            </h2>
          </div>
          <Equalizer barCount={4} className="h-8 opacity-50 hidden sm:flex" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <Input
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="bg-secondary/50 border-border/50 focus:border-primary/50 font-sans"
            />
            <Input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-secondary/50 border-border/50 focus:border-primary/50 font-sans"
            />
            <Textarea
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={4}
              className="bg-secondary/50 border-border/50 focus:border-primary/50 font-sans resize-none"
            />
            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono text-sm tracking-wide shadow-[0_0_20px_hsl(var(--gold)/0.2)]"
            >
              <Send className="mr-2 h-4 w-4" />
              Send Message
            </Button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col justify-between"
          >
            <div>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Whether it's a project collab, a research opportunity, or just talking music and data—I'm all ears.
                Let's build something that hits the right notes.
              </p>
              <div className="flex gap-4">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-11 h-11 rounded-lg bg-secondary/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 border border-border/50"
                  >
                    <s.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
            <p className="text-muted-foreground/40 text-xs font-mono mt-12">
              © {new Date().getFullYear()} Manas Hardikar. Beats, bytes, and everything in between.
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
