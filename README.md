# Aditya Raj — Portfolio

Personal portfolio built with React 19, Vite, React Router, Motion, styled-components and tsParticles.

## Requirements

- Node.js 24 (see `.nvmrc`; Vite needs at least 20.19 / 22.12)

## Scripts

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Start the dev server on http://localhost:3000 |
| `npm run build`   | Production build into `build/`                 |
| `npm run preview` | Serve the production build locally             |

## Structure

- `src/components` — pages (Main, About, Skills, Work, Blog) and shared SVGs/theme
- `src/subComponents` — small shared UI pieces (logo, social icons, sound bar, particles…)
- `src/data` — blog and project content
- `src/config/particles.js` — tsParticles options for the light/dark backgrounds
