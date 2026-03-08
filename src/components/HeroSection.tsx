import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Download, Sparkles } from "lucide-react";
import profileImg from "@/assets/dhruv-portfolio.png";
import TypewriterText from "./TypewriterText";
import AnimatedCounter from "./AnimatedCounter";

const roles = [
  "Full-Stack Engineer",
  "React & Next.js Expert",
  "Cloud Architect",
  "TypeScript Developer",
];

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center section-padding pt-28 overflow-hidden"
    >
      {/* Animated decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-3 h-3 rounded-full bg-primary/30"
          animate={{ y: [0, -20, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-40 left-20 w-2 h-2 rounded-full bg-ember/30"
          animate={{ y: [0, 15, 0], x: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-20 h-20 border border-primary/10 rounded-2xl rotate-45"
          animate={{ rotate: [45, 90, 45], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-12">
        {/* Text */}
        <motion.div
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Sparkles size={12} />
            Available for new opportunities
          </motion.div>

          <motion.p
            className="font-mono text-primary text-sm mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Hi, I'm
          </motion.p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-mono leading-tight mb-2">
            Dhruv{" "}
            <span className="text-gradient relative">
              Chauhan
              <motion.span
                className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-primary to-ember rounded-full"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1, duration: 0.8 }}
              />
            </span>
          </h1>

          <div className="h-8 md:h-10 mb-6 mt-4">
            <TypewriterText
              words={roles}
              className="text-lg md:text-xl text-muted-foreground font-mono"
            />
          </div>

          <motion.p
            className="text-base text-muted-foreground max-w-lg mb-8 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Building scalable web apps with React, Next.js, Node.js, TypeScript & AWS.
            Turning complex problems into elegant solutions.
          </motion.p>

          <motion.div
            className="flex items-center gap-3 justify-center md:justify-start mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {[
              { icon: Linkedin, href: "https://www.linkedin.com/in/dhruvchauhan128", label: "LinkedIn" },
              { icon: Github, href: "https://github.com/dhruv-chauhan-arch", label: "GitHub" },
              { icon: Mail, href: "mailto:dhruvchauhanaa@gmail.com", label: "Email" },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass-hover group"
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon size={20} className="group-hover:text-primary transition-colors" />
              </motion.a>
            ))}
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="flex items-center gap-8 justify-center md:justify-start pt-6 border-t border-border/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <AnimatedCounter end={4} suffix="+" label="Years Exp" />
            <AnimatedCounter end={35} suffix="%" label="Perf Gains" />
            <AnimatedCounter end={90} suffix="+" label="Lighthouse" />
          </motion.div>
        </motion.div>

        {/* Profile image */}
        <motion.div
          className="flex-shrink-0"
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="relative group">
            {/* Animated ring */}
            <motion.div
              className="absolute -inset-4 rounded-3xl border border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />

            <div className="relative w-52 h-52 md:w-72 md:h-72 rounded-2xl overflow-hidden gradient-border">
              <div className="w-full h-full rounded-2xl overflow-hidden glow-border">
                <img
                  src={profileImg}
                  alt="Dhruv Chauhan"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>

            {/* Badge */}
            <motion.div
              className="absolute -bottom-3 -right-3 bg-primary text-primary-foreground px-4 py-2 rounded-xl font-mono text-xs font-bold shadow-lg shadow-primary/20"
              whileHover={{ scale: 1.1 }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              4+ YOE
            </motion.div>

            {/* Status dot */}
            <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary border-2 border-background">
              <div className="w-full h-full rounded-full bg-primary animate-ping opacity-75" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="font-mono text-[10px] tracking-widest uppercase">Scroll</span>
          <ArrowDown size={14} />
        </motion.a>
      </motion.div>
    </section>
  );
};

export default HeroSection;