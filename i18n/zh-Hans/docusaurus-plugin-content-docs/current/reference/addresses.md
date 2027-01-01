---
title: 不会搬动的地址
description: "重建时固定下来的九十六个 LifeWell 公开地址仍然打得开，后来又加了四十四个；永久重定向让旧链接继续有效。"
keywords: [lifewell 网址, 永久链接, 重定向, 网站地图, 固定网址]
topics: [reference, seo]
sidebar_position: 2
---

# 不会搬动的地址

重建时，[lifewellapp.com](https://lifewellapp.com) 上的九十六个公开地址固定了下来，每一个现在都还打得开：九十二个仍是原来的那个页面，四个旧的计算器则是永久重定向。之后又加了四十四个，也同样固定下来：`/features/professionals`、`/changelog`、`/how-lifewell-works`、`/apps`、`/verify-license`、`/compare` 和它的三十二个产品对比，以及 `/white-label` 和它下面的五个页面。

它们固定下来，是因为早就公开了：搜索引擎收录了，装好的应用里带着，或者有我们管不到的地方链接着。**重建改的是代码，不是约定。**

## 这九十六个里有什么

| 类别 | 数量 | 例子 |
|---|---|---|
| 核心公开页面 | 9 | `/` · `/features` · `/about` · `/contact` · `/get-involved` · `/support` · `/sitemap` · `/blog` · `/feed` |
| 博客文章 | 47 | `/blog/<slug>` |
| 功能页面 | 28 | `/features/<slug>` |
| 工具 | 5 | 原来的工具这一组，包括 `/tools`，和四个现在会转到 ZTools 的地址。|
| 单独的页面 | 3 | `/baby-names` · `/blood-donors` · `/health-tools` |
| 法律和合规 | 4 | `/privacy` · `/terms` · `/delete-account` · `/permissions` |

专业人士名录本身是 `/professionals`，要登录才看得到，不会被收录。公开的功能页面 `/features/professionals`，是后来加的四十四个之一，见[专业人士](../features/professionals.md)。

:::note[`/feed` 是博客的订阅页面，从来不是社交动态]
它是**博客公开可读的订阅页面**，也就是 `/feed.xml` 给人读的那一版。登录后的 `/community` 有自己的群组帖子列表，用的不是 `/feed`。
:::

Google Play 的应用页面和“数据安全”表单，都引用了这四个法律地址。`/privacy` 或 `/delete-account` 要是返回 404，就不只是一个断掉的链接，而是违反政策，所以它们在这份清单里，不在“有了更好”的清单里。

## 功能页面一直写着那项功能

重建时，有些重复的页面合并了。合并了的地方，功能页面仍然打得开，仍然写着您能做什么，只是指向新的位置，不再指向旧的。

## 重定向 \{#redirects}

二十一个基本地址，全都是永久的。四个停用的计算器路径，在九种翻译语言的网址前缀下也会重定向。

### 往外，到 ZTools

| 从 | 到 |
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

### 往里，到取代它们的页面

| 从 | 到 |
|---|---|
| `/data-deletion` | `/delete-account` |
| `/tools/calorie-counter` | `/health/calories` |
| `/tools/fasting-tracker` | `/health/fasting` |
| `/tools/sleep-tracker` | `/health/sleep` |
| `/tools/step-counter` | `/health/steps` |
| `/features/health-tracking` | `/features/health-tracking-vitals` |

背后的页面搬了，重定向的目标可以跟着改。重定向本身，从不删除。

## 根目录下的文件

`sitemap.xml` · `feed.xml` · `robots.txt` · `llms.txt` · `llms-full.txt` · `ai.txt` · `pricing.txt` · `humans.txt`

网站地图和订阅源都是**构建时**从路由登记表**生成**的，不靠手工维护，所以不会和网站实际提供的内容对不上。在 2.x 版的应用里，两份都是手写的，后来真的对不上了。

`robots.txt` 点名允许这些 AI 爬虫：GPTBot、ChatGPT-User、OAI-SearchBot、ClaudeBot、Claude-User、anthropic-ai、PerplexityBot、Perplexity-User、Google-Extended、Applebot、Amazonbot、CCBot 和 Bytespider。私人路径的规则也一并写给它们，因为爬虫只听自己那一组的，不理会通配的那一组。

## 为什么地址和领域对不上 \{#why-the-addresses-do-not-match-the-areas}

`/health/mood-journal` 在“身心”领域，`/health/menopause` 在“人生阶段”领域。地址的前半段和领域对不上，而且是特意一直留着的，见[七个领域](../domains/overview.md#why-the-addresses-do-not-match-the-areas)。

## 不在清单里的

`/search` 特意不放进网站地图，还标了 `noindex`。它要登录才能用，搜的是一个人自己的记录：那里没有什么是给爬虫的，而把一个搜索页面放进搜索引擎，等于请人来试探它。
