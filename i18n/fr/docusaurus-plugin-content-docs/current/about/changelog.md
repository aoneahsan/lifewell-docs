---
title: "Historique des versions : LifeWell 3.0 et la suite"
description: "LifeWell 3.0 (3.22.0) est une reconstruction complète. Ce qu’elle a apporté, ce que chaque version a ajouté depuis, et ce qui a été retiré."
keywords: [lifewell 3.0, lifewell 3.22.0, lifewell 3.32.0, historique des versions, notes de version, nouveautés]
topics: [about, changelog]
sidebar_position: 2
sidebar_label: "Historique des versions"
---

# Historique des versions

Une reconstruction complète de l’application 2.x. Le même produit, réécrit, sur une autre infrastructure.

:::warning[La version 3.22.0 remet votre dossier à zéro]
**IMPORTANT : LifeWell 3.0 repart de zéro. Les données saisies dans les versions précédentes ne sont pas reprises — cette version utilise un nouveau système de comptes et vos anciennes entrées ne sont pas transférées.**

L’infrastructure a été remplacée **sans possibilité de transfert**. Le dossier tenu par la version 2.x n’est pas repris. C’est une décision délibérée, prise alors que l’application n’avait pas d’utilisateurs réels. Nous la disons clairement parce que, vues de l’intérieur, une remise à zéro voulue et une panne catastrophique se ressemblent en tout point.

Si vous utilisez encore la version 2 sur Android, sa page d’export peut vous donner un PDF ou un CSV de vos données de santé avant la mise à jour.
:::

Ce qu’elle apporte :

- Une reconstruction complète : plus rapide, plus légère, et organisée autour des personnes et des moments de votre vie — la famille, les souvenirs et le quotidien, avec la santé, l’esprit et les étapes de la vie autour.
- Vos photos et vos fichiers vont dans votre propre Google Drive. LifeWell garde une référence au fichier, pas le fichier lui-même.
- Vous vous connectez avec Google sur tous vos appareils.

La suite de cette page développe ces points.

## Janvier 2027 \{#january-2027}

Deux personnes peuvent faire davantage ensemble, et la recherche trouve davantage. Le web a déjà tout cela. Android le recevra avec la 3.32.0.

