# Abhishek S — Portfolio

A one-page portfolio built from Abhishek's resume, redesigned to match a
reference layout: a sticky nav bar, a split hero (intro copy + a floating
code card and video portrait inside a gradient glow), a quick-glance bento
row (About / Skills / Featured Projects / Stats), a scrolling tech marquee,
and full-detail sections for About, Skills, Projects, Experience, Education
& Certifications, and Contact.

Built with Next.js App Router, GSAP (entrance + scroll-triggered reveals),
and CSS Modules.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
app/
  layout.js              Root layout, global font + metadata
  page.js                Composes every section in order
  globals.css             Design tokens: color, type, spacing
components/
  Nav.jsx / .module.css              Sticky nav bar, scroll-spy active link, Download CV
  Hero.jsx / .module.css             Split hero: intro copy, code card, video portrait, floating skill badges
  BentoOverview.jsx / .module.css    Quick-glance row: About / Skills / Featured Projects / Stats
  TechMarquee.jsx / .module.css      Infinite-scrolling technology strip
  About.jsx / .module.css            Full summary + quick-fact stat grid
  Skills.jsx / .module.css           All 8 skill categories from the resume as chips
  Projects.jsx / .module.css         FreelanceHub (featured) + Student Management System, in full detail
  Experience.jsx / .module.css       Vertical timeline: Cognifyz internship + Mahendra Next Wealth
  Education.jsx / .module.css        MCA / B.Sc. Physics + the in-progress Udemy certification
  Contact.jsx / .module.css          Email, phone, location, footer
  gsapConfig.js                      Registers GSAP's ScrollTrigger plugin once, client-side
public/
  Abhishek_S_Resume.pdf   Powers the nav bar's "Download CV" button
  videos/hero-video.mp4   The uploaded talking-head video, used as the hero portrait
  videos/poster.jpg       A extracted frame used as the video's poster image
```

## Design tokens

- **Palette** — near-black base (`#06060a`), a signature pink→purple→blue
  gradient (`#ec4899` → `#a855f7` → `#3b82f6`) used for the name accent,
  buttons, and stat numbers, with off-white text and muted grey for
  secondary copy.
- **Type** — Poppins (bold, 700/800) for display headings and the hero
  name, Inter for body copy, JetBrains Mono for tags, code-card text, and
  the marquee eyebrow.

## Content notes — please review before publishing

- **FreelanceHub now links to the real demo and source** — `https://ornate-pie-d1d6ca.netlify.app/` and
  `https://github.com/Abhishek-1805/Freelancehub` — in `Projects.jsx`.
- The GitHub icon in the hero socials and the Contact section now points to
  `https://github.com/Abhishek-1805` (inferred from the FreelanceHub repo
  URL) — double check this is actually your profile, not just the repo
  owner, and update if not.
- Still placeholders you should replace:
  - `Contact.jsx` — the "LinkedIn" link uses `href="#"`.
  - `Hero.jsx` — the LinkedIn social icon points at the generic
    `linkedin.com` homepage.
  - `Nav.jsx` — "Download CV" points at the bundled resume PDF; swap the
    file if you'd like a different version.
  - Student Management System still has no demo/source links since none
    were provided.
- The bento row's skill percentages (Java 90%, etc.) are illustrative
  proficiency indicators, not figures from the resume.

## Ambient background & nav redesign

