---
title: "Quotidien : calendrier, notes et listes"
description: "Calendrier, rendez-vous, notes, lieux enregistrés, rappels et liste de courses : la semaine ordinaire qui tient le reste ensemble."
keywords: [calendrier LifeWell, rendez-vous, application de notes, rappels, liste de courses]
topics: [domains, everyday]
sidebar_position: 4
sidebar_label: "Quotidien"
---

# Quotidien

La semaine ordinaire. Ce n’est pas le domaine le plus intéressant, mais c’est lui qui tient le reste ensemble.

## Calendrier et rendez-vous \{#calendar-and-appointments}

`/calendar` montre le mois, `/appointments` la liste. Un rendez-vous contient deux listes — les questions que vous vouliez poser et ce que vous devez emporter. C’est ce que l’on écrit d’ordinaire au dos d’une enveloppe, puis que l’on perd.

Voir [Calendrier et rendez-vous](../features/calendar-and-appointments.md).

Pour voir ces dates dans l’application de calendrier que vous utilisez déjà, créez un [flux de calendrier en lecture seule](../developers/calendar-feeds.md).

## Notes

`/notes` garde vos notes écrites, dans des dossiers à un seul niveau. Deux choses sont bonnes à savoir :

- **Le repère sous une note n’affiche *Enregistré* qu’une fois la note arrivée sur le serveur.** Si l’enregistrement échoue, il le dit aussi, et vous pouvez copier le texte.
- **Supprimer un dossier ne supprime jamais ses notes.** Elles sortent du dossier et restent avec vos autres notes. C’est la base de données qui tient cette promesse, pas l’écran qui pose la question.

**Voir ces notes sur la carte** ouvre `/maps/notes`, où chaque note se trouve à côté de son dossier.

## Lieux enregistrés \{#saved-places}

Un lieu est le nom que vous associez à un souvenir ou à un événement du calendrier. Les lieux apparaissent sur `/maps` et dans l’export.

[Comment fonctionnent les cartes et les lieux enregistrés](../features/maps.md) décrit chaque vue.

## Rappels \{#reminders}

C’est dans **Paramètres → Rappels** que vous choisissez quelles catégories de rappels peuvent vous parvenir. Les rappels de médicaments et de rendez-vous sont activés au départ, et chaque médicament a en plus son propre interrupteur, désactivé au départ. Les pauses pour les yeux, le mouvement et la posture restent désactivés tant que vous n’avez pas choisi leurs horaires. Aucun rappel n’est créé automatiquement pour vous faire noter votre journée. Voir [Rappels](../features/reminders.md).

## La liste de courses \{#the-shopping-list}

Elle est faite des repas que vous avez prévus pour la semaine et de ce que vous ajoutez à la main, et elle se partage en texte brut : la personne qui fait les courses n’a pas besoin de compte. Voir [La liste de courses](../features/shopping-list.md).

## La place des notes \{#where-notes-fit}

Dans le menu de l’application, **Notes** se trouve sous **Souvenirs**. Ce guide en parle aussi ici, car une note peut garder les détails ordinaires d’un rendez-vous ou d’un lieu. Elle reste une note écrite dans les deux cas : l’ouvrir depuis le menu n’en fait ni une photo ni un élément du carnet de souvenirs.
