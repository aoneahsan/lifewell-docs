---
title: "AndroidにLifeWellをインストールする"
description: "Android版LifeWellは、Capacitorで包んだ同じアプリです。Google Playから入れてログインすれば、同じ記録が開きます。"
keywords: [lifewell android, google play, capacitor app, install lifewell android, Android版, インストール]
topics: [getting-started, android]
sidebar_position: 2
sidebar_label: "Androidにインストール"
---

# Androidにインストール

Androidアプリは、ウェブ版と同じアプリをCapacitorで包んだものです。同じアカウントでログインし、同じ記録を読みます。スマートフォンで書いたものはパソコンにもあり、パソコンで書いたものはスマートフォンにもあります。

## 入手する

[Google PlayのLifeWell](https://play.google.com/store/apps/details?id=com.aoneahsan.lifewell)

| | |
|---|---|
| アプリID | `com.aoneahsan.lifewell` |
| 必要なAndroidのバージョン | **Android 9（API 28）以降** |
| このドキュメントが扱うバージョン | **3.x** |

Android 9より前の端末には、インストールできません。方針ではなく、ビルドの設定で決まっている下限です。Google Playは理由を示さずに掲載を隠すだけなので、ここに書いておきます。

## Android版で加わるもの \{#what-the-android-build-adds}

- **端末に届くリマインダー**。予定と休憩のリマインダーは、端末の通知を許可していれば、アプリを閉じている間もAndroidから届きます。飲む時刻になった薬のお知らせは、LifeWellの受信箱に残ります。[リマインダー](../features/reminders.md)をご覧ください。
- **ネイティブのログインとセッションの保存**。セッションは、ブラウザーの保存領域ではなく、システムのキーストアに置かれます。
- **位置の記録**。自分でオンにするまで、オフのままです。そして、どの電話番号の横にも**連絡先**のボタンがあります。

すべての一覧は、[Android](../platforms/android.md#what-the-android-build-adds)のページにあります。

## 求めないもの

アプリが宣言する権限は、わざと少なくしてあります。一つ一つの理由は、アプリの中の`/permissions`で説明しています。SMSや通話履歴を求めるものはありません。連絡先を求めるのは、電話番号の横の「連絡先」を押したときだけです。リマインダーが、正確な時刻のアラームの権限を求めることは決してありません。Googleがその権限を目覚まし時計とカレンダーのために取っておいているので、リマインダーはわざと、時刻ぴったりではない形で予定しています。

表の全体は、[Android](../platforms/android.md#permissions)のページにあります。

## 更新

アプリ本体の更新は、Google Playから届きます。対応しているインストールには、ウェブの部分だけを新しくする署名付きのバンドルも、Native Updateから届きます。新しいバージョンへの更新が必要になると、アプリの中でお知らせします。[OTA（無線）での更新](../platforms/android.md#over-the-air-updates)をご覧ください。
