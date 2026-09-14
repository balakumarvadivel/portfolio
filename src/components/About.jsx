import { motion } from "framer-motion";
import { GraduationCap, Sparkles, Compass, Users } from "lucide-react";
import { profile, education, leadership, languages } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const cards = [
  {
    icon: GraduationCap,
    label: "Education",
    value: education[0].degree,
    detail: `${education[0].institution.split(",")[0]} · ${education[0].duration}`,
  },
  {
    icon: Sparkles,
    label: "What I'm building",
    value: "Full-stack products & Agentic AI",
    detail: "REST APIs, dashboards, and autonomous agents",
  },
  {
    icon: Compass,
    label: "Career direction",
    value: "Software / Full-Stack / AI Engineer",
    detail: "Targeting SDE, backend, and AI-focused roles",
  },
  {
    icon: Users,
    label: "Beyond code",
    value: leadership[0]?.role ?? "Campus involvement",
    detail: "Community service & event coordination",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          path="~/about"
          title="A builder who ships, not just studies"
          description={profile.summary}
        />

        <div className="grid sm:grid-cols-2 gap-4">
          {cards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5 hover:border-[var(--color-accent)]/40 transition-colors"
            >
              <card.icon size={18} className="text-[var(--color-accent)]" />
              <p className="mt-3 label-path text-[var(--color-muted)]">{card.label}</p>
              <p className="mt-1 font-medium text-[var(--color-text)]">{card.value}</p>
              <p className="mt-1 text-sm text-[var(--color-muted)]">{card.detail}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: 0.28 }}
          className="mt-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          <span className="label-path text-[var(--color-muted)]">Languages</span>
          {languages.map((lang) => (
            <span key={lang.name} className="text-sm text-[var(--color-text)]">
              {lang.name}{" "}
              <span className="text-[var(--color-muted)]">({lang.level})</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
