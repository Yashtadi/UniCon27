# UniCon 2027 (Experimental Architecture) - DESIGN.md

## Phase 0 - Brief & Assumptions
- **Subject:** UniCon 2027 (United Conference, February 6 and 7, 2027), flagship collegiate and high-school Model United Nations conference hosted by MUNSoc PESU-ECC at PES University Electronic City Campus, Bengaluru (society founded 2019, motto *Ad Astra per Aspera*).
- **Audience:** Bengaluru and national circuit delegates evaluating competing weekend conferences, institutional delegation heads (10 to 30 delegates across 6 committees), faculty advisors, and prospective club members.
- **Job:** Orient visitors within 3 seconds (who, when, where, stakes), demonstrate legitimacy through an unmistakable 3D spatial focal experience, simplify inspection of all 6 committees and past awards, and convert directly into Individual or Delegation registration.
- **Provided Brand Assets:** `UniCon.svg` crest, `unicon-wordmark.png`, `MUNSoc-ECC.svg`, and 6 committee vector marks (`AIPPM.svg`, `CCC.svg`, `DISEC.svg`, `UNHRC.svg`, `UNODC.svg`, `UNSC.svg`).
- **Explicit Assumptions:** Razorpay Payment Page URLs (`delegateUrl`, `delegationUrl`), Google Drive background guide folder URL (`backgroundGuidesUrl`), and individual Secretariat/Team officer names remain configurable placeholders inside `data/` until launch release.

---

## Phase 1 - Concept Selection & Card

Three distinct concepts evaluated:
1. **The Convening Floor & 12.86N Meridian (Selected):** A live multilateral assembly framed around MUNSoc's three-ring Celtic Triskele heritage and Bengaluru coordinates (`12.8614N, 77.6647E` outside PESU ECC Metro). A real-time 3D geodesic meridian globe and triple orbital Triskele rings rotate continuously in WebGL, responding to pointer parallax and scroll velocity, handing down into an interactive 6-committee diplomatic dossier index, two-day formal protocol switch, and high-contrast archival parchment chapters. (Originality 5 / Fit 5 / Feasibility 5 / Portability 2)
2. **Protocol Sheet Index:** Typographic Swiss timetable across two days with horizontal timelines. (O 3 / F 4 / Fe 5 / P 4)
3. **Resolutions Archive:** Split-screen prose & amendment ledger. (O 3 / F 3 / Fe 4 / P 4)

### Concept Card
```text
Idea:        A multilateral assembly in motion: a live 3D Triskele meridian globe convenes
             at 12.86N in Bengaluru, guides delegates through 6 interactive committee dossiers,
             and shifts smoothly between deep cypress halls and archival parchment.
Metaphor:    A sovereign diplomatic chamber opening its plenary session at dawn.
Signature:   1) Real-time OGL 3D Geodesic Meridian Sphere + 3 inclined brass Triskele orbital rings
                in the Hero stage, driven by pointer tilt, scroll scrub, and continuous idle precession.
             2) Obys-style 6-Committee Diplomatic Index with pointer-following crest/GL preview
                on desktop and expandable dossier drawers on all devices.
Emotion:     Commanding, architectural, high-stakes, unmistakably collegiate-diplomatic.
Motion verb: "Convene" - draw cleanly along hairlines, tilt under gravity, and lock with expo.out authority.
Screenshot:  Full-bleed deep cypress hero with sculptural Bodoni/wordmark typography, glowing
             3D geodesic wireframe + triple brass Triskele rings, Bengaluru coordinates, and bottom action dock.
```

---

## Phase 2 - Art Direction System

