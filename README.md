# Hosinox

Interface React d'une boutique en ligne : liste de produits, fiche détaillée, panier avec totaux et mode sombre. Projet destiné à la vente de produits en inox HOSINOX.

## État du projet

L'interface fonctionne avec des données de démonstration. Il reste à :

- remplacer les téléphones de `src/data.js` par le vrai catalogue inox, et les images par celles des produits (`public/img/`)
- vérifier la devise (dollar) et le taux de taxe (10 %, dans `src/cart.js`)
- ajouter un serveur, le paiement et l'assistant IA prévu, qui n'existent pas encore

Le panier est gardé en mémoire : il se vide au rechargement de la page.

## Installation

Il faut Node.js 22.12 ou plus.

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée, en général http://localhost:5173.

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm test` | Tests des calculs du panier |
| `npm run build` | Version de production dans `dist/` |
| `npm run preview` | Aperçu de la version de production |

Aucune variable d'environnement n'est nécessaire. À l'hébergement, toutes les adresses doivent renvoyer `index.html`, car la navigation se fait dans le navigateur.

## Organisation

- `src/data.js` : catalogue
- `src/cart.js` : calcul du panier
- `src/context.jsx` : état partagé (panier, fenêtre de confirmation)
- `src/components/` : pages et composants

## Technologies

React 19, React Router 7, styled-components, Bootstrap 4 et Vite.

## Crédits

Projet dérivé du tutoriel [react-phone-e-commerce-project](https://github.com/john-smilga/react-phone-e-commerce-project) de John Smilga.

## Licence

Les modifications apportées dans ce dépôt sont sous licence MIT. Le code d'origine a été publié sans fichier de licence : il reste la propriété de son auteur. Voir `LICENSE`.
