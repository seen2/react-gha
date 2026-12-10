# Portfolio Customization Guide

The site is a reusable portfolio template, but the current profile, contact details, links, metrics, and projects are fictional examples. Replace them with accurate information about the person whose portfolio this is before publishing.

## 1. Update the profile and page copy

Start in [`src/data/portfolio.ts`](src/data/portfolio.ts). This file supplies most text and links to the page components.

- `name`, `monogram`, and `role`: use the person's preferred name, initials, and professional title.
- `email`: replace `hello@example.com` with an address they monitor. The header and contact link use this value.
- `hero.eyebrow`, `hero.headline`, and `hero.introduction`: replace the demo label and write a short, specific introduction in the person's voice.
- `about.eyebrow`, `about.heading`, and `about.paragraphs`: add a brief, factual bio and approach to work.
- `highlights`: replace the sample counts with verifiable achievements. Remove a metric if it cannot be supported; do not imply sample numbers are real.
- `skills`: list skills the person actually uses, grouped in a way that reflects their work.
- `contact`: replace the call-to-action copy and remove the sample-content note once all destinations are real.
- `socialLinks`: use the person's actual profile URLs. Remove services they do not use; do not leave the generic platform homepages in place.

Navigation links in `navigation` must point to existing section IDs (`#home`, `#about`, `#skills`, `#projects`, `#contact`). If you rename an ID, update both its section in `src/components/` and its navigation entry.

The hero also has a few presentation labels in [`src/components/HeroSection.tsx`](src/components/HeroSection.tsx): `digital maker`, `Sample profile image`, the `01 / 05` caption, and the `AM` stamp. Change or remove these to fit the person. The header's `Portfolio template` label is in [`src/components/SiteHeader.tsx`](src/components/SiteHeader.tsx); the sample footer label is in [`src/components/ContactSection.tsx`](src/components/ContactSection.tsx).

## 2. Replace the portrait and project images

Add image files under `public/images/`. Update the corresponding image paths and alt text in `src/data/portfolio.ts`:

- `hero.image` and `hero.imageAlt` for the portrait.
- Each project's `image` and `imageAlt` for its thumbnail.

The favicon uses the same portrait path independently. Either replace `public/images/demo-portrait.jpg` while keeping its filename, or update the `<image href>` in [`public/profile-favicon.svg`](public/profile-favicon.svg) to the new path. Keep the favicon image square or check its crop in a browser.

Write useful alt text that describes the meaningful subject of each image. Use an empty alt only for purely decorative images. Use photos and project screenshots the person owns or has permission to publish, and remove confidential client information from screenshots.

## 3. Replace page metadata and template language

Update [`index.html`](index.html):

- Set `<title>` to the person's name and role.
- Rewrite the description for the actual portfolio.
- Keep `theme-color` aligned with the page's visual theme if you change the palette.

Search the project for remaining demo/template/sample wording before release. In particular, review the hero eyebrow, the About copy, the contact note, the footer label, and the header label mentioned above. The sample project names and descriptions are in `src/data/portfolio.ts`.

## 4. Check before publishing

1. Confirm all bio details, metrics, project descriptions, email addresses, and social links are accurate and approved for public use.
2. Verify every navigation link lands on a section and every project image loads with its intended crop.
3. Check the portrait and favicon at desktop and mobile sizes, then check keyboard navigation and visible focus.
4. Run `npm test`, `npm run lint`, and `npm run build`.

The contact action currently opens an email link; this template does not submit a contact form or send messages through a backend.