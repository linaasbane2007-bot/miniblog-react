# MiniBlog Explorer

Application React pour lire des articles, voir leurs auteurs, garder des favoris et publier un article.

Les données viennent de l'API de test [JSONPlaceholder](https://jsonplaceholder.typicode.com).

## Installation

```bash
npm install
npm run dev
```

Ouvrir ensuite l'adresse affichée dans le terminal.

## Routes

| Route | Page |
|---|---|
| `/` | Accueil |
| `/articles` | Liste des articles et recherche |
| `/articles/:id` | Détail d'un article et commentaires |
| `/auteurs` | Liste des auteurs |
| `/auteurs/:id` | Profil d'un auteur et ses articles |
| `/nouveau` | Création d'un article (simulée par l'API) |
| `/favoris` | Articles favoris |
| `*` | Page 404 |

## Captures d'écran

![Liste des articles](captures/articles.png)

![Détail d'un article](captures/detail.png)

![Favoris](captures/favoris.png)