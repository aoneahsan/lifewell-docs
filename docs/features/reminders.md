---
title: "Reminders: switches and quiet hours"
description: What LifeWell may send you, when, and on which device — three master switches, quiet hours, and why the app never asks Android for an exact alarm.
keywords: [lifewell reminders, medication reminder, appointment reminder, quiet hours, android notifications]
topics: [features, everyday]
sidebar_position: 2
sidebar_label: "Reminders"
---

# Reminders

**Settings → Reminders** holds all of them. The address `/profile/reminders` leads there too.

## The three master switches

| Switch | Default | What it covers |
|---|---|---|
| Medication reminders | **On** | Inbox prompts for due, unmarked doses on this device |
| Appointment reminders | **On** | Calendar entries with a time and *Remind me* on, one hour before: in your inbox, and on Android as an alert when notifications are allowed |
| Wellness reminders | **Off** | Eye break, stand up and move, and posture check, on the days and hours you choose on their pages |

The first two start on because they follow a medicine or an event you chose to record. Wellness breaks are optional
interruptions and start off. Turning a switch on does not create an event or a daily reminder.

These are master switches, and each thing has a switch of its own as well:

- **A medicine** has *Remind me about this one*, which starts off.
- **A calendar entry** has *Remind me*, which starts on and counts once the entry has a time.
- **A desk nudge** is turned on on its own page. It reaches your phone only while **Wellness reminders** is on as well.

Doses and appointments come into the inbox when you open LifeWell or come back to it, not while it is closed. The first
two switches decide whether this device asks for them. They do not remove what is in the inbox already.

## Quiet hours

**Keep quiet at night** is off until you turn it on, and is set to 22:00 until 07:00 to begin with. A device notification
that falls inside those hours waits until they end. Medicine due-dose prompts are in the LifeWell inbox, so quiet hours
do not hold them back.

Quiet hours are kept **on the device**, not on your account, and the panel says so where you can read it. That is the
right home rather than merely the convenient one: the same person may want device notifications on the handset in their
pocket and not on the tablet in the kitchen.

## On Android

Supported event and wellness reminders can be delivered by Android itself when you allow device notifications,
including while LifeWell is closed. Medicine due-dose prompts appear in the LifeWell inbox when a dose is due
and unmarked; they do not send a phone notification or email. The water tracker does not schedule drink reminders.

**Reminder haptics** is a short buzz when a reminder arrives. Android keeps a vibration setting of its own for LifeWell,
and a reminder stays silent if either is off.

:::note[LifeWell never asks for the exact-alarm permission]
Android reserves exact alarms for alarm clocks and calendars. The notification plugin declares that
permission by default; LifeWell strips it from the build and schedules every reminder inexactly. A reminder
may therefore arrive a few minutes late. The alternative was asking for a permission Google does not grant to
an app of this kind, which would have failed review rather than working.
:::

## Push notifications

Push is a separate thing from a reminder, and it is worth keeping the two apart:

- **A device reminder** comes from a calendar entry or a desk nudge. It can arrive while the app is closed.
- **A push notification** is a broadcast the LifeWell team sends through OneSignal. LifeWell does not
  automatically send account-event push messages.

Push is **receive-only**: LifeWell subscribes your device and routes the tap. It is switched on per device, never
automatically.

Permission alone does not mean the device is subscribed. **Push notifications on this device** says which of the two you
have; on the web, a device can subscribe only at `lifewellapp.com`. The team controls when a broadcast is sent, so
enabling push does not promise that a message will arrive on a schedule.

## What a reminder shows

The medicine due-dose prompt stays in the LifeWell inbox. A supported event reminder on Android can show its
title on the lock screen, where somebody nearby may read it. Your phone's notification settings can hide
content until it is unlocked; that control belongs to Android rather than to LifeWell.

## Your notifications

**Notifications**, under Today in the menu, is where LifeWell reaches you inside the app. What lands there:

| Kind | What it tells you |
|---|---|
| Reminders | A dose that is due, an appointment an hour before |
| Family and work | What somebody shared with you, a request to connect and its answer, an invitation of yours that ends in three days, a family seat |
| Achievements | A badge you earned, once |
| Community | Replies to your question, in the groups where you turned that on |
| System | A sign-in on a device your account has not used before, an export or a recording that is ready, what a moderator decided, a consultation or a blood request and its answer, a plan month you earned |
| Sunday summary | The seven days that ended on Saturday, if you turn it on |

Read notifications are cleared after thirty days. Clearing one never removes anything from your record — the medication,
the appointment and the photo all stay where they are.

**Show a weekly summary on Sunday**, in **Settings → Preferences**, is off until you turn it on. It lists each thing you
logged, and on how many of the seven days that ended on Saturday, then what your calendar holds for the week ahead. It
waits for you from 06:00 on Sunday as a card at the top of Today and a line in your notifications. There is no score, no
streak and no comparison in it, it is never emailed, and it does not buzz your phone.
