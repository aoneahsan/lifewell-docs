---
title: 変わらないアドレス
description: "作り直しのときに固定した96の公開アドレスは、今もすべて応えます。あとから44が加わり、恒久的な転送が古いリンクを生かしています。"
keywords: [lifewell urls, permanent links, redirects, sitemap, frozen urls, 変わらないアドレス]
topics: [reference, seo]
sidebar_position: 2
---

# 変わらないアドレス

[lifewellapp.com](https://lifewellapp.com)の公開アドレス96件は、作り直しのときに固定され、今もすべて応えます。92件は、前からのページとして。古い計算ツールの4件は、恒久的な転送としてです。そのあとに44件が加わり、同じように固定されました。`/features/professionals`、`/changelog`、`/how-lifewell-works`、`/apps`、`/verify-license`、32件の比較がある`/compare`、下に五つのページがある`/white-label`です。

固定しているのは、もう公開されているからです。検索エンジンに登録され、インストールされたアプリに組み込まれ、私たちの手の届かないところからもリンクされています。**作り直しで変えるのはコードであって、約束ではありません**。

## 96件の内訳

| 種類 | 件数 | 例 |
|---|---|---|
| 主な公開ページ | 9 | `/` · `/features` · `/about` · `/contact` · `/get-involved` · `/support` · `/sitemap` · `/blog` · `/feed` |
| ブログ記事 | 47 | `/blog/<slug>` |
| 機能ページ | 28 | `/features/<slug>` |
| ツール | 5 | 初めのツールの組には、`/tools`と、今はZToolsに転送される四つのアドレスが入っています |
| 単独のページ | 3 | `/baby-names` · `/blood-donors` · `/health-tools` |
| 法律と規約 | 4 | `/privacy` · `/terms` · `/delete-account` · `/permissions` |

専門家の一覧そのものは、`/professionals`にある、ログインして使う画面で、検索エンジンには登録されません。公開している機能のページ`/features/professionals`は、あとから加わった44件の一つです。[専門家](../features/professionals.md)をご覧ください。

:::note[`/feed`はブログのフィードで、交流のフィードではありません]
ここは、**ブログの、人が読める公開フィード**です。`/feed.xml`と対になっています。ログインして使う`/community`には、グループの投稿のための別のフィードがあり、`/feed`は使いません。
:::

法律と規約の四つのアドレスは、Google Playの掲載と、データセーフティのフォームから参照されています。`/privacy`や`/delete-account`が404になれば、ただのリンク切れではなく、ポリシー違反です。だから、あればうれしいもののリストではなく、このリストに入っています。

## 機能のページは、機能を説明し続けます

作り直しでは、重なっていた画面をいくつかまとめました。そのときも、機能のページは今までどおり開き、何ができるかを説明します。案内する先が、前の場所ではなく、新しい場所になっただけです。

## 転送 \{#redirects}

元のアドレスは21件で、どれも恒久的な転送です。役目を終えた四つの計算ツールのアドレスは、翻訳された九つの言語のアドレスでも、それぞれ転送されます。

### 外へ：ZToolsに

| 元のアドレス | 転送先 |
|---|---|
| `/tools/child-growth` | [ZTools](https://ztools.zaions.com/child-growth-percentile-calculator) |
| `/tools/waist-hip-ratio` | [ZTools](https://ztools.zaions.com/waist-hip-ratio-calculator) |
| `/tools/wellness-weight-gain` | [ZTools](https://ztools.zaions.com/pregnancy-weight-gain-calculator) |
| `/tools/interval-timer` | [ZTools](https://ztools.zaions.com/workout-timer) |
| `/tools/bmi-calculator` | `ztools.zaions.com/bmi-calculator` |
| `/tools/tdee-calculator` | `ztools.zaions.com/tdee-calculator-advanced` |
| `/tools/bmr-calculator` | `ztools.zaions.com/bmr-calculator` |
| `/tools/macro-calculator` | `ztools.zaions.com/macronutrient-calculator` |
| `/tools/protein-calculator` | `ztools.zaions.com/protein-intake-calculator` |
| `/tools/body-fat-calculator` | `ztools.zaions.com/body-fat-calculator` |
| `/tools/ideal-weight-calculator` | `ztools.zaions.com/ideal-weight-calculator` |
| `/tools/heart-rate-zones` | `ztools.zaions.com/heart-rate-zone-calculator` |
| `/tools/age-calculator` | `ztools.zaions.com/age-calculator` |
| `/tools/workout-timer` | `ztools.zaions.com/workout-timer` |
| `/features/tdee-calculator` | `ztools.zaions.com/tdee-calculator-advanced` |

### 中で：代わりになった画面に

| 元のアドレス | 転送先 |
|---|---|
| `/data-deletion` | `/delete-account` |
| `/tools/calorie-counter` | `/health/calories` |
| `/tools/fasting-tracker` | `/health/fasting` |
| `/tools/sleep-tracker` | `/health/sleep` |
| `/tools/step-counter` | `/health/steps` |
| `/features/health-tracking` | `/features/health-tracking-vitals` |

転送先は、その先の画面が移れば、変わることがあります。転送そのものが削除されることは、決してありません。

## ルートにあるファイル

`sitemap.xml` · `feed.xml` · `robots.txt` · `llms.txt` · `llms-full.txt` · `ai.txt` · `pricing.txt` · `humans.txt`

サイトマップとフィードは、手で管理するのではなく、ルートの登録簿から、**ビルドのときに作ります**。そのため、サイトが実際に出しているものと食い違うことはありません。2.xのアプリでは、どちらも手で書いていて、実際に食い違っていました。

`robots.txt`は、AIのクローラーを名前で許可しています。GPTBot、ChatGPT-User、OAI-SearchBot、ClaudeBot、Claude-User、anthropic-ai、PerplexityBot、Perplexity-User、Google-Extended、Applebot、Amazonbot、CCBot、Bytespiderです。非公開のルートについての規則も、それぞれに書いています。クローラーは自分の組に従い、全体向けの組は見ないからです。

## アドレスと分野が一致しない理由 \{#why-the-addresses-do-not-match-the-areas}

`/health/mood-journal`は心の分野に、`/health/menopause`はライフステージの分野にあります。アドレスの頭の部分は、分野と合っていません。わざと、合わないままにしてあります。[七つの分野](../domains/overview.md#why-the-addresses-do-not-match-the-areas)をご覧ください。

## このリストにないもの

`/search`は、わざとサイトマップに入れず、`noindex`を付けています。ログインした一人の、自分の記録を探すための画面だからです。クローラーが読むものは、そこに何もありません。検索の画面を検索エンジンに登録するのは、どうぞ探ってくださいと誘うようなものです。
