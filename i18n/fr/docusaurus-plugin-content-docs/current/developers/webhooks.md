---
title: "Webhooks : des événements signés pour votre serveur"
description: "Les webhooks de LifeWell préviennent votre serveur d’un changement dans votre dossier : messages signés, essais répétés pendant plus d’un jour, exemples."
keywords: [webhooks LifeWell, Standard Webhooks, vérification de signature d’un webhook, nouveaux essais d’un webhook]
topics: [developers, webhooks]
sidebar_position: 5
last_update:
  date: 2026-12-26
  author: L’équipe LifeWell
sidebar_label: "Webhooks"
---

# Webhooks

Un webhook LifeWell est une requête `POST` signée, envoyée à une adresse qui vous appartient quand quelque chose change dans votre dossier. Vous choisissez **Ajouter une adresse** dans **Paramètres → Autres applications → Webhooks**, vous cochez ce qui doit lui être signalé, et vous vérifiez la signature de chaque requête pour savoir qu’elle vient bien de LifeWell. LifeWell vous envoie un e-mail chaque fois qu’une adresse est ajoutée.

## Quels événements existent ? \{#which-events-are-there}

Un événement porte le nom d’une partie de votre dossier et de ce qui lui est arrivé, comme `person.created` ou `event.deleted`. Vous les cochez partie par partie — personnes, rendez-vous, souvenirs, notes, listes de courses, vos suivis, médicaments et premières fois d’un enfant — selon ce qui est ajouté, modifié ou supprimé. La version Markdown du [fichier OpenAPI](./api.md#where-is-the-full-reference) les énumère tous, chacun à côté de sa partie ; cette page ne recopie pas la liste, et ne peut donc pas prendre de retard sur elle.

Un événement existe toujours : `webhook.test`, envoyé quand vous appuyez sur **Envoyer un message de test**.

## Quelles adresses sont acceptées ? \{#which-addresses-are-accepted}

- Uniquement `https://`, sur le port 443 ou 8443, sans nom d’utilisateur ni mot de passe dans l’adresse.
- Jamais une adresse privée ou locale — `localhost`, `127.0.0.1`, `10.x.x.x`, `192.168.x.x`, les adresses de lien local, ou un nom qui mène à l’une d’elles. La vérification a lieu quand vous enregistrez l’adresse, puis avant chaque envoi. Les redirections ne sont pas suivies : indiquez donc l’adresse à laquelle votre serveur répond.
- Votre serveur a 10 secondes pour répondre.

## Que contient une requête ? \{#what-does-a-request-carry}

Le corps est en JSON, avec trois champs : `type`, le nom de l’événement ; `timestamp`, le moment où il s’est produit ; et `data`. Pour la plupart des parties, `data` contient les mêmes champs que ceux envoyés par l’API. Pour vos suivis et vos médicaments, et pour tout ce qui est supprimé, il ne contient que l’`id`.

LifeWell suit la spécification [Standard Webhooks](https://www.standardwebhooks.com/). Chaque requête comporte trois en-têtes :

| En-tête | Contenu |
|---|---|
| `webhook-id` | L’identifiant de l’événement. Il reste le même à chaque nouvel essai : utilisez-le pour ignorer une répétition |
| `webhook-timestamp` | Le moment de l’envoi, en secondes depuis 1970 |
| `webhook-signature` | `v1,` et une signature HMAC-SHA256 en base64 ; il peut y en avoir plusieurs, séparées par des espaces |

Le secret de signature commence par `whsec_`. Vous pouvez le revoir selon la même [règle des 10 minutes](./authentication.md#can-i-see-a-token-again) qu’une clé. **Remplacer le secret** en crée un nouveau et signe avec les deux pendant 24 heures : un serveur qui accepte l’un ou l’autre continue donc de fonctionner pendant que vous faites l’échange.

## Comment vérifier une requête ? \{#how-do-i-verify-a-request}

Vérifiez avant de décoder, à partir des octets exacts que vous avez reçus. Un corps JSON décodé puis réécrit ne correspondra plus à sa signature.

Les bibliothèques ci-dessous sont celles de Standard Webhooks : `standardwebhooks` 1.3.0 sur npm et PyPI et `standard-webhooks/standard-webhooks` 1.3.0 sur Packagist, vérifiées le 19 novembre 2026.

### Node

```js
import { Webhook } from 'standardwebhooks';

const wh = new Webhook(process.env.LIFEWELL_WEBHOOK_SECRET);   // la valeur whsec_…

app.post('/hooks/lifewell', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = wh.verify(req.body, req.headers);                  // rejette une mauvaise signature ou un ancien horodatage
  } catch {
    return res.sendStatus(400);
  }
  if (alreadyHandled(req.headers['webhook-id'])) return res.sendStatus(200);
  queue.add(event);                                            // répondre vite, traiter ensuite
  res.sendStatus(200);
});
```

### Python

```python
from standardwebhooks.webhooks import Webhook
wh = Webhook(os.environ["LIFEWELL_WEBHOOK_SECRET"])
payload = wh.verify(request.get_data(), dict(request.headers))
```

### PHP

```php
$wh = new \StandardWebhooks\Webhook(getenv('LIFEWELL_WEBHOOK_SECRET'));
$payload = $wh->verify(file_get_contents('php://input'), getallheaders());
```

### Dans n’importe quel langage \{#any-language}

1. `secret = base64decode(valeur whsec sans le préfixe "whsec_")`.
2. `signed = webhook-id + "." + webhook-timestamp + "." + corps brut` (les octets exacts reçus).
3. `expected = base64(HMAC_SHA256(secret, signed))`.
4. Comparez `expected` à chaque valeur `v1,` de `webhook-signature` en temps constant ; une correspondance suffit.
5. Refusez si `|maintenant − webhook-timestamp| > 300`.

## Que se passe-t-il quand mon serveur ne répond pas ? \{#what-happens-when-my-server-does-not-answer}

Tout statut `2xx` compte comme reçu. Tout le reste — un autre statut, une redirection, un délai dépassé, une adresse refusée — est un essai manqué, et LifeWell recommence selon ce calendrier :

| Essai | Envoyé |
|---|---|
| 1 | Immédiatement |
| 2 | 5 secondes plus tard |
| 3 | 5 minutes plus tard |
| 4 | 30 minutes plus tard |
| 5 | 2 heures plus tard |
| 6 | 5 heures plus tard |
| 7 | 10 heures plus tard |
| 8 | 10 heures plus tard |

Un message qui a épuisé ses huit essais est marqué **Échec** et reste dans la liste, et vous pouvez le renvoyer vous-même. L’adresse reste active.

Si rien ne passe pendant cinq jours, ou si votre serveur répond que l’adresse n’existe plus, celle-ci est désactivée et vous recevez par e-mail la dernière erreur, avec un moyen de la réactiver. Votre dossier reste intact. Votre serveur signale que l’adresse n’existe plus avec `410 Gone`, et cela la désactive aussitôt : répondez ainsi quand vous avez volontairement retiré l’adresse.

## Comment tester, et renvoyer un message ? \{#how-do-i-test-and-replay}

- **Envoyer un message de test** envoie `webhook.test` à l’adresse immédiatement.
- **Messages envoyés**, sur chaque adresse, énumère tous les messages : le résultat, le numéro de l’essai, la réponse de votre serveur, la durée et le moment du prochain essai. La liste se met à jour à mesure que les messages partent, sans recharger la page.
- **Renvoyer** envoie de nouveau un message, avec le même `webhook-id`.
- **Mettre en pause** arrête les envois vers une adresse jusqu’à ce que vous appuyiez sur **Reprendre**. Ce qui change entre-temps n’est pas envoyé ensuite, pas plus que ce qui a changé pendant qu’une adresse était désactivée.
