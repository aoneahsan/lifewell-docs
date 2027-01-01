---
title: Questions people ask
description: Answers to what people ask before trusting an app with a life — cost, privacy, getting your record out, offline use, and what LifeWell refuses to do.
keywords: [lifewell faq, is lifewell free, lifewell privacy questions, export data, delete account, family seats, contacts permission, favourites]
topics: [faq]
sidebar_position: 10
---

# Questions people ask

## Is it a health app?

No. LifeWell keeps the people and moments of your life in one place. You start with yourself, add the people
who matter, keep what you know about them and the moments you share. Everything else LifeWell holds is there
to help your life go well. It holds [seven areas](./domains/overview.md) — people, memories, everyday and
sharing, then health, mind and life stages around them — with **you** in the middle. Health is one of them.
It is not the point of the app.

Introducing it as a health tracker gets the product wrong.

## What does it cost?

There is a Free tier and two paid ones, priced in US dollars — Pro at $9.99 a month or $99.90 a year, and
Family at $8.99 per seat a month or $89.90 per seat a year, from three seats. Card payments go through
Polar, which takes the payment as the reseller and sends your invoices. When subscriptions are available in
the app, Google Play handles the purchase in your currency. The full comparison is on [Plans](./plans.md).

**Export is on every tier, including Free.** A product that holds your life and charges you to get a copy of
it is a product with a hostage.

## What does a Family seat give the person who holds it?

The Family plan's limits, and nothing of the payer's. A seat shares no record, entry, person or file in either
direction; the payer sees only that you hold a seat and the date you took it. A seat can only go to somebody
already connected to the payer as family, either of you can end it, and if the plan ends every seat ends —
anything above Free's limits then becomes read-only. See [Family seats](./plans.md#family-seats).

## Can I get my record out?

Yes. Choose a date range and download record data as JSON or CSV, or a PDF summary. Each table is capped at
5,000 rows per export. [The format page](./reference/export-format.md) says what each file contains.

A copy you download is built in the page you have open, and none of it is kept on our side. On Pro and Family you can
also ask for one on a schedule. LifeWell makes that one itself and keeps it for seven days. See
[Export a copy](./your-data/export.md#scheduled-exports).

## Can I delete everything?

You can delete the live account from **Settings → Your data** after confirming the action. Encrypted manual
backups may retain earlier data until rotation. If you cannot sign in, the public
[`/delete-account`](https://lifewellapp.com/delete-account) page explains the help route. See
[Delete your record](./your-data/delete.md).

You can also delete one area and keep the rest, from **Settings → Your data → Delete a single domain**. The app says how
many records it removed. See [Delete one area](./your-data/delete.md#delete-one-area).

## Does it work offline?

LifeWell pauses the app when the connection drops. While **Keep working offline** is on, you can choose to keep logging
water, mood, steps, a cycle day or an episode of a condition on this device until the connection returns. Pages are not
cached for offline use. See [Offline and sync](./concepts/offline-and-sync.md).

## Where are my photos?

In **your own Google Drive**, under a permission that reaches only the files LifeWell created. We hold a
reference to the file, not the file itself. See [Where your record lives](./your-data/where-it-lives.md).

## Is it end-to-end encrypted?

No, and it would be easy to imply otherwise. Your record is encrypted in transit and at rest by the database
provider, and it is readable by that database. Nothing about it is sold, and there is no advertising network in the
product.

## Will it nag me?

Only as far as you ask it to. A medicine prompts you in the LifeWell inbox once you tick its reminder, and never by phone
notification or email. A calendar entry with a time can alert you an hour before, on Android, when you allow
notifications. The desk breaks are off until you turn them on, and the water tracker sets no drink reminders. See
[Reminders](./features/reminders.md).

There is no streak, no score and no rank. **Achievements** count what is in your own record, and a switch hides them. The
weekly summary on Sunday is off until you turn it on, and it does not say how the week went. A record with gaps in it is
still a record.

## Is there an iPhone app?

No. [iOS was removed on 2026-07-16](./platforms/ios.md) and will be re-added when an Apple Developer account
exists. The web app runs in Safari and is the same application.

## Is there a browser extension?

No. The extension was [never published to a browser store](./platforms/browser-extension.md), so there is nothing to
install. The web app opens in any current browser.

## Why does Android ask about my contacts?

Because you pressed **Contacts** beside a phone number, and only then. Android asks for reading and changing
contacts as one permission; LifeWell reads only the one contact you pick — its name and numbers — keeps only
the number you choose, and never adds, changes or removes a contact. Your address book is never uploaded,
searched or stored. Say no and you type the number instead. See
[Privacy and security](./concepts/privacy-and-security.md#permissions).

## Who can see a picture of somebody else's identity card?

Only LifeWell administrators, for a check, and every opening is logged. You can see that the picture is kept,
its size and the date, but not the picture itself, and it is never shown to the person, any connection or any
shared link. It is kept with LifeWell, encrypted — not in your Google Drive — until you remove it, delete the
person or delete your account. See [People](./domains/people.md#identity-card-pictures).

## How do I keep the pages I use at the top of the menu?

Press the star in the top bar. The page then stands under **Favourites** at the top of the menu — up to 12, kept on your
account, and removing one asks first. **All pages**, at the foot of the menu, lists every page with a star beside it.

## Where is Sign out?

Under your name in the phone menu, at the foot of the sidebar on a desktop, on your profile, and first under
Settings → Security.

## Who can see what I record?

Nobody, unless you [shared it](./domains/sharing.md). A link can carry a tracker, your medications or a tree, and nothing
else — there is no scope for your journal, your memories, your notes or your location. Somebody connected to you sees the
parts you gave them [a level](./domains/sharing.md#a-level-for-a-connected-person) for, and nothing beside them.

An administrator cannot read your record either: the account list returns an allowlist of columns and no
health column is in it.

## Who builds it?

The LifeWell team. It is direct about what it cannot do, which is most of this page —
see [Who builds LifeWell](./about/the-developer.md).

## Something is wrong

[`/contact`](https://lifewellapp.com/contact) in the app, or
[`/support`](https://lifewellapp.com/support).
