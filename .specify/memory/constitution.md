<!--
  Sync Impact Report
  Version change: 1.0.0 → 1.1.0 (MINOR — new Direction Artistique
  section + enriched storytelling + enhanced Immersion principle)
  Modified principles:
    - I. Immersion Émotionnelle → enriched with visual direction ref
    - III. Authenticité & Ton → added "immersif" to tone definition
  Added sections:
    - Vision Produit & Storytelling (new)
    - Direction Artistique (new — palette, typographie, photographie,
      images de référence, principes de mise en page)
  Removed sections: none
  Templates requiring updates:
    - .specify/templates/plan-template.md ✅ no update needed
      (Constitution Check references this file dynamically)
    - .specify/templates/spec-template.md ✅ no update needed
      (generic template)
    - .specify/templates/tasks-template.md ✅ no update needed
      (generic template)
  Follow-up TODOs: none
-->

# La Réauté – Gîte & Pension de chevaux Constitution

## Vision Produit & Storytelling

**Vision** : La Réauté est un refuge sensoriel où le temps
ralentit. Le site web DOIT être le prolongement numérique de
cette expérience — chaque écran transporte le visiteur dans
l'atmosphère du lieu avant même qu'il y ait mis les pieds.

**Storytelling** : Le récit se déploie en trois temps, calqué
sur le rythme d'un séjour :

1. **L'arrivée** — La lumière dorée du soir tombe sur la
   maison. On quitte la route, le bruit s'éloigne. Les
   premiers mètres de chemin suffisent à comprendre qu'ici,
   le rythme est différent. Le hero du site DOIT reproduire
   cet instant : une image plein écran, chaleur ambrée,
   silence visuel.
2. **L'immersion** — Le matin, la brume se lève sur les
   prés. Les chevaux paissent au calme. Dans la cuisine, le
   bois chauffe sous la lumière. On redécouvre les gestes
   simples : préparer, observer, respirer. Les sections du
   site DOIVENT rythmer cette descente progressive dans la
   lenteur.
3. **La reconnexion** — Le lien se tisse : avec la nature,
   avec l'animal, avec soi. On caresse un cheval au pré, on
   marche pieds nus dans l'herbe humide. Le site DOIT finir
   sur un CTA qui ne vend pas — il invite. « Venez
   ressentir. »

**Proposition de valeur reformulée** : À La Réauté, la
nature n'est pas un décor, c'est l'hôte. Un gîte où le bois
craque, une pension où le cheval vit libre, une parenthèse
où l'on revient à l'essentiel.

## Core Principles

### I. Immersion Émotionnelle

Le site DOIT transmettre une émotion forte dès les premières
secondes : calme, nature, reconnexion. Chaque section, chaque
visuel, chaque mot DOIT servir cette immersion. Aucun élément
ne DOIT briser l'atmosphère (pas de pop-up agressif, pas de
bannière publicitaire, pas d'animation distrayante). La
direction artistique (voir section dédiée) est le véhicule
principal de cette immersion — chaque choix de couleur, de
typographie et de mise en page DOIT être cohérent avec la
palette et les références visuelles définies.

**Rationale** : L'objectif premier est de faire ressentir le
lieu avant de le vendre. L'émotion déclenche l'envie, l'envie
déclenche la prise de contact. Un site dont l'esthétique est
en dissonance avec le lieu détruit la confiance.

### II. Simplicité Radicale

Le site DOIT être une page unique immersive (one-page). Aucune
complexité inutile dans la navigation, le contenu ou le code.
Chaque élément présent DOIT avoir une justification claire.
Le nombre de clics pour atteindre un CTA ne DOIT jamais
dépasser 1.

**Rationale** : La simplicité reflète les valeurs du lieu
(slow life, authenticité) et garantit une maintenance facile
sans expertise technique.

### III. Authenticité & Ton

Le ton DOIT être doux, inspirant, immersif et simple. Le
contenu ne DOIT jamais être commercialement agressif. Le
vocabulaire DOIT refléter la chaleur humaine, le lien avec
la nature et le respect du vivant. Aucun superlatif marketing
creux ne DOIT être utilisé (« exceptionnel », « unique en
son genre », « incontournable »). Le ton DOIT donner
l'impression d'un ami qui murmure « viens voir, c'est
beau ici ».

**Rationale** : Le positionnement « nature haut de gamme et
authentique » impose un langage sincère. La confiance se
construit par la sobriété du discours, pas par l'emphase.

### IV. Mobile-First & Performance

Le site DOIT être conçu mobile-first. Le temps de chargement
initial ne DOIT pas dépasser 3 secondes sur connexion 3G.
Les images DOIVENT être optimisées (formats modernes :
WebP/AVIF, lazy loading). Le score Lighthouse Performance
DOIT être ≥ 90. Les images grand format de la direction
artistique DOIVENT être servies en responsive via `srcset`
avec au minimum 3 breakpoints (mobile, tablette, desktop).

