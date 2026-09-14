# Balakumar V — Portfolio

A premium, modern personal portfolio built from Balakumar V's resume: Software
Engineer / Full-Stack Developer / Backend Developer / AI Engineer.

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4
- Framer Motion (animations)
- Lucide React (icons) + two small custom brand-icon components for GitHub/LinkedIn

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── TerminalCard.jsx      (hero's developer-themed visual)
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Experience.jsx
│   ├── Projects.jsx
│   ├── Certifications.jsx
│   ├── Achievements.jsx
│   ├── Education.jsx         (includes Leadership & Volunteering)
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── SectionHeading.jsx    (reusable section label + title)
│   └── BrandIcons.jsx        (GitHub / LinkedIn SVG icons)
├── data/
│   └── portfolio.js          (single source of truth — all resume content)
├── App.jsx
├── main.jsx
└── index.css                 (Tailwind + design tokens)
```

All resume content lives in `src/data/portfolio.js`. To update any text —
experience, projects, skills, links — edit that file only; no need to touch
components.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally

```bash
npm run dev
```

Visit the URL Vite prints (usually `http://localhost:5173`).

### 3. Build for production

```bash
npm run build
```

Output goes to `dist/`. Preview the production build with:

```bash
npm run preview
```

## Notes

- The **Download Resume** button links to `public/Balakumar_V_Resume.pdf`.
  Replace this file with an updated resume any time — the filename is
  referenced in `src/data/portfolio.js` under `profile.resumeFile`.
- The contact form is UI-only (no backend). Submitting it shows a
  confirmation state and points visitors to the email address directly.
- Respects `prefers-reduced-motion` for all animations.
