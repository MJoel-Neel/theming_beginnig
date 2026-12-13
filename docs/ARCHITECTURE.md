# Architecture

## Vue d'ensemble

Le projet est entièrement statique et repose sur trois fichiers indépendants.

```
theming_beginnig/
├── index.html
├── styles.css
├── script.js
├── favicon.svg
├── README.md
├── .gitignore
└── docs/
    ├── GUIDE_UTILISATION.md
    ├── DESCRIPTION_PROJET.md
    └── ARCHITECTURE.md
```

## Rôle de chaque fichier

### `index.html`

Structure sémantique de la page :

- `<header>` : contient le bouton de bascule.
- `<main>` : contenu principal (titre, cartes, formulaire de démo).
- `<footer>` : mention de copyright.

Le bouton possède les attributs d'accessibilité suivants :

- `aria-pressed` : indique si le thème sombre est actif.
- `aria-label` : décrit l'action du bouton (« Passer au thème sombre / clair »).
- Un élément `.icon` (visuel, `aria-hidden="true"`) et `.label` (texte).

La zone `#themeStatus` est marquée `aria-live="polite"` pour annoncer les changements aux lecteurs d'écran.

### `styles.css`

Utilise des **variables CSS** (`--bg`, `--fg`, etc.) définies dans `:root` et redéfinies dans `body.dark`. Cette approche permet :

- de centraliser les couleurs ;
- de basculer de thème en ajoutant une seule classe ;
- d'ajouter facilement de nouveaux thèmes.

Points notables :

- `prefers-color-scheme` est utilisé **uniquement en JavaScript** (pour décider du thème initial), pas en CSS, afin d'éviter les conflits avec le choix utilisateur.
- `prefers-reduced-motion` désactive les transitions pour les utilisateurs sensibles.
- `:focus-visible` assure un retour visuel au clavier.
- Un media query `< 480px` adapte la mise en page sur mobile.

### `script.js`

Encapsulé dans une IIFE (`(function () { … })()`) pour éviter de polluer l'espace global. Expose :

- `storage` : wrapper sécurisé autour de `localStorage` (try/catch).
- `prefersDark()` : lit la préférence système.
- `applyTheme(isDark, persist)` : applique la classe `.dark` et met à jour l'UI.
- `updateUI(isDark)` : synchronise `aria-pressed`, le label du bouton et le texte du statut.
- `init()` : initialise le thème et branche les écouteurs.

Le script est chargé avec `defer`, donc le DOM est prêt quand il s'exécute.

## Flux de fonctionnement

1. Au chargement, `init()` lit `localStorage.getItem('theme')`.
   - Si une valeur existe → elle est utilisée.
   - Sinon → `prefersDark()` détermine le thème initial.
2. Le thème est appliqué via `applyTheme(isDark, false)`.
3. Au clic sur le bouton, `applyTheme` bascule le thème et persiste (`true`).
4. Si l'utilisateur n'a jamais fait de choix explicite, un écouteur `matchMedia` met à jour le thème en direct si le système change.

## Sécurité

- Aucune donnée sensible stockée.
- `localStorage` encapsulé : si indisponible (navigation privée stricte), le projet fonctionne en mode non-persistant sans planter.

## Performances

- Aucune dépendance externe.
- Aucune requête réseau hors chargement initial.
- Poids total < 10 Ko.