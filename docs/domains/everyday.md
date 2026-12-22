---
title: "Everyday: calendar, notes and lists"
description: "Calendar, appointments, notes, saved places, reminders and the shopping list: the ordinary week that holds the rest together, and the area opened most often."
keywords: [lifewell calendar, appointments, notes app, reminders, shopping list]
topics: [domains, everyday]
sidebar_position: 4
sidebar_label: "Everyday"
---

# Everyday

The ordinary week. Not the interesting area, and the one most people open most often.

## Calendar and appointments

`/calendar` is the month, `/appointments` is the list. An appointment carries a checklist — the questions you
meant to ask, the results you meant to collect — which is the part that is usually written on the back of an
envelope and lost.

See [Calendar and appointments](../features/calendar-and-appointments.md).

To see these dates in the calendar app you already use, set up a [read-only calendar feed](../developers/calendar-feeds.md).

## Notes

`/notes` holds written notes, in folders. Two things about them are worth knowing:

- **Every note is rich text.** There is no plain textarea anywhere in LifeWell.
- **Deleting a folder never deletes its notes.** They come out of the folder and stay in your record. That
  promise is enforced by the database rather than by the screen that asks the question.

`/maps/notes` plots the ones that have a place attached.

## Saved places

A place you want to remember, with whatever you wanted to remember about it. They appear on `/maps` and in
the export.

[How maps and saved places work](../features/maps.md) explains each view.

## Reminders

`/profile/reminders` is where you choose which reminder categories can interrupt this device. Medication
inbox prompts and appointment reminders start on; eye-break, movement and posture reminders start off until
you choose their schedules. No automatic day-logging nudge is created. See
[Reminders](../features/reminders.md).

## The shopping list

Built from meals and recipes, or written by hand, and shareable as plain text so the person doing the shop
does not need an account. See [The shopping list](../features/shopping-list.md).

## Where notes fit

The app's menu puts **Notes** under **Memories**. This guide also covers them here because notes can hold the
ordinary details around an appointment or a place. They remain written notes in either context; opening
them from the menu does not turn them into photos or scrapbook items.
