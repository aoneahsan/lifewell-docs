---
title: Calendar and appointments
description: "One calendar for appointments, reminders, birthdays, cycle days and medication, with the questions you meant to ask at an appointment and what came of it."
keywords: [lifewell calendar, appointment tracker, appointment checklist, health appointments]
topics: [features, everyday]
sidebar_position: 1
---

# Calendar and appointments

## The calendar

`/calendar` is a month view of appointments, reminders, birthdays, cycle days and medication. It is one calendar
rather than a medical one beside a personal one, because the week does not arrive in two halves. On a phone, the next
three days take the place of the month.

**Add something** makes an entry, with a repeat if it happens again every day, week, month or year. Birthdays come from
your people list, a child's milestones from their own record and doses from your medicines, so you do not type them
twice. An expected period is an estimate from your last six cycles, not a fact.

## Appointments

`/appointments` holds only the appointments: the next 400 days, nearest first. The calendar tells you what is on a day;
this tells you how ready you are.

An open appointment carries:

- when and where it is, and who it is with;
- **What you meant to ask** and **What to take with you**, two lists you can add to and tick;
- **Notes**, for anything else you want in front of you on the day. A bulleted list in the notes becomes the questions
  to ask.

The lists are the part that is usually written on the back of an envelope and lost between the car park and the
consulting room. They stay with the appointment afterwards, beside what came of it.

## Afterwards

From the day of the appointment on, **Write up afterwards** opens one field, **What came of it**. Only you see this:
not somebody you share your calendar with, not the calendar feed, not the API and not a webhook.
[Search](./search.md) finds it.

Past appointments from the last 400 days are folded away at the end of `/appointments`.

## Changing an entry, or deleting it

**Edit** changes any part of an entry. One that repeats changes on every date, and its dates share one write-up.

**Delete it** asks first. The entry is gone for good, with everything you wrote on it, and one that repeats goes with
every date, the past ones too.

LifeWell did not book any of these and cannot change them. Moving an appointment means telephoning whoever holds it, and
then changing the date here yourself.

## Reminders

The form offers a reminder one hour before a timed appointment. On Android, a device alert can arrive when
notifications are available and allowed. The web saves the event without a device alert. See [Reminders](./reminders.md).

## What is in the export

Calendar entries export as **Calendar**, with their notes and what came of them. The two lists export as **Appointment
notes**. Both appear in JSON and CSV exports; the lists are not in the PDF summary. Entries are dated, so narrowing the
date range on an export narrows them. See [the export format](../reference/export-format.md).

## What this is not

There is no connection to Google Calendar, Outlook or any other external calendar. Nothing is read from one
and nothing is written to one. An appointment in LifeWell is in LifeWell.

What you can do is subscribe from one of them: a [read-only LifeWell calendar feed](../developers/calendar-feeds.md) shows your dates there, and nothing
comes back the other way.
