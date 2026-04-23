# Research: Site immersif one-page La Réauté

**Branch**: `001-immersive-landing-page` | **Date**: 2026-03-31

## R1 — Service de soumission de formulaire

**Contexte** : Le site est 100% statique (pas de backend). Le formulaire de contact doit envoyer un email au propriétaire du lieu sans nécessiter de serveur.

**Decision** : Formspree (plan gratuit)

**Rationale** :
- Aucune dépendance côté client (simple `action` sur le `<form>`)
- Fonctionne sans JavaScript (dégradation gracieuse si JS désactivé)
- Plan gratuit : 50 soumissions/mois — largement suffisant pour un site vitrine local
- Pas de configuration serveur, pas de clé API côté client exposée
- Supporte la redirection vers une page de confirmation ou le remplacement AJAX
- Compatible avec la validation HTML5 native

**Alternatives considérées** :
| Alternative | Rejetée parce que |
|-------------|-------------------|
| Netlify Forms | Couple le formulaire à l'hébergeur Netlify, réduit la portabilité |
| EmailJS | Nécessite une clé API publique côté client et du JavaScript obligatoire |
| Backend custom (Node/PHP) | Violation du principe II (Simplicité Radicale) — complexité inutile |
| Mailto: link | Mauvaise UX, pas de tracking, pas de champs structurés |

**Implémentation** :
- `<form action="https://formspree.io/f/{form_id}" method="POST">` avec fallback AJAX pour le message de confirmation sans redirection
- Le `{form_id}` sera fourni par le propriétaire après inscription sur Formspree
- Validation côté client en HTML5 (`required`, `type="email"`) + JS pour les messages bienveillants
- En cas d'erreur réseau : message invitant à contacter par téléphone

---

## R2 — Hébergement statique

**Contexte** : Le site est un ensemble de fichiers statiques (HTML, CSS, JS, images Unsplash via URL). Il faut un hébergement simple, rapide, économique, avec HTTPS.

**Decision** : Netlify (plan gratuit) ou GitHub Pages — au choix du propriétaire

**Rationale** :
- Netlify : déploiement via drag & drop ou git push, HTTPS automatique, CDN global, plan gratuit suffisant
- GitHub Pages : si le dépôt est déjà sur GitHub, activation en 1 clic
- Les deux options répondent aux contraintes : gratuit, rapide, simple à maintenir, CDN intégré
- Pas de configuration serveur, pas de base de données

**Alternatives considérées** :
| Alternative | Rejetée parce que |
|-------------|-------------------|
| Vercel | Surdimensionné pour un site sans framework |
| Hébergement mutualisé OVH | Configuration FTP/SFTP plus complexe à maintenir |
| AWS S3 + CloudFront | Complexité de configuration inutile |

---

## R3 — Stratégie d'images (Unsplash)

**Contexte** : Le brief demande d'utiliser les URLs Unsplash directement. Les images servent de placeholders d'ambiance en attendant les photos réelles du lieu.

**Decision** : Utiliser les URLs Unsplash avec paramètres de redimensionnement via l'API Unsplash Source

**Rationale** :
- Unsplash autorise l'utilisation gratuite des images (licence Unsplash)
- L'API Source permet de spécifier largeur/qualité/format dans l'URL : `?w=1920&q=80&fm=webp`
- Permet de servir différentes tailles via `srcset` sans pipeline de build
- CDN Unsplash performant (images.unsplash.com sert via Imgix CDN)
- Les URLs seront facilement remplaçables par des images locales dans `/images/` quand les photos réelles arriveront

**Implémentation srcset** :
```html
<img
  src="https://images.unsplash.com/photo-{id}?w=800&q=80"
  srcset="
    https://images.unsplash.com/photo-{id}?w=480&q=75 480w,
    https://images.unsplash.com/photo-{id}?w=800&q=80 800w,
    https://images.unsplash.com/photo-{id}?w=1200&q=80 1200w,
    https://images.unsplash.com/photo-{id}?w=1920&q=80 1920w
  "
  sizes="100vw"
  loading="lazy"
  alt="..."
>
```
- Hero : `loading="eager"` + `fetchpriority="high"` (au-dessus de la ligne de flottaison)
- Toutes les autres : `loading="lazy"`

---

