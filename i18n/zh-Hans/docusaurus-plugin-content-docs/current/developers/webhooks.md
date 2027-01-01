---
title: "Webhook：发给您服务器的签名事件"
description: "记录有了变化，LifeWell 的 Webhook 就告诉您的服务器：按 Standard Webhooks 签名，没有送达会重试一天多，附示例代码。"
keywords: [lifewell webhook, standard webhooks, webhook 签名验证, webhook 重试]
topics: [developers, webhooks]
sidebar_position: 5
last_update:
  date: 2026-12-26
  author: LifeWell 团队
sidebar_label: "Webhook"
---

# Webhook

LifeWell 的 Webhook，是一个带签名的 `POST`：您的记录有了变化，它就发到您自己的一个地址。您在**设置 → 其他应用 → Webhook** 里选择**添加地址**，勾选在什么情况下通知它，再核对每个请求的签名，这样就知道它来自 LifeWell。每次有地址添加进来，LifeWell 都会给您发邮件。

## 有哪些事件？

事件的名称，由您记录的一个部分和它发生的事组成，例如 `person.created` 或 `event.deleted`。您按部分来勾选：人物、预约、回忆、笔记、购物清单、记录工具、药物和孩子的第一次，每个部分都分添加、更改和删除。[OpenAPI 文件](./api.md#where-is-the-full-reference)的 Markdown 版，在每个部分旁边写出了它的全部事件；本页不重复那份清单，也就不会落在后面。

有一个事件永远都在：`webhook.test`，在您点击**发送测试消息**时发出。

## 接受哪些地址？

- 只接受 `https://`，端口为 443 或 8443，地址里不能有用户名或密码。
- 从不接受内网或本机的地址：`localhost`、`127.0.0.1`、`10.x.x.x`、`192.168.x.x`、链路本地地址，或解析到其中任何一个的域名。保存地址时检查一次，每次发送之前再检查一次。LifeWell 不跟随重定向，所以请填写您的服务器直接响应的那个地址。
- 您的服务器有 10 秒钟来响应。

## 一个请求里有什么？

请求体是 JSON，有三个字段：`type`，事件的名称；`timestamp`，它发生的时间；还有 `data`。对多数部分来说，`data` 里的字段和 API 发送的一样。记录工具和药物，以及任何被删除的内容，里面只有 `id`。

LifeWell 遵循 [Standard Webhooks](https://www.standardwebhooks.com/) 规范。每个请求有三个请求头：

| 请求头 | 内容 |
|---|---|
| `webhook-id` | 事件的 id。每次重试都不变，可以用它来忽略重复的消息 |
| `webhook-timestamp` | 发送的时间，从 1970 年起算的秒数 |
| `webhook-signature` | `v1,` 加上 base64 的 HMAC-SHA256 签名；可能不止一个，用空格隔开 |

签名密钥以 `whsec_` 开头。想再看一次，和访问密钥一样，要遵守 [10 分钟规则](./authentication.md#can-i-see-a-token-again)。**更换密钥**会创建一个新的，并在 24 小时内用新旧两个一起签名；接收端只要认其中一个，在您换上新的这段时间里，就一直能用。

## 怎样核对一个请求？

请先核对，再解析，而且要用您收到的原始字节。JSON 请求体解析之后再重新序列化，就和它的签名对不上了。

下面用的是 Standard Webhooks 自己的库：npm 和 PyPI 上的 `standardwebhooks` 1.3.0，以及 Packagist 上的 `standard-webhooks/standard-webhooks` 1.3.0，核对于 2026年11月19日。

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

### 任何语言

1. `secret = base64decode(whsec value without the "whsec_" prefix)`。
2. `signed = webhook-id + "." + webhook-timestamp + "." + raw body`（收到的原始字节）。
3. `expected = base64(HMAC_SHA256(secret, signed))`。
4. 用恒定时间的方式，把 `expected` 和 `webhook-signature` 里的每个 `v1,` 值比较；有一个相符，就算通过。
5. `|now − webhook-timestamp| > 300` 时，请拒绝。

## 我的服务器没有响应时，会怎样？

任何 `2xx` 都算送达。其他的，不管是别的状态、重定向、超时，还是地址被拒绝，都算一次失败，LifeWell 会按下面的时间再试：

| 第几次 | 什么时候发送 |
|---|---|
| 1 | 马上 |
| 2 | 再过 5 秒 |
| 3 | 再过 5 分钟 |
| 4 | 再过 30 分钟 |
| 5 | 再过 2 小时 |
| 6 | 再过 5 小时 |
| 7 | 再过 10 小时 |
| 8 | 再过 10 小时 |

八次都用完的消息，会标为**失败**，留在清单里，您可以自己重新发送。地址仍然开着。

如果五天里什么都没有送达，或您的服务器答复说地址已经不存在，LifeWell 就会关闭它，并发邮件告诉您最后一次的错误，以及怎样重新开启。您的记录里什么都不会丢。您的服务器用 `410 Gone` 来说明地址已经不存在，LifeWell 收到后马上关闭它：您有意停用这个地址时，就用它来响应。

## 怎样测试，怎样重新发送？ \{#how-do-i-test-and-replay}

- **发送测试消息**会马上向那个地址发送 `webhook.test`。
- 每个地址下面的**已发送的内容**，列出每一条消息：结果、这是第几次尝试、您的服务器怎样响应、用了多久，以及下次什么时候再试。消息发出去时，它会自己更新，不用重新加载页面。
- **重新发送**会把一条消息再发一次，`webhook-id` 不变。
- **暂停**会停止向一个地址发送，直到您点击**恢复**。这段时间里的变化，之后不会补发；地址关闭期间的变化也一样。
