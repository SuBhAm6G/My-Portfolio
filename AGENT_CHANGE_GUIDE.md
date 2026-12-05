# AGENT_CHANGE_GUIDE.md — Subham Dhar (`SuBhAm6G`) Portfolio Key Guide

> Use this guide as your reference when instructing any AI coding agent (or making quick edits yourself) to update content, drop in new media, or tune visual/3D/hover animations without breaking the editorial design system or 60fps mobile performance.

---

## 1. Project Map & File Ownership Table

| Area / Feature | Primary File(s) | What Lives Here |
| :--- | :--- | :--- |
| **Build & Base Config** | `astro.config.mjs` | Static output (`output: 'static'`), `base: '/'`, HTML compression |
| **Root Shell & Head** | `src/layouts/BaseLayout.astro` | Font preload (`/fonts/onest-latin.woff2`), theme FOUC restore (`localStorage`), stylesheet imports |
| **Page Entry** | `src/pages/index.astro` | Section composition and script initialization (`initThemeCord`, `initClock`, `initNotebook`, `initDoors`, `initStory`, `initModalsAndChrome`, `initHoverPC`) |
| **Profile, Hero, Ability Card & Footer Copy** | `src/data/profile.ts` | Name, handle (`SuBhAm6G`), eyebrow, rotating notebook roles, Kolkata IST config, portrait path, Ability Card stats/skills, Footer CTA & watermark |
| **Doors (Disciplines)** | `src/data/doors.ts` | Door labels, brass plate text, colors (`--door` / `--door-dk`), checklist bullets, desktop cursor labels |
| **Projects (Behind Doors)** | `src/data/projects.ts` | All project cards mapped by `doorId` (`analytics`, `aiml`, `dsa`, `fullstack`), badges, metrics, stack pills, highlights, live & repo URLs |
| **Story Timeline** | `src/data/timeline.ts` | Reverse-chronological milestones, rolling odometer years, orgs, bullets, ambient glow tints |
| **Links & Contact Backend** | `src/data/links.ts` | Email, GitHub, `dsa.geekonix.in`, optional `linkedin`, `resumeUrl`, Formspree/Web3Forms endpoint, and `NAV_LINKS` |
| **Portrait & Fonts** | `public/images/portrait.webp` *(drop-in)*, `public/fonts/` | Portrait cutout slot (falls back to editorial silhouette when absent); self-hosted `Onest` variable WOFF2 |
| **Design Tokens & 3D Knobs** | `src/styles/tokens.css` | Light (`:root`) & Dark (`html[data-mode="dark"]`) palette, radii, containers, 3D door/card tilt variables |
| **Motion Curves & Keyframes** | `src/styles/motion.css` | Easing curves (`--e-soft`, `--e-spring`, `--e-line`, `--e-snap`), compositor-only keyframes, View Transitions, reduced-motion rules |
| **Global & Modal Chrome** | `src/styles/global.css` | Fluid `vw` root scaling, `.shell`, fixed `.hdr`, `.navm` drawer, `.cord` pull-cord, `.pill` buttons, `.modal` forms, `.totop` FAB |
| **Section Stylesheets** | `src/styles/hero.css`, `src/styles/doors.css`, `src/styles/story.css`, `src/styles/footer.css`, `src/styles/holo.css` | Hero & 3D Notebook, Arched Doors & Project Drawer, Story Odometer & Spine, Dark Footer, 3D Holographic Card |
| **PC-Only Hover Choreography** | `src/styles/hover-pc.css` & `src/scripts/hover-pc.ts` | All pointer-fine desktop hover effects (`@media (hover: hover) and (pointer: fine)`): magnetic buttons, arrow swap, door hinge tilt, door cursor, card parallax |
| **Interactive Modules** | `src/scripts/theme-cord.ts`, `clock.ts`, `notebook.ts`, `doors.ts`, `story.ts`, `modals.ts` | Pull-cord spring & theme toggle, IST minute-aligned clock, WAAPI notebook flip, doors/carousel/drawer controller, story scroll progress, modals & FAB |

---

## 2. Exact Element & Selector Dictionary

