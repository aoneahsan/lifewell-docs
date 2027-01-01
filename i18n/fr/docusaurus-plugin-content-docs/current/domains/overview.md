---
title: "Les sept domaines d’un dossier LifeWell"
description: "Sept domaines autour de Vous : les personnes d’abord, puis les souvenirs, le quotidien et le partage. Six peuvent être désactivés, jamais le Partage."
keywords: [domaines LifeWell, domaines de vie, désactiver un domaine, navigation LifeWell, partage LifeWell]
topics: [concepts, domains]
sidebar_position: 1
sidebar_label: "Les sept domaines"
---

# Les sept domaines

Six applications connaissaient chacune un morceau de vous. Aucune ne vous connaissait.

LifeWell réunit sept domaines, avec **Vous** au centre. Vous, c’est le compte — votre profil, votre offre, vos paramètres — et ce n’est pas l’un des sept, car on ne peut pas le désactiver.

Les personnes viennent d’abord : vous ajoutez celles qui comptent, vous gardez ce que vous savez d’elles et les moments que vous partagez. Les souvenirs, le quotidien et le partage les accompagnent. La santé, l’esprit et les étapes de la vie sont là, autour d’elles, pour vous aider à bien vivre. La santé est l’un de ces domaines. Elle n’est pas la raison d’être de l’application.

| Domaine | Groupe du menu | Ce qu’il contient |
|---|---|---|
| [Personnes](./people.md) | Famille et travail | Personnes, arbres, lieux, messages, communauté, professionnels, donneurs de sang |
| [Souvenirs](./memories.md) | Souvenirs | Photos et souvenirs, notes |
| [Quotidien](./everyday.md) | Quotidien | Calendrier, rendez-vous |
| [Partage](./sharing.md) | Partage | Ce que vous avez laissé d’autres personnes lire — liens, partage avec un proche, réponses reçues |
| [Santé](./health.md) | Santé | Suivis, médicaments, alimentation et repas, exercice, maladies |
| [Esprit](./mind.md) | Esprit | Journal, respiration et sommeil, bien-être au bureau |
| [Étapes de la vie](./stages.md) | Étapes de la vie | Cycle, bébé, croissance |

## Pourquoi les adresses ne correspondent pas aux domaines \{#why-the-addresses-do-not-match-the-areas}

`/health/mood-journal` se trouve dans le domaine **Esprit**. `/health/menopause` est dans **Étapes de la vie**. `/people/share-links` est dans **Partage**. Le préfixe se trompe de domaine, et il reste ainsi volontairement.

Ces adresses ont été indexées par les moteurs de recherche du temps de l’application 2.x, et une adresse indexée est une promesse faite à toutes les personnes qui ont créé un lien vers elle. La reconstruction change le code, pas les adresses. La liste complète se trouve dans [Adresses qui ne changent pas](../reference/addresses.md).

Un domaine est une idée du produit. Un préfixe est un fait historique. Ne prenez jamais l’un pour l’autre.

## Désactiver un domaine \{#switching-an-area-off}

`/settings?tab=domains` présente six interrupteurs, un pour chaque domaine qui en a un. Le Partage y figure aussi, sur une ligne sans interrupteur : ce que vous avez laissé d’autres personnes lire doit rester visible pour vous. Voir [Partage](./sharing.md#why-it-has-no-switch).

**Désactivé signifie discret, et les trois points qui suivent sont tous vrais :**

- le menu ne le montre plus ;
- tout ce que vous y avez noté est conservé — rien n’est supprimé, ni maintenant ni plus tard ;
- chacune de ses pages s’ouvre toujours par son adresse, avec une ligne en haut qui dit pourquoi elle ne figure pas au menu.

Désactiver un domaine n’arrête pas un rappel que vous avez déjà réglé et ne retire rien d’un export.

Ce panneau n’a pas de bouton Enregistrer. Un interrupteur qui aurait besoin d’un tel bouton mentirait sur ce qu’il vient de faire : chaque changement est donc enregistré aussitôt, et l’interrupteur lui-même en est la confirmation. Si l’enregistrement échoue, l’interrupteur revient à sa position précédente et le dit.

## Masquer un domaine, ce n’est pas le supprimer \{#hiding-an-area-is-not-deleting-it}

Deux choses différentes, séparées volontairement :

| Action | Où | Résultat |
|---|---|---|
| Désactiver un domaine | `/settings` → Domaines | Le menu ne le montre plus. Toutes les lignes restent |
| [Supprimer un domaine](../your-data/delete.md#delete-one-area) | `/settings` → Vos données | Toutes ses lignes disparaissent, en une seule transaction, et l’application vous dit combien |

Une personne qui voulait la première et obtiendrait la seconde n’aurait aucun moyen de revenir en arrière. C’est pourquoi la seconde vous demande de saisir les mots.

## Ce qui décide des écrans affichés \{#what-decides-which-screens-appear}

Deux réponses :

1. **Les domaines que vous avez activés** — les six interrupteurs ci-dessus.
2. **Qui vous êtes** — un champ du profil qui décide si six écrans des étapes de la vie figurent au menu. Voir [Le premier lancement](../getting-started/first-run.md#the-one-answer-that-changes-what-you-see).

Une personne concernée par les deux trouve la même phrase aux deux endroits, et c’est voulu.

Une préférence fait de même pour une seule page : désactivez **Afficher les distinctions** dans Paramètres → Préférences, et *Distinctions* quitte le menu. Tant que ce réglage est désactivé, aucune distinction n’est annoncée non plus dans vos notifications.
