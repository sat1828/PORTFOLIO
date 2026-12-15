# Satyajit Parida — Portfolio

Next.js 14 (App Router) · TypeScript strict · Tailwind CSS · Framer Motion · @react-three/fiber

Built directly against the master spec. `npm run build` and `npm run lint` both pass clean —
zero TypeScript errors, zero ESLint warnings, verified in a real build, not asserted.


## Design tools — React Bits + MotionSites

The Selected Work cards now use an adapted React Bits `SpotlightCard`, tuned
to the portfolio's existing warm editorial palette and light/dark CSS tokens.
The React Bits registry is configured in `components.json` for future
TypeScript + Tailwind components. No extra animation dependency was added for
SpotlightCard.

MotionSites Studio is configured as a project-scoped Codex MCP server in
`.codex/config.toml`. It uses OAuth and needs one user authorization step:
`codex mcp login motionsites`, or authenticate it from the ChatGPT desktop /
Codex MCP server settings. ChatGPT web does not automatically load local
`.codex/config.toml` files.

See [docs/DESIGN_TOOLS.md](docs/DESIGN_TOOLS.md) for installation, sign-in and
usage instructions, and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for
the React Bits license attribution.

## Changelog — round 3 (premium visual pass)

- **Fixed the Windows dev-server crash**: `/api/chat` was declared `runtime = "edge"`, and Next
  14.2.x's edge-runtime bundle is incompatible with Node 22/23 — it crashed `dev`, `build`, and
  `start` before serving a single page. Switched to the default Node runtime; the route doesn't
  need edge for a simple server-side proxy to Groq, and streaming behaves identically.
- **Cursor-aware 3D tilt on all 9 featured project cards** (`TiltCard.tsx`) — a deliberate addition
  this round, since it explicitly contradicts the original spec's "no tilt-follow-cursor" rule
  (Part 3). Kept to a restrained ~7° max angle, JS-driven so it's cleanly disabled on touch devices
  and under `prefers-reduced-motion`, with a soft radial "shine" that follows the cursor.
- **Animated aurora ambient fields** behind Hero, Featured Work, Skills, and Contact — slow-drifting
  blurred gradient blobs (18-22s loops) instead of a static painted gradient, giving the page real
  depth as you scroll rather than a flat backdrop.
- **Liquid-glass treatment** (heavier blur + saturation + layered sheen, distinct from the site's
  base `.glass` used on nav/modals) applied deliberately to the Contact tiles and the Sat-AI chat
  window — spots that actually have ambient color behind them to refract, which is what makes glass
  read as glass instead of just "blurry."
- **Animated gradient text** on the hero's two emphasized phrases ("building" / "actually ship.").
- **Scroll-progress bar** at the top of the viewport, gradient-filled, tracking real scroll position.
- **Subtle film-grain texture** site-wide (SVG fractal noise, ~3.5% opacity, `mix-blend-mode: overlay`)
  so surfaces read less like flat vector output.
- **Global `cursor: pointer` on every native interactive element** (`button`, `[role="button"]`,
  `a`, `summary`, `select`) — some browsers don't apply this to `<button>` by default, so this was
  a real gap, not just polish.
- Reviewed `nextlevelbuilder/ui-ux-pro-max-skill`'s public README as reference material (not
  installed as a trusted skill — see the conversation for why) and folded in a few of its concrete
  checklist items that were legitimately missing: cursor-pointer coverage above, and confirmation
  that all hover transitions in this codebase already sit in the 150-300ms range it recommends.

Declined again this round, same reasons as before: installing the GitHub "skill" as a trusted
skill vs. reading it as reference material, and running the `claude mcp add` command — which now
has a plaintext API key pasted twice in this conversation. Rotate it.

## Changelog — round 2

- **Removed the Live Profiles section entirely** (GitHub/LeetCode/Kaggle stat cards) per request.
  The live GitHub repo-count fetch that feeds the hero stats strip is untouched — that's a
  different, smaller feature and still works. `/api/leetcode` was deleted since nothing used it
  anymore; `/api/github` stays because the hero still calls it.
- **Fixed a real dark-mode contrast bug**, not a cosmetic tweak. The archive-card and soft-skill
  flip-card backs used `background: var(--ink)` — but `--ink` is a *semantic text* color that
  inverts per theme (near-black in light mode, near-white in dark mode). Combined with hardcoded
  `text-white` on the card body, that meant: readable in light mode, computed WCAG contrast ratio
  **1.15:1** in dark mode (invisible — matches the screenshot you sent). Fixed by introducing
  dedicated `--inverse-bg` / `--inverse-text` tokens that never flip with the theme, and removing
  the hardcoded white text in favor of the fixed token. New contrast ratio: **~14–16:1** in both
  themes (verified with an actual WCAG luminance calculation, not eyeballed).
- **All 9 featured-project SVG headers are now animated**, each with motion tailored to what that
  project actually does (a cursor tracing a path for Invisible Shield, a radar sweep with signal
  pings for RegWatch, a 6-node pipeline lighting up left-to-right for SupportForge, etc.) — not a
  static illustration. Built with CSS keyframe animations (not SMIL) specifically so they're
  automatically covered by the site's existing `prefers-reduced-motion` rule.
