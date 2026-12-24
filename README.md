# FleurSiteB

Interface d’une boutique de fleuriste en ligne, réalisée avec React, Vite et Tailwind CSS.

## Fonctionnalités

- Écran d’introduction
- Page d’accueil : bannière, meilleures ventes, occasions, avis et avantages
- Pages boutique, pages par occasion et fiches produit
- Page d’avis
- Panier latéral avec ajout et retrait d’articles, et notification à l’ajout

## Technologies

- React 18
- Vite 5
- Tailwind CSS 3 (avec PostCSS et Autoprefixer)
- Lucide React pour les icônes

## Installation

Prérequis : [Node.js](https://nodejs.org) 18, ou 20 et plus.

```bash
npm install
npm run dev
```

Ouvrez ensuite l’adresse affichée dans le terminal (en général http://localhost:5173).

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Génère la version de production dans `dist/` |
| `npm run preview` | Affiche localement la version générée |

## Structure

```
src/
├── main.jsx          Point d’entrée
├── App.jsx           Navigation et état du panier
├── index.css         Styles globaux
├── assets/images/    Images
├── data/mockData.js  Données de démonstration
└── components/
    ├── home/         Sections de l’accueil
    ├── intro/        Écran d’introduction
    ├── layout/       En-tête, menu, pied de page, bandeaux
    ├── shop/         Pages boutique, occasion, produit et avis
    └── ui/           Panier, recherche, carrousel, cartes, notes, notifications
```

## Fonctionnement

- **Navigation** : gérée par l’état React dans `App.jsx`, sans routeur. L’adresse de la page ne change pas et le bouton « Retour » du navigateur ne revient pas à l’écran précédent.
- **Panier** : conservé en mémoire. Il est vidé au rechargement de la page.

## Limites actuelles

- Pas d’URL propre à chaque page ou produit
- Pas de sauvegarde du panier

---

*Ce README a été rédigé avec l’aide de l’IA.*
