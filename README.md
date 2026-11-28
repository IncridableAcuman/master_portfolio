# Izzatbek Abdusharipov — Developer & IT Mentor Portfolio

> **“Write clean code. Build real things. Ship fast.”**

Personal dark-editorial portfolio website built for **Izzatbek Abdusharipov** (`IncridableAcuman`) — Full-Stack Software Engineer & IT Mentor — featuring bilingual (**UZ / EN**) support, interactive project case studies, and structured IT mentorship tracks.

- **GitHub:** [github.com/IncridableAcuman](https://github.com/IncridableAcuman)
- **LinkedIn:** [linkedin.com/in/izzatbek-abdusharipov](https://www.linkedin.com/in/izzatbek-abdusharipov/)

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React + custom SVG brand icons
- **Fonts:** Plus Jakarta Sans & JetBrains Mono

---

## Key Features

- **Dark Editorial Design:** `#141414` obsidian base paired with `#F25C19` burnt-orange accents, numbered sections (`01.`–`05.`), and subtle watermark typography.
- **Bilingual Switcher (`UZ` / `EN`):** Instant language switching across all sections, navigation items, mentorship curricula, and inquiry topics.
- **Services & Key Metrics:** Interactive 3-card services highlight (*Backend & API Architecture*, *Full-Stack Web Apps*, *IT Mentoring & Code Review*) and an overview metrics bar.
- **Filterable Projects & Case Study Modal:** Filter repositories across `All`, `Backend`, `Full-Stack`, and `Frontend`, with a modal detailing architecture highlights, stack badges, and direct GitHub links.
- **IT Mentoring Tracks:** Interactive selector covering *Java & Spring Boot Backend Mastery*, *React, TypeScript & Full-Stack Integration*, and *Code Review & Tech Interview Prep* with direct handoff to the contact form.
- **Experience & Technical Arsenal:** Career timeline, education background, and categorized backend, frontend, and DevOps technologies.

---

## Project Structure

```text
masterportfolio/
├── public/
│   └── images/
│       ├── me.png
│       ├── project-commerce.jpg
│       ├── project-mentoring.jpg
│       └── project-security.jpg
├── src/
│   ├── components/
│   │   ├── AboutAndStackSection.tsx
│   │   ├── BrandIcons.tsx
│   │   ├── ContactAndFooter.tsx
│   │   ├── HeroSection.tsx
│   │   ├── MentoringSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SectionHeader.tsx
│   │   └── ServicesAndStats.tsx
│   ├── data/
│   │   └── portfolioData.ts
│   ├── types/
│   │   └── portfolio.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- **Node.js** (v20+ recommended)
- **npm**

### Installation & Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite local development server with HMR |
| `npm run build` | Type-check (`tsc -b`) and build production bundle into `dist/` |
| `npm run lint` | Run ESLint across the codebase |
| `npm run preview` | Preview the production build locally |

---

## Customization

All portfolio copy (Uzbek & English), projects, mentoring tracks, timeline entries, and tech stack items are centralized in [`src/data/portfolioData.ts`](./src/data/portfolioData.ts), making updates straightforward without touching UI components.
