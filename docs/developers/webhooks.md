---
title: "Webhooks: signed events for your server"
description: "LifeWell webhooks tell your server when something in your record changes, signed with Standard Webhooks and retried for just over a day, with sample code."
keywords: [lifewell webhooks, standard webhooks, webhook signature verification, webhook retries]
topics: [developers, webhooks]
sidebar_position: 5
last_update:
  date: 2026-12-26
  author: The LifeWell team
sidebar_label: "Webhooks"
---

# Webhooks

A LifeWell webhook is a signed `POST` to an address you own, sent when something in your record changes.
You choose **Add an address** under **Settings → Other apps → Webhooks**, tick what it should be told about, and check
the signature on every request so you know it came from LifeWell. LifeWell emails you whenever an address is added.

## Which events are there?

Events are named after a part of your record and what happened to it, such as `person.created` or `event.deleted`.
You tick them part by part — people, appointments, memories, notes, shopping lists, what you track, medicines and a
child's firsts — for what is added, changed or removed. The Markdown version of the
[OpenAPI file](./api.md#where-is-the-full-reference) lists every one beside its part; this page does not repeat the
list, so it cannot fall behind.

One event is always there: `webhook.test`, sent when you press **Send a test message**.

## Which addresses are accepted?

- `https://` only, on port 443 or 8443, with no user name or password in the address.
- Never a private or local address — `localhost`, `127.0.0.1`, `10.x.x.x`, `192.168.x.x`, link-local
  addresses, or a name that resolves to any of them. The check runs when you save the address and again
  before every send. Redirects are not followed, so give the address your server answers on.
- Your server has 10 seconds to answer.

## What does a request carry?

The body is JSON with three fields: `type`, the name of the event; `timestamp`, when it happened; and `data`. For most
parts `data` holds the same fields the API sends. For what you track and for medicines, and for anything removed, it
holds only the `id`.

LifeWell follows the [Standard Webhooks](https://www.standardwebhooks.com/) specification. Each request has
three headers:

| Header | Holds |
|---|---|
| `webhook-id` | The event's id. It stays the same on every retry, so use it to ignore a repeat |
| `webhook-timestamp` | When it was sent, in seconds since 1970 |
| `webhook-signature` | `v1,` and a base64 HMAC-SHA256 signature; there may be more than one, separated by spaces |

The signing secret starts `whsec_`. You can see it again under the same
[10-minute rule](./authentication.md#can-i-see-a-token-again) as a key. **Replace the secret** makes a new one and
signs with both for 24 hours, so a receiver that accepts either keeps working while you swap it in.

## How do I verify a request?

Verify before you parse, using the exact bytes you received. A JSON body that has been parsed and
re-serialised will not match its signature.

The libraries below are the Standard Webhooks ones — `standardwebhooks` 1.3.0 on npm and PyPI, and
`standard-webhooks/standard-webhooks` 1.3.0 on Packagist, as checked on 19 November 2026.

### Node

```js
import { Webhook } from 'standardwebhooks';

const wh = new Webhook(process.env.LIFEWELL_WEBHOOK_SECRET);   // the whsec_… value

app.post('/hooks/lifewell', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = wh.verify(req.body, req.headers);                  // throws on a bad signature or old timestamp
  } catch {
    return res.sendStatus(400);
  }
  if (alreadyHandled(req.headers['webhook-id'])) return res.sendStatus(200);
  queue.add(event);                                            // answer fast, work later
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

### Any language

1. `secret = base64decode(whsec value without the "whsec_" prefix)`.
2. `signed = webhook-id + "." + webhook-timestamp + "." + raw body` (the exact bytes received).
3. `expected = base64(HMAC_SHA256(secret, signed))`.
4. Compare `expected` to each `v1,` value in `webhook-signature`, in constant time; any match passes.
5. Refuse when `|now − webhook-timestamp| > 300`.

## What happens when my server does not answer?

Any `2xx` counts as delivered. Anything else — another status, a redirect, a timeout, a refused address — is a
failed attempt, and LifeWell tries again on this schedule:

| Attempt | Sent |
|---|---|
| 1 | At once |
| 2 | 5 seconds later |
| 3 | 5 minutes later |
| 4 | 30 minutes later |
| 5 | 2 hours later |
| 6 | 5 hours later |
| 7 | 10 hours later |
| 8 | 10 hours later |

A message that has used all eight attempts is marked **Failed** and stays in the list, and you can send it again
yourself. The address stays on.

If nothing gets through for five days, or your server answers that the address is gone, LifeWell turns it off and
emails you the last error with a way to turn it back on. Nothing in your record is lost. Your server says the address
is gone with `410 Gone`, and that turns it off at once: answer with it when you have retired the address on purpose.

## How do I test, and send something again? \{#how-do-i-test-and-replay}

- **Send a test message** sends `webhook.test` to the address now.
- **What was sent**, on each address, lists every message: its result, which try it is on, your server's answer, how
  long it took, and when the next try is due. It updates as messages go out, without reloading.
- **Send again** sends one message again, with the same `webhook-id`.
- **Pause** stops sending to an address until you press **Resume**. What changes in the meantime is not sent
  afterwards, and neither is what changed while an address was turned off.