| Plain-English Element | Component File | CSS Class / ID | Key CSS Variables / JS Constants |
| :--- | :--- | :--- | :--- |
| **Fixed Header & Nav** | `src/components/Header.astro` | `.hdr` (`#siteHeader`), `.nav`, `.nav__link`, `.menu-btn` (`#menuOpenBtn`), `.navm` (`#mobileNavDrawer`) | `--background`, `--chip-bg`, `--chip-line`, `--hdr-h` |
| **Live Kolkata IST Clock** | `src/components/Header.astro`, `src/scripts/clock.ts` | `.chip.clock`, `#istTime`, `#istDate` | `PROFILE.timeZone` (`Asia/Kolkata`) in `src/data/profile.ts` |
| **Pull-Cord Theme Switch** | `src/components/PullCord.astro`, `src/scripts/theme-cord.ts` | `.cord`, `#cordPath`, `#cordBob`, `#cordHit` | `ANCHOR_X`, `REST_Y`, `PULL_THRESHOLD` in `src/scripts/theme-cord.ts`; `--cord-shadow` in `tokens.css` |
| **Hero Display Headline** | `src/components/Hero.astro` | `#home.hero`, `.h1`, `.line--1`, `.line--2`, `.soft` | `--hero-from`, `--hero-mid`, `--hero-to`, `--vig`, `--e-line` |
| **3D Spiral Flip Notebook** | `src/components/Hero.astro`, `src/scripts/notebook.ts` | `#cal`, `.cal__body`, `.cal__stand`, `.cal__rings`, `.cal__page`, `.cal__leaf`, `.cal__face`, `.cal__rear`, `.cal__shade` | `FLIP_DURATION` (`1250`), `HOLD_DURATION` (`2800`) in `src/scripts/notebook.ts`; `--e-flip` in `motion.css` |
| **Portrait Frame & Placeholder** | `src/components/Hero.astro` | `.fig`, `.fig__frame`, `#heroPortraitImg`, `#heroPortraitPlaceholder`, `.fig__silhouette` | `PROFILE.portrait.imagePath` (`/images/portrait.webp`) in `src/data/profile.ts` |
| **"My ability card" Pill** | `src/components/Hero.astro` | `#holoOpen`, `.fig__card` | `--mx`, `--my` (magnetic), `backdrop-filter: blur(8px)` |
| **3D Holographic Ability Card** | `src/components/AbilityCardModal.astro`, `src/scripts/hover-pc.ts` | `#holoModal`, `.holo`, `#holoCard` (`.hc`, `.hc.flip`), `.hc__foil`, `.hc__sheen` | `CARD_TILT_MAX` (`14`) in `hover-pc.ts`; `--px`, `--py`, `--rx`, `--ry` in `holo.css` |
| **Hero Bottom Status Bar** | `src/components/Hero.astro` | `.hero__bar`, `.hero__bar-in`, `.mid`, `.scroll` | `--bar-h` (`3.5rem`), `@keyframes nudge` |
| **Arched Doors Wall & Row** | `src/components/DoorsSection.astro`, `src/scripts/doors.ts` | `#works.doors`, `.paint`, `.doors__wall`, `#doorsRow`, `.unit`, `.doorway`, `.casing`, `.room`, `.door`, `.door__flute`, `.plate`, `.handle__lever` | `--door`, `--door-dk`, `--door-cols`, `--wall`, `--wall-hi`, `--casing`, `--spill`, `--door-hover-tilt` (`-6deg`), `--door-handle-hover` (`-12deg`), `--door-handle-press` (`-32deg`), `--door-sibling-dim` (`0.14`) |
| **Active Door Skill Panel** | `src/components/DoorsSection.astro`, `src/scripts/doors.ts` | `#doorInfo` (`.dinfo`), `#dinfoSubtitle`, `#dinfoTitle`, `#dinfoList`, `#dinfoOpenBtn` | `@keyframes liIn`, `@keyframes checkDraw` |
| **Desktop Floating Door Cursor** | `src/components/DoorsSection.astro`, `src/scripts/hover-pc.ts` | `#doorCursor` (`.door-cursor`) | `--btn-bg`, `--btn-fg`, lerp `0.22` in `hover-pc.ts` |
| **Mobile Door Carousel & Dots** | `src/components/DoorsSection.astro`, `src/styles/doors.css` | `.doors__row` (`@media (max-width: 639.98px)`), `#doorsDots`, `.doors__dot` | `scroll-snap-type: x mandatory`, `flex: 0 0 64vw` |
| **Project Drawer Modal** | `src/components/ProjectDrawer.astro`, `src/scripts/doors.ts` | `#projectDrawer`, `.pdrawer__panel`, `.pdrawer__group`, `.pcard`, `.pcard__badge--live` | `--panel`, `--line`, `--field`, `--e-spring` |
| **Story Rolling-Year Timeline** | `src/components/StorySection.astro`, `src/scripts/story.ts` | `#about.story`, `.story__bg`, `.story__amb`, `.story__clock`, `.story__rw`, `#storyYear`, `.dg__c`, `#storyWhen`, `#storyCount`, `.story__dot`, `.ch`, `.ch__b` | `--story-bg`, `--mono-date`, `--status-now`, `--p`, `--d`, `--e-digit` |
| **Contact Modal & Form** | `src/components/ContactModal.astro`, `src/scripts/modals.ts` | `#contactModal`, `#contactForm`, `.qc`, `#copyEmailBtn`, `#contactStatus` | `LINKS` (`email`, `formProvider`, `formEndpoint`, `web3formsAccessKey`) |
| **Dark Footer & Watermark** | `src/components/Footer.astro` | `.sfw`, `footer#contact-footer.sf`, `.sf__eye`, `.sf__h`, `.sf__btn`, `.sf__ghost`, `.sf__cols`, `.sf__word` | `--footer-bg`, `--status-live` (`#8FBF7A`), `@keyframes sfPulseRing` |
| **Back-to-Top Progress FAB** | `src/components/ToTopFab.astro`, `src/scripts/modals.ts` | `#toTopBtn` (`.totop`), `#toTopProgress` | `--tt-bg`, `--tt-fg`, `--tt-ring` |
| **Magnetic Buttons (PC)** | `src/scripts/hover-pc.ts`, `src/styles/hover-pc.css` | `.magnetic`, `.pill--dark`, `.sf__btn`, `.fig__card` | `MAGNETIC_STRENGTH` (`0.22`), `MAGNETIC_MAX_PX` (`6`) |

