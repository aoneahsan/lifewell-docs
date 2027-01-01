---
title: "Apparence : thème, couleurs, texte et animations"
description: "Une icône et un panneau : thème, couleurs, angles, espacement, taille du texte, police, panneaux et animations, appliqués avant le premier affichage."
keywords: [thème LifeWell, mode sombre, paramètres d’apparence, taille du texte accessible, réduction des animations]
topics: [concepts, appearance]
sidebar_position: 5
sidebar_label: "Apparence"
---

# Apparence

Une icône dans la barre du haut. Un panneau. Tous les paramètres d’apparence s’y trouvent, sur chaque écran, que votre compte soit ouvert ou non.

## Les huit paramètres \{#the-eight-settings}

| Paramètre | Choix | Ce qu’il change |
|---|---|---|
| **Thème** | Sombre, Clair, Système | Sombre ou clair, ou selon le réglage de votre appareil |
| **Couleurs** | Crépuscule, Océan, Mousse | La couleur d’accent et les tons neutres autour d’elle |
| **Angles** | Carrés, Légers, Doux, Arrondis | L’arrondi de tous les éléments |
| **Espacement** | Resserré, Confortable, Aéré | La place que prend chaque ligne |
| **Taille du texte** | Petite, Moyenne, Grande | Toute l’échelle typographique, pas seulement le texte courant |
| **Police de caractères** | Éditoriale, Simple | La police de l’application. Les deux sont déjà sur votre appareil |
| **Panneaux** | Opaques, Translucides | La manière dont les panneaux se posent sur la page |
| **Animations** | Système, Complètes, Réduites | La quantité de mouvement |

Les changements s’appliquent à mesure que vous les faites, et **Rétablir les valeurs par défaut** se trouve en bas du panneau.

## Appliqués avant le premier affichage \{#applied-before-the-first-paint}

Les paramètres sont lus et appliqués à la page **avant tout affichage**. Aucun mauvais thème n’apparaît un instant pendant le démarrage, car le thème est choisi avant que l’application ne tourne.

C’est pourquoi les choix sont conservés au même endroit et appliqués depuis un registre commun. Une couleur ou un angle codé directement dans un composant échapperait à ce panneau ; la commande unique existe pour éviter cela.

## Animations \{#motion}

**Une animation ne porte jamais seule une information.** Les réduire retire le mouvement, pas le contenu.

*Système* suit votre appareil. La page reçoit la réponse plutôt que le mot *Système*, et ce détail compte : une simple règle `prefers-reduced-motion` l’emporterait sur n’importe quel choix, et une personne dont le système demande moins d’animations ne pourrait pas choisir des animations complètes dans l’application. Comme la réponse est fixée une seule fois, *Complètes* veut bien dire complètes.

## Où vos choix sont conservés \{#where-it-is-kept}

Vos choix sont conservés sur cet appareil. Tant que **Synchroniser mon apparence entre appareils** est activé, dans **Paramètres → Préférences**, ils suivent aussi votre compte : changez-en un sur un appareil, et les autres feront de même à leur prochaine ouverture. C’est activé au départ. Désactivez cette option si vous voulez une apparence différente sur votre ordinateur et sur votre téléphone ; chaque appareil garde alors la sienne.

## Contraste et zones tactiles \{#contrast-and-targets}

Un contraste AA et une zone tactile d’au moins 44 pixels sont le minimum pour chaque écran, avec un focus visible, un usage complet au clavier et une mise en page qui tient de 320 à 2 560 pixels de large.
