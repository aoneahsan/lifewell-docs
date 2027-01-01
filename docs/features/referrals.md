---
title: The referral programme
description: "Invite someone, and a confirmed sign-up earns points, a badge and, past a threshold, a month of a paid plan. Every number is an admin setting, not a constant."
keywords: [lifewell referral, invite a friend, referral rewards, free month]
topics: [features, plans]
sidebar_position: 8
---

# The referral programme

You get a link. Someone opens it and makes an account. When their sign-up is **confirmed**, you earn points and a
badge, and past a threshold you earn a month of a paid plan.

## What confirmed means

Confirmed is a real signal, not a click: the invited account has to be a new one **and** have a verified email
address. It is decided by the server at the moment both are true. A link opened by somebody who already has an
account counts for nothing.

That strictness is deliberate, because the confirm path hands out a paid tier. A programme that awarded on a
click would be a programme that paid for opening a link.

## The rules the database enforces

- **One account can only ever be referred once.**
- **You cannot refer yourself.** The form says so; the database is what decides it.
- **Nothing about the award path is callable from a browser.** A client-callable *confirm me* would be a
  client-callable *pay me*.

## What you can see about the people you invited

Only the count. Never a name.

The invitee is never itemised to the referrer, and that promise is kept by the column grant rather than by a
screen choosing not to render it — the query you are allowed to run does not return the identifier at all.

## A month that extends rather than replaces

If you already hold a paid plan when a reward lands, the month is added to the end of it. It does not
overwrite what you paid for.

Plan months from referrals have a limit across everybody in any 30 days. Past it, the points and the badge still land,
and the plan month waits its turn until the limit has room.

## Free plan links

A second reward counts people who stay. A referral *qualifies* when the person you invited subscribes, or when they use
LifeWell on enough days soon after joining, saving something on each of them, and hold a few connections. Every so many
qualified referrals earn you links to give away. Each link gives one person a paid plan for a while, works once, and
stays open for a year. A paid plan they already have is extended, never replaced.

## Every number is an admin setting

Points per confirmed sign-up, the badge, the threshold, how many months, which plan, the limit in any 30 days, and what a
qualified referral takes and earns are all settings on the platform rather than constants in the code. They can move
without a release, and the sentence you read is generated from whatever they currently are.

The exact thresholds and caps are visible only to signed-in accounts. They are precisely what somebody
building an abuse ring would want to know.

## Where your link is \{#where-it-stands-today}

**Achievements** carries it, under **Invite someone**. Anybody who opens this and makes an account counts once
their email is confirmed. Who joined is never shown — only the count.

If the page reads *Invitations are switched off for now*, referrals you have already had are unaffected, and
the badge you earned for them stays earned.

What you invited and what it earned are in [the export](../reference/export-format.md) as **People you
invited** and **What your invitations earned**.