- **Premium visual pass**: layered ambient gradient fields behind the hero and featured-work
  section, a gradient-border treatment on project cards, glass + inner-highlight ("elevate-premium")
  on the stats strip, gradient fills on primary CTAs instead of flat color, and a gradient wash +
  glass scrim layered over each project card's SVG header. This is a deliberate departure from the
  original spec's "no gradient orbs, solid background only" rule in Part 5 — done because you
  explicitly asked for more depth/glassmorphism this round. Kept restrained: still 2 accent colors,
  still no sixth decorative effect system.
- Caught and fixed two dangling references to the section I removed (the chat assistant's system
  prompt and one soft-skill proof point both referenced "the Live Profiles section below," which
  no longer exists) — small thing, but exactly the kind of loose end that erodes trust in a
  "finished" site.

Declined this round, and why: a request to install a skill from an arbitrary public GitHub repo
(`nextlevelbuilder/ui-ux-pro-max-skill`) and a request to run a `claude mcp add` command containing
a plaintext API key. Neither is something I can safely do from inside this chat — see my message
in the conversation for the full explanation. **If you pasted a real API key in chat, rotate it.**

## What actually works right now, no setup required

- Full responsive site: hero, about, 9 featured projects + modal, 28-card archive flip grid,
  skills toolbox + modal, soft skills flip tiles, experience timeline + accordion, recognition +
  certifications, writing section, contact section, footer.
- Light/dark theme toggle, persisted to `localStorage`, zero flash-of-wrong-theme on load, verified
  correct contrast on inverted card faces in both themes (see changelog above).
- All 5 signature effects from the spec (3D hero, scroll reveal, card hover-lift, magnetic CTAs,
  archive flip) plus per-project animated SVG headers — nothing extra bolted on beyond what's
  described here.
- `/api/github` — real live fetch against `api.github.com/users/sat1828`, ISR-cached 1hr, feeds the
  hero's "Public Repos" stat, with a labeled fallback if the call fails (rate limits, network
  issues). **I could not get a live result from this sandbox** — GitHub rate-limited the sandbox's
  shared IP (verified with a raw `curl`, HTTP 403). This is expected outside a real deployment and
  the fallback path is exactly what you'll see until you deploy or add a `GITHUB_TOKEN`.
- Accessibility: skip link, semantic landmarks, focus rings, `aria-expanded`/`aria-modal`,
  keyboard-operable flip cards and modals, `prefers-reduced-motion` support throughout.

## What will NOT work until you do something

These aren't bugs — they're the site correctly refusing to fabricate data, per the spec's own
Part 0 rules.

| Thing | Why it's inert | Fix |
|---|---|---|
| **Resume button** | `siteConfig.resumeUrl` is `null` | Paste your real Drive link into `data/site.ts`, confirm "Anyone with the link" sharing in an incognito window |
| **IEEE Xplore link** | `siteConfig.ieeePaperUrl` is `null` | Paste the permanent `ieeexplore.org` URL into `data/site.ts` once indexed |
| **Sat-AI chat** | No `GROQ_API_KEY` | Add it in Vercel → Project Settings → Environment Variables (see `.env.example`) |
| **GitHub repo links (37 total across Featured + Archive)** | All marked `public: true` by default | **You must verify each one** on github.com/sat1828 before launch — flip any private repo to `public: false` in `data/projects.ts` / `data/archive.ts` so the link simply doesn't render (per spec, no dead links) |
| **Streak activity bars (Recognition section)** | I don't have your real 100-day streak data | Currently a placeholder pattern — replace `StreakBars` in `components/sections/Recognition.tsx` with your real values |
| **og-image.png** | Was missing entirely from the spec | I generated a basic placeholder at `public/og-image.png` — replace with real branded artwork before launch |
| **Job Simulations count** | Spec text says "6 simulation cards" but only lists 5 companies (AWS, Deloitte, JPMorgan, Lloyds, Tata) | I did not invent a 6th. The UI now reads the real count from data. Add the missing one to `data/site.ts` if there is one |

## Local development

```bash
npm install
cp .env.example .env.local   # fill in GROQ_API_KEY at minimum
npm run dev
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. vercel.com → New Project → import the repo. Next.js preset auto-detects — accept it.
3. Project Settings → Environment Variables → add `GROQ_API_KEY` (required for chat) and
   optionally `GITHUB_TOKEN`, for both Production and Preview.
4. Deploy.
5. **Before calling it done**, actually do Part 21 of the original spec:
   - Click every external link on the live URL — all 9 featured repos, all 28 archive repos,
     LinkedIn, LeetCode, Kaggle, Resume. A single 404 undermines the whole site.
   - Run Lighthouse against the **live** URL, not localhost.
   - Test the chat assistant end-to-end in production.
   - Test theme persistence across a hard refresh.
   - Test on a real mid-range Android phone — the 3D hero and archive flip grid are the two
     things most likely to feel heavy on low-end mobile.

## Project structure

```
app/                 routes, layout, global styles, API handlers
components/sections/ one file per page section
components/ui/       shared primitives (Reveal, MagneticButton, CountUp, 3D scene, SVGs)
data/                all real content — projects, archive, skills, certs, site config
```
