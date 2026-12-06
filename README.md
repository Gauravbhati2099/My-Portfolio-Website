# Portfolio V2

> A modern engineering portfolio showcasing AI systems, backend platforms, and production-oriented software projects.

![Vite](https://img.shields.io/badge/Vite-6-646CFF)
![React](https://img.shields.io/badge/React-18-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38BDF8)
![Motion](https://img.shields.io/badge/Motion-Animations-purple)
![Status](https://img.shields.io/badge/Status-Active-success)

---

## Overview

Portfolio V2 is a complete redesign of my personal website, built to showcase my work as an AI & Backend Engineer.

Rather than functioning as a traditional portfolio, the website is designed as an engineering showcase—highlighting real-world projects, system architecture, technical decisions, and software engineering practices.

The goal is to communicate not only *what* I have built, but also *how* I approach designing intelligent systems.

---

## Features

- Modern responsive interface
- Interactive engineering-focused project showcase
- AI & backend project architecture summaries
- Experience timeline
- Technical stack visualization
- Resume viewer and download
- GitHub integration
- Smooth animations with accessibility support
- Static HTML prerendering for search engine crawlability
- Optimized for desktop, tablet, and mobile

---

## Tech Stack

### Frontend

- Vite 6
- React
- TypeScript
- Tailwind CSS
- Motion

### UI

- shadcn/ui
- Lucide Icons

### Deployment

- Vercel

## Production build

Run `npm run build` to generate the static site in `dist/`. The build prerenders
the React portfolio into `dist/index.html`, so its main content is available
without client-side JavaScript; client-side React hydrates that markup for
interactive features.

---

## Project Structure

```
src/
├── app/
│   ├── App.tsx
│   └── components/
│       ├── figma/
│       └── ui/
│
├── docs/
│   └── PORTFOLIO_PRD.md
│
├── main.tsx
│
└── styles/

```

---

## Sections

- Hero
- Experience
- Featured Projects
- Technical Stack
- Resume
- Contact

Each featured project contains:

- Overview
- Problem Statement
- Solution
- Technology Stack
- Technical Highlights
- Source Code

---

## Design Goals

The portfolio follows a minimal, engineering-focused design inspired by:

- Vercel
- Linear
- Stripe
- Anthropic
- Supabase
- Raycast

Design principles include:

- Minimal interface
- Strong typography
- Large whitespace
- Subtle animations
- Engineering-first storytelling
- Accessibility
- Performance

---

## Performance Goals

- Lighthouse Performance ≥ 95
- Accessibility ≥ 100
- Best Practices ≥ 100
- SEO ≥ 100

---

## Future Roadmap

- Interactive architecture explorer
- Project case study pages
- Technical blog
- GitHub activity dashboard
- Search functionality
- Theme customization
- Analytics dashboard

---

## Local Development

```bash
git clone <repository>

cd portfolio-v2

npm install

npm run dev
```

---

## Deployment

The portfolio is deployed on **Vercel** and automatically updates on every push to the main branch.

---

## License

This project is intended as a personal portfolio and learning resource.

Please do not copy the design directly. Feel free to use the ideas and architecture as inspiration.