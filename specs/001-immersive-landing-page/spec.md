# Feature Specification: Site immersif one-page La Réauté

**Feature Branch**: `001-immersive-landing-page`
**Created**: 2026-03-31
**Status**: Draft
**Input**: User description: "Site immersif one-page La Réauté avec sections visuelles (Hero, Gîte, Extérieur, Chevaux, Contact) et intégration photographique"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Découverte immersive du lieu (Priority: P1)

Un visiteur arrive sur le site (via recherche Google, lien partagé ou réseau social). Il découvre une image plein écran évoquant la chaleur d'un retour chez soi. Sans cliquer, il défile et traverse les sections comme on traverse une journée à La Réauté : la maison au crépuscule, l'intérieur chaleureux, les extérieurs apaisants, la rencontre avec les chevaux. À la fin du parcours, il se sent transporté et souhaite en savoir plus.

**Why this priority** : L'immersion émotionnelle est le moteur principal de conversion. Sans elle, le site est un simple catalogue et perd sa différenciation.

**Independent Test** : Tester en chargeant la page et en défilant de haut en bas — le visiteur doit percevoir une progression narrative cohérente (arrivée → immersion → reconnexion) et ne jamais être interrompu par un élément dissonant.

**Acceptance Scenarios** :

1. **Given** un visiteur sur mobile en 3G, **When** il charge la page pour la première fois, **Then** le hero s'affiche intégralement en moins de 3 secondes avec l'image de fond visible
2. **Given** un visiteur sur desktop, **When** il défile du hero jusqu'au contact, **Then** il traverse 5 sections distinctes dans l'ordre : Hero → Le Gîte → Extérieur → Chevaux → Contact, avec des transitions visuelles fluides
3. **Given** un visiteur sur n'importe quel appareil, **When** il parcourt le site, **Then** aucun pop-up, bannière publicitaire ou animation agressive n'interrompt son expérience

---

### User Story 2 - Demande de réservation gîte (Priority: P1)

Un couple ou une famille cherche un hébergement nature à Feneu. Après avoir été touché par l'ambiance du site, le visiteur veut réserver un séjour. Il repère facilement le bouton d'appel à l'action et accède à un formulaire de contact simple. Il envoie sa demande en moins de 2 minutes.

**Why this priority** : La génération de demandes de réservation est l'objectif business principal du site. Même sans les autres sections, un hero + formulaire constitue un MVP fonctionnel.

**Independent Test** : Tester en cliquant sur le CTA principal depuis le hero OU en défilant jusqu'à la section contact — le formulaire doit être accessible et soumissible en moins de 2 minutes.

**Acceptance Scenarios** :

1. **Given** un visiteur sur le hero, **When** il clique sur le CTA principal, **Then** il est amené directement à la section contact avec le formulaire visible
2. **Given** un visiteur sur la section contact, **When** il remplit le formulaire (maximum 5 champs), **Then** il peut soumettre sa demande de réservation gîte
3. **Given** un visiteur qui soumet le formulaire, **When** les informations sont envoyées, **Then** un message de confirmation s'affiche et le propriétaire reçoit la demande
4. **Given** un visiteur qui soumet le formulaire avec des champs manquants, **When** la validation s'exécute, **Then** des messages d'erreur clairs et bienveillants indiquent les champs à compléter

---

### User Story 3 - Renseignement pension chevaux (Priority: P2)

Un propriétaire de cheval cherche une pension respectueuse du bien-être animal. Il découvre la section Chevaux avec des images de chevaux en liberté dans un environnement naturel. Convaincu par l'approche, il souhaite obtenir des informations sur la pension. Il utilise le formulaire de contact pour poser sa question.

**Why this priority** : La pension chevaux est la seconde offre du lieu. La section dédiée et le canal de contact sont nécessaires mais l'offre gîte prime pour le volume de visiteurs.

**Independent Test** : Tester en vérifiant que la section Chevaux transmet l'engagement bien-être animal et que le formulaire permet explicitement de poser une question sur la pension.

**Acceptance Scenarios** :

1. **Given** un propriétaire de cheval sur la section Chevaux, **When** il lit le contenu et voit les visuels, **Then** il perçoit une pension à taille humaine axée sur le bien-être animal (pas de box, chevaux en liberté)
2. **Given** un propriétaire intéressé, **When** il accède au formulaire de contact, **Then** il peut sélectionner un motif de contact lié à la pension chevaux
3. **Given** un propriétaire qui soumet le formulaire, **When** il envoie sa demande, **Then** sa requête est identifiée comme concernant la pension et le propriétaire du lieu reçoit cette information

---

### User Story 4 - Navigation mobile fluide (Priority: P2)

