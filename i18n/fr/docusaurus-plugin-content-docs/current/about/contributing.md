---
title: Contribuer à cette documentation
description: "Comment corriger une page, ce qui a sa place ici et la règle essentielle : cette documentation ne décrit que ce que le produit fait réellement."
keywords: [contribuer à la documentation LifeWell, modifier une page, dépôt de documentation]
topics: [about]
sidebar_position: 3
---

# Contribuer à cette documentation

Cette documentation est un [dépôt public](https://github.com/aoneahsan/lifewell-docs). L’application ne l’est pas.

## Corriger une page \{#correcting-a-page}

Chaque guide et chaque article a, tout en bas, un lien **Modifier cette page**. Il ouvre le fichier sur GitHub, où l’on peut proposer une modification sans rien cloner. Sur une page traduite, il ouvre le fichier anglais ; les traductions se trouvent dans le dossier `i18n`, avec un dossier par langue.

Les petites corrections — une adresse fausse, un numéro de version périmé, une phrase qui n’est plus vraie — sont les contributions les plus utiles et ne demandent aucune discussion préalable.

## La seule règle \{#the-one-rule}

**Une page ne peut décrire que ce que le produit fait réellement.** Donc :

- Si quelque chose n’est pas construit, la page dit **pas construit**, et non *bientôt disponible*.
- Si quelque chose est construit sans être activé, la page dit dans quel cas on se trouve.
- Si un nombre peut être vérifié, il vient du code et non d’un souvenir.
- Une limite est énoncée à côté de l’affirmation qu’elle limite, dans le même paragraphe. Une réserve placée trois sections plus loin est une réserve que personne ne lit.

## La voix \{#voice}

Deuxième personne. **Pas de contractions** — en anglais, écrivez *it is* et *does not* en entier. Pas de point d’exclamation. Anglais britannique. Dans les titres, une majuscule au premier mot seulement.

Une courte phrase affirmative, puis une phrase plus longue qui la nuance ou qui laisse le choix. La plupart de ces pages ont cette forme, et s’y accorder est plus utile que de suivre un guide de style.

Jamais *empower*, *journey*, *seamless*, *unlock*, *effortless*, ni aucune tournure qui traite un trou dans le dossier de quelqu’un comme un échec.

## Exécuter le site en local \{#running-it-locally}

```bash
yarn install
yarn build
yarn serve
```

`yarn build` construit les dix langues. `yarn build:en` construit seulement les pages anglaises, ce qui suffit pour vérifier une correction sur l’une d’elles.

La compilation vérifie aussi les liens — un lien interne cassé la fait échouer au lieu d’être publié.

## Ce qui n’a pas sa place ici \{#what-does-not-belong-here}

- Tout ce qui pourrait identifier une personne, y compris un compte réel, une adresse e-mail réelle ou une capture d’écran où l’on voit le dossier de quelqu’un.
- Les clés, mots de passe et autres identifiants, quels qu’ils soient. Ce dépôt est public.
- La planification interne, les feuilles de route et les files de tâches.