### Palette (Named by Role)
- `--c-bg`: `#11160B` (Deep Cypress Obsidian - hero ground, dark assemblies, footer)
- `--c-surface`: `#1A2112` (Raised Cypress Panel)
- `--c-paper`: `#EDE6D3` (Archival Ecru Parchment - light editorial sections)
- `--c-paper-soft`: `#F6F0E1` (Elevated Card Sheet on parchment)
- `--c-ink`: `#F2ECDC` (Warm Ivory Ink on obsidian, > 12:1 contrast)
- `--c-ink-dark`: `#14190D` (Deep Obsidian Ink on parchment, > 13:1 contrast)
- `--c-muted`: `#ADB49B` (Sage Ash on obsidian, >= 5.5:1 AA contrast)
- `--c-muted-dark`: `#474E38` (Deep Moss Ink on parchment, >= 6.8:1 AA contrast)
- `--c-line`: `rgba(242, 236, 220, 0.16)` / `--c-line-dark`: `rgba(20, 25, 13, 0.14)`
- `--c-accent`: `#D6A94F` (Burnished Brass on obsidian) / `--c-accent-dark`: `#4D5922` (Deep Olive Accent on parchment)
- `--c-curtain`: `#0D1107` (Curtain & Loader Charcoal Cypress)

### Typography
- **Display (`--font-display`):** `Bodoni Moda` (Google OFL, variable optical size + high contrast luxury serif) alongside the custom `unicon-wordmark.png`. Negative tracking (`-0.035em`), tight line height (`0.88`).
- **Body & UI (`--font-text`):** `Host Grotesk` (Google OFL, clean humanist neo-grotesk, 16-18px body with `1.55` leading, `13-14px` crisp nav/UI controls).
- **Telemetry (`--font-mono`):** `DM Mono` (Google OFL, tabular numerals `tabular-nums`, coordinates, countdown/days, committee codes).

### Grid, Rhythm & Shape
- **Grid:** Fluid 12-column desktop CSS Grid (`max-width: 1440px`, `--gutter: clamp(1.25rem, 4vw, 3.5rem)`), collapsing cleanly to single/two-column hand-composed layouts at `390px`.
- **Radius Rule:** Crisp architectural chamfers (`0px` on ledger rows & structural curtains; `2px` sharp hairline accents; `9999px` strictly on primary interactive pills).
- **Motion Language:** Single unified GSAP ticker clock driving Lenis smooth scroll + ScrollTrigger + OGL WebGL renderer. Eases: `expo.out` entrances, `expo.inOut` curtain wipes, `power3.out` magnetic buttons & pointer-follow previews. Bypassed completely under `prefers-reduced-motion: reduce`.
- **No Copy Tells:** Zero em/en dashes (`—`/`–`) in rendered UI copy; zero filler verbs (`elevate`, `seamless`, `cutting-edge`, etc.); one `<h1>` per page; clean non-duplicated headings.

### Section Architecture (Every Layout Family Used At Most Once)
1. **Loader (First load <= 1.8s):** Obsidian brass countdown assembly (`000` -> `100` across Triskele mark) handing directly into Hero.
2. **Hero (Full-Viewport 3D Scene + Poster Split):** WebGL 3D Geodesic Meridian Globe & 3 Triskele rings behind sculptural UniCon typography, February 6 and 7, 2027 dates, Bengaluru 12.86N strip, and pointer-fill CTAs.
3. **Conference Stakes Strip (Big Tabular Data Ledger):** 4 monumental metrics (`INR 1,50,000+` Prize Pool, `6` Committees, `2` Days, `PESU ECC` Metro Campus).
4. **Committees Showcase (Obys Interactive Index + Pointer Crest Preview):** Full-width rows (`01`-`06`) with hover crest preview + expandable agenda/portfolio drawers.
5. **The Secretariat & EB (Asymmetric Sticky Chapter on Archival Parchment `#EDE6D3`):** Sticky left editorial manifesto + scrolling 6-officer dossier grid + EB release schedule.
6. **Two-Day Protocol & Resources Switcher:** Tabbed Day 1 / Day 2 dress code & reporting timeline + horizontal Drive/Policy bars (`data-fill` hover flood buttons).
7. **Registration Monolith Split:** Individual Delegate Track vs Institutional Delegation Track (`10 to 30` delegates, `1+` per 6 committees) in contrasting parchment vs obsidian frames.
8. **Venue Arrival Strip & Giant Poster Footer (`MUNSoc-ECC.svg` + `UniCon.svg`):** 12.8614N 77.6647E map coordinates + monument footer finale.
