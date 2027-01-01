---
title: "Le panneau d’administration : rôles, limites et journal"
description: Onze écrans, trois rôles, un journal d’audit où personne n’écrit directement, et de quoi changer limites et parrainage sans nouvelle version.
keywords: [administration LifeWell, panneau d’administration, administration de la plateforme, journal d’audit, modération, gestion des comptes]
topics: [admin]
sidebar_position: 9
sidebar_label: "Le panneau d’administration"
---

# Le panneau d’administration

`/admin`. Ce n’est pas une partie du produit que les membres utilisent. Elle est décrite ici parce qu’elle décide de choses qu’ils ressentent — les limites des offres, l’issue de la modération, et ce qu’une personne de l’administration peut voir ou non d’un compte.

## Les trois rôles \{#the-three-roles}

| Rôle | Accès |
|---|---|
| **Modérateur** | La file de modération, en lecture. Aucun autre écran du panneau |
| **Administrateur** | Tout ce qui suit |
| **Superadministrateur** | La même chose, et en plus le droit de nommer un administrateur ou de lui retirer ce rôle |

Lire la file de modération et y répondre sont **deux permissions distinctes, et c’est voulu**. Un modérateur peut lire la file, mais pas trancher. Ajouter un rôle et lui donner dans le même changement le pouvoir de masquer des publications, voilà comment un rôle que personne n’a examiné finit par décider de ce que les autres peuvent dire.

## Les onze écrans \{#the-ten-screens}

| Écran | Rôle |
|---|---|
| `/admin` | Vue d’ensemble |
| `/admin/users` | Lister les comptes, donner ou retirer un rôle, changer d’offre, suspendre, rétablir, supprimer, fixer des limites propres à un compte |
| `/admin/plans` | Créer, modifier ou retirer une offre ; traiter une déclaration de paiement ; accorder une offre jusqu’à une date, ou par un lien ; les places Family ; les moyens de paiement ; ce qui a été acheté par carte et sur un appareil |
| `/admin/moderation` | La file des signalements et la décision pour chacun ; les invitations envoyées par les membres ; la révocation d’un lien partagé |
| `/admin/verifications` | Les vérifications dans les registres professionnels, les cartes d’identité des membres, et celles que des personnes ont ajoutées pour quelqu’un d’autre |
| `/admin/inbox` | Les messages du formulaire Participer |
| `/admin/announcements` | Rédiger, publier et terminer des annonces, y compris des promotions pour d’autres produits |
| `/admin/content` | Le catalogue de bien-être et les types de suivi du système |
| `/admin/settings` | Les paramètres de la plateforme, le mode maintenance, les fonctions à activer ou non, les deux interrupteurs de paiement, les chiffres du parrainage, la durée d’attente d’une demande de consultation, l’adresse de contact |
| `/admin/releases` | La version que chacun doit installer, et pourquoi |
| `/admin/audit` | Le journal d’audit |

Chaque opération d’administration derrière ces écrans refuse un compte ordinaire, et c’est le serveur qui refuse, pas l’écran.

## Ce qu’un administrateur ne peut pas voir \{#what-an-administrator-cannot-see}

**Votre dossier.** La liste des comptes et le détail d’un compte ne renvoient que des colonnes autorisées, et aucune colonne de santé n’y figure. Administrer un compte, ce n’est jamais lire un journal.

Ce qu’un administrateur voit, c’est ce qui a été remis pour être examiné : une publication signalée, un reçu de paiement, les photos d’une carte d’identité. Chaque ouverture d’une carte ou d’un reçu est inscrite au journal d’audit. Un lien partagé n’y est connu que par les huit premiers caractères de son adresse : personne ne peut donc l’ouvrir depuis le panneau.

Deux autres angles morts, voulus eux aussi :

- **Le jeton d’un achat Google Play et le reçu brut** ne font pas partie des colonnes que le panneau peut lire. L’un est une clé active auprès de Google ; l’autre est le reçu entier, et aucun des deux ne répond à la question *quand cela prend-il fin ?*
- **Les parrainages ne peuvent pas du tout être listés.** La seule règle de lecture limite chaque personne à ses propres lignes : un administrateur ne peut donc pas les parcourir.

## Journal d’audit \{#the-audit-log}

`/admin/audit`. Les lignes y arrivent **uniquement** par les fonctions du serveur qui effectuent une action. Personne n’a de permission d’insertion, de modification ni de suppression — un journal que l’auteur d’une action peut écrire est un journal qu’il peut falsifier, et un journal qu’il peut effacer n’est pas un journal.

Deux conséquences à noter :

- Supprimer un compte inscrit **d’abord** la ligne d’audit, et la suppression est refusée si cette écriture échoue.
- Les lignes d’audit survivent au compte qu’elles décrivent. Elles nomment une action, pas l’élément du dossier sur lequel elle a porté.

## Ce que fait le panneau et que les membres ressentent \{#things-the-panel-does-that-a-member-feels}

- **Les limites des offres sont des lignes, pas du code.** Une limite peut changer sans nouvelle version, et une offre peut s’ajouter de même. Le panneau refuse d’enregistrer une offre payante moins avantageuse que Free, et cette vérification a lieu dans la base de données, dans la même transaction.
- **Une offre accordée porte une date de fin et un motif**, et une offre dont la date est déjà passée est refusée, car elle serait invisible sur chaque écran et ne signalerait aucune erreur.
- **Une décision de modération porte toujours un motif écrit.** Il est conservé avec le signalement et dans le journal d’audit.
- **Une vérification nomme le registre consulté**, et une demande qui n’en nomme aucun ne peut être que refusée.
- **Une dérogation sur un compte porte une note**, car personne n’ose retirer une dérogation que personne ne peut expliquer.

## Deux commandes qui font moins qu’il n’y paraît \{#two-controls-that-do-less-than-they-look-like}

Mieux vaut le dire ici que l’enfouir, car il est facile de leur prêter plus d’effet qu’elles n’en ont :

- **Une fonction désactivée ne bloque aucune écriture.** Son entrée de menu et son écran disparaissent. C’est de la présentation, jamais une protection.
- **Le mode maintenance est une politesse, pas une barrière.** Il change ce que le produit montre ; il ne ferme pas la base de données.

## La seule chose sans écran \{#the-one-thing-with-no-screen}

Annuler un parrainage est une fonction du serveur sans interface : cela se fait donc directement dans la base de données. Elle refuse sans motif — personne n’ose revenir sur une annulation que personne ne peut expliquer.
