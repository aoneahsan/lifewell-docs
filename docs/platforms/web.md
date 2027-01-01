---
title: "LifeWell on the web: browsers and limits"
description: "Use LifeWell in current Chrome, Edge, Firefox or Safari, with the same account as on Android, and read how reminders, sharing and offline behave in a browser."
keywords: [lifewell web app, browser support, progressive web app, pwa]
topics: [platforms, web]
sidebar_position: 1
sidebar_label: "Web"
---

# Web

[lifewellapp.com](https://lifewellapp.com) opens LifeWell in a browser. The Android app shares
the account and record, while notifications and sharing behave as each platform allows.

## Browsers

Current versions of Chrome, Edge, Firefox and Safari. The app needs JavaScript; the public pages can be read without it.

## What the web build does not have

Some actions depend on the browser and operating system:

- **Local reminders that arrive with the app closed.** Supported event and wellness alerts are scheduled by
  Android when notifications are allowed. A closed browser tab cannot deliver those device alerts. Medicine due-dose
  prompts are the same on both: they appear in the LifeWell inbox.
- **A platform share sheet.** Sharing a [shopping list](../features/shopping-list.md) on the web opens the
  in-app share view with an explicit copy-to-clipboard, rather than the system sheet.
- **Recording where you go.** The [location history](../features/maps.md#location-history) is recorded by the Android app.
- **Picking a number from your phone's contacts.** The [Contacts
  button](../domains/people.md#choosing-a-number-from-your-contacts) is in the Android app.

The same account and saved records are available on both platforms. Check each feature's guide for its
delivery and permission details.

## Adding it to a home screen

Most browsers will offer to install it, which gives you an icon and a window without an address bar. **Settings →
Preferences** has **Install LifeWell** where the browser allows it, and the three steps for Safari on an iPhone or iPad.
It is the same web app, and it stays up to date by itself.

## Offline

The web app blocks the current page while the connection is down. With **Keep working offline** enabled,
you can choose to queue supported quick logs on this device; the rest of the record still needs the server.
The app does not cache pages for offline opening. See [Offline and sync](../concepts/offline-and-sync.md).

## The public pages

Some addresses work with no account at all: the [tools](../features/tools.md), the baby-name browser, the
blood donor directory, the blog, the feature pages, the comparisons, the changelog, and the four legal pages. They are
ordinary pages, rendered as real HTML rather than assembled by JavaScript after loading, so a search engine or an AI
crawler reads the same words you do.
