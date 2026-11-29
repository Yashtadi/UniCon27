# Content & Assets Maintenance Guide

You **do not** need to edit React/UI component files just to update conference dates, Razorpay links, Google Drive folders, team photos, awards, or blog posts. Everything lives in centralized data and content files.

---

## 1. Site Links, Dates, Venue & Registration ([`data/config.ts`](../data/config.ts))

Open [`data/config.ts`](../data/config.ts) to update:
- **Google Drive Background Guides URL:**
  ```ts
  resources: {
    backgroundGuidesUrl: "https://drive.google.com/drive/folders/YOUR-ID",
    equityPolicyUrl: "/docs/equity-policy.pdf",
  }
  ```
- **Razorpay Payment Page Links (Registration):**
  ```ts
  registration: {
    isOpen: true,
    delegateUrl: "https://pages.razorpay.com/your-delegate-link",
    delegationUrl: "https://pages.razorpay.com/your-delegation-link",
    delegationQuota: { min: 10, max: 30, minPerCommittee: 1 },
  }
  ```
- **Conference Dates & Dress Code:** Change `event.dates` or `event.dressCode` once and every page updates automatically.

---

## 2. Team Roster & Member Photos ([`data/team.ts`](../data/team.ts))

1. Optimize headshots as square `.webp` or `.jpg` images (keep each file under `200 KB`, e.g., `400×400px`) and save them in `public/images/team/`, e.g., `public/images/team/john-doe.webp`.
2. Add or edit entries in [`data/team.ts`](../data/team.ts):
   ```ts
   {
     name: "Full Name",
     role: "President",
     group: "presidents", // "presidents" | "core" | "members"
     year: "2026–27",     // must match an entry in teamYears
     photo: "/images/team/john-doe.webp",
   }
   ```
   *(If `photo` is omitted, the UI automatically falls back to a styled initials avatar.)*

---

## 3. Secretariat & Committees

- **Secretariat ([`data/secretariat.ts`](../data/secretariat.ts)):** Update officer names/portfolios. Make sure `initials` remain **unique** (used as React list keys).
- **Committees ([`data/committees.ts`](../data/committees.ts)):** Keep committee logos inside `public/images/committees/*.svg`. All committee SVGs use `#F4E5C4` cream fills so they pop inside olive medallions.

---

## 4. Hall of Fame Awards ([`data/awards.ts`](../data/awards.ts))

Add new conference records at the **top** of `awardsData` in [`data/awards.ts`](../data/awards.ts):

```ts
{
  year: "2026",
  conference: "Conference Name",
  edition: "2026 Edition",
  isBestDelegation: true, // Highlights card with a gold border & trophy badge
  awards: [
    { recipient: "Delegate Name", award: "Best Delegate" },
    { recipient: "MUNSoc PESU-ECC", award: "Best Delegation Trophy" },
  ],
}
```
The `/hall-of-fame` stats strip and year filter pills update automatically.

---

## 5. Publishing a New Geopolitical Briefing (`content/posts/`)

Create a new `.md` file inside `content/posts/`, for example `content/posts/red-sea-maritime-security.md` (the filename becomes the URL `/posts/red-sea-maritime-security`):

```markdown
---
title: "Chokepoint Diplomacy: Red Sea Security and Global Trade"
date: "2026-12-05"
author: "Research Wing"
category: "Security & Trade"
readTime: "5 min read"
excerpt: "One-to-two sentence summary shown on the /posts catalog card."
---

Opening paragraph here. Use **bold** or *italic* inline formatting normally.

## Section Heading

- **Bullet One:** Explanation here.
- **Bullet Two:** Explanation here.

> "Optional pull-quote rendered inside a gold-bordered callout box."
```

Supported Markdown syntax (rendered safely via React elements in [`lib/posts.ts`](../lib/posts.ts) & [`app/posts/[slug]/page.tsx`](../app/posts/[slug]/page.tsx)):
- `##` and `###` headings
- Paragraphs separated by a blank line
- `>` blockquotes
- `- ` bullet lists
- `**bold**` and `*italic*` inline text

---

## 6. Adding Custom Fonts (`Baginda`, `Silk Serif` / `Sabon`)

1. Place `.woff2` (preferred) or `.ttf` font files inside `app/fonts/`.
2. Load them with `next/font/local` inside [`app/layout.tsx`](../app/layout.tsx) and expose CSS variables matching `--font-display` and `--font-body` in [`app/globals.css`](../app/globals.css).
