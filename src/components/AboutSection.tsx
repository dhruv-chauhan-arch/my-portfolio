import { motion } from "framer-motion";
import { Briefcase, GraduationCap, MapPin, Calendar, Award } from "lucide-react";
import SectionHeading from "./SectionHeading";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="01 — About"
          title="About Me"
          subtitle="Results-driven engineer passionate about building things that matter."
        />

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            className="space-y-5"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed">
              Full-Stack Software Engineer with 4+ years of expertise building scalable web applications.
              Proven track record of achieving{" "}
              <span className="text-primary font-semibold">35% system performance gains</span>,{" "}
              <span className="text-primary font-semibold">90+ Lighthouse scores</span>, sub-second API
              response times, and automating{" "}
              <span className="text-primary font-semibold">40% of business workflows</span>.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Experienced in frontend architecture, state management, cloud infrastructure, and mentoring
              junior developers. Currently working at Growexx Pvt Ltd.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {[
                { icon: MapPin, text: "Ahmedabad, India" },
                { icon: Briefcase, text: "Growexx Pvt Ltd" },
                { icon: Award, text: "4+ Years Experience" },
              ].map((item, i) => (
                <motion.div
                  key={item.text}
                  className="flex items-center gap-2 text-sm text-muted-foreground px-3 py-1.5 rounded-lg glass"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  <item.icon size={14} className="text-primary" />
                  {item.text}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Timeline cards */}
          <div className="space-y-4">
            {[
              {
                icon: Briefcase,
                title: "Software Engineer (Full Stack)",
                org: "Growexx Pvt Ltd",
                period: "Jan 2022 – Present",
                points: [
                  "Built modern full-stack apps with React.js, Next.js & TypeScript",
                  "Achieved 35% system performance improvement via DynamoDB & Redis",
                  "Mentored 3 junior developers & drove Agile/Scrum processes",
                ],
              },
              {
                icon: GraduationCap,
                title: "B.E. in Computer Science & Engineering",
                org: "The Maharaja Sayajirao University of Baroda",
                period: "2022 · CGPA: 8.67/10.0",
                points: [],
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                className="p-5 rounded-xl glass-hover gradient-border group"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                whileHover={{ x: 5 }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <card.icon size={18} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm">{card.title}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <p className="text-xs text-muted-foreground">{card.org}</p>
                      <span className="text-primary/40">·</span>
                      <span className="flex items-center gap-1 text-xs text-primary/70 font-mono">
                        <Calendar size={10} />
                        {card.period}
                      </span>
                    </div>
                  </div>
                </div>
                {card.points.length > 0 && (
                  <ul className="space-y-1.5 text-xs text-muted-foreground ml-11">
                    {card.points.map((point, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;