- **Ce que quelqu’un partage avec vous s’ouvre chez vous.** Chaque partie a sa propre page, présentée comme chez cette personne. Vous pouvez y laisser un commentaire, ou ajouter une entrée là où elle le permet. Voir [Un niveau pour une personne en relation avec vous](../domains/sharing.md#a-level-for-a-connected-person).
- **Une invitation arrive à la bonne personne.** Quelqu’un qui n’a pas de compte reçoit un seul e-mail, avec le mot que vous avez écrit, et votre demande l’attend jusqu’à son arrivée. Une invitation restée sans réponse prend fin au bout de 30 jours. Voir [Quand quelqu’un vous invite](../domains/people.md#when-somebody-invites-you).
- **Les professionnels rédigent leur propre annonce** : qui ils sont, quand ils sont disponibles et, s’ils le demandent, une vérification de leur numéro d’inscription. Voir [Votre propre annonce](../features/professionals.md#a-listing-of-your-own).
- **Un message indique quand il a été lu.** Chacun de vous peut désactiver cette indication, et alors aucun des deux ne la voit. Voir [Conversations](../features/community-and-chats.md#chats).
- **Vous pouvez supprimer ce que vous avez écrit dans un groupe**, y compris les publications sans votre nom. Voir [Communauté](../features/community-and-chats.md#community).
- **Vos notifications en disent plus** : une réponse à votre question, une connexion sur un nouvel appareil, un enregistrement qui est prêt. Voir [Vos notifications](../features/reminders.md#your-notifications).
- **La recherche trouve un mot sous ses autres formes**, en russe, en arabe et en hindi aussi, et un accent oublié n’y change rien. Voir [Rechercher](../features/search.md).
- **Un navigateur que vous avez demandé à LifeWell de mémoriser le reste 30 jours.** L’application Android n’a pas cette case : un code à chaque connexion, et votre session reste ouverte. Voir [Connexion en deux étapes](../developers/two-step-sign-in.md).
- **La barre en bas de l’écran du téléphone se replie**, et reste comme vous l’avez laissée.
- **Le cœur est devenu un rouge-gorge**, dans l’application, sur ce site et sur votre téléphone.

## Décembre 2026 : 3.32.0 \{#december-2026-3320}

Dix langues, et des portes que vous ouvrez vous-même. Le web a déjà tout cela. Android le recevra avec la version qui porte ce numéro.

- **LifeWell se lit en dix langues.** L’arabe et l’ourdou se lisent de droite à gauche, et les e-mails arrivent eux aussi dans votre langue. Voir [Langues et unités](../concepts/language-and-units.md).
- **Speak.** Vous dites ce qui s’est passé, LifeWell écrit ce qu’il a compris, et rien n’entre dans votre dossier tant que vous ne l’avez pas lu.
- **La connexion en deux étapes, si vous la voulez** : un code de votre téléphone après Google, et dix codes de récupération pour le jour où le téléphone n’est plus là. Voir [Connexion en deux étapes](../developers/two-step-sign-in.md).
- **Dans Paramètres, il y a une place pour les autres applications** : une clé pour un script, une connexion pour un assistant IA, des messages vers votre propre serveur, une adresse de calendrier. Chacune peut faire ce que vous avez permis et rien d’autre, et vous pouvez y mettre fin. Voir [Développeurs](../developers/index.md).
- **Pro et Family peuvent se payer par carte**, chaque mois ou chaque année. Voir [Offres](../plans.md).
- **Une courte visite sur les pages qui en ont besoin**, et une page qui montre comment LifeWell fonctionne du début à la fin. Voir [La visite guidée et le parcours de découverte](../getting-started/tours-and-walkthrough.md).

Sur Android, cette version apporte aussi :

- **Des entrées sans connexion.** L’eau, l’humeur et les pas que vous notez sans connexion restent sur votre téléphone et partent quand la connexion revient. Voir [Hors connexion et synchronisation](../concepts/offline-and-sync.md).
- **Un historique de localisation, si vous choisissez d’en enregistrer un.** Il est approximatif et fonctionne en arrière-plan : une notification reste visible, les positions sont arrondies à environ 100 mètres et gardées jusqu’à 90 jours, et elles n’arrivent dans votre compte que si vous y gardez une copie. Voir [Historique de localisation](../features/maps.md#location-history).

## 29 octobre 2026 \{#29-october-2026}

- **La page d’accueil s’affiche plus vite sur un téléphone.** Ses styles voyagent maintenant dans la page : le premier écran n’attend donc plus un fichier séparé, et la plus longue pause au démarrage est plus courte.
- **Le lien vers le profil dit de quel profil il s’agit.** Les lecteurs d’écran annoncent maintenant *« Votre profil »* avec vos initiales, et chaque lien qui ouvre un nouvel onglet le dit.
- **Une politique de sécurité du navigateur s’applique à chaque page.** Elle énumère les services dont LifeWell peut charger des scripts ou des cadres, et ceux avec lesquels il peut échanger ; le navigateur refuse tout le reste.
- **Les pages privées ne sont jamais proposées aux moteurs de recherche comme page d’accueil.** Une adresse à l’intérieur de l’application demande maintenant aux moteurs de recherche de ne pas la répertorier.
- **Une étape qui n’existe pas est retirée de l’adresse.** Ouvrir *Comment fonctionne LifeWell* à une étape qui n’est pas l’une des six mène à la première et retire le numéro en trop.

## 27 et 28 octobre 2026 \{#27-and-28-october-2026}

- **Les photos de carte d’identité sont gardées, et supprimées.** Ajouter le recto et le verso de la carte d’une personne enregistre maintenant les deux photos, et retirer la carte les supprime. Voir [Photos d’une carte d’identité](../domains/people.md#identity-card-pictures).
- **Une place Family envoie son message.** Quand vous donnez une place à une relation familiale, ou que vous la reprenez, un message arrive maintenant dans sa boîte de réception.
- **Un nom trop long est signalé.** Un nom peut compter jusqu’à 60 caractères ; au-delà, l’application dit maintenant *« Ce nom dépasse 60 caractères. Un prénom ou Ammi suffit. »*
- **La page des autorisations nomme trois groupes de plus**, qu’Android accorde à l’installation de l’application : un compteur sur l’icône de l’application, la réception des notifications et les achats Google Play. Voir [`/permissions`](https://lifewellapp.com/permissions).
- **Une nouvelle icône.** L’icône, l’onglet du navigateur et l’écran de lancement Android portent maintenant le symbole de l’en-tête de l’application. L’application Android l’affiche à partir de sa prochaine mise à jour sur Google Play.

## Octobre 2026 : 3.23 à 3.25 \{#october-2026-323-to-325}

La version 3.25.0 est arrivée sur Google Play et sur le web en octobre. L’application web se met à jour automatiquement ; l’application Android reçoit les mêmes changements par une mise à jour à distance.

- **Les personnes d’abord.** La page d’accueil dit maintenant *« Les personnes et les moments de votre vie, au même endroit. »* Les menus commencent par vous, la famille et le travail, et les souvenirs ; sur un téléphone, la barre du bas indique Aujourd’hui, Personnes, Speak, Souvenirs et Plus. Voir [Personnes](../domains/people.md).
- **Une visite guidée sur les pages qui comptent.** Un bouton de visite se trouve dans l’en-tête, et chacune de ces pages affiche une indication une seule fois. Vous pouvez passer la visite, la fermer ou aller directement à une étape, sur téléphone comme sur ordinateur. [`/how-lifewell-works`](https://lifewellapp.com/how-lifewell-works) parcourt toute l’application avec de vrais écrans. Voir [La visite guidée et le parcours de découverte](../getting-started/tours-and-walkthrough.md).
- **Tâches en cours.** Les exports et les enregistrements que Speak est en train de lire figurent sur `/jobs`, avec une notification quand un export est prêt. Voir [Tâches en cours](../your-data/export.md#jobs).
- **Un premier affichage plus rapide.** Les pages publiques arrivent maintenant déjà dessinées, avant l’exécution du moindre script.
- **Partager un rendez-vous dans une conversation.** *Partager une partie de mon dossier* envoie un lien vers un rendez-vous à venir, jamais une copie de votre dossier. Voir [Partager un rendez-vous dans une conversation](../features/community-and-chats.md#sharing-an-appointment-in-a-chat).
- **La page des autorisations nomme le microphone.** Sur le web, le navigateur demande le microphone uniquement pendant que vous enregistrez dans Dicter. Voir [`/permissions`](https://lifewellapp.com/permissions).
- **Avec Pro et Family, l’IA continue quand le crédit gratuit est en pause.** Le crédit d’IA gratuit se dépense par quotas horaires. Quand il n’est pas disponible, un modèle payant à faible coût répond dans la limite du quota normal de l’offre : rien de plus n’est donc accordé ni facturé. Avec Free, l’IA attend ; un enregistrement envoyé entre-temps est conservé, puis transformé en fiches à ce moment-là. La [politique de confidentialité](https://lifewellapp.com/privacy) nomme chaque service d’IA concerné.

## 25 septembre 2026 \{#25-september-2026}

- **Les prix sont en dollars américains.** Pro coûte 9,99 $ par mois ou 99,90 $ par an. Family coûte 8,99 $ par place et par mois ou 89,90 $ par place et par an, à partir de trois places et sans limite supérieure ; vous choisissez le nombre, puis vous attribuez les places, uniquement à des personnes déjà en relation familiale avec vous. Une place ne partage rien, chaque côté peut y mettre fin, et si l’offre prend fin, toutes les places prennent fin. L’achat sur Android passe par Google Play Billing, mais il est désactivé en attendant les vérifications sur appareil et en boutique ; l’application ne mène pas vers un autre paiement. Voir [Offres](../plans.md#family-seats).
- **Choisir un numéro dans vos contacts.** Un bouton *Contacts* à côté de chaque champ de numéro de téléphone vous permet de choisir un numéro. Android demande la lecture et la modification des contacts en une seule autorisation ; LifeWell ne lit que le contact que vous choisissez et ne modifie jamais votre carnet d’adresses. Voir [Personnes](../domains/people.md#choosing-a-number-from-your-contacts).
- **Des photos de carte d’identité pour une personne de votre dossier** — recto et verso, conservées par LifeWell, chiffrées, ouvertes uniquement par des administrateurs pour un contrôle, et jamais montrées, ni à vous, ni à la personne, ni par un lien. Voir [Personnes](../domains/people.md#identity-card-pictures).
- **Un menu plus court.** Ajoutez une étoile à une page pour la garder sous *Favoris* en haut du menu, jusqu’à 12. *Toutes les pages*, au bas du menu, énumère tout ; une page qui en a d’autres à côté d’elle se termine par une ligne *Aussi dans …* ; et *Se déconnecter* est plus facile à trouver — sous votre nom sur un téléphone, au bas de la barre latérale sur un ordinateur, sur votre profil et en premier sous Paramètres → Sécurité.
- **Demander à quelqu’un d’entrer en relation tient en une seule demande.** Quand elle ne peut pas partir — sa fiche n’a pas d’adresse e-mail, l’adresse est la vôtre, ou vous avez demandé trop souvent — l’application vous dit pourquoi.

## Les deux numéros de version \{#the-two-version-numbers}

La fiche de la boutique appelle cette version **LifeWell 3.0**. L’application compilée porte le numéro **3.22.0**. C’est la même version.

Le nombre du milieu dans le nom d’une version de LifeWell est son code de version Android, et celui-ci est 22 : le nom doit donc être 3.22.0, et la compilation est refusée s’il ne l’est pas. Les notes de chaque version figurent sur la [fiche Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.lifewell).

## L’infrastructure a changé \{#the-backend-changed}

De la base de documents qu’utilisait l’application 2.x à Postgres.

La raison n’est pas la mode. L’application 2.x épuisait un quota gratuit de lectures par jour et se mettait elle-même hors service pour la journée, jusqu’à la remise à zéro du quota. Et partager une partie d’un dossier avec une personne nommée est une question de lignes : Postgres y répond dans la base de données, et non dans un fichier de règles à tenir en accord avec chaque requête.

Ce que vous pouvez en remarquer : aucun quota de lectures à épuiser, chaque liste plafonnée dans la base de données, et un modèle de partage appliqué là où se trouvent les données.

## Une seule source derrière chaque suivi \{#one-store-behind-every-tracker}

`/tracking`, `/health/water` et l’action rapide du tableau de bord étaient trois endroits qui écrivaient le même nombre et finissaient par diverger. Ce sont maintenant trois vues d’une même source. Un verre noté dans l’une apparaît dans les autres.

## Nouveautés de cette version \{#new-in-this-release}

- **[Calendrier et rendez-vous](../features/calendar-and-appointments.md)**, avec une liste de préparation pour chaque rendez-vous.
- **[Rappels](../features/reminders.md)**, avec trois interrupteurs généraux et des heures de silence pour chaque appareil. Android transmet lui-même ceux d’une entrée du calendrier ou d’une pause au bureau ; un médicament vous est rappelé dans la boîte de réception LifeWell.
- **[Communauté et conversations](../features/community-and-chats.md)** — groupes, publications, réponses, messages, blocage, et une modération qui ne dit jamais à l’auteur d’une publication qui l’a signalée.
- **[Professionnels](../features/professionals.md)**, avec une vérification qui affirme exactement une chose.
- **[Don de sang](../features/blood-donation.md)**, avec une communication des coordonnées accordée une fois et que l’on peut retirer.
- **[La liste de courses](../features/shopping-list.md)**, que l’on peut partager en texte brut.
- **[Six interrupteurs de domaine](../domains/overview.md#switching-an-area-off)** — désactivez un domaine sans rien supprimer.
- **[Partage](../domains/sharing.md)**, le septième domaine et le seul sans interrupteur — un lien peut montrer un suivi, vos médicaments ou un arbre, avec un onglet pour chaque chose partagée.
- **[Des écrans qui tiennent compte du genre](../getting-started/first-run.md#the-one-answer-that-changes-what-you-see)** — une seule réponse décide si six écrans des étapes de la vie figurent au menu.
- **[L’export en trois formats](../your-data/export.md)**, créé sur votre appareil, et des exports programmés avec une offre payante.
- **[Un seul panneau d’apparence](../concepts/appearance.md)** avec huit réglages, appliqués avant le premier affichage.
- **[Un panneau d’administration](../admin.md)**, avec un journal d’audit dans lequel personne ne peut écrire directement.
- **[Un programme de parrainage](../features/referrals.md)**, qui compte une inscription confirmée et jamais un clic.

## Ce qui a été retiré \{#removed}

- **iOS.** Retiré le 16 juillet 2026, faute de compte Apple Developer. Voir [iOS](../platforms/ios.md).
- **L’extension de navigateur.** Elle n’a jamais été publiée : il n’y a donc rien à installer. Voir [Extension de navigateur](../platforms/browser-extension.md).
- **Les calculateurs qui font double emploi avec ZTools.** Leurs quatorze adresses y redirigent. Voir [Outils](../features/tools.md).

## Pas construit, ou pas activé \{#not-built-yet}

Tout est dit ici, en un seul endroit, pour que rien sur ce site n’ait besoin d’être deviné :

| Fonction | État |
|---|---|
| L’abonnement dans l’application Android | Construit, et désactivé pour le moment. [Offres](../plans.md#on-android) |
| Une notification push pour ce qui se passe dans votre compte | Pas construit. Les notifications push portent les messages de l’équipe LifeWell. [Rappels](../features/reminders.md#push-notifications) |
| Modifier une publication que vous avez écrite | Pas construit. Vous pouvez la supprimer. [Communauté et conversations](../features/community-and-chats.md) |
| Tracer vous-même un trait entre deux personnes | Pas construit. Un trait vient d’une réponse à un lien vers un arbre, une fois que vous l’avez gardée, ou d’une application que vous avez connectée. [Personnes](../domains/people.md) |
