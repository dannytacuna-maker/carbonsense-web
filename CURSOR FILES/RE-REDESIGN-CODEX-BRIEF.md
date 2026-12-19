# Carbon Sense — Re-redesign brief (for Codex)

**Status:** Locked gates. Build home only. Do not invent parallel brand tokens.
**References:** [Casa Momo](https://www.casamomo.at/) for intro + hero *pace/structure* (not palette clone).
**Craft:** Follow `~/.cursor/skills/unslop-landing` — use the **unsloping checklist** (not “Kevin”) + sitewide continuity staples + lean-code rules.
**Stack:** Next.js 16 App Router, React 19, Tailwind 4, Motion, Lenis — already in repo. Prefer existing deps.

---

## Locked product gates

| Gate | Choice |
|------|--------|
| Hero primary CTA | **Read latest** → `#recent-pieces` (or `/articles` if hash unreliable) |
| Brand on hero | **Momo corners:** `CARBON` top-left · `SENSE` bottom-right (Fraunces, cream on media) |
| Intro frequency | **Every visit** (~5–8s, click-anywhere skip, `prefers-reduced-motion` = skip/short) |
| Scope | **Home only** first (intro + Momo hero + scroll into current body, unslopped) |
| Signal / GHG panel | **Full current SignalPanel**, moved **below** the cinematic hero (not on hero) |

Secondary CTA (Subscribe) may sit as text under primary on hero, or only in the later “Stay with the work” section — do not compete with Read latest above the fold.

---

## Visual system (established — keep)

### Typography (max 2 UI families for marketing; mono optional for data)

| Role | Face | Notes |
|------|------|--------|
| Display | **Fraunces** (`--font-display`) | Hero corners, section titles. Large type → tighter tracking. Caps ≤72px. |
| Body / UI | **Outfit** (`--font-body`) | Body ~18px / `text-lg`. Buttons, nav. |
| Data / labels | **IBM Plex Mono** (`--font-mono`) | Live counter labels, “Climate Economics Desk” eyebrow — keep sparse. |

Do **not** introduce Inter/Roboto/Arial or a third display face.

### Color (existing CSS variables in `src/app/globals.css`)

| Token | Value | Use |
|-------|--------|-----|
| Ink | `#0b0f0d` | Text on light |
| Muted | `#5a6b62` | Support copy |
| Accent | `#3fbf7f` | Primary CTA, live markers |
| Forest | `#0e2e24` | CTA hover |
| Accent glow | `#7ef0b0` | Soft highlights only |
| Paper / elevated | `#f6f8f5` | Soft sections |
| Void / night bg | `#ffffff` | Light page ground (token name `night` is historical) |
| Graphite / slab | `#232323`, `#313131` | Dark “Recent pieces” band |
| Line | `rgba(11,15,13,0.1)` | Borders |
| Intro stage | Near-black / deep forest (`#0e2e24`–`#000`) | Momo-style curtain before hero |
| Hero type on media | Off-white / cream (`#f6f8f5`–`#fff`) | Corner brand + CTA contrast |

**One accent.** No purple SaaS, no cream-terracotta AI cluster, no new palette invent.

### Motion tokens (add if missing)

```css
--ease: cubic-bezier(0.22, 1, 0.36, 1);
--dur-fast: 200ms;
--dur-med: 400ms;
--dur-slow: 700ms;
```

Honor `prefers-reduced-motion` sitewide.

---

## Asset inventory

### Have (reuse)

| Asset | Path | Role |
|-------|------|------|
| Earth hero reel | `public/hero/earth-hero.mp4` (~1.2MB) | Current loop — usable starter for full-bleed |
| Earth poster | `public/hero/earth-poster.jpg` | Must match reel frame |
| Earth still | `public/hero/hero-earth-bg.jpg` | Fallback / poster source |
| Logo mark | `public/brand/logo3.png`, `logo-mark*.png`, `brand/mark/*` | Nav / intro |
| Favicons | `public/brand/favicon-*.png` | Keep |
| Expert cutouts | `public/experts/*.png` | Who we are |
| Article images | `public/assets/article_imgs/*` | Cards |

### Need for Momo-grade hero (recommended)

| Need | Spec | Notes |
|------|------|--------|
| Cinematic loop | 10–20s, 1080p or 4K downscaled for web, H.264, loopable cut | Theme below |
| Matching poster | Same first/last frame as reel | No flash of unrelated still |
| Optional mobile reel | Shorter / lower bitrate | Same crop language |

**Ship with existing `earth-hero.mp4` if new footage not dropped in yet** — structure full-bleed first; swap file later without layout change.

---

## Hero reel theme (recommendation)

**Theme name: “Orbital atmosphere”**

Not abstract green gradients. Not factory smoke as the main idea. Not stock “diverse team.”

**Wanted mood:** quiet awe — Earth as the object of study for climate economics; soft limb of atmosphere, cloud decks, day/night terminator, slow orbital drift. Matches Carbon Sense as a **desk that looks at the planet**, and pairs with Casa Momo’s “media is the room.”

**Search queries (Pexels / Coverr / NASA public domain):**

- `earth from space clouds atmosphere orbit`
- `earth limb sunrise atmosphere`
- `iss earth clouds time lapse` (check license)
- Prefer **real footage** over AI-generated Earth when possible

**Candidates to evaluate (free stock — verify license before client ship):**

- Pexels: rotating Earth natural lighting — [pexels.com/video/33474466](https://www.pexels.com/video/rotating-earth-from-space-in-natural-lighting-33474466/)
- Pexels: Earth orbit sunlight/clouds — [pexels.com/video/38594546](https://www.pexels.com/video/spectacular-view-of-earth-from-space-in-orbit-38594546/)
- Coverr: Earth and space collection — [coverr.co/stock-video-footage/earth-and-space](https://coverr.co/stock-video-footage/earth-and-space)

**Avoid as hero primary:** heavy industrial pollution close-ups, war/disaster clips, busy HUD overlays, neon CGI globes.

**Edit notes:** loopable cut, gentle grade toward forest/ink (not teal cyber), light vignette only if type needs it — **no heavy blur/wash** that hides the reel (unsloping / Momo rule).

---

## Home information architecture

1. **Intro curtain** — dark stage; brand lettering reveal; every visit; skip
2. **Momo hero** — full-bleed reel; `CARBON` / `SENSE` corners; one support line; **Read latest**; light overlay; no SignalPanel; no playback chrome
3. **Signal / observatory** — existing full SignalPanel (live GHG + warming + SSP)
4. **Recent pieces** — 3×2 (or current equal grid); keep previews if performant on fine pointer only
5. **Tagline** — “Clear models. / Honest trade-offs.” letter/scroll reveal
6. **Who we are** — experts; B&W → color on hover
7. **Stay with the work** — Subscribe + Support
8. **Footer** — existing links + privacy/terms

Apply **unsloping checklist** + continuity staples across this page (and shared chrome if touched). Do not redesign article/expert routes in this pass except shared header/footer if required for continuity.

---

## Unsloping checklist (apply in order)

- Remove ugly eyebrows
- Titles 72px max (centered hero), body ~18px
- Max 2 marketing font families; avoid italic-serif + sans AI mix
- Button hover / active / focus
- Larger type → tighter tracking
- Harmonious spacing
- Cut clutter (tiny labels, “scroll to explore” noise)
- Go big on images — bleed off screen
- Small interactions (not dozens of fade-ups)
- Dark mode only if it fits this brand stage (intro/hero already dark media — don’t force a second theme)
- Short preloader = the Momo intro

Plus sitewide: section transitions, page transitions where stack allows, subtle parallax on atmosphere, scroll-progress motion, fine-pointer cursor optional, media showcase, micro-interactions, lean code.

---

## Codex build order

1. Confirm tokens in `:root` / document any intro-stage colors
2. Build `IntroCurtain` (every visit, skip, reduced-motion)
3. Rebuild home hero as full-bleed Momo composition; move SignalPanel below
4. Unslop spacing/type/buttons/media on remaining home sections
5. Performance: `preload=metadata`, poster match, no scroll `setState` storms
6. Desktop / tablet / mobile verify + reduced-motion
7. Changelog under `CURSOR FILES/`

**Do not:** theme-swap to purple/cream AI look; put SignalPanel back on hero; invent claims; migrate frameworks.

---

## Owner decisions already made

- Reference is **Casa Momo**, not Casa Mono
- Stronger redesign = new brand asset, not another tweak pass
- Codex should **build** this re-redesign using this brief + unslop-landing skill
