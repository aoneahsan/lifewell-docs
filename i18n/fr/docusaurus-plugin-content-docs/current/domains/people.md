---
title: "Personnes : famille, amis et travail"
description: "Là où LifeWell commence : vous, les personnes qui comptent et ce que vous savez d’elles. Arbre familial, arbre professionnel, relations, lieux et messages."
keywords: [arbre familial LifeWell, arbre professionnel, relations, contacts, photo de carte d’identité, communauté, conversations, annuaire de professionnels, donneurs de sang]
topics: [domains, people]
sidebar_position: 2
sidebar_label: "Personnes"
---

# Personnes

C’est ici que LifeWell commence. Vous commencez par vous, vous ajoutez les personnes qui comptent — la famille d’un côté, le travail de l’autre — et vous gardez ce que vous savez d’elles et les moments que vous partagez.

## Personnes \{#people}

`/people` garde les personnes de votre vie — qui elles sont pour vous, et les détails que vous garderiez sinon à quatre endroits. Ajouter quelqu’un ne l’en avertit pas. Si vous l’invitez, cette personne reçoit un seul e-mail disant que vous l’avez ajoutée, et rien de votre dossier ne l’accompagne.

`/people/import` permet d’apporter une liste au lieu de tout saisir. Collez une liste de noms, ou choisissez un export de contacts (.vcf) ou un tableau enregistré en CSV. La page accepte jusqu’à 200 noms à la fois, ne lit que les noms, et vous montre toutes les personnes trouvées avant d’enregistrer quoi que ce soit. Le fichier est lu dans votre navigateur et n’est jamais envoyé.

### Choisir un numéro dans vos contacts \{#choosing-a-number-from-your-contacts}

Sur Android, un bouton **Contacts** se trouve à côté de chaque champ de numéro de téléphone. Appuyez dessus et votre téléphone affiche vos contacts ; vous en choisissez un, et LifeWell lit uniquement le nom et les numéros de ce contact et ne garde que le numéro choisi. Android réunit la lecture et la modification des contacts dans une seule autorisation, et ne la demande que lorsque vous appuyez sur Contacts. LifeWell n’ajoute, ne modifie ni ne supprime jamais aucun contact, et votre carnet d’adresses n’est jamais envoyé, parcouru ni conservé. Si vous refusez, vous saisissez le numéro à la main : chaque champ de téléphone fonctionne dans les deux cas.

### Photos d’une carte d’identité \{#identity-card-pictures}

Pour une personne de votre dossier, vous pouvez ajouter une photo du recto et du verso de sa carte d’identité — JPEG, PNG ou WebP, jusqu’à 5 Mo par face. Un numéro seul peut être mal saisi ; c’est la photo que l’on examine si un rapprochement est un jour mis en doute.

- **Où elle est conservée.** Chez LifeWell, sous forme chiffrée, et non dans votre Google Drive.
- **Qui peut l’ouvrir.** Seulement les administrateurs de LifeWell, pour un contrôle, et chaque ouverture est inscrite au journal d’audit, avec qui a ouvert la photo et quand. Vous pouvez voir qu’elle est conservée, sa taille et la date à laquelle vous l’avez ajoutée, mais pas la photo elle-même.
- **Qui ne la voit jamais.** La personne à qui la carte appartient, toute personne en relation avec vous, et tout lien partagé.
- **Comment elle disparaît.** Retirer la photo, supprimer cette personne ou supprimer votre compte l’efface du stockage actif. Une copie plus ancienne reste dans les sauvegardes manuelles chiffrées jusqu’à leur remplacement.

### Adresse e-mail nécessaire \{#email-needed}

