---
title: Relier LifeWell à d’autres applications
description: "Quatre façons, pour ce qui est hors de LifeWell, d’atteindre votre dossier : flux de calendrier, clés d’accès, assistant IA par MCP et webhooks."
keywords: [relier LifeWell à d’autres applications, API LifeWell, MCP LifeWell, webhooks LifeWell, flux de calendrier LifeWell]
topics: [developers, api]
sidebar_position: 1
last_update:
  date: 2026-12-26
  author: L’équipe LifeWell
---

# Relier LifeWell à d’autres applications

Quatre choses extérieures à LifeWell peuvent atteindre votre dossier, et chacune entre par sa propre porte : une **application de calendrier** par un flux, un **script** par une clé d’accès, un **assistant IA** par MCP, et **une autre application** par des webhooks. Chaque porte est ouverte par vous, depuis **Paramètres → Autres applications**, et chacune peut être refermée depuis la même page.

## À quoi cela sert-il ? \{#what-is-this-for}

Surtout à un souhait tout simple : voir ce que LifeWell garde sans ouvrir LifeWell. Votre arbre familial dans une autre application que vous utilisez déjà. Vos rendez-vous dans le calendrier de votre téléphone, à côté de vos réunions de travail, au lieu d’un second calendrier qu’il faut penser à regarder.

## Quelle porte vous faut-il ? \{#which-door-do-i-need}

| Vous voulez | Utilisez | Cela peut | Commencez ici |
|---|---|---|---|
| Mettre le calendrier de LifeWell dans Google Agenda, le Calendrier d’Apple ou Outlook | Un flux de calendrier | Lire votre calendrier, rien d’autre | [Flux de calendrier](./calendar-feeds.md) |
| Lire ou modifier votre dossier depuis votre propre code | Une clé d’accès et l’API | Ce que vous avez coché en créant la clé | [Authentification](./authentication.md), puis [l’API](./api.md) |
| Interroger Claude, ChatGPT, Claude Code ou Cursor sur votre dossier | Le serveur MCP | Ce que vous avez coché sur la page de connexion | [Assistants IA (MCP)](./mcp.md) |
| Prévenir une autre application dès que quelque chose change | Des webhooks | Recevoir des événements, sans pouvoir lire autre chose | [Webhooks](./webhooks.md) |

## Qu’est-ce qui reste vrai, quelle que soit la porte ? \{#what-stays-true-whichever-door-you-use}

- **Rien n’est ouvert tant que vous ne l’ouvrez pas.** Un nouveau compte n’a ni clé, ni flux, ni connexion, ni webhook.
- **La suppression n’est jamais sous-entendue.** Supprimer est une permission à part, désactivée tant que vous ne la cochez pas. Une clé qui a cette permission supprime aussitôt ; une application ou un assistant IA ne peut rien supprimer sans votre confirmation dans LifeWell.
- **Vous voyez tout ce qui a un accès.** Paramètres → Autres applications énumère chaque clé, application connectée, webhook et flux, et dit quand chaque clé et chaque application a servi pour la dernière fois.
- **Votre dossier n’appartient toujours qu’à vous.** Chaque requête reçoit une réponse en votre nom, selon les mêmes règles qui décident de ce que vous voyez dans l’application. Rien n’atteint le dossier d’une autre personne.

La connexion en deux étapes protège tout cela : quand elle est activée, créer une clé, l’afficher de nouveau ou laisser une application modifier quoi que ce soit demande un code de votre téléphone. Voir [Connexion en deux étapes](./two-step-sign-in.md).

## Qu’est-ce qui a changé ? \{#what-changed}

Chaque changement de l’API, du serveur MCP, des webhooks et des flux figure dans [l’historique pour les développeurs](./changelog.md).
