# Design system HMI Explorer

Règles visuelles de l'application (story HMX-010). La page `/design-system` de l'application montre chaque élément en direct.

## Couleurs

La palette est restreinte : les couleurs par défaut de Tailwind sont désactivées, seules celles-ci existent (définies dans `app/globals.css`).

| Nom | Valeur | Usage |
| --- | --- | --- |
| `primary` | `#0B2545` | Navy APEM : bouton principal, éléments forts |
| `primary-hover`, `primary-soft` | `#13315C`, `#E7ECF3` | Survol et fond léger du navy |
| `accent` | `#0E7490` | Seule couleur d'accent : liens, focus clavier, mise en avant |
| `gray-50` → `gray-900` | | Fonds, bordures, textes |
| `success`, `warning`, `danger` | `#15803D`, `#B45309`, `#B91C1C` | Uniquement pour les badges et les messages d'état |

| `surface` | `#FFFFFF` | Fond des cartes, du menu et des barres |
| `on-fill` | `#FFFFFF` | Texte posé sur une couleur pleine (bouton principal, pastilles d'étape) |
| `media` | `#0F172A` | Fond derrière les photos et la vidéo, sombre dans les deux modes |

> ⚠️ Le navy et l'accent sont **provisoires** en attendant la charte APEM / IDEC. Pour les changer, modifiez seulement les valeurs dans `app/globals.css`.

Les noms de couleurs décrivent un **rôle**, pas une teinte. Utilisez `bg-surface` pour un fond de carte (pas `bg-white`) et `text-on-fill` pour un texte sur une couleur pleine (pas `text-white`), sinon le mode sombre ne s'appliquera pas.

## Mode sombre

Story HMX-014. Un bouton soleil / lune, dans le menu latéral (et en haut de l'écran sur mobile), bascule entre clair et sombre.

- Au premier passage, l'application suit le réglage de l'appareil. Ensuite, le choix est retenu dans le navigateur (`localStorage`, clé `hmx:theme`).
- Le thème est porté par `<html data-theme="dark">`. Un petit script dans `app/layout.tsx` l'applique avant l'affichage : pas de flash blanc.
- Les valeurs sombres sont dans `app/globals.css`, bloc `[data-theme="dark"]`. Les pages n'ont rien à faire : toutes les classes utilisent les mêmes noms de couleurs.

| Nom | Clair | Sombre |
| --- | --- | --- |
| `gray-50` (fond de page) | `#F8FAFC` | `#0B1220` |
| `surface` (cartes) | `#FFFFFF` | `#151E2E` |
| `gray-200` (bordures) | `#E2E8F0` | `#2C3A50` |
| `gray-600` (texte secondaire) | `#475569` | `#AEBBCD` |
| `gray-900` (texte principal) | `#0F172A` | `#F1F5F9` |
| `primary` | `#0B2545` | `#8AB4F8` |
| `accent` | `#0E7490` | `#22B8CF` |
| `success`, `warning`, `danger` | `#15803D`, `#B45309`, `#B91C1C` | `#4ADE80`, `#FBBF24`, `#F87171` |

**Contrastes WCAG AA** (4,5:1 pour le texte, 3:1 pour les icônes) : vérifiés pour chaque paire texte / fond utilisée, dans les deux modes. Le plus faible en sombre : rouge `danger` sur son fond léger, 5,7:1. Le plus faible en clair : `warning` sur son fond léger, 4,5:1. Le texte `gray-400` est trop pâle en clair (2,6:1) : réservez-le aux éléments décoratifs.

## Police

Une seule police sans-serif : **Inter**, chargée dans `app/layout.tsx` et hébergée avec le site. La hiérarchie se fait par la taille et la graisse :

- Titre de page : `text-2xl` à `text-3xl`, gras
- Titre de section : `text-xl`, semi-gras
- Titre de carte : `text-base`, semi-gras
- Texte secondaire : `text-sm`, `text-gray-600`

## Grille de 8 px

Une unité d'espacement Tailwind vaut **8 px** (au lieu de 4 px par défaut) : `p-1` = 8 px, `p-2` = 16 px, `gap-3` = 24 px, `h-5` = 40 px.

- N'utilisez pas de demi-unités (`p-0.5`, `py-1.5`) : elles sortent de la grille.
- Attention : `leading-*` suit aussi cette unité (`leading-6` = 48 px).

## Composants

Dans `app/components/ui/` :

| Composant | Fichier | Variantes | Règle |
| --- | --- | --- | --- |
| Bouton | `button.tsx` | `primary`, `secondary`, `ghost` | Un seul bouton principal par écran. `ButtonLink` pour naviguer vers une autre page. |
| Carte | `card.tsx` | `Card`, `CardTitle`, `CardText` | Regroupe un contenu lié. |
| Badge | `badge.tsx` | `neutral`, `accent`, `success`, `warning`, `danger` | Un ou deux mots. |
| Tableau | `table.tsx` | — | Défile horizontalement sur petit écran. |
| Squelette | `skeleton.tsx` | — | Reprend la forme du contenu attendu pendant un chargement. |
| État vide | `empty-state.tsx` | titre, description, action | Dire pourquoi c'est vide et proposer la prochaine action. |
| Erreur | `error-state.tsx` | titre, description, actions | Français simple, aucun détail technique, toujours au moins une action (Réessayer, Retour…). |
| Progression | `progress.tsx` | `running`, `done`, `error` | Barre + étapes nommées pour les traitements longs. Étapes prêtes dans `app/lib/progress-steps.ts`. |

## États de page

- `app/loading.tsx` : squelette affiché pendant le chargement d'une page.
- `app/error.tsx` : si une page plante, message « Une erreur est survenue » avec « Réessayer » et « Retour au tableau de bord ».
- `app/not-found.tsx` : « Page introuvable » pour une adresse inconnue.
