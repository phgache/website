# Tasks: Site immersif one-page La Réauté

**Input**: Design documents from `/specs/001-immersive-landing-page/`
**Prerequisites**: plan.md ✅ | spec.md ✅ | research.md ✅ | data-model.md ✅

**Tests**: Not requested — no test tasks generated (static site, no backend logic).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: User story this task belongs to (US1–US5)

---

## Phase 1: Setup

**Purpose**: Initialize the 3-file project structure with no build step.

- [X] T001 Create project structure: `index.html`, `css/styles.css`, `js/script.js`, `images/` (empty placeholder)
- [X] T002 Add CSS custom properties — palette (vert olive, beige, sable, ambre, crème lin, brun bois), typography tokens, spacing scale — in `css/styles.css`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: HTML document shell and JS bootstrap that all sections depend on.

**⚠️ CRITICAL**: All user story phases require this phase to be complete first.

> ⚠️ **SETUP REQUIRED BEFORE T014**: Register a free account at [formspree.io](https://formspree.io), create a form, and note the real `form_id`. Replace `{form_id}` in T014 with that value before implementing. T014 is blocked until this is done.

- [X] T003 Write HTML5 document shell with `<meta charset>`, `<meta viewport>`, Google Fonts `<link rel="preconnect">` (Playfair Display + Lato), and 5 empty `<section>` anchors (`#hero`, `#gite`, `#exterieur`, `#chevaux`, `#contact`) in `index.html`
- [X] T004 [P] Write CSS base reset (box-sizing, margin 0, scroll-behavior smooth) and import custom properties in `css/styles.css`
- [X] T005 [P] Write JS module bootstrap: DOMContentLoaded listener, `querySelectorAll` utilities, and `prefersReducedMotion` check in `js/script.js`

**Checkpoint**: Skeleton ready — all user story phases can now begin.

---

## Phase 3: User Story 1 — Découverte immersive (Priority: P1) 🎯 MVP

**Goal**: Deliver a fully scrollable one-page experience through all 5 sections with fade-in transitions. The visitor must perceive a coherent narrative arc (arrivée → immersion → reconnexion) from top to bottom.

**Independent Test**: Load the page and scroll from Hero to Contact — 5 distinct sections appear in order with smooth fade-in transitions. No pop-up or dissonant element interrupts the flow. Works with JavaScript disabled (content visible in degraded mode).

- [X] T006 [US1] Implement `#hero` section: fullscreen `<img>` (100vh) with `srcset` at 480w/800w/1200w/1920w from `photo-1505691938895-1758d7feb511`, `fetchpriority="high"`, `loading="eager"`, `alt="gîte nature Feneu"`, amber overlay via CSS pseudo-element, `<h1>` title, `<p>` subtitle in `index.html`
- [X] T007 [US1] Implement `#gite` section: diptyque layout with cuisine image (`photo-1505691723518-36a5ac3be353`, `alt="cuisine bois chaleureuse"`, `loading="lazy"`) + salon image (`photo-1493809842364-78817add7ffb`, `alt="salon cosy nature"`, `loading="lazy"`) and sensory prose paragraph in `index.html`
- [X] T008 [P] [US1] Implement `#exterieur` section: fullscreen image (`photo-1506744038136-46273834b3fb`, `alt="jardin calme campagne"`, `loading="lazy"`, `srcset` 4 widths), minimal text overlay on low-density zone in `index.html`
- [X] T009 [P] [US1] Implement `#chevaux` section: fullscreen image (`photo-1501706362039-c6e08e0eafc6`, `alt="cheval prairie nature"`, `loading="lazy"`, `srcset` 4 widths), philosophy paragraph (vocabulary: "prendre soin", "accompagner", "respecter") in `index.html`
- [X] T010 [US1] Implement `#contact` section skeleton in `index.html`: `<h2>` invitation title, reassuring subtitle, crème lin `#F5F0E8` background, address block (La Réauté, Feneu, 49460 Maine-et-Loire), map link `<a href="https://maps.google.com/?q=Feneu,+Maine-et-Loire,+France" target="_blank" rel="noopener noreferrer" class="map-link">Voir sur Google Maps →</a>` styled with `color: var(--vert-profond); text-decoration: underline; font-size: 0.9rem` in `css/styles.css`, empty `<form>` container
- [X] T011 [US1] Style all section layouts in `css/styles.css`: `.section--fullscreen` (100vh, object-fit cover, position relative), `.section--split` (CSS Grid 60/40 image/text, stacks on mobile), `.section--form` (max-width centered, crème background), fade-in base state (`opacity: 0; transform: translateY(20px)`)
- [X] T012 [US1] Implement `IntersectionObserver` fade-in: observe all `.fade-in` elements, on intersect add `.visible` class (`opacity: 1; transform: none; transition: 600ms ease`), respect `prefers-reduced-motion` — in `js/script.js` and corresponding CSS in `css/styles.css`; add no-JS fallback in `css/styles.css`: `@media (scripting: none) { .fade-in { opacity: 1; transform: none; } }` so content remains visible when JavaScript is disabled (FR-013, spec edge case)

**Checkpoint**: All 5 sections visible, narrative scroll works, fade-in animates, JS-off fallback verified.

---

## Phase 4: User Story 2 — Demande de réservation gîte (Priority: P1)

**Goal**: Hero CTA + fully functional contact form (Formspree) allowing a visitor to submit a stay request in under 2 minutes.

**Independent Test**: Click the hero CTA → smooth-scroll to #contact. Fill 5-field form → submit → thank-you message appears inline. Invalid fields show amber-colored bienveillant error messages. Form works with JS disabled (Formspree native redirect).

- [X] T013 [US2] Add hero CTA `<a href="#contact">` button ("Venir ressentir" or similar) with `.btn-primary` styles (background ambre doré `#C4956A`, text crème, padding comfortable, hover darken 10%) in `index.html` + `css/styles.css`
- [X] T014 [US2] Implement contact form (5 fields) inside `#contact` in `index.html`: `<input name="prenom" required minlength="2">`, `<input type="email" name="email" required>`, `<input type="tel" name="telephone">`, `<select name="motif" required>` (options: Séjour au gîte / Pension chevaux / Autre), `<textarea name="message" required minlength="10" maxlength="2000">`, submit button ("Envoyer ma demande") — `<form action="https://formspree.io/f/{form_id}" method="POST">`
- [X] T015 [US2] Style contact form in `css/styles.css`: stacked labels+inputs, crème background, brun bois border (#3D3229), ambre focus ring, tactile sizing (min-height 48px inputs), submit button `.btn-submit` matching `.btn-primary`, error state uses `#C4956A` (Ambre doré — constitution authority), NOT red
- [X] T016 [US2] Implement client-side validation in `js/script.js`: on `blur` per field — check `required`, `minlength`, email pattern; inject `<span class="field-error">` with bienveillant message (e.g. "Votre prénom nous permettra de vous répondre personnellement"); clear error on valid input
- [X] T017 [US2] Implement AJAX form submission in `js/script.js`: intercept `submit`, disable button + show discrete spinner, `fetch` POST to Formspree with `{ headers: { Accept: 'application/json' } }`, on success replace form with `<div class="form-success">` thank-you message, on network error show bienveillant fallback message with phone number placeholder

**Checkpoint**: Full reservation flow works end-to-end. Form accessible with JS off (Formspree native). Validation messages visible in amber.

---

## Phase 5: User Story 3 — Renseignement pension chevaux (Priority: P2)

**Goal**: Chevaux section fully communicates the bien-être animal philosophy, and the contact form explicitly supports pension inquiries.

**Independent Test**: Read the Chevaux section — the "à taille humaine, liberté, bien-être" message is clear. Go to contact form → select "Pension chevaux" motif → submit → confirmation received.

- [X] T018 [US3] Finalize `#chevaux` section text content in `index.html`: write the full philosophy paragraph (bien-être animal, pas de box, chevaux en liberté, taille humaine); optionally add a proprietor quote in a `<blockquote>`
- [X] T019 [US3] Verify "Pension chevaux" `<option>` exists in the motif `<select>` (added in T014); add hidden `<input name="_subject">` that dynamically updates with selected motif in `js/script.js` so Formspree email subject reflects the pension inquiry
- [X] T020 [P] [US3] Add a discrete scroll-down cue at the bottom of `#chevaux` section (text or icon) linking to `#contact` in `index.html` + `css/styles.css` (UX enhancement — not required for MVP acceptance)

**Checkpoint**: Chevaux section communicates pension philosophy. Form identifies pension vs. gîte requests distinctly.

---

## Phase 6: User Story 4 — Navigation mobile fluide (Priority: P2)

**Goal**: Full responsive experience on all screen sizes with a functional mobile navigation menu.

**Independent Test**: Load on a 375px viewport (3G throttled in Chrome DevTools) — all sections display correctly, no horizontal scroll, images adapt, form fields are touch-friendly (≥ 48px), hamburger menu opens/closes.

- [X] T021 [US4] Add sticky `<header>` with site name/logo and hamburger `<button aria-label="Menu">` (hidden on desktop) in `index.html`; add `<nav>` with anchor links to all 5 sections in `index.html`
- [X] T022 [US4] Write responsive CSS in `css/styles.css`: mobile-first base styles, breakpoints at `min-width: 768px` (tablet) and `min-width: 1200px` (desktop) — `.section--split` switches from stacked to grid at 768px, font sizes scale with `clamp()`, images keep aspect ratio
- [X] T023 [US4] Implement mobile menu toggle in `js/script.js`: hamburger click toggles `.nav-open` class on `<body>`, nav slides in/out with CSS transition, clicking a nav link closes the menu, `Escape` key closes the menu
- [X] T024 [P] [US4] Optimize form fields for mobile in `index.html`: `type="tel"` for phone, `inputmode="email"` on email, `autocomplete` attributes on all fields, ensure all inputs/textarea have `font-size: 16px` minimum to prevent iOS zoom

**Checkpoint**: Site fully usable on 375px mobile, images responsive, menu works, form touch-friendly.

---

## Phase 7: User Story 5 — Découverte via recherche locale (Priority: P3)

**Goal**: The site is indexable for "gîte Feneu" and "pension chevaux Maine-et-Loire" queries and presents compelling meta information in search results.

**Independent Test**: Validate HTML in W3C validator — semantic headings hierarchy (h1→h2→h3), landmark regions present. Inspect `<head>` — all required meta tags present with Feneu / Maine-et-Loire keywords.

- [X] T025 [US5] Add SEO meta tags in `<head>` of `index.html`: `<title>` (≤ 60 chars with "Gîte La Réauté – Nature & Pension de chevaux à Feneu"), `<meta name="description">` (≤ 160 chars with gîte Feneu and pension chevaux Maine-et-Loire), `<link rel="canonical">`, Open Graph `og:title`, `og:description`, `og:image` (hero Unsplash URL)
- [X] T026 [P] [US5] Add LocalBusiness JSON-LD structured data `<script type="application/ld+json">` in `index.html`: type `LodgingBusiness`, name, description, address (Feneu, 49460, Maine-et-Loire), `priceRange`, `amenityFeature` (pension chevaux), `image`
- [X] T027 [P] [US5] Audit and complete semantic HTML in `index.html`: confirm single `<h1>` in hero, `<h2>` for each section title, `<main>`, `<header>`, `<footer>` landmarks, `aria-label` on all icon buttons, `role="alert"` on form error containers

**Checkpoint**: W3C validation passes. All meta tags present. LocalBusiness schema valid (test via Google Rich Results Test).

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Performance optimization, accessibility audit, and final validation.

- [X] T028 [P] Add performance optimizations in `index.html`: `<link rel="preconnect" href="https://images.unsplash.com">`, `<link rel="dns-prefetch" href="https://formspree.io">`, `fetchpriority="high"` on hero `<img>` (confirm from T006), verify `loading="lazy"` on all non-hero images
- [X] T029 [P] Add skip-to-content link (`<a href="#main-content" class="skip-link">Aller au contenu</a>`) at top of `<body>`, visually hidden until focused, in `index.html` + `css/styles.css`; confirm `scroll-behavior: smooth` is in CSS and `prefers-reduced-motion` disables it
- [X] T030 Final validation: run Lighthouse audit (Performance ≥ 90, Accessibility ≥ 85), W3C HTML validator, W3C CSS validator; fix any blocking issues in `index.html`, `css/styles.css`, or `js/script.js`

---

## Dependencies

```text
Phase 1 → Phase 2 → Phase 3 (US1) → Phase 4 (US2) → Phase 5 (US3)
                              ↘ Phase 6 (US4) can start after Phase 3
                              ↘ Phase 7 (US5) can start after Phase 3
Phase 8 requires ALL phases complete
```

Independent stories (can run in parallel after Phase 3 is done):
- US3 (pension content, T018–T020) — different files from US4 and US5
- US4 (responsive/mobile, T021–T024) — different concerns from US3 and US5
- US5 (SEO meta, T025–T027) — purely additive to `<head>` and HTML semantics

## Parallel Execution Examples

### After Phase 3 checkpoint (US1 complete):

| Developer A | Developer B | Developer C |
|-------------|-------------|-------------|
| T013–T017 (US2 form + CTA) | T021–T024 (US4 mobile) | T025–T027 (US5 SEO) |

### Within phases:

- T003 (HTML shell) and T004 (CSS base) and T005 (JS bootstrap) — parallelizable (different files)
- T008 (Extérieur section) and T009 (Chevaux section) — parallelizable (same file, different sections, merge cleanly)
- T020 (Chevaux scroll cue) and T024 (Form mobile optimization) — parallelizable (different areas)
- T028 (performance), T029 (skip link) — parallelizable (different concerns)

## Implementation Strategy

### MVP (deliver value immediately)

Complete **Phase 1 + Phase 2 + Phase 3 (US1) + Phase 4 (US2)** = T001–T017

This delivers: a fully scrollable immersive site + functional contact form for gîte reservations. Core business goal met. Can be deployed and generate reservations from day 1.

### Increment 2 (full feature parity)

Add **Phase 5 (US3) + Phase 6 (US4) + Phase 7 (US5)** = T018–T027

Adds: pension chevaux channel, mobile navigation, SEO indexing.

### Final polish

**Phase 8** = T028–T030 — performance and accessibility hardening before public launch.

---

## Summary

| Metric | Value |
|--------|-------|
| **Total tasks** | 30 |
| **Phase 1 — Setup** | 2 tasks |
| **Phase 2 — Foundational** | 3 tasks |
| **Phase 3 — US1 Découverte immersive (P1)** | 7 tasks |
| **Phase 4 — US2 Réservation gîte (P1)** | 5 tasks |
| **Phase 5 — US3 Pension chevaux (P2)** | 3 tasks |
| **Phase 6 — US4 Navigation mobile (P2)** | 4 tasks |
| **Phase 7 — US5 Référencement local (P3)** | 3 tasks |
| **Phase 8 — Polish** | 3 tasks |
| **Parallelizable [P] tasks** | 14 tasks |
| **MVP scope (T001–T017)** | 17 tasks |
