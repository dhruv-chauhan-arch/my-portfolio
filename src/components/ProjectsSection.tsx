import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

const projects = [
  {
    title: "Community Management Platform",
    link: "https://app.vaalee.com",
    description:
      "Built React.js, Next.js, and TailwindCSS app for 50+ organizations with Redux state management, Google OAuth 2.0, and role-based access control. Achieved 40% reduction in load time via code-splitting and lazy loading.",
    tech: ["React.js", "Next.js", "TypeScript", "Redux", "TailwindCSS", "Node.js", "AWS", "Redis", "Firebase"],
    highlights: ["50+ orgs", "40% faster load", "Real-time search"],
    color: "from-primary/10 to-ember/5",
  },
  {
    title: "Integrated Manufacturing & Supply Chain",
    link: "https://network.amni.ai",
    description:
      "Engineered Next.js (SSR) full-stack app with TRPC type-safe APIs, Stripe payments, and responsive UI. Achieved 99.9% reliability via AWS SQS async processing and SST serverless auto-scaling.",
    tech: ["Next.js", "React.js", "TypeScript", "TRPC", "TailwindCSS", "PostgreSQL", "Prisma", "Stripe", "AWS", "SST"],
    highlights: ["99.9% uptime", "Stripe payments", "B2B marketplace"],
    color: "from-ember/10 to-primary/5",
  },
  {
    title: "Storycraft – AI-Powered Agile PM Tool",
    link: "https://github.com/dhruv-chauhan-arch",
    github: "https://github.com/dhruv-chauhan-arch",
    description:
      "Used Prompt Engineering with OpenAI GPT-4 API to automate user story generation, acceptance criteria, and edge cases — reducing story creation time by 40% with JIRA API sync.",
    tech: ["React.js", "TypeScript", "Redux", "Node.js", "MongoDB", "OpenAI GPT-4", "JIRA API", "TailwindCSS"],
    highlights: ["GPT-4 powered", "40% faster stories", "JIRA integration"],
    color: "from-primary/10 to-primary/5",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="03 — Work"
          title="Featured Projects"
          subtitle="Real-world applications I've built and shipped."
        />

        <div className="space-y-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <motion.div
                className="group relative p-6 md:p-8 rounded-2xl glass-hover gradient-border overflow-hidden"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.3 }}
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-lg md:text-xl font-bold font-mono group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        <motion.div
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                          whileHover={{ rotate: 45 }}
                        >
                          <ArrowUpRight size={16} className="text-primary" />
                        </motion.div>
                      </div>
                      <div className="flex items-center gap-3">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary text-xs font-mono flex items-center gap-1 hover:underline"
                        >
                          <ExternalLink size={11} /> Live
                        </a>
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground text-xs font-mono flex items-center gap-1 hover:text-primary transition-colors"
                          >
                            <Github size={11} /> Source
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2 flex-wrap">
                      {project.highlights.map((h) => (
                        <span
                          key={h}
                          className="px-3 py-1 text-[10px] rounded-full bg-primary/10 text-primary font-mono border border-primary/20 font-semibold"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-[10px] rounded-md border border-border bg-secondary/50 text-secondary-foreground font-mono hover:border-primary/30 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;