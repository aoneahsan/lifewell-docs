---
title: Инструменты и калькуляторы
description: "LifeWell хранит ваши записи о здоровье и семье, а разовые калькуляторы — на ZTools, отдельном сайте, за которым следят. Старые адреса ведут туда."
keywords: [инструменты LifeWell, калькуляторы здоровья, калькулятор ИМТ, интервальный таймер, рост ребёнка]
topics: [features, tools]
sidebar_position: 11
---

# Инструменты и калькуляторы

[`/tools`](https://lifewellapp.com/tools) — это список. Большинство карточек открывает записи в LifeWell. Карточки с пометкой *На ZTools* — это калькуляторы на [ZTools](https://ztools.zaions.com), отдельном сайте, и ведут они туда. Ссылка под карточками открывает все калькуляторы того сайта.

Так задумано. Калькулятор, который уже где-то есть и за которым следят, здесь второй раз не пишется.

## Что работает внутри LifeWell

LifeWell хранит записи о здоровье и семье, которые вы решили сохранить. График роста ребёнка использует справочные данные ВОЗ внутри сохранённых записей о ребёнке. Общедоступный список имён тоже остаётся здесь.

## Что переехало

Четыре прежних адреса калькуляторов LifeWell теперь навсегда перенаправляют на ZTools:

| Инструмент | Адрес |
|---|---|
| [Соотношение талии и бёдер](https://ztools.zaions.com/waist-hip-ratio-calculator) | `waist-hip-ratio-calculator` |
| [Рост ребёнка](https://ztools.zaions.com/child-growth-percentile-calculator) | `child-growth-percentile-calculator` |
| [Прибавка веса при беременности](https://ztools.zaions.com/pregnancy-weight-gain-calculator) | `pregnancy-weight-gain-calculator` |
| [Интервальный таймер](https://ztools.zaions.com/workout-timer) | `workout-timer` |

Более старые адреса калькуляторов тоже ведут на ZTools. Четыре старых адреса трекеров ведут к своим сохранённым записям в LifeWell: `/tools/calorie-counter` → `/health/calories`, `/tools/fasting-tracker` → `/health/fasting`, `/tools/sleep-tracker` → `/health/sleep` и `/tools/step-counter` → `/health/steps`.

Полностью всё это описано на странице [Адреса, которые не меняются](../reference/addresses.md#redirects).

## `/health-tools`

[`/health-tools`](https://lifewellapp.com/health-tools) перечисляет записи о здоровье, которые можно вести в LifeWell.

## Таймеры внутри приложения

У растяжки, йоги и упражнений для мышц тазового дна есть таймер, который сам считает движения. Эти занятия и занятия с подсказками в разделе [Самочувствие](../domains/mind.md#guided-sessions) — часть приложения, а не списка инструментов, потому что они могут добавлять записи, а калькуляторы нет.

`/health/workout-timer` под заголовком **Журнал тренировок** — это запись после занятия: что вы делали и сколько это заняло. Отмерять подходы и отдых прямо во время тренировки — дело интервального таймера на ZTools.
