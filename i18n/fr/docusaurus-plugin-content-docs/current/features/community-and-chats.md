---
title: Communauté et conversations
description: "Des groupes avec publications et réponses, des messages entre comptes en relation, le blocage, et une modération qui ne révèle jamais qui a signalé."
keywords: [communauté LifeWell, forum santé, groupes, messagerie, blocage, modération]
topics: [features, people]
sidebar_position: 4
---

# Communauté et conversations

## Communauté \{#community}

`/community` est un ensemble de groupes, chacun avec des publications et des réponses : Sommeil, Jeunes parents, Vivre avec le diabète, S’occuper d’un parent, et Jeûne et médicaments. Les groupes sont un catalogue commun plutôt que quelque chose que vous créez — la liste est la même pour tous les comptes. C’est dans **Tous les groupes** que vous en rejoignez un ou que vous le quittez, et ce que vous avez écrit dans un groupe reste après votre départ.

Une publication est visible par tous les autres membres de LifeWell : toute personne qui a un compte peut rejoindre un groupe et la lire. Rien de votre propre dossier n’y est joint automatiquement : publier dans un groupe sur le sommeil ne publie pas votre suivi du sommeil.

- **Publier sans mon nom** affiche *Anonyme* à la place de votre nom. Les modérateurs peuvent quand même voir que c’est vous.
- **Un brouillon** reste sur votre appareil jusqu’à sa publication.
- **Rechercher** ne porte que sur les groupes que vous avez rejoints.
- **Supprimer** se trouve sur votre propre publication et sur vos propres réponses. C’est définitif, et les réponses placées en dessous disparaissent avec. Une publication ne peut pas être modifiée, parce que d’autres ont répondu à ce qui y est écrit.

Les réponses viennent d’autres personnes qui vivent la même chose, pas de professionnels de santé, et aucune ne constitue un avis médical. En situation de crise, appelez le numéro d’urgence de votre pays plutôt que d’écrire sur un forum.

## Conversations \{#chats}

`/chats` permet d’échanger des messages entre deux comptes en relation ; il n’y a pas de conversation de groupe. `/chats/new` en commence une avec quelqu’un qui figure parmi vos personnes et qui est [en relation avec vous](../domains/people.md#connections-and-groups) ; si vous avez déjà une conversation ensemble, c’est elle qui s’ouvre. Chaque conversation a sa propre adresse, que vous pouvez garder dans les marque-pages de votre navigateur. Elle s’ouvre sur le message le plus récent, et les plus anciens se chargent à mesure que vous remontez.

Une [consultation avec un professionnel](./professionals.md) utilise le même mécanisme, avec un autre type de conversation : la demande et sa réponse se trouvent en haut, et le reste du fil se comporte comme tous les autres.

Un message que vous avez envoyé affiche *Envoyé*, puis *Lu* une fois que l’autre personne l’a vu ; sous le plus récent de ceux qu’elle a lus, l’heure est indiquée. Les **Confirmations de lecture**, sous *À propos de cette conversation*, sont activées au départ et valent dans les deux sens : dès que l’un de vous les désactive, aucun des deux ne sait plus quand l’autre a lu un message, et la conversation dit qui les a désactivées. Elle n’affiche jamais *Distribué*, car aucun téléphone ne le signale à LifeWell.

**Supprimer des messages**, sous la conversation, retire de votre côté ceux que vous cochez. L’autre personne garde sa copie. **Quitter cette conversation**, sous *À propos de cette conversation*, la retire entièrement de votre côté et empêche de nouveaux messages ; l’autre personne conserve sa copie de tout ce qui a déjà été envoyé. Les messages ne sont pas chiffrés de bout en bout : tenez compte de cette limite en utilisant ces commandes.

### Partager un rendez-vous dans une conversation \{#sharing-an-appointment-in-a-chat}

Chaque fil a une seule commande de partage, **Partager une partie de mon dossier**. Elle ouvre un panneau avec vos prochains rendez-vous, chacun avec **Partager** :

- **Un lien est envoyé, pas une copie.** L’autre personne voit le titre et l’heure du rendez-vous, et rien d’autre de votre dossier.
- **Votre message l’accompagne.** Ce qui se trouve dans la zone de message est envoyé à côté du lien.
- **Supprimer le rendez-vous arrête le lien.** La carte ne l’affiche alors plus.

La carte indique *« Un lien vers le rendez-vous, pas une copie de votre dossier »* de votre côté, et *« Un lien vers son rendez-vous, pas une copie de son dossier »* chez la personne qui la reçoit. Si vous n’avez aucun rendez-vous à venir, le panneau le dit et propose *En ajouter un dans le calendrier*.

Une conversation ne transporte aucun fichier : il n’y a donc pas de trombone. L’en-tête d’un fil nomme la personne et ce que chacun de vous peut voir, sans jamais deviner un pronom.

## Bloquer une personne \{#blocking}

Vous bloquez une personne en signalant l’une de ses publications : cochez **Masquer aussi les publications de cette personne**. Ses publications, ses réponses et ses messages cessent aussitôt de vous parvenir, quelle que soit la décision du modérateur. C’est le serveur qui applique le blocage, et non un écran qui s’abstient de les afficher. Une publication écrite sans nom ne permet de masquer personne.

**Personnes bloquées**, dans **Paramètres → Partage**, les présente avec le jour du blocage, et **Débloquer** y met fin. La personne n’est informée ni de l’un ni de l’autre.

Ne plus voir quelqu’un est une décision qui n’appartient qu’à vous, et elle fait partie de votre dossier. Elle figure dans [l’export](../reference/export-format.md) sous **Personnes bloquées** : c’est l’une des rares choses de ce fichier dont on pourrait vraiment vouloir une copie en partant.

## Signaler un contenu \{#reporting}

Toute publication ou réponse peut être signalée, pour l’une de six raisons. *Une personne est en danger maintenant* est lu en premier, dans l’heure ; choisissez cette raison si vous hésitez.

:::note[Un signalement se dépose et ne se relit pas, même par la personne qui l’a fait]
Aucun membre ne peut relire un signalement — ni l’auteur de la publication, ni la personne qui l’a envoyé. La personne qui a écrit la publication signalée n’apprend jamais de qui vient le signalement, et les signalements sont volontairement absents de l’export pour la même raison : une file de modération qui fuit par un téléchargement de données, c’est la même fuite avec une étape de plus.
:::

Un modérateur peut lire la file ; seul un administrateur peut y répondre. Ce sont volontairement deux autorisations différentes : ajouter un rôle et lui donner d’un même geste le pouvoir de masquer des publications, c’est ainsi qu’un rôle que personne n’a examiné finit par décider de ce que les autres peuvent dire.

Un signalement retenu masque la publication. Une décision est toujours accompagnée d’une raison écrite, car une décision que personne ne peut expliquer est une décision que personne n’ose annuler. Les deux côtés l’apprennent dans leurs notifications : la personne qui a signalé, qu’un modérateur lui donne raison ou que la publication reste en ligne, et pourquoi ; la personne qui a écrit ce qui a été masqué lit les mots que l’administrateur a écrits pour elle. Aucune des deux n’apprend qui est l’autre.

## Dans l’export \{#what-is-in-the-export}

Vos publications et vos réponses dans la communauté, les groupes que vous avez rejoints, les personnes que vous avez bloquées, vos conversations avec vos propres réglages dans chacune, et les messages envoyés **par vous**.

Les mots de l’autre personne appartiennent à son propre dossier, et ils ne figurent pas dans votre fichier.