Un visiteur découvre le site sur son smartphone via un lien Instagram ou une recherche Google locale. Il doit pouvoir parcourir l'intégralité du site avec une expérience tactile fluide, des images adaptées à son écran et un temps de chargement rapide.

**Why this priority** : La majorité du trafic attendu provient du mobile (réseaux sociaux, recherche locale). Une expérience mobile dégradée compromet toute la stratégie d'acquisition.

**Independent Test** : Charger le site sur un smartphone en 3G et vérifier que toute l'expérience (défilement, images, formulaire) fonctionne sans accroc.

**Acceptance Scenarios** :

1. **Given** un visiteur sur mobile, **When** il charge le site, **Then** les images sont servies dans un format adapté à la taille de son écran (responsive)
2. **Given** un visiteur sur mobile, **When** il défile, **Then** les transitions entre sections sont fluides et les éléments sont correctement dimensionnés sans défilement horizontal
3. **Given** un visiteur sur mobile, **When** il interagit avec le formulaire, **Then** les champs sont suffisamment grands pour être remplis au doigt et le clavier adapté s'affiche (email pour le champ email, numérique pour le téléphone)

---

### User Story 5 - Découverte via recherche locale (Priority: P3)

Un internaute cherche « gîte Feneu » ou « pension chevaux Maine-et-Loire » sur un moteur de recherche. Le site apparaît dans les résultats avec un titre et une description engageants. En cliquant, il arrive sur le site et commence son parcours immersif.

**Why this priority** : Le référencement local est le principal canal d'acquisition organique à moyen terme, mais il peut être amélioré progressivement après le lancement.

**Independent Test** : Vérifier que le site possède les balises meta, titres structurés et contenu sémantique nécessaires à l'indexation pour les requêtes locales cibles.

**Acceptance Scenarios** :

1. **Given** le site déployé, **When** un moteur de recherche l'indexe, **Then** un titre et une description pertinents s'affichent pour les requêtes locales (gîte Feneu, pension chevaux Maine-et-Loire)
2. **Given** un visiteur qui clique sur le résultat de recherche, **When** il arrive sur le site, **Then** il atterrit sur le hero et commence le parcours immersif

---

### Edge Cases

- Que se passe-t-il si le visiteur a JavaScript désactivé ? Le contenu textuel et les images doivent rester accessibles en mode dégradé.
- Comment le site se comporte-t-il sur un écran très large (> 2560px) ? Les sections plein écran doivent rester harmonieuses sans étirement excessif des images.
- Que se passe-t-il si l'envoi du formulaire échoue (erreur réseau) ? Un message d'erreur bienveillant invite à réessayer ou à contacter par téléphone.
- Comment le site se comporte-t-il avec un lecteur d'écran ? Les images ont des textes alternatifs décrivant l'ambiance, la navigation est cohérente au clavier.

## Sections du site — Contenu, rôle UX, comportement et intégration visuelle

### Section 1 : Hero

**Rôle UX** : Immersion immédiate. Le visiteur doit ressentir l'atmosphère du lieu dans les 3 premières secondes. Le hero est « l'arrivée » — on quitte la route, le bruit s'éloigne.

**Contenu** :
- Titre principal : accroche émotionnelle courte évoquant le calme et la reconnexion (ton doux, inspirant, jamais commercial)
- Sous-titre : une phrase qui complète le titre et situe le lieu (nature, Feneu)
- CTA principal : bouton simple invitant à la prise de contact (ex : « Réserver un séjour », « Venir ressentir »)

**Intégration image** :
- Image plein écran (100vh) en arrière-plan : maison nature au coucher de soleil, lumière ambrée diffuse, chaleur d'un retour chez soi
- Référence visuelle : `unsplash:1505691938895-1758d7feb511`
- Traitement : overlay léger en ambre doré pour assurer la lisibilité du texte, image responsive via srcset (mobile, tablette, desktop)
- Format : WebP/AVIF avec fallback JPEG

**Comportement** :
- L'image doit être chargée en priorité (au-dessus de la ligne de flottaison)
- Le titre et le CTA apparaissent immédiatement, sans animation de chargement
- Un indicateur subtil de défilement (flèche ou chevron animé en fondu) invite à descendre
- Pas de parallax sur mobile, un léger effet de profondeur acceptable sur desktop

---

### Section 2 : Le Gîte

**Rôle UX** : Projection dans le séjour. Le visiteur doit se voir dans cet espace — imaginer le matin dans la cuisine, la lumière du salon. C'est le moment « immersion » du récit.

