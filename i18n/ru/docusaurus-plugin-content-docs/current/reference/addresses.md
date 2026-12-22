---
title: Постоянные адреса
description: "Все девяносто девять исходных публичных адресов LifeWell работают и после пересборки, а девятнадцать постоянных перенаправлений сохраняют рабочими перенесённые ссылки."
keywords: [адреса LifeWell, постоянные ссылки, перенаправления, карта сайта, неизменные URL]
topics: [reference, seo]
sidebar_position: 2
---

# Постоянные адреса

При перестройке были закреплены девяносто шесть публичных адресов сайта [lifewell.aoneahsan.com](https://lifewell.aoneahsan.com). Все они открываются в версии 3.0.0 и не изменились. Позже добавили и так же закрепили ещё три: `/features/professionals`, `/changelog` и `/how-lifewell-works`. Итого девяносто девять.

Адреса оставили постоянными, потому что они уже опубликованы: попали в поисковые системы, встроены в установленные приложения или используются в ссылках, которыми мы не управляем. **Перестройка меняет код, а не обязательства перед теми, кто сохранил ссылку.**

## Что входит в исходные девяносто шесть

| Группа | Число | Примеры |
|---|---|---|
| Основные публичные страницы | 9 | `/` · `/features` · `/about` · `/contact` · `/get-involved` · `/support` · `/sitemap` · `/blog` · `/feed` |
| Статьи блога | 47 | `/blog/<slug>` |
| Страницы возможностей | 28 | `/features/<slug>` |
| Инструменты | 5 | В исходной группе есть `/tools` и четыре адреса, которые теперь перенаправляют на ZTools. |
| Отдельные страницы | 3 | `/baby-names` · `/blood-donors` · `/health-tools` |
| Юридические страницы | 4 | `/privacy` · `/terms` · `/delete-account` · `/permissions` |

Сам каталог специалистов находится на экране `/professionals` после входа и не индексируется. Публичная страница `/features/professionals` опубликована и входит в девяносто девять адресов выше. См. [Специалисты](../features/professionals.md).

:::note[`/feed` — лента блога, а не сообщества]
В прежней версии документации `/feed` ошибочно называли лентой сообщества. Это **публичная читаемая лента недавних статей блога**, соседняя с `/feed.xml`. У раздела `/community`, доступного после входа, есть своя лента публикаций групп; адрес `/feed` к ней не относится.
:::

На четыре юридические страницы ссылаются описание в Google Play и форма Data Safety. Ошибка 404 на `/privacy` или `/delete-account` нарушила бы требования платформы, а не просто сломала необязательную ссылку. Поэтому эти адреса входят в обязательный список.

## Страница возможности остаётся страницей возможности

При перестройке несколько повторяющихся экранов объединили. Их страницы возможностей по-прежнему открываются и описывают доступные действия, направляя человека к новому месту вместо старого.

## Перенаправления \{#redirects}

Для исходных адресов есть девятнадцать постоянных перенаправлений. Четыре прежних адреса калькуляторов также перенаправляют посетителей под каждым из девяти языковых префиксов перевода.

### На ZTools

| Инструмент | Старый адрес | Новый адрес |
|---|---|---|
| `child-growth` | `/tools/child-growth` | [ZTools](https://ztools.zaions.com/child-growth-percentile-calculator) |
| `waist-hip-ratio` | `/tools/waist-hip-ratio` | [ZTools](https://ztools.zaions.com/waist-hip-ratio-calculator) |
| `wellness-weight-gain` | `/tools/wellness-weight-gain` | [ZTools](https://ztools.zaions.com/pregnancy-weight-gain-calculator) |
| `interval-timer` | `/tools/interval-timer` | [ZTools](https://ztools.zaions.com/workout-timer) |
| ИМТ | `/tools/bmi-calculator` | `ztools.zaions.com/bmi-calculator` |
| TDEE | `/tools/tdee-calculator` | `ztools.zaions.com/tdee-calculator-advanced` |
| BMR | `/tools/bmr-calculator` | `ztools.zaions.com/bmr-calculator` |
| Макронутриенты | `/tools/macro-calculator` | `ztools.zaions.com/macronutrient-calculator` |
| Белок | `/tools/protein-calculator` | `ztools.zaions.com/protein-intake-calculator` |
| Доля жира | `/tools/body-fat-calculator` | `ztools.zaions.com/body-fat-calculator` |
| Идеальный вес | `/tools/ideal-weight-calculator` | `ztools.zaions.com/ideal-weight-calculator` |
| Зоны пульса | `/tools/heart-rate-zones` | `ztools.zaions.com/heart-rate-zone-calculator` |
| Возраст | `/tools/age-calculator` | `ztools.zaions.com/age-calculator` |
| Таймер тренировки | `/tools/workout-timer` | `ztools.zaions.com/workout-timer` |

### Внутри LifeWell, на заменившие экраны

| Назначение | Старый адрес | Новый адрес |
|---|---|---|
| Удаление данных | `/data-deletion` | `/delete-account` |
| Калории | `/tools/calorie-counter` | `/health/calories` |
| Голодание | `/tools/fasting-tracker` | `/health/fasting` |
| Сон | `/tools/sleep-tracker` | `/health/sleep` |
| Шаги | `/tools/step-counter` | `/health/steps` |

Цель перенаправления может измениться, если экран переедет. Само перенаправление не удаляется.

## Файлы в корне сайта

В корне находятся `sitemap.xml` · `feed.xml` · `robots.txt` · `llms.txt` · `ai.txt` · `pricing.txt` · `humans.txt`.

Карта сайта и лента **создаются при сборке** из реестра маршрутов, а не поддерживаются вручную. Поэтому они не могут разойтись с тем, что сайт действительно показывает. В версии 2.x оба файла заполнялись вручную и уже расходились с сайтом.

`robots.txt` отдельно разрешает сканеры ИИ GPTBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, CCBot, Applebot и Bingbot. В каждом названном разделе повторяются правила для закрытых маршрутов: сканер следует своему разделу и игнорирует общий раздел для всех.

## Почему адреса не совпадают с разделами

`/health/mood-journal` относится к разделу «Самочувствие», а `/health/menopause` — к «Этапам жизни». Начало адреса отражает прежнюю организацию; его намеренно сохранили. См. [Семь разделов](../domains/overview.md#почему-адреса-не-совпадают-с-разделами).

## Чего нет в списке

`/search` намеренно отсутствует в карте сайта и помечен `noindex`. Это экран поиска по личным записям после входа. Сканеру здесь нечего читать, а поисковая страница в поисковом индексе привлекала бы попытки проверить чужие данные.
