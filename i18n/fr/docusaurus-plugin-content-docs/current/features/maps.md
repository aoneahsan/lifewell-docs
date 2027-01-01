---
title: "Cartes et lieux : la vue Relations"
description: "La vue Relations relie souvenirs, notes, personnes, événements et noms de lieux, lus à la source. L’historique de localisation est une option à part."
keywords: [cartes LifeWell, carte de souvenirs, lieux enregistrés, historique de localisation, suivi des lieux]
topics: [features, people, memories]
sidebar_position: 10
sidebar_label: "Cartes et lieux"
---

# Cartes et lieux

Le menu appelle `/maps` **Lieux**, et la page elle-même a pour titre **Relations**. Elle montre les liens entre les éléments que vous avez déjà notés, avec une couche Lieux pour les noms associés à des souvenirs ou à des événements. Elle lit les entrées d’origine, sans en faire une seconde copie ni en déduire des coordonnées géographiques. Un trait pointillé est un lien que vous n’avez pas confirmé.

## Les vues de la page Relations \{#the-connection-views}

| Adresse | Ce qu’elle ouvre |
|---|---|
| `/maps` | La vue Relations, avec ses couches Tout, Personnes, Lieux et Historique de localisation |
| `/maps/memories` | La même vue, à partir de vos souvenirs |
| `/maps/notes` | La même vue, à partir de vos notes |
| `/maps/events` | La même vue, à partir de vos rendez-vous |
| `/maps/chats` | La même vue, à partir de vos conversations |
| `/maps/people` | Un graphe des personnes et de leurs liens |

`/maps/full` donne plus de place au graphe des personnes en retirant la page qui l’entoure. Un grand dossier montre d’abord sa partie la plus proche ; ouvrez un lien pour continuer à le suivre.

## Lieux enregistrés \{#saved-places}

Un lieu est ici le nom que vous avez saisi, pas une position recueillie par LifeWell. La couche Lieux présente les souvenirs et les événements du calendrier qui ont un nom de lieu. Chaque nom reste avec son souvenir ou son événement, et part avec lui dans [l’export](../reference/export-format.md).

## Historique de localisation \{#location-history}

Enregistrer l’endroit où vous êtes est une fonction à part, **désactivée par défaut**, et elle le reste tant que vous ne l’activez pas sur `/people/location-tracking`. L’enregistrement se fait dans l’application LifeWell pour Android, à partir de la version 3.32.0. Android demande d’abord l’accès à la position approximative. Pour continuer à enregistrer après la fermeture de LifeWell, choisissez l’accès en arrière-plan dans les paramètres Android. Vous pouvez refuser l’une ou l’autre autorisation et continuer à utiliser le reste de LifeWell.

Les positions sont conservées à environ 100 mètres près et pendant 90 jours. Elles restent sur cet appareil, sauf si vous activez aussi *Garder une copie dans mon compte et sur cet appareil* ; la copie est conservée par Supabase, l’hébergeur de LifeWell. `/people/location-history` présente les positions, `/people/journeys` vos déplacements par jour, et **Supprimer tout l’historique de localisation** efface tout en une seule fois sans désactiver l’enregistrement.

:::note[Votre position n’est jamais partagée avec un autre compte]
Un lien peut contenir un suivi, vos médicaments ou un arbre, et rien d’autre ; un niveau donné à une personne en relation avec vous porte sur [29 parties de votre dossier](../domains/sharing.md#a-level-for-a-connected-person), et la position n’en fait pas partie. Le partage d’une position n’existe pas : c’est un fait de la base de données, et non un écran qui choisit de ne pas le proposer.
:::

## Ce que contient l’export \{#what-the-export-carries}

Les positions que contient votre compte figurent en JSON et en CSV sous *Lieux enregistrés*, avec vos paramètres de localisation à côté. Le PDF en donne le nombre au lieu d’imprimer une liste de coordonnées. Les positions conservées uniquement sur votre téléphone ne figurent pas dans un export.
