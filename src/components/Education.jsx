import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education, leadership } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28">
      <div className="container-page grid lg:grid-cols-[1.3fr_1fr] gap-14">
        <div>
          <SectionHeading path="~/education" title="Education" />

          <div className="relative">
            <div
              className="absolute left-[15px] top-2 bottom-2 w-px bg-[var(--color-border)]"
              aria-hidden="true"
            />
            <ol className="space-y-8">
              {education.map((item, i) => (
                <motion.li
                  key={item.degree}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="relative pl-10"
                >
                  <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]">
                    <GraduationCap size={14} className="text-[var(--color-accent)]" />
                  </span>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-medium text-[var(--color-text)]">{item.degree}</h3>
                    <span className="font-[var(--font-mono)] text-xs text-[var(--color-muted)]">
                      {item.duration}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">{item.institution}</p>
                  <p className="mt-1 text-sm text-[var(--color-accent-soft)]">{item.detail}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>

        {leadership.length > 0 && (
          <div>
            <SectionHeading path="~/leadership" title="Leadership & Volunteering" />
            {leadership.map((item) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45 }}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
              >
                <h3 className="font-medium text-[var(--color-text)]">{item.role}</h3>
                <ul className="mt-3 space-y-1.5">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="text-sm text-[var(--color-muted)] leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-[var(--color-border)]"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
