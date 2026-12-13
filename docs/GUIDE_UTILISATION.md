# Guide d'utilisation

## Prérequis

Aucune installation. Un navigateur moderne (Chrome, Firefox, Edge, Safari récent) suffit.

## Installation

1. Cloner le dépôt :

   ~~~
   git clone https://github.com/MJoel-Neel/theming_beginnig.git
   cd theming_beginnig
   ~~~

2. Ouvrir `index.html` dans le navigateur **ou** lancer un serveur local (recommandé).

## Lancement avec un serveur local

### Avec Python 3

~~~
python -m http.server 8000
~~~

### Avec Node.js

~~~
npx serve .
~~~

Ouvrir ensuite [http://localhost:8000](http://localhost:8000).

## Utilisation

1. Cliquez sur le bouton **Thème sombre / Thème clair** en haut à droite.
2. Le thème bascule instantanément.
3. Votre choix est mémorisé : il sera conservé à la prochaine visite.
4. Si aucun choix n'a été fait, la préférence système de l'appareil est respectée automatiquement.

## Navigation clavier

- `Tab` : atteindre le bouton.
- `Entrée` ou `Espace` : activer le bouton.

## Mise à jour de la favicon

Remplacez `favicon.svg` par votre propre fichier, puis mettez à jour la balise `<link rel="icon">` dans `index.html` si le nom ou le type change.