# Quickstart: Site immersif one-page La Réauté

**Branch**: `001-immersive-landing-page` | **Date**: 2026-03-31

## Prérequis

- Un éditeur de texte (VS Code recommandé)
- Un navigateur moderne (Chrome, Firefox, Safari, Edge)
- Git (optionnel, pour le déploiement)

Aucun runtime, bundler, package manager ou build step n'est requis.

## Structure du projet

```text
isa/
├── index.html          # Page unique — tout le site
├── css/
│   └── styles.css      # Styles — custom properties, responsive
├── js/
│   └── script.js       # Interactions — scroll, menu, formulaire
├── images/             # Photos réelles (quand disponibles)
└── specs/              # Spécifications (ne pas déployer)
```

## Démarrage rapide

### 1. Ouvrir le projet

```bash
cd /Users/pierrehenri/repos/isa
```

### 2. Lancer un serveur local

Avec Python (pré-installé sur macOS) :

```bash
python3 -m http.server 8000
```

Ou avec l'extension VS Code « Live Server » : clic droit sur `index.html` → « Open with Live Server ».

### 3. Voir le site

Ouvrir `http://localhost:8000` dans le navigateur.

## Configuration Formspree

1. Créer un compte sur [formspree.io](https://formspree.io)
2. Créer un nouveau formulaire
3. Copier l'ID du formulaire (format : `xABCDEFG`)
4. Remplacer `{form_id}` dans `index.html` :

```html
<form action="https://formspree.io/f/xABCDEFG" method="POST">
```

## Déploiement

### Option A — Netlify (recommandé)

1. Aller sur [app.netlify.com](https://app.netlify.com)
2. Drag & drop le dossier racine du projet (sans `specs/`, sans `.specify/`)
3. Le site est en ligne avec HTTPS automatique

### Option B — GitHub Pages

1. Pousser le dépôt sur GitHub
2. Settings → Pages → Source: Deploy from branch → `main` → `/ (root)`
3. Le site est en ligne en quelques minutes

## Vérification post-déploiement

- [ ] Le hero s'affiche intégralement en < 3s sur mobile 3G
- [ ] Toutes les 5 sections sont visibles en défilant
- [ ] Le formulaire envoie bien un email via Formspree
- [ ] Les images se chargent (URLs Unsplash fonctionnelles)
- [ ] Le menu hamburger fonctionne sur mobile
- [ ] Lighthouse Performance ≥ 90, Accessibility ≥ 85

## Remplacement des images

Quand les photos réelles du lieu seront disponibles :

1. Placer les fichiers optimisés dans `/images/` (WebP, ≤ 300 KB par image)
2. Dans `index.html`, remplacer les URLs Unsplash par les chemins locaux :

```html
<!-- Avant -->
<img src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80" ...>

<!-- Après -->
<img src="images/hero.webp" ...>
```

3. Mettre à jour les `srcset` en conséquence
4. Supprimer les préconnexions Unsplash du `<head>`
