import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { certifications } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading path="~/certifications" title="Certifications" />

        <div className="grid sm:grid-cols-2 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 2) * 0.08 }}
              className="flex items-start gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 hover:border-[var(--color-accent)]/40 transition-colors"
            >
              <BadgeCheck size={18} className="mt-0.5 shrink-0 text-[var(--color-accent)]" />
              <div>
                <p className="font-medium text-[var(--color-text)] text-sm leading-snug">
                  {cert.name}
                </p>
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  {cert.issuer}
                  {cert.score ? ` · Score: ${cert.score}` : ""}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
