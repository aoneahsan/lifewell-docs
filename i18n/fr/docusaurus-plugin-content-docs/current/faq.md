---
title: Questions fréquentes
description: 'Ce que l’on demande avant de confier sa vie à une application : prix, confidentialité, export, usage hors connexion et ce que LifeWell refuse de faire.'
keywords: [questions LifeWell, LifeWell gratuit, confidentialité LifeWell, exporter mes données, supprimer un compte, places Family, autorisation contacts, favoris]
topics: [faq]
sidebar_position: 10
---

# Questions fréquentes

## Est-ce une application de santé ? \{#is-it-a-health-app}

Non. LifeWell garde les personnes et les moments de votre vie au même endroit. Vous commencez par vous, vous ajoutez les personnes qui comptent, puis vous gardez ce que vous savez d’elles et les moments que vous partagez. Tout le reste est là pour vous aider à bien vivre. LifeWell compte [sept domaines](./domains/overview.md) — personnes, souvenirs, quotidien et partage, puis santé, esprit et étapes de la vie autour — avec **vous** au centre. La santé est l’un d’eux. Elle n’est pas la raison d’être de l’application.

Présenter LifeWell comme une application de suivi de santé, c’est se tromper de produit.

## Quel est son prix ? \{#what-does-it-cost}

Il existe une offre Free et deux offres payantes en dollars américains : Pro à 9,99 $ par mois ou 99,90 $ par an, Family à 8,99 $ par place et par mois ou 89,90 $ par place et par an, à partir de trois places. Les paiements par carte passent par Polar, qui encaisse en tant que revendeur et vous envoie les factures. Lorsque l’abonnement est disponible dans l’application, Google Play gère l’achat dans votre devise. La comparaison complète se trouve sur la page [Offres](./plans.md).

**L’export est compris dans toutes les offres, y compris Free.** Un produit qui garde votre vie et vous fait payer pour en obtenir une copie est un produit qui tient un otage.

## Que donne une place Family à la personne qui l’occupe ? \{#what-does-a-family-seat-give-the-person-who-holds-it}

