---
title: Calendrier et rendez-vous
description: "Un seul calendrier pour les rendez-vous, rappels, anniversaires, jours du cycle et médicaments, avec vos questions et ce qu’il en est sorti."
keywords: [calendrier LifeWell, suivi des rendez-vous, préparer un rendez-vous, rendez-vous médicaux]
topics: [features, everyday]
sidebar_position: 1
---

# Calendrier et rendez-vous

## Le calendrier \{#the-calendar}

`/calendar` présente un mois de rendez-vous, de rappels, d’anniversaires, de jours du cycle et de médicaments. C’est un seul calendrier, et non un calendrier médical à côté d’un calendrier personnel, car la semaine n’arrive pas en deux moitiés. Sur un téléphone, les trois prochains jours prennent la place du mois.

**Ajouter un élément** crée une entrée, avec une répétition si elle revient chaque jour, chaque semaine, chaque mois ou chaque année. Les anniversaires viennent de votre liste de personnes, les premières fois d’un enfant de son propre dossier et les doses de vos médicaments : vous ne les saisissez donc pas deux fois. Des règles attendues sont une estimation fondée sur vos six derniers cycles, pas un fait établi.

## Les rendez-vous \{#appointments}

`/appointments` ne contient que les rendez-vous : ceux des 400 prochains jours, les plus proches en premier. Le calendrier indique ce qui est prévu ; cette page montre votre préparation.

Un rendez-vous, une fois ouvert, contient :

- quand et où il a lieu, et avec qui ;
- **Les questions que vous vouliez poser** et **Ce que vous devez emporter**, deux listes à compléter et à cocher ;
- **Notes**, pour tout ce que vous voulez avoir sous les yeux ce jour-là. Une liste à puces dans les notes devient la liste des questions à poser.

Ces listes sont ce que l’on écrit d’ordinaire au dos d’une enveloppe, puis que l’on perd entre le parking et le cabinet. Ici, elles restent ensuite avec le rendez-vous, à côté de ce qu’il en est sorti.

## Après le rendez-vous \{#afterwards}

À partir du jour du rendez-vous, **Écrire le compte rendu** ouvre un seul champ, **Ce qu’il en est sorti**. Vous êtes la seule personne à le voir : il n’est montré ni à quelqu’un avec qui vous partagez votre calendrier, ni dans le flux de calendrier, ni par l’API, ni par un webhook. La [recherche](./search.md) le retrouve.

Les rendez-vous des 400 derniers jours sont repliés à la fin de `/appointments`.

## Modifier un élément, ou le supprimer \{#changing-an-entry-or-deleting-it}

**Modifier** change n’importe quelle partie d’un élément. S’il se répète, la modification vaut pour toutes ses dates, qui partagent aussi un seul compte rendu.

**Supprimer** demande d’abord confirmation. L’élément disparaît pour de bon, avec tout ce que vous y avez écrit, et s’il se répète, toutes ses dates partent avec lui, même celles déjà passées.

LifeWell n’a pris aucun de ces rendez-vous et ne peut pas les modifier. Pour en déplacer un, téléphonez à la personne ou au cabinet concerné, puis changez vous-même la date ici.

## Rappels \{#reminders}

Le formulaire propose un rappel une heure avant un rendez-vous qui a une heure. Sur Android, l’appareil peut vous prévenir si les notifications sont disponibles et autorisées. Sur le web, l’événement est enregistré sans alerte de l’appareil. Voir [Rappels](./reminders.md).

## Dans l’export \{#what-is-in-the-export}

Les éléments du calendrier sont exportés sous **Calendrier**, avec leurs notes et ce qu’il en est sorti. Les deux listes sont exportées sous **Notes de rendez-vous**. Tout figure dans les exports JSON et CSV ; les listes ne figurent pas dans le résumé PDF. Les entrées portent une date : réduire la période d’un export les réduit donc aussi. Voir [le format d’export](../reference/export-format.md).

## Ce que ce calendrier n’est pas \{#what-this-is-not}

Il n’est relié ni à Google Agenda, ni à Outlook, ni à aucun autre calendrier externe. Rien n’y est lu et rien n’y est écrit. Un rendez-vous dans LifeWell est dans LifeWell.

Vous pouvez en revanche vous abonner depuis l’un d’eux : un [flux de calendrier LifeWell en lecture seule](../developers/calendar-feeds.md) y affiche vos dates, et rien ne revient dans l’autre sens.
