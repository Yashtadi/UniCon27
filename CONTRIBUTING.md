# Contributing & Git Workflow Guide — UniCon 2027

Welcome to the MUNSoc PESU-ECC website team! Follow this workflow strictly so everyone's local code stays in sync with GitHub and nobody accidentally breaks `main` or overwrites a teammate's work.

---

## The Golden Rules

1. **Never commit or push directly to `main`.** Every change—even a typo fix or adding a blog post—goes through a **feature branch** and a **Pull Request (PR)**.
2. **Always pull `main` before starting new work.**
3. **Never install packages with `npm` or `yarn`.** Only use `pnpm`, so [`pnpm-lock.yaml`](pnpm-lock.yaml) stays consistent across Windows and macOS.
4. **Never commit large/local reference folders or secrets.** `.gitignore` already blocks `.env*`, `node_modules/`, `.next/`, `.agents/`, `GEMINI.md`, `old_website_ss/`, and `new_website_reference_design/`—never use `git add -f` to force them in.
5. **Run checks before opening a PR.** Stop `pnpm dev` and verify `pnpm exec tsc --noEmit` and `pnpm build` both succeed with zero errors.

---

## Step-by-Step: Keeping Your Local Code in Sync & Submitting a PR

### Step 1: Sync Your Local `main` First (Every Time!)
Before writing any code, make sure you have your teammates' latest merged changes:

```powershell
# 1. Switch to main
git checkout main

# 2. Download & apply latest changes from GitHub
git pull origin main

# 3. Install any dependencies added by teammates
pnpm install
```

### Step 2: Create a Dedicated Feature Branch
Never work on `main`. Always branch off freshly synced `main`:

```powershell
git checkout -b <type>/<short-description>
```

**Branch naming conventions:**
- `feat/eb-section` — new feature or UI section
- `fix/mobile-hero-padding` — bug or responsiveness fix
- `content/add-team-photos` — adding members, posts, awards, or links
- `style/registration-contrast` — CSS/visual polish
- `docs/update-readme` — documentation updates

### Step 3: Code & Test Locally
1. Run `pnpm dev` and inspect your changes on desktop (`localhost:3000`) and mobile DevTools (`390px` width) or phone (`pnpm next dev -H 0.0.0.0`).
2. Check **all affected routes** (`/`, `/about`, `/hall-of-fame`, `/posts`, `/posts/[slug]`).
3. Verify no Hydration warnings or React console errors appear.

### Step 4: Stay Synced If `main` Moves While You Work
If a teammate's PR gets merged into `main` while you are still working on your branch, pull those updates into your branch **before** pushing:

```powershell
# Fetch the latest remote branches
git fetch origin

# Merge updated origin/main into your current feature branch
git merge origin/main
```

- If Git says `CONFLICT` in a file, open the file in VS Code / your editor, look for `<<<<<<< HEAD` / `=======` / `>>>>>>> origin/main`, keep the combined changes you actually want, delete the conflict markers, test with `pnpm dev`, then run:
  ```powershell
  git add .
  git commit -m "chore: merge main and resolve conflicts"
  ```
*(Using `merge` instead of `rebase` avoids rewriting history and prevents force-push mistakes for newer Git users.)*

### Step 5: Verify Build & Types Before Committing
**Important:** Stop your running `pnpm dev` server (`Ctrl + C`) before running `pnpm build`, otherwise Next.js's dev server and build command fight over the `.next/` directory on Windows!

```powershell
pnpm exec tsc --noEmit
pnpm build
```
Both must finish with **0 errors**.

### Step 6: Stage, Inspect & Commit Cleanly
Check exactly what files you touched before committing:

```powershell
git status --short
```

Look closely at the list—make sure no accidental test files or unrelated edits slipped in. Then stage and commit using **Conventional Commits**:

```powershell
git add .
git commit -m "<type>: <concise summary of what changed>"
```

**Examples:**
- `feat: add Executive Board placeholders for UNSC and CCC`
- `content: publish 2026-27 team roster and photos`
- `fix: adjust committee medallion spacing on 390px screens`
- `docs: document Razorpay registration URL config`

### Step 7: Push Your Branch & Open a Pull Request
```powershell
git push -u origin <your-branch-name>
```

1. Go to GitHub (`https://github.com/Yashtadi/UniCon27`) and click **Compare & pull request**.
2. Set Base branch = **`main`**, Compare branch = **`<your-branch-name>`**.
3. Fill out every checkbox in [the PR template](.github/pull_request_template.md) and attach a screenshot if you changed any UI!
4. Request a review from a project maintainer (`@Yashtadi`). Wait for GitHub Actions CI (`Typecheck & Build`) to turn green.

### Step 8: Clean Up After Your PR Is Merged
Once your PR is merged into `main` on GitHub:

```powershell
git checkout main
git pull origin main
git branch -d <your-branch-name>
```
This keeps your local workspace clean and synced for the next task!

---

## Troubleshooting Common Issues

| Issue | Fix |
| --- | --- |
| `Error: Invariant: no direct app page entry found for /_not-found` during `pnpm build` | `pnpm dev` was running at the same time. Stop `pnpm dev` (`Ctrl + C`), delete `.next` (`Remove-Item -Recurse -Force .next`), and re-run `pnpm build`. |
| Someone installed a package with `npm` and created `package-lock.json` | Delete `package-lock.json` (`Remove-Item package-lock.json`), run `pnpm install`, and never commit `package-lock.json`. |
| Hydration warning in Chrome mentioning `cz-shortcut-listen` or extension attributes | Triggered by browser extensions (e.g., ColorZilla). Already handled on `<body>` via `suppressHydrationWarning`; test in Incognito to confirm. |
| Console warning: `Encountered two children with the same key` | Never use non-unique fields (like `member.role`) as React `.map()` `key` props—always use unique IDs/slugs/initials. |
| `pnpm-lock.yaml` merge conflict after `git merge origin/main` | Accept incoming `main`'s `pnpm-lock.yaml` (`git checkout --theirs pnpm-lock.yaml`), then run `pnpm install` to regenerate cleanly and commit. |
