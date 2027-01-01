---
id: intro
title: "LifeWell : personnes et moments au même endroit"
description: "LifeWell garde ensemble les personnes et les moments de votre vie : famille, amis, ce que vous savez d’eux, souvenirs, projets. Sur le web et Android."
keywords: [LifeWell, compagnon de vie, arbre généalogique, proches, souvenirs, famille et amis, application Android]
topics: [overview, getting-started]
slug: /intro
sidebar_position: 1
sidebar_label: "LifeWell"
---

# LifeWell

**Gardez les personnes et les moments de votre vie au même endroit — avec tout ce qui les entoure.**

LifeWell garde les personnes et les moments de votre vie au même endroit. Vous commencez par vous, vous ajoutez les personnes qui comptent, puis vous gardez ce que vous savez d’elles et les moments que vous partagez. Tout le reste est là pour vous aider à bien vivre.

LifeWell n’est pas une application de suivi de santé. La santé est un domaine autour des personnes de votre vie, pas la raison d’être de LifeWell.

## Les sept domaines, et vous au centre \{#the-seven-areas-and-you-in-the-middle}

| Domaine | Ce que vous y trouvez |
|---|---|
| [Personnes](./domains/people.md) | Famille et travail, arbre familial, personnes avec qui vous êtes en relation, groupes et conversations |
| [Souvenirs](./domains/memories.md) | Photos et vidéos, légendes qui les rendent lisibles, souvenirs, carnet de souvenirs |
| [Quotidien](./domains/everyday.md) | Calendrier, rendez-vous, notes, lieux enregistrés, rappels, liste de courses |
| [Partage](./domains/sharing.md) | Ce que vous avez laissé d’autres personnes lire — liens, partage avec un proche, réponses reçues |
| [Santé](./domains/health.md) | Constantes, médicaments, alimentation, exercice, sommeil, maladies, résultats d’analyses |
| [Esprit](./domains/mind.md) | Journal, séances guidées, humeur, gratitude et respiration |
| [Étapes de la vie](./domains/stages.md) | Cycle, fertilité, ménopause, premières années d’un enfant |

**Vous** ne fait pas partie des sept. C’est le compte : votre profil, votre offre, vos paramètres et les commandes de tout ce qui précède.

Vous pouvez [désactiver](./domains/overview.md#switching-an-area-off) six des sept domaines. Désactivé signifie discret : le menu ne montre plus le domaine, ce que vous y avez noté reste en place et un lien direct ouvre toujours ses pages. Le Partage n’a pas d’interrupteur, car ce que vous avez laissé d’autres personnes lire doit rester visible pour vous.

## Où fonctionne LifeWell \{#what-it-runs-on}

| | |
|---|---|
| Web | Dans un navigateur récent, sur [lifewellapp.com](https://lifewellapp.com) |
| Android | La même application intégrée avec Capacitor — voir [Android](./platforms/android.md) |
| iOS | [Retirée le 16 juillet 2026](./platforms/ios.md). Aucun compte Apple Developer ne lui est associé |
| Extension de navigateur | [Non publiée](./platforms/browser-extension.md). Il n’y a rien à installer |

## Ce qu’il faut savoir sur votre dossier \{#what-is-true-of-your-record}

- **Quelques saisies rapides peuvent attendre sur votre appareil.** Tant que **Continuer hors connexion** est activé, l’eau, l’humeur, les pas, un jour du cycle et un épisode d’une maladie sont envoyés au retour de la connexion. Les autres pages se mettent en pause hors connexion.
- **Vos photos et fichiers vont dans votre propre Google Drive**, avec une autorisation limitée aux fichiers créés par LifeWell. Voir [Où se trouve votre dossier](./your-data/where-it-lives.md).
- **Vous pouvez exporter une période choisie** depuis l’application : les données du dossier en JSON ou en CSV, ou un résumé PDF. Chaque table est limitée à 5 000 lignes par export. Le format est décrit [champ par champ](./reference/export-format.md).
- **Vous pouvez supprimer le compte actif, ou un seul de ses domaines**, et l’application indique combien d’entrées contenait un domaine. Des sauvegardes manuelles chiffrées peuvent conserver une copie plus ancienne jusqu’à leur remplacement, comme l’explique la page de confidentialité.

## Version

Cette documentation couvre l’application **LifeWell 3.x**, reconstruite sur une nouvelle infrastructure à partir de la version 2.x déjà publiée.

:::warning[Le passage de 2.x à 3.0.0 a réinitialisé les dossiers]
L’infrastructure a été remplacée sans possibilité de migration. Un passage direct de 2.x à 3.0.0 ne transférait pas l’ancien dossier. Cette décision a été prise alors que l’application n’avait pas de véritables utilisateurs. Nous la documentons toujours, car une réinitialisation délibérée et une panne grave peuvent se ressembler pour la personne qui ouvre l’application.
:::

## Pour continuer \{#where-to-go-next}

- Installez l’application sur le [web](./getting-started/install-web.md) ou sur [Android](./getting-started/install-android.md).
- Découvrez ensuite [le premier lancement](./getting-started/first-run.md), [une courte visite](./getting-started/tour.md), puis [la visite guidée et le parcours de découverte](./getting-started/tours-and-walkthrough.md).
- Si vous êtes ici pour vos données : [exporter](./your-data/export.md) · [supprimer](./your-data/delete.md) · [le format des fichiers exportés](./reference/export-format.md).
- Pour relier LifeWell à un calendrier, un script ou un assistant IA : [Développeurs](./developers/index.md).