**Rationale** : La majorité des visiteurs découvrent le lieu
via mobile (recherche Google, réseaux sociaux). Un site lent
tue la conversion avant même que l'émotion ne s'installe.

### V. Conversion Douce

Les appels à l'action DOIVENT être simples, visibles et non
intrusifs. Deux actions principales : demande de réservation
gîte et demande de renseignement pension. Les KPI mesurés
DOIVENT être : nombre de demandes de contact, clics sur
réservation, temps passé sur page. Aucun formulaire ne DOIT
comporter plus de 5 champs.

**Rationale** : La conversion DOIT être naturelle, en
cohérence avec le ton du lieu. Un CTA agressif contredirait
l'expérience immersive.

### VI. Respect du Vivant

Tout contenu visuel et textuel relatif aux chevaux DOIT
refléter le bien-être animal et la pension à taille humaine.
Les photos DOIVENT montrer les chevaux dans un environnement
naturel et serein. Aucune mise en scène artificielle. Le
vocabulaire DOIT privilégier « prendre soin »,
« accompagner », « respecter ».

**Rationale** : La cible cavaliers/propriétaires est sensible
au bien-être animal. L'authenticité du traitement visuel et
éditorial est un facteur de décision clé.

## Direction Artistique

Cette section est la référence pour toute décision visuelle.
Tout livrable (maquette, intégration, choix photographique)
DOIT être vérifié contre ces spécifications.

### Palette de Couleurs

| Rôle | Nom | Hex | Usage |
|------|-----|-----|-------|
| Primaire | Ambre doré | `#C4956A` | Hero overlay, accents CTA, liens actifs |
| Primaire variante | Miel chaud | `#D4A574` | Hover states, bordures subtiles |
| Secondaire | Vert profond | `#2D5016` | Titres, icônes nature, footer |
| Secondaire variante | Vert prairie | `#4A7C3F` | Accents secondaires, liens texte |
| Neutre clair | Crème lin | `#F5F0E8` | Fond principal des sections texte |
| Neutre chaud | Sable doux | `#EDE6D8` | Fond alterné, cartes |
| Neutre foncé | Brun terre | `#3D3229` | Corps de texte, paragraphes |
| Accent doux | Bleu horizon | `#8E9EAB` | Éléments tertiaires, séparateurs |

**Règles** :
- Le fond ne DOIT jamais être blanc pur (`#FFFFFF`). Utiliser
  Crème lin ou Sable doux.
- Le noir pur (`#000000`) est interdit pour le texte.
  Utiliser Brun terre.
- Le ratio de contraste texte/fond DOIT respecter WCAG AA
  (≥ 4.5:1 pour le corps, ≥ 3:1 pour les titres grands).
- Les couleurs primaires DOIVENT être réservées aux éléments
  interactifs et aux accents visuels. Pas de saturation
  excessive.

### Typographie

| Rôle | Police | Style | Taille indicative |
|------|--------|-------|-------------------|
| Titres (h1-h2) | Serif élégante (ex: Playfair Display, Cormorant Garamond) | Normal/Light | h1: 48-64px, h2: 32-40px |
| Sous-titres (h3-h4) | Même serif ou sans-serif humaniste | Medium | h3: 24-28px, h4: 20-22px |
| Corps | Sans-serif humaniste (ex: Lato, Source Sans 3) | Regular | 16-18px, line-height 1.6-1.8 |
| Accents / CTA | Sans-serif du corps | Semi-bold / uppercase espacé | 14-16px, letter-spacing 0.05em |

**Règles** :
- Maximum 2 familles de polices (1 serif + 1 sans-serif).
- Le corps DOIT être en sans-serif pour la lisibilité mobile.
- Les titres DOIVENT respirer : margin-top ≥ 2em.
- Aucune police décorative, script ou fantaisie.

### Photographie & Imagerie

**Style photographique** : lumière naturelle, tons chauds,
golden hour privilégiée. Les photos DOIVENT donner
l'impression d'un instant volé, pas d'une mise en scène
publicitaire.

**Images de référence** (ambiance cible) :

| Section | Ambiance | Référence |
|---------|----------|-----------|
| Hero | Maison nature au coucher de soleil, lumière ambrée diffuse, chaleur d'un retour chez soi | `unsplash:1505691938895-1758d7feb511` |
| Cuisine / Intérieur | Bois clair moderne, plan de travail vivant, lumière du matin | `unsplash:1505691723518-36a5ac3be353` |
| Salon / Séjour | Espace cosy, textiles naturels, lumière filtrée par les fenêtres | `unsplash:1493809842364-78817add7ffb` |
| Extérieur / Nature | Paysage vallonné, verts profonds, brume légère du matin, calme absolu | `unsplash:1506744038136-46273834b3fb` |
| Chevaux | Cheval en liberté dans un pré, lumière douce, mouvement naturel | `unsplash:1501706362039-c6e08e0eafc6` |

