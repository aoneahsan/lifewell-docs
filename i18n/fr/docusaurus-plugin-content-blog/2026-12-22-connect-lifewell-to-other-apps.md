---
slug: connect-lifewell-to-other-apps
title: "Flux de calendrier, API, MCP et webhooks"
authors:
  - name: "L’équipe LifeWell"
    title: "Les personnes qui créent et entretiennent LifeWell"
    url: https://lifewellapp.com
    image_url: /img/icon-robin.svg
topics: [lifewell, release]
description: "Depuis le 19 novembre 2026, votre dossier peut rejoindre d’autres applications : calendriers, clés d’accès à l’API, serveur MCP pour l’IA, webhooks."
---

Le 19 novembre 2026, LifeWell a ouvert quatre façons d’atteindre votre dossier depuis l’extérieur de l’application, ainsi que la connexion en deux étapes pour le protéger. Aucune n’est active tant que vous ne l’ouvrez pas, et chacune se ferme depuis la même page.

{/* truncate */}

## Quatre portes, chacune ouverte par vous

Les quatre se trouvent dans **Paramètres → Autres applications**.

- **Flux de calendrier.** Une adresse en lecture seule à laquelle votre application de calendrier s’abonne, pour que les événements de LifeWell apparaissent avec le reste de votre semaine dans Google Agenda, Calendrier d’Apple ou Outlook. L’application de calendrier ne peut pas les modifier. [Flux de calendrier](/developers/calendar-feeds).
- **Clés d’accès et API.** Une clé que vous créez, avec les autorisations que vous cochez et la date de fin que vous choisissez, permet à un script de lire ou de modifier votre dossier par l’API `/v1`. Un fichier OpenAPI décrit chaque route. [L’API LifeWell](/developers/api).
- **Un assistant IA, par MCP.** Claude, ChatGPT, Claude Code ou Cursor peut lire et modifier votre dossier quand vous le lui demandez. Vous vous connectez à LifeWell et vous choisissez, sur une page qui demande votre accord, ce qu’il peut faire ; une suppression attend que vous la confirmiez dans LifeWell. [Connecter un assistant IA](/developers/mcp).
- **Webhooks.** Un message signé envoyé à une adresse qui vous appartient chaque fois que quelque chose change dans votre dossier, renvoyé pendant un peu plus d’un jour si votre serveur ne répond pas. [Webhooks](/developers/webhooks).

## Connexion en deux étapes

La connexion en deux étapes demande un code à six chiffres d’une application d’authentification après la connexion avec Google : quelqu’un qui entre dans votre compte Google ne peut toujours pas ouvrir votre dossier. Elle est facultative pour vous et obligatoire pour toute personne qui gère le panneau d’administration. Activez-la dans **Paramètres → Sécurité** ; [Connexion en deux étapes](/developers/two-step-sign-in) explique la marche à suivre.

Chaque changement de ces quatre portes est indiqué, du plus récent au plus ancien, dans l’[historique pour les développeurs](/developers/changelog).
