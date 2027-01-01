---
title: Le format du fichier d’export
description: "Le contenu d’un export LifeWell, champ par champ et table par table : en-tête JSON, archive CSV, ce que le PDF omet et ce qu’aucun format ne contient."
keywords: [format d’export LifeWell, schéma JSON d’export, export CSV, importer des données LifeWell, portabilité des données]
topics: [reference, export, your-data]
sidebar_position: 1
---

# Le format du fichier d’export

Cette page décrit le fichier que produit [Exporter une copie](../your-data/export.md), pour qu’une autre application puisse le lire sans deviner.

Ce n’est pas un format propre à LifeWell. Le JSON est du JSON, et l’archive est un zip ordinaire de fichiers CSV ordinaires.

## Les trois fichiers \{#the-three-files}

| Format | Nom du fichier | Type de média | Contenu |
|---|---|---|---|
| JSON | `lifewell-export-<YYYY-MM-DD>.json` | `application/json` | Période choisie ; 5 000 lignes par table |
| CSV | `lifewell-export-<YYYY-MM-DD>.zip` | `application/zip` | Période choisie ; 5 000 lignes par table |
| PDF | `lifewell-export-<YYYY-MM-DD>.pdf` | `application/pdf` | Résumé — voir ci-dessous |

La date est celle de votre propre jour, et non celle d’un serveur. Le nom reste en ASCII et garde la même forme dans toutes les langues, car c’est lui que vous chercherez dans un dossier de téléchargements.