**Contenu** :
- Titre de section : évoque la chaleur intérieure du lieu
- Texte descriptif : court paragraphe décrivant l'expérience de séjour (bois qui craque, lumière du matin, gestes simples) — ton sensoriel, pas d'inventaire de prestations
- Mise en avant de 2-3 points forts du gîte (capacité d'accueil, ambiance, éléments distinctifs) sous forme de phrases courtes, pas de liste à puces technique

**Intégration image** :
- Deux visuels complémentaires :
  - Cuisine : bois clair moderne, plan de travail vivant, lumière du matin — référence `unsplash:1505691723518-36a5ac3be353`
  - Salon : espace cosy, textiles naturels, lumière filtrée par les fenêtres — référence `unsplash:1493809842364-78817add7ffb`
- Disposition : ratio visuel dominant (≥ 60% image, ≤ 40% texte). Sur desktop, les images peuvent être disposées en diptyque ou en alternance texte/image. Sur mobile, empilement vertical.
- Format : WebP/AVIF, lazy loading

**Comportement** :
- Les images apparaissent en fade-in au scroll (opacity 0→1, durée ≥ 600ms, easing doux)
- Le texte accompagne sans dominer — il apparaît avec un léger décalage après l'image
- Pas de carrousel automatique. Si une galerie est nécessaire, elle est manuelle et discrète

---

### Section 3 : Extérieur

**Rôle UX** : Calme et nature. Le visiteur doit ressentir l'espace, la verdure, le silence. C'est la transition entre l'intérieur et la rencontre avec les chevaux.

**Contenu** :
- Titre de section : évoque l'espace extérieur et la nature environnante
- Texte court : décrit le cadre naturel (jardin, prés, chemins) avec un vocabulaire sensoriel (brume du matin, verts profonds, silence)
- Pas de liste d'activités ou d'équipements extérieurs — l'image parle d'elle-même

**Intégration image** :
- Image plein écran (100vh) : paysage vallonné, verts profonds, calme absolu
- Référence visuelle : `unsplash:1506744038136-46273834b3fb`
- Traitement : image couvrant toute la largeur, peu ou pas d'overlay pour laisser la nature parler. Le texte est positionné dans une zone de faible densité visuelle ou sur un bandeau semi-transparent discret.
- Format : WebP/AVIF, lazy loading, responsive srcset

**Comportement** :
- Section plein écran avec défilement fluide
- Léger fade-in de l'image au scroll
- Sur mobile, l'image conserve son impact avec un cadrage adapté (crop vertical centré sur le sujet principal)

---

### Section 4 : Chevaux

**Rôle UX** : Émotion et lien animal. C'est le moment « reconnexion » du récit. Le visiteur ressent le lien entre l'humain et l'animal, la pension à taille humaine, le respect du vivant.

**Contenu** :
- Titre de section : évoque la rencontre avec les chevaux et le lien animal
- Texte descriptif : courte description de la philosophie de pension (bien-être animal, liberté, taille humaine). Vocabulaire : « prendre soin », « accompagner », « respecter ». Aucune mise en avant commerciale du tarif ou des prestations techniques.
- Éventuellement un témoignage court ou une phrase du propriétaire sur sa vision

**Intégration image** :
- Image dominante : cheval en liberté dans un pré, lumière douce, mouvement naturel
- Référence visuelle : `unsplash:1501706362039-c6e08e0eafc6`
- Traitement : section plein écran (100vh), image couvrant toute la largeur. Les chevaux doivent être montrés en liberté ou en interaction douce (pas de bride, pas de box).
- Format : WebP/AVIF, lazy loading, responsive srcset

**Comportement** :
- Fade-in progressif au scroll
- Le texte apparaît après l'image avec un léger décalage
- Aucune animation rapide ou rebond — le mouvement évoque la lenteur et le calme

---

### Section 5 : Contact

**Rôle UX** : Conversion douce. C'est l'invitation finale — « Venez ressentir. » Le formulaire doit être simple, accueillant, jamais intrusif. Il conclut le parcours émotionnel.

**Contenu** :
- Titre de section : invitation chaleureuse (pas « Contactez-nous » mais une phrase qui prolonge l'émotion du parcours)
- Sous-titre : phrase rassurante indiquant que la réponse sera personnelle et rapide
- Formulaire de contact avec au maximum 5 champs :
  1. Prénom
  2. Email
  3. Téléphone (optionnel)
  4. Motif de contact (sélection : Séjour au gîte / Pension chevaux / Autre)
  5. Message libre
- Bouton d'envoi : libellé doux et engageant (ex : « Envoyer ma demande »)
- Informations pratiques sous le formulaire : adresse postale, lien vers un plan d'accès
- Message de confirmation post-envoi : chaleureux et personnalisé

**Intégration image** :
- Pas d'image plein écran dans cette section. Le fond utilise la couleur Crème lin (`#F5F0E8`) ou Sable doux (`#EDE6D8`) de la palette définie dans la constitution.
- Éventuellement un petit visuel d'ambiance discret en arrière-plan (texture bois, motif nature) à très faible opacité.

**Comportement** :
- Le formulaire valide les champs côté client en temps réel avec des messages bienveillants (pas de rouge agressif — utiliser l'ambre doré pour les alertes)
- En cas d'erreur d'envoi (réseau), un message propose de réessayer ou de contacter par téléphone
- Après envoi réussi, le formulaire est remplacé par un message de remerciement (pas de redirection vers une autre page)
- Sur mobile, les champs sont empilés verticalement avec des tailles tactiles confortables

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001** : Le site DOIT être une page unique (one-page) avec défilement vertical continu à travers 5 sections ordonnées : Hero, Le Gîte, Extérieur, Chevaux, Contact
- **FR-002** : Le hero DOIT afficher une image plein écran (100vh) avec un titre, un sous-titre et un CTA visible sans défilement
- **FR-003** : Le CTA principal DOIT diriger le visiteur vers la section Contact via un défilement fluide (ancre interne)
- **FR-004** : La section Le Gîte DOIT afficher deux images d'intérieur (cuisine et salon) avec un texte descriptif court
- **FR-005** : La section Extérieur DOIT afficher une image paysage plein écran avec un texte minimal
- **FR-006** : La section Chevaux DOIT afficher une image de cheval en liberté plein écran avec un texte sur la philosophie de pension
- **FR-007** : La section Contact DOIT contenir un formulaire avec maximum 5 champs (prénom, email, téléphone optionnel, motif, message)
- **FR-008** : Le formulaire DOIT valider les entrées côté client (email valide, champs obligatoires remplis) avec des messages bienveillants
- **FR-009** : Le formulaire DOIT envoyer les données au propriétaire du lieu et afficher une confirmation sans redirection
- **FR-010** : Le motif de contact DOIT permettre de distinguer les demandes gîte des demandes pension chevaux
- **FR-011** : Toutes les images DOIVENT être servies en formats modernes (WebP/AVIF avec fallback) et en responsive (srcset, minimum 3 breakpoints)
- **FR-012** : Les images sous la ligne de flottaison DOIVENT utiliser le lazy loading
- **FR-013** : Le site DOIT être entièrement navigable au clavier et compatible avec les lecteurs d'écran (textes alternatifs descriptifs sur toutes les images)
- **FR-014** : Le site DOIT inclure des balises meta, un titre HTML structuré et du contenu sémantique optimisé pour les recherches locales (gîte Feneu, pension chevaux Maine-et-Loire)
- **FR-015** : Les transitions entre sections DOIVENT utiliser des animations de fade-in subtiles (durée ≥ 600ms, easing doux)
- **FR-016** : Le site DOIT afficher adresse postale et lien vers un plan d'accès dans la section Contact

### Key Entities

- **Demande de contact** : représente une soumission de formulaire. Attributs : prénom, email, téléphone (optionnel), motif (gîte / pension / autre), message, date d'envoi
- **Section** : unité de contenu visuel du site one-page. Attributs : titre, contenu textuel, image(s) de référence, position dans le parcours, rôle UX

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001** : Le site charge intégralement (hero visible et interactif) en moins de 3 secondes sur connexion 3G mobile
- **SC-002** : Le score Lighthouse Performance est ≥ 90 et le score Accessibility est ≥ 85
- **SC-003** : 80% des visiteurs qui commencent le défilement atteignent la section Contact (taux de scroll-through)
- **SC-004** : Un visiteur peut soumettre une demande de contact en moins de 2 minutes après avoir décidé de le faire
- **SC-005** : Le taux de conversion visiteur → demande de contact atteint au minimum 3% dans les 3 premiers mois
- **SC-006** : Le temps moyen passé sur la page est supérieur à 2 minutes (indicateur d'engagement immersif)
- **SC-007** : Le site apparaît dans les 10 premiers résultats de recherche locale pour « gîte Feneu » dans les 6 mois suivant le lancement

## Assumptions

- Les visiteurs accèdent principalement au site via mobile (réseaux sociaux, recherche Google locale). Le trafic desktop est secondaire.
- Les photos définitives du lieu réel ne sont pas encore disponibles. Les images Unsplash de référence servent de placeholder et d'orientation artistique. Elles seront remplacées par des photos professionnelles du lieu avant le lancement.
- Le formulaire de contact envoie les demandes par email au propriétaire. Aucun système de réservation en ligne ou de paiement n'est requis pour cette version.
- Le site est statique (pas de base de données, pas d'authentification). Le formulaire utilise un service tiers pour l'envoi d'emails.
- Le contenu textuel définitif (titres, descriptions) sera rédigé en français, cohérent avec le ton défini dans la constitution (doux, inspirant, immersif).
- Le plan d'accès utilise un lien vers un service de cartographie externe (pas de carte embarquée).
- Le site ne comporte pas de système de blog, de tarification en ligne ni de galerie photo exhaustive dans cette version.
