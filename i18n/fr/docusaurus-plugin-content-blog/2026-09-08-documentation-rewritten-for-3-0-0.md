---
slug: documentation-rewritten-for-3-0-0
title: La documentation était fausse. Nous l’avons réécrite.
authors:
  - name: "L’équipe LifeWell"
    title: "Les personnes qui créent et entretiennent LifeWell"
    url: https://lifewellapp.com
    image_url: /img/icon-robin.svg
topics: [announcement, lifewell, docs, release]
description: "LifeWell 3.0.0 repose sur une nouvelle infrastructure. L’ancienne documentation décrivait un produit disparu : tout a été réécrit d’après le code."
---

La version précédente de ce site décrivait une application iOS qui avait été retirée, une extension de navigateur qui n’a jamais été publiée, une base de données que l’application n’utilise plus et des outils de mesure presque à l’opposé de ceux réellement employés.

Ces pages avaient été écrites de bonne foi. Puis le produit a changé, sans que personne ne revienne les corriger.

{/* truncate */}

## Ce qui était inexact

Trois affirmations méritent d’être reprises, car des personnes les avaient lues et crues.

**`/feed` était présenté comme un fil social.** C’est la liste publique et lisible des derniers articles du blog. LifeWell ne possède pas de fil social et n’en a jamais eu.

**Firebase Analytics était présenté comme interdit et remplacé.** Google Analytics 4 *est* la propriété Firebase Analytics — une seule propriété, désignée de deux façons — et fonctionne aux côtés d’Amplitude, de Clarity et de Sentry. Une personne qui cherchait à savoir ce que l’application mesure avait reçu l’inverse de la vérité.

**Les mises à jour à distance étaient décrites comme « pas encore intégrées ».** C’était exact lors de la réécriture pour la version 3.0.0. LifeWell intègre désormais des paquets Native Update signés sur les installations Android compatibles. La [page Android](/platforms/android#over-the-air-updates) actuelle explique ce que l’application vérifie et ce qui nécessite encore une version native.

En plus de cela, soixante-cinq pages décrivaient un modèle de données en documents que la reconstruction a remplacé par Postgres, trente-cinq mentionnaient une plateforme iOS retirée le 16 juillet 2026, et toute une section expliquait comment installer et utiliser une extension que personne ne pouvait installer.

## Ce que nous avons changé

Toutes les pages ont été supprimées. Leurs remplaçantes ont été écrites à partir du code source : le format d’export d’après le registre des tables que l’export lit lui-même, les limites des offres d’après leur registre, la version minimale d’Android d’après le fichier de compilation, et les fonctions d’administration d’après l’interface correspondante.

Quand une chose n’est construite qu’à moitié, la page dit quelle moitié. Ces cas sont réunis en un seul endroit, dans [Pas construit, ou pas activé](/about/changelog#not-built-yet).

Nous avons vérifié les chiffres vérifiables. L’ancienne documentation indiquait Android 7.0 comme minimum ; le fichier de compilation indique le niveau 28, soit Android 9.

## La règle que suit désormais ce site

**Une page ne décrit que ce que le produit fait réellement.**

Ni ce qu’il s’apprête à faire, ni ce que dit la feuille de route, ni ce qui se lirait mieux. Si une chose n’est pas construite, la page dit qu’elle n’est pas construite, et non *bientôt disponible*. Si une commande fait moins qu’elle n’en a l’air, la page le dit à côté de la commande, et non trois sections plus loin.

Cette règle est plus difficile à tenir qu’elle n’en a l’air, car l’erreur ne consiste pas à mentir : elle consiste à écrire quelque chose de vrai, puis à ne pas y revenir. Les pages qui affirment quelque chose sur un comportement disent donc maintenant où ce comportement se trouve, et la page du format d’export est écrite d’après le registre que l’export lit lui-même.

## Où mènent les anciennes adresses

Toutes les adresses sous `/docs/**` redirigent maintenant. La documentation se trouve à la racine du site ; `/reference/export-format`, l’adresse ouverte depuis l’écran d’export de l’application, fonctionne donc.

Une page dont le sujet n’existe plus redirige vers celle qui dit la vérité à son sujet. Les guides de l’extension mènent à [Extension de navigateur](/platforms/browser-extension), qui dit qu’elle n’a jamais été publiée. Les pages iOS mènent à [iOS](/platforms/ios), qui donne la date du retrait et la condition d’un éventuel retour.
