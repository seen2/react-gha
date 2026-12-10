# Portfolio Customization Guide

The profile is now tailored to Sintu Tiwari's stated software engineering focus. The project cards are illustrative concepts, and the social links still point to generic platform homepages. Replace those with verified project details and real profile URLs before publishing.

## 1. Update the profile and page copy

Start in [`src/data/portfolio.ts`](src/data/portfolio.ts). This file supplies most text and links to the page components.

- `name`, `monogram`, and `role`: set the person's preferred name, matching initials, and professional title.
- `email`: set an address they monitor. The header and contact link use this value.
- `hero.eyebrow`, `hero.headline`, and `hero.introduction`: keep the positioning specific and in the person's voice.
- `about.eyebrow`, `about.heading`, and `about.paragraphs`: add a brief, factual bio and approach to work.
- `highlights`: use focus areas or verifiable achievements. Do not invent metrics or imply sample numbers are real.
- `skills`: list skills the person actually uses, grouped in a way that reflects their work.
- `contact`: tailor the call-to-action and availability statement to the person's goals.
- `socialLinks`: use the person's actual profile URLs. Remove services they do not use; do not leave the generic platform homepages in place.

Navigation links in `navigation` must point to existing section IDs (`#home`, `#about`, `#skills`, `#projects`, `#contact`). If you rename an ID, update both its section in `src/components/` and its navigation entry.

The hero caption is in [`src/components/HeroSection.tsx`](src/components/HeroSection.tsx), and the monogram is shared from `src/data/portfolio.ts`. The header role is also data-driven. Update any of these if the person's positioning changes.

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

Review the illustrative project descriptions and generic social-link URLs before release. Replace them with verified case studies and the person's real profile links; do not present concept examples as shipped work.

## 4. Check before publishing

1. Confirm all bio details, highlighted claims, project descriptions, email addresses, and social links are accurate and approved for public use.
2. Verify every navigation link lands on a section and every project image loads with its intended crop.
3. Check the portrait and favicon at desktop and mobile sizes, then check keyboard navigation and visible focus.
4. Run `npm test`, `npm run lint`, and `npm run build`.

The contact action currently opens an email link; this template does not submit a contact form or send messages through a backend.