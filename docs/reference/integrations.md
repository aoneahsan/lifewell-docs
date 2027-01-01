---
title: Third-party services
description: "Every outside service LifeWell talks to, from Supabase to Google sign-in: what each is for, what it receives, and why one with no key is skipped, not broken."
keywords: [lifewell integrations, third party services, supabase, google drive, polar, anthropic, sentry, amplitude, clarity, onesignal]
topics: [reference, privacy]
sidebar_position: 3
---

# Third-party services

Everything LifeWell talks to that is not LifeWell. Apart from the database, which it cannot run without, **every one of
them is switched off when its key is absent** — an unconfigured service is skipped entirely rather than failing at runtime.

What you connect yourself — an AI assistant, a webhook address, a calendar that reads your feed — receives what you
allowed it to, and it is described under [Developers](../developers/index.md) instead.

## Your record

| Service | What it is for | What it receives |
|---|---|---|
| **Supabase** | The database and sign-in | Everything you record. It is the store |
| **Google account** | Sign-in | Your email address and name, from Google to us |
| **Google Drive** | Your photos and files | The files themselves, in **your** Drive, under a scope that reaches only what LifeWell created |
| **Cloudflare** | Hosts the web app | Requests to the site, including your IP address and browser details |
| **Open Food Facts** | Finds a packaged food by the number under its barcode, when you enter one | That number, and what any website sees when it is asked for a page. Nothing is sent for a food LifeWell already has in its own list |

Sign-in is Google only, so **we never see or store a password**.

## What goes to an AI

| Service | What it is for | What it receives |
|---|---|---|
| **Anthropic** | Writes the AI's answers: a food estimate, a note on your readings, and the records proposed from a Speak it recording | Only what that one request carries |
| **OpenAI** | Answers when Anthropic is unavailable, and always when you add your own OpenAI key | The same, for the requests it answers |
| **Groq** | Makes the server's written version of a Speak it recording | The recording itself, for as long as it takes to write it out |
| **Your browser's speech service** | The live written version while you speak | Your voice as you speak. The browser chooses the service, and it may send the audio to the browser provider's servers |

[Privacy and security](../concepts/privacy-and-security.md#what-goes-to-an-ai) says what each request carries, and what
never goes.

## Paying for a plan

| Service | What it is for | What it receives |
|---|---|---|
| **Polar** | Takes card payments on the web, as the reseller and merchant of record | Your email address, your name, your billing country, the card you pay with, the plan you bought and your LifeWell account identifier. LifeWell never sees the card |
| **Google Play Billing** | Subscriptions inside the Android app | Nothing today: it is built, and switched off at the moment. See [Plans](../plans.md#on-android) |

Nothing from your record goes to either of them.

## Telling you things

| Service | What it is for | What it receives |
|---|---|---|
| **OneSignal** | Optional push notifications | After you turn push on for a device, that device's push subscription and your LifeWell account identifier. None of your entries |

Push is **receive-only** by design: the app subscribes a device and routes a tap. The LifeWell team may send a broadcast;
the app does not automatically send account-event push messages. Reminders do not pass through OneSignal: an Android
reminder is scheduled on the device, and a medicine prompt appears in the LifeWell inbox. See
[Reminders](../features/reminders.md#push-notifications).

## How we know the product works

| Service | What it is for | What it receives |
|---|---|---|
| **Google Analytics 4** | Which pages get used | The page, an event name and allowlisted properties, the kind of device and roughly which part of the world the visit came from |
| **Amplitude** | Which actions get taken | The page, an event name and allowlisted properties |
| **Microsoft Clarity** | Session replay, to find where the interface fails | Selected public pages while you are signed out. It is not loaded on your signed-in record |
| **Sentry** | Errors | The failure, the screen and the release. No name, no email address and no IP address |

**None of them carries the contents of your record.** An analytics property survives only if the event's
registry declares it and the value passes a type guard, so a sentence, an email address or a measurement
cannot pass. The scrubbers are tested by pushing real identifiers through them and failing if any survives.

Clarity receives no LifeWell account identifier. The other three do once you are signed in, so they are not anonymous.

## Keeping the forms usable

| Service | What it is for |
|---|---|
| **Cloudflare Turnstile** | A bot check on the contact and get-involved forms, and on a reply to a shared record |

Turnstile receives browser and device signals. It does not receive what you type into those forms.

## Files and outbound email

Speak it recordings, scheduled copies, pictures of identity cards and the receipt of a transfer are kept on a storage
service of our own. Your photos and files are not: they are in your Google Drive.
[Where your record lives](../your-data/where-it-lives.md) lists every place.

LifeWell's emails go out through the same service rather than a third-party email platform. You get one when your account
is made or deleted, when a scheduled copy is ready, when somebody gives you a Family seat or asks about your blood group,
and when something that can reach your account changes: an access key, a webhook address, a calendar feed, a connected app
or two-step sign-in. An invitation goes to the address a member asked us to invite. If you arrive from one of our emails,
we record which one it was; the [privacy notice](https://lifewellapp.com/privacy) says what for.

## Over-the-air updates

The Android app takes signed bundles from Native Update, a service of our own. It learns which version is installed, the
language of the phone and your IP address, against a random number made for that one installation. If the app stays too old,
it also learns the phone's model, its Android version,
the kind of connection and the updates it tried. No name, no account and nothing from your
record goes to it. Google Play delivers native releases. See [Android](../platforms/android.md#over-the-air-updates).

## What is deliberately absent

- **No advertising network**, and no third-party ad code.
- **No data broker, and no sale of anything.**
- **No Firebase backend.** The 2.x app ran on Google's document database; 3.0.0 does not, and one of the
  defects this rebuild fixes is the read-quota exhaustion that took the 2.x app down for a day.
- **No map provider.** LifeWell draws no street map, so no map service learns where you are.
- **No connection to an external calendar.** Nothing is read from Google Calendar or any other, and nothing is written
  into one. A calendar can read yours through a [private address](../developers/calendar-feeds.md) you make.
