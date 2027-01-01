---
title: Адреса, которые не меняются
description: "Девяносто шесть общедоступных адресов LifeWell закрепили при перестройке, и они открываются. К ним добавилось сорок четыре, а старые ссылки работают."
keywords: [адреса LifeWell, постоянные ссылки, перенаправления, карта сайта, неизменные адреса]
topics: [reference, seo]
sidebar_position: 2
---

# Адреса, которые не меняются

Девяносто шесть общедоступных адресов на [lifewellapp.com](https://lifewellapp.com) были закреплены при перестройке, и каждый по-прежнему отвечает: девяносто два — той же страницей, что и всегда, четыре старых калькулятора — постоянным перенаправлением. С тех пор добавилось ещё сорок четыре, закреплённых так же: `/features/professionals`, `/changelog`, `/how-lifewell-works`, `/apps`, `/verify-license`, `/compare` с тридцатью двумя сравнениями и `/white-label` с пятью страницами внутри.

Закрепили их потому, что они уже разошлись: попали в поисковые системы, вошли в установленные приложения или стоят в ссылках, которыми мы не управляем. **Перестройка меняет код, а не договорённости.**

## Что входит в девяносто шесть

| Группа | Сколько | Примеры |
|---|---|---|
| Основные общедоступные страницы | 9 | `/` · `/features` · `/about` · `/contact` · `/get-involved` · `/support` · `/sitemap` · `/blog` · `/feed` |
| Статьи блога | 47 | `/blog/<slug>` |
| Страницы возможностей | 28 | `/features/<slug>` |
| Инструменты | 5 | В исходную группу входят `/tools` и четыре адреса, которые теперь ведут на ZTools. |
| Отдельные страницы | 3 | `/baby-names` · `/blood-donors` · `/health-tools` |
| Юридические страницы | 4 | `/privacy` · `/terms` · `/delete-account` · `/permissions` |

Сам справочник специалистов — это экран `/professionals`, который открывается после входа; поисковые системы его не показывают. Общедоступная страница о нём, `/features/professionals`, — одна из сорока четырёх, добавленных позже. См. [Специалисты](../features/professionals.md).

:::note[`/feed` — это лента блога, а не лента сообщества]
Это **общедоступная лента блога для чтения**, пара к `/feed.xml`, только для людей. В разделе `/community`, который открывается после входа, своя лента публикаций в группах, и адрес `/feed` к ней не относится.
:::

На четыре юридических адреса ссылаются страница в Google Play и форма «Безопасность данных». Ошибка 404 на `/privacy` или `/delete-account` — это нарушение правил магазина, а не просто неработающая ссылка, поэтому они в этом списке, а не в списке желательного.

## Страница возможности по-прежнему о ней рассказывает

При перестройке несколько повторявшихся экранов объединили. Их страницы возможностей по-прежнему открываются и рассказывают, что можно сделать, только ведут они теперь на новое место, а не на старое.

## Перенаправления \{#redirects}

Двадцать один основной адрес, и все перенаправления постоянные. Четыре адреса убранных калькуляторов перенаправляют ещё и под каждым из девяти языковых префиксов.

### Наружу, на ZTools

| Откуда | Куда |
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

### Внутрь, на экран, который их заменил

| Откуда | Куда |
|---|---|
| `/data-deletion` | `/delete-account` |
| `/tools/calorie-counter` | `/health/calories` |
| `/tools/fasting-tracker` | `/health/fasting` |
| `/tools/sleep-tracker` | `/health/sleep` |
| `/tools/step-counter` | `/health/steps` |
| `/features/health-tracking` | `/features/health-tracking-vitals` |

Если экран переедет, перенаправление может начать вести на новое место. Само оно никогда не удаляется.

## Файлы в корне сайта

`sitemap.xml` · `feed.xml` · `robots.txt` · `llms.txt` · `llms-full.txt` · `ai.txt` · `pricing.txt` · `humans.txt`

Карта сайта и лента **создаются при сборке** из реестра маршрутов, а не ведутся вручную, поэтому не могут разойтись с тем, что сайт действительно показывает. В приложении 2.x обе писались вручную и уже разошлись.

`robots.txt` поимённо пускает роботов ИИ — GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-User, anthropic-ai, PerplexityBot, Perplexity-User, Google-Extended, Applebot, Amazonbot, CCBot и Bytespider — и повторяет для них правила о личных страницах: робот слушается своей группы правил и не смотрит на общую.

## Почему адреса не совпадают с разделами \{#why-the-addresses-do-not-match-the-areas}

`/health/mood-journal` относится к разделу «Самочувствие», а `/health/menopause` — к «Этапам жизни». Начало адреса называет не тот раздел, и оставлено это намеренно. См. [Семь разделов](../domains/overview.md#why-the-addresses-do-not-match-the-areas).

## Чего нет в списке

`/search` намеренно нет в карте сайта, и он помечен `noindex`. Это поиск по записям одного человека, и открывается он после входа: роботу там читать нечего, а страница поиска в поисковой выдаче — приглашение испытать её на прочность.