## R4 — Chargement des polices (Google Fonts)

**Contexte** : La constitution prescrit une serif pour les titres (Playfair Display ou Cormorant Garamond) et une sans-serif humaniste pour le corps (Lato ou Source Sans 3).

**Decision** : Google Fonts avec `<link rel="preconnect">` + `font-display: swap`

**Rationale** :
- Google Fonts est gratuit, CDN rapide, aucune configuration
- `font-display: swap` évite le FOIT (Flash of Invisible Text) — le texte s'affiche immédiatement en police système puis swipe
- Preconnect réduit la latence DNS/SSL
- 2 familles (Playfair Display 400/700 + Lato 400/700) = ~80 KB total avec subsetting latin

**Polices retenues** :
| Rôle | Police | Poids |
|------|--------|-------|
| Titres (h1, h2) | Playfair Display | 400, 700 |
| Corps, sous-titres, CTA | Lato | 400, 700 |

**Alternatives considérées** :
| Alternative | Rejetée parce que |
|-------------|-------------------|
| Self-hosted fonts | Nécessite un build step pour subsetting, complexifie la maintenance |
| System fonts only | Perd l'identité visuelle serif/sans-serif définie par la DA |
| Variable fonts | Taille supérieure, support navigateur ancien inégal |

**Implémentation** :
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Playfair+Display:wght@400;700&display=swap" rel="stylesheet">
```

---

## R5 — Smooth scroll et animations au défilement

**Contexte** : Le site utilise un défilement fluide vers les ancres (CTA → Contact) et des animations fade-in au scroll.

**Decision** : `scroll-behavior: smooth` en CSS + `IntersectionObserver` en JS pour les fade-in

**Rationale** :
- `scroll-behavior: smooth` est natif CSS, 0 dépendance, supporté par tous les navigateurs modernes
- `IntersectionObserver` est performant (pas de listener `scroll` coûteux), supporté depuis Chrome 58 / Safari 12.1 / Firefox 55
- Fallback dégradation gracieuse : sans JS, les éléments sont visibles par défaut (pas d'`opacity: 0` en CSS seul)

**Implémentation** :
- CSS : `html { scroll-behavior: smooth; }`
- JS : observer les sections avec `threshold: 0.1`, ajouter une classe `.visible` qui déclenche `opacity: 1` + `translateY(0)` avec `transition: opacity 0.8s ease-out, transform 0.8s ease-out`
- Classe initiale `.fade-in` en JS uniquement (pas en CSS) pour que le contenu reste visible si JS est désactivé

---

## R6 — Menu mobile

**Contexte** : La spec prévoit une navigation mobile (hamburger menu) pour accéder rapidement aux sections.

**Decision** : Menu hamburger CSS + toggle JS minimal

**Rationale** :
- Navigation one-page : 5 liens d'ancre (Hero, Gîte, Extérieur, Chevaux, Contact)
- Sur desktop : navigation horizontale fixe en haut, discrète (fond semi-transparent)
- Sur mobile : icône hamburger → overlay plein écran avec liens centrés
- Toggle en JS pur : `classList.toggle('open')`
- Fermeture automatique au clic sur un lien ou hors du menu

**Implémentation** :
- `<nav>` sémantique avec `<ul>` de liens d'ancre
- CSS : media query `max-width: 768px` pour le layout mobile
- JS : ~20 lignes pour toggle + fermeture auto
- Accessibilité : `aria-expanded`, `aria-label="Menu de navigation"`, focus trap optionnel

---

## Résumé des décisions

| # | Question | Décision | Dépendance externe |
|---|----------|----------|----|
| R1 | Formulaire de contact | Formspree (gratuit, sans JS requis) | Inscription Formspree |
| R2 | Hébergement | Netlify ou GitHub Pages | Aucune |
| R3 | Images | URLs Unsplash directes avec params srcset | Disponibilité CDN Unsplash |
| R4 | Polices | Google Fonts (Playfair Display + Lato) | Disponibilité Google Fonts |
| R5 | Smooth scroll + fade-in | CSS natif + IntersectionObserver | Aucune |
| R6 | Menu mobile | CSS + JS vanilla (~20 lignes) | Aucune |

Tous les NEEDS CLARIFICATION sont résolus. Aucune dépendance bloquante.
