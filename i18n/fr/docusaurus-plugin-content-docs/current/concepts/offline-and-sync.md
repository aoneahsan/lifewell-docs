---
title: "Hors connexion et synchronisation : quand le réseau tombe"
description: "LifeWell se met en pause quand la connexion se perd et reprend sans rechargement à son retour. Une option garde quelques saisies rapides sur cet appareil."
keywords: [LifeWell hors connexion, noter hors connexion, synchronisation, absence de connexion, continuer les saisies hors connexion]
topics: [concepts, offline]
sidebar_position: 4
sidebar_label: "Hors connexion et synchronisation"
---

# Hors connexion et synchronisation

LifeWell vérifie qu’une vraie requête peut atteindre l’application. Quand la connexion tombe, un message plein écran fige la page ouverte. Il disparaît quand la connexion est revenue et qu’une nouvelle requête a réussi ; la page continue sans se recharger.

## Ce qui fonctionne sans réseau \{#what-works-with-no-signal}

**Continuer hors connexion**, dans **Paramètres → Préférences**, est activé tant que vous ne le désactivez pas. Le message de connexion propose alors **Continuer les saisies hors connexion**, qui vous rend la page avec une fine barre au-dessus. L’eau, l’humeur et les pas peuvent ensuite attendre sur cet appareil, tout comme un jour du cycle et un épisode d’une maladie, chacun depuis sa propre page. Ils partent quand la connexion revient.

Les entrées en attente sont affichées comme conservées sur cet appareil et pas encore synchronisées, avec **Synchroniser maintenant** à côté. Vérifiez-le avant de compter sur l’une d’elles. Un appareil garde jusqu’à 1 000 entrées en attente et refuse la suivante avec un message : rien de ce qui attend déjà n’est donc écarté.

Se déconnecter envoie d’abord ce qui attend, si votre connexion le permet. Ce qui ne peut pas être envoyé est retiré de l’appareil avec toutes vos autres données.

Un rappel Android déjà programmé sur l’appareil peut toujours arriver sans connexion.

## Ce qui demande une connexion \{#what-does-not}

- **Les nouvelles pages et les ressources non chargées.** Le service worker n’enregistre pas les pages et n’intercepte pas les requêtes. Ouvrir une page que vous n’avez pas encore chargée demande une connexion.
- **Tout le reste de ce que vous lisez ou écrivez.** Notes, entrées de journal, médicaments, tous les autres suivis, messages, communauté, partages, photos, rendez-vous et connexion au compte ont besoin du service. Seules les entrées nommées plus haut peuvent attendre.
- **Un premier chargement hors connexion.** Sur le web, LifeWell ne peut pas démarrer depuis un onglet fermé sans connexion. L’application Android s’ouvre et affiche le même message.

## Comment un conflit se règle \{#how-a-conflict-is-settled}

Les entrées en attente sont envoyées quand une vraie connexion revient, et chacune porte de quoi être reconnue : elle peut être envoyée deux fois sans être enregistrée deux fois. Le suivi applique quand même sa propre règle :

- Un suivi qui **additionne** traite la seconde entrée comme une mesure de plus.
- Un suivi qui garde **la plus récente** la traite comme une correction.

Deux verres d’eau restent deux entrées. Une seconde humeur le même jour prend la place de la première. Une entrée appartient au jour où vous l’avez faite, pas à celui où elle a été envoyée, et elle n’est pas visible sur un autre appareil avant d’être partie.

## Le bandeau \{#the-banner}

Le message de connexion couvre la page et propose **Réessayer**. **Continuer les saisies hors connexion** est le seul moyen de passer outre, et seulement tant que ce réglage est activé et que votre compte est ouvert. La fine barre rappelle ensuite que vous êtes hors connexion. Quand la connexion revient, LifeWell envoie ce qui attend et met la page à jour sans la recharger.

## Ce qui n’est volontairement pas construit \{#what-is-deliberately-not-built}

Il n’existe pas de copie hors connexion de toute l’application, et rien n’est envoyé pendant que LifeWell est fermé. Laisser attendre quelques petites entrées est un moyen limité de les garder pendant une courte coupure.
