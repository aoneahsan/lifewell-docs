---
title: "Dix langues, et des unités à part"
description: "Dix langues dans l’application et dans cette documentation, de droite à gauche pour l’arabe et l’ourdou. Les unités ne dépendent pas de la langue."
keywords: [langue LifeWell, traduction, i18n, unités métriques et impériales, français]
topics: [concepts, i18n, accessibility]
sidebar_position: 6
sidebar_label: "Langues et unités"
---

# Langues et unités

## Choisir une langue \{#choose-a-language}

LifeWell propose l’anglais, le chinois simplifié, le hindi, l’espagnol, l’arabe, le français, le portugais du Brésil, le russe, le japonais et l’ourdou. Choisissez une langue dans l’en-tête, ou dans **Paramètres → Préférences**. L’arabe et l’ourdou changent aussi le sens de la page, pour une lecture naturelle de droite à gauche.

Votre choix suit votre compte sur tous vos appareils. Il ne change pas les unités que vous avez choisies pour vos mesures. La documentation et les pages publiques ont une adresse dans chaque langue : vous pouvez donc envoyer à quelqu’un un lien direct vers la version que cette personne lit.

Deux détails, si vous lisez un jour les fichiers de traduction :

- **Les clés décrivent un sens, pas le texte anglais.** Reformuler une phrase ne casse rien.
- **Rien n’est assemblé à partir de fragments traduits.** Une clé est une phrase entière, avec ses valeurs insérées, car l’ordre des mots change d’une langue à l’autre.

## Les unités sont une préférence, pas une langue \{#units-are-a-preference-not-a-language}

**Métriques** ou **Impériales** : c’est votre choix, dans **Paramètres → Préférences**, et il est volontairement séparé de la langue. Parmi les personnes qui lisent l’anglais, l’une pense en livres, l’autre en kilogrammes ; ni l’un ni l’autre ne découle de la langue de l’interface.

En dessous, **le dossier enregistre une seule unité de référence et convertit à la lecture**. Deux conséquences :

- Changer de préférence réaffiche votre historique au lieu de le réécrire.
- Chaque entrée porte sa propre unité : changer de préférence ne peut donc pas réinterpréter en silence douze ans de mesures.

## Dates, nombres et premier jour de la semaine \{#dates-numbers-and-the-first-day-of-the-week}

Les dates et les nombres suivent la langue choisie, à l’aide des fonctions d’internationalisation de l’appareil. Une date peut donc s’écrire *8 September 2026* en anglais et prendre un autre ordre dans une autre langue. **Premier jour de la semaine** est un réglage à part, conservé sur cet appareil : lundi, dimanche ou samedi. Changer de langue ne le déplace pas en silence.

Le jour auquel appartient une entrée vient de **votre appareil**, pas d’un serveur. Voir [Le modèle de données](./data-model.md#the-date-comes-from-your-device).

## Accessibilité \{#accessibility}

L’interface est construite avec React Aria Components, qui prend en charge le clavier et les lecteurs d’écran pour chaque commande interactive, au lieu de laisser chaque écran y penser.

Le minimum pour chaque écran : un contraste AA, un focus visible, un usage complet au clavier, des zones tactiles d’au moins 44 pixels, une mise en page qui tient de 320 à 2 560 pixels de large, et un [réglage des animations](./appearance.md#motion) qui retire le mouvement sans retirer d’information.

Les graphiques ont un tableau lisible des mêmes nombres : un graphique n’est donc jamais le seul moyen d’atteindre une valeur.