Une [copie programmée](../your-data/export.md#scheduled-exports) est toujours en JSON, et c’est le même document. Elle est créée de notre côté et non sur votre appareil : le jour indiqué dans son nom est donc le jour UTC.

## Le document JSON \{#the-json-document}

Un seul objet. Un petit en-tête, puis une clé par table, chacune contenant un tableau de lignes.

```json
{
  "exportedAt": "2026-12-26T11:04:22Z",
  "schema": 1,
  "range": { "from": "2026-01-01", "to": "2026-12-26" },
  "rowCap": 5000,
  "truncated": ["metric_entries"],
  "profile": { "id": "…", "display_name": "…" },
  "conditions": [],
  "medications": [ { "…": "…" } ]
}
```

| Champ d’en-tête | Type | Signification |
|---|---|---|
| `exportedAt` | Chaîne ISO 8601, UTC | Quand le fichier a été créé |
| `schema` | Nombre | La version du format. Actuellement **1** |
| `range.from` / `range.to` | Date ISO | La période que vous avez choisie. Une borne ouverte vaut `1900-01-01` ou `9999-12-31`, et **Tout** a les deux |
| `rowCap` | Nombre | Le plafond appliqué à chaque table — **5000** |
| `truncated` | Tableau de noms de tables | Les tables qui ont atteint le plafond. Vide signifie que rien n’a été coupé |
| `profile` | Objet ou `null` | La ligne de votre profil, entière, et non dans un tableau d’une seule ligne |

Trois points à connaître avant d’écrire un programme de lecture :

- **Une table sans ligne est un tableau vide, et non une clé absente.** `"meals": []` affirme quelque chose ; l’absence de la clé `meals` poserait une question.
- **`truncated` est le seul signe qu’un fichier est partiel.** Lisez-le avant de conclure que quelqu’un n’a pas d’historique.
- **Le JSON est mis en forme**, avec deux espaces. C’est un fichier fait pour être ouvert et parcouru, et un éditeur de texte n’ouvre pas volontiers une seule ligne de huit mégaoctets.

## L’archive CSV \{#the-csv-archive}

Un zip qui contient **un fichier `.csv` par table**, nommé `<table>.csv`. Les colonnes sont celles de la table elle-même. Il n’y a pas de fichier d’en-tête : une table qui compte 5 000 lignes est une table qui a atteint le plafond.

| Détail | Valeur |
|---|---|
| Fins de ligne | CRLF, selon la RFC 4180 |
| Encodage | UTF-8 **avec marque d’ordre des octets** |
| Guillemets | RFC 4180 : guillemets doublés ; les champs contenant `"`, `,`, CR ou LF sont placés entre guillemets |
| Cellule vide | `null` et `undefined` donnent tous deux une cellule vide |
| Valeurs imbriquées | Gardées entières, en JSON, dans la cellule, au lieu d’être réparties sur plusieurs lignes |

Deux choix voulus, qui passeraient sinon pour des erreurs :

- **Une table sans ligne a quand même un fichier**, avec `id` pour seul intitulé. Un fichier absent ne se distingue pas d’un export qui a échoué ; un intitulé seul prouve que la table a été prise en compte.
- **Une cellule dont le texte commence par `=`, `+`, `-`, `@`, une tabulation ou un retour chariot reçoit une apostrophe en préfixe.** Les tableurs prennent ces caractères pour le début d’une formule. C’est vous qui avez écrit ce que contient le fichier : il ne s’agit donc pas de vous protéger d’une personne inconnue, mais de protéger celle à qui vous le remettez, souvent un médecin. Retirez l’apostrophe initiale si vous analysez le fichier au lieu de l’ouvrir.

La marque d’ordre des octets est là parce qu’Excel, sous Windows, lit un fichier UTF-8 sans marque avec la page de codes locale, ce qui abîme chaque nom accentué dans l’outil même pour lequel ce format existe.

## Toutes les tables du fichier \{#every-table-in-the-file}

Soixante-douze tables, groupées et nommées comme sur la page d’export. Dans le fichier JSON, votre profil se trouve sous `profile`, et non sous `profiles`.

- **Période** — Les lignes *datées* respectent la période que vous avez choisie. Les lignes *de référence* sont toujours incluses, car une dose sans le médicament auquel elle se rattache ressemble à une perte de données.
- **Dans le PDF** — *Détaillé* imprime les lignes. *Compté, non détaillé* imprime leur nombre, et non les lignes. *Absent du PDF* veut dire exactement cela.

Quelques colonnes sont laissées en dehors de leur table : l’empreinte que LifeWell garde de l’adresse d’un lien de partage, les photos d’une carte d’identité, le compte d’une personne que vous avez invitée, les numéros propres au prestataire de paiement pour un abonnement par carte, et la personne de notre équipe qui a pris une décision. `voice_notes` contient les mots d’un enregistrement ; l’enregistrement lui-même reste dans votre compte.

### Santé \{#health}

| Table | Contenu | Période | Dans le PDF |
|---|---|---|---|
| `conditions` | Maladies | De référence | Détaillé |
| `condition_episodes` | Épisodes | Datée | Détaillé |
| `medications` | Médicaments | De référence | Détaillé |
| `medication_doses` | Doses de médicaments | Datée | Compté, non détaillé |
| `metric_entries` | Mesures des suivis | Datée | Compté, non détaillé |
| `user_metric_settings` | Paramètres des suivis | De référence | Détaillé |
| `metric_definitions` | Types de suivis | De référence | Détaillé |
| `meals` | Repas | Datée | Compté, non détaillé |
| `saved_meals` | Repas enregistrés | De référence | Absent du PDF |
| `saved_meal_items` | Éléments des repas enregistrés | De référence | Absent du PDF |
| `eating_windows` | Périodes de jeûne | De référence | Détaillé |
| `shopping_lists` | Listes de courses | De référence | Absent du PDF |
| `shopping_list_items` | Articles des listes de courses | De référence | Absent du PDF |
| `movement_sessions` | Séances d’exercice | Datée | Compté, non détaillé |
| `wellness_breaks` | Pauses de bien-être | Datée | Absent du PDF |
| `wellness_nudges` | Rappels de bien-être | De référence | Absent du PDF |

### Esprit \{#mind}

| Table | Contenu | Période | Dans le PDF |
|---|---|---|---|
| `journal_entries` | Entrées de journal | Datée | Absent du PDF |
| `mind_sessions` | Séances guidées | Datée | Compté, non détaillé |

### Étapes de la vie \{#life-stages}

| Table | Contenu | Période | Dans le PDF |
|---|---|---|---|
| `cycle_days` | Jours du cycle | Datée | Compté, non détaillé |
| `babies` | Enfants | De référence | Détaillé |
| `baby_growth` | Mesures de croissance | De référence | Détaillé |
| `baby_logs` | Notes sur les bébés | Datée | Compté, non détaillé |
| `baby_milestones` | Premières fois | De référence | Détaillé |

### Famille et travail \{#people}

| Table | Contenu | Période | Dans le PDF |
|---|---|---|---|
| `people` | Personnes | De référence | Détaillé |
| `person_edges` | Liens entre personnes | De référence | Absent du PDF |
| `connections` | Relations | De référence | Détaillé |
| `connection_prefs` | Paramètres des relations | De référence | Absent du PDF |
| `share_links` | Liens de partage | De référence | Détaillé |
| `share_submissions` | Envois par lien de partage | De référence | Absent du PDF |
| `connection_grants` | Autorisations de consultation | De référence | Absent du PDF |
| `access_comments` | Commentaires que vous avez écrits | De référence | Absent du PDF |
| `community_members` | Groupes rejoints | De référence | Absent du PDF |
| `posts` | Publications dans la communauté | De référence | Détaillé |
| `post_replies` | Réponses dans la communauté | De référence | Absent du PDF |
| `blocks` | Personnes bloquées | De référence | Absent du PDF |
| `chats` | Conversations | De référence | Absent du PDF |
| `chat_members` | Participants aux conversations | De référence | Absent du PDF |
| `messages` | Messages envoyés | De référence | Absent du PDF |
| `message_hides` | Messages masqués | De référence | Absent du PDF |
| `professionals` | Votre annonce professionnelle | De référence | Détaillé |
| `professional_claims` | Ce que vous nous avez dit de vous | De référence | Absent du PDF |
| `professional_slots` | Créneaux proposés | De référence | Absent du PDF |
| `professional_verifications` | Vérifications dans un registre | De référence | Absent du PDF |
| `blood_donor_profiles` | Votre annonce de don de sang | De référence | Détaillé |
| `blood_requests` | Demandes de sang envoyées | De référence | Détaillé |

### Souvenirs \{#memories}

| Table | Contenu | Période | Dans le PDF |
|---|---|---|---|
| `memories` | Souvenirs | De référence | Absent du PDF |
| `scrapbook_items` | Éléments du carnet de souvenirs | De référence | Absent du PDF |
| `media_files` | Éléments multimédias | De référence | Compté, non détaillé |
| `media_albums` | Albums | De référence | Détaillé |
| `media_people` | Personnes sur les photos | De référence | Absent du PDF |
| `tags` | Étiquettes | De référence | Détaillé |
| `taggables` | Éléments étiquetés | De référence | Absent du PDF |

### Quotidien \{#everyday}

| Table | Contenu | Période | Dans le PDF |
|---|---|---|---|
| `notes` | Notes | De référence | Absent du PDF |
| `voice_notes` | Notes vocales | De référence | Absent du PDF |
| `note_folders` | Dossiers de notes | De référence | Absent du PDF |
| `location_points` | Lieux enregistrés | De référence | Compté, non détaillé |
| `location_settings` | Paramètres de localisation | De référence | Détaillé |
| `events` | Calendrier | Datée | Détaillé |
| `event_checklist_items` | Notes de rendez-vous | De référence | Absent du PDF |
| `reminder_schedules` | Rappels | De référence | Détaillé |

### Votre profil et vos paramètres \{#your-account}

| Table | Contenu | Période | Dans le PDF |
|---|---|---|---|
| `profiles` | Votre profil | De référence | Détaillé |
| `notifications` | Messages reçus | Datée | Absent du PDF |
| `export_runs` | Exports précédents | De référence | Absent du PDF |
| `export_schedules` | Exports programmés | De référence | Absent du PDF |
| `plan_grant_requests` | Demandes d’offre | De référence | Absent du PDF |
| `user_activity_days` | Totaux d’activité par jour | De référence | Absent du PDF |
| `campaign_attributions` | Origine de votre inscription | De référence | Absent du PDF |
| `billing_subscriptions` | Abonnement par carte | De référence | Absent du PDF |
| `referrals` | Personnes invitées | De référence | Absent du PDF |
| `referral_rewards` | Récompenses de vos invitations | De référence | Absent du PDF |
| `account_audit` | Modifications de votre compte | Datée | Absent du PDF |
| `national_ids` | Carte nationale d’identité | De référence | Absent du PDF |

## Ce que chaque format laisse de côté \{#what-each-format-leaves-out}

**Le JSON et le CSV contiennent toutes les tables ci-dessus pour la période choisie.** Les lignes datées en dehors de cette période sont laissées de côté, et une table s’arrête à 5 000 lignes. Aucun des deux fichiers ne peut être importé pour restaurer un compte LifeWell.

**Le PDF est un résumé, et c’est tout son intérêt.** Un PDF est un document que l’on imprime, que l’on remet à un secrétariat et que l’on laisse sur un bureau. Il contient donc ce qu’un professionnel de santé lit réellement, dans la langue et les unités de votre LifeWell :

- **Détaillé** — ce que vous notez une fois et que vous revenez consulter : les maladies et leurs épisodes, les médicaments, les types de suivis et leurs paramètres, les périodes de jeûne, les enfants, les mesures de croissance, les premières fois, les personnes, les relations, les liens de partage, les publications dans la communauté, votre annonce professionnelle, votre annonce de don de sang, les demandes de sang envoyées, les albums, les étiquettes, les paramètres de localisation, le calendrier, les rappels et votre profil. Une table imprime au plus **60 lignes**, puis indique qu’il y en a d’autres.
- **Compté, non détaillé** — ce qui grandit chaque jour : mesures des suivis, doses de médicaments, repas, séances d’exercice, jours du cycle, notes sur les bébés, séances guidées, éléments multimédias, lieux enregistrés. Quarante lignes sur quatre mille forment un échantillon, et un échantillon dans un document intitulé *votre dossier* trompe la seule personne à qui il est destiné.
- **Entièrement absent du PDF** — le journal, les souvenirs, les notes, les éléments du carnet de souvenirs, les messages, les réponses dans la communauté, et tout ce que l’on a écrit pour soi.

:::warning[Le journal n’est jamais dans le PDF, et ce n’est pas une préférence]
Tout le reste de cette page est un choix sur ce qui est utile. Le journal est la seule partie de LifeWell qui ne doit pas sortir sur une feuille de papier que l’on pose sur un bureau. Il est dans le JSON et le CSV, des fichiers que vous ouvrez vous-même.
:::

## Ce qu’aucun format ne contient \{#what-no-format-ever-contains}

Huit choses, avec la raison de chacune.

| Absent | Raison |
|---|---|
| **Les fichiers photo et vidéo eux-mêmes** | Ils se trouvent sur votre propre Google Drive, pas sur nos serveurs. Le fichier contient chaque légende, date et album, et un lien |
| **Les données qu’une autre personne a partagées avec vous** | Le dossier de quelqu’un d’autre lui appartient. Vous pouvez le consulter tant que cette personne vous y autorise, sans en emporter une copie |
| **Les éléments que vous avez supprimés** | Le fichier est une copie de votre dossier tel qu’il est. Les anciennes sauvegardes chiffrées sont conservées à part et n’y sont pas incluses |
| **Nos journaux techniques** | Heures de connexion, types d’appareils, rapports de plantage et compteurs de limitation du débit. Ils concernent le service, pas votre vie. Vous pouvez tout de même les demander : la [politique de confidentialité](https://lifewellapp.com/privacy) dit comment |
| **Un mot de passe** | Il n’y en a pas. Vous vous connectez avec Google |
| **L’adresse d’un lien de partage** | Toute personne qui a cette adresse peut ouvrir ce que vous avez partagé. Le fichier dit quels liens vous avez créés, ce que chacun montre et quand il a été ouvert pour la dernière fois |
| **Votre propre clé d’IA** | Elle est conservée chiffrée, et une clé active n’a pas sa place dans un fichier laissé dans un dossier de téléchargements |
| **Votre utilisation de l’IA** | Le compteur mensuel sert à mesurer l’utilisation d’un service. Il ne fait pas partie de votre dossier |

Quelques autres éléments sont retenus. La plupart sont une clé active, ou appartiennent à quelqu’un d’autre.

| Élément retenu | Raison |
|---|---|
| Vos clés d’accès, applications connectées, adresses de webhook, flux de calendrier, codes de récupération et navigateurs mémorisés | Chacun est un moyen d’entrer dans votre dossier. Vous les gérez dans **Paramètres** |
| Votre connexion à Google Drive | Elle contient un jeton d’actualisation actif |
| Un achat Google Play | Il contient un jeton d’achat que Google honorera. L’offre que cet achat vous a donnée figure sur votre profil |
| Les autres personnes d’une offre Family | Ce sont les comptes d’autres personnes |
| Les coordonnées d’une personne qui donne son sang | Elle les communique une fois, à une seule personne, et peut les retirer. Une ligne dans un fichier ne respecterait ni l’un ni l’autre |
| Les photos d’une carte d’identité que vous avez ajoutée pour quelqu’un | Elles sont conservées pour un contrôle par les administrateurs de LifeWell, et l’application ne vous les remontre pas non plus |
| Les signalements que vous avez faits sur une publication | Personne ne peut les relire, vous y compris. Une file de modération qui fuit par un téléchargement, c’est la même fuite avec une étape de plus |
| Les avis que vous avez fermés | Ils disent quelle annonce vous avez fermée, et ne contiennent rien de ce que vous avez écrit |

La liste des offres, les groupes de la communauté et la base d’aliments sont les mêmes pour tout le monde : ils ne sont donc pas non plus dans le fichier.

## Relire le fichier \{#reading-it-back}

Il n’y a pas d’import. Rien dans LifeWell ne relit l’un de ces fichiers.

Le format est documenté pour que **quelque chose d’autre** puisse le faire — un script, un tableur, une autre application, ou vous dans cinq ans avec un éditeur de texte. Deux propriétés rendent cela possible, et les deux sont voulues :

1. Chaque identifiant du fichier est le nom que lui donne la base de données : une table ou une colonne veut donc dire la même chose dans le JSON, dans le CSV et sur cette page.
2. L’en-tête du JSON nomme ses propres limites. Un fichier partiel dit qu’il est partiel.

## Quand cette page change \{#when-this-page-changes}

Quand LifeWell reçoit une nouvelle table, un test de l’application échoue tant que cette table n’est pas dans le fichier, ou nommée avec la raison de son absence. Cette page suit à la main ; elle a été comparée à l’application pour la dernière fois le 26 décembre 2026.

Si vous écrivez un programme de lecture, fiez-vous à `schema`. Sa valeur est `1` aujourd’hui, et elle augmentera avant que quoi que ce soit dans la forme ci-dessus ne change de sens.
