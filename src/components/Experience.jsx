import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          path="~/experience"
          title="Where I've worked"
          description="Internships and programs that turned coursework into shipped, real-world systems."
        />

        <div className="relative">
          <div
            className="absolute left-[15px] top-2 bottom-2 w-px bg-[var(--color-border)]"
            aria-hidden="true"
          />

          <ol className="space-y-10">
            {experience.map((job, i) => (
              <motion.li
                key={job.org}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="relative pl-10"
              >
                <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]">
                  <Briefcase size={14} className="text-[var(--color-accent)]" />
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-[var(--font-display)] text-xl font-medium text-[var(--color-text)]">
                    {job.role} — {job.org}
                  </h3>
                  <span className="font-[var(--font-mono)] text-xs text-[var(--color-muted)]">
                    {job.duration}
                  </span>
                </div>

                {job.project && (
                  <p className="mt-1 text-sm italic text-[var(--color-muted)]">
                    Project: {job.project}
                  </p>
                )}

                <ul className="mt-3 space-y-1.5">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="text-sm text-[var(--color-muted)] leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-[var(--color-border)]"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-[var(--color-surface-2)] px-2 py-0.5 font-[var(--font-mono)] text-[11px] text-[var(--color-teal)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
