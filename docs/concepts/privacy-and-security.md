---
title: Privacy and security
description: "What leaves your device and what does not: Google sign-in with no password, per-row database rules, scrubbed analytics, and the claims LifeWell does not make."
keywords: [lifewell privacy, health data privacy, row level security, analytics scrubbing, data security, contacts permission, family seats]
topics: [concepts, privacy]
sidebar_position: 3
---

# Privacy and security

The honest version, including the parts that are less flattering than a marketing page would carry.

## Sign-in

Google only. There is no password field, so **we never see or store a password** — there is not one to store.

The session lives in browser storage on the web and in the platform keystore on Android. Signing out
changes nothing except that device. **Settings → Security** has **Sign out of every other device**. A device you sign
out there loses access within an hour, as soon as its current sign-in runs out.

Two more things are off until you turn them on in **Settings → Security**:

- **[Two-step sign-in](../developers/two-step-sign-in.md)** asks for a six-digit code from an app on your phone after
  Google, so somebody who gets into your Google account still cannot open your record.
- **App lock** asks for a code of four to six numbers each time LifeWell opens on that device. The code is kept on that
  device and never sent to us. It does not stop somebody who can also sign in to your Google account there.

## What stops another account reading your record

Every table has row-level security enabled, and every read the app makes runs **as you**. There is no administrative
key in the browser.

Three things underneath that are worth stating, because each of them is where this normally goes wrong:

- **A list is filtered, not refused.** Postgres row-level security returns fewer rows rather than an error, so
  a query missing its owner filter looks like a working feature. Every list read filters on the column the
  rule reads.
- **Rules are proved against seeded rows.** A query returning zero rows satisfies any rule vacuously, so they are
  tested against rows that exist, by an account that is not an administrator.
- **Every list is capped.** A list read returns twenty rows by default and fifty at most, enforced in the
  database.

## What we collect about how you use it

Four services, and every one of them is off when its key is absent:

| Service | For |
|---|---|
| Google Analytics 4 | Which pages get used |
| Amplitude | Which actions get taken |
| Microsoft Clarity | Session replay of selected public pages while you are signed out, to see where an interface fails |
| Sentry | Errors |

**None of them carries the contents of your record.** That is enforced by an allowlist rather than a
convention: an analytics property survives only if the registry declares it for that event *and* the value
passes a type guard. A string has to be a bounded token, so a sentence, an email address or a note body
cannot pass. A number has to be a small non-negative integer, so a measurement cannot pass as a count.

The scrubbers are tested by pushing real identifiers through them and failing if any survives. A scrubber
verified by reading is a scrubber that regresses silently.

Microsoft Clarity is not loaded on your signed-in record and receives no LifeWell account identifier. The other three
carry a random device identifier and, once you are signed in, your account identifier, so they are not anonymous and
this page will not call them anonymous.

The [privacy notice](https://lifewellapp.com/privacy) names every service that may handle something of yours, with what
each one can see.

## What goes to an AI

LifeWell uses AI in three places and nowhere else:

- **Food.** When neither food table matches what you wrote, the words you typed for that one item go out, and nothing
  else. **Settings → AI** has a switch for it.
- **A note on your blood pressure or weight readings.** It never runs by itself. When you press its button, that page's
  readings from the last 30 days go out, each as how many days ago it was taken and its value, with no date or time.
- **Speak it.** After you press Send, a server writes down the recording, and the transcripts go to the AI provider with
  the names of your current medicines, conditions and babies, so it can tell which one you mean. It proposes the
  records, and you read each one before anything is saved. While you speak, your browser's own speech service may
  process your voice on its provider's servers.

What you type in your journal and about your symptoms never goes to it — only what you choose to say through Speak it.

LifeWell reserves the right to use content from free accounts to improve and train the features it builds. Content in a
paid plan is not used that way without your explicit consent. It is a reserved right rather than something happening
today, and you will be told before it starts. The [terms](https://lifewellapp.com/terms) say the same.

## Permissions

[`/permissions`](https://lifewellapp.com/permissions) lists every permission the app declares and what
it is for. The list is short and it is checked against the merged Android manifest rather than against
intentions — plugins inject permissions, and an unaudited manifest is how an app ends up asking for something
nobody chose.

Nothing asks for SMS or call logs, and an existing photo comes through the Android photo picker, so there is no request
for your photo library. The whole table is on [Android](../platforms/android.md#permissions).

### Contacts

Asked only when you press **Contacts** beside a phone number. Android asks for reading and changing contacts as
one permission, so both are declared; LifeWell only reads the one contact you pick — its name and numbers —
and keeps only the number you choose. It never adds, changes or removes a contact, and your address book is
never uploaded, searched or stored. Say no and you type the number instead.

### Location

Asked for in two places, always approximate. On the professionals page your position is read when you tap *Use my
position*, to sort by distance, and it is never stored. Location recording in the Android app is separate and stays off
until you turn it on: Android asks for approximate location first, then permission to keep recording while LifeWell is
closed. See [Maps and places](../features/maps.md#location-history).

## Your own identity card

Adding one is your choice, and nothing in LifeWell needs it. Its two photographs are kept by LifeWell and not in your
Google Drive, because the administrator who checks them has to be able to open them, and every opening is logged. Once a
person has checked the card, both photographs are deleted — at once if it is verified, and 30 days later if it is not
accepted, so you have time to send new ones. An earlier encrypted manual backup may keep a copy until it is rotated
out. The number stays until you remove the card in **Settings → Account** or delete your account.

## A picture of somebody else's identity card

A front and back picture you add to a person in your own record is kept with LifeWell, encrypted, and not in
your Google Drive, for the same reason. Only LifeWell administrators can open it, and every opening is logged. You
see that it is kept, its size and its date, but not the picture; the person it belongs to, your connections and every
shared link never see it. Removing it, deleting that person or deleting your account removes it from live
storage; encrypted manual backups retain their earlier copy until rotation. Details:
[People](../domains/people.md#identity-card-pictures) and [Deletion](../your-data/delete.md).

## Family seats share nothing

A seat on somebody's Family plan changes which plan you are on and nothing else. The payer cannot see your
record, entries, people or files, and you cannot see theirs; the payer sees only that you hold a seat and the
date you took it. See [Family seats](../plans.md#family-seats).

## What LifeWell does not claim

- **Not end-to-end encrypted.** Your record is encrypted in transit and at rest by the database provider, and
  it is readable by that database. Claiming otherwise would be false.
- **Not a medical device**, and nothing in it is a diagnosis.
- **No advertising network.** Nothing about you is sold, and there is no third-party ad code in the product.
- **No point-in-time recovery.** Backups are taken by hand and verified by replay. Your own copy is the
  [export](../your-data/export.md), which is why export is on every plan.

## Getting it out, or getting rid of it

[Export a copy](../your-data/export.md) · [Delete your record](../your-data/delete.md) ·
[Where your record lives](../your-data/where-it-lives.md).

The legal pages are [`/privacy`](https://lifewellapp.com/privacy) and
[`/terms`](https://lifewellapp.com/terms). They are written to be read, not to be survived.
