import { motion } from "framer-motion";

export default function SectionHeading({ path, title, description, align = "left" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`mb-10 md:mb-14 ${align === "center" ? "text-center" : ""}`}
    >
      <span className="label-path">{path}</span>
      <h2 className="mt-2 font-[var(--font-display)] text-3xl md:text-4xl font-medium text-[var(--color-text)] text-balance">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 max-w-2xl text-[var(--color-muted)] leading-relaxed ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
