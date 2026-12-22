---
slug: connect-lifewell-to-other-apps
title: "カレンダーフィード、API、MCP、Webhook"
authors:
  - name: "LifeWellチーム"
    title: "LifeWellを開発・保守するチーム"
    url: https://lifewell.aoneahsan.com
    image_url: /img/logo.svg
topics: [lifewell, release]
description: "2026年11月19日から、LifeWell の記録をほかのアプリとつなげられます。カレンダーフィード、API 用のアクセストークン、AI アシスタント向けの MCP サーバー、Webhook。"
---

2026年11月19日、LifeWell はアプリの外から記録に届く四つの方法と、それを守る二段階認証を有効にしました。どれもあなたが開くまでは動かず、同じページから閉じられます。

{/* truncate */}

## 四つの扉、開けるのはあなた

四つとも**設定 → ほかのアプリ**にあります。

- **カレンダーフィード。** カレンダーアプリが購読する読み取り専用のアドレスです。LifeWell の予定が Google カレンダー、Apple カレンダー、Outlook でほかの予定と並びます。カレンダーアプリからは変更できません。[カレンダーフィード](/developers/calendar-feeds)。
- **アクセストークンと API。** あなたが権限と有効期限を選んで作ったトークンで、スクリプトが `/v1` API から記録を読んだり変更したりできます。OpenAPI ファイルがすべてのルートを記述しています。[LifeWell API](/developers/api)。
- **MCP 経由の AI アシスタント。** Claude、ChatGPT、Claude Code、Cursor が、頼んだときに記録を読み、変更できます。LifeWell にログインし、同意ページで何を許すかを選びます。削除は先に確認されます。[AI アシスタントを接続する](/developers/mcp)。
- **Webhook。** 記録が変わるたびに、あなたのアドレスへ署名付きのメッセージを送ります。サーバーが応答しなければ一日少し再送します。[Webhook](/developers/webhooks)。

## 二段階認証

二段階認証では、Google でログインしたあとに認証アプリの 6 桁のコードを求めます。誰かが Google アカウントに入っても、記録は開けません。あなたには任意で、管理パネルを扱う人には必須です。**設定 → セキュリティ**で有効にしてください。手順は[二段階認証](/developers/two-step-sign-in)にあります。

この四つの扉の変更は、新しい順に[開発者向け変更履歴](/developers/changelog)に載っています。
