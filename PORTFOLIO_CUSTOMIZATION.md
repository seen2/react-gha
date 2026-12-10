# Portfolio Customization Guide

## Profile and Résumé

Update [`src/data/portfolio.ts`](src/data/portfolio.ts) to change Lokpati's name, monogram, role, email, biography, experience, education, skills, project entries, and social links. Keep role dates and project claims accurate. The MetLife project is currently labeled “Case Defination Facility (CDF)” as supplied; confirm the official spelling before publication if needed.

Experience entries include employer name and URL, title, year range, and related project names. Education includes degree, institution, and year range. Skills are grouped for display; add or remove groups there rather than editing the component.

Each project supports a repository URL, category, description, tone, and optional image plus alt text. If an image is omitted, the project component displays a neutral Next.js/TypeScript visual. Use images that represent the actual work and that are approved for publication.

## Profile and Project Images

The hero portrait is `public/images/lokpati-tiwari.jpg`; `src/data/portfolio.ts` references it for the page and [`public/profile-favicon.svg`](public/profile-favicon.svg) uses the same local image for the circular tab icon. Replace the asset while keeping its path, or update both references together. Project thumbnails are under `public/images/` and are referenced in `src/data/portfolio.ts`.

Provide meaningful alt text for informative images. The first project intentionally has no screenshot; the React logo and tree diagram are the supplied visuals for the other projects.

## Theme and Metadata

The header's System/Light/Dark control is implemented in [`src/components/SiteHeader.tsx`](src/components/SiteHeader.tsx). System is the default and follows `prefers-color-scheme`; choosing Light or Dark persists that choice in local storage (`portfolio-theme`). Theme colors live in `src/App.css` and `src/index.css`.

Update [`index.html`](index.html) when changing the title, description, favicon, or initial browser theme color.

## Verification

Check that the experience, education, email, project descriptions, and external destinations are accurate. Verify mobile layout, keyboard access, each theme, portrait/favicon, and project images. Run `npm test`, `npm run lint`, and `npm run build` before publishing.

The contact link opens the user's email client; the site does not submit a contact form or send messages through a backend.