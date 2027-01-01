---
title: "Maps and places: the Connections view"
description: "The Connections view links memories, notes, people, events and the place names you saved, read from the original records. Location history is a separate opt-in."
keywords: [lifewell maps, memory map, saved places, location history, place tracking]
topics: [features, people, memories]
sidebar_position: 10
sidebar_label: "Maps and places"
---

# Maps and places

The menu calls `/maps` **Places**, and the page itself is headed **Connections**. It shows how things you already
recorded relate, with a Places layer for names you attached to memories or events. It reads the original records
rather than making a second copy or inferring geographic coordinates. A dashed line is a connection you have not
confirmed.

## The connection views

| Address | What it opens |
|---|---|
| `/maps` | The Connections view with layers for everything, people, places and location history |
| `/maps/memories` | The same view, starting from your memories |
| `/maps/notes` | The same view, starting from your notes |
| `/maps/events` | The same view, starting from your appointments |
| `/maps/chats` | The same view, starting from your conversations |
| `/maps/people` | A graph of people and their relationships |

`/maps/full` gives the people graph more room by removing the surrounding page. A large record shows its closest part
first, and opening any thread keeps following it.

## Saved places

A place here is the name you entered, not a position LifeWell collected. The Places layer lists memories
and calendar entries with place names. Each name stays with its memory or calendar entry, and goes with it into
[the export](../reference/export-format.md).

## Location history

Recording where you are is a separate feature, **off by default**, and it stays off until you turn it on at
`/people/location-tracking`. It records in the LifeWell Android app, from version 3.32.0. Android asks for approximate
location first. To keep recording after LifeWell closes, you choose its background access option in Android Settings. You
can refuse either permission and keep using the rest of LifeWell.

Points are kept to about 100 metres and for 90 days. They stay on that device unless you also turn on *Keep a copy in my
account as well as on this device*; the copy is held by Supabase, LifeWell's hosting provider. `/people/location-history`
lists the points, `/people/journeys` shows them as the days you moved, and **Delete all location history** removes
everything in one action without turning recording off.

:::note[Location is never shared with another account]
A link can carry a tracker, your medications or a tree, and nothing else, and a level for a connected person reaches
[29 parts of your record](../domains/sharing.md#a-level-for-a-connected-person) that do not include it. There is no
location scope, and that is a fact about the database rather than a screen that chooses not to offer one.
:::

## What the export carries

The positions your account holds are in JSON and CSV under *Saved places*, with your location settings beside them. The
PDF counts the positions instead of printing a list of coordinates. Points kept only on your phone are not in an export.
