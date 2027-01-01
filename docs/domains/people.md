---
title: "People: family, friends and work"
description: "Where LifeWell starts: you, the people who matter and what you know about them. Family and work trees, connections, places, messages, community and directories."
keywords: [lifewell family tree, work tree, connections, contacts picker, identity card picture, community, chats, professionals directory, blood donors]
topics: [domains, people]
sidebar_position: 2
sidebar_label: "People"
---

# People

Where LifeWell starts. You begin with yourself, add the people who matter — family on one side, work on the
other — and keep what you know about them and the moments you share.

## People

`/people` is a record of the people in your life — who they are to you, and the details you would otherwise
keep in four places. Adding someone does not tell them. If you invite them, they get one email saying you added
them, and nothing from your record goes with it.

`/people/import` brings a list in rather than making you type it. Paste a list of names, or choose a contacts export
(.vcf) or a spreadsheet saved as CSV. It takes up to 200 names at a time, reads names only, and shows you everyone
it found before anything is saved. The file is read in your browser and never uploaded.

### Choosing a number from your contacts

On Android, a **Contacts** button sits beside every phone number field. Press it and your phone shows your
contacts; you pick one, and LifeWell reads only that contact's name and numbers and keeps just the number you
choose. Android asks for reading and changing contacts as one permission, and it asks only when you press
Contacts. LifeWell never adds, changes or removes a contact, and your address book is never uploaded, searched
or stored. Say no and you type the number instead — every phone field works either way.

### Identity card pictures

On a person in your own record you can add a picture of the front and back of their identity card — JPEG,
PNG or WebP, up to 5 MB a side. A number alone can be mistyped; the picture is what a check is made against
if a match is ever questioned.

- **Where it is kept.** With LifeWell, encrypted, and not in your Google Drive.
- **Who can open it.** Only LifeWell administrators, for a check, and every opening is written to the audit log with who
  opened it and when. You can see that it is kept, its size and the date you added it, but not the picture
  itself.
- **Who never sees it.** The person it belongs to, anybody you connect with, and any shared link.
- **How it goes.** Removing the picture, deleting that person or deleting your account removes it from live
  storage. An earlier copy remains in encrypted manual backups until those backups rotate.

### Email needed

The **Email needed** filter on the People page (`/people?filter=email-needed`) lists the people in your record
who have no email address and whom you have not marked as having none. People you import by name alone arrive
with no email address, so they appear here. Tick that a person has no email address and they leave the list.
When nobody is owed one, the page says so: *Everyone in your record has an email address, or you have said
they have none.* An email address is what [a request to connect](#when-somebody-invites-you) is sent to.

## Trees

- **`/people/family-tree`** — your family, each person in the band their relationship to you puts them in.
- **`/people/work-tree`** — the same idea for colleagues and reporting lines.

Both are built from the same store of people and relationships, so somebody who is in both is one record
rather than two.

A line between two people comes from a reply you keep to a tree link, or from an app you connected. A screen for drawing
one yourself is not built.

## Connections and groups

- **`/people/connections`** — people who also use LifeWell and have agreed to be connected to you. In the
  menu it sits under [Sharing](./sharing.md), as *Partner sharing*. On each person's own page you choose
  [a level for each part of your record](./sharing.md#a-level-for-a-connected-person).
- **`/people/family-groups`** — three groups of people: **Inner circle**, **Family** and **Wider circle**. Each marks a
  suggested level on that person's page, and nothing else. Moving somebody between groups shares nothing and unshares
  nothing. A Family plan's seat goes only to somebody you are connected to and keep in your Family group, and a seat
  shares nothing either — see [Family seats](../plans.md#family-seats).

Asking somebody to connect is one request, from their entry in your record or with **Invite someone to connect** on
`/people/connections`, where you can add a line for them. Somebody who has an account finds the request in LifeWell, with
your line beside it, and gets no email. Somebody who has none gets one email: at most twenty go out in a day, and one to
the same address in 30 days. If their entry has no email address, if the address is your own, if the two of you are
connected already, or if you have asked too often, the app says which rather than failing quietly. [Email
needed](#email-needed) lists everybody in your record who still has no address.

### When somebody invites you

If somebody invites you before you have a LifeWell account, you receive an email with a link, and the line they wrote for
you if they wrote one. Open the link, create your account and finish onboarding, and the invitation is kept: their request
to connect is waiting for you when you are in.

| Who | Notice | What it says | Action |
|---|---|---|---|
| You | *[their name] would like to connect with you* | Their request to connect is waiting for you. | *Review the request* |
| The person who invited you, if your account is new | *[your name] joined LifeWell* | The person you invited now has an account. | *See their page* |
| The person who invited you, if you accept | *[your name] accepted your request* | You are now connected. | *What they can see* |

Accepting connects your accounts. It shares nothing, in either direction, until one of you chooses something to share.
Declining tells them nothing beyond that the request is closed, and they cannot ask again for thirty days.

An invitation nobody answers expires by itself after 30 days, and whoever sent it is told three days before. Every
invitation email carries a link that stops invitations to your address, with one click and no account.

## Places

`/maps` holds saved places and association views connecting memories, notes, people and events to the place
names in your record. It does not infer geographic coordinates for those records.

`/people/location-tracking` is a separate opt-in feature, off by default: background recording in the LifeWell Android
app. Points are kept to about 100 metres, for 90 days, and stay on that device unless you also turn on a copy in your
account. `/people/location-history` lists the points, `/people/journeys` shows them as the days you moved, and one
button deletes the whole history. More in [Maps and places](../features/maps.md#location-history).

:::note[There is no location sharing between accounts]
Your location history is yours. A link can carry a tracker, your medications or a tree, and nothing else, and a level
for a connected person reaches [29 parts of your record](./sharing.md#a-level-for-a-connected-person) that do not
include it. There is no place in the database to record a share of it, rather than a screen that does not offer
the option.
:::

## Messages

`/chats` is one-to-one messaging between connected accounts. A conversation with a
[professional](../features/professionals.md) is the same mechanism with a different kind on it.

The export carries **the messages you sent**. The other person's words are the other person's record.

## Community

`/community` is a set of groups with posts and replies. Groups are a shared catalogue rather than something
you create, and every post carries the same moderation route as any other. Join the ones that fit your life now. You can
leave any of them when you like; what you wrote there stays until you delete it.

You can block someone: when you report a post, tick that you also want that person's posts hidden from you. **People you
blocked**, in **Settings → Sharing**, is where you take it back. Who you have chosen not to see is your own decision and
your own record, and it is in the export.

## Professionals

`/professionals` is a directory of practitioners who have listed themselves. A registration number appears on a listing
only once we have found it, under their name, on the public register they named. See
[Professionals](../features/professionals.md).

## Blood donation

`/blood-donors` is a public directory, and `/profile/blood-donor` is where you list yourself. See
[Blood donation](../features/blood-donation.md).

## Sharing

Everything above answers to one sharing model, which is an area of its own: [Sharing](./sharing.md).
Nothing here is visible to another account unless you made it so.
