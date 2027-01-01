---
title: "Changelog: LifeWell 3.0 and after"
description: "LifeWell 3.0 (version 3.22.0) is a full rebuild on a new backend. What came with it, what every version since then has added, and what is gone."
keywords: [lifewell 3.0, lifewell 3.22.0, lifewell 3.32.0, changelog, release notes, what is new]
topics: [about, changelog]
sidebar_position: 2
sidebar_label: "Changelog"
---

# Changelog

A full rebuild of the 2.x app. Same product, rewritten, on a different backend.

:::warning[3.22.0 resets your record]
**IMPORTANT: LifeWell 3.0 starts fresh. Data you logged in earlier versions is not carried over — this version
uses a new account system and your previous entries are not migrated.**

The backend was replaced with **no migration path**. The record held by 2.x is not carried across. This was a
deliberate decision taken while the app had no real users, and it is stated plainly because a deliberate reset
and a catastrophic bug look identical from the inside.

If you are still running version 2 on Android, its export page can give you a PDF or a CSV of your health data before you
update.
:::

What is new in it:

- Rebuilt from the ground up: faster, lighter, and organised around the people and moments of your life —
  family, memories and the everyday, with health, mind and life stages around them.
- Your photos and files go to your own Google Drive. LifeWell holds a reference to the file, not the file itself.
- Sign in with Google on every device.

The rest of this page is the long version of those points.

## January 2027

Two people can do more together, and search finds more. The web has all of this now. Android gets it with 3.32.0.

