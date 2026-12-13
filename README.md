# theming_beginnig

Démonstration pédagogique d'un **basculement de thème sombre / clair** en HTML, CSS et JavaScript, sans aucune dépendance externe.

## Fonctionnalités

- Basculement entre thème clair et thème sombre.
- Mémorisation du choix via `localStorage`.
- Détection automatique de la préférence système (`prefers-color-scheme`).
- Accessibilité : navigation clavier, `aria-pressed`, `aria-live`, `:focus-visible`.
- Design responsive et transitions douces.

## Lancer le projet

Ouvrez simplement `index.html` dans un navigateur moderne. Aucune installation requise.

Pour un rendu optimal (notamment pour tester `localStorage` proprement), utilisez un serveur local :

```bash
# Python 3
python -m http.server 8000

# ou Node.js
npx serve .
```

Puis ouvrir [http://localhost:8000](http://localhost:8000).

## Structure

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

## Documentation

- [`docs/GUIDE_UTILISATION.md`](docs/GUIDE_UTILISATION.md) — installation et utilisation
- [`docs/DESCRIPTION_PROJET.md`](docs/DESCRIPTION_PROJET.md) — objectif et périmètre
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — organisation technique

## Technologies

- **HTML5** — structure sémantique
- **CSS3** — variables CSS, `prefers-color-scheme`, `prefers-reduced-motion`, responsive
- **JavaScript (vanilla, ES2015+)** — manipulation DOM, `localStorage`, `matchMedia`

## Licence

Projet de démonstration personnel — libre d'utilisation.