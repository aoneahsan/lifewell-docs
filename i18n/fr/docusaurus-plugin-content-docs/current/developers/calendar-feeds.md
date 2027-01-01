---
title: "Flux de calendrier pour Google, Apple et Outlook"
description: Abonnez Google Agenda, le Calendrier d’Apple ou Outlook à votre calendrier LifeWell par une adresse en lecture seule, à désactiver quand vous voulez.
keywords: [flux de calendrier LifeWell, abonnement au calendrier LifeWell, flux ics, abonnement Google Agenda]
topics: [developers, calendar]
sidebar_position: 6
last_update:
  date: 2026-12-26
  author: L’équipe LifeWell
sidebar_label: "Flux de calendrier"
---

# Flux de calendrier

Un flux de calendrier place votre calendrier LifeWell dans l’application de calendrier que vous utilisez déjà. Vous créez un flux dans **Paramètres → Autres applications → Flux de calendrier**, vous copiez son adresse, puis vous y abonnez Google Agenda, le Calendrier d’Apple, Outlook ou toute application qui accepte un abonnement `.ics`. Le flux est en lecture seule : votre application de calendrier affiche les événements de LifeWell et ne peut pas les modifier.

## Comment m’abonner ? \{#how-do-i-subscribe}

1. Dans LifeWell, ouvrez **Paramètres → Autres applications → Flux de calendrier**, puis choisissez **Créer un flux**. Il faut une connexion qui date de moins de 10 minutes ; si la vôtre est plus ancienne, LifeWell vous demande de vous reconnecter, puis vous ramène au même endroit.
2. Copiez l’adresse fournie.
3. Dans votre application de calendrier, ajoutez un calendrier **à partir d’une URL** (Google Agenda appelle cela *À partir de l’URL*, le Calendrier d’Apple *Nouvel abonnement à un calendrier*) et collez l’adresse.

C’est votre application de calendrier, et non LifeWell, qui décide à quelle fréquence elle consulte le flux. Certaines le font toutes les quelques minutes, Google Agenda peut mettre des heures : un changement fait dans LifeWell peut donc tarder à y apparaître.

## Que contient le flux ? \{#what-does-the-feed-contain}

Les rendez-vous, rappels, anniversaires et projets que vous avez enregistrés dans votre [calendrier LifeWell](../features/calendar-and-appointments.md), avec leurs répétitions, ainsi que les anniversaires tirés des dates de naissance des personnes qui ne sont pas marquées « En souvenir ». Le flux va de 90 jours en arrière à environ 13 mois à venir, dans la limite de 2 000 dates. Les heures des doses, calculées d’après vos médicaments, les estimations du cycle et les premières fois d’un enfant n’y figurent pas. Chaque entrée a son titre, son jour, son heure et sa durée. Le lieu, les personnes présentes et vos notes n’y sont pas, et rien d’autre dans votre dossier n’est accessible par un flux.

Les heures sont celles que vous avez saisies, comme dans LifeWell : *le dentiste à 9 h 30* reste à 9 h 30 où que vous soyez, au lieu de se déplacer quand vous changez de fuseau horaire.

## L’adresse est-elle secrète ? \{#is-the-address-a-secret}

Oui. Les applications de calendrier ne peuvent pas envoyer de clé : le secret du flux fait donc partie de son adresse, et toute personne qui a l’adresse peut lire ce calendrier. C’est pourquoi un flux est conçu pour en livrer le moins possible :

- il donne accès à **un seul calendrier**, en lecture seule, et à rien d’autre dans votre dossier ;
- ce n’est pas une clé d’accès, et il ne fonctionne pas avec l’[API](./api.md) ;
- vous ne pouvez le revoir que selon la même [règle des 10 minutes](./authentication.md#can-i-see-a-token-again) qu’une clé ;
- LifeWell vous envoie un e-mail à chaque création de flux.

Si une adresse a été partagée là où elle n’aurait pas dû l’être, désactivez le flux et créez-en un nouveau.

## Comment arrêter un flux ? \{#how-do-i-stop-a-feed}

Appuyez deux fois sur **Désactiver ce flux**. Dès lors, l’adresse répond `404`, et votre application de calendrier retire les événements à sa prochaine vérification. Créez un flux par application abonnée : en désactiver un laisse alors les autres fonctionner.
