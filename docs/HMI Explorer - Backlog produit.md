# HMI Explorer — Backlog produit

Backlog fonctionnel de l'application HMI Explorer (APEM) : veille concurrentielle, comparateur de datasheets et HMI Scanner. Périmètre V1 : joysticks.

**60 features · 284 points · MVP : 188 points** (environ 10 sprints de 2 semaines à 20 points par sprint, vélocité supposée).

**Légende** — Priorité : Must / Should / Could / Won't (MoSCoW) · Release : MVP, V1, V2 · Effort en points (suite de Fibonacci).

## Sommaire par épic

| Épic | Objectif | Features | Points | Dont MVP |
| --- | --- | --- | --- | --- |
| [E0 Socle](#e0-socle) | Authentification, rôles, PWA mobile, recherche | 6 | 24 | 16 |
| [E1 UX & design](#e1-ux-design) | Interface épurée et professionnelle, tableau de bord | 5 | 16 | 14 |
| [E2 Référentiel APEM](#e2-référentiel-apem) | Produits APEM structurés = référence de toutes les comparaisons | 5 | 27 | 19 |
| [E3 Veille concurrentielle](#e3-veille-concurrentielle) | News sites + LinkedIn, résumé par concurrent | 13 | 67 | 40 |
| [E4 Comparateur datasheets](#e4-comparateur-datasheets) | Extraction PDF, normalisation, comparatif vs APEM | 11 | 65 | 47 |
| [E5 HMI Scanner](#e5-hmi-scanner) | Photo → type, fabricant probable, datasheet | 12 | 56 | 37 |
| [E6 IA & données](#e6-ia-données) | Garde-fous IA, hébergement UE, collecte planifiée | 5 | 20 | 13 |
| [E7 Admin & conformité](#e7-admin-conformité) | Cadre juridique, console admin, rétention | 3 | 9 | 2 |

## E0 Socle

_Authentification, rôles, PWA mobile, recherche_

| ID | Feature | Priorité | Release | Pts | Statut |
| --- | --- | --- | --- | --- | --- |
| HMX-001 | Connexion SSO Microsoft | Must | MVP | 5 | À faire |
| HMX-002 | Rôles et permissions | Must | MVP | 3 | À faire |
| HMX-003 | Interface bilingue FR / EN | Should | MVP | 3 | À faire |
| HMX-004 | Application responsive + PWA mobile | Must | MVP | 5 | À faire |
| HMX-005 | Recherche globale | Should | V1 | 5 | À faire |
| HMX-006 | Journal d'activité | Could | V1 | 3 | À faire |

### HMX-001 — Connexion SSO Microsoft

`Must` · `MVP` · `5 pts` · `À faire`

**User story** : En tant qu'utilisateur APEM, je veux me connecter avec mon compte Microsoft d'entreprise afin de ne pas gérer un mot de passe de plus.

**Critères d'acceptation**

- [ ] Connexion via Entra ID (OIDC)
- [ ] Session de 8 h
- [ ] Déconnexion propre
- [ ] Accès refusé hors domaine apem.com / idec

**Dépendances** : Compte Azure AD APEM

**Notes / risques** : À valider avec l'IT groupe IDEC.

### HMX-002 — Rôles et permissions

`Must` · `MVP` · `3 pts` · `À faire`

**User story** : En tant qu'admin, je veux attribuer un rôle (Admin, Chef produit, Commercial, Lecteur) afin de contrôler qui modifie les sources et les référentiels.

**Critères d'acceptation**

- [ ] 4 rôles
- [ ] Matrice droits par module
- [ ] Changement de rôle effectif sans reconnexion

**Dépendances** : HMX-001

### HMX-003 — Interface bilingue FR / EN

`Should` · `MVP` · `3 pts` · `À faire`

**User story** : En tant qu'utilisateur international (Asie, EMEA), je veux basculer l'interface en anglais afin d'utiliser l'outil avec les équipes export.

**Critères d'acceptation**

- [ ] Tous les libellés traduits
- [ ] Choix mémorisé par utilisateur
- [ ] Résumés IA générés dans la langue choisie

### HMX-004 — Application responsive + PWA mobile

`Must` · `MVP` · `5 pts` · `À faire`

**User story** : En tant que commercial en salon, je veux ouvrir HMI Explorer sur mon smartphone comme une app afin de scanner une HMI sur place.

**Critères d'acceptation**

- [ ] Installable sur iOS/Android (PWA)
- [ ] Accès caméra
- [ ] Mise en page testée 375 px → 1920 px

**Notes / risques** : Prérequis du module photo.

### HMX-005 — Recherche globale

`Should` · `V1` · `5 pts` · `À faire`

**User story** : En tant qu'utilisateur, je veux une barre de recherche unique afin de retrouver un concurrent, un produit, un comparatif ou un scan.

**Critères d'acceptation**

- [ ] Recherche plein texte + filtres par module
- [ ] Résultats < 1 s
- [ ] Raccourci clavier ⌘K / Ctrl+K

**Dépendances** : HMX-021, HMX-036

### HMX-006 — Journal d'activité

`Could` · `V1` · `3 pts` · `À faire`

**User story** : En tant qu'admin, je veux voir qui a créé ou modifié un comparatif ou une source afin d'assurer la traçabilité.

**Critères d'acceptation**

- [ ] Historique horodaté par objet
- [ ] Export CSV

## E1 UX & design

_Interface épurée et professionnelle, tableau de bord_

| ID | Feature | Priorité | Release | Pts | Statut |
| --- | --- | --- | --- | --- | --- |
| HMX-010 | Design system épuré | Must | MVP | 5 | À faire |
| HMX-011 | Tableau de bord d'accueil | Must | MVP | 5 | À faire |
| HMX-012 | Navigation par modules | Must | MVP | 2 | À faire |
| HMX-013 | États vides, chargement, erreurs | Should | MVP | 2 | À faire |
| HMX-014 | Mode sombre | Could | V2 | 2 | À faire |

### HMX-010 — Design system épuré

`Must` · `MVP` · `5 pts` · `À faire`

**User story** : En tant qu'utilisateur, je veux une interface sobre et professionnelle afin de lire l'information sans bruit visuel.

**Critères d'acceptation**

- [ ] Palette restreinte (navy APEM, gris neutres, 1 couleur d'accent)
- [ ] Typo sans-serif unique
- [ ] Grille 8 px
- [ ] Composants documentés (cartes, tableaux, badges, boutons)

**Notes / risques** : Aligner sur la charte APEM / IDEC.

### HMX-011 — Tableau de bord d'accueil

`Must` · `MVP` · `5 pts` · `À faire`

**User story** : En tant que chef produit, je veux un accueil qui résume l'essentiel afin de voir en 30 secondes ce qui a bougé.

**Critères d'acceptation**

- [ ] 3 blocs : dernières actus concurrents, comparatifs récents, derniers scans
- [ ] Compteur de nouveautés depuis la dernière visite

**Dépendances** : HMX-035, HMX-054, HMX-075

### HMX-012 — Navigation par modules

`Must` · `MVP` · `2 pts` · `À faire`

**User story** : En tant qu'utilisateur, je veux une navigation latérale claire afin de passer d'un module à l'autre.

**Critères d'acceptation**

- [ ] Menu : Accueil, Veille, Comparateur, Scanner, Référentiel APEM, Admin
- [ ] Repliable
- [ ] Barre d'onglets en bas sur mobile

### HMX-013 — États vides, chargement, erreurs

`Should` · `MVP` · `2 pts` · `À faire`

**User story** : En tant qu'utilisateur, je veux des messages clairs quand une analyse est en cours ou échoue afin de savoir quoi faire.

**Critères d'acceptation**

- [ ] Squelettes de chargement
- [ ] Message d'erreur avec action proposée
- [ ] Progression visible pour l'extraction PDF et l'analyse photo

### HMX-014 — Mode sombre

`Could` · `V2` · `2 pts` · `À faire`

**User story** : En tant qu'utilisateur, je veux un thème sombre afin de travailler confortablement.

**Critères d'acceptation**

- [ ] Bascule clair/sombre
- [ ] Contrastes WCAG AA

**Dépendances** : HMX-010

## E2 Référentiel APEM

_Produits APEM structurés = référence de toutes les comparaisons_

| ID | Feature | Priorité | Release | Pts | Statut |
| --- | --- | --- | --- | --- | --- |
| HMX-020 | Import du catalogue APEM | Must | MVP | 8 | À faire |
| HMX-021 | Taxonomie de specs normalisée | Must | MVP | 8 | À faire |
| HMX-022 | Fiche produit APEM | Should | MVP | 3 | À faire |
| HMX-023 | Bibliothèque de datasheets APEM versionnée | Should | V1 | 3 | À faire |
| HMX-024 | Synchronisation automatique avec le PIM | Could | V1 | 5 | À faire |

### HMX-020 — Import du catalogue APEM

`Must` · `MVP` · `8 pts` · `À faire`

**User story** : En tant que chef produit, je veux importer le catalogue APEM (export PIM / CSV) afin que les produits APEM servent de référence.

**Critères d'acceptation**

- [ ] Import CSV/Excel avec mapping de colonnes
- [ ] Rapport d'erreurs
- [ ] Ré-import incrémental sans doublons

**Dépendances** : HMX-021

**Notes / risques** : Identifier la source maître (PIM, ERP, site).

### HMX-021 — Taxonomie de specs normalisée

`Must` · `MVP` · `8 pts` · `À faire`

**User story** : En tant que chef produit, je veux un modèle d'attributs par famille afin de comparer des produits de fabricants différents.

**Critères d'acceptation**

- [ ] Familles : interrupteurs/boutons, voyants, joysticks, claviers membrane, panels sur mesure
- [ ] Attributs typés avec unité (IP, T° de service, durée de vie en cycles, force d'actionnement, tension/courant, CEM, normes, protocole CAN/J1939…)

**Notes / risques** : Socle du comparateur ET du scanner : à cadrer en premier.

### HMX-022 — Fiche produit APEM

`Should` · `MVP` · `3 pts` · `À faire`

**User story** : En tant que commercial, je veux consulter la fiche d'un produit APEM afin d'avoir ses specs de référence sous la main.

**Critères d'acceptation**

- [ ] Specs structurées, datasheet PDF attachée, photo, produits concurrents déjà comparés

**Dépendances** : HMX-020

### HMX-023 — Bibliothèque de datasheets APEM versionnée

`Should` · `V1` · `3 pts` · `À faire`

**User story** : En tant que chef produit, je veux stocker les datasheets APEM avec leur version afin de toujours comparer à la dernière révision.

**Critères d'acceptation**

- [ ] Upload PDF
- [ ] Numéro de révision
- [ ] Ancienne version archivée, pas supprimée

**Dépendances** : HMX-020

### HMX-024 — Synchronisation automatique avec le PIM

`Could` · `V1` · `5 pts` · `À faire`

**User story** : En tant qu'admin, je veux que le référentiel se mette à jour seul afin d'éviter les imports manuels.

**Critères d'acceptation**

- [ ] Synchro planifiée (quotidienne)
- [ ] Journal des changements

**Dépendances** : HMX-020

**Notes / risques** : Dépend de l'existence d'une API PIM.

## E3 Veille concurrentielle

_News sites + LinkedIn, résumé par concurrent_

| ID | Feature | Priorité | Release | Pts | Statut |
| --- | --- | --- | --- | --- | --- |
| HMX-030 | Gestion de la liste des concurrents | Must | MVP | 3 | À faire |
| HMX-031 | Collecte des actualités des sites concurrents | Must | MVP | 8 | À faire |
| HMX-032 | Spike : source de données LinkedIn | Must | MVP | 3 | À faire |
| HMX-033 | Collecte des posts LinkedIn concurrents | Must | MVP | 8 | À faire |
| HMX-034 | Classification et dédoublonnage des actus | Must | MVP | 5 | À faire |
| HMX-035 | Résumé IA par concurrent | Must | MVP | 8 | À faire |
| HMX-036 | Fiche concurrent | Must | MVP | 5 | À faire |
| HMX-037 | Score de pertinence pour APEM | Should | V1 | 5 | À faire |
| HMX-038 | Alertes par mots-clés | Should | V1 | 3 | À faire |
| HMX-039 | Digest hebdomadaire | Should | V1 | 3 | À faire |
| HMX-040 | Export du rapport de veille | Could | V1 | 3 | À faire |
| HMX-041 | Matrice multi-concurrents | Could | V2 | 5 | À faire |
| HMX-042 | Sources additionnelles (salons, offres d'emploi, brevets) | Won't | V2 | 8 | À faire |

### HMX-030 — Gestion de la liste des concurrents

`Must` · `MVP` · `3 pts` · `À faire`

**User story** : En tant que chef produit, je veux déclarer les concurrents suivis afin de cadrer la veille.

**Critères d'acceptation**

- [ ] Champs : nom, site, URL page news / RSS, URL page LinkedIn, pays, familles produits, tier stratégique
- [ ] Activer/désactiver un concurrent

**Notes / risques** : Liste initiale : voir onglet Hypothèses.

### HMX-031 — Collecte des actualités des sites concurrents

`Must` · `MVP` · `8 pts` · `À faire`

**User story** : En tant que chef produit, je veux que l'app récupère automatiquement les news publiées sur les sites des concurrents afin de ne rien rater.

**Critères d'acceptation**

- [ ] Flux RSS utilisé si disponible, sinon lecture de la page news
- [ ] Respect robots.txt
- [ ] Fréquence quotidienne
- [ ] Article stocké avec date, titre, URL, extrait

**Dépendances** : HMX-030, HMX-092

### HMX-032 — Spike : source de données LinkedIn

`Must` · `MVP` · `3 pts` · `À faire`

**User story** : En tant qu'équipe projet, je veux choisir une voie d'accès LinkedIn conforme avant de développer afin d'éviter un blocage juridique ou technique.

**Critères d'acceptation**

- [ ] Comparatif écrit de 3 options (fournisseur de données agréé, API officielle, saisie / partage manuel d'URL de posts)
- [ ] Avis juridique
- [ ] Décision documentée

**Dépendances** : HMX-100

**Notes / risques** : Le scraping de LinkedIn est interdit par ses CGU : risque de blocage de comptes et juridique.

### HMX-033 — Collecte des posts LinkedIn concurrents

`Must` · `MVP` · `8 pts` · `À faire`

**User story** : En tant que chef produit, je veux voir les publications LinkedIn des pages entreprise concurrentes afin de capter lancements, salons et recrutements.

**Critères d'acceptation**

- [ ] Posts récupérés selon la voie retenue au spike
- [ ] Date, texte, lien
- [ ] Ajout manuel d'une URL de post possible en secours

**Dépendances** : HMX-032

### HMX-034 — Classification et dédoublonnage des actus

`Must` · `MVP` · `5 pts` · `À faire`

**User story** : En tant que chef produit, je veux des actus classées par thème afin de filtrer ce qui compte.

**Critères d'acceptation**

- [ ] Catégories : lancement produit, salon/événement, partenariat, M&A, certification/norme, recrutement, résultats
- [ ] Doublon site + LinkedIn fusionné
- [ ] Correction manuelle de la catégorie

**Dépendances** : HMX-031, HMX-033, HMX-090

### HMX-035 — Résumé IA par concurrent

`Must` · `MVP` · `8 pts` · `À faire`

**User story** : En tant que chef produit, je veux un résumé par concurrent sur une période afin de comprendre sa dynamique sans tout lire.

**Critères d'acceptation**

- [ ] Période 7 j / 30 j / trimestre
- [ ] 5 à 8 points clés
- [ ] Chaque point lié à sa source
- [ ] Mention explicite « aucune activité » si rien de neuf

**Dépendances** : HMX-034, HMX-090

**Notes / risques** : Résumés reformulés, sans reprise de textes entiers.

### HMX-036 — Fiche concurrent

`Must` · `MVP` · `5 pts` · `À faire`

**User story** : En tant que commercial, je veux une fiche par concurrent afin d'avoir son profil et son actualité au même endroit.

**Critères d'acceptation**

- [ ] Profil, dernier résumé, timeline des actus filtrable, produits concurrents déjà comparés / scannés

**Dépendances** : HMX-035

### HMX-037 — Score de pertinence pour APEM

`Should` · `V1` · `5 pts` · `À faire`

**User story** : En tant que chef produit, je veux que chaque actu soit notée selon son impact sur nos marchés afin de prioriser ma lecture.

**Critères d'acceptation**

- [ ] Score 1-3 selon marchés (véhicules spéciaux, industriel, agricole, défense) et familles produits
- [ ] Règles modifiables

**Dépendances** : HMX-034

### HMX-038 — Alertes par mots-clés

`Should` · `V1` · `3 pts` · `À faire`

**User story** : En tant que chef produit, je veux être alerté quand un concurrent publie sur un sujet sensible afin de réagir vite.

**Critères d'acceptation**

- [ ] Mots-clés configurables (ex. joystick, MIL-STD-461, membrane keypad)
- [ ] Notification in-app + email

**Dépendances** : HMX-034

### HMX-039 — Digest hebdomadaire

`Should` · `V1` · `3 pts` · `À faire`

**User story** : En tant que manager, je veux recevoir chaque lundi un résumé de la veille afin de la partager avec mon équipe.

**Critères d'acceptation**

- [ ] Email / Teams hebdo
- [ ] 1 bloc par concurrent actif
- [ ] Lien vers la fiche
- [ ] Désinscription possible

**Dépendances** : HMX-035

### HMX-040 — Export du rapport de veille

`Could` · `V1` · `3 pts` · `À faire`

**User story** : En tant que chef produit, je veux exporter la veille en PDF ou PowerPoint afin de la présenter en comité.

**Critères d'acceptation**

- [ ] Export PDF et PPTX aux couleurs APEM
- [ ] Choix des concurrents et de la période

**Dépendances** : HMX-035

### HMX-041 — Matrice multi-concurrents

`Could` · `V2` · `5 pts` · `À faire`

**User story** : En tant que chef produit, je veux une vue croisée concurrents × thèmes afin de repérer les tendances du marché.

**Critères d'acceptation**

- [ ] Heatmap du volume d'actus par thème et par concurrent sur 12 mois

**Dépendances** : HMX-034

### HMX-042 — Sources additionnelles (salons, offres d'emploi, brevets)

`Won't` · `V2` · `8 pts` · `À faire`

**User story** : En tant que chef produit, je veux suivre d'autres signaux faibles afin d'anticiper les mouvements concurrents.

**Critères d'acceptation**

- [ ] Hors périmètre actuel : à réévaluer après le MVP

## E4 Comparateur datasheets

_Extraction PDF, normalisation, comparatif vs APEM_

| ID | Feature | Priorité | Release | Pts | Statut |
| --- | --- | --- | --- | --- | --- |
| HMX-050 | Import de datasheets (glisser-déposer ou lien) | Must | MVP | 5 | À faire |
| HMX-051 | Extraction automatique des specs | Must | MVP | 13 | À faire |
| HMX-052 | Normalisation des unités et attributs | Must | MVP | 8 | À faire |
| HMX-053 | Choix de la référence APEM | Must | MVP | 5 | À faire |
| HMX-054 | Tableau comparatif avec écarts | Must | MVP | 8 | À faire |
| HMX-055 | Validation humaine des valeurs extraites | Must | MVP | 5 | À faire |
| HMX-056 | Export du comparatif | Should | MVP | 3 | À faire |
| HMX-057 | Synthèse IA forces / faiblesses | Should | V1 | 5 | À faire |
| HMX-058 | Sauvegarde et partage des comparatifs | Should | V1 | 3 | À faire |
| HMX-059 | Récupération de datasheet par référence ou URL | Could | V1 | 5 | À faire |
| HMX-060 | Pondération des critères par marché | Could | V2 | 5 | À faire |

### HMX-050 — Import de datasheets (glisser-déposer ou lien)

`Must` · `MVP` · `5 pts` · `À faire`

**User story** : En tant que chef produit, je veux importer des datasheets en les glissant-déposant ou en collant un lien internet afin de lancer un comparatif rapidement.

**Critères d'acceptation**

- [ ] Zone de glisser-déposer + bouton Parcourir
- [ ] Champ « lien » qui télécharge le PDF depuis une URL http(s)
- [ ] 5 PDF max, 20 Mo par fichier
- [ ] Statut par fichier (téléchargement, extraction, prêt)
- [ ] Message clair si le lien est invalide ou ne pointe pas vers un PDF
- [ ] Retrait d'un fichier possible

### HMX-051 — Extraction automatique des specs

`Must` · `MVP` · `13 pts` · `À faire`

**User story** : En tant que chef produit, je veux que l'app lise les specs du PDF afin de ne pas les ressaisir.

**Critères d'acceptation**

- [ ] Extraction texte + tableaux
- [ ] OCR pour PDF scannés
- [ ] Chaque valeur liée à sa page source
- [ ] Taux d'extraction correct ≥ 85 % sur un jeu de test de 30 datasheets

**Dépendances** : HMX-021, HMX-090

**Notes / risques** : Plus gros risque technique du module : prévoir un jeu de test dès le sprint 1.

### HMX-052 — Normalisation des unités et attributs

`Must` · `MVP` · `8 pts` · `À faire`

**User story** : En tant que chef produit, je veux que les valeurs soient ramenées aux mêmes unités et aux mêmes noms afin de les comparer réellement.

**Critères d'acceptation**

- [ ] Synonymes FR/EN/DE mappés sur la taxonomie
- [ ] Conversions (N ↔ gf, °F ↔ °C, mm ↔ in)
- [ ] Plages min/max gérées
- [ ] Valeur d'origine conservée

**Dépendances** : HMX-021, HMX-051

### HMX-053 — Choix de la référence APEM

`Must` · `MVP` · `5 pts` · `À faire`

**User story** : En tant que chef produit, je veux qu'un produit APEM serve de colonne de référence afin de situer les concurrents par rapport à notre offre.

**Critères d'acceptation**

- [ ] Suggestion automatique du produit APEM le plus proche (famille + specs)
- [ ] Choix manuel possible
- [ ] Référence affichée en première colonne

**Dépendances** : HMX-020, HMX-052

### HMX-054 — Tableau comparatif avec écarts

`Must` · `MVP` · `8 pts` · `À faire`

**User story** : En tant que chef produit, je veux un tableau côte à côte avec les écarts mis en évidence afin de voir d'un coup d'œil où APEM est devant ou derrière.

**Critères d'acceptation**

- [ ] Code couleur sobre par cellule : meilleur / équivalent / inférieur / non spécifié vs APEM
- [ ] Règle « plus haut = mieux » paramétrée par attribut
- [ ] Filtre « écarts uniquement »

**Dépendances** : HMX-053

### HMX-055 — Validation humaine des valeurs extraites

`Must` · `MVP` · `5 pts` · `À faire`

**User story** : En tant que chef produit, je veux corriger une valeur mal extraite afin que le comparatif soit fiable.

**Critères d'acceptation**

- [ ] Clic sur une valeur → ouvre le PDF à la bonne page
- [ ] Édition inline
- [ ] Valeurs corrigées marquées « vérifié »

**Dépendances** : HMX-051

### HMX-056 — Export du comparatif

`Should` · `MVP` · `3 pts` · `À faire`

**User story** : En tant que commercial, je veux exporter le comparatif afin de l'utiliser en rendez-vous client ou en interne.

**Critères d'acceptation**

- [ ] Export Excel et PDF
- [ ] Logo APEM
- [ ] Date et sources listées

**Dépendances** : HMX-054

### HMX-057 — Synthèse IA forces / faiblesses

`Should` · `V1` · `5 pts` · `À faire`

**User story** : En tant que commercial, je veux un argumentaire en quelques lignes afin de défendre le produit APEM face au concurrent.

**Critères d'acceptation**

- [ ] 3 forces et 3 points de vigilance APEM, chacun appuyé sur une ligne du tableau
- [ ] Aucune affirmation sans donnée

**Dépendances** : HMX-054, HMX-090

### HMX-058 — Sauvegarde et partage des comparatifs

`Should` · `V1` · `3 pts` · `À faire`

**User story** : En tant que chef produit, je veux enregistrer et partager un comparatif afin que l'équipe commerciale le réutilise.

**Critères d'acceptation**

- [ ] Nom, tags, lien de partage interne
- [ ] Liste des comparatifs filtrable par famille et concurrent

**Dépendances** : HMX-054

### HMX-059 — Récupération de datasheet par référence ou URL

`Could` · `V1` · `5 pts` · `À faire`

**User story** : En tant que chef produit, je veux saisir une référence concurrente afin que l'app trouve elle-même la datasheet.

**Critères d'acceptation**

- [ ] Recherche web de la datasheet officielle
- [ ] Proposition des 3 meilleurs liens
- [ ] Téléchargement après confirmation

**Dépendances** : HMX-076

### HMX-060 — Pondération des critères par marché

`Could` · `V2` · `5 pts` · `À faire`

**User story** : En tant que chef produit, je veux pondérer les critères selon le marché afin d'obtenir un score adapté (défense, agricole…).

**Critères d'acceptation**

- [ ] Profils de pondération (ex. défense : MIL-STD-461, IP
- [ ] Agricole : vibrations, UV)
- [ ] Score global affiché

**Dépendances** : HMX-054

## E5 HMI Scanner

_Photo → type, fabricant probable, datasheet_

| ID | Feature | Priorité | Release | Pts | Statut |
| --- | --- | --- | --- | --- | --- |
| HMX-070 | Prise de photo ou import | Must | MVP | 3 | À faire |
| HMX-071 | Nettoyage des photos (EXIF, visages) | Must | MVP | 3 | À faire |
| HMX-072 | Contexte du scan | Should | MVP | 2 | À faire |
| HMX-073 | Identification du type de composant | Must | MVP | 8 | À faire |
| HMX-074 | Lecture des marquages et logos | Must | MVP | 5 | À faire |
| HMX-075 | Estimation du fabricant probable | Must | MVP | 8 | À faire |
| HMX-076 | Recherche de datasheet disponible | Must | MVP | 8 | À faire |
| HMX-077 | Suggestion de l'équivalent APEM | Should | V1 | 5 | À faire |
| HMX-078 | Envoi vers le comparateur | Should | V1 | 3 | À faire |
| HMX-079 | Galerie des scans | Should | V1 | 3 | À faire |
| HMX-080 | Correction et apprentissage | Should | V1 | 3 | À faire |
| HMX-081 | Mode hors ligne | Could | V2 | 5 | À faire |

### HMX-070 — Prise de photo ou import

`Must` · `MVP` · `3 pts` · `À faire`

**User story** : En tant qu'utilisateur terrain, je veux photographier une HMI ou importer une image afin de la faire analyser.

**Critères d'acceptation**

- [ ] Caméra native sur mobile
- [ ] Import galerie
- [ ] Jusqu'à 3 photos par scan (vue de face, marquage, arrière)

**Dépendances** : HMX-004

### HMX-071 — Nettoyage des photos (EXIF, visages)

`Must` · `MVP` · `3 pts` · `À faire`

**User story** : En tant qu'entreprise, je veux que les photos soient nettoyées à l'envoi afin de respecter le RGPD.

**Critères d'acceptation**

- [ ] Suppression des métadonnées GPS/EXIF
- [ ] Floutage automatique des visages
- [ ] Stockage UE

**Dépendances** : HMX-091

### HMX-072 — Contexte du scan

`Should` · `MVP` · `2 pts` · `À faire`

**User story** : En tant qu'utilisateur, je veux ajouter un contexte à ma photo afin que l'équipe comprenne où et pourquoi elle a été prise.

**Critères d'acceptation**

- [ ] Champs : lieu (salon, client, véhicule), application, note libre, tags

**Dépendances** : HMX-070

### HMX-073 — Identification du type de composant

`Must` · `MVP` · `8 pts` · `À faire`

**User story** : En tant qu'utilisateur, je veux que l'app reconnaisse ce qu'elle voit afin de qualifier le composant.

**Critères d'acceptation**

- [ ] Type (bouton-poussoir, voyant, joystick, clavier membrane, panel), caractéristiques visibles (diamètre estimé, rétroéclairage, couleurs, montage)
- [ ] Indice de confiance par attribut

**Dépendances** : HMX-090

### HMX-074 — Lecture des marquages et logos

`Must` · `MVP` · `5 pts` · `À faire`

**User story** : En tant qu'utilisateur, je veux que l'app lise les références et logos visibles afin d'identifier précisément le produit.

**Critères d'acceptation**

- [ ] OCR des marquages
- [ ] Détection de logo
- [ ] Texte lu affiché et modifiable

**Dépendances** : HMX-070

### HMX-075 — Estimation du fabricant probable

`Must` · `MVP` · `8 pts` · `À faire`

**User story** : En tant que chef produit, je veux connaître le fabricant probable afin de savoir à qui nous avons affaire.

**Critères d'acceptation**

- [ ] Top 3 fabricants avec score de confiance et justification (logo, référence, design)
- [ ] « inconnu » affiché plutôt qu'une supposition faible

**Dépendances** : HMX-073, HMX-074, HMX-030

### HMX-076 — Recherche de datasheet disponible

`Must` · `MVP` · `8 pts` · `À faire`

**User story** : En tant que chef produit, je veux savoir si une datasheet existe pour le produit identifié afin de l'analyser.

**Critères d'acceptation**

- [ ] Recherche web ciblée (site fabricant prioritaire)
- [ ] Statut : trouvée / non trouvée
- [ ] Lien direct
- [ ] Source affichée

**Dépendances** : HMX-075

### HMX-077 — Suggestion de l'équivalent APEM

`Should` · `V1` · `5 pts` · `À faire`

**User story** : En tant que commercial, je veux voir le produit APEM le plus proche afin de proposer une alternative au client.

**Critères d'acceptation**

- [ ] 1 à 3 produits APEM proposés avec % de correspondance
- [ ] Lien vers la fiche

**Dépendances** : HMX-020, HMX-073

### HMX-078 — Envoi vers le comparateur

`Should` · `V1` · `3 pts` · `À faire`

**User story** : En tant que chef produit, je veux envoyer la datasheet trouvée dans le comparateur en un clic afin d'enchaîner l'analyse.

**Critères d'acceptation**

- [ ] Bouton « Comparer à APEM »
- [ ] Comparatif pré-rempli avec la datasheet et l'équivalent APEM

**Dépendances** : HMX-076, HMX-054

### HMX-079 — Galerie des scans

`Should` · `V1` · `3 pts` · `À faire`

**User story** : En tant qu'équipe, je veux retrouver tous les scans afin de capitaliser sur les observations terrain.

**Critères d'acceptation**

- [ ] Grille filtrable par fabricant, type, lieu, auteur, date

**Dépendances** : HMX-075

### HMX-080 — Correction et apprentissage

`Should` · `V1` · `3 pts` · `À faire`

**User story** : En tant qu'utilisateur, je veux confirmer ou corriger le fabricant proposé afin d'améliorer les identifications suivantes.

**Critères d'acceptation**

- [ ] Bouton confirmer / corriger
- [ ] Correction stockée et réutilisée comme exemple
- [ ] Taux de bonnes identifications suivi

**Dépendances** : HMX-075

### HMX-081 — Mode hors ligne

`Could` · `V2` · `5 pts` · `À faire`

**User story** : En tant que commercial en salon sans réseau, je veux mettre mes photos en file d'attente afin qu'elles partent à la reconnexion.

**Critères d'acceptation**

- [ ] File locale chiffrée
- [ ] Envoi automatique au retour du réseau

**Dépendances** : HMX-004

## E6 IA & données

_Garde-fous IA, hébergement UE, collecte planifiée_

| ID | Feature | Priorité | Release | Pts | Statut |
| --- | --- | --- | --- | --- | --- |
| HMX-090 | Couche IA avec garde-fous | Must | MVP | 5 | À faire |
| HMX-091 | Hébergement et stockage en UE | Must | MVP | 3 | À faire |
| HMX-092 | Ordonnanceur de collecte | Must | MVP | 5 | À faire |
| HMX-093 | Suivi des coûts IA | Should | V1 | 2 | À faire |
| HMX-094 | Intégration Teams / SharePoint | Could | V2 | 5 | À faire |

### HMX-090 — Couche IA avec garde-fous

`Must` · `MVP` · `5 pts` · `À faire`

**User story** : En tant qu'utilisateur, je veux des réponses IA sourcées et prudentes afin de pouvoir m'y fier.

**Critères d'acceptation**

- [ ] Chaque affirmation liée à une source
- [ ] Indice de confiance
- [ ] « non trouvé » plutôt qu'une invention
- [ ] Prompts versionnés

**Notes / risques** : Choix du fournisseur LLM (vision + texte) à arbitrer.

### HMX-091 — Hébergement et stockage en UE

`Must` · `MVP` · `3 pts` · `À faire`

**User story** : En tant qu'entreprise, je veux que les données restent en Europe afin de respecter le RGPD et les règles du groupe.

**Critères d'acceptation**

- [ ] Hébergement région UE
- [ ] Chiffrement au repos et en transit
- [ ] Sauvegardes quotidiennes

### HMX-092 — Ordonnanceur de collecte

`Must` · `MVP` · `5 pts` · `À faire`

**User story** : En tant qu'admin, je veux que les collectes tournent seules et soient surveillées afin d'avoir une veille fiable.

**Critères d'acceptation**

- [ ] Jobs planifiés
- [ ] Relance en cas d'échec
- [ ] Alerte admin si une source échoue 3 fois

### HMX-093 — Suivi des coûts IA

`Should` · `V1` · `2 pts` · `À faire`

**User story** : En tant qu'admin, je veux suivre la consommation IA afin de maîtriser le budget.

**Critères d'acceptation**

- [ ] Coût par module et par mois
- [ ] Plafond mensuel avec alerte

**Dépendances** : HMX-090

### HMX-094 — Intégration Teams / SharePoint

`Could` · `V2` · `5 pts` · `À faire`

**User story** : En tant qu'utilisateur, je veux recevoir les alertes dans Teams et archiver les exports dans SharePoint afin de rester dans nos outils.

**Critères d'acceptation**

- [ ] Webhook Teams
- [ ] Dépôt automatique des exports dans un dossier SharePoint

**Dépendances** : HMX-038, HMX-040

## E7 Admin & conformité

_Cadre juridique, console admin, rétention_

| ID | Feature | Priorité | Release | Pts | Statut |
| --- | --- | --- | --- | --- | --- |
| HMX-100 | Validation juridique des sources | Must | MVP | 2 | À faire |
| HMX-101 | Console d'administration | Should | V1 | 5 | À faire |
| HMX-102 | Politique de rétention des données | Should | V1 | 2 | À faire |

### HMX-100 — Validation juridique des sources

`Must` · `MVP` · `2 pts` · `À faire`

**User story** : En tant qu'entreprise, je veux valider le cadre légal de la collecte afin d'éviter tout risque (CGU, droit d'auteur, RGPD).

**Critères d'acceptation**

- [ ] Note juridique signée couvrant sites web, LinkedIn et photos
- [ ] Règles intégrées au backlog

**Notes / risques** : À lancer dès le début : conditionne HMX-031/033.

### HMX-101 — Console d'administration

`Should` · `V1` · `5 pts` · `À faire`

**User story** : En tant qu'admin, je veux gérer utilisateurs, sources et quotas depuis une console afin de ne pas dépendre des développeurs.

**Critères d'acceptation**

- [ ] Gestion utilisateurs, état des sources (OK / en échec), quotas IA

**Dépendances** : HMX-002, HMX-092

### HMX-102 — Politique de rétention des données

`Should` · `V1` · `2 pts` · `À faire`

**User story** : En tant qu'entreprise, je veux une durée de conservation définie afin de limiter les données stockées.

**Critères d'acceptation**

- [ ] Durées paramétrables par type (actus, photos, PDF)
- [ ] Purge automatique

**Dépendances** : HMX-091
