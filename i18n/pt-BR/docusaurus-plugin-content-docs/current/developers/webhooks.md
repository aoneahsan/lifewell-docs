---
title: "Webhooks: eventos assinados para seu servidor"
description: "Os webhooks do LifeWell avisam seu servidor quando algo muda no seu registro: assinados com Standard Webhooks, com novas tentativas e exemplos de código."
keywords: [webhooks do LifeWell, standard webhooks, verificar a assinatura de um webhook, novas tentativas de webhook]
topics: [developers, webhooks]
sidebar_position: 5
last_update:
  date: 2026-12-26
  author: Equipe LifeWell
sidebar_label: "Webhooks"
---

# Webhooks

Um webhook do LifeWell é um `POST` assinado para um endereço seu, enviado quando algo muda no seu registro. Você escolhe **Adicionar um endereço** em **Configurações → Outros aplicativos → Webhooks**, marca sobre o que ele deve receber avisos e confere a assinatura de cada solicitação para saber que ela veio do LifeWell. O LifeWell envia um e-mail a você sempre que um endereço é adicionado.

## Quais eventos existem?

O nome de cada evento vem de uma parte do seu registro e do que aconteceu com ela, como `person.created` ou `event.deleted`. Você marca os eventos parte por parte (pessoas, compromissos, memórias, notas, listas de compras, o que você acompanha, medicamentos e as primeiras vezes de uma criança), para o que é adicionado, alterado ou removido. A versão em Markdown do [arquivo OpenAPI](./api.md#where-is-the-full-reference) lista todos ao lado da parte a que pertencem; esta página não repete a lista, então não tem como ficar desatualizada.

Um evento está sempre lá: `webhook.test`, enviado quando você toca em **Enviar mensagem de teste**.

## Quais endereços são aceitos?

- Somente `https://`, na porta 443 ou 8443, sem nome de usuário nem senha no endereço.
- Nunca um endereço privado ou local: `localhost`, `127.0.0.1`, `10.x.x.x`, `192.168.x.x`, endereços link-local ou um nome que leve a qualquer um deles. A verificação acontece quando você salva o endereço e de novo antes de cada envio. Redirecionamentos não são seguidos, então informe o endereço em que seu servidor responde.
- Seu servidor tem 10 segundos para responder.

## O que uma solicitação traz?

O corpo é um JSON com três campos: `type`, o nome do evento; `timestamp`, quando ele aconteceu; e `data`. Para a maioria das partes, `data` tem os mesmos campos que a API envia. Para o que você acompanha e para medicamentos, e para tudo o que é removido, tem só o `id`.

O LifeWell segue a especificação [Standard Webhooks](https://www.standardwebhooks.com/). Cada solicitação tem três cabeçalhos:

| Cabeçalho | O que contém |
|---|---|
| `webhook-id` | O id do evento. É o mesmo em todas as novas tentativas, então use-o para ignorar uma repetição |
| `webhook-timestamp` | Quando foi enviado, em segundos desde 1970 |
| `webhook-signature` | `v1,` e uma assinatura HMAC-SHA256 em base64; pode haver mais de uma, separadas por espaços |

O segredo de assinatura começa com `whsec_`. Você pode vê-lo de novo pela mesma [regra dos 10 minutos](./authentication.md#can-i-see-a-token-again) que vale para uma chave. **Substituir o segredo** cria um novo e assina com os dois por 24 horas; assim, um servidor que aceita qualquer um deles continua funcionando enquanto você faz a troca.

## Como verifico uma solicitação?

Verifique antes de interpretar o corpo, usando exatamente os bytes que você recebeu. Um corpo JSON que foi interpretado e gravado de novo não vai corresponder à assinatura.

As bibliotecas abaixo são as do Standard Webhooks: `standardwebhooks` 1.3.0 no npm e no PyPI e `standard-webhooks/standard-webhooks` 1.3.0 no Packagist, conferidas em 19 de novembro de 2026.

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

### Qualquer linguagem

1. `secret = base64decode(whsec value without the "whsec_" prefix)`: o valor sem o prefixo.
2. `signed = webhook-id + "." + webhook-timestamp + "." + raw body`: o corpo bruto, com exatamente os bytes recebidos.
3. `expected = base64(HMAC_SHA256(secret, signed))`.
4. Compare `expected` com cada valor `v1,` de `webhook-signature`, em tempo constante; basta um deles corresponder.
5. Recuse quando `|now − webhook-timestamp| > 300`.

## O que acontece quando meu servidor não responde?

Qualquer `2xx` conta como entregue. Qualquer outra coisa (outro status, um redirecionamento, uma demora maior que o limite, um endereço recusado) é uma tentativa que falhou, e o LifeWell tenta de novo neste ritmo:

| Tentativa | Envio |
|---|---|
| 1 | Na hora |
| 2 | 5 segundos depois |
| 3 | 5 minutos depois |
| 4 | 30 minutos depois |
| 5 | 2 horas depois |
| 6 | 5 horas depois |
| 7 | 10 horas depois |
| 8 | 10 horas depois |

Uma mensagem que já usou as oito tentativas é marcada como **Falhou** e continua na lista, e você pode enviá-la de novo. O endereço continua ativado.

Se nada chegar durante cinco dias, ou se seu servidor responder que o endereço não existe mais, o LifeWell o desativa e envia a você por e-mail o último erro, com uma forma de reativá-lo. Nada do seu registro se perde. Seu servidor diz que o endereço não existe mais com `410 Gone`, e isso o desativa na hora: responda assim quando você tiver aposentado o endereço de propósito.

## Como faço um teste e envio algo de novo? \{#how-do-i-test-and-replay}

- **Enviar mensagem de teste** envia `webhook.test` ao endereço agora.
- **O que foi enviado**, em cada endereço, lista todas as mensagens: o resultado, em que tentativa ela está, a resposta do seu servidor, quanto tempo levou e quando é a próxima tentativa. A lista se atualiza conforme as mensagens saem, sem recarregar a página.
- **Enviar novamente** envia uma mensagem mais uma vez, com o mesmo `webhook-id`.
- **Pausar** interrompe o envio a um endereço até você tocar em **Retomar**. O que muda nesse meio-tempo não é enviado depois, nem o que mudou enquanto um endereço estava desativado.
