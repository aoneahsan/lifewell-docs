---
title: "Souvenirs : photos, légendes et carnet"
description: "Photos, carnet de souvenirs, et les légendes, dates et personnes qui les rendent lisibles plus tard. Les fichiers restent dans votre propre Google Drive."
keywords: [souvenirs LifeWell, album photo, carnet de souvenirs, photos Google Drive, garder ses souvenirs]
topics: [domains, memories]
sidebar_position: 3
sidebar_label: "Souvenirs"
---

# Souvenirs

Une photo sans légende ni date est un fichier. Ce domaine s’occupe de ce qui la rendra lisible plus tard.

## Photos et souvenirs \{#photos-and-memories}

`/photos` est la bibliothèque : chaque photo, vidéo ou PDF que vous ajoutez, avec sa légende, sa date, son lieu et ses personnes. Un souvenir en réunit plusieurs autour d’un événement, d’un jour ou d’une période, et d’un lieu.

`/memories/create` en crée un avec ce que vous avez déjà : choisissez les dates, et la page propose tout ce que contient votre bibliothèque pour ces jours-là. `/scrapbook` garde les pages, chacune étant une mise en page faite à partir d’un souvenir. Ni l’un ni l’autre n’est une copie, et supprimer une page ne supprime jamais une photo.

## Où se trouvent vraiment les fichiers \{#where-the-files-actually-live}

**Dans votre propre Google Drive**, pas sur nos serveurs.

LifeWell demande une autorisation Drive qui n’atteint que les fichiers créés par LifeWell. Il ne peut pas voir le reste de votre Drive, et cela tient à l’autorisation elle-même, pas à une promesse sur notre conduite.

Nous gardons une référence au fichier, pas le fichier lui-même. En pratique :

- Déconnecter Drive laisse intacts vos légendes, vos dates et vos souvenirs, mais les images ne sont plus accessibles.
- Supprimer un fichier dans Drive retire l’image ; LifeWell sait toujours qu’il y en avait une.
- L’[export](../your-data/export.md) contient les références et les légendes. Il ne contient pas les images elles-mêmes : elles n’ont jamais été à nous, nous ne pouvons donc pas les remettre.

Tous les détails : [Où se trouve votre dossier](../your-data/where-it-lives.md).

## Souvenirs, pages et personnes \{#albums-tags-and-people}

- **Un souvenir** regroupe des photos. Chaque photo appartient à un souvenir au plus.
- **Une page de carnet** les met en page. La même photo peut figurer sur autant de pages que vous voulez, et une page contient jusqu’à 200 éléments.
- **Personnes présentes** relie une photo à une personne du domaine [Personnes](./people.md). Vous choisissez chacune à la main, et rien dans LifeWell ne reconnaît les visages.

Ce dernier lien a une conséquence à connaître avant de vous en servir : supprimer **Famille et travail** retire aussi les personnes indiquées sur les photos, car chaque indication renvoie à une personne qui n’existe plus. L’application compte ces lignes dans le nombre qu’elle vous affiche ensuite, au lieu de les laisser disparaître dans un domaine que vous n’avez pas choisi. Voir [Supprimer un domaine](../your-data/delete.md#delete-one-area).

## Les souvenirs sur les cartes \{#maps-over-memories}

`/maps/memories` montre les liens entre un souvenir, sa date, le nom de son lieu et les éléments qui s’y rattachent. Un lieu est ici le nom que vous avez saisi, pas des coordonnées déduites de la photo par LifeWell. La page lit les mêmes lignes ; il n’y a pas de seconde copie géographique.

Pour voir comment un souvenir se relie à ses personnes, à sa date et à son lieu, lisez [Cartes et lieux](../features/maps.md).
