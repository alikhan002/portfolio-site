# Reference analysis — nithinmwarrier.com

Captured 2026-12-01 with Playwright (Chromium) at 1440×900, 768×1024, 390×844.
Screenshots: `ref/1440/`, `ref/768/`, `ref/390/` (one frame per ~0.9 viewport of scroll), interactions in `ref/ix/`. Raw DOM outline with every class and box: `dom-1440.txt`.

A single full-page screenshot is not meaningful for this site: four sections are pinned and scroll-driven, so the page was captured as a scroll sequence instead.

## 1. Stack (what the reference is built with)

| Item | Finding |
|---|---|
| Framework | Next.js App Router (Turbopack build), `next/image`, `next/font` (Geist loaded, barely used) |
| Styling | Tailwind CSS v4 + shadcn tokens; most specs are arbitrary-value utilities plus inline styles |
| Smooth scroll | Lenis (`html.lenis`) |
| Animation | JS-driven inline transforms (no CSS keyframes, no global `gsap`) — consistent with Framer Motion `useScroll`/`useTransform` |
| 3D | three.js / react-three-fiber, 3 WebGL canvases, models `/figma_new.glb`, `/claude.glb` |
| 2D canvas | 4 canvases: dot-grid backgrounds (hero reveal, about, footer) and the pixel-art footer sprite |
| Pages | `/` and six case studies `/works/{understood,rameshwaram,hattikaapi,sudharma,harley,karizma}` |
| Console | 0 errors, 3 warnings |

Breakpoints in use: Tailwind `sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536 / 3xl 1920`, plus custom `max-width: 1200px`, `767px`, `400px`.

## 2. Design tokens

**Colors**

| Token | Value | Use |
|---|---|---|
| Paper | `#f7f1ed` | page background, light text on dark |
| Ink | `#242424` | text, dark section, pills, open menu |
| Yellow | `#FFE862` | portrait reveal, footer, menu pill, image wipe |
| Menu border | `#D1BB3B` | 1px border on the yellow menu pill |
| Rule | `#ACACAC` | all hairlines (frame, grid, dividers); `#c4bbb4` on one hero line |
| Muted | `#636363` | year labels |
| Card border | `#BCBCBC` | service image frame |
| Blue | ≈`#38AEEA` | "Curious? Have a look!" cursor bubble |
| Orange | ≈`#E8915A` | signature stroke |
| Transition | `rgb(255,214,64)` | full-screen page-transition panel |

**Fonts**

| Family | File | Use |
|---|---|---|
| Trobika 400 | `/fonts/Trobika-Regular.woff` | display: name, section titles, card labels, menu items (uppercase, −0.03em, line-height 1) |
| Aeonik TRIAL 300/400/700 | `/fonts/AeonikTRIAL-*.otf` | everything else (−0.02em body, −0.03em footer) |
| Tempting | declared, "PERSONAL USE ONLY" | not seen in use on home |

**Type scale (1440)**

| Element | Size / line-height |
|---|---|
| Hero name | Trobika 100px / 100px, −3% |
| Hero side labels | Aeonik 24px / 1.2 (mobile 14px, stacked above/below name) |
| Role pills | Aeonik 28px (24 base, 32 md, 24 lg, 28 xl, 32 2xl), padding 8×16, fully rounded |
| About statement | Aeonik 72px / 1.05 (80 md, 64 lg, 72 xl, 80 2xl, 100 3xl), "5+ years" bold |
| Services intro | Aeonik 20px / 1.2 (18–30 across breakpoints) |
| Services list | 52px container; active item scale 1, inactive scale 0.85 and light grey |
| Works title | Trobika 48px / 1 (32 / 40 / 40 / 48 / 56) |
| Works intro | Aeonik 20px / 1.3, max-width 784px |
| Card year / label | Aeonik 18px `#636363` / Trobika 18px (12px mobile) |
| Footer lead | Aeonik `clamp(16px, 2vw, 48px)` |
| Footer headline | Trobika `clamp(32px, 3.8vw, 88px)` / 1 |
| Footer credits | Aeonik `clamp(12px, 1.25vw, 24px)`, 60% opacity |
| Menu label / items | Aeonik 20px (14 mobile) / Trobika 24px |

**Layout**

- Frame: two fixed 1px vertical rules at 5% from each edge (16px on mobile), z-50, always visible. Content width = 90vw (1283px at 1440).
- No max-width container; everything is viewport-relative.
- Hero subtitles sit on the frame: `left:5%; right:50%; margin-right:300px` and mirrored.

## 3. Page structure (1440 offsets; total height 10 899px)

