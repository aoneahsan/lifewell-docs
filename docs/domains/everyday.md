---
title: "Everyday: calendar, notes and lists"
description: "Calendar, appointments, notes, saved places, reminders and the shopping list: the ordinary week that holds all the rest of your life together."
keywords: [lifewell calendar, appointments, notes app, reminders, shopping list]
topics: [domains, everyday]
sidebar_position: 4
sidebar_label: "Everyday"
---

# Everyday

The ordinary week. Not the interesting area, and the one that holds the rest together.

## Calendar and appointments

`/calendar` is the month, `/appointments` is the list. An appointment carries two lists — what you meant to ask and what
to take with you — which is the part that is usually written on the back of an envelope and lost.

See [Calendar and appointments](../features/calendar-and-appointments.md).

To see these dates in the calendar app you already use, set up a [read-only calendar feed](../developers/calendar-feeds.md).

## Notes

`/notes` holds written notes, in folders one level deep. Two things about them are worth knowing:

- **The marker under a note says *Saved* only once the server has it.** If a save fails, it says that too, and you can
  copy the text out.
- **Deleting a folder never deletes its notes.** They come out of the folder and stay in your record. That
  promise is enforced by the database rather than by the screen that asks the question.

**See these on the map** opens `/maps/notes`, where a note stands beside the folder it is in.

## Saved places

A place is the name you attach to a memory or a calendar entry. They appear on `/maps` and in the export.

[How maps and saved places work](../features/maps.md) explains each view.

## Reminders

**Settings → Reminders** is where you choose which reminder categories can reach you. Medication and appointment
reminders start on there, and each medicine still has a switch of its own that starts off. Eye-break, movement and
posture reminders start off until you choose their schedules. No automatic day-logging nudge is created. See
[Reminders](../features/reminders.md).

## The shopping list

Built from the meals you planned for the week, with what you add by hand, and shareable as plain text so the person
doing the shop does not need an account. See [The shopping list](../features/shopping-list.md).

## Where notes fit

The app's menu puts **Notes** under **Memories**. This guide also covers them here because notes can hold the
ordinary details around an appointment or a place. They remain written notes in either context; opening
them from the menu does not turn them into photos or scrapbook items.
