# UniCon 2027 — Design & Architecture Specification

This document locks in our brand tokens, asset structure, target-audience priorities, and engineering rules so every iteration stays cohesive across teammates and branches.

---

## 1. Brand Identity & Design Tokens

### Color Palette
- **Primary Olive/Moss Green:** `#636B33`
- **Hero Forest Gradient (Approved):** `radial-gradient(ellipse at top, #5B7248 0%, #3B4D30 55%, #2E3D26 100%)` (or blended with `#636B33` accents)
- **Primary Cream:** `#F4E5C4`
- **Supporting Surfaces & Ink:** Warm cream variants (`#F6F0E2`, `#EAE0C8`) for readable cards/canvas, deep forest/charcoal (`#1E231B`, `#2E3D26`) for body text on cream, and gold (`#C9A84C` / `#DFBF67`) strictly for dark-background highlights/borders (never small text on light cream).

### Typography
- **Heading / Display Font:** `Baginda` *(local font file to be added to `app/fonts/` and loaded via `next/font/local`; `Cormorant Garamond` is the temporary fallback)*
- **Body Font:** `Silk Serif` or `Sabon` *(local font file to be added to `app/fonts/`; `DM Sans` is the temporary fallback)*
- **Mono / Metadata Labels:** `DM Mono` (dates, committee codes, badges)

---

## 2. Local Asset & Security Structure

All static assets follow this layout:

```text
UniCon27/
├── app/
│   ├── fonts/                 # Custom .woff2 / .ttf font files (next/font/local)
│   └── globals.css            # Single source of truth for CSS variables & @theme inline
└── public/
    ├── images/
    │   ├── logos/             # unicon-wordmark.png, munsoc-crest.svg
    │   ├── committees/        # Committee emblems (ccc, unsc, unodc, unhrc, disec, aippm)
    │   ├── team/              # Team headshots (.webp)
    │   └── venue/             # Campus & hall photos (.webp)
    └── docs/                  # delegate-manual.pdf, equity-policy.pdf
```

### Security & Performance Rules
1. **Everything in `public/` is public:** Never place unreleased background guides, draft allotment lists, or private files in `public/` ahead of launch.
2. **SVG Hygiene:** Only commit SVGs exported from trusted internal design files (never unverified external SVGs).
3. **Image Optimization:** Prefer `.svg` for logos/emblems and compressed `.webp` (< 300 KB) for photos, rendered with `next/image` and stripped EXIF metadata.

---

## 3. Target Audience & Conversion Strategy (Bengaluru MUN Circuit)

**Primary Audience:** Collegiate & high-school MUN delegates + Faculty advisors / institutional delegation heads (10–30 delegates) comparing UniCon (Feb 6–7, 2027) against competing conferences on the same weekend.

### What Must Be Visible in the First 30 Seconds
1. **Unmistakable Conference Identity:** Custom `UniCon` wordmark (`unicon-wordmark.png`) + `2027` + prominent **February 6th & 7th, 2027** framing + live countdown + direct **Register** / **Explore Committees** CTAs.
2. **Why UniCon Over Competing Conferences:**
   - **High Cash Prize Pool & Best Delegation Trophies** highlighted early (not buried).
   - **Strong Executive Board (EB) & Chair Credibility** (dedicated EB/Chairs section — *"Releasing Soon"* until announced).
   - **6 Distinct Committees** with clear agendas, difficulty/format tags (Crisis vs GA vs Indian Parliamentary), and portfolio hints.
   - **Transparent Registration Fees** & Round 1 status (Approach 1: external Razorpay Payment Pages via `data/config.ts`).
   - **Metro Station Right Outside PESU-ECC:** Highlighted as a major Bengaluru commute advantage.

### Anti-Patterns to Avoid
- No long walls of fluff before reaching **Committees** and **Registration**.
- No laggy or heavy scroll-jacking on mobile — all MengTo/motion effects must remain 60fps, GPU-composited, and bug-free on phones.

---

## 4. Iterative Redesign Workflow

- **Branching:** Keep `main` stable; build redesign iterations on a dedicated feature branch (e.g., `redesign/v2`).
- **Skills Stack (`.agents/skills/`, gitignored):**
  - `taste-skill` (editorial proportions, typography hierarchy, layout checks)
  - `algorithmic-art` (subtle procedural/geometric diplomatic motifs if used)
  - Curated MengTo skills matching our aesthetic (`clean-minimal-beige-light-mode`, `compose-a-woodland-landing-page`, `neoclassical-ledger-ui`, `editorial-portfolio-chapters`, `beautiful-shadows`, `animation-on-scroll`, `build-awwwards-quality-sites`).
- **Build Gate:** Every iteration must pass `pnpm exec tsc --noEmit` (and `pnpm build` when dev server is stopped) with zero errors before merging.
