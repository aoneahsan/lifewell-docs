---
title: Clés d’accès et authentification
description: "Comment un script ou une application prouve son droit de lire votre dossier LifeWell : clés d’accès, portées, OAuth, limites de débit, codes d’erreur."
keywords: [clé d’accès LifeWell, clé API LifeWell, authentification API LifeWell, OAuth LifeWell, portées API, limites de débit]
topics: [developers, api, security]
sidebar_position: 2
last_update:
  date: 2026-12-26
  author: L’équipe LifeWell
---

# Clés d’accès et authentification

Une clé d’accès, que d’autres produits appellent jeton d’accès personnel, est un long secret que vous créez dans **Paramètres → Autres applications** et que vous envoyez avec chaque requête à l’API, sous la forme `Authorization: Bearer <key>`. Elle a les portées que vous avez cochées, elle expire à la date que vous avez choisie, et deux appuis suffisent pour la supprimer. Une application qui veut se connecter en votre nom passe par OAuth : vous ne lui remettez donc jamais de clé.

## Comment créer une clé ? \{#how-do-i-create-a-token}

1. Ouvrez **Paramètres → Autres applications → Clés d’accès**, puis choisissez **Créer une clé**.
2. Dites quel programme l’utilisera. *Calendrier de la cuisine* vous en dira plus, un jour, que *clé 1*.
3. Cochez ce qu’il pourra voir et modifier, et choisissez quand la clé expire.
4. LifeWell affiche la clé, avec un bouton pour la copier. Mettez-la en lieu sûr avant de quitter la page.

Créer une clé exige une connexion qui date de moins de 10 minutes. Si la vôtre est plus ancienne, LifeWell vous demande de vous reconnecter, puis vous ramène au même endroit.

La liste affiche ensuite, pour chaque clé, son nom, ce qu’elle peut faire, ses premiers caractères, sa date de création, sa dernière utilisation et sa date d’expiration. Elle ne montre jamais la clé entière. LifeWell vous envoie un e-mail à chaque création de clé : une clé qui ne viendrait pas de vous ne passe donc pas inaperçue.

## Puis-je revoir une clé ? \{#can-i-see-a-token-again}

Oui, dans les **10 minutes qui suivent une connexion**. Choisissez **Révéler** sur la ligne de la clé :

- **Connexion de moins de 10 minutes** — la clé s’affiche.
- **Connexion plus ancienne** — LifeWell vous le dit et propose **Se reconnecter pour l’afficher**, ce qui vous ramène à la même page.
- **Connexion en deux étapes activée** — un code de votre application d’authentification remplace la nouvelle connexion. Le code saisi pour vous connecter compte pendant 10 minutes ; un navigateur dispensé de code ne compte pas.

Ne pas avoir à se reconnecter pendant des jours est commode, et c’est aussi exactement à quoi ressemble un ordinateur portable volé. Une connexion récente prouve que la demande vient bien de vous. L’affichage est limité à 10 fois par heure, et chaque affichage est enregistré sur votre compte. Une clé n’est jamais envoyée par e-mail.

## Que signifient les portées ? \{#what-do-the-scopes-mean}

Chaque partie de votre dossier a jusqu’à trois portées :

| Portée | Permet à la clé de |
|---|---|
| `<part>:read` | Lire cette partie de votre dossier |
| `<part>:write` | La lire, y ajouter et la modifier |
| `<part>:delete` | Y supprimer des éléments |

Voici ces parties, telles que la page les nomme :

| Partie de votre dossier | Dans une portée | Portées possibles |
|---|---|---|
| Personnes et arbre familial | `people` | lecture, écriture, suppression |
| Rendez-vous et réunions | `calendar` | lecture, écriture, suppression |
| Souvenirs | `memories` | lecture, écriture, suppression |
| Notes | `notes` | lecture, écriture, suppression |
| Listes de courses | `shopping` | lecture, écriture, suppression |
| Vos suivis | `readings` | lecture, écriture |
| Médicaments | `medications` | lecture, écriture |
| Premières fois d’un enfant | `milestones` | lecture, écriture |
| Votre compte | `account` | lecture : votre nom, votre offre et votre langue |

Rien d’autre ne peut être atteint. Votre journal, vos photos, vos conversations et ce que d’autres personnes partagent avec vous n’ont pas de portée.

**La suppression n’est jamais sous-entendue.** L’écriture ne comprend pas la suppression, et les portées de suppression sont à part sur l’écran, désactivées tant que vous n’en cochez pas une. Une clé qui en possède une supprime aussitôt, sans vous demander de confirmer. Les portées d’une clé ne s’élargissent jamais après sa création : s’il vous en faut plus, créez une nouvelle clé et supprimez l’ancienne. Aucune clé ne peut recevoir une permission d’administration.

## Combien de temps une clé dure-t-elle ? \{#how-long-does-a-token-last}

Vous choisissez **30 jours, 90 jours ou un an**. Pour une clé qui ne fait que lire, il y a aussi **Jamais**. LifeWell vous envoie un e-mail une semaine avant l’expiration d’une clé. Après cette date, la clé ne fonctionne plus, et les requêtes faites avec elle reçoivent `401`.