---

## 3. Copy-Paste Prompt Templates for Future Updates

### Add a New Project to an Existing Door
> "Add a new project to `src/data/projects.ts` under `doorId: 'analytics'` (or `'aiml' | 'dsa' | 'fullstack'`): Title `'<Project Name>'`, tagline `'<1-line summary>'`, stack `[...]`, highlights `[...]`, metrics `[...]`, `repoUrl: '<url>'`, `liveUrl: '<url>'`. Keep all existing projects intact and run `npm run build` to verify."

### Add a New 5th Arched Door
> "Add a 5th door entry in `src/data/doors.ts` (index `4`, id `'<id>'`, plateText `'<PLATE>'`, color `'<hex>'`, colorDark `'<hex>'`, 5 checklist items, cursorText `'<Text> ↗'`), add its projects in `src/data/projects.ts`, and optionally add a nav shortcut in `NAV_LINKS` inside `src/data/links.ts`. Verify `DoorsSection.astro` (`--door-cols`) lays out all 5 doors cleanly on desktop and mobile."

### Replace Portrait Placeholder with Real Photo
> "I placed my cutout portrait at `public/images/portrait.webp`. Confirm `PROFILE.portrait.imagePath` in `src/data/profile.ts` points to `'/images/portrait.webp'` (or update it to my filename), verify `Hero.astro` renders `<img>` cleanly with zero console errors, and adjust `object-position` in `.fig__img` inside `src/styles/hero.css` if needed."

