---
title: "Le modèle de données d’un dossier LifeWell"
description: "Comment LifeWell range une vie dans Postgres : une table par idée, un seul stockage derrière chaque suivi, et trois décisions qui façonnent tout le reste."
keywords: [modèle de données LifeWell, schéma Postgres, mesures, données de suivi, conception de base de données]
topics: [concepts, architecture]
sidebar_position: 2
sidebar_label: "Le modèle de données"
---

# Le modèle de données

Postgres. Une table par idée, pas une table par écran.

## Un seul stockage derrière chaque suivi \{#one-store-behind-every-tracker}

`/tracking`, `/health/water` et l’action rapide du tableau de bord sont **trois vues d’un seul stockage**, et non trois stockages.

| Objet | Son rôle |
|---|---|
| `metric_definitions` | Le registre de ce qu’est un suivi — unité, façon de résumer une journée, limites raisonnables, graphique, domaine, objectif par défaut. Une ligne sans propriétaire est un suivi du système ; une ligne peut appartenir à une personne, mais aucun écran n’en crée |
| `metric_entries` | Toutes les mesures, dans tous les domaines. La série chronologique |
| `user_metric_settings` | Votre objectif, la visibilité et l’ordre de chaque suivi. Sans ligne, les valeurs par défaut s’appliquent |
| `metric_daily` | Une vue : une ligne par personne, par suivi et par jour, résumée selon la règle propre à ce suivi |

La version 2.x écrivait un même chiffre à plusieurs endroits et les laissait diverger. Corriger cela a été le changement le plus utile de la reconstruction.

## Trois décisions à connaître avant de lire la suite \{#three-decisions-worth-knowing-before-you-read-anything-else}

### Résumer une journée n’est pas un détail d’affichage \{#how-a-day-collapses-is-not-cosmetic}

Un suivi **additionne** les valeurs (eau, pas, calories, marche) ou garde **la plus récente** (poids, tension artérielle, sommeil, humeur).

Ce seul champ décide à la fois du total d’une journée *et* de ce qu’est une seconde entrée le même jour : une nouvelle mesure ou une correction. C’est un index de la base de données qui l’impose, et non un service que l’on pourrait contourner.

### La date vient de votre appareil \{#the-date-comes-from-your-device}

L’*aujourd’hui* d’un suivi quotidien est celui de **la personne**. Pour quelqu’un qui note un verre d’eau à deux heures du matin en UTC+5, c’est déjà aujourd’hui ; une date tirée de l’horloge du serveur classerait l’entrée à hier, et la journée semblerait repartir à zéro à l’heure du serveur.

Seul l’appareil connaît le décalage : c’est donc le client qui indique le jour. Il n’existe pas de valeur par défaut.

### Chaque entrée conserve son unité \{#the-unit-is-stored-on-every-entry}

Passer du système métrique au système impérial ne doit pas réinterpréter en silence douze ans de données. Chaque nombre est enregistré dans une seule unité de référence, avec cette unité à côté, et la conversion se fait à la lecture.

## Tout le reste \{#everything-else}

Autour de ce noyau se trouvent les tables de chaque domaine — maladies et épisodes, médicaments et doses, repas et repas enregistrés, jours du cycle, enfants et leurs notes, personnes et liens entre elles, photos et souvenirs, notes et dossiers, événements du calendrier et leurs listes, conversations et messages, publications de la communauté, annonces de professionnels, annonces de donneurs de sang, et les lignes du compte lui-même.

La liste complète, avec ce que contient chaque table et la façon dont elle est exportée, se trouve dans [Le format du fichier d’export](../reference/export-format.md). Cette page est vérifiée par rapport au registre que l’export lui-même utilise.

## Lignes de référence et lignes datées \{#standing-rows-and-dated-rows}

Chaque table est l’une ou l’autre, et cette distinction traverse tout le produit :

- Une ligne **datée** appartient à un jour — une mesure, une dose, un repas, un rendez-vous.
- Une ligne **de référence** est ce que les lignes datées *signifient* — un médicament, une maladie, un repas enregistré, un objectif.

Le filtre de dates s’applique aux premières et jamais aux secondes, car une liste de doses sans aucun médicament n’est pas un export plus court, c’est un export inutilisable.

## Ce qui n’est volontairement pas modélisé \{#what-is-deliberately-not-modelled}

- **Aucun score de santé, aucune série, aucun classement, aucun niveau.** Les dossiers du quotidien et de la santé sont des observations, pas une mesure de votre valeur. Le [programme de parrainage](../features/referrals.md), à part, peut accorder des points et des distinctions pour des invitations confirmées ; ces récompenses ne notent ni votre santé ni votre activité quotidienne.
- **Aucune colonne pour l’adresse e-mail.** C’est le fournisseur d’identité qui détient votre adresse ; une seconde copie aurait deux sources d’écriture et serait périmée au premier changement.
- **Aucun partage de la position.** L’énumération de ce qu’un partage peut contenir compte trois éléments — suivis, médicaments et arbres — et la position n’en fait pas partie.
