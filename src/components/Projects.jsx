import { motion } from "framer-motion";
import { Users, Calendar, FolderGit2 } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { projects } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28 bg-[var(--color-surface)]/40">
      <div className="container-page">
        <SectionHeading
          path="~/projects"
          title="Things I've built"
          description="From heritage-tech to AI-driven operations tools — projects that went from idea to working software."
        />

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, scale: 0.97, y: 14 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 2) * 0.1 }}
              className="group rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden hover:border-[var(--color-accent)]/50 transition-colors"
            >
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[var(--color-border)] bg-[var(--color-surface-2)]">
                <FolderGit2 size={14} className="text-[var(--color-accent)]" />
                <span className="font-[var(--font-mono)] text-xs text-[var(--color-muted)] truncate">
                  {project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-[var(--font-display)] text-xl font-medium text-[var(--color-text)]">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--color-accent-soft)]">{project.role}</p>

                <p className="mt-3 text-sm text-[var(--color-muted)] leading-relaxed">
                  {project.description}
                </p>

                <ul className="mt-3 space-y-1.5">
                  {project.points.map((point) => (
                    <li
                      key={point}
                      className="text-sm text-[var(--color-muted)] leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-[var(--color-border)]"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-[var(--color-surface-2)] px-2 py-0.5 font-[var(--font-mono)] text-[11px] text-[var(--color-teal)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--color-border)]">
                  <div className="flex items-center gap-4 text-xs text-[var(--color-muted)]">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={13} />
                      {project.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users size={13} />
                      {project.team}
                    </span>
                  </div>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                    >
                      <GithubIcon size={13} />
                      Code
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
