---
title: "Santé : suivis, médicaments et repas"
description: "Suivis, médicaments, repas, exercice et maladies : un domaine autour des personnes de votre vie, là si vous le voulez, et pas la raison d’être de LifeWell."
keywords: [santé LifeWell, suivi de santé, suivi des médicaments, suivi des symptômes, constantes]
topics: [domains, health]
sidebar_position: 6
sidebar_label: "Santé"
---

# Santé

Un domaine autour des personnes de votre vie, là si vous le voulez. LifeWell garde les personnes et les moments de votre vie au même endroit ; la santé est l’une des choses qui les entourent et vous aident à bien vivre, pas la raison d’être de l’application.

## Suivis \{#trackers}

`/health/water` et tous les écrans voisins sont des vues sur **un seul** ensemble de données. Un verre noté depuis l’action rapide du tableau de bord, depuis `/health/water` ou depuis `/tracking` est la même ligne : il n’y a pas de seconde copie qui pourrait s’en écarter.

Chaque suivi a une unité, une façon de résumer une journée et des limites raisonnables. Il existe deux façons de la résumer, et la différence est voulue :

- **Addition** — eau, pas, calories, marche. Une deuxième entrée dans la journée est une mesure de plus.
- **La dernière compte** — poids, tension artérielle, sommeil, humeur. Une deuxième entrée dans la journée est une correction.

C’est la base de données qui applique cette différence, pas un écran : elle vaut donc quel que soit le chemin par lequel la ligne arrive.

Les écrans datés sont l’eau, les pas, les calories, le poids et l’IMC, la tension artérielle, la glycémie, le cholestérol, la fréquence cardiaque, le sommeil et la marche. LifeWell ne lit aucun podomètre ni autre application de santé : seules vos propres saisies figurent ici.

**Votre journée est votre journée.** La date d’une entrée vient de votre appareil, pas de l’horloge d’un serveur : pour une personne en UTC+5 qui note un verre d’eau à deux heures du matin, c’est déjà aujourd’hui, et sa journée ne repart pas à zéro à l’heure du serveur.

## Médicaments \{#medications}

`/health/medications` garde ce que vous prenez : le médicament, la dose, le programme et les doses réellement prises. `/health/child-medication` est la même liste, filtrée pour les enfants de votre dossier. Leurs médicaments sont conservés dans leur dossier, pas dans le vôtre.

LifeWell ne suggère aucune dose, ne vérifie pas les interactions, et rien de ce que vous y saisissez n’est comparé à une base de données médicale. Un médicament peut donner lieu à un [rappel](../features/reminders.md) une fois la case *Me rappeler ce médicament* cochée ; elle ne l’est pas au départ.

## Alimentation et repas \{#food-and-meals}

`/diet-plan` est la porte d’entrée. On y trouve :

- **Repas** — ce que vous avez mangé, et quand.
- **Repas enregistrés** — ce que vous mangez souvent, à noter de nouveau d’un seul geste. Ce n’est pas un livre de recettes.
- **Le planificateur de repas**, et **[la liste de courses](../features/shopping-list.md)** qu’il peut remplir.
- **Une plage de repas**, pour les personnes qui en suivent une.
- **Portions**, et **Bilan alimentaire**, où chaque valeur énergétique est une estimation. Il n’y a pas d’objectif.

## Exercice \{#exercise}

`/exercise` garde vos séances — ce que vous avez fait, combien de temps, à quelle intensité. `/health/stretching`, `/health/yoga` et `/health/kegel` ont un minuteur qui compte les mouvements pour vous. `/health/workout-timer`, qui a pour titre **Séances d’exercice**, sert à noter la séance après coup.

## Maladies \{#conditions}

`/health/symptoms` est la porte d’entrée. Une maladie est un dossier qui reste — ce qu’elle est, depuis quand — et un épisode est une entrée datée à l’intérieur. Autour se trouvent les allergies, l’asthme, l’arthrite, la migraine, les vaccinations, les résultats d’analyses et les antécédents médicaux.

Cette séparation sert à relire plus tard : une liste d’épisodes sans maladie à laquelle les rattacher n’apprend presque rien.

## Ce que ce domaine n’est pas \{#what-this-area-is-not}

Il ne vous donne pas de score, ne vous classe pas et ne tient pas de série. Les seules évaluations sont les vôtres, comme l’intensité que vous avez ressentie pendant un épisode. Un trou dans le dossier reste un trou dans le dossier — *un dossier avec des trous reste un dossier*.

## En emporter une copie \{#taking-it-out}

Vous pouvez inclure les données de santé d’une période choisie dans [un export](../your-data/export.md). Le JSON et le CSV contiennent les champs pris en charge de chaque table, dans la limite de 5 000 lignes par table. Le PDF est un résumé plus court, pour un rendez-vous ; il laisse de côté certains champs privés et les données qui comptent un très grand nombre de lignes.
