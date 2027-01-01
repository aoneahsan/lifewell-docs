---
title: "LifeWell API：RESTとOpenAPI"
description: "LifeWellのREST API。ベースURLは一つ。一覧はカーソルで進み、1ページ20行、最大50行です。ルートはすべてOpenAPIファイルに。"
keywords: [lifewell api, lifewell rest api, openapi, api pagination, next_cursor, LifeWell API]
topics: [developers, api, reference]
sidebar_position: 3
last_update:
  date: 2026-12-26
  author: LifeWellチーム
sidebar_label: "LifeWell API"
---

# LifeWell API

LifeWell APIは、一つのベースURLで使うREST APIです。すべてのルートと項目は、プログラムで読めるOpenAPIファイルに書いてあります。仕様の正本はそのファイルで、このページではありません。ここでは、ファイルのある場所、読み方、どのルートにも共通する決まりを説明します。

## ベースURLは何ですか？

```text
https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1
```

最後の`v1`は、APIのバージョンです。どのリクエストにも、アクセスキーか、アプリの接続が必要です。[認証](./authentication.md)をご覧ください。呼び出すのは、スクリプトかサーバーからにしてください。ほかのウェブサイトのページからのリクエストは、断ります。

```bash
curl -H "Authorization: Bearer $LIFEWELL_KEY" \
  https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/token
```

最初のリクエストには、`/v1/token`が向いています。そのキーがどのスコープを持っているかが分かり、どのキーからでも聞けます。`account:read`のスコープがあれば、`/v1/account`が、名前、プラン、言語を返します。

## 完全な仕様はどこにありますか？ \{#where-is-the-full-reference}

| ファイル | アドレス | 読むのに使うもの |
|---|---|---|
| OpenAPI 3.1、JSON | [`/v1/openapi.json`](https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/openapi.json) | OpenAPIに対応したツールなら、どれでも。Swagger UI、Redocly、Postman、Insomnia、クライアントの生成ツールなど |
| 同じ内容のMarkdown。記録の部分ごとに、Webhookのイベントも載っています | [`/v1/openapi.md`](https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/openapi.md) | ブラウザー、テキストエディター、または、貼り付けた先のAIアシスタント |

どちらにも、キーは要りません。APIそのものと同じソースから作っているので、ないルートを載せることも、あるルートを抜かすこともありません。このサイトに、記録の部分ごとのページはありません。細かいことは、ファイルの中にあります。

## OpenAPIファイルはどう読めばよいですか？

たいていの疑問は、次の三つのところで分かります。

- **`paths`**：すべてのルートと、そのメソッド、必要なスコープ、一覧で使える絞り込みと並べ替え。
- **`components.schemas`**：応答に入ることのある、すべての項目とその型。ここに載っていない項目が送られることは、決してありません。
- **`components.securitySchemes`**：入り方は二つ。アクセスキーと、OAuthです。

APIが届くのは、記録のうち、このファイルに載っている部分だけで、項目も、載っているものだけです。載っていないものには届きません。わざとそうしています。

## 一覧のページ分けはどうなっていますか？

どの一覧も、ページに分かれています。

- 何も指定しなければ**1ページに20行**、**最大で50行**です。数は`limit`で決めます。
- まだ続きがあるページには、`meta`の中に`next_cursor`が入っています。その値を`cursor`として送り返すと、次のページが返ります。
- 最後のページでは、`next_cursor`が`null`になります。

カーソルは、ページの番号ではなく、しおりです。だから、読んでいる途中で行が増えても、全体が一つずつずれることはありません。

## 二重に追加せずに、送り直すには？ \{#how-do-i-retry-without-adding-something-twice}

何かを追加するリクエストには、`Idempotency-Key`ヘッダーを付けて送ってください。値は、ほかと重ならない文字列なら何でもよく、128文字までです。応答が届かなかったときは、24時間以内に、同じリクエストを同じ値でもう一度送ってください。最初にできた記録が返り、二重に追加されることはありません。同じ値で本文が違うリクエストは、`409`で断ります。

## 上限とエラーは？

どのルートでも同じです。どちらも、[認証](./authentication.md#what-are-the-rate-limits)のページにあります。
