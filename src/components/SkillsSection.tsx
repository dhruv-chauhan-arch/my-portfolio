import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const skillCategories = [
  {
    title: "Languages",
    icon: "{ }",
    skills: ["JavaScript", "TypeScript", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    icon: "◆",
    skills: ["React.js", "Next.js", "Redux", "Redux Toolkit", "TailwindCSS"],
  },
  {
    title: "Backend",
    icon: "▲",
    skills: ["Node.js", "Express.js", "TRPC", "Prisma", "REST APIs", "Microservices"],
  },
  {
    title: "Cloud & DevOps",
    icon: "☁",
    skills: ["AWS Lambda", "S3", "SQS", "DynamoDB", "OpenSearch", "CloudWatch", "SES", "Amplify", "Route53", "SST", "CI/CD"],
  },
  {
    title: "Databases",
    icon: "⬡",
    skills: ["PostgreSQL", "MongoDB", "Redis", "DynamoDB", "Firebase"],
  },
  {
    title: "Tools & Practices",
    icon: "⚙",
    skills: ["Webpack", "Jest", "SonarQube", "Agile/Scrum", "Code Reviews", "Prompt Engineering"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Section background decoration */}
      <div className="absolute inset-0 dot-grid opacity-30" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading
          tag="02 — Skills"
          title="Tech Stack"
          subtitle="Technologies and tools I use to bring ideas to life."
        />

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.95 },
                show: { opacity: 1, y: 0, scale: 1 },
              }}
              className="group p-6 rounded-xl glass-hover gradient-border relative overflow-hidden"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-lg text-primary">{cat.icon}</span>
                  <h3 className="font-mono text-primary text-sm font-semibold">
                    {cat.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, j) => (
                    <motion.span
                      key={skill}
                      className="px-3 py-1 text-xs rounded-full border border-border bg-secondary/50 text-secondary-foreground font-mono hover:border-primary/50 hover:text-primary transition-colors cursor-default"
                      whileHover={{ scale: 1.05 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;