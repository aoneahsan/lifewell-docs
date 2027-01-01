---
title: "Installer LifeWell sur Android"
description: LifeWell sur Android est la même application que sur le web. Installez-la depuis Google Play et connectez-vous avec Google pour retrouver votre dossier.
keywords: [LifeWell Android, Google Play, application Capacitor, installer LifeWell sur Android]
topics: [getting-started, android]
sidebar_position: 2
sidebar_label: "Installer LifeWell sur Android"
---

# Installer LifeWell sur Android

L’application Android reprend la version web dans une enveloppe Capacitor. Elle utilise le même compte et lit le même dossier : ce que vous écrivez sur le téléphone se retrouve sur l’ordinateur, et inversement.

## Où l’obtenir \{#getting-it}

[LifeWell sur Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.lifewell)

| | |
|---|---|
| Identifiant de l’application | `com.aoneahsan.lifewell` |
| Version minimale d’Android | **Android 9 (API 28)** |
| Série couverte par cette documentation | **3.x** |

Un appareil dont la version est antérieure à Android 9 ne peut pas l’installer. Cette limite est un réglage de compilation, pas une politique ; elle est indiquée ici parce que Google Play masque la fiche sans expliquer pourquoi.

## Ce qu’ajoute la version Android \{#what-the-android-build-adds}

- **Rappels pris en charge sur l’appareil.** Android peut transmettre les rappels d’événements et de bien-être si vous autorisez les notifications, même lorsque l’application est fermée. Les rappels de dose restent dans la boîte de réception LifeWell. Voir [Rappels](../features/reminders.md).
- **Connexion native et conservation de la session.** La session est placée dans l’espace sécurisé de la plateforme plutôt que dans le stockage du navigateur.
- **L’enregistrement de votre position**, désactivé tant que vous ne l’activez pas, et un bouton **Contacts** à côté de chaque numéro de téléphone.

La liste complète se trouve sur la page [Android](../platforms/android.md#what-the-android-build-adds).

## Ce qu’elle ne demande pas \{#what-it-does-not-ask-for}

L’application déclare volontairement peu d’autorisations, et chacune est expliquée dans l’application, à l’adresse `/permissions`. Rien ne demande l’accès aux SMS ni au journal des appels, les contacts ne sont demandés que lorsque vous appuyez sur Contacts à côté d’un numéro de téléphone, et les rappels ne demandent jamais l’autorisation des alarmes exactes : ils sont programmés sans précision à la minute, et c’est voulu, car Google réserve cette autorisation aux réveils et aux calendriers.

Le tableau complet se trouve sur la page [Android](../platforms/android.md#permissions).

## Mises à jour \{#updating}

Google Play distribue les mises à jour natives. Les installations compatibles peuvent aussi recevoir des paquets Native Update signés pour les ressources web. Un avis dans l’application indique lorsqu’une version plus récente exige une mise à jour. Voir [Mises à jour à distance](../platforms/android.md#over-the-air-updates).
