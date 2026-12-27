# safehaven.org
Official web platform for Safe Haven - an international social mobility initiative and educational hub powered by an ethical Income Share Agreement model.

# Safe Haven — Project Context for Antigravity

## Overview
- Initiative: Safe Haven (conceptual & research consortium, non-profit social-educational ecosystem).
- Official contact: safehaven.nco@gmail.com (email only; no backend forms, no Telegram).
- Founder attribution: Initiated by Rowan Brook (https://rowan-brook.github.io/portfolio/).
- Hosting target: GitHub Pages (use relative paths only so it works under /<repo>/ and later on a custom domain).

## Language Strategy
- Primary site language: English only (`<html lang="en">`).
- Other languages: rely on browser/device translation; do not build a 100k-word dictionary or heavy runtime translator.
- Keep UI key-value strings minimal (header, buttons, footer labels).
- Russian/English full charters live in Google Drive (`Safe Haven Initiative RU` and `Safe Haven Initiative EN`); do not dump full charters onto the landing page.

## Architecture & Workflow
- Modular layout: `header/` (`header.html`, `header.css`, `header.js`), `body/` (`home.css`, `pages.css`, `footer.html`), `legal/` (internal HTML pages instead of raw file links).
- Legal pages to build: `legal/charter.html`, `legal/disclaimer.html`, `legal/privacy.html`, `legal/contact.html`.
- No AI-slop aesthetics: restrained editorial typography, generous spacing, no neon gradients, no nested card-inside-card clutter.

## Visual System & Branding
- European institutional palette via CSS variables:
  - Light (default): bg `#FAFAF8`, surface `#FFFFFF`, text `#1A2128`, accent `#245A6B`, border `#E3E1DB`.
  - Dark: bg `#181E26`, surface `#202833`, text `#F2F1ED`, accent `#7AB4C6`, border `#2E3946`.
- Logo usage: color/green flat mark (no 3D) in hero/manifesto; monochrome (`currentColor`) in header/footer.
- Footer links: GitHub, LinkedIn (when ready), Instagram, Email (`safehaven.nco@gmail.com`), copyright, founder link (`Rowan Brook`), legal pages.

## Copy & Compliance Rules
- Punctuation: use ` - ` instead of em-dashes in copy.
- Always state non-offer disclaimer: not a public offer, no banking/microfinance; ISA administration is external/licensed (e.g., CHANCEN eG), GDPR aware.
- Do not leave TODO placeholders or unrequested edits outside the current task.

## Official Links & Attribution
- LinkedIn (organization): https://www.linkedin.com/company/safehaven-edu/
- Instagram (organization): https://www.instagram.com/safehaven_nco/ (clean URL; source QR link had tracking params)
- Founder portfolio: https://rowan-brook.github.io/portfolio/
- Contact email: safehaven.nco@gmail.com
- GitHub organization/repo: https://github.com/Rowan-Brook
