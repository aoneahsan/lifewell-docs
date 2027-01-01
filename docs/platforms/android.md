---
title: "LifeWell on Android: what to expect"
description: "LifeWell on Android: the same app and record as the web, from Google Play. Minimum Android 9, the permissions it asks for, local reminders and signed updates."
keywords: [lifewell android, android permissions, contacts permission, minsdk 28, capacitor android, play store]
topics: [platforms, android]
sidebar_position: 2
sidebar_label: "Android"
---

# Android

The same application as the web build, wrapped by Capacitor. Same account, same record.

| | |
|---|---|
| Application id | `com.aoneahsan.lifewell` — permanent |
| Minimum version | **Android 9 (API 28)** |
| Current version | **3.32.0**; check Google Play for the version available to your device |
| Distribution | [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.lifewell) |

:::note[The minimum is Android 9]
The build's minimum SDK is 28, which is Android 9. A device below it cannot install the app, and Play hides the
listing rather than explaining why.
:::

## Permissions

The app explains its declared permissions at [`/permissions`](https://lifewellapp.com/permissions).

| Permission | Why |
|---|---|
| Camera | Taking a photo or scanning a document straight into your memories, and photographing a prescription or a test result straight into your record. Asked the first time you tap *Take a photo*; refuse, and you can still pick from your device |
| Microphone | What you say into Speak it, while you are recording and only then. Asked the first time you press record; refuse, and you can type instead |
| Location (professionals) | Your position, while the professionals page is open, to sort by distance. Asked when you tap *Use my position*, and never stored |
| Location in the background | Only after you turn on [recording](#location-recording). Android asks for approximate location first, then permission to keep recording while LifeWell is closed |
| Location recording service, and its type | Keeps an Android notification visible while recording runs, and tells Android that the service reads approximate positions. Installed with the app, with no prompt of its own |
| Contacts (reading) | The one contact you pick when you press **Contacts** beside a phone number — its name and numbers — so the number you choose goes into the field. Asked when you press Contacts, never at start |
| Contacts (changing) | Nothing. Android grants reading and changing contacts as one permission; LifeWell only reads, and never adds, changes or removes a contact |
| Notifications | To show the appointment and wellness reminders you turned on |
| Receiving notifications | To receive a broadcast from the team through OneSignal; Google's delivery service carries it to your device |
| A count on the app icon | To show how many notifications are waiting, on phones whose home screen supports it |
| Internet | To sync your record |
| Network state | To know whether it can, and to say so instead of failing quietly |
| Run at startup | So reminders, and the 90-day clean-up of location points kept on the device, survive a restart. It does not start location recording |
| Wake lock | So a reminder can be shown while the phone is idle |
| Google Play purchases | To let you subscribe to a paid plan through Google Play, if you choose to |
| Advertising id | Declared rather than used; see below |

### Location recording

`/people/location-tracking` is **off until you turn it on**, and it records from version 3.32.0. Points stay on this device
unless you also keep a copy in your account. You can look at the history and delete it whenever you like, with recording
on or off. More in [Location history](../features/maps.md#location-history).

### What it never asks for

- SMS, call logs and the phone state.
- Broad access to your photos, videos or files.
- Accessibility services, and other high-privilege APIs.
- Exact alarms, as the next section explains.
- Your fingerprint or face. **App lock** is a code of four to six numbers, kept on this device.

Say no to contacts and you type the number instead — every phone field works either way. Your address book
is never uploaded, searched or stored.

### Two that are actively removed

The notification library declares `SCHEDULE_EXACT_ALARM` and `USE_EXACT_ALARM` in its own manifest. LifeWell
**strips both** from the build.

Android reserves exact alarms for alarm clocks and calendars. Keeping them would mean asking for a permission
Google does not grant an app of this kind, and on Android 12 and later a scheduling call without it opens the
system *Alarms & reminders* settings screen instead of scheduling anything. So every reminder is scheduled
inexactly, and may arrive a few minutes late.

### The advertising id

It is declared rather than used. Android hands back a blanked identifier unless an app asks for this when it is
installed, so it is declared now instead of arriving quietly in a later update, and nothing in this release reads it.
**There is no advertising network in the app** and no third-party ad code.

## What the Android build adds

- **Local reminders** for calendar entries and desk breaks, delivered by Android itself, so they arrive with the app
  closed. See [Reminders](../features/reminders.md).
- **Native sign-in**, with the session in the platform keystore rather than in web storage.
- **Location recording**, as described above, and the **Contacts** button beside a phone number.
- **Your phone's own share sheet** for a [shopping list](../features/shopping-list.md).
- **It opens without a connection** and shows the offline message, where a closed browser tab cannot. See
  [Offline and sync](../concepts/offline-and-sync.md).

## Push and Play Billing

### Push notifications

If you turn on push and the device subscription becomes active, LifeWell can receive a broadcast from the
team through OneSignal. The app does not automatically send push for account events. Push is separate from
local reminders, which Android schedules on the device. See [Reminders](../features/reminders.md#push-notifications).

### Google Play Billing

Subscribing inside the app is built, and **switched off at the moment**. **Your plan** shows the plan you are on and what
it includes, and a plan taken on the web works here all the same. When subscribing is on, Google Play handles the
purchase in your currency, and LifeWell checks it with Google before your plan changes. See
[Plans](../plans.md#on-android).

## Over-the-air updates

LifeWell integrates signed Native Update bundles for compatible Android installs. The app verifies a bundle
before applying it and can keep an applied update after a cold start. The public signing key is compiled into
the native build, so an older install without that key cannot gain OTA capability later. Native code and
permissions still arrive through Google Play. The release record in the app also tells you when a newer
version requires an update.

## iOS

[Removed on 2026-07-16.](./ios.md)
