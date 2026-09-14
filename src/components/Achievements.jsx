import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { achievements } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 md:py-28 bg-[var(--color-surface)]/40">
      <div className="container-page">
        <SectionHeading
          path="~/achievements"
          title="Hackathons & competitions"
          description="Podium finishes from putting these skills under a clock."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((item, i) => (
            <motion.div
              key={item.context}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-center"
            >
              <Trophy size={20} className="mx-auto text-[var(--color-accent)]" />
              <p className="mt-3 font-[var(--font-display)] text-2xl font-medium text-[var(--color-text)]">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-[var(--color-muted)] leading-snug">
                {item.context}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