## Comment remplacer ou supprimer une clé ? \{#how-do-i-replace-or-revoke-a-token}

- **Remplacer** crée une nouvelle clé avec le même nom et les mêmes portées. L’ancienne fonctionne encore 24 heures, sans jamais dépasser sa propre date d’expiration : vous avez donc le temps de la remplacer dans votre script. La nouvelle expire au bout de 90 jours, quelle que soit la durée de l’ancienne ; une clé qui n’expire jamais est remplacée par une clé qui n’expire jamais.
- **Supprimer** arrête une clé aussitôt. La requête suivante faite avec elle reçoit `401`. Appuyez deux fois pour confirmer ; aucune boîte de dialogue ne s’ouvre.

Supprimer votre compte LifeWell met fin en même temps à chaque clé, application connectée, webhook et flux.

## Comment une application se connecte-t-elle sans clé ? \{#how-does-an-app-connect-without-a-token}

Par OAuth 2.1, comme un assistant IA. L’application vous envoie sur la page de connexion de LifeWell, à l’adresse `https://lifewellapp.com/oauth/consent`, qui affiche :

- le nom de l’application et l’adresse de retour ;
- le compte LifeWell concerné ;
- ce qu’elle peut voir, ce qu’elle peut ajouter et modifier, et ce qu’elle peut supprimer, avec une case à cocher pour chaque élément. Ce qu’elle peut voir est coché à l’ouverture de la page ; le reste ne l’est pas ;
- un nom que vous donnez à la connexion, pour en distinguer deux facilement ;
- **Autoriser** et **Refuser**, côte à côte.

Quand la connexion en deux étapes est activée, connecter une application demande un code. Seule exception : un navigateur que vous avez demandé à LifeWell de mémoriser, si l’application ne peut que lire. L’application figure ensuite dans **Paramètres → Autres applications → Applications connectées**, où vous pouvez la déconnecter. La déconnexion met fin à son accès dès la requête suivante, et non au moment où sa connexion en cours aurait expiré. Une application qui demande à l’API de supprimer quelque chose reçoit un lien, pas une suppression : rien ne disparaît tant que vous ne l’avez pas confirmé dans LifeWell. Plus de détails sur la page de connexion : [Assistants IA (MCP)](./mcp.md#what-does-the-consent-page-ask).

## Quelles sont les limites de débit ? \{#what-are-the-rate-limits}

Chaque clé et chaque application connectée peut envoyer 120 requêtes par minute. S’y ajoute, pour tout votre compte, un total quotidien qui dépend de votre offre — 5 000 par jour avec Free, 50 000 avec Pro et Family — partagé par toutes vos clés et applications : en créer davantage ne l’augmente donc jamais. **Limites de votre offre**, dans Paramètres → Autres applications, affiche ce total pour votre offre. Chaque réponse à une clé ou à une application valable porte :

| En-tête | Signification |
|---|---|
| `RateLimit-Limit` | Requêtes autorisées dans la période actuelle |
| `RateLimit-Remaining` | Requêtes encore possibles |
| `RateLimit-Reset` | Secondes avant la prochaine période |

Au-delà, l’API répond `429` avec l’en-tête `Retry-After`. Attendez le nombre de secondes indiqué avant de réessayer.

Un grand nombre de requêtes envoyées au même instant peut aussi recevoir un `546` de la plateforme d’hébergement, avant que LifeWell ne voie la requête. Envoyez les requêtes l’une après l’autre, ou quelques-unes à la fois, et réessayez une seconde après un `546`.

## À quoi ressemble une erreur ? \{#what-does-an-error-look-like}

Toutes les routes renvoient les erreurs sous la même forme :

```json
{
  "error": {
    "code": "scope_required",
    "message": "This credential needs the people:write permission.",
    "details": { "scope": "people:write" },
    "correlation_id": "…"
  }
}
```

C’est sur `code` que votre programme doit se fonder ; `message` s’adresse aux personnes et peut être reformulé. Citez `correlation_id` si vous nous écrivez à propos d’un `500` — c’est ainsi que nous retrouvons cette requête, et rien d’autre.

| Statut | `code` | Signifie le plus souvent |
|---|---|---|
| `400` | `invalid_request` | Un champ, un filtre ou le corps de la requête n’est pas valable ; `details` dit souvent lequel |
| `401` | `invalid_token` | Pas de clé, une clé erronée, ou une clé supprimée ou expirée |
| `403` | `scope_required` | Il manque à la clé une portée dont la requête a besoin ; `details` la nomme |
| `404` | `not_found` | Aucun élément avec cet identifiant dans votre dossier — la réponse est la même s’il appartient à quelqu’un d’autre |
| `405` | `method_not_allowed` | Cette partie de votre dossier n’accepte pas ce type de requête |
| `409` | `conflict` | L’élément existe déjà, ou l’une des règles de LifeWell le refuse ; `message` dit ce qu’il en est |
| `413` | `payload_too_large` | Le corps de la requête dépasse 64 Ko |
| `429` | `rate_limited` | Limite de débit atteinte ; voir `Retry-After` |
| `500` | `internal` | Quelque chose s’est mal passé de notre côté |
