---
title: "Webhooks: eventos firmados para tu servidor"
description: "Los webhooks de LifeWell avisan a tu servidor de los cambios en tu registro: firma Standard Webhooks, reintentos durante algo más de un día y ejemplos."
keywords: [webhooks de lifewell, standard webhooks, verificar la firma de un webhook, reintentos de webhooks]
topics: [developers, webhooks]
sidebar_position: 5
last_update:
  date: 2026-12-26
  author: El equipo de LifeWell
sidebar_label: "Webhooks"
---

# Webhooks \{#webhooks}

Un webhook de LifeWell es un `POST` firmado a una dirección tuya, que se envía cuando algo cambia en tu registro. Eliges **Añadir una dirección** en
**Ajustes → Otras aplicaciones → Webhooks**, marcas de qué se le debe avisar y compruebas la firma de cada solicitud para saber que viene de LifeWell. LifeWell
te envía un correo cada vez que se añade una dirección.

## ¿Qué eventos existen? \{#which-events-are-there}

Los eventos llevan el nombre de una parte de tu registro y de lo que le pasó, como `person.created` o `event.deleted`. Los marcas parte por parte (personas, citas,
recuerdos, notas, listas de compras, lo que registras, medicamentos e hitos de un niño), según se añada, se cambie o se elimine algo. La versión en Markdown del
[archivo OpenAPI](./api.md#where-is-the-full-reference) los enumera todos junto a su parte; esta página no repite la lista, así que no puede quedarse atrás.

Hay un evento que siempre está: `webhook.test`, que se envía cuando pulsas **Enviar un mensaje de prueba**.

## ¿Qué direcciones se aceptan? \{#which-addresses-are-accepted}

- Solo `https://` en los puertos 443 u 8443, sin usuario ni contraseña en la dirección.
- Nunca una dirección privada o local: `localhost`, `127.0.0.1`, `10.x.x.x`, `192.168.x.x`, las direcciones de enlace local o un nombre que lleve a cualquiera de
  ellas. La comprobación se hace cuando guardas la dirección y otra vez antes de cada envío. Las redirecciones no se siguen, así que da la dirección en la que
  responde tu servidor.
- Tu servidor dispone de 10 segundos para responder.

## ¿Qué contiene una solicitud? \{#what-does-a-request-carry}

El cuerpo es JSON con tres campos: `type`, el nombre del evento; `timestamp`, cuándo ocurrió; y `data`. En la mayoría de las partes, `data` contiene los mismos
campos que envía la API. En lo que registras y en los medicamentos, y en todo lo que se elimina, contiene solo el `id`.

LifeWell sigue la especificación [Standard Webhooks](https://www.standardwebhooks.com/). Cada solicitud lleva tres encabezados:

| Encabezado | Contenido |
|---|---|
| `webhook-id` | Identificador del evento; se mantiene en los reintentos para que puedas ignorar duplicados |
| `webhook-timestamp` | Momento del envío, en segundos desde 1970 |
| `webhook-signature` | `v1,` y una firma HMAC-SHA256 en base64; puede haber varias separadas por espacios |

La clave para firmar empieza por `whsec_`. Puedes volver a verla con la misma [regla de los 10 minutos](./authentication.md#can-i-see-a-token-again) que una clave de
acceso. **Reemplazar la clave** crea una nueva y firma con las dos durante 24 horas, así que un receptor que acepta cualquiera de ellas sigue funcionando mientras la
cambias.

## ¿Cómo verifico una solicitud? \{#how-do-i-verify-a-request}

Comprueba la firma antes de analizar el cuerpo, usando exactamente los bytes recibidos. Si analizas el JSON y vuelves a serializarlo, la firma no coincidirá.

Las bibliotecas siguientes implementan Standard Webhooks: `standardwebhooks` 1.3.0 en npm y PyPI, y `standard-webhooks/standard-webhooks` 1.3.0 en Packagist, según la comprobación del 19 de noviembre de 2026.

### Node \{#node}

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

### Python \{#python}

```python
from standardwebhooks.webhooks import Webhook
wh = Webhook(os.environ["LIFEWELL_WEBHOOK_SECRET"])
payload = wh.verify(request.get_data(), dict(request.headers))
```

### PHP \{#php}

```php
$wh = new \StandardWebhooks\Webhook(getenv('LIFEWELL_WEBHOOK_SECRET'));
$payload = $wh->verify(file_get_contents('php://input'), getallheaders());
```

### Cualquier lenguaje \{#any-language}

1. `secret = base64decode(whsec value without the "whsec_" prefix)`.
2. `signed = webhook-id + "." + webhook-timestamp + "." + raw body` (los bytes exactos recibidos).
3. `expected = base64(HMAC_SHA256(secret, signed))`.
4. Compara `expected` con cada valor `v1,` de `webhook-signature` en tiempo constante. Una coincidencia basta.
5. Rechaza la solicitud si `|now − webhook-timestamp| > 300`.

## ¿Qué ocurre si mi servidor no responde? \{#what-happens-when-my-server-does-not-answer}

Cualquier `2xx` cuenta como entregado. Todo lo demás (otro estado, una redirección, un tiempo de espera agotado, una dirección rechazada) es un intento fallido, y
LifeWell vuelve a intentarlo con estos intervalos:

| Intento | Momento |
|---|---|
| 1 | De inmediato |
| 2 | Cinco segundos después |
| 3 | Cinco minutos después |
| 4 | Treinta minutos después |
| 5 | Dos horas después |
| 6 | Cinco horas después |
| 7 | Diez horas después |
| 8 | Diez horas después |

Un mensaje que agotó los ocho intentos queda marcado como **Falló** y permanece en la lista, y puedes reenviarlo tú. La dirección sigue activada.

Si no llega nada durante cinco días, o si tu servidor responde que la dirección ya no existe, LifeWell la desactiva y te envía por correo el último error y una forma
de volver a activarla. No se pierde nada de tu registro. Tu servidor dice que la dirección ya no existe con `410 Gone`, y eso la desactiva de inmediato: responde así
cuando hayas retirado la dirección a propósito.

## ¿Cómo hago una prueba y reenvío algo? \{#how-do-i-test-and-replay}

- **Enviar un mensaje de prueba** envía ahora mismo `webhook.test` a la dirección.
- **Envíos**, en cada dirección, enumera todos los mensajes: su resultado, por qué intento va, la respuesta de tu servidor, cuánto tardó y cuándo toca el próximo
  intento. Se actualiza a medida que salen los mensajes, sin recargar la página.
- **Reenviar** envía otra vez un mensaje, con el mismo `webhook-id`.
- **Pausar** detiene los envíos a una dirección hasta que pulsas **Reanudar**. Lo que cambia mientras tanto no se envía después, y tampoco lo que cambió mientras una
  dirección estaba desactivada.
