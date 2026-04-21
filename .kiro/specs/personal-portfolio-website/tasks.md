# Implementation Plan: Personal Portfolio Website

## Overview

Build a static single-page portfolio using plain HTML, CSS, and vanilla JavaScript — no build tools or frameworks. Implementation proceeds section by section, wiring animations and navigation last.

## Tasks

- [x] 1. Set up project structure and global styles
  - Create `portfolio/index.html` with semantic HTML skeleton: `<nav>`, and all 7 `<section>` elements with correct `id` attributes (`hero`, `about`, `strengths`, `skills`, `projects`, `goals`, `contact`)
  - Create `portfolio/styles.css` with `:root` custom properties (`--bg: #0a0a0a`, `--surface`, `--accent: #64ffda`, `--text`, `--text-muted`, `--font`, `--transition`), CSS reset, and base typography using Inter via Google Fonts CDN
  - Create `portfolio/main.js` as an empty module (linked at bottom of `<body>`)
  - Apply `background: var(--bg)` and `color: var(--text)` to `body`
  - Add consistent `padding` or `margin` between sections so no two sections appear visually crowded
  - Ensure all text colors meet WCAG AA contrast ratio against `#0a0a0a` background
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

- [x] 2. Implement Navbar
  - [x] 2.1 Build the Navbar HTML and base styles
    - Add `<nav>` with `position: fixed; top: 0; z-index: 100` and semi-transparent background (`rgba(10,10,10,0.9)`) with `backdrop-filter: blur(8px)`
    - Add `<a>` links for all 7 sections (Hero, About, Strengths, Skills, Projects, Goals, Contact); style with `color: var(--accent)` and underline indicator on `.active` class
    - Apply hover transition of 150–300ms on all nav links
    - _Requirements: 8.1, 8.2, 8.4, 11.4_
  - [x] 2.2 Implement hamburger menu for mobile
    - Add hamburger `<button>` with `aria-expanded` attribute; hide nav links on `< 768px`, show hamburger button
    - In `main.js`: toggle `.open` class on nav menu and update `aria-expanded` on button click; close menu when any nav link is clicked
    - _Requirements: 8.5, 10.2, 10.4_
  - [x] 2.3 Implement smooth scroll and active-link highlighting
    - In `main.js`: prevent default on nav link click, call `scrollIntoView({ behavior: 'smooth' })` on the target section
    - In `main.js`: use `IntersectionObserver` (threshold 0.5) on all `<section>` elements; on intersection remove `.active` from all nav links then add `.active` to the link whose `href` matches the intersecting section's `id`
    - _Requirements: 8.3, 8.4_
  - [ ]* 2.4 Write property test for active nav link uniqueness
    - **Property 2: Active nav link is always unique**
    - Simulate scrolling through all sections and assert that at most one nav link has `.active` at any time (cardinality 0 or 1)
    - **Validates: Requirements 8.4**
  - [ ]* 2.5 Write property test for nav links resolving to existing section IDs
    - **Property 4: All nav links resolve to existing section IDs**
    - Assert that for every `<a href="#...">` in the navbar, a DOM element with that `id` exists in the document
    - **Validates: Requirements 8.2**

- [x] 3. Implement Hero Section
  - Add content: `<h1>` with owner's name (most visually prominent element), subtitle `<p>` "Engineering Student | Problem Solver | Future Innovator" in `color: var(--accent)`, tagline `<p>` "I build my skills through discipline, curiosity, and a commitment to understanding complex systems." in muted color, and a Scroll_Indicator element (animated bouncing chevron/arrow) at the bottom of the viewport
  - Style with `min-height: 100vh`, Flexbox column centering, fluid `clamp(2.5rem, 6vw, 5rem)` font size for `<h1>`
  - Add `@keyframes` bounce animation to the Scroll_Indicator
  - In `main.js`: on Scroll_Indicator click, smoothly scroll to `#about` section
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_

- [x] 4. Implement About Section
  - Add the verbatim biography paragraph: "I am an engineering student at Manav Rachna University, studying on a fully funded scholarship. I focus on building strong analytical and problem-solving skills through consistent practice and deep understanding of technical concepts. I approach challenges methodically and see them as opportunities to grow. My goal is to continuously improve and apply my knowledge to meaningful, real-world problems."
  - Wrap the keywords "analytical", "problem-solving", and "deep understanding" in `<span class="accent">` to highlight them with `color: var(--accent)`
  - Add `.fade-in` class to the section content element
  - _Requirements: 2.1, 2.2, 2.3_

- [x] 5. Implement Strengths Section
  - Render all 6 strength cards (title + one-line description) inside a CSS Grid container: `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))`
    - Analytical Thinking — Breaking down complex problems into clear, logical steps.
    - Discipline & Consistency — Maintaining steady progress through structured habits.
    - Problem-Solving — Finding effective solutions through methodical reasoning.
    - Curiosity-Driven Learning — Pursuing deep understanding beyond surface-level knowledge.
    - Adaptability — Adjusting approach and mindset when facing new challenges.
    - Communication — Expressing ideas clearly and concisely in technical and non-technical contexts.
  - Style each card with `border: 1px solid rgba(100,255,218,0.15)` and padding; add hover effect that brightens the border
  - Add `.fade-in` and `.stagger-N` classes (N = 1–6) to each card for staggered animation
  - Ensure grid collapses to single column on `< 768px`
  - _Requirements: 3.1, 3.2, 3.3_