### Add / Edit a Story Milestone or Ability Card Stat
> "Update `TIMELINE` in `src/data/timeline.ts` to add/edit the milestone `<Title>` (`<DateRange>`, year `'<YYYY>'`, org `'<Org>'`, bullets `[...]`). Also update `PROFILE.abilityCard.stats` / `skills` in `src/data/profile.ts` to reflect `<new metric>`."

### Add LinkedIn, Resume PDF, or Form Backend
> "Update `src/data/links.ts` with `linkedin: '<url>'`, `resumeUrl: '/resume.pdf'`, and configure `formProvider: 'web3forms'` (or `'formspree'`), `formEndpoint`, and `web3formsAccessKey` so the `#contactForm` submits directly without opening `mailto:`."

### Change Colors, Fonts, Spacing, or Dark-Mode Tokens
> "In `src/styles/tokens.css`, update `<token name>` (for example `--background`, `--hero-from`, `--wall`, `--footer-bg`, or `html[data-mode=\"dark\"]` overrides) while keeping warm-stone/charcoal editorial contrast and avoiding pure `#FFFFFF`/`#000000` page backgrounds. Verify both Light and Dark modes."

### Tune, Add, or Disable PC Mouse-Hover Animations, 3D Tilts & Flip Speeds
> "In `src/styles/tokens.css` and `src/scripts/hover-pc.ts`, tune `--door-hover-tilt` (currently `-6deg`), `--door-handle-hover` (`-12deg`), `--door-sibling-dim` (`0.14`), `MAGNETIC_STRENGTH` (`0.22`), or `CARD_TILT_MAX` (`14`). To adjust the Hero flip notebook speed, change `FLIP_DURATION` and `HOLD_DURATION` in `src/scripts/notebook.ts`. Keep all desktop hover behaviors strictly inside `@media (hover: hover) and (pointer: fine)`."

### Change Scroll Behavior or Mobile Carousel Layout
> "Adjust mobile door card width or scroll-snap padding inside `@media (max-width: 639.98px)` in `src/styles/doors.css` (`.unit { flex: 0 0 64vw; }`), or tune Story active-chapter trigger margins (`rootMargin`) in `src/scripts/story.ts`."

---

## 4. Non-Negotiable Guardrails for Future Agents

1. **Preserve the Warm-Stone / Charcoal Palette**: Never use pure `#FFFFFF` or `#000000` page backgrounds. Always use tokens in `src/styles/tokens.css` (`#E8E4E0` / `#F0ECE9` / `#F4F1EE` light; `#1A1818` / `#221F1F` / `#0F0E0E` dark) and `--fg-rgb` for alpha borders/text.
2. **Gate All Heavy Hover & Pointer Math to Desktop**: Keep hover choreography inside `@media (hover: hover) and (pointer: fine)` in `src/styles/hover-pc.css` and `window.matchMedia('(hover: hover) and (pointer: fine)')` (plus viewport/pointerType guards for cursor elements) in `src/scripts/hover-pc.ts`.
3. **Compositor-Only Animations (60fps Mobile)**: Only animate `transform`, `opacity`, `clip-path`, and lightweight inline SVG `stroke-dashoffset` / Bezier paths. Never animate `box-shadow`, `filter`, `width/height`, or `top/left`.
4. **Zero Idle CPU**: Never add `setInterval` polling loops or continuously spinning `requestAnimationFrame` loops. Keep `rAF` springs/cursors sleeping when idle, align the IST clock to minute boundaries, and pause off-screen/hidden loops via `IntersectionObserver` + `visibilitychange`.
5. **Preserve Accessibility & Reduced Motion**: Keep `@media (prefers-reduced-motion: reduce)` fallbacks in `src/styles/motion.css`, `>= 44px` touch targets on mobile interactive controls, `:focus-visible` rings, and keyboard/Escape support on all modals/drawers.
6. **Keep `cqi` Door Proportions & Overlapping Section Lips**: Maintain `container-type: inline-size` + `aspect-ratio: 1 / 2.25` on `.unit` in `src/styles/doors.css`, Hero's `border-radius: 0 0 2rem 2rem` overlap over `#works` (`margin-top: -2rem`), and Footer's `margin-top: -32px; border-radius: 2rem 2rem 0 0`.
