import { motion } from "framer-motion";

interface SectionHeadingProps {
  tag: string;
  title: string;
  subtitle?: string;
}

const SectionHeading = ({ tag, title, subtitle }: SectionHeadingProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-12"
    >
      <motion.span
        className="font-mono text-xs text-primary/70 tracking-widest uppercase mb-3 block"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        {tag}
      </motion.span>
      <h2 className="font-mono text-3xl md:text-4xl font-bold mb-3">
        {title.split(" ").map((word, i) => (
          <span key={i}>
            {i === 0 ? <span className="text-gradient">{word}</span> : ` ${word}`}
          </span>
        ))}
      </h2>
      <motion.div
        className="w-20 h-1 bg-gradient-to-r from-primary to-ember rounded-full"
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.6 }}
      />
      {subtitle && (
        <p className="text-muted-foreground mt-4 max-w-lg">{subtitle}</p>
      )}
    </motion.div>
  );
};

export default SectionHeading;