- [x] 6. Implement Skills Section
  - Build two-column Flexbox layout with "Technical" heading + `<ul>` (Python, Mathematics, Core Engineering Fundamentals) and "Soft Skills" heading + `<ul>` (Critical Thinking, Time Management, Communication, Independent Learning)
  - Add `.fade-in` class to section content; add `@media (max-width: 767px)` rule to collapse to single stacked column
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [x] 7. Implement Projects Section
  - Add two project cards:
    - "Python Problem-Solving Programs" with a brief description
    - "Mathematical Analysis" with a brief description
  - Style cards with a subtle border; add hover effect: border color shifts to `var(--accent)` and `transform: translateY(-4px)` with 150–300ms transition
  - Add `.fade-in` class to each card
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [x] 8. Implement Goals Section
  - Add the goals statement paragraph: "I aim to pursue advanced studies at ETH Zurich and contribute to innovation in engineering and technology."
  - Wrap "ETH Zurich" in `<span class="accent">` to highlight it with `color: var(--accent)`
  - Add `.fade-in` class to section content
  - _Requirements: 6.1, 6.2, 6.3_

- [x] 9. Implement Contact Section
  - Add a placeholder email address as `<a href="mailto:placeholder@example.com">` in clearly readable format
  - Add GitHub and LinkedIn as SVG inline icon links with `target="_blank" rel="noopener noreferrer"`
  - Style with generous whitespace and minimal layout; apply hover transition (color → `var(--accent)`, 150–300ms) to all links
  - Ensure all interactive elements meet the 44×44 CSS pixel minimum tap target size
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 10.4_

- [x] 10. Checkpoint — Ensure sections render correctly
  - Verify all 7 sections display their content correctly in a browser
  - Verify accent color highlights appear in About, Goals, and nav active state
  - Ask the user if any content or layout adjustments are needed before wiring animations.

- [x] 11. Implement scroll animations and reduced-motion support
  - [x] 11.1 Wire IntersectionObserver for fade-in animations
    - In `main.js`: observe all `.fade-in` elements; on intersection (threshold 0.15) add `.visible` class then call `unobserve` on the element
    - In `styles.css`: define `.fade-in` initial state (`opacity: 0; transform: translateY(20px)`) and `.fade-in.visible` final state (`opacity: 1; transform: translateY(0); transition: opacity 600ms ease, transform 600ms ease`)
    - Define `.stagger-N` classes with `animation-delay: calc(N * 100ms)` for N = 1–6
    - _Requirements: 2.3, 3.3, 4.4, 5.5, 6.3, 11.1, 11.2_
  - [ ]* 11.2 Write property test for fade-in fires exactly once
    - **Property 1: Fade-in fires exactly once per element**
    - Simulate viewport entry twice for the same `.fade-in` element; assert `.visible` is added only once and `unobserve` is called after the first trigger
    - **Validates: Requirements 11.1**
  - [x] 11.3 Implement prefers-reduced-motion support
    - Add `@media (prefers-reduced-motion: reduce)` block in `styles.css` that sets `transition: none !important` and `animation: none !important` on all animated elements
    - _Requirements: 11.3_
  - [ ]* 11.4 Write property test for reduced-motion disables animations
    - **Property 3: Reduced-motion disables animations**
    - Assert that under `prefers-reduced-motion: reduce`, no site-applied `transition-duration` or `animation-duration` is non-zero on any element
    - **Validates: Requirements 11.3**

- [x] 12. Verify responsive layout at breakpoints
  - [x] 12.1 Audit and fix all responsive breakpoints
    - Confirm Strengths grid, Skills columns, and Navbar all collapse correctly at exactly 768px boundary (single-column at 767px, multi-column at 768px)
    - Confirm all sections render correctly from 320px to 2560px viewport width
    - Confirm fluid typography via `clamp()` remains legible at all supported widths
    - _Requirements: 10.1, 10.2, 10.3_
  - [ ]* 12.2 Write property test for responsive layout threshold consistency
    - **Property 5: Responsive layout thresholds are consistent**
    - Assert that at 767px all multi-column layouts (Strengths grid, Skills columns, Navbar links) are single-column and at 768px they are multi-column; no broken intermediate state at the boundary
    - **Validates: Requirements 3.2, 4.5, 8.5, 10.2**

- [x] 13. Final checkpoint — Ensure all tests pass
  - Ensure all automated tests pass
  - Verify touch targets are ≥ 44×44 CSS pixels on all interactive elements (nav links, hamburger button, project cards, contact links)
  - Verify text contrast meets WCAG AA on all sections
  - Ask the user if questions arise.
  - _Requirements: 9.5, 10.4_

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties defined in the design
- Unit tests validate specific examples and edge cases
