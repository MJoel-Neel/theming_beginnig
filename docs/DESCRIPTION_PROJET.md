# Description du projet

## Objectif

Ce projet est une **démonstration pédagogique** illustrant l'implémentation d'un basculement entre thème clair et thème sombre sur une page web, avec mémorisation de la préférence utilisateur.

Il sert de point de départ (« beginning ») pour comprendre :

- la manipulation du DOM en JavaScript ;
- l'ajout / suppression de classes CSS ;
- l'utilisation de `localStorage` ;
- la détection de la préférence système via `prefers-color-scheme` ;
- les bonnes pratiques d'accessibilité (ARIA, focus clavier).

## Public visé

Développeurs débutants souhaitant découvrir le theming côté client, ou toute personne cherchant un exemple minimal et propre.

## Périmètre

Le projet est volontairement minimal :

- une seule page statique ;
- aucune dépendance externe ;
- code organisé en trois fichiers : HTML, CSS et JavaScript.

## Ce que le projet n'est pas

- Ce n'est pas une bibliothèque réutilisable.
- Ce n'est pas un framework de theming avancé (pas de gestion de thèmes multiples, pas de SSR).
- Ce n'est pas destiné à la production tel quel.

## Évolutions possibles

- Ajout de thèmes supplémentaires (contraste élevé, sépia…).
- Intégration dans un framework (React, Vue…).
- Personnalisation via variables CSS exposées.
- Prévention du FOUC via un script inline dans le `<head>`.