---
title: "The seven areas of a LifeWell record"
description: "Seven areas around You: people first, then memories, everyday and sharing, with health, mind and life stages around them. Six can be turned off, never Sharing."
keywords: [lifewell domains, life areas, switch off a domain, lifewell navigation, lifewell sharing]
topics: [concepts, domains]
sidebar_position: 1
sidebar_label: "The seven areas"
---

# The seven areas

Six apps each knew a piece of you. None of them knew you.

LifeWell holds seven areas, with **You** in the middle. You is the account — your profile, your plan, your
settings — and it is not one of the seven, because it is not something you can switch off.

The people come first: you add the people who matter, keep what you know about them and the moments you
share. Memories, the everyday and sharing sit with them. Health, mind and life stages are there around them,
to help your life go well. Health is one of them. It is not the point of the app.

| Area | Menu group | What it holds |
|---|---|---|
| [People](./people.md) | Family and work | People, trees, places, messages, community, professionals, blood donors |
| [Memories](./memories.md) | Memories | Photos and memories, notes |
| [Everyday](./everyday.md) | Everyday | Calendar, appointments |
| [Sharing](./sharing.md) | Sharing | What you have let other people read — links, partner sharing, the replies that come back |
| [Health](./health.md) | Health | Trackers, medications, food and meals, exercise, conditions |
| [Mind](./mind.md) | Mind | Journal, breathing and sleep, desk wellness |
| [Life stages](./stages.md) | Life stages | Cycle, baby, growth |

## Why the addresses do not match the areas

`/health/mood-journal` is in the **Mind** area. `/health/menopause` is in **Life stages**.
`/people/share-links` is in **Sharing**. The prefix is wrong about the area, and it stays wrong on purpose.

Those addresses were indexed by search engines under the 2.x app, and a URL that has been indexed is a
promise to everyone who linked to it. The rebuild changes code, not addresses. The complete list is
[Addresses that do not move](../reference/addresses.md).

An area is a product idea. A prefix is a historical fact. Never read one as the other.

## Switching an area off

`/settings?tab=domains` carries six switches, one for each area that has one. Sharing is listed there too, as a row with
no switch: what you have let other people read has to stay visible to you. See
[Sharing](./sharing.md#why-it-has-no-switch).

**Off means quiet, and all three parts of that are real:**

- the menu stops listing it;
- anything you recorded is kept — nothing is deleted, now or later;
- any page in it still opens if you go to it directly, with one line at the top saying why it is not in the
  menu.

Switching one off does not stop a reminder you already set, and does not remove anything from an export.

There is no Save button on that panel. A switch that needs a Save is lying about what it did, so each flip
writes immediately and the switch itself is the acknowledgement. If a write fails, the switch moves back and
says so.

## Hiding an area is not deleting it

Two different things, deliberately kept apart:

| | Where | What happens |
|---|---|---|
| Switch an area off | `/settings` → Domains | The menu stops listing it. Every row stays |
| [Delete an area](../your-data/delete.md#delete-one-area) | `/settings` → Your data | Every row in it goes, in one transaction, and the app tells you how many |

A person who wanted the first and got the second would have no way back. That is why the second one makes
you type the words.

## What decides which screens appear

Two answers:

1. **Which areas you have on** — the six switches above.
2. **Who you are** — one profile field that decides whether six life-stage screens are listed. See
   [The first run](../getting-started/first-run.md#the-one-answer-that-changes-what-you-see).

A person meeting both finds the same sentence in both places, which is deliberate.

One preference does the same for a single page: turn off **Show achievements** in Settings → Preferences, and
*Achievements* leaves the menu. While it is off, no badge is announced in your notifications either.
