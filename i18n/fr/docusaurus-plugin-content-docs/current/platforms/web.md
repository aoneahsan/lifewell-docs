---
title: "LifeWell sur le web : navigateurs et limites"
description: "LifeWell dans Chrome, Edge, Firefox ou Safari, avec le même compte que sur Android : rappels, partage et usage hors connexion dans un navigateur."
keywords: [application web LifeWell, navigateurs compatibles, application web progressive, PWA]
topics: [platforms, web]
sidebar_position: 1
sidebar_label: "Web"
---

# Web

[lifewellapp.com](https://lifewellapp.com) ouvre LifeWell dans un navigateur. L’application Android partage le compte et le dossier, tandis que les notifications et le partage dépendent de ce que permet chaque plateforme.

## Navigateurs \{#browsers}

Les versions actuelles de Chrome, Edge, Firefox et Safari. L’application a besoin de JavaScript ; les pages publiques se lisent sans.

## Ce que la version web n’a pas \{#what-the-web-build-does-not-have}

Certaines actions dépendent du navigateur et du système d’exploitation :

- **Des rappels locaux qui arrivent quand l’application est fermée.** Les alertes d’événement et de bien-être prises en charge sont programmées par Android lorsque les notifications sont autorisées. Un onglet de navigateur fermé ne peut pas transmettre ces alertes de l’appareil. Les rappels de dose sont les mêmes des deux côtés : ils apparaissent dans la boîte de réception LifeWell.
- **Une feuille de partage du système.** Sur le web, partager une [liste de courses](../features/shopping-list.md) ouvre la vue de partage de l’application, avec un bouton explicite pour copier, au lieu de la feuille du système.
- **L’enregistrement de vos déplacements.** L’[historique de localisation](../features/maps.md#location-history) est enregistré par l’application Android.
- **Le choix d’un numéro dans les contacts de votre téléphone.** Le [bouton Contacts](../domains/people.md#choosing-a-number-from-your-contacts) se trouve dans l’application Android.

Le même compte et les mêmes entrées enregistrées sont disponibles sur les deux plateformes. Consultez le guide de chaque fonction pour savoir comment ses messages arrivent et quelles autorisations elle demande.

## Ajouter l’application à l’écran d’accueil \{#adding-it-to-a-home-screen}

La plupart des navigateurs proposent de l’installer, ce qui vous donne une icône et une fenêtre sans barre d’adresse. **Paramètres → Préférences** propose **Installer LifeWell** là où le navigateur le permet, ainsi que les trois étapes pour Safari sur iPhone ou iPad. C’est la même application web, et elle se met à jour automatiquement.

## Hors connexion \{#offline}

L’application web bloque la page ouverte tant que la connexion est coupée. Si **Continuer hors connexion** est activé, vous pouvez choisir de laisser attendre sur cet appareil les saisies rapides prises en charge ; le reste du dossier a toujours besoin du serveur. L’application ne met pas de pages en cache pour les ouvrir hors connexion. Voir [Hors connexion et synchronisation](../concepts/offline-and-sync.md).

## Les pages publiques \{#the-public-pages}

Certaines adresses fonctionnent sans aucun compte : les [outils](../features/tools.md), le catalogue de prénoms, l’annuaire des donneurs de sang, le blog, les pages des fonctions, les comparaisons, l’historique des versions et les quatre pages juridiques. Ce sont des pages ordinaires, rendues en véritable HTML plutôt qu’assemblées par JavaScript après le chargement : un moteur de recherche ou un robot d’IA lit donc les mêmes mots que vous.
