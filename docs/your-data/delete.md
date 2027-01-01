---
title: "Delete your LifeWell record or one area"
description: Delete your whole account, or one of the seven areas and keep the rest. What each one removes, what it deliberately keeps, and what it cannot reach.
keywords: [delete lifewell account, delete my data, gdpr deletion, account deletion]
topics: [your-data, privacy]
sidebar_position: 2
sidebar_label: "Delete your record"
---

# Delete your record

`/settings` → **Your data**. Export sits above delete on that screen, in that order, deliberately.

## Delete your account

The whole record and the account behind it.

The flow is: **Your data** → **Export a copy** → **Delete account** → type `DELETE` to confirm → signed
out immediately, record gone. An email to your address says the account is deleted.

If you pay for a plan, it ends with the account, and nothing more is charged. A Family plan ends for everybody who has a
seat.

There is no soft archive in the live account. Encrypted manual backups may retain earlier data until rotation,
as the privacy page explains. The app sends the request to the account-deletion service using your signed-in
session; it does not ask you to enter an account ID. If you cannot sign in, the public
[`/delete-account`](https://lifewellapp.com/delete-account) page explains how to request help.

## Delete one area

Remove everything in Health, or in Memories, and keep the rest. It is in `/settings` → **Your data** →
*Delete a single domain* → **Choose**.

- It runs as **one transaction**. Every table commits together or none of them does — a half-deleted area
  with no record of where it stopped is worse than either outcome.
- It **tells you how much went**: one number, for every record removed.
- It writes a line to your account's own log, under *Domains you have removed*, so the deletion is a thing that
  happened rather than an absence you notice later.
- You have to **type the words** the dialog shows you — `DELETE HEALTH`, `DELETE MEMORIES` — and the server checks them
  as well as the dialog. A confirmation that only exists in the interface is a nicety; this is a boundary.

### What each area takes with it

| Area | What goes |
|---|---|
| **Family and work** | Your people and your trees, your messages, your posts and replies, your blood requests, your donor listing and your listing as a professional, and the location history your account holds |
| **Memories** | Your library, your memories and the scrapbook pages, notes and their folders. The files stay in your Drive |
| **Everyday** | The calendar and appointments |
| **Sharing** | Every link, every reply, every connection, and the comments on what was shared |
| **Health** | Trackers, medicines and doses, conditions and episodes, meals and shopping lists, and exercise |
| **Mind** | The journal, mood, sleep and energy, the guided sessions you kept, and desk breaks |
| **Life stages** | Cycle days and the basal temperature, and each child's log, growth and milestones |

A **Speak it** recording goes with every area it was made into, its sound and its words together.

### One cascade worth knowing about

Deleting **Family and work** also removes the photo tags that say who is in a picture, because a tag points at a person
who will no longer exist. The photos stay. Those rows are in the number you are shown rather than vanishing from an area
you did not choose.

### Family and work, and Sharing, are deleted separately \{#people-and-sharing-are-deleted-separately}

Deleting **Family and work** does not touch what you share. Deleting **Sharing** revokes every link, ends every
connection and deletes every reply waiting for you, and your people stay exactly where they are. Clearing out a contact
list should never quietly end what your doctor can read. See [Sharing](../domains/sharing.md).

### What deleting an area deliberately keeps

| Kept | Why |
|---|---|
| Notifications | A delivery record spans every area. Deleting Health must not silently delete a notice about a share |
| Your AI provider key | An account-level credential, not content in any area |
| Your Google Drive connection | A live credential and an external connection. Severing it is its own action, in settings |
| The plan you pay for | Account-level, by card or through Google Play. Deleting it would strand an entitlement you paid for |
| AI usage metering | Account-level, and it is what a limit is counted from |
| A Speak it recording that became no record | It belongs to no area. It stays until you delete it, under *Your recordings* on the Speak it page at `/voice` |
| A conversation itself | It belongs to everybody in it. Your messages go with **Family and work**, and it stays for whoever is left |

## Hiding is not deleting

[Switching an area off](../domains/overview.md#switching-an-area-off) keeps every row. Deleting an area keeps
none. They are two controls in two places for exactly that reason.

## What deletion does not reach

- **Files in your own Google Drive.** LifeWell holds a reference; deleting your record removes the reference.
  The files are in your Drive, and they are yours to delete there. See [Where your record
  lives](./where-it-lives.md).
- **What somebody has already seen.** A page that was open stayed open, and a screenshot is a screenshot. The messages
  and posts you wrote do go.
- **Encrypted backups, until they are rotated out.** They are taken as whole snapshots and are not individually editable.
- **Administrative audit lines about your account.** A log an actor can erase is not a log; those lines
  outlive the account they describe, and they name an action rather than your record.
