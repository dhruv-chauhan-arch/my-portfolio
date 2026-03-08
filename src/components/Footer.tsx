import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative py-10 px-4 border-t border-border/50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.p
          className="font-mono text-xs text-muted-foreground flex items-center gap-1"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          © {new Date().getFullYear()} Dhruv Chauhan · Built with{" "}
          <Heart size={10} className="text-primary fill-primary" /> React & TailwindCSS
        </motion.p>
        <div className="flex items-center gap-3">
          {[
            { icon: Github, href: "https://github.com/dhruv-chauhan-arch" },
            { icon: Linkedin, href: "https://linkedin.com/in/dhruv-chauhan" },
            { icon: Mail, href: "mailto:dhruvchauhanaa@gmail.com" },
          ].map((social) => (
            <motion.a
              key={social.href}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all"
              whileHover={{ y: -2 }}
            >
              <social.icon size={15} />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;