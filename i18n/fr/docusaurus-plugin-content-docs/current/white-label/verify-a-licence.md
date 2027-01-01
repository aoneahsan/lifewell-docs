---
title: "Vérifier une licence LifeWell en marque blanche"
description: "Vérifiez qu’une version de LifeWell a une licence, par sa clé ou par le fichier de son site. C’est notre service de licences qui répond, jamais la version."
keywords: [vérifier une licence LifeWell, vérifier une licence en marque blanche, fichier de licence]
topics: [white-label]
sidebar_position: 5
last_update:
  date: 2026-12-26
  author: L’équipe LifeWell
sidebar_label: "Vérifier une licence"
---

# Vérifier une licence

Chaque version de LifeWell sous licence porte une clé de licence et publie un fichier à `/.well-known/lifewell-white-label-license.json` sur son propre site. L’une comme l’autre se vérifient sur [la page de vérification](https://lifewellapp.com/verify-license). La réponse vient de notre service de licences, jamais de la version vérifiée.

## Par la clé \{#by-key}

| Réponse | Signification |
|---|---|
| Active | La licence est valide. La page indique à qui elle a été délivrée, ses sites, ses plateformes et ses dates. |
| En cours de mise en place | Payée ; la version n’est pas encore en ligne. |
| Révoquée | Une version qui utilise cette clé n’a pas de licence. |
| Aucune licence pour cette clé | Comparez-la avec le certificat. |
| Ce n’est pas une clé LifeWell | Les clés commencent par `LIFEWELL-`. |

## Par le site web \{#by-website}

| Réponse | Signification |
|---|---|
| Sous licence | Le fichier de licence du site nomme une licence active qui couvre ce site. |
| Ne couvre pas ce site | Le fichier nomme une licence pour un autre site. |
| Ne nomme aucune licence valide | Une version qui publie ce fichier n’a pas de licence. |
| Aucun fichier de licence | Le site ne publie pas de fichier de licence LifeWell. |
| Site inaccessible pour le moment | Réessayez dans quelques minutes. |

Si le service de licences lui-même ne répond pas, cela ne dit rien de la licence. Réessayez dans un instant.

Une vérification n’affiche que des champs publics. Ni adresse e-mail ni prix ne s’affichent jamais.

## Dans une version sous licence \{#inside-a-licensed-copy}

Une version sous licence vérifie sa propre clé une fois à son démarrage, puis de nouveau quand elle est rouverte. Si la licence est révoquée ou ne couvre pas le site, la version indique que la licence n’est pas active. Rien de ce que les personnes ont noté n’est supprimé, et une panne de notre côté n’empêche jamais une version de fonctionner.
