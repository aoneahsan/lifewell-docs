---
title: "Exporter une copie de votre dossier LifeWell"
description: "Exportez une période de votre dossier LifeWell en JSON ou en archive CSV, ou créez un résumé PDF. Chaque table est limitée à 5 000 lignes par export."
keywords: [export LifeWell, exporter ses données de santé, télécharger mes données, export JSON CSV PDF]
topics: [your-data, export]
sidebar_position: 1
sidebar_label: "Exporter une copie"
---

# Exporter une copie

Ouvrez `/health/export`, ou choisissez **Exporter une copie** vers le bas du menu.

Un dossier que vous ne pouvez pas relire n’est pas un dossier. Cette page est là pour que vous puissiez toujours relire le vôtre. Vous pouvez créer une copie à tout moment, avec n’importe quelle offre et aussi souvent que vous le souhaitez.

## Les trois formats \{#the-three-formats}

| Format | Fichier | Contenu | Utile pour |
|---|---|---|---|
| **JSON** | `lifewell-export-<date>.json` | Période choisie ; 5 000 lignes par table | Garder le plus de détails, ou passer à un autre programme |
| **CSV** | `lifewell-export-<date>.zip` | Période choisie ; 5 000 lignes par table | Un tableur |
| **PDF** | `lifewell-export-<date>.pdf` | Un résumé lisible, pas tout | Un rendez-vous |

Le PDF laisse volontairement des choses de côté, dont votre journal. JSON et CSV laissent de côté les lignes datées d’avant ou d’après la période choisie, celles qui dépassent la limite d’une table, et les fichiers photo et vidéo eux-mêmes. Le détail, table par table, se trouve dans [Le format du fichier d’export](../reference/export-format.md).

## Le fichier est créé sur votre appareil \{#an-immediate-file-is-built-on-your-device}

**Télécharger votre dossier** lit votre dossier dans la page ouverte et y crée le fichier. Aucune copie de ce fichier n’est conservée de notre côté.

Restez sur la page pendant la création : la quitter annule l’opération. Une copie programmée se fait autrement, comme décrit plus bas.

## Choisir une période \{#choosing-a-date-range}

Tout, cette année, les 12 derniers mois, ou entre deux dates de votre choix.

Certaines lignes appartiennent à un jour, et d’autres disent ce que ces lignes signifient.

- **Les lignes datées** — une mesure, un repas, une dose, un événement du calendrier — respectent la période choisie.
- **Les lignes de référence** — un médicament, une maladie, un repas enregistré, l’objectif d’un suivi — sont toujours incluses, même si elles ont été créées avant cette période.

Sans les lignes de référence, l’export contiendrait des doses sans aucun médicament, ce qui ressemblerait à une perte de données.

## La limite de lignes \{#the-row-ceiling}

Chaque table exporte au plus **5 000 lignes**. Si une table atteint cette limite, le fichier JSON la nomme dans son propre en-tête, au lieu que l’on découvre un an plus tard qu’il en manque. Dans l’archive CSV, une table de 5 000 lignes est une table qui l’a atteinte. Pour un très long dossier, exportez une année à la fois.

## Exports programmés \{#scheduled-exports}

Avec Pro et Family, **M’envoyer une copie chaque semaine** en crée une sans vous. Vous choisissez à quel rythme : chaque dimanche soir, chaque mercredi soir, le premier du mois ou tous les trois mois. C’est toujours du JSON, et la copie contient toujours tout, quelle que soit la dernière période choisie sur la page.

LifeWell crée ce fichier de son côté, le garde sept jours et vous envoie un lien par e-mail. Le lien ouvre LifeWell plutôt que le fichier, et personne d’autre que vous, dans ce compte, ne peut y télécharger la copie. S’il vous faut une copie aujourd’hui, passez par la page elle-même.

**Exports précédents**, sur la même page, a une ligne pour chaque copie : son format, son jour et le nombre d’entrées qu’elle contenait. Tant que le fichier d’une copie programmée est encore là, **L’enregistrer de nouveau** le télécharge ; sur toute autre ligne, **Recréer cette copie** crée un nouveau fichier avec les mêmes options. **Lignes à conserver** détermine combien de copies programmées la liste garde en mémoire.

## Tâches en cours \{#jobs}

`/jobs`, à côté d’*Exporter une copie* vers le bas du menu, présente vos exports et les enregistrements que Speak est en train de lire, chacun avec une seule action : *Ouvrir* ou *Réessayer*. La tâche d’un enregistrement porte l’état **En cours** jusqu’à la fin de la lecture, puis **Prête** ou **Non terminée**. Un export apparaît une fois son fichier créé.

Quand un export est prêt, une notification arrive, et **Ouvrir** y mène à la page d’export. Si une copie programmée échoue, aucune notification n’est envoyée ; Tâches en cours l’affiche comme *Non terminée*. Un export que vous créez vous-même échoue sous vos yeux, sur la page, et le fichier incomplet est supprimé.

## Si vous préférez supprimer \{#deleting-instead}

Dans **Paramètres → Vos données**, exporter et supprimer se trouvent sur le même écran, dans cet ordre, et c’est voulu. Voir [Supprimer votre dossier](./delete.md).
