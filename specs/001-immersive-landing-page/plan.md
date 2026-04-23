# Implementation Plan: Site immersif one-page La Réauté

**Branch**: `001-immersive-landing-page` | **Date**: 2026-03-31 | **Spec**: [specs/001-immersive-landing-page/spec.md](../001-immersive-landing-page/spec.md)
**Input**: Feature specification from `/specs/001-immersive-landing-page/spec.md`

## Summary

Site vitrine statique one-page pour La Réauté (Gîte & Pension de chevaux, Feneu). Le site comporte 5 sections immersives (Hero, Le Gîte, Extérieur, Chevaux, Contact) avec défilement vertical fluide, images Unsplash plein écran et formulaire de contact. Stack : HTML5 sémantique + CSS3 (custom properties, Grid/Flexbox) + Vanilla JavaScript. Aucun framework, aucun build step. Formulaire géré par service tiers (Formspree). Hébergement statique.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES2020+ (vanilla, no transpiler)
**Primary Dependencies**: Aucune dépendance runtime. Formspree (service tiers) pour le formulaire. Google Fonts pour la typographie (Playfair Display + Lato).
**Storage**: N/A (site statique, pas de base de données)
**Testing**: Lighthouse CLI (performance ≥ 90, accessibility ≥ 85), validation W3C HTML/CSS, tests manuels mobile (Chrome DevTools device emulation)
**Target Platform**: Navigateurs web modernes (Chrome, Safari, Firefox, Edge — 2 dernières versions). Mobile-first.
**Project Type**: Site web statique (vitrine)
**Performance Goals**: Lighthouse Performance ≥ 90, First Contentful Paint < 1.5s, Largest Contentful Paint < 3s sur 3G
**Constraints**: Mobile-first, < 3s chargement 3G, pas de framework JS, simple à maintenir par non-technique, pas de build step
**Scale/Scope**: 1 page, 5 sections, ~3 fichiers source (HTML + CSS + JS), images Unsplash via URL

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principe | Statut | Vérification |
|----------|--------|--------------|
| I. Immersion Émotionnelle | PASS | Images plein écran, palette ambrée, transitions douces, aucun pop-up |
| II. Simplicité Radicale | PASS | One-page, 3 fichiers source, 0 dépendances runtime, 1 clic max vers CTA |
| III. Authenticité & Ton | PASS | Contenu doux/inspirant/immersif prévu, aucun superlatif marketing |
| IV. Mobile-First & Performance | PASS | HTML/CSS mobile-first, images responsive srcset via Unsplash params, lazy loading, Lighthouse ≥ 90 ciblé |
| V. Conversion Douce | PASS | CTA visible non intrusif, formulaire ≤ 5 champs, motif sélectionnable (gîte/pension/autre) |
| VI. Respect du Vivant | PASS | Image chevaux en liberté, vocabulaire bienveillant, pas de mise en scène artificielle |

**GATE RESULT: ALL PASS — proceeding to Phase 0.**

## Project Structure

### Documentation (this feature)

```text
specs/001-immersive-landing-page/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (skipped — no external API)
├── checklists/
│   └── requirements.md  # Quality checklist
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
index.html               # Page unique — HTML5 sémantique, 5 sections
css/
└── styles.css            # Feuille de style unique — custom properties, Grid/Flexbox
js/
└── script.js             # JS vanilla — smooth scroll, menu mobile, lazy fade-in, form validation
images/                   # Répertoire réservé pour les photos réelles (futures)
```

**Structure Decision**: Structure plate à la racine du dépôt — 3 fichiers source + 1 dossier images. Pas de bundler, pas de dossier `src/`, pas de `dist/`. La simplicité de la structure reflète le principe II (Simplicité Radicale) et garantit la maintenabilité par un non-technique.

## Complexity Tracking

> Aucune violation de constitution détectée. Tableau vide.
