# Aditya Raj: Portfolio

Single-page portfolio built with React 19, Vite, Motion and styled-components.

## Requirements

- Node.js 24 (see `.nvmrc`; Vite needs at least 20.19 / 22.12)

## Scripts

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Start the dev server on http://localhost:3000 |
| `npm run build`   | Production build into `build/`                 |
| `npm run preview` | Serve the production build locally             |

## Structure

- `src/data/profile.js`: **all content** (profile, hero code card, about facts, stats, experience, education, projects, skills, writing, certifications). Edit this to update the site.
- `src/components`: one component per section (`Nav`, `Hero`, `About`, `Experience`, `Education`, `Projects`, `Skills`, `Writing`, `Contact`), shared primitives in `ui.jsx`, design tokens in `Themes.js`
- `src/assets`: photo and résumé PDF (replace `Aditya_Resume.pdf` to update the download)