| # | Section | Y range | Notes |
|---|---|---|---|
| 0 | Fixed layers | — | frame rules; Awwwards "Honors" ribbon fixed right-center; bottom-center Menu pill (150×48, radius 72, `bottom-10`); fixed portrait stage behind `<main>` |
| 1 | Hero | 0–900 | paper bg, `/grid.webp` at 80% size masked to top 85%; signature SVG at 7.5vh (`clamp(120px,15vw,191px)`); name centered with `margin-bottom:40vh`; side labels with hairlines |
| 2 | Staircase reveal | 900–1100 | 5 equal columns, 200px tall, paper colored; they retract to uncover the fixed yellow portrait stage |
| 3 | Portrait / roles | 1100–2270 | 130vh spacer; three ink pills `sticky top-2/3`, justified across 8% padding; portrait `portrait2.webp` (bottom-anchored, 85% height) over yellow dot grid; white `scribble.svg` wipes in behind the head |
| 4 | About | 2270–4520 | 250vh wrapper, sticky 100vh ink panel; dot-grid canvas; statement centered with hairlines growing from both frame edges; 3D Figma logo left, 3D block right, 3D "bezier tool" tile bottom-center; a hand-drawn line draws out from the "p" of "up" |
| 5 | Services | 4520–8570 | 450vh wrapper, sticky 100vh paper panel; `brush stroke.webp` torn edge on top; left column right-aligned intro + 3-item list, right column image card (¾ width, radius 16, 1px border) |
| 6 | Works `#works` | 8570–9999 | title + intro (pt 10vh, pb 8vh); 2×3 bordered grid inset 5%, cells 641×348 min, year top / logo center / label bottom; "+" marks at inner intersections |
| 7 | Footer `#footer` | 9999–10899 | yellow, 100vh; staircase columns (450px) reveal it; giant name at 20% opacity, pixel-art character over it; hairline; "Let's build something / MEANINGFUL AND MEMORABLE"; "Reach out" + Instagram, LinkedIn, email icons; credits row |

Case-study pages (`ref/ix/work-understood.jpg`): breadcrumb, logo + category/year header, lead paragraph, service chips, Challenge / Role columns, image stack. Same frame and menu.

## 4. Motion and interaction inventory

| Where | Behaviour |
|---|---|
| Load | signature path draws (`stroke-dasharray: 3000`); name letters rise from `overflow:hidden` masks; side labels slide in; hairlines scale from the frame |
| Cursor (hero) | blue pill "Curious? Have a look!" follows the pointer |
| Hero → portrait | staircase columns retract at staggered rates; fixed stage translates up; scribble reveals via `clip-path: inset(0 X% 0 0)` |
| Role pills | fade + `translateY(30px)` in, staggered, then stay pinned |
| About | words go from 20% to 100% opacity as scroll progresses; side hairlines `scaleX` 0→1; 3D objects rotate with scroll; curve draws from the "p" |
| Services | scroll steps through three states; active label scales up and darkens; image swaps with a yellow wipe (two `#FFE862` panels translating); custom cursor disc "View all works below" (160px, black 70%) over the image |
| Works | title letters and intro reveal on enter; logos `scale(.8)→1` + fade; card hover shows a project preview image (`*_hover.webp`); mobile shows a "View project ↗" chip instead |
| Menu | pill morphs 150×48 → 280×260 (radius 72 → 32), fill turns ink via a rising circle, icon `=` → `×`; items HOME / WORKS / CONTACT with per-letter roll-over on hover; items scroll to sections |
| Footer | staircase reveal, content parallax (`translateY(-60%)` → 0), split hairline grows from center, icons rise from masks; Instagram/LinkedIn icons animate on hover; email icon expands to `nithinmwarrier @ gmail.com` with a "Copy ID" cursor chip |
| Route change | full-screen yellow panel slides up/down |

## 5. Responsive behaviour

| Viewport | Height | Differences |
|---|---|---|
| 1440 | 10 899 | as above |
| 768 | 12 198 | name fills the frame; **side labels wrap and clip against the frame in the reference itself** (visible defect); services collapses to one column with the image below the pinned list; works grid stays 2-up |
| 390 | 9 029 | frame at 16px; labels move above and below the name (14px); signature 240px; pills stack vertically; services stacked, image under list; works 1-up, 238px min cells, "View project" chip; footer name at 150% width / 10% opacity, footer centered |

## 6. Assets observed

`/grid.webp`, `/scribble.svg`, `/brush stroke.webp`, `/portrait2.webp`, `/footer_portrait.webp` (sprite), `/VD.webp`, `/rameshwaram_landing.webp`, `/understood.webp`, `/*_hover.webp`, six client logo SVGs, `/figma_new.glb`, `/claude.glb`, three font families.

**Reuse status — this decides what can be copied:**

- Aeonik is a commercial typeface and the site ships the *TRIAL* cut; Tempting is marked personal-use only; Trobika's licence is unverified. None are cleared for reuse.
- The portrait, pixel character, name, signature and copy are one identifiable person's likeness and identity.
- Client logos and project imagery (Harley-Davidson, Karizma, Rameshwaram Cafe, etc.) are third-party trademarks.
- Generic texture assets (grid, dot grid, brush edge, scribble) are easy to redraw rather than copy.

## 7. Implementation plan

Blocked on two answers (target repository, and whose content the site carries). Once known:

1. **Repo survey** — read the target repo's framework, router, styling and lint setup; keep them. If it is not already Next + Tailwind, port the spec to what is there rather than switching stacks.
2. **Figma design system** — tokens (colors, type scale, spacing, frame grid) and one frame per section at 1440 / 768 / 390, built from section 2 and 3 above.
3. **Static build, section by section** — frame + menu, hero, portrait stage, about, services, works grid, footer, then one case-study template. Match boxes against `dom-1440.txt`.
4. **Motion** — Lenis, scroll-linked transforms for the four pinned sections, letter-mask reveals, menu morph, cursor chips, page transition. Canvas dot grids as one shared component. 3D objects last.
5. **Visual QA loop** — rerun the same Playwright scroll capture against localhost at the three viewports, diff frame by frame against `ref/`, fix, repeat; then check menu, hovers, mobile and console.

Largest risks: scroll timing of the pinned sections (needs frame-by-frame tuning), the three GLB scenes, and font metrics if licensed substitutes replace Aeonik/Trobika — any substitute shifts every line break.
