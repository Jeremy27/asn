# asn

Site vitrine du cabinet de **Me Anne-Sophie Noël**, avocate au Barreau du Havre, spécialisée en droit pénal.

Disponible en ligne : [annesophienoel.fr](https://annesophienoel.fr)

[![License: CC BY-NC 4.0](https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc/4.0/)

## Stack

- HTML/CSS/JS statique, aucun framework
- CSS maison (pas de Tailwind, pas de build)
- [AOS](https://michalsnik.github.io/aos/) pour les animations au scroll (via CDN)
- Formulaire de contact via [FormSubmit](https://formsubmit.co)
- Google Maps chargé uniquement après consentement RGPD
- PWA (manifest + favicon SVG)

## Structure

```
.
├── index.html          Page d'accueil
├── merci.html          Confirmation après envoi du formulaire
├── pages/              Pages internes (compétences, équipe, honoraires, etc.)
├── css/style.css       Feuille de style unique
├── js/main.js          Parallax, menu mobile, bannière cookies, map loader
├── img/                Images et favicon SVG
├── manifest.json       Manifest PWA
├── robots.txt
├── sitemap.xml
└── nbproject/          Projet NetBeans (site.root.folder=.)
```

## Développement

Aucun build nécessaire. Ouvrir `index.html` dans un navigateur, ou servir en local :

```bash
python3 -m http.server 8000
```

## Conformité RGPD

- Bannière de consentement au premier visit (stockée en `localStorage`)
- Google Maps n'est chargé qu'après consentement (explicite via bannière ou clic sur "Afficher la carte")
- Page dédiée : `pages/confidentialite.html`
- Lien "Gérer mes cookies" en footer pour réinitialiser le choix

## Déploiement

Hébergement sur GitHub Pages. Tout push sur `main` est publié automatiquement.

## Licence

Le contenu rédactionnel (textes, photo, logo) est la propriété exclusive d'Anne-Sophie Noël. Le code source est sous licence CC BY-NC 4.0.
