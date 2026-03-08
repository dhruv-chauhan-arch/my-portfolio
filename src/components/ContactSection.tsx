import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Github, Send } from "lucide-react";
import SectionHeading from "./SectionHeading";

const contacts = [
  { icon: Mail, label: "Email", value: "dhruvchauhanaa@gmail.com", href: "mailto:dhruvchauhanaa@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91-8320186494", href: "tel:+918320186494" },
  { icon: Linkedin, label: "LinkedIn", value: "dhruv-chauhan", href: "https://linkedin.com/in/dhruv-chauhan", external: true },
  { icon: Github, label: "GitHub", value: "dhruv-chauhan-arch", href: "https://github.com/dhruv-chauhan-arch", external: true },
];

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-20" />

      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeading
          tag="04 — Contact"
          title="Get In Touch"
          subtitle="I'm currently open to new opportunities. Whether you have a question or just want to say hi, feel free to reach out!"
        />

        <motion.div
          className="grid sm:grid-cols-2 gap-4 mb-10"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {contacts.map((contact) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              target={contact.external ? "_blank" : undefined}
              rel="noopener noreferrer"
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
              className="flex items-center gap-4 p-5 rounded-2xl glass-hover gradient-border group"
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/20">
                <contact.icon size={20} />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider">
                  {contact.label}
                </p>
                <p className="text-sm font-medium group-hover:text-primary transition-colors">
                  {contact.value}
                </p>
              </div>
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          className="flex items-center gap-2 text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <MapPin size={16} className="text-primary" />
          Ahmedabad, India
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;