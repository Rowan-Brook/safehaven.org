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
   - High-craft flat-geometric SVG editorial scenes with clothing, proportions, shadows, and natural posture; avoid repetitive "everyone holding a document/tablet" poses
   - Do NOT place background figures directly behind Hero headline/body text
   - Hero: solo seated learner at a desk/chair
   - Program section edge: solo character with headphones/bag
   - Directly above "Consortium & Collaboration": two conversing peers (speech bubbles, no folders/tablets)
   - Remove the standalone walking character at the bottom before the footer so the page closes cleanly

6. FAQ section:
   - Add a restrained FAQ section (#faq) using native <details> / <summary> accordions with concise, grounded answers aligned with the 6+2 model (10-15 cohort size, housing/meals/training, capped income-verified ISA separated from educational support, governance/consortium)

7. Technical guardrails:
   - Preserve modular paths (header/, body/, legal/ or equivalent repository layout)
   - Respect prefers-reduced-motion
   - Verify no leftover instructional strings or broken SVG/icon references remain, and output a concise diff summary
