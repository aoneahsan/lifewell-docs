---
title: "Architecture : ce qui tourne où dans LifeWell"
description: "Une application monopage statique sur Postgres, avec des fonctions edge là où le navigateur ne doit rien détenir : ce qui tourne où, et sans serveur."
keywords: [architecture LifeWell, Supabase, React, Vite, Capacitor, fonctions edge, application monopage]
topics: [concepts, architecture]
sidebar_position: 1
sidebar_label: "Architecture"
---

# Architecture

Une **application monopage statique**. La compilation produit un dossier de fichiers ; ce dossier constitue tout le déploiement. Aucun serveur Node n’intervient.

## Vue d’ensemble \{#the-shape}

```text
Navigateur / WebView Android
        │
        ├──────────────► Postgres, par PostgREST          (toutes les lectures et écritures ordinaires)
        │                 · sécurité au niveau des lignes
        │                 · droits par colonne
        │                 · plafond strict de 50 lignes par liste
        │
        └──────────────► Fonctions edge, sur Deno         (seulement ce qu’un navigateur ne doit pas détenir)
                          · les deux formulaires publics, derrière un contrôle anti-robots
                          · l’ouverture d’un lien partagé
                          · l’échange de jetons Google Drive
                          · les fonctions d’IA, et votre propre clé d’IA
                          · les exports programmés
                          · les paiements, par carte et par Google Play
                          · l’API, le serveur MCP et les webhooks
                          · les codes de récupération de la connexion en deux étapes
                          · la suppression d’un compte
                          · les actions d’administration sur les comptes
```

## La seule règle qui décide \{#the-one-rule-that-decides-which}

> Le navigateur parle directement à la base de données pour les données ordinaires. Une fonction edge n’est utilisée **que** si l’opération a besoin de quelque chose que le navigateur ne doit jamais détenir — un secret, un privilège élevé, ou la confiance accordée à ce que quelqu’un a saisi.

Tout le reste est une requête directe, faite sous votre identité, selon les règles décrites dans [Confidentialité et sécurité](./privacy-and-security.md).

## Pourquoi la barrière se trouve dans la base de données \{#why-the-boundary-sits-in-the-database}

Parce qu’une autorisation placée dans le code de l’application est une autorisation à laquelle il faut penser à chaque appel. Avec la sécurité au niveau des lignes, c’est la *base de données* qui refuse : une requête mal écrite ne renvoie rien, au lieu de renvoyer les lignes de quelqu’un d’autre.

C’est aussi pourquoi il n’y a pas d’ORM dans l’application en service. Le schéma est écrit en TypeScript et transformé en migrations à part, mais l’application elle-même ne passe que par la bibliothèque cliente, sous l’identité de la personne connectée, avec les règles en vigueur.

## Les composants techniques \{#what-it-is-built-from}

| Couche | Choix |
|---|---|
| Framework | React 19 |
| Compilation | Vite 8, sans source maps en production |
| Navigation | Routes définies par les fichiers, avec des paramètres de recherche typés |
| État du serveur | TanStack Query |
| État du client | Zustand, jamais le contexte React pour l’état de l’application |
| Formulaires | React Hook Form et Zod, et les fonctions edge vérifient elles aussi avec Zod ce qu’elles reçoivent |
| Accessibilité | React Aria Components gère le DOM, les attributs ARIA et le comportement au clavier de chaque composant |
| Styles | Tailwind v4, configuré dans CSS plutôt que dans un fichier de configuration |
| Graphiques | D3 |
| Texte enrichi | Tiptap |
| Stockage local | Une seule bibliothèque autorisée à utiliser le stockage du navigateur |
| Android | Capacitor 9 |

## Pourquoi Postgres, pas Firebase \{#not-firebase}

La version 2.x fonctionnait sur Firebase. L’un des problèmes corrigés par la reconstruction était l’épuisement du quota gratuit de lectures, qui avait interrompu l’application pendant une journée.

Le partage en est une autre raison. Autoriser une personne nommée à lire une partie d’un dossier est une question de lignes. Postgres y répond dans la base ; l’ancien stockage de documents utilisait un fichier de règles qui devait suivre chaque requête.

## État dans l’adresse \{#url-state}

Fenêtres, onglets, filtres, tris, pagination et termes recherchés figurent dans l’adresse plutôt que seulement dans l’état d’un composant. Actualiser la page ne vous fait pas perdre votre place ; le lien vers ce que vous voyez ouvre ce que vous voyez.
