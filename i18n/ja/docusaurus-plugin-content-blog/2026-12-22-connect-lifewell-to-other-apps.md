---
slug: connect-lifewell-to-other-apps
title: "カレンダーフィード、API、MCP、Webhook"
authors:
  - name: "LifeWellチーム"
    title: "LifeWellを作り、手入れしているチーム"
    url: https://lifewellapp.com
    image_url: /img/icon-robin.svg
topics: [lifewell, release]
description: "2026年11月19日から、LifeWellの記録をほかのアプリへ。カレンダーフィード、APIのアクセスキー、AI用のMCPサーバー、Webhook。"
---

2026年11月19日、LifeWellは、アプリの外にあるものがあなたの記録に届くための、四つの方法を使えるようにしました。記録を守る2段階認証も一緒です。四つとも、あなたが開くまではオフのままで、閉じるのも同じページからです。

{/* truncate */}

## 四つの入り口。開けるのは、あなたです

四つとも、**設定 → ほかのアプリ**にあります。

- **カレンダーフィード**。カレンダーアプリから購読する、閲覧のみのアドレスです。LifeWellの予定が、Googleカレンダー、Appleのカレンダー、Outlookの中で、その週のほかの予定と並びます。カレンダーアプリから変更することはできません。[カレンダーフィード](/developers/calendar-feeds)をご覧ください。
- **アクセスキーとAPI**。自分で作るキーです。チェックを入れた権限と、選んだ期限の中で、スクリプトが`/v1`のAPIを通して記録を読んだり、変更したりできます。どのルートも、OpenAPIのファイルに説明があります。[LifeWell API](/developers/api)をご覧ください。
- **MCPを通したAIアシスタント**。Claude、ChatGPT、Claude Code、Cursorが、あなたが頼んだときに、記録を読んだり、変更したりできます。LifeWellにログインし、接続ページで、してよいことを選びます。削除は、あなたがLifeWellで確かめるまで待ちます。[AIアシスタントを接続する](/developers/mcp)をご覧ください。
- **Webhook**。記録の何かが変わるたびに、自分が持っているアドレスへ、署名付きのメッセージを送ります。サーバーが応答しないときは、一日と少しの間、送り直します。[Webhook](/developers/webhooks)をご覧ください。

## 2段階認証

2段階認証では、Googleでログインしたあとに、認証アプリの6桁のコードを求めます。誰かがあなたのGoogleアカウントに入っても、それだけでは記録は開けません。使うかどうかはあなたが選べますが、管理のパネルを扱う人には必須です。**設定 → セキュリティ**でオンにしてください。手順は[2段階認証](/developers/two-step-sign-in)にあります。

四つの入り口の変更は、どれも、新しい順に[開発者向けの更新履歴](/developers/changelog)に載ります。
