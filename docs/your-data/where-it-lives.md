---
title: Where your record lives
description: Your record lives in a Postgres database, photos in your Google Drive, recordings in our own storage service, and waiting quick logs on your device.
keywords: [lifewell offline, google drive storage, where is my data stored, sync, postgres]
topics: [your-data, privacy, concepts]
sidebar_position: 3
---

# Where your record lives

Four places, and they hold different things on purpose.

| What | Where | Who can read it |
|---|---|---|
| Everything you type | A Postgres database, hosted by Supabase in the Asia-Pacific (Singapore) region | You, and anyone you [shared it with](../domains/sharing.md) |
| Photos and files | **Your own Google Drive** | You, and a connected person you gave a level for your photos |
| Speak it recordings, scheduled copies, identity card pictures and a receipt you attach for a transfer | Our own storage service, privately | You, for a recording or a copy. LifeWell administrators, for a card or a receipt, to check it |
| Preferences, session, drafts, waiting quick logs, and [location points](../features/maps.md#location-history) unless you keep a copy in your account | Your device | You, on that device |

How long our own storage service keeps each of them:

- **A Speak it recording** stays until you delete it.
- **A scheduled copy** of your record is deleted seven days after it is made.
- **The photographs of your own identity card** are deleted once a person has checked it — at once if it is verified, and
  30 days later if it is not accepted.
- **A picture of somebody else's card** stays until you remove it, that person or your account.
- **A receipt for a transfer** is deleted once the plan is granted or refused.

## When the connection drops

LifeWell normally writes your record to its database. When the connection drops, the app blocks the current
page until a real request succeeds. While **Keep working offline** is on, in **Settings → Preferences**, you may choose
to keep logging water, mood, steps, a cycle day or an episode of a condition. Those changes are held on this device and
replayed after reconnecting. More in [Offline and sync](../concepts/offline-and-sync.md).

What that means in practice:

- A queued quick log is not visible on another device until the server accepts it.
- Other record changes and server reads need a connection.
- The service worker does not cache pages, so a closed tab cannot reopen LifeWell offline. The Android app opens and shows
  the same message.

## Photos are in your Drive, not ours

LifeWell asks Google for a scope that reaches **only the files LifeWell itself created**. It cannot list, read
or touch the rest of your Drive, and that is a property of the permission rather than a promise about our
conduct.

We hold a reference to the file, not the file itself.

| If you… | Then… |
|---|---|
| Disconnect Drive | Captions, dates and memories stay. The images are unreachable until you connect it again |
| Delete a file in Drive | The image is gone. LifeWell still knows there was one |
| Export your record | You get the references and the captions, never the image bytes |
| Delete your LifeWell account | The references go. The files stay in your Drive, for you to delete there |

The trade is that a photo depends on a Google account you control, rather than on storage we control. That is
the direction the trade was meant to run.

## The database, and what stops another account reading you

Every table has row-level security on, and every read the app makes runs **as you**. There is no service key in the
browser.

The rules are written so that a query has to prove its own ownership from its own filters. That matters
because Postgres row-level security *filters* a list rather than refusing it — a query missing its owner
filter returns fewer rows rather than an error, which looks fine in a review and is not fine.

The rules are tested against rows that exist, because a query returning zero rows satisfies any rule vacuously.

## Backups

There is no point-in-time recovery behind this database, and saying otherwise would be the easy lie. Backups
are taken by hand, verified by replaying them into a throwaway database and comparing counts, and kept off
the provider that holds the live copy.

**Your own backup is the [export](./export.md)**, and it is on every plan including Free for exactly this
reason. A product that holds your life and charges you to get a copy of it is a product with a hostage.

## What else leaves your device

Photos go where your own Google account keeps them. What you send to an AI feature goes to the provider LifeWell uses,
and [the three places that do so](../concepts/privacy-and-security.md#what-goes-to-an-ai) are listed with what each one
sends. Analytics and error reports go to the services named in [Integrations](../reference/integrations.md), and neither
carries the contents of your record — an error report names the screen and the failure, not what you wrote on it.

Nothing about your record is sold, and there is no advertising network in the product.
