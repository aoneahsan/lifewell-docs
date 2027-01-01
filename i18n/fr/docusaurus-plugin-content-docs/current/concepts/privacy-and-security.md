---
title: Confidentialité et sécurité
description: "Ce qui quitte votre appareil ou non : connexion Google sans mot de passe, règles par ligne, statistiques filtrées, et ce que LifeWell ne prétend pas."
keywords: [confidentialité LifeWell, confidentialité des données de santé, sécurité au niveau des lignes, filtrage des statistiques, sécurité des données, autorisation Contacts, places Family]
topics: [concepts, privacy]
sidebar_position: 3
---

# Confidentialité et sécurité

Voici la version honnête, y compris les passages moins flatteurs que sur une page de présentation.

## Connexion \{#sign-in}

Google uniquement. Il n’y a aucun champ de mot de passe : **nous n’en voyons ni n’en conservons aucun**, puisqu’il n’y en a pas à conserver.

La session se trouve dans le stockage du navigateur sur le web, et dans l’espace sécurisé de la plateforme sur Android. Se déconnecter ne change rien en dehors de cet appareil. **Paramètres → Sécurité** propose **Déconnecter tous les autres appareils**. Un appareil que vous déconnectez ainsi perd l’accès dans l’heure, dès que sa session en cours expire.

Deux autres protections sont désactivées tant que vous ne les activez pas dans **Paramètres → Sécurité** :

- **[Connexion en deux étapes](../developers/two-step-sign-in.md)** : après Google, un code à six chiffres fourni par une application sur votre téléphone est demandé. Une personne qui accède à votre compte Google ne peut donc toujours pas ouvrir votre dossier.
- **Verrouillage de l’application** : un code de quatre à six chiffres est demandé chaque fois que LifeWell s’ouvre sur cet appareil. Ce code est conservé sur l’appareil et ne nous est jamais envoyé. Il n’arrête pas une personne qui peut aussi se connecter à votre compte Google sur cet appareil.

## Ce qui empêche un autre compte de lire votre dossier \{#what-stops-another-account-reading-your-record}

La sécurité au niveau des lignes est active sur chaque table, et chaque lecture faite par l’application s’exécute **sous votre identité**. Il n’y a aucune clé d’administration dans le navigateur.

Trois points méritent d’être dits, car c’est là que les choses tournent mal d’habitude :

- **Une liste est filtrée, pas refusée.** La sécurité au niveau des lignes de Postgres renvoie moins de lignes plutôt qu’une erreur : une requête sans filtre de propriétaire a donc l’air de fonctionner. Chaque lecture de liste filtre sur la colonne que la règle examine.
- **Les règles sont prouvées sur des lignes existantes.** Une requête qui ne renvoie aucune ligne satisfait n’importe quelle règle sans rien prouver : les règles sont donc testées sur des lignes qui existent, par un compte qui n’est pas administrateur.
- **Chaque liste a un plafond.** La lecture d’une liste renvoie vingt lignes par défaut et cinquante au plus, une limite imposée par la base de données.

## Ce que nous recueillons sur votre utilisation \{#what-we-collect-about-how-you-use-it}

Quatre services, chacun désactivé si sa clé manque :

| Service | Rôle |
|---|---|
| Google Analytics 4 | Pages consultées |
| Amplitude | Actions effectuées |
| Microsoft Clarity | Enregistrement des visites de certaines pages publiques quand votre compte n’est pas ouvert, pour voir où une interface échoue |
| Sentry | Erreurs |

**Aucun d’eux ne transporte le contenu de votre dossier.** C’est une liste d’autorisations qui l’impose, et non une habitude : une propriété de mesure ne passe que si le registre la déclare pour cet événement *et* si sa valeur satisfait un contrôle de type. Une chaîne doit être un identifiant court : une phrase, une adresse e-mail ou le texte d’une note ne peuvent donc pas passer. Un nombre doit être un petit entier positif ou nul : une mesure ne peut donc pas passer pour un décompte.

Les filtres sont testés en y faisant passer de vrais identifiants, et le test échoue si un seul survit. Un filtre vérifié à la seule lecture est un filtre qui se dégrade en silence.

Microsoft Clarity n’est pas chargé dans votre dossier et ne reçoit aucun identifiant de compte LifeWell. Les trois autres portent un identifiant d’appareil aléatoire et, une fois votre compte ouvert, votre identifiant de compte : ils ne sont donc pas anonymes, et cette page ne dira pas qu’ils le sont.

