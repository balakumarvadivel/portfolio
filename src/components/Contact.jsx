import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Code2, Send, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const contactLinks = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: GithubIcon, label: "github.com/balakumarvadivel", href: profile.links.github },
  { icon: LinkedinIcon, label: "linkedin.com/in/balakumarv123", href: profile.links.linkedin },
  { icon: Code2, label: "leetcode.com/balakumar_vadivel", href: profile.links.leetcode },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  return (
    <section id="contact" className="py-20 md:py-28 bg-[var(--color-surface)]/40">
      <div className="container-page grid lg:grid-cols-[0.9fr_1.1fr] gap-14">
        <div>
          <SectionHeading
            path="~/contact"
            title="Let's build something"
            description="Open to internships, full-stack roles, and interesting AI projects. Reach out directly or use the form."
          />

          <ul className="space-y-3">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                >
                  <link.icon size={16} className="shrink-0 text-[var(--color-accent)]" />
                  <span className="truncate">{link.label}</span>
                </a>
              </li>
            ))}
            <li className="px-4 pt-1 text-sm text-[var(--color-muted)]">
              {profile.phone} · {profile.location}
            </li>
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8"
        >
          {submitted ? (
            <div className="flex flex-col items-center justify-center h-full min-h-[280px] text-center">
              <CheckCircle2 size={32} className="text-[var(--color-teal)]" />
              <p className="mt-4 font-[var(--font-display)] text-xl text-[var(--color-text)]">
                Message ready to send
              </p>
              <p className="mt-2 text-sm text-[var(--color-muted)] max-w-xs">
                This form is a UI demo — email {profile.email} directly and I'll get back to
                you.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-[var(--font-mono)] text-[var(--color-muted)] mb-1.5"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)] transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-[var(--font-mono)] text-[var(--color-muted)] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)] transition-colors"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-[var(--font-mono)] text-[var(--color-muted)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-md border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)] transition-colors"
                  placeholder="Tell me about the opportunity or project..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[#14161b] hover:bg-[var(--color-accent-soft)] transition-colors"
              >
                Send Message
                <Send size={15} />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
