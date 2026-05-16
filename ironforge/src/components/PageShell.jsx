import { motion } from "framer-motion";

export function PageShell({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4 }}
      className="pt-24"
    >
      {children}
    </motion.main>
  );
}

export function SectionTitle({ eyebrow, title, sub }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mb-12"
    >
      {eyebrow && <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3">{eyebrow}</span>}
      <h2 className="text-4xl md:text-5xl font-bold leading-tight">{title}</h2>
      {sub && <p className="mt-4 text-lg text-muted-foreground">{sub}</p>}
    </motion.div>
  );
}
