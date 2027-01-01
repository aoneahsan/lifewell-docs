---
title: Historique des changements pour les développeurs
description: "Les changements datés de l’API LifeWell, du serveur MCP, des webhooks et des flux de calendrier, du plus récent au plus ancien. L’API est en /v1."
keywords: [historique API LifeWell, changements API LifeWell, versions API]
topics: [developers, changelog]
sidebar_position: 8
last_update:
  date: 2026-12-26
  author: L’équipe LifeWell
---

# Historique des changements pour les développeurs

Chaque changement de l’API LifeWell, du serveur MCP, des webhooks et des flux de calendrier figure ici, du plus récent au plus ancien. La version de l’API fait partie de son adresse — `/v1` — et le [fichier OpenAPI](./api.md#where-is-the-full-reference) décrit toujours la version sous laquelle il se trouve.

Les changements de l’application elle-même figurent dans [l’historique des versions](../about/changelog.md).

## Décembre 2026 \{#december-2026}

- **Votre compte.** Une clé et une application connectée peuvent recevoir `account:read`. `GET /v1/account` et l’outil `list_account` de l’assistant répondent avec votre nom, votre offre et votre langue, et avec rien d’autre de votre compte.
- **Rendez-vous.** Un événement porte `with_name` : la personne avec qui vous avez rendez-vous, telle que vous l’avez saisie, quand elle ne figure pas parmi vos personnes.
- **Clés d’accès.** LifeWell vous envoie un e-mail une semaine avant l’expiration d’une clé.
- **L’adresse de LifeWell.** La page de connexion et la page où vous confirmez une suppression se trouvent désormais sur `https://lifewellapp.com`. L’adresse de base de l’API, celle du serveur MCP et celles de vos flux n’ont pas changé.

## 27 novembre 2026 \{#27-november-2026}

- **Flux de calendrier.** Un flux contient chaque répétition d’une entrée, ainsi que les anniversaires tirés des dates de naissance de vos personnes.

## 26 novembre 2026 \{#26-november-2026}

- **Réessayer sans risque.** `Idempotency-Key` est prise en compte pour chaque requête qui ajoute quelque chose : dans les 24 heures, la même clé d’idempotence et le même corps rendent le premier enregistrement.

## 20 novembre 2026 \{#20-november-2026}

- **Webhooks.** Un message qui échoue huit fois ne désactive plus son adresse. Une adresse se désactive sur une réponse `410 Gone`, ou quand rien n’est passé pendant cinq jours.
- **Erreurs.** Ce que les règles de LifeWell refusent reçoit `409` ou un autre `4xx` qui dit pourquoi, là où c’était auparavant `500`.

## 19 novembre 2026 \{#19-november-2026}

- Activés dans LifeWell : les clés d’accès (Paramètres → Autres applications), l’API `/v1` avec son fichier OpenAPI, le serveur MCP pour les assistants IA, les webhooks, les flux de calendrier et la connexion en deux étapes (Paramètres → Sécurité).
