import { motion } from "framer-motion";
import { terminalLines } from "../data/portfolio";

export default function TerminalCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
      className="w-full max-w-[340px] rounded-xl border border-[var(--color-border)]/70 bg-[var(--color-surface)]/90 shadow-lg shadow-black/30 overflow-hidden"
    >
      <div className="flex items-center gap-1.5 px-3.5 py-2 border-b border-[var(--color-border)]/60 bg-[var(--color-surface-2)]/80">
        <span className="w-2 h-2 rounded-full bg-[#5f6270]" />
        <span className="w-2 h-2 rounded-full bg-[#5f6270]" />
        <span className="w-2 h-2 rounded-full bg-[#5f6270]" />
        <span className="ml-2 font-[var(--font-mono)] text-[11px] text-[var(--color-muted)]">
          balakumar@dev — zsh
        </span>
      </div>

      <div className="p-3.5 font-[var(--font-mono)] text-[12px] leading-relaxed">
        {terminalLines.map((line, i) => (
          <motion.div
            key={line.prompt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.3, duration: 0.3 }}
            className="mb-2 last:mb-0"
          >
            <p>
              <span className="text-[var(--color-teal)]">➜ </span>
              <span className="text-[var(--color-accent)]">~ </span>
              <span className="text-[var(--color-text)]">{line.prompt}</span>
            </p>
            <p className="text-[var(--color-muted)] pl-3.5">{line.output}</p>
          </motion.div>
        ))}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ delay: 1.5, duration: 1, repeat: Infinity }}
          className="inline-block w-[6px] h-[12px] bg-[var(--color-accent)] align-middle ml-3.5"
          aria-hidden="true"
        />
      </div>
    </motion.div>
  );
}