Les limites de l’offre Family, et rien du dossier de la personne qui paie. Une place ne partage ni dossier, ni entrée, ni personne, ni fichier, dans un sens comme dans l’autre ; la personne qui paie voit seulement que vous occupez une place et depuis quelle date. Une place ne peut aller qu’à une personne déjà en relation avec elle comme membre de la famille, chacun de vous deux peut y mettre fin, et si l’offre prend fin, toutes les places prennent fin — ce qui dépasse les limites de Free passe alors en lecture seule. Voir [Places Family](./plans.md#family-seats).

## Puis-je récupérer mon dossier ? \{#can-i-get-my-record-out}

Oui. Choisissez une période et téléchargez les données du dossier en JSON ou en CSV, ou un résumé PDF. Chaque table est limitée à 5 000 lignes par export. [La page du format](./reference/export-format.md) précise le contenu de chaque fichier.

Une copie que vous téléchargez est créée dans la page que vous avez ouverte, et nous n’en gardons rien. Avec Pro et Family, vous pouvez aussi en demander une à intervalles réguliers. Celle-là, LifeWell la crée lui-même et la garde sept jours. Voir [Exporter une copie](./your-data/export.md#scheduled-exports).

## Puis-je tout supprimer ? \{#can-i-delete-everything}

Vous pouvez supprimer le compte actif depuis **Paramètres → Vos données**, après avoir confirmé l’action. Des sauvegardes manuelles chiffrées peuvent conserver des données antérieures jusqu’à leur remplacement. Si vous ne pouvez pas vous connecter, la page publique [`/delete-account`](https://lifewellapp.com/delete-account) explique comment demander de l’aide. Voir [Supprimer votre dossier](./your-data/delete.md).

Vous pouvez aussi supprimer un domaine et garder le reste, depuis **Paramètres → Vos données → Supprimer un seul domaine**. L’application indique combien d’entrées elle a supprimées. Voir [Supprimer un domaine](./your-data/delete.md#delete-one-area).

## LifeWell fonctionne-t-il hors connexion ? \{#does-it-work-offline}

LifeWell met l’application en pause quand la connexion est coupée. Tant que **Continuer hors connexion** est activé, vous pouvez continuer à noter l’eau, l’humeur, les pas, un jour du cycle ou un épisode d’une maladie sur cet appareil jusqu’au retour de la connexion. Les pages ne sont pas gardées en cache pour servir hors connexion. Voir [Hors connexion et synchronisation](./concepts/offline-and-sync.md).

## Où sont mes photos ? \{#where-are-my-photos}

Dans **votre propre Google Drive**, avec une autorisation limitée aux fichiers créés par LifeWell. Nous gardons une référence au fichier, pas le fichier lui-même. Voir [Où se trouve votre dossier](./your-data/where-it-lives.md).

## Le chiffrement est-il de bout en bout ? \{#is-it-end-to-end-encrypted}

Non, et il serait facile de laisser croire le contraire. Votre dossier est chiffré pendant son transport et au repos par le fournisseur de la base de données, et cette base peut le lire. Rien n’en est vendu, et le produit ne contient aucune régie publicitaire.

## LifeWell va-t-il me relancer sans cesse ? \{#will-it-nag-me}

Seulement dans la mesure où vous le demandez. Un médicament se rappelle à vous dans la boîte de réception LifeWell une fois son rappel coché, jamais par une notification du téléphone ni par e-mail. Un événement du calendrier qui a une heure peut vous prévenir une heure avant, sur Android, si vous autorisez les notifications. Les pauses au bureau sont désactivées tant que vous ne les activez pas, et le suivi de l’eau ne programme aucun rappel pour boire. Voir [Rappels](./features/reminders.md).

Il n’y a ni série, ni score, ni classement. Les **Distinctions** comptent ce qui se trouve dans votre propre dossier, et un interrupteur les masque. Le résumé de la semaine, le dimanche, est désactivé tant que vous ne l’activez pas, et il ne dit pas si la semaine s’est bien passée. Un dossier avec des trous reste un dossier.

## Existe-t-il une application iPhone ? \{#is-there-an-iphone-app}

Non. [iOS a été retiré le 16 juillet 2026](./platforms/ios.md). La version iOS reviendra quand un compte Apple Developer existera. L’application web fonctionne dans Safari : c’est la même application.

## Existe-t-il une extension de navigateur ? \{#is-there-a-browser-extension}

Non. L’extension n’a [jamais été publiée dans la boutique d’un navigateur](./platforms/browser-extension.md) : il n’y a donc rien à installer. L’application web s’ouvre dans tout navigateur récent.

## Pourquoi Android demande-t-il l’accès à mes contacts ? \{#why-does-android-ask-about-my-contacts}

Parce que vous avez appuyé sur **Contacts** à côté d’un numéro de téléphone, et seulement à ce moment-là. Android réunit la lecture et la modification des contacts dans une seule autorisation ; LifeWell lit uniquement le contact que vous choisissez — son nom et ses numéros —, ne garde que le numéro retenu et n’ajoute, ne modifie ni ne supprime jamais aucun contact. Votre carnet d’adresses n’est jamais envoyé, parcouru ni conservé. Si vous refusez, vous saisissez le numéro à la main. Voir [Confidentialité et sécurité](./concepts/privacy-and-security.md#permissions).

## Qui peut voir la photo de la carte d’identité d’une autre personne ? \{#who-can-see-a-picture-of-somebody-elses-identity-card}

Seuls les administrateurs de LifeWell, pour un contrôle, et chaque ouverture est enregistrée. Vous pouvez voir que la photo est conservée, sa taille et sa date, mais pas la photo elle-même ; elle n’est jamais montrée à la personne concernée, à une relation ou par un lien partagé. LifeWell la conserve, chiffrée — pas dans votre Google Drive —, jusqu’à ce que vous la retiriez, que vous supprimiez la personne ou que vous supprimiez votre compte. Voir [Personnes](./domains/people.md#identity-card-pictures).

## Comment garder en haut du menu les pages que j’utilise ? \{#how-do-i-keep-the-pages-i-use-at-the-top-of-the-menu}

Appuyez sur l’étoile dans la barre du haut. La page se trouve alors sous **Favoris**, en haut du menu — jusqu’à 12, gardées dans votre compte, et une confirmation est demandée avant d’en retirer une. **Toutes les pages**, au bas du menu, les présente toutes, chacune avec une étoile à côté.

## Où se trouve « Se déconnecter » ? \{#where-is-sign-out}

Sous votre nom dans le menu du téléphone, au bas de la barre latérale sur ordinateur, sur votre profil et en premier sous Paramètres → Sécurité.

## Qui peut voir ce que je note ? \{#who-can-see-what-i-record}

Personne, sauf si vous [l’avez partagé](./domains/sharing.md). Un lien peut contenir un suivi, vos médicaments ou un arbre, et rien d’autre — il n’en existe aucun pour votre journal, vos souvenirs, vos notes ou votre position. Une personne en relation avec vous voit les parties pour lesquelles vous lui avez donné [un niveau](./domains/sharing.md#a-level-for-a-connected-person), et rien à côté.

Un administrateur ne peut pas non plus lire votre dossier : la liste des comptes ne renvoie que des colonnes autorisées d’avance, et aucune colonne de santé n’en fait partie.

## Qui crée LifeWell ? \{#who-builds-it}

L’équipe LifeWell. Elle dit sans détour ce que LifeWell ne sait pas faire, et c’est l’essentiel de cette page. Voir [Qui crée LifeWell](./about/the-developer.md).

## Quelque chose ne va pas \{#something-is-wrong}

Utilisez [`/contact`](https://lifewellapp.com/contact) dans l’application ou [`/support`](https://lifewellapp.com/support).
