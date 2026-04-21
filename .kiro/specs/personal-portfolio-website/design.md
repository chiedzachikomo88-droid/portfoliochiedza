# Design Document: Personal Portfolio Website

## Overview

A static single-page application (SPA) built with plain HTML, CSS, and vanilla JavaScript. No build tools or frameworks are required — the site is a single `index.html` with a linked `styles.css` and `main.js`. The design follows a dark minimal aesthetic inspired by Brittany Chiang's portfolio, using a neon-green accent color (`#64ffda`) on a near-black background (`#0a0a0a`).

---

## Architecture

### Technology Stack

- **HTML5** — Semantic markup, single `index.html`
- **CSS3** — Custom properties, Flexbox, CSS Grid, `@media` queries, `@keyframes` animations
- **Vanilla JavaScript (ES6+)** — IntersectionObserver for scroll animations, smooth-scroll, active-nav highlighting, hamburger menu toggle
- **Font** — Inter (loaded via Google Fonts CDN)
- **Icons** — SVG inline icons for GitHub and LinkedIn

### File Structure

```
portfolio/
├── index.html
├── styles.css
└── main.js
```

### Section Order (DOM)

1. `<nav>` — Navbar
2. `<section id="hero">` — Hero
3. `<section id="about">` — About
4. `<section id="strengths">` — Strengths
5. `<section id="skills">` — Skills
6. `<section id="projects">` — Projects
7. `<section id="goals">` — Goals
8. `<section id="contact">` — Contact

---

## Component Designs

### Navbar

- Fixed to top (`position: fixed; top: 0`), full width, `z-index: 100`
- Background: semi-transparent dark (`rgba(10,10,10,0.9)`) with `backdrop-filter: blur(8px)`
- Contains `<a>` links for all 7 sections
- Active link styled with `color: var(--accent)` and an underline indicator
- On viewports < 768px: links hidden, hamburger button shown; clicking toggles a dropdown/drawer
- Smooth scroll on link click via `scroll-behavior: smooth` on `<html>` or JS `scrollIntoView`

### Hero Section

- `min-height: 100vh`, centered content via Flexbox column
- Name: `<h1>`, largest font size (~clamp(2.5rem, 6vw, 5rem))
- Subtitle: `<p>` with accent color
- Tagline: `<p>` muted color
- Scroll indicator: animated bouncing chevron/arrow at bottom, clicking scrolls to About

### About Section

- Single paragraph, max-width ~700px, centered or left-aligned
- Keywords ("analytical", "problem-solving", "deep understanding") wrapped in `<span class="accent">` for color highlight
- Fade-in on viewport entry

### Strengths Section

- CSS Grid: `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))`
- Each card: border `1px solid rgba(100,255,218,0.15)`, padding, hover border brightens
- Staggered fade-in via `animation-delay` on each card

### Skills Section

- Two-column Flexbox layout (Technical | Soft Skills)
- Each column: heading + unordered list
- On < 768px: stacks to single column
- Fade-in on viewport entry

### Projects Section

- Flex or Grid of cards, minimum 2 cards
- Each card: title, description, subtle border; hover → border color shifts to accent, slight `translateY(-4px)`
- Fade-in on viewport entry

### Goals Section

- Short statement paragraph
- "ETH Zurich" wrapped in `<span class="accent">`
- Fade-in on viewport entry

### Contact Section

- Email as `<a href="mailto:...">`, GitHub and LinkedIn as icon links opening in new tab
- Generous padding, minimal layout
- All links have hover transition (color → accent)

---

## CSS Architecture

### Custom Properties (`:root`)

```css
:root {
  --bg: #0a0a0a;
  --surface: #112240;
  --accent: #64ffda;
  --text: #ccd6f6;
  --text-muted: #8892b0;
  --font: 'Inter', sans-serif;
  --transition: 150ms ease;
}
```

### Animation Classes

- `.fade-in` — initial state: `opacity: 0; transform: translateY(20px)`
- `.fade-in.visible` — final state: `opacity: 1; transform: translateY(0); transition: opacity 600ms ease, transform 600ms ease`
- `.stagger-N` — `animation-delay: calc(N * 100ms)` for staggered cards
- `@media (prefers-reduced-motion: reduce)` — disables all transitions and animations

### Responsive Breakpoints

- `< 768px`: single-column layouts, hamburger nav, stacked skills
- `>= 768px`: multi-column grids, full nav links

---

## JavaScript Modules (in `main.js`)

### 1. Scroll Animation (IntersectionObserver)

```
observe all elements with class .fade-in
when element intersects viewport (threshold 0.15):
  add class .visible to element
  unobserve element (animate once)
```

### 2. Active Navigation Highlighting

```
observe all <section> elements
when section intersects viewport (threshold 0.5):
  remove .active from all nav links
  add .active to nav link whose href matches section id
```

### 3. Smooth Scroll

```
for each nav link:
  on click:
    prevent default
    scrollIntoView({ behavior: 'smooth' })
```

### 4. Hamburger Menu Toggle

```
on hamburger button click:
  toggle .open class on nav menu
  toggle aria-expanded attribute
on nav link click (mobile):
  close menu
```

### 5. Scroll Indicator Click

```
on scroll indicator click:
  scroll to #about section smoothly
```

---

## Correctness Properties

### Property 1: Fade-in fires exactly once per element

For every `.fade-in` element, the `.visible` class is added at most once (the observer unobserves after first intersection). Re-scrolling past the element does not re-trigger the animation.

### Property 2: Active nav link is always unique

At any point in time, at most one nav link has the `.active` class. The set of active links has cardinality 0 or 1.

### Property 3: Reduced-motion disables animations

When `prefers-reduced-motion: reduce` is active, no element has a non-zero `transition-duration` or `animation-duration` applied by the site's stylesheet.

### Property 4: All nav links resolve to existing section IDs

For every `<a>` in the navbar, the `href` attribute value (e.g. `#about`) corresponds to an element `id` that exists in the DOM.

### Property 5: Responsive layout thresholds are consistent

At viewport width 767px all multi-column layouts collapse to single column. At viewport width 768px all multi-column layouts are active. No layout is in an intermediate broken state at the boundary.
