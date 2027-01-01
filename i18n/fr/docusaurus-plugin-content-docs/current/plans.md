---
title: "Offres : Free, Pro et Family"
description: "Ce que comprennent Free, Pro et Family, les places Family et les deux façons de payer. Pro coûte 9,99 $ par mois, Family 8,99 $ par place, en dollars US."
keywords: [offres LifeWell, prix LifeWell, offre gratuite, offre Pro, offre Family, places Family, Google Play Billing]
topics: [plans, account]
sidebar_position: 8
sidebar_label: "Offres"
---

# Offres

Trois offres. La page [`/plans`](https://lifewellapp.com/plans) de l’application en donne les valeurs actuelles, lues dans la même table que celle utilisée par le serveur pour appliquer les limites.

Les prix sont en dollars américains.

| | Free | Pro | Family |
|---|---|---|---|
| Par mois | 0 $ | **9,99 $** | **8,99 $ par place** |
| Par an | 0 $ | **99,90 $** | **89,90 $ par place** |
| Places | 1 | 1 | 3 au minimum, sans maximum |
| Personnes dans votre dossier | 50 | Sans limite | Sans limite |
| Entrées | Sans limite | Sans limite | Sans limite |
| Stockage | 5 Go | 50 Go | 200 Go, partagés entre les membres |
| Exporter une période choisie, jusqu’à 5 000 lignes par table | Oui | Oui | Oui |
| Liens de partage en lecture seule | Oui | Oui | Oui |
| Exports programmés | — | Oui | Oui |
| Demandes de consultation en attente de réponse | Jusqu’à 10 | Sans limite | Sans limite |
| Estimations alimentaires par IA, par mois | 50 | 1 000 | 1 500 par personne |
| Notes de l’IA sur vos mesures, par mois | 10 | 100 | 150 par personne |
| Dictées transformées en fiches, par mois | 20 | 200 | 300 par personne |
| Comment l’IA réfléchit | Spark, rapide et léger | Pulse, un raisonnement plus poussé | Surge, la réflexion la plus approfondie |
| Clés d’accès pour vos propres programmes | 5 | 25 | 25 |
| Requêtes d’autres applications, par jour | 5 000 | 50 000 | 50 000 |
| Adresses de webhook | 3 | 20 | 20 |
| Applications connectées, par exemple Claude ou ChatGPT | 3 | 10 | 10 |
| Flux de calendrier | 3 | 10 | 10 |

Family commence à trois places — 26,97 $ par mois pour trois. Vous choisissez leur nombre à l’achat, puis vous les attribuez. Pro donne lui aussi accès à Surge après trois mois consécutifs d’abonnement.

## Places Family \{#family-seats}

Une place change l’offre d’une personne, rien d’autre.

- **À qui l’attribuer.** À une personne déjà en relation avec vous sur LifeWell comme membre de votre famille, et que vous gardez dans votre [groupe Famille](./domains/people.md#connections-and-groups). Une place ne peut pas aller à une personne inconnue.
- **Elle ne partage rien.** Vous ne voyez ni le dossier, ni les entrées, ni les personnes, ni les fichiers de la personne qui occupe l’une de vos places, et elle ne voit pas les vôtres. Vous voyez seulement qu’elle occupe une place, et depuis quelle date.
- **Chacun peut y mettre fin**, à tout moment.
- **Si l’offre prend fin, toutes les places prennent fin avec elle.** Chaque dossier reste exactement comme il est ; ce qui dépasse les limites de Free passe en lecture seule jusqu’à ce que la personne choisisse une offre à elle.

## Comment sont fixées les limites de Free \{#how-the-free-tier-is-drawn}

Les offres ne se distinguent pas par la part du produit à laquelle elles donnent droit. Elles se distinguent par **ce que coûte chaque usage** :

- Une ligne dans une table ne coûte rien : Free est donc généreux, avec 50 personnes, des entrées illimitées et les liens de partage en lecture seule.
- Le stockage coûte de l’argent, mais pas à chaque usage : il est donc plus petit avec Free, pas absent.
- Une estimation par IA, une note sur vos mesures et une dictée coûtent de l’argent à chaque appui : leurs limites sont donc les plus serrées — et **votre propre clé les lève avec toutes les offres, y compris Free**. Quand votre clé n’est pas acceptée, LifeWell le dit et vous conduit à **Paramètres → IA** ; il n’utilise jamais une autre clé à sa place.
- Une tâche que nous lançons à heure fixe est un travail récurrent que personne n’a demandé à ce moment-là : les exports programmés font donc partie des offres payantes.

**L’export est compris dans toutes les offres**, et ce n’est pas un oubli. Un produit qui garde votre vie et vous fait payer pour la récupérer est un produit qui tient un otage.

## Deux façons de payer \{#two-ways-to-pay}

### Sur le web \{#on-the-web}

`/profile/premium` affiche les offres et les moyens de paiement. Les paiements par carte passent par Polar, qui encaisse en tant que revendeur et vous envoie les factures. LifeWell ne voit jamais votre numéro de carte. L’offre se renouvelle jusqu’à sa résiliation ; après résiliation, elle reste active jusqu’à la fin de la période payée. Là où cette option est proposée, vous pouvez aussi faire un virement et nous le signaler.

### Sur Android \{#on-android}

Sur Android, les achats passent par **Google Play Billing**, car Google exige que les biens numériques y soient vendus ainsi. L’application ne contient jamais de lien vers un paiement ailleurs, et le panneau Android n’affiche jamais un prix du web ni une comparaison entre les deux.

Lorsque l’abonnement est disponible dans l’application, Google Play gère l’achat dans votre devise. Votre offre LifeWell est liée à votre compte et vous pouvez gérer cet abonnement dans Google Play.

## Ce que les offres limitent réellement \{#what-a-plan-actually-gates}

Le serveur refuse. Une limite n’est pas un bouton masqué : si vous dépassez un plafond, c’est la base de données qui refuse l’écriture, et non l’interface qui s’abstient de la proposer. Une limite tient donc aussi quand la demande ne vient pas de l’application.

Les limites sont inscrites sur la ligne de chaque offre et peuvent donc changer sans nouvelle version. Les chiffres ci-dessus sont ceux que portent les offres aujourd’hui.

## Attributions et dates de fin \{#grants-and-end-dates}

Une offre accordée par un administrateur a sa propre date de fin, et la raison pour laquelle elle a été accordée l’accompagne. Une offre dont la date est déjà passée ne peut pas être accordée : elle serait invisible sur tous les écrans et ne signalerait aucune erreur.

Une [récompense de parrainage](./features/referrals.md) prolonge une offre payante au lieu de la remplacer.

## Modifier ou arrêter une offre \{#changing-or-stopping}

- **Web** — un abonnement par carte se renouvelle chaque mois ou chaque année jusqu’à sa résiliation ; après résiliation, vous gardez l’offre jusqu’à la fin de la période payée. Un virement bancaire paie une seule période et ne se renouvelle pas de lui-même : l’offre redescend à la date affichée, sauf si vous payez une nouvelle période.
- **Android** — l’abonnement se gère et se résilie dans Google Play, où se trouve la transaction. Si vous résiliez là-bas, l’offre reste active jusqu’à la fin de la période déjà payée. LifeWell n’a pas de bouton de résiliation à lui : c’est Google qui détient la transaction, et un bouton relié à rien est pire que pas de bouton.

Avec un abonnement par carte, `/profile/premium` réunit le reste sous **Votre abonnement** :

- **Passer au paiement annuel**, **Passer au paiement mensuel** et le nombre de places Family. Toute modification est facturée ou créditée pour le reste de la période en cours. Le nombre de places ne peut pas descendre au-dessous des places occupées : reprenez d’abord une place.
- **Arrêter le renouvellement**, et **Conserver mon offre** pour le réactiver avant la fin de la période.
- Pour passer de Family à Pro, arrêtez le renouvellement, puis appuyez sur **Passer à Pro** sur sa carte une fois l’offre Family terminée.
- **Moyen de paiement et factures**. C’est là qu’un abonnement en pause se reprend, et tout ce que contient votre dossier reste en place.

Rien ne change dans votre dossier quand une offre prend fin. Les limites de Free s’appliquent à ce que vous ajoutez ensuite ; ce qui est déjà enregistré reste, et [l’export](./your-data/export.md) est compris dans toutes les offres.