La [politique de confidentialité](https://lifewellapp.com/privacy) nomme chaque service qui peut traiter quelque chose qui vous appartient, avec ce que chacun peut voir.

## Ce qui va à une IA \{#what-goes-to-an-ai}

LifeWell utilise l’IA à trois endroits et nulle part ailleurs :

- **Alimentation.** Si aucune des deux tables alimentaires ne reconnaît ce que vous avez écrit, les mots saisis pour ce seul aliment sont envoyés, et rien d’autre. **Paramètres → IA** a un interrupteur pour cela.
- **Une note sur vos mesures de tension ou de poids.** Elle ne se fait jamais toute seule. Quand vous appuyez sur son bouton, les mesures des 30 derniers jours de cette page sont envoyées, chacune avec sa valeur et le nombre de jours écoulés, sans date ni heure.
- **Dicter.** Une fois que vous avez appuyé sur Envoyer, un serveur transcrit l’enregistrement, et les transcriptions vont au fournisseur d’IA avec les noms de vos médicaments et de vos maladies en cours, et ceux de vos bébés, pour qu’il sache de quoi ou de qui vous parlez. Il propose les fiches, et vous lisez chacune d’elles avant que quoi que ce soit ne soit enregistré. Pendant que vous parlez, le service vocal de votre navigateur peut traiter votre voix sur les serveurs de son fournisseur.

Ce que vous écrivez dans votre journal et sur vos symptômes ne lui est jamais envoyé — seulement ce que vous choisissez de dire avec Dicter.

LifeWell se réserve le droit d’utiliser le contenu des comptes gratuits pour améliorer et entraîner les fonctions qu’il construit. Le contenu d’une offre payante n’est pas utilisé ainsi sans votre accord explicite. C’est un droit réservé, pas quelque chose qui se fait aujourd’hui, et nous vous préviendrons avant de commencer. Les [conditions d’utilisation](https://lifewellapp.com/terms) disent la même chose.

## Autorisations \{#permissions}

[`/permissions`](https://lifewellapp.com/permissions) présente chaque autorisation que l’application déclare et ce à quoi elle sert. La liste est courte, et elle est vérifiée par rapport au manifeste Android fusionné, et non à nos intentions — les modules tiers ajoutent des autorisations, et c’est par un manifeste que personne ne contrôle qu’une application finit par demander quelque chose que personne n’a choisi.

Rien ne demande l’accès aux SMS ni au journal d’appels, et une photo existante passe par le sélecteur de photos d’Android : il n’y a donc aucune demande d’accès à votre photothèque. Le tableau complet se trouve dans [Android](../platforms/android.md#permissions).

### Contacts

Demandée seulement quand vous appuyez sur **Contacts** à côté d’un numéro de téléphone. Android réunit la lecture et la modification des contacts en une seule autorisation : les deux sont donc déclarées. LifeWell ne lit que le contact que vous choisissez — son nom et ses numéros — et ne garde que le numéro que vous retenez. Il n’ajoute, ne modifie et ne supprime jamais un contact, et votre carnet d’adresses n’est jamais envoyé, parcouru ni conservé. Si vous refusez, vous saisissez le numéro vous-même.

### Position \{#location}

Demandée à deux endroits, toujours approximative. Sur la page des professionnels, votre position est lue quand vous appuyez sur *Utiliser ma position*, pour classer par distance, et elle n’est jamais conservée. L’enregistrement de la position dans l’application Android est une chose à part, qui reste désactivée tant que vous ne l’activez pas : Android demande d’abord l’accès à la position approximative, puis l’autorisation de continuer à enregistrer pendant que LifeWell est fermé. Voir [Cartes et lieux](../features/maps.md#location-history).

## Votre propre carte d’identité \{#your-own-identity-card}

En ajouter une est votre choix, et rien dans LifeWell n’en a besoin. Ses deux photos sont conservées par LifeWell et non dans votre Google Drive, car l’administrateur qui les contrôle doit pouvoir les ouvrir, et chaque ouverture est inscrite dans un journal. Une fois la carte contrôlée par une personne, les deux photos sont supprimées — aussitôt si elle est vérifiée, 30 jours plus tard si elle n’est pas acceptée, pour vous laisser le temps d’en envoyer de nouvelles. Une sauvegarde manuelle chiffrée plus ancienne peut en garder une copie jusqu’à son remplacement. Le numéro reste jusqu’à ce que vous retiriez la carte dans **Paramètres → Compte** ou supprimiez votre compte.

## La photo de la carte d’identité de quelqu’un d’autre \{#a-picture-of-somebody-elses-identity-card}

Une photo recto verso que vous ajoutez à une personne de votre propre dossier est conservée par LifeWell, sous forme chiffrée, et non dans votre Google Drive, pour la même raison. Seuls les administrateurs de LifeWell peuvent l’ouvrir, et chaque ouverture est inscrite dans un journal. Vous voyez qu’elle est conservée, sa taille et sa date, mais pas la photo ; la personne à qui elle appartient, vos relations et les liens partagés ne la voient jamais. La retirer, supprimer cette personne ou supprimer votre compte l’efface du stockage actif ; les sauvegardes manuelles chiffrées gardent leur copie antérieure jusqu’à leur remplacement. Détails : [Personnes](../domains/people.md#identity-card-pictures) et [Suppression](../your-data/delete.md).

## Les places Family ne partagent rien \{#family-seats-share-nothing}

Une place dans l’offre Family de quelqu’un change votre offre, et rien d’autre. La personne qui paie ne peut voir ni votre dossier, ni vos entrées, ni les personnes que vous y avez ajoutées, ni vos fichiers, et vous ne pouvez pas voir les siens ; elle voit seulement que vous occupez une place et la date à laquelle vous l’avez prise. Voir [Places Family](../plans.md#family-seats).

## Ce que LifeWell ne prétend pas \{#what-lifewell-does-not-claim}

- **Pas de chiffrement de bout en bout.** Votre dossier est chiffré en transit et au repos par le fournisseur de la base de données, et cette base peut le lire. Dire le contraire serait faux.
- **Ce n’est pas un dispositif médical**, et rien dans l’application ne constitue un diagnostic.
- **Aucun réseau publicitaire.** Rien à votre sujet n’est vendu, et il n’y a aucun code publicitaire tiers dans le produit.
- **Aucune restauration à un instant donné.** Les sauvegardes sont faites à la main et vérifiées par restauration. Votre propre copie est [l’export](../your-data/export.md), et c’est pourquoi il est inclus dans toutes les offres.

## Exporter ou supprimer \{#getting-it-out-or-getting-rid-of-it}

[Exporter une copie](../your-data/export.md) · [Supprimer votre dossier](../your-data/delete.md) · [Où se trouve votre dossier](../your-data/where-it-lives.md).

Les pages juridiques sont [`/privacy`](https://lifewellapp.com/privacy) et [`/terms`](https://lifewellapp.com/terms). Elles sont écrites pour être lues, pas pour être endurées.
