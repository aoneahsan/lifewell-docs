---
title: "L’API LifeWell : REST et OpenAPI"
description: "L’API REST de LifeWell : une adresse de base, des pages de 20 lignes par défaut et 50 au plus, et le fichier OpenAPI qui décrit chaque route."
keywords: [API LifeWell, API REST LifeWell, OpenAPI, pagination API, next_cursor]
topics: [developers, api, reference]
sidebar_position: 3
last_update:
  date: 2026-12-26
  author: L’équipe LifeWell
sidebar_label: "L’API LifeWell"
---

# L’API LifeWell

L’API LifeWell est une API REST à une seule adresse de base. Toutes ses routes et tous ses champs sont décrits dans un fichier OpenAPI lisible par une machine, et c’est ce fichier — pas cette page — qui fait référence. Cette page vous dit où il se trouve, comment le lire, et les règles que suit chaque route.

## Quelle est l’adresse de base ? \{#what-is-the-base-address}

```text
https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1
```

Le `v1` final est la version de l’API. Chaque requête demande une clé d’accès ou une connexion d’application — voir [Authentification](./authentication.md). Appelez-la depuis un script ou un serveur : une requête venue d’une page d’un autre site web est refusée.

```bash
curl -H "Authorization: Bearer $LIFEWELL_KEY" \
  https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/token
```

`/v1/token` est une bonne première requête : elle dit quelles portées a la clé, et n’importe quelle clé peut la faire. Avec la portée `account:read`, `/v1/account` répond avec votre nom, votre offre et votre langue.

## Où trouver la référence complète ? \{#where-is-the-full-reference}

| Fichier | Adresse | Ouvrir avec |
|---|---|---|
| OpenAPI 3.1, JSON | [`/v1/openapi.json`](https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/openapi.json) | N’importe quel outil OpenAPI : Swagger UI, Redocly, Postman, Insomnia, ou un générateur de client |
| Le même contenu, en Markdown, avec les événements de webhook de chaque partie | [`/v1/openapi.md`](https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/openapi.md) | Un navigateur, un éditeur de texte ou un assistant IA dans lequel vous le collez |

Aucun des deux ne demande de clé. Les deux sont construits à partir de la même source que l’API elle-même : ils ne peuvent donc ni décrire une route qui n’existe pas, ni en oublier une qui existe. Il n’y a pas de page par ressource sur ce site ; le détail se trouve dans le fichier.

## Comment lire le fichier OpenAPI ? \{#how-do-i-read-the-openapi-file}

Trois de ses parties répondent à la plupart des questions :

- **`paths`** — chaque route, sa méthode, la portée dont elle a besoin, et les filtres et ordres de tri qu’une liste accepte.
- **`components.schemas`** — chaque champ qu’une réponse peut porter, avec son type. Un champ qui n’y figure pas n’est jamais envoyé.
- **`components.securitySchemes`** — les deux moyens d’entrer : une clé d’accès, et OAuth.

Les parties de votre dossier que l’API atteint, et les champs de chacune, sont exactement ceux que le fichier énumère. Ce qui n’y figure pas ne peut pas être atteint, et c’est voulu.

## Comment fonctionne la pagination ? \{#how-does-pagination-work}

Chaque liste est découpée en pages :

- **20 lignes par page** par défaut, et **50 au plus**. `limit` fixe le nombre.
- Une page suivie d’une autre porte un `next_cursor`, sous `meta`. Renvoyez cette valeur comme `cursor` pour obtenir la page suivante.
- Sur la dernière page, `next_cursor` vaut `null`.

Un curseur est un marque-page, pas un numéro de page : une ligne ajoutée pendant que vous lisez ne décale donc pas tout d’un cran.

## Comment réessayer sans ajouter deux fois la même chose ? \{#how-do-i-retry-without-adding-something-twice}

Envoyez un en-tête `Idempotency-Key`, n’importe quelle chaîne unique de 128 caractères au plus, avec une requête qui ajoute quelque chose. Si la réponse ne vous est jamais parvenue, renvoyez la même requête avec la même clé d’idempotence dans les 24 heures : vous récupérez le premier enregistrement, et rien n’est ajouté deux fois. La même clé d’idempotence avec un corps différent est refusée avec `409`.

## Qu’en est-il des limites de débit et des erreurs ? \{#what-about-rate-limits-and-errors}

Elles sont les mêmes sur chaque route. Les limites et les erreurs se trouvent sur la page [Authentification](./authentication.md#what-are-the-rate-limits).
