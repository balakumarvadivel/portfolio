import { motion } from "framer-motion";
import { skills, softSkills } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 bg-[var(--color-surface)]/40">
      <div className="container-page">
        <SectionHeading
          path="~/skills"
          title="Technical toolkit"
          description="Organized the way I actually use them — from interface to database to the AI layer on top."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
            >
              <h3 className="font-[var(--font-mono)] text-xs uppercase tracking-wide text-[var(--color-teal)]">
                {group.category}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface-2)] px-2.5 py-1 text-sm text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="mt-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
        >
          <h3 className="font-[var(--font-mono)] text-xs uppercase tracking-wide text-[var(--color-teal)]">
            Working style
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {softSkills.map((item) => (
              <span
                key={item}
                className="rounded-md bg-[var(--color-surface-2)] px-2.5 py-1 text-sm text-[var(--color-muted)]"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
