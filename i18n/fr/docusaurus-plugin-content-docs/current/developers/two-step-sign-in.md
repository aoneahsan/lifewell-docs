---
title: "Connexion en deux étapes avec une application d’authentification"
description: Activez la connexion en deux étapes avec une application d’authentification, gardez vos codes de récupération et mémorisez un navigateur 30 jours.
keywords: [connexion en deux étapes LifeWell, authentification à deux facteurs, application d’authentification, codes de récupération]
topics: [developers, security]
sidebar_position: 7
last_update:
  date: 2026-12-31
  author: L’équipe LifeWell
sidebar_label: "Connexion en deux étapes"
---

# Connexion en deux étapes

La connexion en deux étapes demande un code à six chiffres d’une application d’authentification chaque fois que vous vous connectez à LifeWell, après votre connexion avec Google. Une personne qui accède à votre compte Google ne peut donc toujours pas ouvrir votre dossier LifeWell sans votre téléphone. Elle est facultative pour vous, et obligatoire pour toute personne qui gère le panneau d’administration.

## Comment l’activer ? \{#how-do-i-turn-it-on}

1. Ouvrez **Paramètres → Sécurité → Connexion en deux étapes**, puis choisissez **Activer la connexion en deux étapes**.
2. Scannez le code QR avec une application d’authentification — Google Authenticator, Microsoft Authenticator, 1Password, Bitwarden ou toute autre qui produit des codes à six chiffres. Si vous ne pouvez pas le scanner, saisissez la clé affichée dessous.
3. Saisissez le code affiché par l’application. La connexion en deux étapes est activée dès que LifeWell l’accepte.

## Que sont les codes de récupération ? \{#what-are-recovery-codes}

Quand vous l’activez, LifeWell affiche **10 codes de récupération**, une seule fois. Chacun comporte dix lettres et chiffres, par exemple `K7M2P-9QXDT`, et permet une seule connexion si votre téléphone est perdu ou effacé. Enregistrez-les dans un fichier texte, ou copiez-les ailleurs que sur votre téléphone.

- Chaque code ne fonctionne qu’une fois.
- Pendant les dix minutes qui suivent l’utilisation d’un code, vous pouvez configurer votre nouveau téléphone. Vous recevez alors dix nouveaux codes de récupération. Si vous avez toujours votre ancien téléphone, vous pouvez passer cette étape.
- **Créer de nouveaux codes** remplace tout le jeu, et les anciens codes cessent de fonctionner. Un code actuel est demandé d’abord.

Si vous avez perdu votre téléphone et vos codes, écrivez-nous sur la [page de contact](https://lifewellapp.com/contact), depuis l’adresse e-mail utilisée pour vous connecter. Nous vérifions que le compte vous appartient avant de désactiver pour vous la connexion en deux étapes.

## Que fait « Mémoriser ce navigateur pendant 30 jours » ? \{#what-does-remember-this-browser-for-30-days-do}

L’écran où vous saisissez le code propose aussi **Mémoriser ce navigateur pendant 30 jours**. La case est décochée et le reste tant que vous ne la cochez pas.

- **Non cochée** — LifeWell redemande un code à la prochaine connexion.
- **Cochée** — ce navigateur, sur cet appareil, n’exige plus de code pendant 30 jours à partir de maintenant. Un autre navigateur, ou un autre appareil, en demande toujours un.

L’application Android n’a pas cette case. Elle demande le code une fois, quand vous vous y connectez, et plus ensuite tant que vous ne vous déconnectez pas.

Vous déconnecter y met fin pour ce navigateur. **Paramètres → Sécurité → Navigateurs qui n’exigent plus le code** énumère chaque navigateur mémorisé, avec la date où il l’a été et celle où cela prend fin ; **Oublier ce navigateur** en retire un, **Oublier tous les navigateurs** les retire tous. Désactiver la connexion en deux étapes les oublie tous.

Un navigateur mémorisé demande quand même un code pour créer ou afficher une clé d’accès ou le secret d’un webhook, pour laisser une application modifier quelque chose, pour confirmer une suppression préparée par une application, et pour modifier la connexion en deux étapes elle-même.

## Dans quels autres cas demande-t-elle un code ? \{#where-else-does-it-ask-for-a-code}

- **Créer une clé d’accès, un flux ou une adresse de webhook, ou les afficher de nouveau** — sauf si vous avez donné un code au cours des 10 dernières minutes. Voir [Clés d’accès](./authentication.md#can-i-see-a-token-again).
- **Connecter une application ou un assistant IA** — voir [Assistants IA](./mcp.md#what-does-the-consent-page-ask).
- **Confirmer une suppression** préparée par une application ou un assistant.
- **Créer de nouveaux codes de récupération, et désactiver la connexion en deux étapes.**

## Est-elle obligatoire pour l’administration ? \{#do-admins-have-to-use-it}

Oui. Les [pages d’administration](../admin.md) permettent d’agir sur les comptes et les offres : l’équipe se connecte donc avec un code d’une application d’authentification, en plus de Google. Un navigateur que vous avez demandé à LifeWell de mémoriser en est dispensé pendant 30 jours, ici aussi.
