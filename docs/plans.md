---
title: "Plans: Free, Pro and Family"
description: "Free, Pro and Family: what each plan includes, how Family seats work and the two ways to pay. Pro is $9.99 a month and Family $8.99 per seat, in US dollars."
keywords: [lifewell plans, lifewell pricing, free plan, pro plan, family plan, family seats, google play billing]
topics: [plans, account]
sidebar_position: 8
sidebar_label: "Plans"
---

# Plans

Three tiers. [`/plans`](https://lifewellapp.com/plans) in the app is the live version of this page, and
it renders from the same table the server gates on.

Prices are in US dollars.

| | Free | Pro | Family |
|---|---|---|---|
| Monthly | $0 | **$9.99** | **$8.99 per seat** |
| Yearly | $0 | **$99.90** | **$89.90 per seat** |
| Seats | 1 | 1 | 3 or more, no upper limit |
| People you can record | 50 | Unlimited | Unlimited |
| Entries | Unlimited | Unlimited | Unlimited |
| Storage | 5 GB | 50 GB | 200 GB, shared between them |
| Export a selected date range, up to 5,000 rows per table | Yes | Yes | Yes |
| Read-only share links | Yes | Yes | Yes |
| Scheduled exports | — | Yes | Yes |
| Consultation requests waiting for an answer | Up to 10 | Unlimited | Unlimited |
| AI food estimates a month | 50 | 1,000 | 1,500 each |
| AI notes on your readings a month | 10 | 100 | 150 each |
| Speak it recordings made into records a month | 20 | 200 | 300 each |
| How the AI thinks | Spark, quick and light | Pulse, sharper reasoning | Surge, the deepest thinking |
| Access keys for programs of your own | 5 | 25 | 25 |
| Requests from other apps a day | 5,000 | 50,000 | 50,000 |
| Webhook addresses | 3 | 20 | 20 |
| Connected apps, such as Claude or ChatGPT | 3 | 10 | 10 |
| Calendar feeds | 3 | 10 | 10 |

Family starts at three seats — $26.97 a month for three. You choose the number when you buy, and hand the
seats out afterwards. Pro has Surge as well once you have been on it for three months in a row.

## Family seats

A seat changes which plan somebody is on, and nothing else.

- **Who can be given one.** Somebody already connected to you on LifeWell as family, and kept in your
  [Family group](./domains/people.md#connections-and-groups). A seat cannot go to a stranger.
- **It shares nothing.** You cannot see the record, entries, people or files of somebody holding one of your
  seats, and they cannot see yours. What you see is that they hold a seat, and the date they took it.
- **Either side can end it**, at any time.
- **If the plan ends, every seat ends with it.** Each record stays exactly as it is; anything above Free's
  limits becomes read-only until that person chooses a plan of their own.

## How the free tier is drawn

The tiers are not split by how much of the product you get. They are split by **what a use of it costs to
run**:

- A row in a table costs nothing, so Free is generous with it — 50 people, unlimited entries, read-only share
  links on.
- Storage costs real money but not per use, so it is smaller on Free rather than absent.
- An AI estimate, a note on your readings and a Speak it recording are money out on every press, so they are limited
  tightest — and **bringing your own key removes those limits on every tier, including Free**. When your key is not
  accepted, LifeWell says so and leads you to **Settings → AI**; it never turns to another key in its place.
- A job we run on a timer is recurring work nobody asked for at that moment, so scheduled exports are a paid
  capability.

**Export is on every tier**, and that is not an oversight. A product that holds your life and charges you to
get it back is a product with a hostage.

## Two ways to pay

### On the web

`/profile/premium` shows the plans and how to pay. Card payments go through Polar, which takes the payment as
the reseller and sends your invoices. LifeWell never sees your card number. The plan renews until you cancel,
and cancelling keeps it until the end of the period you paid for. Where it is offered, you can also transfer
the money and tell us instead.

### On Android

On Android, purchases go through **Google Play Billing**, because Google requires digital goods on Android to
be sold that way. There is never a link inside the app to pay somewhere else, and the Android panel never
shows a web price or compares the two.

When subscriptions are available in the app, Google Play handles the purchase in your currency. Your LifeWell
plan follows your account, and you can manage that subscription in Google Play.

## What a plan actually gates

The server refuses. A limit is not a hidden button — if you are over a ceiling, the write is declined by the
database rather than by the interface declining to offer it. That is why a limit still holds when a request
does not come from the app.

Limits live on the plan row, so they can be changed without a release. The numbers above are what the plans
carry today.

## Grants and end dates

A plan applied by an administrator carries its own end date, and the reason it was granted travels with it.
A plan that has already lapsed cannot be granted, because it would be invisible on every screen and would
report no error.

A [referral reward](./features/referrals.md) extends a paid plan rather than replacing it.

## Changing or stopping

- **Web** — A card subscription renews every month or every year until you cancel it, and cancelling keeps the
  plan until the end of the period you paid for. A payment by bank transfer buys one period and does not renew
  by itself — the plan steps back down on the date shown, unless you pay for another one.
- **Android** — manage or cancel the subscription in Google Play, which is where the transaction lives.
  Cancelling there keeps the plan running until the period you have already paid for ends.
  LifeWell has no cancel control of its own, because Google holds the transaction and a button
  wired to nothing is worse than no button.

With a card subscription, `/profile/premium` has the rest under **Your subscription**:

- **Pay yearly instead**, **Pay monthly instead** and the number of Family seats. A change is charged or credited for
  the rest of this period. Seats cannot go below the people already seated; take a seat back first.
- **Cancel renewal**, and **Keep my plan** to turn renewal back on before the period ends.
- To go from Family to Pro, cancel renewal, and press **Upgrade to Pro** on its card once Family has ended.
- **Payment method and invoices**. A paused subscription is started again there, and everything in your record stays.

Nothing about your record changes when a plan ends. You drop to Free limits for new writes; what you already
recorded stays, and [export](./your-data/export.md) is on every tier.