- **AmbientField.jsx** — a fixed, full-viewport `<canvas>` rendered once in
  `layout.js`, sitting behind every section. It's a denser, brighter
  field than a typical "subtle" starfield on purpose: ~150–170
  drifting particles (mostly white, with pink/purple/blue accents pulled
  from the site's gradient), a portion of them larger with a soft glow
  (`shadowBlur`), all gently drifting downward/sideways with a twinkle,
  plus 6 large soft bokeh glows floating on a slow sine drift. Section
  backgrounds use a much more transparent "veil" now
  (`--color-void-veil` / `--color-void-soft-veil`, 50% opacity, down
  from the earlier 76–82%) so the field is clearly visible as you
  scroll, not just hinted at. The main card containers (bento cards,
  project cards, education cards) got `backdrop-filter: blur(14px)` so
  they read as glass sitting over the particle field rather than flat
  panels. It's `pointer-events: none` throughout and draws a single
  static frame for `prefers-reduced-motion`.
- **Nav.jsx** — restyled with a thin gradient scroll-progress bar under
  the bar, a pulsing gradient glow behind the "AS" logo mark, animated
  underline hovers/active states on each link, a gradient-fill "Download
  CV" button, and a slide-down mobile menu (hamburger toggle) below
  860px so navigation isn't lost on small screens.

## Intro loader & glitter effects

- **IntroLoader.jsx** — a fixed, full-screen intro shown once when the
  page first loads (mounted in `layout.js`, above everything else),
  ~3.5 seconds total. It now follows a "Welcome to / ABHISHEK /
  PORTFOLIO" layout: a cursive "Welcome to" line, the bracketed,
  neon-glowing "ABHISHEK" title with each letter flipping in in 3D, a
  "PORTFOLIO" subtitle, a short tagline with colored keywords, a row of
  five small icons, an "Explore · Discover · Experience" line, and a
  bouncing scroll chevron — all layered over drifting neon glow blobs, a
  soft retro "sun," a 3D-perspective grid horizon, corner dot-grids, and
  two large blurred ribbon shapes. Two concentric glowing rings frame
  the name and a soft light burst flashes right as the letters land.
  Body scroll is locked while it's showing, and `prefers-reduced-motion`
  skips the choreography and dismisses almost immediately.
- **Glitter name** — in `Hero.jsx`/`Hero.module.css`, "Abhishek S" now has
  a slow shimmering light-sweep across the text (`@keyframes
  shimmerSweep`, on an animated `background-position`) plus three small
  twinkling sparkle icons around it, each on its own delay so they don't
  flash in sync.
- **Extra polish throughout** — the bento, project, and education cards
  now lift and tilt slightly in 3D on hover
  (`perspective()`/`rotateX()` + a deeper shadow), and the hero's "View
  My Work" button has a continuous diagonal shine sweep.

## Hero name, role, and skill badges

- **Color-changing name** — "Abhishek S" now has both a shimmering light
  sweep and a slow continuous hue-shift (`@keyframes hueDrift`) so its
  gradient colors drift over time, not just once.
- **Swiping role rotator** — the "Java Developer" line under the name now
  cycles through four roles (`Java Developer`, `Backend Engineer`, `REST
  API Builder`, `Problem Solver`), each swiping in with a 3D
  rotate+blur transition and its own gradient color shift, looping every
  ~2.4s (`RoleRotator` in `Hero.jsx`).
- **3D floating skill badges** — the Java / Spring Boot / MySQL / React /
  Git & GitHub badges on the right now each have a small generic icon,
  float gently up and down on staggered timers, and tilt in 3D
  (`perspective` + `rotateY/rotateX`) on hover.

## Auto mute/unmute on scroll

- The hero video auto-mutes the moment it scrolls out of view and
  auto-restores sound when you scroll back to the Home section
  (`IntersectionObserver` in `Hero.jsx`), on top of the manual
  mute/unmute button that was already there.
- **Browser caveat worth knowing:** browsers only allow audio to start
  playing after a real click, so the very first time you visit you'll
  still need to tap the mute button once yourself. After that first tap,
  the auto mute/restore on scroll works normally for the rest of the
  session.

## Hero video notes

- The hero portrait video starts muted (autoplay requires this in every
  browser) with a glass mute/unmute button in its bottom-right corner —
  the source file does have an audio track, it just needs a tap to enable.
- The portrait frame has a slow "breathing" scale animation (`Hero.module.css`,
  `@keyframes breathe`) so it feels alive rather than static; it's
  disabled automatically for people with `prefers-reduced-motion` set.
