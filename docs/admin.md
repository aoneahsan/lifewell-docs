---
title: "The admin panel: roles, limits and audit"
description: Eleven screens, three roles, an audit log nobody can write to directly, and controls that change plan limits and the referral programme without a release.
keywords: [lifewell admin, admin panel, platform administration, audit log, moderation, user management]
topics: [admin]
sidebar_position: 9
sidebar_label: "The admin panel"
---

# The admin panel

`/admin`. Not part of the product a member uses, and documented here because it decides things members feel —
plan limits, moderation outcomes, and what an administrator can and cannot see about an account.

## The three roles

| Role | Reaches |
|---|---|
| **Moderator** | The moderation queue, to read. No other screen of the panel |
| **Admin** | Everything below |
| **Superadmin** | The same, plus making somebody an admin or taking that away |

Reading the moderation queue and answering it are **two different permissions on purpose**. A moderator can
read the queue and not decide it. Adding a role and giving it the power to hide posts in one change is how a
role nobody reviewed ends up deciding what other people may say.

## The eleven screens \{#the-ten-screens}

| Screen | What it does |
|---|---|
| `/admin` | The overview |
| `/admin/users` | List accounts, grant or revoke a role, change a plan, suspend, reinstate, delete, override one account's limits |
| `/admin/plans` | Create, edit or retire a tier; resolve a plan claim; grant a plan with an end date, or by a link; Family seats; payment methods; what was bought by card and on a device |
| `/admin/moderation` | The report queue and the decision on each report; the invitations members sent; ending a shared link |
| `/admin/verifications` | Professional register checks, members' own identity cards, and the cards people added for somebody else |
| `/admin/inbox` | The get-involved messages |
| `/admin/announcements` | Compose, publish and end announcements, including promotions for other products |
| `/admin/content` | The wellness catalogue and the system tracker types |
| `/admin/settings` | Platform settings, maintenance mode, feature flags, the two payment switches, the referral numbers, how long a consultation request waits, the contact address |
| `/admin/releases` | The version everyone must reach, and why |
| `/admin/audit` | The log |

Every administrative operation behind those screens refuses an ordinary user, and it is the server that refuses rather
than the screen.

## What an administrator cannot see

**Your record.** The account list and the account detail return an allowlist of columns, and no health column
is in it. Administering an account never means reading a diary.

What an administrator does see is what was handed over to be looked at: a post somebody reported, a payment receipt, the
photographs of an identity card. Every opening of a card or a receipt is written to the audit log. A shared link is known
there only by the first eight characters of its address, so nobody can open it from the panel.

Two further deliberate blind spots:

- **A Play purchase token and the raw receipt** are outside the columns the panel can read. One is a
  credential against Google; the other is the whole receipt, and neither answers *when does this lapse*.
- **Referrals cannot be listed at all.** The only read policy scopes to a person's own rows, so an
  administrator cannot browse them.

## The audit log

`/admin/audit`. Rows arrive **only** from the server functions that perform an action. There is no insert,
update or delete permission for anybody — a log an actor can write is a log an actor can forge, and a log an
actor can erase is not a log.

Two consequences worth stating:

- Deleting an account writes its audit row **first**, and refuses to delete if that write fails.
- Audit rows outlive the account they describe. They name an action, not the record it was performed on.

## Things the panel does that a member feels

- **Plan limits are rows, not code.** A limit can move without a release, and so can a new tier. The
  panel refuses to save a paid tier that is worse than Free, and that check runs in the database in the same
  transaction.
- **A plan grant carries an end date and a reason**, and a grant that has already lapsed is refused, because
  it would be invisible on every screen and would report no error.
- **A moderation decision always carries a written reason.** It is kept with the report and in the audit log.
- **A verification names the register it was checked against**, and a claim naming no register can only be
  refused.
- **An override on one account carries a note**, because an override nobody can explain is one nobody dares
  remove.

## Two controls that do less than they look like

Stated here rather than buried, because both are easy to over-read:

- **A feature flag being off blocks no write.** It removes the menu entry and the screen. It is presentation,
  never protection.
- **Maintenance mode is a courtesy, not a boundary.** It changes what the product shows; it does not close
  the database.

## The one thing with no screen

Voiding a referral is a server function with no interface, so it is done directly against the database. It
refuses without a reason attached — a void nobody can explain is one nobody dares undo.