- **What somebody shares with you opens on your side.** Each part has a page of its own, in the shape it has on theirs. You
  can leave a comment or add an entry where they allow it. See
  [A level for a connected person](../domains/sharing.md#a-level-for-a-connected-person).
- **An invitation reaches its person.** Somebody without an account gets one email with your line in it, and your request
  waits for them until they are in. An invitation nobody answers ends after 30 days. See
  [When somebody invites you](../domains/people.md#when-somebody-invites-you).
- **Professionals write their own listing**: who they are, when they are free, and a check of their register number if they
  ask for one. See [A listing of your own](../features/professionals.md#a-listing-of-your-own).
- **A message says when it was read.** Either of you can turn that off, and then neither is told. See
  [Chats](../features/community-and-chats.md#chats).
- **You can delete what you wrote in a group**, the posts without your name as well. See
  [Community](../features/community-and-chats.md#community).
- **Your notifications say more**: a reply to your question, a sign-in on a new device, a recording that is ready. See
  [Your notifications](../features/reminders.md#your-notifications).
- **Search finds a word in its other forms**, in Russian, Arabic and Hindi too, and an accent you leave out makes no
  difference. See [Search](../features/search.md).
- **A browser you asked LifeWell to remember is remembered for 30 days.** The Android app has no such box: one code at each
  sign-in, and you stay signed in. See [Two-step sign-in](../developers/two-step-sign-in.md).
- **The bar at the bottom of a phone folds away**, and stays as you left it.
- **The heart is a robin now**, in the app, on this site and on your phone.

## December 2026: 3.32.0

Ten languages, and doors you open yourself. The web has all of this now. Android gets it with the release that carries
this number.

- **LifeWell reads in ten languages.** Arabic and Urdu read from the right, and the emails come in your language too. See
  [Language and units](../concepts/language-and-units.md).
- **Speak.** You say what happened, LifeWell writes down what it understood, and nothing goes into your record until you have read it.
- **Two-step sign-in, if you want it**: a code from your phone after Google, and ten recovery codes for the day the phone
  is gone. See [Two-step sign-in](../developers/two-step-sign-in.md).
- **Settings has a place for other apps**: a key for a script, a connection for an AI assistant, messages to your own
  server, a calendar address. Each one can do what you allowed and nothing else, and you can end it. See
  [Developers](../developers/index.md).
- **Pro and Family can be paid by card**, every month or every year. See [Plans](../plans.md).
- **A short tour on the pages that need one**, and one page that shows how LifeWell works from start to end. See
  [Tours and the walkthrough](../getting-started/tours-and-walkthrough.md).

On Android, that release also brings:

- **Entries without a connection.** Water, mood and steps you log without a connection stay on your phone and are sent when
  you are back online. See [Offline and sync](../concepts/offline-and-sync.md).
- **A location history, if you choose to record one.** It is approximate, and it runs in the background: a notification
  stays visible, points are rounded to roughly 100 metres and kept for up to 90 days, and they reach your account only if
  you keep a copy there. See [Location history](../features/maps.md#location-history).

## 29 October 2026

- **The home page paints sooner on a phone.** Its styles now travel inside the page, so the first screen no longer
  waits for a separate file, and the longest pause while it starts is shorter.
- **The profile link says whose it is.** Screen readers now hear *"Your profile"* with your initials, and every link
  that opens a new tab says so.
- **A browser security policy is enforced on every page.** It lists the services LifeWell is allowed to load scripts,
  connections and frames from, and the browser refuses anything else.
- **Private pages are never offered to search engines as the home page.** An address inside the app now tells search
  engines not to list it.
- **A step that does not exist is cleaned from the address.** Opening *How LifeWell works* at a step that is not one of
  its six goes to the first step and removes the stray number.

## 27 and 28 October 2026

- **Identity card pictures are kept, and removed.** Adding the front and back of a person's card now stores both
  pictures, and removing the card deletes them. See [Identity card pictures](../domains/people.md#identity-card-pictures).
- **A Family seat sends its notice.** Giving a seat to a family connection, or taking it back, now reaches their
  inbox.
- **A long name is told so.** A name holds up to 60 characters, and a longer one now says *"That is longer than 60
  characters. A first name or Ammi is enough."*
- **The permissions page names three more groups** that Android grants when the app is installed: a count on the
  app icon, receiving notifications and Google Play purchases. See
  [`/permissions`](https://lifewellapp.com/permissions).
- **A new app icon.** The icon, the browser tab and the Android launch screen now carry the mark from the app's
  header. The Android app shows it from its next update on Google Play.

## October 2026: 3.23 to 3.25

Version 3.25.0 reached Google Play and the web in October. The web app updates by itself; the Android app takes the same
changes as an over-the-air update.

- **People first.** The home page now reads *"The people and moments of your life, in one place."* The menus
  now start with you, family and work, and memories; on a phone the bottom bar reads Today, People, Speak,
  Memories and More. See [People](../domains/people.md).
- **A tour on the pages that matter.** A tour button sits in the header, and each of those pages shows a one-time hint.
  You can skip a tour, close it or jump to any step, on a phone as well as a desktop.
  [`/how-lifewell-works`](https://lifewellapp.com/how-lifewell-works) walks through the whole app with real
  screens. See [Tours and the walkthrough](../getting-started/tours-and-walkthrough.md).
- **Jobs.** Exports and the recordings Speak is reading are listed on `/jobs`, with a notification when an export
  is ready. See [Jobs](../your-data/export.md#jobs).
- **Faster first paint.** Public pages now arrive already drawn, before any script runs.
- **Share an appointment in a chat.** *Share something from my record* sends a link to an upcoming appointment,
  never a copy of your record. See [Sharing an appointment in a chat](../features/community-and-chats.md#sharing-an-appointment-in-a-chat).
- **The permissions page names the microphone.** On the web, the browser asks for the microphone only while you
  record in Speak it. See [`/permissions`](https://lifewellapp.com/permissions).
- **On Pro and Family, AI keeps working when the free credit rests.** The free AI credit is spent in hourly allowances.
  When it is unavailable, a low-cost paid model answers inside the plan's normal allowance, so nothing extra is granted or
  charged. On Free the AI waits, and a recording you send meanwhile is kept and turned into records then. The
  [privacy policy](https://lifewellapp.com/privacy) names every AI service involved.

## 25 September 2026

- **Prices are in US dollars.** Pro is $9.99 a month or $99.90 a year. Family is $8.99 per seat a month or
  $89.90 per seat a year, from three seats with no upper limit; you choose the number and hand seats out
  afterwards, only to somebody already connected to you as family. A seat shares nothing, either side can end
  it, and if the plan ends every seat ends. The Android purchase path uses Google Play Billing, but it is
  switched off pending device and store proof; the app does not link to another checkout. See [Plans](../plans.md#family-seats).
- **Choose a number from your contacts.** A *Contacts* button beside every phone number field lets you pick
  one number. Android asks for reading and changing contacts as one permission; LifeWell reads only the
  contact you pick and never changes your address book. See
  [People](../domains/people.md#choosing-a-number-from-your-contacts).
- **Identity card pictures for a person in your record** — front and back, kept with LifeWell, encrypted,
  opened only by administrators for a check, and never shown to you, the person or any link. See
  [People](../domains/people.md#identity-card-pictures).
- **A shorter menu.** Star any page to keep it under *Favourites* at the top of the menu, up to 12. *All
  pages* at the foot of the menu lists everything, a page with others beside it ends with a *More in …* row, and *Sign
  out* is easier to find — under your name on a phone, at the foot of the sidebar on a desktop, on your profile and
  first under Settings → Security.
- **Asking somebody to connect is one request.** When it cannot be sent — their entry has no email address,
  the address is your own, or you have asked too often — the app says which.

## The two version numbers

The store listing calls this release **LifeWell 3.0**. The build carries the version string **3.22.0**. They
are the same release.

The middle number of a LifeWell version name is its Android version code, and this one is 22 — so the name
has to read 3.22.0 and the build refuses to be made if it does not. Release notes for each version appear on
the [Google Play listing](https://play.google.com/store/apps/details?id=com.aoneahsan.lifewell).

## The backend changed

From the document database the 2.x app used, to Postgres.

The reason is not fashion. The 2.x app exhausted a free daily read quota and took itself down for a day, until the quota
reset. And sharing part of a record with one named person is a row-level question,
which Postgres answers in the database rather than in a rules file that has to stay in step with every query.

The consequences you can feel: no read quota to exhaust, every list capped in the database, and a share model
that is enforced where the data is.

## One store behind every tracker

`/tracking`, `/health/water` and the dashboard quick action were three places that wrote the same number and
drifted. They are now three views over one store. A glass logged in one of them appears in the others.

## New in this release

- **[Calendar and appointments](../features/calendar-and-appointments.md)**, with a checklist on each
  appointment.
- **[Reminders](../features/reminders.md)**, with three master switches and quiet hours for each device. Android itself
  delivers the ones for a calendar entry or a desk break; a medicine prompts you in the LifeWell inbox.
- **[Community and chats](../features/community-and-chats.md)** — groups, posts, replies, messaging, blocking,
  and a moderation route that never tells an author who reported them.
- **[Professionals](../features/professionals.md)**, with a verification that claims exactly one thing.
- **[Blood donation](../features/blood-donation.md)**, with a contact release given once and withdrawable.
- **[The shopping list](../features/shopping-list.md)**, shareable as plain text.
- **[Six area switches](../domains/overview.md#switching-an-area-off)** — turn an area off without deleting
  anything.
- **[Sharing](../domains/sharing.md)**, the seventh area and the only one with no switch — a link can show a tracker,
  your medications or a tree, one tab per thing shared.
- **[Gender-aware screens](../getting-started/first-run.md#the-one-answer-that-changes-what-you-see)** — one
  answer decides whether six life-stage screens are listed.
- **[Export in three formats](../your-data/export.md)**, built on your device, plus scheduled exports on a paid
  plan.
- **[One appearance panel](../concepts/appearance.md)** with eight settings, applied before the first paint.
- **[An admin panel](../admin.md)** over an audit log nobody can write to directly.
- **[A referral programme](../features/referrals.md)**, which counts a confirmed sign-up and never a click.

## Removed

- **iOS.** Removed 2026-07-16, because there is no Apple Developer account. See [iOS](../platforms/ios.md).
- **The browser extension.** It was never published, so there is nothing to install. See
  [Browser extension](../platforms/browser-extension.md).
- **Calculators that duplicate ZTools.** Their fourteen addresses redirect there. See [Tools](../features/tools.md).

## Not built, or not switched on \{#not-built-yet}

Stated here in one place so nothing on this site has to be read hopefully:

| | |
|---|---|
| Subscribing inside the Android app | Built, and switched off at the moment. [Plans](../plans.md#on-android) |
| Push for what happens in your account | Not built. Push carries messages from the LifeWell team. [Reminders](../features/reminders.md#push-notifications) |
| Editing a post you wrote | Not built. You can delete it. [Community and chats](../features/community-and-chats.md) |
| Drawing a line between two people yourself | Not built. A line comes from a reply you keep to a tree link, or from an app you connected. [People](../domains/people.md) |