Le filtre **Adresse e-mail nécessaire** de la page Personnes (`/people?filter=email-needed`) réunit les personnes de votre dossier qui n’ont pas d’adresse e-mail et pour lesquelles vous n’avez pas indiqué qu’elles n’en ont pas. Les personnes importées par leur seul nom arrivent sans adresse e-mail : elles apparaissent donc ici. Cochez qu’une personne n’a pas d’adresse e-mail et elle quitte la liste. Quand il n’en manque plus aucune, la page le dit : *Chaque personne de votre dossier a une adresse e-mail, ou vous avez indiqué qu’elle n’en a pas.* C’est à cette adresse qu’est envoyée [une demande de mise en relation](#when-somebody-invites-you).

## Arbres \{#trees}

- **`/people/family-tree`** — votre famille, chaque personne dans la rangée que lui donne son lien avec vous.
- **`/people/work-tree`** — le même principe pour les collègues et les liens hiérarchiques.

Les deux reposent sur les mêmes personnes et les mêmes liens : quelqu’un qui figure dans les deux n’a donc qu’une seule fiche.

Un trait entre deux personnes vient d’une réponse à un lien vers un arbre, une fois que vous l’avez gardée, ou d’une application que vous avez connectée. Aucun écran ne permet d’en tracer un vous-même.

## Relations et groupes \{#connections-and-groups}

- **`/people/connections`** — les personnes qui utilisent aussi LifeWell et ont accepté d’être en relation avec vous. Dans le menu, cette page se trouve sous [Partage](./sharing.md), avec le nom *Partage avec un proche*. Sur la page de chaque personne, vous choisissez [un niveau pour chaque partie de votre dossier](./sharing.md#a-level-for-a-connected-person).
- **`/people/family-groups`** — trois groupes de personnes : **Cercle proche**, **Famille** et **Cercle élargi**. Chacun indique seulement le niveau suggéré sur la page de la personne, et rien d’autre. Changer quelqu’un de groupe ne partage rien et n’arrête aucun partage. Une place de l’offre Family ne va qu’à une personne avec qui vous êtes en relation et que vous gardez dans votre groupe Famille, et une place ne partage rien non plus — voir [Places Family](../plans.md#family-seats).

Demander à quelqu’un d’entrer en relation, c’est envoyer une seule demande, depuis sa fiche dans votre dossier ou avec **Inviter quelqu’un à entrer en relation** sur `/people/connections`, où vous pouvez ajouter un mot. Une personne qui a un compte trouve la demande dans LifeWell, avec votre mot à côté, et ne reçoit pas d’e-mail. Une personne qui n’en a pas reçoit un seul e-mail : vingt au plus partent en une journée, et un seul vers la même adresse en 30 jours. Si sa fiche n’a pas d’adresse e-mail, si l’adresse est la vôtre, si vous êtes déjà en relation ou si vous avez envoyé trop de demandes, l’application vous dit pourquoi au lieu d’échouer sans rien dire. [Adresse e-mail nécessaire](#email-needed) réunit toutes les personnes de votre dossier qui n’ont pas encore d’adresse.

### Quand quelqu’un vous invite \{#when-somebody-invites-you}

Si quelqu’un vous invite avant que vous ayez un compte LifeWell, vous recevez un e-mail avec un lien et, s’il y en a un, le mot écrit pour vous. Ouvrez le lien, créez votre compte et terminez la configuration de départ : l’invitation est conservée, et la demande de mise en relation vous attend à votre arrivée.

| Destinataire | Notification | Ce qu’elle indique | Action |
|---|---|---|---|
| Vous | *[son nom] souhaite entrer en relation avec vous* | Sa demande de relation attend votre réponse. | *Examiner la demande* |
| La personne à l’origine de l’invitation, si votre compte est nouveau | *[votre nom] a rejoint LifeWell* | La personne invitée possède maintenant un compte. | *Voir sa fiche* |
| La personne à l’origine de l’invitation, si vous acceptez | *[votre nom] a accepté votre demande* | Vous êtes maintenant en relation. | *Voir ce que cette personne peut consulter* |

Accepter met vos deux comptes en relation. Rien n’est partagé, ni dans un sens ni dans l’autre, tant qu’aucun de vous deux n’a choisi quelque chose à partager. Si vous refusez, la personne apprendra seulement que sa demande est close, et elle ne pourra pas en envoyer une autre pendant trente jours.

Une invitation à laquelle personne ne répond expire d’elle-même au bout de 30 jours, et la personne qui l’a envoyée en est prévenue trois jours avant. Chaque e-mail d’invitation contient un lien qui arrête les invitations vers votre adresse, en un clic et sans compte.

## Lieux \{#places}

`/maps` réunit les lieux enregistrés et les vues qui relient souvenirs, notes, personnes et événements aux noms de lieux de votre dossier. LifeWell n’en déduit aucune coordonnée géographique.

`/people/location-tracking` est une fonction à part, facultative et désactivée par défaut : l’enregistrement en arrière-plan dans l’application LifeWell pour Android. Les positions sont conservées à environ 100 mètres près, pendant 90 jours, et restent sur cet appareil sauf si vous activez aussi une copie dans votre compte. `/people/location-history` présente les positions, `/people/journeys` vos déplacements par jour, et un seul bouton supprime tout l’historique. Pour en savoir plus, voir [Cartes et lieux](../features/maps.md#location-history).

:::note[Aucun partage de position entre comptes]
Votre historique de localisation est à vous. Un lien peut contenir un suivi, vos médicaments ou un arbre, et rien d’autre ; un niveau donné à une personne en relation avec vous porte sur [29 parties de votre dossier](./sharing.md#a-level-for-a-connected-person), et cet historique n’en fait pas partie. Il ne s’agit pas seulement d’un écran qui ne propose pas ce choix : la base de données n’a aucun endroit où inscrire un tel partage.
:::

## Messages \{#messages}

`/chats` permet à deux comptes en relation d’échanger des messages. Une conversation avec un [professionnel](../features/professionals.md) utilise le même mécanisme, avec un type différent.

L’export contient **les messages que vous avez envoyés**. Les mots de l’autre personne appartiennent à son propre dossier.

## Communauté \{#community}

`/community` est un ensemble de groupes, avec des publications et des réponses. Les groupes viennent d’un catalogue commun plutôt que d’être créés par vous, et chaque publication suit la même procédure de modération que les autres. Rejoignez ceux qui correspondent à votre vie en ce moment. Vous pouvez en quitter un quand vous voulez ; ce que vous y avez écrit reste jusqu’à ce que vous le supprimiez.

Vous pouvez bloquer une personne : quand vous signalez une publication, cochez aussi que vous voulez masquer les publications de cette personne. C’est dans **Personnes bloquées**, sous **Paramètres → Partage**, que vous revenez sur ce choix. Ne plus voir quelqu’un est votre propre décision, et cette liste figure dans l’export.

## Professionnels \{#professionals}

`/professionals` est un annuaire de praticiens qui s’y sont inscrits eux-mêmes. Un numéro d’inscription n’apparaît sur une annonce que lorsque nous l’avons trouvé, à leur nom, dans le registre public qu’ils ont indiqué. Voir [Professionnels](../features/professionals.md).

## Don de sang \{#blood-donation}

`/blood-donors` est un annuaire public, et `/profile/blood-donor` est la page où vous vous y inscrivez. Voir [Don de sang](../features/blood-donation.md).

## Partage \{#sharing}

Tout ce qui précède suit un même modèle de partage, qui est un domaine à part entière : [Partage](./sharing.md). Rien ici n’est visible par un autre compte sans que vous l’ayez décidé.
