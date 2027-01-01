---
title: "Rappels : interrupteurs et heures de silence"
description: "Ce que LifeWell peut vous envoyer, quand et sur quel appareil : trois interrupteurs, des heures de silence, et jamais d’alarme exacte demandée à Android."
keywords: [rappels LifeWell, rappel de médicament, rappel de rendez-vous, heures de silence, notifications Android]
topics: [features, everyday]
sidebar_position: 2
sidebar_label: "Rappels"
---

# Rappels

**Paramètres → Rappels** les réunit tous. L’adresse `/profile/reminders` y mène aussi.

## Les trois interrupteurs généraux \{#the-three-master-switches}

| Interrupteur | Valeur initiale | Ce qu’il couvre |
|---|---|---|
| Rappels de médicaments | **Activé** | Des rappels dans la boîte de réception pour les doses prévues et pas encore marquées, sur cet appareil |
| Rappels de rendez-vous | **Activé** | Les éléments du calendrier qui ont une heure et *Me rappeler* activé, une heure avant : dans votre boîte de réception, et sur Android par une alerte si les notifications sont autorisées |
| Rappels de bien-être | **Désactivé** | La pause pour les yeux, le moment de se lever et de bouger et la vérification de la posture, aux jours et aux heures que vous choisissez sur leurs pages |

Les deux premiers sont activés au départ, parce qu’ils suivent un médicament ou un événement que vous avez choisi de noter. Les pauses de bien-être sont des interruptions facultatives et sont désactivées au départ. Activer un interrupteur ne crée ni événement ni rappel quotidien.

Ce sont des interrupteurs généraux, et chaque chose a aussi le sien :

- **Un médicament** a *Me rappeler ce médicament*, désactivé au départ.
- **Un élément du calendrier** a *Me rappeler*, activé au départ, qui compte dès que l’élément a une heure.
- **Un rappel de bien-être au bureau** s’active sur sa propre page. Il n’arrive sur votre téléphone que si l’interrupteur **Rappels de bien-être** est activé lui aussi.

Les doses et les rendez-vous arrivent dans la boîte de réception quand vous ouvrez LifeWell ou y revenez, pas pendant que l’application est fermée. Les deux premiers interrupteurs décident si cet appareil les demande. Ils ne retirent pas ce qui se trouve déjà dans la boîte de réception.

## Heures de silence \{#quiet-hours}

**Garder le silence la nuit** est désactivé tant que vous ne l’activez pas, et réglé au départ de 22:00 à 07:00. Une notification de l’appareil qui tombe dans ces heures attend qu’elles soient passées. Les rappels de dose se trouvent dans la boîte de réception LifeWell : les heures de silence ne les retiennent donc pas.

Les heures de silence sont conservées **sur l’appareil**, pas dans votre compte, et le panneau le dit clairement. C’est leur vraie place, et pas seulement la plus commode : une même personne peut vouloir des notifications sur le téléphone qu’elle a en poche, et pas sur la tablette de la cuisine.

## Sur Android \{#on-android}

Si vous autorisez les notifications de l’appareil, Android peut transmettre lui-même les rappels d’événements et de bien-être pris en charge, même lorsque LifeWell est fermé. Les rappels de dose apparaissent dans la boîte de réception LifeWell quand une dose est prévue et pas encore marquée ; ils n’envoient ni notification sur le téléphone ni e-mail. Le suivi de l’eau ne programme pas de rappel pour boire.

**Vibration des rappels** est une courte vibration à l’arrivée d’un rappel. Android possède aussi son propre réglage de vibration pour LifeWell : si l’un des deux est désactivé, le rappel ne vibre pas.

:::note[LifeWell ne demande jamais l’autorisation des alarmes exactes]
Android réserve les alarmes exactes aux réveils et aux calendriers. Le module de notifications déclare cette autorisation par défaut ; LifeWell la retire de l’application et programme chaque rappel sans heure exacte. Un rappel peut donc arriver avec quelques minutes de retard. L’autre choix était de demander une autorisation que Google n’accorde pas à ce type d’application : l’examen aurait échoué, et les rappels n’auraient pas mieux fonctionné.
:::

## Notifications push \{#push-notifications}

Une notification push n’est pas un rappel, et mieux vaut distinguer les deux :

- **Un rappel sur l’appareil** vient d’un élément du calendrier ou d’un rappel de bien-être au bureau. Il peut arriver pendant que l’application est fermée.
- **Une notification push** est un message que l’équipe LifeWell diffuse par OneSignal. LifeWell n’envoie pas automatiquement de notification push pour ce qui se passe dans votre compte.

Les notifications push fonctionnent **en réception seulement** : LifeWell abonne votre appareil et ouvre la bonne page quand vous en touchez une. Elles s’activent appareil par appareil, jamais automatiquement.

L’autorisation seule ne signifie pas que l’appareil est abonné. **Notifications push sur cet appareil** indique où vous en êtes ; sur le web, un appareil ne peut s’abonner que sur `lifewellapp.com`. C’est l’équipe qui décide quand un message part : activer les notifications push ne promet donc pas de messages à dates régulières.

## Ce que montre un rappel \{#what-a-reminder-shows}

Le rappel de dose reste dans la boîte de réception LifeWell. Sur Android, un rappel d’événement pris en charge peut montrer son titre sur l’écran verrouillé, où une personne à côté de vous peut le lire. Les paramètres de notification de votre téléphone peuvent masquer le contenu jusqu’au déverrouillage ; cette commande appartient à Android, pas à LifeWell.

## Vos notifications \{#your-notifications}

**Notifications**, sous Aujourd’hui dans le menu, est l’endroit où LifeWell vous joint dans l’application. Ce qui y apparaît :

| Type | Ce que vous y apprenez |
|---|---|
| Rappels | Une dose prévue, un rendez-vous une heure avant |
| Famille et travail | Ce que quelqu’un a partagé avec vous, une demande de relation et sa réponse, une de vos invitations qui expire dans trois jours, une place Family |
| Distinctions | Une distinction que vous avez obtenue, une seule fois |
| Communauté | Les réponses à votre question, dans les groupes où vous avez activé cette option |
| Système | Une connexion sur un appareil que votre compte n’avait pas encore utilisé, un export ou un enregistrement prêt, la décision d’un modérateur, une demande de consultation ou de sang et sa réponse, un mois d’offre que vous avez gagné |
| Résumé du dimanche | Les sept jours terminés le samedi, si vous l’activez |

Les notifications lues sont effacées après trente jours. En effacer une ne retire rien de votre dossier : le médicament, le rendez-vous et la photo restent à leur place.

**Afficher un résumé de la semaine le dimanche**, dans **Paramètres → Préférences**, est désactivé tant que vous ne l’activez pas. Il présente chaque élément que vous avez noté, avec le nombre de jours où il l’a été sur les sept terminés le samedi, puis ce que contient votre calendrier pour la semaine à venir. Dès 6 h le dimanche, il vous attend en haut d’Aujourd’hui et dans vos notifications. Il n’y a ni score, ni série, ni comparaison, il n’est jamais envoyé par e-mail et ne fait pas vibrer votre téléphone.
