---
title: Connecter un assistant IA (MCP)
description: "Reliez Claude, ChatGPT, Claude Code ou Cursor à votre dossier LifeWell par son serveur MCP : page de connexion, suppressions confirmées, déconnexion."
keywords: [serveur MCP LifeWell, connecter Claude à LifeWell, connecteur ChatGPT, Claude Code MCP, Cursor MCP]
topics: [developers, mcp, ai]
sidebar_position: 4
last_update:
  date: 2026-12-26
  author: L’équipe LifeWell
---

# Connecter un assistant IA (MCP)

Le serveur MCP de LifeWell permet à un assistant IA de lire et de modifier votre dossier quand vous le lui demandez — *« qui, dans ma famille, fête son anniversaire ce mois-ci ? »*, *« ajoute le dentiste jeudi à 9 h 30 »*. Vous donnez une adresse à l’assistant, vous vous connectez à LifeWell, et vous cochez sur la page de connexion ce qu’il peut faire. Cela fonctionne avec Claude, ChatGPT, Claude Code, Cursor et tout autre assistant qui parle MCP.

Ce qu’il lit est transmis à l’entreprise qui le fabrique : Anthropic pour Claude et Claude Code, OpenAI pour ChatGPT, Anysphere pour Cursor. Les conditions de cette entreprise régissent ce qu’elle conserve.

## Quelle adresse utiliser ? \{#what-is-the-address}

```text
https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/mcp
```

La même adresse se trouve dans **Paramètres → Autres applications → Assistants IA**, avec un bouton pour la copier. Vous ne collez jamais de clé dans un assistant : il trouve la connexion de LifeWell à partir de cette adresse et vous y envoie.

## Comment connecter chaque assistant ? \{#how-do-i-connect-each-assistant}

Les menus de ces applications changent selon les versions. Si les étapes ci-dessous ne correspondent plus à votre écran, cherchez **Connecteurs** dans leurs paramètres.

### Claude

1. Dans Claude, ouvrez **Paramètres → Connecteurs**, puis choisissez **Ajouter un connecteur personnalisé**.
2. Nommez-le LifeWell et collez l’adresse ci-dessus.
3. Claude ouvre une page LifeWell pour demander ce qu’il peut voir et modifier. Cochez uniquement les accès souhaités, puis appuyez sur **Autoriser**.

### ChatGPT

1. Dans ChatGPT, ouvrez **Paramètres → Applications et connecteurs**, puis choisissez **Créer**. Certains comptes doivent d’abord activer le mode développeur.
2. Nommez-le LifeWell, collez l’adresse ci-dessus et conservez OAuth comme méthode de connexion.
3. ChatGPT vous dirige vers la page de connexion de LifeWell. Cochez les accès souhaités, puis appuyez sur **Autoriser**.

### Claude Code

```bash
claude mcp add --transport http lifewell https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/mcp
```

Lancez ensuite Claude Code, saisissez `/mcp`, choisissez **lifewell**, puis **Authenticate**. Votre navigateur ouvre la page de connexion de LifeWell. Cochez les accès souhaités, puis appuyez sur **Autoriser**.

### Cursor

Dans Cursor, ouvrez **Settings → MCP**, puis choisissez **Add new MCP server**. Collez ce texte dans le fichier qui s’ouvre et enregistrez-le :

```json
{
  "mcpServers": {
    "lifewell": {
      "url": "https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/mcp"
    }
  }
}
```

Cursor signale que lifewell nécessite une connexion. Appuyez dessus, cochez les accès souhaités sur la page de LifeWell, puis appuyez sur **Autoriser**.

## Que demande la page de connexion ? \{#what-does-the-consent-page-ask}

Avant qu’un assistant n’atteigne votre dossier, LifeWell vous montre, à l’adresse `https://lifewellapp.com/oauth/consent` :

- **quelle application fait la demande**, et l’adresse vers laquelle elle vous renverra. Si ce n’est pas de là que vous venez, appuyez sur **Refuser** ;
- **le compte LifeWell concerné** — à vérifier si vous en avez plusieurs ;
- ce que vous pouvez lui permettre, sous **Peut voir**, **Peut ajouter et modifier** et **Peut supprimer**, écrit en phrases, chacune avec sa propre case à cocher. Ce que l’application peut voir est coché à l’ouverture de la page : décochez ce dont elle n’a pas besoin. Les deux autres parties, c’est à vous de les cocher ;
- un nom que vous donnez à la connexion ;
- **Autoriser** et **Refuser**, côte à côte.

Quand la [connexion en deux étapes](./two-step-sign-in.md) est activée, connecter un assistant demande un code. Seule exception : un navigateur que vous avez demandé à LifeWell de mémoriser, si l’assistant ne peut que lire. Rien n’est autorisé à votre place : chaque nouvelle connexion passe par cette page.

L’assistant ne voit que les outils que vos choix permettent. Cochez seulement ce qu’il peut voir, et il n’a aucun moyen de modifier quoi que ce soit.

## Comment les suppressions sont-elles traitées ? \{#how-are-deletes-handled}

Un assistant peut **préparer** une suppression ; **l’exécuter** n’appartient qu’à vous. Quand vous lui demandez de supprimer quelque chose, il montre ce qui disparaîtrait et vous donne un lien vers LifeWell. Vous confirmez là, dans LifeWell, dans les 10 minutes, sinon rien n’est supprimé. Quand la connexion en deux étapes est activée, confirmer demande un nouveau code. Une phrase cachée dans une page web ou dans un document collé ne peut pas amener l’assistant à supprimer une partie de votre dossier, car il ne peut pas confirmer sa propre demande.

Cela ne vaut que si vous avez coché, sur la page de connexion, quelque chose qu’il peut supprimer. Sinon, l’assistant ne peut même pas préparer une suppression.

## Comment déconnecter un assistant ? \{#how-do-i-disconnect-an-assistant}

Ouvrez **Paramètres → Autres applications → Applications connectées** et appuyez deux fois sur **Déconnecter**, sur sa ligne. Son accès cesse à la prochaine requête qu’il envoie. La liste indique ce que chaque application peut faire, quand elle s’est connectée et quand elle a servi pour la dernière fois ; une nouvelle connexion y apparaît dès que vous l’autorisez. LifeWell vous envoie aussi un e-mail quand une application se connecte. Pour changer ce qu’un assistant peut faire, déconnectez-le, puis reconnectez-le.

## Pourquoi cela ne fonctionne-t-il pas ? \{#why-is-it-not-working}

| Ce que vous voyez | Que faire |
|---|---|
| L’assistant vous demande de vous reconnecter | Sa connexion a expiré. Reconnectez-vous à LifeWell depuis l’assistant |
| Il dit qu’il lui manque une permission | Elle ne lui a pas été donnée. Déconnectez-le, reconnectez-le, et cochez-la sur la page de connexion |
| LifeWell a disparu de sa liste d’outils, ou chaque appel échoue | L’assistant a été déconnecté. Regardez **Applications connectées**, puis reconnectez-le si vous voulez le retrouver |
| Une suppression n’a rien fait | Elle n’a pas été confirmée dans LifeWell dans les 10 minutes. Refaites la demande |
| Vous voulez savoir ce qu’il a fait | **Applications connectées** indique quand chaque application a servi pour la dernière fois |
