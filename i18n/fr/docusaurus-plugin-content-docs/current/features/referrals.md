---
title: Le programme de parrainage
description: "Invitez quelqu’un : une inscription confirmée rapporte des points, une distinction et, passé un seuil, un mois d’offre payante. Chaque nombre est réglable."
keywords: [parrainage LifeWell, inviter un proche, récompenses de parrainage, mois offert]
topics: [features, plans]
sidebar_position: 8
---

# Le programme de parrainage

Vous recevez un lien. Quelqu’un l’ouvre et crée un compte. Quand son inscription est **confirmée**, vous gagnez des points et une distinction, et au-delà d’un seuil, un mois d’offre payante.

## Ce que signifie « confirmée » \{#what-confirmed-means}

« Confirmée » désigne un fait, pas un clic : le compte invité doit être nouveau **et** avoir une adresse e-mail vérifiée. C’est le serveur qui en décide, au moment où les deux conditions sont remplies. Un lien ouvert par quelqu’un qui a déjà un compte ne compte pas.

Cette exigence est volontaire, car la confirmation donne accès à une offre payante. Récompenser un clic reviendrait à payer pour l’ouverture d’un lien.

## Règles appliquées par la base de données \{#the-rules-the-database-enforces}

- **Un compte ne peut être parrainé qu’une seule fois.**
- **Vous ne pouvez pas vous parrainer vous-même.** Le formulaire l’indique ; la base de données l’impose.
- **Aucune étape de l’attribution ne peut être appelée depuis un navigateur.** Un « confirmez-moi » que le navigateur pourrait appeler serait aussi un « payez-moi ».

## Ce que vous voyez des personnes invitées \{#what-you-can-see-about-the-people-you-invited}

Le nombre seulement. Jamais un nom.

Les personnes invitées ne sont jamais énumérées à celle qui les a invitées. Cette promesse tient aux droits d’accès sur les colonnes, et non à un écran qui choisirait de ne pas les afficher : la requête que vous avez le droit de lancer ne renvoie même pas l’identifiant.

## Un mois qui s’ajoute au lieu de remplacer \{#a-month-that-extends-rather-than-replaces}

Si vous disposez déjà d’une offre payante lorsque la récompense arrive, le mois est ajouté à la fin de votre période. Il ne remplace pas ce que vous avez payé.

Les mois d’offre gagnés par parrainage ont une limite, commune à tout le monde, sur chaque période de 30 jours. Au-delà, vous recevez quand même les points et la distinction, et le mois d’offre attend que la limite laisse de nouveau de la place.

## Liens d’accès gratuit \{#free-plan-links}

Une seconde récompense tient compte des personnes qui restent. Un parrainage *compte* quand la personne que vous avez invitée s’abonne, ou quand elle utilise LifeWell un nombre suffisant de jours peu après son inscription, en enregistrant quelque chose chacun de ces jours, et a quelques relations. Chaque fois qu’un certain nombre de parrainages comptés est atteint, vous gagnez des liens à offrir. Chaque lien donne à une personne une offre payante pour un certain temps, sert une fois et reste ouvert un an. Si elle a déjà une offre payante, celle-ci est prolongée, jamais remplacée.

## Chaque chiffre est un réglage d’administration \{#every-number-is-an-admin-setting}

Les points par inscription confirmée, la distinction, le seuil, le nombre de mois, l’offre concernée, la limite sur chaque période de 30 jours, ce qu’il faut pour qu’un parrainage compte et ce qu’il rapporte sont tous des réglages de la plateforme, et non des constantes du code. Ils peuvent changer sans nouvelle version, et la phrase que vous lisez est établie à partir de leurs valeurs du moment.

Les seuils et plafonds exacts ne sont visibles que depuis un compte connecté. Ce sont précisément les chiffres qu’une personne cherchant à détourner le programme voudrait connaître.

## Où se trouve votre lien \{#where-it-stands-today}

Il se trouve dans **Distinctions**, sous **Inviter quelqu’un**. Toute personne qui ouvre ce lien et crée un compte est comptée une fois son adresse e-mail confirmée. On ne montre jamais qui s’est inscrit, seulement le nombre.

Si la page indique *Les invitations sont désactivées pour le moment*, vos parrainages précédents ne sont pas touchés et la distinction obtenue reste acquise.

Les personnes que vous avez invitées et ce que cela vous a rapporté figurent dans [l’export](../reference/export-format.md) sous **Personnes invitées** et **Récompenses de vos invitations**.
