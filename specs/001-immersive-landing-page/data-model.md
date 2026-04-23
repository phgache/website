# Data Model: Site immersif one-page La Réauté

**Branch**: `001-immersive-landing-page` | **Date**: 2026-03-31

## Entités

Ce site est statique — il n'y a pas de base de données. Le « data model » décrit les structures de contenu HTML et les données du formulaire.

### 1. Section (structure de contenu)

Représente chaque bloc du one-page. Structure déclarative dans le HTML.

| Champ | Type | Description | Obligatoire |
|-------|------|-------------|-------------|
| `id` | string (ancre HTML) | Identifiant unique de la section (`hero`, `gite`, `exterieur`, `chevaux`, `contact`) | Oui |
| `titre` | string | Titre affiché (h1 ou h2) | Oui |
| `sous_titre` | string | Sous-titre ou phrase d'accroche | Non (hero + contact uniquement) |
| `texte` | string (HTML inline) | Paragraphe descriptif | Non (hero n'en a pas) |
| `images` | Image[] | Liste d'images associées | Non (contact n'en a pas) |
| `cta` | CTA | Bouton d'appel à l'action | Non (hero + contact uniquement) |
| `position` | integer (1-5) | Ordre dans le parcours | Oui |
| `layout` | enum | `fullscreen` (hero, extérieur, chevaux) ou `split` (gîte) ou `form` (contact) | Oui |

### 2. Image (média visuel)

| Champ | Type | Description | Obligatoire |
|-------|------|-------------|-------------|
| `src` | URL | URL de base Unsplash (ex: `https://images.unsplash.com/photo-{id}`) | Oui |
| `alt` | string | Texte alternatif SEO-friendly | Oui |
| `loading` | enum | `eager` (hero) ou `lazy` (tout le reste) | Oui |
| `fetchpriority` | enum | `high` (hero uniquement) ou absent | Non |
| `sizes` | string | Valeur de l'attribut `sizes` (ex: `100vw`) | Oui |
| `srcset_widths` | integer[] | Largeurs pour le `srcset` (ex: `[480, 800, 1200, 1920]`) | Oui |

### 3. CTA (appel à l'action)

| Champ | Type | Description | Obligatoire |
|-------|------|-------------|-------------|
| `libelle` | string | Texte du bouton (ex: « Venir ressentir ») | Oui |
| `cible` | string (ancre) | ID de la section cible (ex: `#contact`) | Oui |
| `style` | enum | `primary` (hero) ou `submit` (formulaire) | Oui |

### 4. DemandeContact (données du formulaire)

Représente une soumission de formulaire envoyée à Formspree.

| Champ | Type | Validation | Obligatoire |
|-------|------|------------|-------------|
| `prenom` | string | `required`, min 2 caractères | Oui |
| `email` | string | `required`, `type="email"`, pattern RFC 5322 simplifié | Oui |
| `telephone` | string | Pattern téléphone FR/international (`+?[0-9\s\-\.]{6,20}`) | Non |
| `motif` | enum | `sejour` \| `pension` \| `autre` | Oui |
| `message` | string (textarea) | `required`, min 10 caractères, max 2000 caractères | Oui |

**Envoi** : `POST` vers `https://formspree.io/f/{form_id}` avec `Content-Type: application/x-www-form-urlencoded` (HTML natif) ou `application/json` (AJAX).

**Réponse attendue** : HTTP 200 + JSON `{ "ok": true }` en cas de succès. Toute autre réponse → message d'erreur bienveillant côté client.

## Relations

```text
Section 1..* ── 0..* Image
Section 1    ── 0..1 CTA
Section[contact] ── 1 Formulaire (DemandeContact)
```

## État et transitions

### Formulaire de contact — Cycle de vie

```text
[Vide] → [En saisie] → [Validation] → [Envoi] → [Confirmé]
                            ↓                        ↓
                     [Erreur validation]      [Erreur réseau]
                            ↓                        ↓
                     [En saisie]            [Message fallback téléphone]
```

| État | Description | UI |
|------|-------------|----|
| Vide | Formulaire affiché, champs vides | Placeholders actifs |
| En saisie | L'utilisateur remplit les champs | Validation inline au blur |
| Validation | Tous les champs obligatoires vérifiés | Messages bienveillants (ambre, pas rouge) |
| Envoi | POST vers Formspree | Bouton désactivé + spinner discret |
| Confirmé | Réponse 200 reçue | Formulaire remplacé par message de remerciement |
| Erreur réseau | Timeout ou erreur HTTP | Message : « Réessayez ou appelez-nous au ... » |

## Sections — Inventaire de contenu

| # | ID | Titre (indicatif) | Layout | Image(s) | CTA |
|---|----|----|--------|----------|-----|
| 1 | `hero` | Accroche émotionnelle | fullscreen | 1 (coucher soleil) | « Venir ressentir » → #contact |
| 2 | `gite` | Le Gîte | split (diptyque) | 2 (cuisine + salon) | — |
| 3 | `exterieur` | L'Extérieur | fullscreen | 1 (paysage) | — |
| 4 | `chevaux` | Les Chevaux | fullscreen | 1 (cheval liberté) | — |
| 5 | `contact` | Invitation à venir | form | 0 | « Envoyer ma demande » (submit) |
