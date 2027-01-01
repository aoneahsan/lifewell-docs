---
title: "Offline and sync: when the connection drops"
description: "LifeWell pauses the app when the connection is lost and resumes without a reload when it returns, with an optional way to keep quick logs on this device."
keywords: [lifewell offline, offline logging, sync, no connection, keep logging offline]
topics: [concepts, offline]
sidebar_position: 4
sidebar_label: "Offline and sync"
---

# Offline and sync

LifeWell checks whether a real request can reach the app. When the connection drops, a full-screen message
holds the current page in place. It lifts after the connection returns and a fresh request succeeds; the page
continues without reloading.

## What works with no signal

**Keep working offline**, in **Settings → Preferences**, is on until you turn it off. With it on, the connection message
offers **Keep logging offline**, which hands the page back with a slim bar above it. Water, mood and steps can then wait
on this device, and so can a cycle day and an episode of a condition, each from its own page. They go up when the
connection returns.

The entries that wait are listed as saved on this device and not yet synced, with **Try syncing now** beside them. Check
that before you rely on one. A device holds up to 1,000 waiting entries and refuses the next one with a message, so
nothing already waiting is pushed out.

Signing out sends what is waiting first, if your connection allows it. Whatever cannot be sent is removed from the
device along with everything else of yours.

An Android reminder already scheduled on the device can still arrive without a connection.

## What does not

- **New pages and uncached assets.** The service worker does not save pages or intercept requests. Opening a
  page you have not loaded needs a connection.
- **Everything else you read or write.** Notes, journal entries, medicines, every other tracker, messages, community,
  shares, photos, appointments and sign-in need the service. Only the entries named above can wait.
- **A first load while offline.** On the web, LifeWell cannot start from a closed tab without a connection. The Android
  app opens and shows the same message.

## How a conflict is settled

Waiting entries are sent when a real connection returns, and each one carries enough identity to be sent twice without
being recorded twice. The tracker still applies its own rule:

- A tracker that **adds up** treats the second entry as another reading.
- A tracker that takes the **latest** treats it as a correction.

Two glasses of water remain two entries. A second mood for the same day takes the place of the first. An entry belongs
to the day you made it, not to the day it was sent, and it is not visible on another device until it has gone up.

## The banner

The connection message covers the page and offers **Try again**. **Keep logging offline** is the only way past it, and
only while that setting is on and you are signed in. The slim bar then keeps in view that you are offline. When the
connection returns, LifeWell sends what is waiting and brings the page up to date without reloading it.

## What is deliberately not built

There is no offline copy of the whole app, and nothing is sent while LifeWell is closed. Letting a few small entries wait
is a narrow way to keep them through a short loss of connection.
