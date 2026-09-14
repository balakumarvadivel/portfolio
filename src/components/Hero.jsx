import { motion } from "framer-motion";
import { ArrowRight, FileDown, Code2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "../data/portfolio";
import TerminalCard from "./TerminalCard";
import profileImage from "../assets/image1.jpeg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 bg-noise"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-[0.14]"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 30% 0%, var(--color-accent), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="container-page relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
        {/* Left Column: Text Content & Intro */}
        <div className="flex flex-col items-start text-left w-full overflow-visible">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="label-path inline-block pl-0.5"
          >
            ~/hello
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-3 font-[var(--font-display)] text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] font-medium leading-[1.12] text-[var(--color-text)] tracking-normal pl-0.5 break-words max-w-full"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-3 text-base sm:text-lg lg:text-xl text-[var(--color-accent-soft)] font-medium pl-0.5"
          >
            {profile.headline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-4 max-w-xl text-sm sm:text-base text-[var(--color-muted)] leading-relaxed pl-0.5"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-7 flex flex-wrap items-center gap-3 pl-0.5"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[#14161b] hover:bg-[var(--color-accent-soft)] transition-colors shadow-sm"
            >
              View My Work
              <ArrowRight size={16} />
            </a>
            <a
              href={profile.resumeFile}
              download
              className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]/60 px-5 py-2.5 text-sm font-semibold text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
            >
              <FileDown size={16} />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-7 flex items-center gap-5 pl-0.5"
          >
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href={profile.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
              className="text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              <Code2 size={20} />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Profile Photo (Primary Focal Point) + Terminal Card (Secondary) */}
        <div className="flex flex-col items-center lg:items-end gap-5 w-full mt-4 lg:mt-0">
          {/* Profile Photo Card (Primary Focal Point, Sized ~340px) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="group relative w-full max-w-[340px] rounded-2xl border border-[var(--color-border)]/80 bg-[var(--color-surface)] p-2 shadow-xl shadow-black/40 transition-colors duration-300 hover:border-[var(--color-accent)]/30"
          >
            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-[var(--color-surface-2)]">
              <img
                src={profileImage}
                alt="Balakumar V - Full Stack Developer"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1115]/75 via-transparent to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-30" />

              {/* Status Badge */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 px-3 py-1.5 rounded-lg bg-[#0f1115]/85 backdrop-blur-md border border-[var(--color-border)]/70 flex items-center justify-between text-[11px] font-[var(--font-mono)] text-[var(--color-text)] shadow-md">
                <span className="flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-teal)] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-teal)]"></span>
                  </span>
                  Open to Roles & Internships
                </span>
                <span className="text-[var(--color-accent)] font-semibold">SDE / AI</span>
              </div>
            </div>
          </motion.div>

          {/* Secondary Terminal Card */}
          <TerminalCard />
        </div>
      </div>
    </section>
  );
}


