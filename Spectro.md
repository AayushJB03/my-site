# Spectro.md — Portfolio Website Specification

## Overview

A personal portfolio website for **Aayush Bhadbhade**, a Software Engineer passionate about AI and clean code. The site will be a single-page scrolling experience built with Next.js, deployed on Netlify.

---

## Identity

| Field | Value |
|---|---|
| Name | Aayush Bhadbhade |
| Title | Software Engineer |
| Tagline | Passionate about AI & clean code |
| Email | aayushjb14@gmail.com |
| LinkedIn | linkedin.com/in/aayush-bhadbhade |
| Phone | +91 9011148276 |

---

## Sections

The site is a **single-page scroll** with the following sections in order:

1. **Hero** — Full-screen landing with name, title, tagline, and CTA buttons (View Projects, Contact Me)
2. **About** — Short personal bio, photo (optional), personality/interests snapshot
3. **Skills** — Technology stack, languages, tools (derived from resume)
4. **Projects** — Featured project cards with descriptions, tech tags, GitHub + live demo links
5. **Experience** — Work history timeline
6. **Education** — Academic background
7. **Contact** — Email link, social links (GitHub, LinkedIn), optional contact form

---

## Design System

### Aesthetic
- **Style:** Dark & Minimal
- **Layout:** Single-page scroll with sticky navigation

### Color Palette
| Token | Value | Usage |
|---|---|---|
| `--bg-primary` | `#0a0a0a` | Page background |
| `--bg-secondary` | `#111111` | Card/section backgrounds |
| `--bg-tertiary` | `#1a1a1a` | Hover states, borders |
| `--text-primary` | `#f0f0f0` | Headings, main text |
| `--text-secondary` | `#a0a0a0` | Subtext, descriptions |
| `--accent` | `#6366f1` | Indigo — CTAs, highlights, links |
| `--accent-hover` | `#818cf8` | Lighter indigo on hover |
| `--border` | `#2a2a2a` | Card borders, dividers |

### Typography
- **Font:** Inter (Google Fonts) — clean, modern, highly readable
- **Headings:** Bold, large, tracked-tight
- **Body:** 16px base, 1.6 line-height
- **Code/Tags:** `JetBrains Mono` for tech stack labels

### Spacing
- Sections: `padding: 5rem 0`
- Container max-width: `1100px`, centered
- Card gap: `1.5rem`

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | **Next.js 14** (App Router) | SSG support, great DX, Netlify-friendly |
| Styling | **Tailwind CSS** | Utility-first, fast to prototype dark themes |
| Animations | **Framer Motion** | Smooth fade-ins, scroll-triggered reveals |
| Icons | **Lucide React** | Clean, consistent icon set |
| Deployment | **Netlify** | Free tier, auto-deploy from GitHub |
| Domain | Netlify subdomain (free) | e.g. `aayushbhadbhade.netlify.app` |

---

## Animations

All animations should be **subtle and smooth** — never distracting.

- **Fade-in on scroll:** Each section animates in as the user scrolls down (`opacity: 0 → 1`, `y: 20 → 0`)
- **Staggered children:** Cards/items within a section animate in with a small delay between each
- **Hover effects:** Project cards lift slightly (`translateY(-4px)`) with a soft border glow
- **Nav indicator:** Active section highlighted in the sticky nav as user scrolls
- **No looping animations** — only trigger once on scroll enter

---

## Navigation

- **Sticky top nav** with logo/name on the left and section links on the right
- On scroll: nav gets a subtle background blur (`backdrop-filter: blur`)
- Mobile: hamburger menu collapses into a full-screen drawer
- Smooth scroll to section on link click

---

## Projects Content

### 1. Story Vision — AI Story & Image Generator
**Tags:** React 18, FastAPI, Gemini API, Stable Diffusion, Docker, GitHub Actions
- Full-stack AI content platform with React 18 frontend and async FastAPI backend
- Integrated Gemini API + Stable Diffusion for multimodal text + image generation
- RESTful API with async request handling via FastAPI and Uvicorn
- Containerized with Docker; CI/CD pipeline via GitHub Actions
- Optimized API calls for end-to-end performance

### 2. AI-Based Question Paper Generator
**Tags:** Flask, MySQL, Gemini API, PostgreSQL
- Backend system for AI-driven question paper generation using Gemini API with prompt engineering
- Multi-user authentication, row-level data access control, secure API handling
- PostgreSQL-compatible schema design with optimized MySQL queries
- Dynamic content generation with PDF export support

Each project card includes:
- Project name + short description
- Tech stack tags (pill badges)
- GitHub link (icon button)
- Live demo link (icon button, if available)

---

## Skills Content

| Category | Skills |
|---|---|
| Languages | Python 3, JavaScript / TypeScript, C++, Java |
| Frontend | React 18, Vite |
| Backend | FastAPI, Uvicorn, Pydantic v2, Flask, REST APIs, Async Python |
| Databases | PostgreSQL (Supabase), MySQL, MongoDB |
| DevOps & Cloud | Docker, GitHub Actions (CI/CD), GCP (Cloud Run, Cloud Storage, Vertex AI) |
| AI Tools | Google Gemini API (text, vision, image gen), Stable Diffusion |
| Core Concepts | DSA, OOP, DBMS, System Design |

---

## Education Content

**Vishwakarma Institute of Technology** — Pune, India
- B.Tech in Information Technology
- CGPA: 8.50
- 2023 – Present

---

## Experience Section

No formal work experience listed on resume. This section will be replaced or merged with **Achievements / Extras**:
- Solved 200+ DSA problems on LeetCode and Codeforces (arrays, graphs, DP, recursion)
- Completed Deep Learning Specialization (Coursera)
- Languages spoken: English, Marathi, Kannada, Hindi

---

## Contact Section

- Email link (`mailto:`)
- GitHub icon link
- LinkedIn icon link
- Optional: simple contact form (name, email, message) — static via Netlify Forms

---

## Deployment Plan

1. Initialize Next.js project with Tailwind CSS
2. Build and test locally
3. Push to GitHub repository
4. Connect GitHub repo to Netlify
5. Configure build settings: `next build`, publish dir `.next`
6. Enable Netlify Forms if contact form is used
7. Set site name to custom subdomain on Netlify dashboard

---

## Build Phases

| Phase | Task |
|---|---|
| 1 | Project setup: Next.js + Tailwind + Framer Motion |
| 2 | Layout: Nav + Hero section |
| 3 | About + Skills sections |
| 4 | Projects section |
| 5 | Experience + Education sections |
| 6 | Contact section + footer |
| 7 | Polish: animations, responsiveness, SEO meta |
| 8 | Deploy to Netlify |

---

## Notes

- Resume content populated from CV (May 2026)
- All commits will be atomic — one feature/section per commit
- Mobile-first responsive design throughout
- Lighthouse score target: 90+ on Performance, Accessibility, SEO
