---
title: "Supprimer votre dossier LifeWell ou un domaine"
description: "Supprimez tout votre compte, ou un seul des sept domaines. Ce que chaque suppression retire, ce qu’elle garde volontairement et ce qu’elle n’atteint pas."
keywords: [supprimer compte LifeWell, supprimer mes données, suppression RGPD, suppression du compte]
topics: [your-data, privacy]
sidebar_position: 2
sidebar_label: "Supprimer votre dossier"
---

# Supprimer votre dossier

`/settings` → **Vos données**. L’export y figure au-dessus de la suppression, dans cet ordre, et c’est voulu.

## Supprimer votre compte \{#delete-your-account}

Tout le dossier, et le compte qui le porte.

Le parcours est le suivant : **Vos données** → **Exporter une copie** → **Supprimer le compte** → saisir `DELETE` pour confirmer → déconnexion immédiate, dossier supprimé. Un e-mail envoyé à votre adresse indique que le compte est supprimé.

Si vous payez une offre, elle prend fin avec le compte, et plus rien n’est débité. Une offre Family prend fin pour toutes les personnes qui ont une place.

Il n’y a pas d’archive récupérable dans le compte actif. Des sauvegardes manuelles chiffrées peuvent garder des données antérieures jusqu’à leur remplacement, comme l’explique la page de confidentialité. L’application transmet la demande au service de suppression avec votre session connectée ; elle ne vous demande pas de saisir un identifiant de compte. Si vous ne pouvez pas vous connecter, la page publique [`/delete-account`](https://lifewellapp.com/delete-account) explique comment demander de l’aide.

## Supprimer un domaine \{#delete-one-area}

Retirez tout ce qui se trouve dans Santé, ou dans Souvenirs, et gardez le reste. C’est dans `/settings` → **Vos données** → *Supprimer un seul domaine* → **Choisir**.

- Tout se fait en **une seule transaction**. Toutes les tables sont modifiées ensemble, ou aucune ne l’est : un domaine à moitié supprimé, sans trace de l’endroit où la suppression s’est arrêtée, serait pire que l’un ou l’autre résultat.
- L’application **vous dit combien d’entrées sont parties** : un seul nombre, pour tout ce qui a été supprimé.
- Une ligne s’inscrit dans le journal de votre compte, sous *Domaines que vous avez supprimés* : la suppression reste ainsi une chose qui a eu lieu, et non une absence que vous remarquez plus tard.
- Vous devez **saisir les mots** que la fenêtre vous montre — `DELETE HEALTH`, `DELETE MEMORIES` — et le serveur les vérifie, tout comme la fenêtre. Une confirmation qui n’existe que dans l’interface est une politesse ; celle-ci est une vraie barrière.

### Ce que chaque domaine emporte \{#what-each-area-takes-with-it}

| Domaine | Ce qui disparaît |
|---|---|
| **Famille et travail** | Les personnes de votre dossier et vos arbres, vos messages, vos publications et vos réponses, vos demandes de sang, votre annonce de don et votre annonce professionnelle, et l’historique de localisation que contient votre compte |
| **Souvenirs** | Votre bibliothèque, vos souvenirs et les pages de carnet, les notes et leurs dossiers. Les fichiers restent dans votre Drive |
| **Quotidien** | Le calendrier et les rendez-vous |
| **Partage** | Tous les liens, toutes les réponses, toutes les relations, et les commentaires sur ce qui était partagé |
| **Santé** | Les suivis, les médicaments et les doses, les maladies et les épisodes, les repas et les listes de courses, et l’exercice |
| **Esprit** | Le journal, l’humeur, le sommeil et l’énergie, les séances guidées que vous avez gardées, et les pauses au bureau |
| **Étapes de la vie** | Les jours du cycle et la température basale, ainsi que les notes, la croissance et les premières fois de chaque enfant |

Un enregistrement fait avec **Dicter** disparaît avec chacun des domaines où il a créé des fiches, le son et le texte ensemble.

### Une suppression en cascade à connaître \{#one-cascade-worth-knowing-about}

Supprimer **Famille et travail** retire aussi les étiquettes des photos qui disent qui s’y trouve, car une étiquette désigne une personne qui n’existera plus. Les photos restent. Ces lignes font partie du nombre qui vous est indiqué, au lieu de disparaître d’un domaine que vous n’avez pas choisi.

### Famille et travail, et Partage, se suppriment séparément \{#people-and-sharing-are-deleted-separately}

Supprimer **Famille et travail** ne touche pas à ce que vous partagez. Supprimer **Partage** révoque tous les liens, met fin à toutes les relations et supprime toutes les réponses qui vous attendent ; les personnes de votre dossier restent exactement où elles sont. Vider une liste de contacts ne devrait jamais mettre fin en silence à ce que votre médecin peut lire. Voir [Partage](../domains/sharing.md).

### Ce que la suppression d’un domaine garde volontairement \{#what-deleting-an-area-deliberately-keeps}

| Conservé | Pourquoi |
|---|---|
| Notifications | Une trace d’envoi concerne tous les domaines. Supprimer Santé ne doit pas effacer en silence un avis de partage |
| Votre clé de fournisseur d’IA | Elle appartient au compte, pas au contenu d’un domaine |
| Votre connexion Google Drive | Un accès actif et un lien avec un service externe. Le couper est une action à part, dans les paramètres |
| L’offre que vous payez | Elle tient au compte, par carte ou par Google Play. L’effacer vous ferait perdre un droit que vous avez payé |
| Mesure de l’usage de l’IA | Elle tient au compte, et c’est à partir d’elle qu’une limite se compte |
| Un enregistrement de Dicter qui n’a donné aucune fiche | Il n’appartient à aucun domaine. Il reste jusqu’à ce que vous le supprimiez, sous *Vos enregistrements*, sur la page Dicter, à l’adresse `/voice` |
| La conversation elle-même | Elle appartient à toutes les personnes qui y participent. Vos messages partent avec **Famille et travail**, et elle reste pour celles qui y sont encore |

## Masquer n’est pas supprimer \{#hiding-is-not-deleting}

[Désactiver un domaine](../domains/overview.md#switching-an-area-off) garde toutes ses lignes. Supprimer un domaine n’en garde aucune. C’est exactement pour cela que ces deux commandes se trouvent à deux endroits différents.

## Ce que la suppression n’atteint pas \{#what-deletion-does-not-reach}

- **Les fichiers de votre propre Google Drive.** LifeWell en conserve une référence ; supprimer le dossier retire cette référence. Les fichiers restent dans votre Drive, où il vous appartient de les supprimer. Voir [Où se trouve votre dossier](./where-it-lives.md).
- **Ce que quelqu’un a déjà vu.** Une page déjà ouverte reste ouverte, et une capture d’écran est une capture d’écran. Les messages et les publications que vous avez écrits, eux, disparaissent.
- **Les sauvegardes chiffrées, jusqu’à leur remplacement.** Ce sont des copies intégrales, qui ne peuvent pas être modifiées dossier par dossier.
- **Les lignes d’audit administratif concernant votre compte.** Si l’auteur d’une action pouvait effacer sa trace, ce ne serait plus un journal. Ces lignes subsistent après le compte et décrivent une action, pas le contenu de votre dossier.
