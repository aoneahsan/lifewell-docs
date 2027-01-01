---
title: Où se trouve votre dossier
description: "Votre dossier dans une base Postgres, les photos dans votre Google Drive, les enregistrements dans notre stockage, les saisies en attente sur l’appareil."
keywords: [LifeWell hors connexion, stockage Google Drive, où se trouvent mes données, synchronisation, Postgres]
topics: [your-data, privacy, concepts]
sidebar_position: 3
---

# Où se trouve votre dossier

Quatre endroits, qui contiennent volontairement des choses différentes.

| Quoi | Où | Qui peut le lire |
|---|---|---|
| Tout ce que vous saisissez | Une base de données Postgres, hébergée par Supabase dans la région Asie-Pacifique (Singapour) | Vous, et les personnes avec qui vous [l’avez partagé](../domains/sharing.md) |
| Photos et fichiers | **Votre propre Google Drive** | Vous, et une personne en relation avec vous à qui vous avez donné un niveau pour vos photos |
| Enregistrements faits avec Dicter, copies programmées, photos d’une carte d’identité et reçu que vous joignez pour un virement | Notre propre service de stockage, en privé | Vous, pour un enregistrement ou une copie. Les administrateurs de LifeWell, pour une carte ou un reçu, afin de les vérifier |
| Préférences, session, brouillons, saisies rapides en attente, et [positions](../features/maps.md#location-history) sauf si vous en gardez une copie dans votre compte | Votre appareil | Vous, sur cet appareil |

Combien de temps notre propre service de stockage garde chacun d’eux :

- **Un enregistrement fait avec Dicter** reste jusqu’à ce que vous le supprimiez.
- **Une copie programmée** de votre dossier est supprimée sept jours après sa création.
- **Les photos de votre propre carte d’identité** sont supprimées une fois qu’une personne l’a contrôlée — aussitôt si elle est vérifiée, et 30 jours plus tard si elle n’est pas acceptée.
- **Une photo de la carte de quelqu’un d’autre** reste jusqu’à ce que vous la retiriez, ou que vous supprimiez cette personne ou votre compte.
- **Un reçu de virement** est supprimé une fois l’offre accordée ou refusée.

## Quand la connexion tombe \{#when-the-connection-drops}

LifeWell écrit normalement votre dossier dans sa base de données. Quand la connexion tombe, l’application bloque la page ouverte jusqu’à ce qu’une vraie requête réussisse. Tant que **Continuer hors connexion** est activé, dans **Paramètres → Préférences**, vous pouvez choisir de continuer à noter l’eau, l’humeur, les pas, un jour du cycle ou un épisode d’une maladie. Ces changements sont gardés sur cet appareil et envoyés au retour de la connexion. Plus de détails dans [Hors connexion et synchronisation](../concepts/offline-and-sync.md).

En pratique :

- Une saisie rapide en attente n’est pas visible sur un autre appareil tant que le serveur ne l’a pas acceptée.
- Les autres changements du dossier et les lectures sur le serveur demandent une connexion.
- Le service worker ne met pas les pages en cache : un onglet fermé ne peut donc pas rouvrir LifeWell hors connexion. L’application Android s’ouvre et affiche le même message.

## Les photos sont dans votre Drive, pas chez nous \{#photos-are-in-your-drive-not-ours}

LifeWell demande à Google une autorisation limitée **aux fichiers qu’il a lui-même créés**. Il ne peut ni parcourir, ni lire, ni modifier le reste de votre Drive. Cette limite vient de l’autorisation, pas seulement de notre conduite.

Nous gardons une référence au fichier, pas le fichier lui-même.

| Si vous… | Alors… |
|---|---|
| Déconnectez Drive | Les légendes, les dates et les souvenirs restent. Les images sont inaccessibles jusqu’à ce que vous le reconnectiez |
| Supprimez un fichier dans Drive | L’image disparaît ; LifeWell garde la trace qu’elle existait |
| Exportez votre dossier | Vous recevez les références et les légendes, jamais les images elles-mêmes |
| Supprimez votre compte LifeWell | Les références disparaissent ; les fichiers restent dans votre Drive, où vous pouvez les supprimer |

Une photo dépend ainsi d’un compte Google sous votre contrôle, plutôt que d’un stockage sous le nôtre. C’est le compromis voulu.

## La base de données, et ce qui empêche un autre compte de vous lire \{#the-database-and-what-stops-another-account-reading-you}

La sécurité au niveau des lignes est active sur chaque table, et chaque lecture faite par l’application s’exécute **sous votre identité**. Aucune clé de service ne se trouve dans le navigateur.

Les règles sont écrites de telle sorte qu’une requête doit prouver, par ses propres filtres, qu’elle porte sur ce qui vous appartient. C’est important, car la sécurité au niveau des lignes de Postgres *filtre* une liste au lieu de la refuser : une requête sans filtre de propriétaire renvoie moins de lignes plutôt qu’une erreur, ce qui a l’air correct à la relecture et ne l’est pas.

Les règles sont testées sur des lignes qui existent, car une requête qui ne renvoie aucune ligne satisfait n’importe quelle règle sans rien prouver.

## Sauvegardes \{#backups}

Cette base ne dispose pas de restauration à un instant donné. Prétendre le contraire serait facile, mais faux. Les sauvegardes sont faites à la main, vérifiées par restauration dans une base temporaire avec comparaison des nombres de lignes, puis conservées chez un autre fournisseur que la base active.

**Votre propre sauvegarde est [l’export](./export.md)**, et il est inclus dans toutes les offres, Free comprise, exactement pour cette raison. Un produit qui garde votre vie et vous fait payer pour en obtenir une copie est un produit qui tient un otage.

## Ce qui quitte aussi votre appareil \{#what-else-leaves-your-device}

Les photos vont là où votre propre compte Google les garde. Ce que vous envoyez à une fonction d’IA va au fournisseur que LifeWell utilise, et [les trois endroits qui le font](../concepts/privacy-and-security.md#what-goes-to-an-ai) sont énumérés avec ce que chacun envoie. Les mesures d’utilisation et les rapports d’erreur vont aux services nommés dans [Intégrations](../reference/integrations.md), et aucun ne transporte le contenu de votre dossier — un rapport d’erreur nomme l’écran et la panne, pas ce que vous y avez écrit.

Rien de votre dossier n’est vendu, et il n’y a aucun réseau publicitaire dans le produit.
