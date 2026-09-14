import { Code2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] py-10">
      <div className="container-page flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-[var(--font-display)] text-[var(--color-text)]">
            {profile.name}
          </p>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            Full-Stack Developer & Agentic AI Builder
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={profile.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode profile"
            className="text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            <Code2 size={18} />
          </a>
        </div>

        <p className="text-xs text-[var(--color-muted)]">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
