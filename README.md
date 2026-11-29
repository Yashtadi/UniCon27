# UniCon 2027 — MUNSoc PESU-ECC Official Website

The official web platform for **UniCon 2027** (United Conference 2027, February 6–7, 2027) and **MUNSoc PESU-ECC** (PES University, Electronic City Campus, Bengaluru).

Built as a fast, Git-driven static/SSR Next.js 15 application with zero backend infrastructure — registration uses external Razorpay Payment Pages configured centrally in [`data/config.ts`](data/config.ts), and articles live as Markdown files in [`content/posts/`](content/posts/).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (`App Router`) + React 19 |
| Language | TypeScript (`strict: true`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`, `@theme inline` tokens) |
| Animations | Framer Motion 12 (`MotionConfig reducedMotion="user"`) |
| Icons | Lucide React |
| Package Manager | `pnpm` (v10) |
| Fonts | `Baginda` / `Cormorant Garamond` (display), `Silk Serif` / `Sabon` / `DM Sans` (body), `DM Mono` (metadata) |

---

## Project Structure

```text
UniCon27/
├── app/
│   ├── about/page.tsx               # About MUNSoc, Celtic Triskele, Interactive Team & Contact
│   ├── fonts/                       # Local .woff2/.ttf font files (Baginda, Silk Serif / Sabon)
│   ├── hall-of-fame/page.tsx        # Conference awards & trophy archive
│   ├── posts/
│   │   ├── page.tsx                 # Filterable Geopolitical Briefings catalog
│   │   └── [slug]/page.tsx          # Static Markdown article reader
│   ├── globals.css                  # Design tokens (#636B33 green, #F4E5C4 cream, typography, utilities)
│   ├── layout.tsx                   # Root layout, Google Fonts, MotionProvider, Curtain, Navbar, Footer
│   └── page.tsx                     # UniCon 2027 Landing Page (/)
├── components/
│   ├── about/TeamSection.tsx        # Interactive year toggle (Presidents, Core, Club Members)
│   ├── hall-of-fame/                # Trophy room client filters & stats
│   ├── layout/                      # Floating glass Navbar & textured Footer
│   ├── motion/                      # DiplomaticEntrance curtain, ScrollProgressBar, StaggeredHeadline, 3D crest tilt
│   ├── posts/                       # Category-filterable briefings grid
│   └── unicon/                      # Landing page sections (Hero, Overview, Committees, Secretariat, Attire, Resources, Registration, Venue)
├── content/
│   └── posts/*.md                   # Git-driven geopolitical blog posts (YAML frontmatter + Markdown)
├── data/
│   ├── awards.ts                    # Hall of Fame conference records
│   ├── committees.ts                # 6 UniCon committees & SVG emblem paths
│   ├── config.ts                    # Central config: dates, venue, socials, Drive links, Razorpay URLs
│   ├── secretariat.ts               # Conference Secretariat roles
│   └── team.ts                      # MUNSoc roster across academic years
├── docs/
│   ├── CONTENT_GUIDE.md             # Non-coder guide to updating posts, rosters, links & assets
│   └── DESIGN_SPEC.md               # Visual system, delegate insights & architecture decisions
├── lib/
│   ├── posts.ts                     # Zero-dependency Node fs Markdown & frontmatter parser
│   └── utils.ts                     # clsx + tailwind-merge cn() helper
├── public/
│   ├── docs/                        # Conference PDFs (equity policy, etc.)
│   └── images/
│       ├── committees/              # Recolored #F4E5C4 SVGs (AIPPM, CCC, DISEC, UNHRC, UNODC, UNSC)
│       ├── logos/                   # UniCon.svg, unicon-wordmark.png, MUNSoc-ECC.svg, MUNsoc.svg
│       ├── team/                    # Member headshots (.webp)
│       └── venue/                   # Campus/hall photos (.webp)
└── .github/
    ├── pull_request_template.md     # Standard PR checklist
    └── workflows/ci.yml             # Automated TypeScript + production build check on PRs
```

---

## Local Setup (First-Time Contributors)

### 1. Prerequisites
- **Node.js** `v20+` (or `v22+`) — [nodejs.org](https://nodejs.org/)
- **Git** — [git-scm.com](https://git-scm.com/)
- **pnpm** (`v10.x`) — **Do not use `npm` or `yarn`** (the repo enforces a single lockfile: `pnpm-lock.yaml`).
  Enable `pnpm` cleanly on Windows/macOS/Linux:
  ```powershell
  corepack enable
  corepack prepare pnpm@latest --activate
  ```
  *(Alternative if Corepack isn't available: `npm install -g pnpm`)*

### 2. Clone & Install
```powershell
git clone https://github.com/Yashtadi/UniCon27.git
cd UniCon27
pnpm install
```

### 3. Run the Development Server
```powershell
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Test Responsiveness on Your Phone
1. Ensure your PC and phone are on the same Wi-Fi (or connect your laptop to your phone's hotspot if campus Wi-Fi blocks local connections).
2. Run:
   ```powershell
   pnpm next dev -H 0.0.0.0
   ```
3. Open the **Network** URL printed in your terminal (`http://192.168.x.x:3000`) on your phone.

### 5. Pre-PR Verification Commands
Always run **both** before opening a Pull Request:
```powershell
# 1. Type-check all TypeScript files
pnpm exec tsc --noEmit

# 2. Test full Next.js production build (stop `pnpm dev` first so .next doesn't lock!)
pnpm build
```

---

## Design Skills & Workflow Used

During the `redesign/v3` architectural & visual system build, this codebase was guided by curated open-source frontend & motion agent skills (kept locally inside `.agents/skills/`, which is gitignored for repository cleanliness):

- **`design-taste-frontend` (`Leonxlnx/taste-skill`):** Anti-template editorial hierarchy, equal section framing, restrained micro-interactions, real content/SVG integration, and removing generic UI badges/ghost buttons.
- **Curated Skills from `MengTo/Skills`:**
  - `glass-dark-ui` — Frosted-glass floating navigation bar with specular top edge.
  - `beautiful-shadows` — Layered neutral shadow elevation across cards.
  - `neoclassical-ledger-ui` — Warm cream paper canvas, hairline editorial ledger dividers (`Attire & Itinerary`), and `.tactile-grain` olive-forest texture.
  - `container-lines` — Structural edge guide rails (`HeroSection`).
  - `animation-systems` & `scroll-progress-timeline` — Expo-out cubic-bezier easing (`[0.16, 1, 0.3, 1]`), compositor-driven top scroll rail, and `MotionConfig reducedMotion="user"`.
  - `masked-reveal` & `staggered-word-reveal` — Accessible overflow-masked section heading reveals.
  - `cinematic-scroll-storytelling` — Synchronized opening Diplomatic Curtain Sweep handing off cleanly into the Hero.
- **`algorithmic-art` (`anthropics/skills`):** Informed the continuous SVG Bézier wave motion along the Hero's left/right golden rails (adapted smoothly without heavy canvas clutter).

### Want the Same Skills Locally?
Because `.agents/` and `GEMINI.md` are excluded in `.gitignore`, new teammates won't have them cloned automatically. If you use Antigravity/Claude/Cursor with skills, install `taste-skill` and the relevant skills from `MengTo/Skills` into `.agents/skills/<skill-name>/SKILL.md` (already gitignored).

---

## Security & Collaboration Notes

- **Security Headers:** Configured in [`next.config.ts`](next.config.ts) (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Strict-Transport-Security`).
- **Git Hygiene:** Reference screenshots (`old_website_ss/`, `new_website_reference_design/`), `.env*`, keys (`*.pem`, `*.key`), `node_modules/`, `.next/`, `.agents/`, and `GEMINI.md` are all excluded via [`.gitignore`](.gitignore).
- **Static Public Rule:** Everything inside `public/` is publicly downloadable once deployed. Never place unpublished background guides or private sheets in `public/` ahead of announcement.

---

## Contributing & Team Docs

- Read **[`CONTRIBUTING.md`](CONTRIBUTING.md)** for the full branch, sync, commit, and Pull Request workflow.
- Read **[`docs/CONTENT_GUIDE.md`](docs/CONTENT_GUIDE.md)** to update dates, links, team rosters, awards, or blog posts without touching UI code.
- Read **[`docs/DESIGN_SPEC.md`](docs/DESIGN_SPEC.md)** for brand hex codes, delegate conversion priorities, and visual rules.
