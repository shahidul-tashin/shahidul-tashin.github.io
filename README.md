# Md Shahidul Islam — Academic Personal Website

A classic minimal academic personal site built with **React**, **React Router**, **Tailwind CSS**, and **DaisyUI**, tailored for prospective PhD applicants.

## Features
- **Classic Minimal Academic Design**: Clean white background, scholarly serif typography (`Source Serif 4` + `Noto Serif Bengali`), and classic academic navy blue (`#1B365D`) accents.
- **Light & Dark Mode ("White / Black Mood")**: Instant DaisyUI theme toggle persisted in `localStorage`.
- **English & Bangla Mode (`EN / বাংলা`)**: Full bilingual content switch across all pages, persisted in `localStorage`.
- **Easy Manual Editing**: Almost all text, links, news, publications, and CV entries live in a single file: `src/data/siteData.js`.
- **6 Academic Pages via React Router**: About (Homepage), Research, Publications (with filters & BibTeX copy), Teaching & Outreach, Printable CV, and Contact.

## Quick Customization Guide

1. **Add Your Headshot**:
   Place a square headshot photo at `public/profile.jpg`. (Until then, an academic monogram placeholder is shown automatically.)
2. **Add Your Downloadable CV PDF**:
   Place your CV PDF at `public/cv.pdf` to power the **Download PDF** button on the CV page.
3. **Update Profile Links & Content**:
   Open `src/data/siteData.js` and edit:
   - `siteConfig.socialLinks` (Google Scholar, GitHub, LinkedIn, ORCID, ResearchGate, Email)
   - `siteContent.en` (English text) and `siteContent.bn` (Bangla text)
4. **Adjust Theme Colors**:
   Edit the custom DaisyUI themes `academic-light` and `academic-dark` in `src/index.css`.

## Local Development

```bash
npm install
npm run dev
```

## Build & Deploy to GitHub Pages (`shahidul-tashin.github.io`)

```bash
npm run build
```

Upload or deploy the generated `dist/` folder to your `shahidul-tashin.github.io` repository (via GitHub Actions or `gh-pages`).
