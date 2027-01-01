---
title: "ウェブ版LifeWell：ブラウザーと、できないこと"
description: "Chrome、Edge、Firefox、Safariで、Androidと同じアカウントで使えます。リマインダー、共有、オフラインの動きも説明します。"
keywords: [lifewell web app, browser support, progressive web app, pwa, ウェブアプリ]
topics: [platforms, web]
sidebar_position: 1
sidebar_label: "ウェブ"
---

# ウェブ

[lifewellapp.com](https://lifewellapp.com)を開くと、ブラウザーでLifeWellが使えます。アカウントと記録は、Androidアプリと同じです。通知と共有は、それぞれの環境でできる範囲で動きます。

## ブラウザー

Chrome、Edge、Firefox、Safariの、今のバージョンです。アプリにはJavaScriptが必要です。公開ページは、なくても読めます。

## ウェブ版にないもの \{#what-the-web-build-does-not-have}

ブラウザーやOSしだいで、変わるものがあります。

- **アプリを閉じていても届く、端末のリマインダー**。対応している予定と休憩のお知らせは、通知を許可していれば、Androidが予定します。閉じたブラウザーのタブには、そのお知らせを届けられません。飲む時刻になった薬のお知らせは、どちらでも同じで、LifeWellの受信箱に出ます。
- **端末の共有シート**。ウェブで[買い物リスト](../features/shopping-list.md)を共有すると、システムの共有シートではなく、コピーのボタンがある、アプリの中の共有画面が開きます。
- **行った場所の記録**。[位置の履歴](../features/maps.md#location-history)を記録するのは、Androidアプリです。
- **スマートフォンの連絡先から番号を選ぶこと**。[連絡先のボタン](../domains/people.md#choosing-a-number-from-your-contacts)は、Androidアプリにあります。

どちらの環境でも、同じアカウントで、保存した同じ記録を使えます。届き方と権限の詳しいことは、それぞれの機能の案内をご覧ください。

## ホーム画面に追加する \{#adding-it-to-a-home-screen}

たいていのブラウザーは、インストールを案内します。入れると、アイコンと、アドレスバーのない画面で開けます。ブラウザーが対応していれば、**設定 → 環境設定**に**LifeWellをインストール**があります。iPhoneとiPadのSafariでは、三つの手順がそこに出ます。中身は同じウェブアプリで、自然に最新になります。

## オフライン

接続が切れている間、ウェブアプリは開いているページを止めます。**オフライン記録**がオンなら、対応している簡単な記録を、この端末で送信待ちにできます。ほかの記録には、やはりサーバーが必要です。オフラインで開くためにページを保存しておくことは、しません。[オフラインと同期](../concepts/offline-and-sync.md)をご覧ください。

## 公開ページ

アカウントがなくても開けるアドレスがあります。[ツール](../features/tools.md)、赤ちゃんの名前を探すページ、献血者の一覧、ブログ、機能のページ、比較のページ、更新履歴、そして、四つの法的なページです。どれもふつうのページで、読み込んだあとにJavaScriptが組み立てるのではなく、本物のHTMLで届きます。検索エンジンもAIのクローラーも、あなたが読むのと同じ言葉を読みます。
