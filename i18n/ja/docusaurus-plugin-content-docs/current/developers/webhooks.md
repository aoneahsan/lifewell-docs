---
title: "Webhook：自分のサーバーに届く、署名付きのイベント"
description: "記録が変わると、自分のサーバーに知らせます。Standard Webhooksの署名付きで、1日あまり送り直します。サンプルコード付き。"
keywords: [lifewell webhooks, standard webhooks, webhook signature verification, webhook retries, Webhook]
topics: [developers, webhooks]
sidebar_position: 5
last_update:
  date: 2026-12-26
  author: LifeWellチーム
sidebar_label: "Webhook"
---

# Webhook

LifeWellのWebhookは、記録の何かが変わったときに、自分の持っているアドレスに送られる、署名付きの`POST`です。**設定 → ほかのアプリ → Webhook**で**アドレスを追加**を選び、知らせてほしいことにチェックを入れます。リクエストが届くたびに署名を確かめれば、LifeWellから来たものだと分かります。アドレスが追加されるたびに、LifeWellからメールが届きます。

## どんなイベントがありますか？

イベントの名前は、`person.created`や`event.deleted`のように、記録のどの部分に何が起きたかを表します。チェックは、部分ごとに入れます。人物、予定、思い出、メモ、買い物リスト、記録している数値、薬、子どもの成長の節目のそれぞれについて、追加、変更、削除のどれを知らせるかを選びます。すべてのイベントは、[OpenAPIファイル](./api.md#where-is-the-full-reference)のMarkdown版に、部分ごとに載っています。このページで一覧を繰り返さないのは、内容が古くならないようにするためです。

いつでも使えるイベントが、一つあります。**テストメッセージを送信**を押したときに送られる、`webhook.test`です。

## どんなアドレスを使えますか？

- `https://`だけです。ポートは443か8443で、アドレスにユーザー名やパスワードは入れられません。
- 家庭や会社のネットワークの中のアドレスは、決して使えません。`localhost`、`127.0.0.1`、`10.x.x.x`、`192.168.x.x`、リンクローカルアドレスと、そのどれかにつながる名前です。アドレスを保存するときと、送る前に毎回、確かめます。リダイレクトはたどらないので、サーバーが実際に応答するアドレスを入れてください。
- サーバーが応答するまでの時間は、10秒です。

## リクエストには何が入っていますか？

本文はJSONで、項目は三つです。イベントの名前の`type`、それが起きた日時の`timestamp`、そして`data`です。ほとんどの部分では、`data`に、APIが送るのと同じ項目が入ります。記録している数値と薬、そして、削除されたものすべてでは、`id`だけが入ります。

LifeWellは、[Standard Webhooks](https://www.standardwebhooks.com/)の仕様に従っています。どのリクエストにも、三つのヘッダーが付いています。

| ヘッダー | 入っているもの |
|---|---|
| `webhook-id` | イベントのid。送り直しても変わらないので、同じものが二度届いたら、これを見て無視できます |
| `webhook-timestamp` | 送った時刻。1970年からの秒数です |
| `webhook-signature` | `v1,`と、base64で表したHMAC-SHA256の署名。空白で区切って、二つ以上入ることもあります |

署名用シークレットは、`whsec_`で始まります。キーと同じ[10分の決まり](./authentication.md#can-i-see-a-token-again)に合えば、もう一度見られます。**シークレットを交換**を選ぶと、新しいシークレットができ、24時間は両方で署名します。どちらの署名でも受け付けるようにしておけば、切り替えている間も、受け取る側は止まりません。

## リクエストをどうやって確かめますか？

本文を解析する前に、受け取ったバイト列をそのまま使って、確かめてください。JSONの本文を、一度解析してから文字列に戻すと、署名と合わなくなります。

下の例で使っているのは、Standard Webhooksのライブラリーです。npmとPyPIの`standardwebhooks` 1.3.0と、Packagistの`standard-webhooks/standard-webhooks` 1.3.0で、2026年11月19日に確かめました。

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

### どの言語でも

1. `secret = base64decode(whsec value without the "whsec_" prefix)`（シークレットの先頭の部分を取り除いてから、復号します）。
2. `signed = webhook-id + "." + webhook-timestamp + "." + raw body`（本文は、受け取ったバイト列そのままです）。
3. `expected = base64(HMAC_SHA256(secret, signed))`。
4. `expected`を、`webhook-signature`に入っている`v1,`の値の一つ一つと、かかる時間が一定になる方法で比べます。どれか一つでも合えば、本物です。
5. `|now − webhook-timestamp| > 300`なら、受け付けません。

## 自分のサーバーが応答しないと、どうなりますか？

`2xx`なら、どれでも届いたことになります。ほかのステータス、リダイレクト、時間切れ、断られたアドレスなど、それ以外はすべて失敗です。LifeWellは、次の間隔で、もう一度試します。

| 試行 | 送るとき |
|---|---|
| 1 | すぐに |
| 2 | 5秒後 |
| 3 | 5分後 |
| 4 | 30分後 |
| 5 | 2時間後 |
| 6 | 5時間後 |
| 7 | 10時間後 |
| 8 | 10時間後 |

8回の試行を使い切ったメッセージは、**失敗**になって一覧に残り、自分でもう一度送れます。アドレスはオンのままです。

5日間一つも届かないか、アドレスはもうないとサーバーが答えると、LifeWellはそのアドレスをオフにして、最後のエラーと、オンに戻す方法をメールで知らせます。記録からは何も失われません。サーバーが、アドレスはもうないと答えるのが`410 Gone`で、このときは、すぐにオフになります。わざと使うのをやめたアドレスでは、これを返してください。

## 試したり、もう一度送ったりするには？ \{#how-do-i-test-and-replay}

- **テストメッセージを送信**を押すと、そのアドレスに、今すぐ`webhook.test`を送ります。
- それぞれのアドレスにある**送ったもの**には、すべてのメッセージが並びます。結果、何回目の試行か、サーバーの応答、かかった時間、次の試行の時刻です。メッセージが送られるにつれて、読み込み直さなくても更新されます。
- **再送信**を押すと、一つのメッセージを、同じ`webhook-id`でもう一度送ります。
- **一時停止**を押すと、**再開**を押すまで、そのアドレスには何も送りません。その間に変わったことが、あとから送られることはありません。アドレスがオフになっていた間に変わったことも、同じです。