**Règles photographiques** :
- Chaque image DOIT être en lumière naturelle (pas de flash,
  pas d'éclairage studio).
- Les tons DOIVENT rester chauds (balance des blancs tirant
  vers l'ambre, jamais vers le bleu froid).
- Les personnes, si présentes, DOIVENT être vues de dos ou
  en plan large — jamais de portrait face caméra posé.
- Les chevaux DOIVENT être photographiés en liberté ou en
  interaction douce (pas de bride, pas de box).
- Aucune image de stock générique reconnaissable. Privilégier
  les photos du lieu réel dès qu'elles sont disponibles.

### Mise en Page & Rythme Visuel

**Principes de layout** :
- Sections plein écran (100vh) pour les visuels principaux
  (hero, chevaux, extérieur).
- Alternance image / texte avec ratio visuel dominant
  (≥ 60% image, ≤ 40% texte par section).
- Espacement généreux entre sections (padding ≥ 80px
  desktop, ≥ 48px mobile).
- Défilement vertical fluide avec transitions douces
  (pas de parallax agressif — un léger effet de profondeur
  est acceptable).
- Les images DOIVENT couvrir toute la largeur (pas de
  vignettes flottantes) sauf pour la galerie intérieure.

**Animations** :
- Fade-in subtil au scroll (opacity 0→1, durée ≥ 600ms).
- Aucune animation de rebond, de glissement latéral ou de
  zoom brusque.
- Le mouvement DOIT évoquer la lenteur (easing: ease-out
  ou cubic-bezier doux).

## Identité & Positionnement

**Positionnement** :
- Nature haut de gamme (pas luxe artificiel, pas rustique
  simpliste — un entre-deux raffiné et organique)
- Authentique et ancré dans le territoire (Feneu, France)
- Slow life / lenteur assumée
- Humain / émotionnel / lien humain-animal

**Cibles prioritaires** :
1. Couples et familles en recherche de calme et nature
2. Cavaliers et propriétaires de chevaux (pension
   respectueuse)
3. Personnes en quête de bien-être et déconnexion

**Différenciation** : La Réauté n'est pas un simple gîte ni
une pension classique. C'est un lieu de reconnexion où
l'humain, l'animal et la nature cohabitent dans une atmosphère
de calme absolu. Le storytelling DOIT transmettre cette
unicité à travers des récits sensoriels : la lumière dorée
du soir sur la façade, le craquement du bois dans la cuisine,
le souffle d'un cheval au pré le matin, les pas dans l'herbe
mouillée. Le site ne montre pas un produit — il fait vivre
un lieu.

**Expérience utilisateur globale** : Le visiteur DOIT
traverser le site comme on traverse une journée à La Réauté.
Arrivée (hero émotionnel) → Découverte du lieu (intérieur,
extérieur) → Rencontre avec les chevaux → Invitation à venir
(CTA). Le défilement remplace la navigation. L'émotion
remplace l'argumentaire.

## Contraintes Techniques & UX

**Architecture** : site one-page immersif avec sections
visuelles fortes et défilement vertical fluide.

**Stack** : technologies légères, pas de framework lourd côté
client. Le site DOIT être simple à maintenir par une personne
non technique.

**SEO** : balises meta, titres structurés, contenu sémantique
HTML5. Le site DOIT être indexable et optimisé pour les
recherches locales (« gîte Feneu »,
« pension chevaux Maine-et-Loire »).

**Accessibilité** : contraste suffisant, textes alternatifs
sur images, navigation clavier fonctionnelle. Score
Lighthouse Accessibility DOIT être ≥ 85.

**Hébergement** : solution simple et économique (statique si
possible). Pas de base de données requise pour le site
vitrine.

## Governance

Cette constitution est le document directeur du projet
La Réauté. Toute décision de design, contenu ou technique
DOIT être vérifiable par rapport aux principes énoncés.

**Procédure d'amendement** :
- Tout changement de principe DOIT être documenté avec
  justification
- Les modifications majeures (ajout/suppression de principe)
  DOIVENT être validées avant implémentation
- Chaque amendement incrémente la version selon le
  versionnement sémantique (MAJOR.MINOR.PATCH)

**Versionnement** :
- MAJOR : suppression ou redéfinition incompatible d'un
  principe
- MINOR : ajout de principe ou expansion significative
- PATCH : clarifications, corrections de formulation

**Conformité** :
- Chaque livrable (maquette, code, contenu) DOIT être
  vérifié contre cette constitution avant validation
- Les violations DOIVENT être justifiées ou corrigées

**Version**: 1.1.0 | **Ratified**: 2026-03-31 | **Last Amended**: 2026-03-31
