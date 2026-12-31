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
- Warm European non-profit hybrid palette (inspired by EEF, Eurochild, and European Schoolnet) via CSS variables:
  - Light (default): bg `#F6F3EE`, surface `#FFFFFF`, text `#18222B`, accent `#1E5466`, hero `#1B4B5C`, warm `#D4653E`, gold `#F2C14E`, sage `#2E6F5C`, border `#E0D9CE`.
  - Dark: bg `#10151A`, surface `#182028`, text `#F3F1EC`, accent `#7CC0D3`, hero `#173E4C`, warm `#E57F58`, gold `#F4C860`, sage `#6BB39B`, border `#252E38`.
- Logo usage: warm gold mark inside hero card; monochrome (`currentColor`) in header/footer.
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

Refactor Safe Haven in Rowan-Brook/safehaven.org (using existing repository files as the baseline; do NOT regress unrelated sections or established visual/content constraints).

First, read CONTEXT.md if present and list all modified files and key decisions at the end.

1. System-driven theme (no manual toggle):
   - Remove the manual light/dark theme toggle
   - Drive light (#F6F3EE) and dark (#12161A) via system preference
   - Remove any localStorage theme persistence

2. Navigation & "three-stripes" menu upgrade:
   - Turn the navigation into real multi-section / drawer navigation with keyboard and backdrop closing
   - Organize navigation into clear sections:
     - About & Mission
     - The 6+2 Program (curriculum, cohorts of 10-15, housing/meals/training)
     - How it works (concept stack)
     - Consortium & Collaboration
     - FAQ (#faq)
     - Governance & Legal (direct links to legal pages)
   - On desktop, show top-level links cleanly

3. Hero & human-first tone:
   - Status kicker: non-profit educational initiative
   - Human-focused headline: "Practical skills, stable ground, and a fair start."
   - Concise 2-3 line subtitle explaining the 6+2 model
   - Lighter CTAs: "Explore 6+2 Program" and "Collaborate"
   - Contacts & links: LinkedIn, fixed crisp Instagram icon, Email: mailto:safehaven.nco@gmail.com, Footer portfolio credit: https://rowan-brook... (keep exact existing portfolio URL from repo)
   - English-only copy; zero meta-text, zero UI tutorials, zero instructional filler (no "click here", no "interactive deck", no "watch our video" labels)

4. Concept Deck (auto-cycling tilted stack):
   - Heading above the stack: "How it works"
   - Replace Quizlet-style flip mechanics and Prev/Next / Front/Back controls with an auto-cycling fanned stack
   - Base tilt: -5deg (not -15deg)
   - Keep rear cards visible behind the active card with progressive offset, slight darkening, and soft blur so cards never pop in from nowhere or disappear into a void
   - Card layout: bold title near the upper corner + concise 2-3 line explanation of what it is and why it matters
   - Animation: tactile "pick-up & inspect" motion (no hands/cursors) — front card gently lifts (scale ~1.035, slight upward lift, straightening slightly from -5deg to -2deg, elevated shadow), glides smoothly off to the side, and returns to the back of the stack while rear cards advance without z-index jumps or text bleed-through
   - Auto-cycle pauses on hover, focus, or touch-hold
   - Only ONE short pause hint beneath the stack: "Hover or hold to pause"

5. Editorial human illustrations (EEF / Eurochild aesthetic):
   - Use warm, textured gouache-style editorial illustrations (`assets/hero-learners-illo.jpg`, `assets/consortium-peers.jpg`) — NO realistic AI photos and NO primitive hand-coded SVG characters
   - Hero: circular cream medallion showcasing the collaborating learners illustration inside the deep-teal rounded hero card
   - Program section: three Eurochild/EUN-inspired graphic color-block phase cards with pill tags and soft paper-cut motifs
   - Directly above "Consortium & Collaboration": cohesive peer conversation illustration in a rounded frame
   - Remove the standalone walking character at the bottom before the footer so the page closes cleanly with a rounded teal CTA banner

6. FAQ section:
   - Add a restrained FAQ section (#faq) using native <details> / <summary> accordions with concise, grounded answers aligned with the 6+2 model (10-15 cohort size, housing/meals/training, capped income-verified ISA separated from educational support, governance/consortium)

7. Technical guardrails:
   - Preserve modular paths (header/, body/, legal/ or equivalent repository layout)
   - Respect prefers-reduced-motion
   - Verify no leftover instructional strings or broken SVG/icon references remain, and output a concise diff summary


