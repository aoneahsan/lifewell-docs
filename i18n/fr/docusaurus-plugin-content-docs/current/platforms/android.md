---
title: "LifeWell sur Android : à quoi s’attendre"
description: "LifeWell sur Android : même application et même dossier que sur le web. Android 9 minimum, autorisations demandées, rappels locaux, mises à jour signées."
keywords: [LifeWell Android, autorisations Android, autorisation Contacts, minSdk 28, Capacitor Android, Google Play]
topics: [platforms, android]
sidebar_position: 2
sidebar_label: "Android"
---

# Android

La même application que sur le web, intégrée avec Capacitor. Le même compte, le même dossier.

| | |
|---|---|
| Identifiant de l’application | `com.aoneahsan.lifewell` — permanent |
| Version minimale | **Android 9 (API 28)** |
| Version actuelle | **3.32.0** ; consultez Google Play pour la version proposée à votre appareil |
| Distribution | [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.lifewell) |

:::note[La version minimale est Android 9]
Le niveau de SDK minimal de l’application est 28, c’est-à-dire Android 9. Un appareil plus ancien ne peut pas installer l’application, et Google Play masque la fiche au lieu d’en expliquer la raison.
:::

## Autorisations \{#permissions}

L’application explique les autorisations qu’elle déclare sur [`/permissions`](https://lifewellapp.com/permissions).

| Autorisation | Pourquoi |
|---|---|
| Appareil photo | Prendre une photo ou numériser un document directement dans vos souvenirs, et photographier une ordonnance ou un résultat d’analyse directement dans votre dossier. Demandée la première fois que vous appuyez sur *Prendre une photo* ; si vous refusez, vous pouvez toujours choisir une image sur votre appareil |
| Microphone | Ce que vous dites dans Dicter, pendant que vous enregistrez et seulement à ce moment-là. Demandée la première fois que vous lancez un enregistrement ; si vous refusez, vous pouvez écrire à la place |
| Position (professionnels) | Votre position, tant que la page des professionnels est ouverte, pour classer les résultats par distance. Demandée lorsque vous appuyez sur *Utiliser ma position*, et jamais conservée |
| Position en arrière-plan | Uniquement après avoir activé [l’enregistrement](#location-recording). Android demande d’abord l’accès à la position approximative, puis l’autorisation de continuer à enregistrer pendant que LifeWell est fermé |
| Service d’enregistrement de position, et son type | Maintient une notification Android visible pendant l’enregistrement, et indique à Android que le service lit des positions approximatives. Installée avec l’application, sans demande distincte |
| Contacts (lecture) | Le seul contact que vous choisissez après avoir appuyé sur **Contacts** à côté d’un numéro de téléphone — son nom et ses numéros — pour que le numéro choisi soit ajouté au champ. Demandée à ce moment-là, jamais à l’ouverture de l’application |
| Contacts (modification) | Aucun usage. Android accorde la lecture et la modification des contacts en une seule autorisation ; LifeWell ne fait que les lire, et n’ajoute, ne modifie et ne supprime jamais de contact |
| Notifications | Afficher les rappels de rendez-vous et de bien-être que vous avez activés |
| Réception des notifications | Recevoir un message que l’équipe diffuse par OneSignal ; le service de distribution de Google le transmet à votre appareil |
| Compteur sur l’icône de l’application | Afficher le nombre de notifications en attente, sur les téléphones dont l’écran d’accueil le permet |
| Accès à Internet | Synchroniser votre dossier |
| État du réseau | Savoir si c’est possible, et le dire au lieu d’échouer en silence |
| Lancement au démarrage | Garder vos rappels, et l’effacement après 90 jours des positions conservées sur l’appareil, lorsque le téléphone redémarre. Cela ne lance pas l’enregistrement de la position |
| Réveiller le téléphone pour un rappel | Permettre l’affichage d’un rappel lorsque le téléphone est inactif |
| Achats Google Play | Vous permettre de souscrire une offre payante par Google Play, si vous le souhaitez |
| Identifiant publicitaire | Déclaré, mais inutilisé ; voir ci-dessous |

### Enregistrement de la position \{#location-recording}

`/people/location-tracking` est **désactivé tant que vous ne l’activez pas**, et enregistre à partir de la version 3.32.0. Les positions restent sur cet appareil, sauf si vous en gardez aussi une copie dans votre compte. Vous pouvez consulter l’historique et le supprimer quand vous le souhaitez, que l’enregistrement soit activé ou non. Plus de détails dans [Historique de localisation](../features/maps.md#location-history).

### Ce que l’application ne demande jamais \{#what-it-never-asks-for}

- Les SMS, les journaux d’appels et l’état du téléphone.
- Un accès étendu à vos photos, vidéos ou fichiers.
- Les services d’accessibilité, et autres interfaces à privilèges élevés.
- Les alarmes exactes, comme l’explique la section suivante.
- Votre empreinte digitale ou votre visage. **Verrouillage de l’application** est un code de quatre à six chiffres, conservé sur cet appareil.

Si vous refusez l’accès aux contacts, vous saisissez le numéro vous-même — tous les champs de téléphone fonctionnent dans les deux cas. Votre carnet d’adresses n’est jamais envoyé, parcouru ni conservé.

### Deux autorisations retirées volontairement \{#two-that-are-actively-removed}

La bibliothèque de notifications déclare `SCHEDULE_EXACT_ALARM` et `USE_EXACT_ALARM` dans son propre manifeste. LifeWell **les retire toutes les deux** de l’application compilée.

Android réserve les alarmes exactes aux réveils et aux calendriers. Les garder reviendrait à demander une autorisation que Google n’accorde pas à une application de ce genre. Sur Android 12 et les versions suivantes, programmer sans cette autorisation ouvre l’écran *Alarmes et rappels* des paramètres du système au lieu de programmer quoi que ce soit. Chaque rappel est donc programmé de façon inexacte et peut arriver avec quelques minutes de retard.

### L’identifiant publicitaire \{#the-advertising-id}

Il est déclaré, mais inutilisé. Android renvoie un identifiant vide si l’application ne demande pas cette autorisation à l’installation. Elle est donc déclarée dès maintenant, au lieu d’arriver discrètement dans une mise à jour ultérieure, et rien dans cette version ne lit l’identifiant. **Il n’y a aucun réseau publicitaire dans l’application**, et aucun code publicitaire tiers.

## Ce qu’ajoute la version Android \{#what-the-android-build-adds}

- **Des rappels locaux** pour les entrées du calendrier et les pauses au bureau, transmis par Android lui-même : ils arrivent donc même quand l’application est fermée. Voir [Rappels](../features/reminders.md).
- **La connexion native**, avec la session dans l’espace sécurisé de la plateforme plutôt que dans le stockage web.
- **L’enregistrement de la position**, décrit plus haut, et le bouton **Contacts** à côté d’un numéro de téléphone.
- **La feuille de partage de votre téléphone** pour une [liste de courses](../features/shopping-list.md).
- **L’ouverture sans connexion** : l’application affiche alors le message hors connexion, ce qu’un onglet fermé du navigateur ne peut pas faire. Voir [Hors connexion et synchronisation](../concepts/offline-and-sync.md).

## Notifications push et Google Play Billing \{#push-and-play-billing}

### Notifications push \{#push-notifications}

Si vous activez les notifications push et que l’appareil est bien abonné, LifeWell peut recevoir un message que l’équipe diffuse par OneSignal. L’application n’envoie pas automatiquement de notification push pour ce qui se passe dans votre compte. Les notifications push sont distinctes des rappels locaux, qu’Android programme sur l’appareil. Voir [Rappels](../features/reminders.md#push-notifications).

### Google Play Billing \{#google-play-billing}

L’abonnement dans l’application est construit, et **désactivé pour le moment**. **Votre offre** montre votre offre et ce qu’elle comprend, et une offre prise sur le web fonctionne ici quand même. Lorsque l’abonnement est activé, Google Play gère l’achat dans votre devise, et LifeWell le vérifie auprès de Google avant de changer votre offre. Voir [Offres](../plans.md#on-android).

## Mises à jour à distance \{#over-the-air-updates}

LifeWell intègre des paquets Native Update signés pour les installations Android compatibles. L’application vérifie un paquet avant de l’appliquer et peut garder une mise à jour appliquée après un démarrage à froid. La clé publique de signature est compilée dans la version native : une installation plus ancienne qui ne l’a pas ne peut donc pas recevoir ces mises à jour à distance par la suite. Le code natif et les autorisations arrivent toujours par Google Play. Le registre des versions, dans l’application, vous dit aussi quand une version plus récente demande une mise à jour.

## iOS

[Retiré le 16 juillet 2026.](./ios.md)
