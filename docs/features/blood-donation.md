---
title: "Blood donation: the donor directory"
description: "A directory of donors that shows a blood group and an area, never a phone number. Each donor answers for themselves and can take their contact details back."
keywords: [blood donor directory, blood donation, blood request, lifewell blood donors]
topics: [features, people]
sidebar_position: 6
sidebar_label: "Blood donation"
---

# Blood donation

:::warning[This is not an emergency service]
If someone is bleeding or a transfusion is needed now, call your local emergency number and get to a hospital.
Hospitals hold tested blood; this directory holds people who have to be asked, travel, and be screened first.
:::

## The directory

[`/blood-donors`](https://lifewellapp.com/blood-donors) is public. It needs no account to read. Asking a donor needs
one.

A listing shows a first name and last initial, a blood group, the area that person chose, whether they can be asked at the
moment, and the month they last donated if they said it. **It does not show a phone number**, and that is the whole design rather than a feature waiting to be
added.

LifeWell has not checked anybody's blood group. Everything on a listing was typed in by that person, and blood is always
re-typed and screened by the hospital that receives it.

## Listing yourself

`/profile/blood-donor` creates a listing. You choose your blood group and the area you are willing to show: a
neighbourhood or a city, never a street. You can add the month you last donated; *Rather not say* is chosen until you pick
one. Nothing about your health record is attached to it. What everyone will see stands above the button, and nothing
appears until you agree to it.

You can change your mind at any time:

- **Pause my listing** keeps you on the list, marked as paused, and nobody can ask you for three months. **Take requests
  again** ends the pause sooner.
- **Remove my listing** takes you off the list at once. A request that came before is still there, and you can still
  answer it. **List me again** puts you back.

## Requests

You ask one donor, and up to nine others with the same group in the same city at the same time. Each one sees the same
request and answers separately: your first name and last initial, the hospital, the date, and what you wrote. They do not
get your number, your address, your surname or anything from your health record.

The donor gets a notice in LifeWell and one email. Declining is always fine, and no reason is ever asked for. Whoever
asked gets a notice with the answer.

`/dashboard/blood-requests` holds both sides: the people you asked, and the people who asked you.

## The contact release

A donor who accepts chooses what to share, **with one person, once**: a full name, a phone number typed there and then,
a chat inside LifeWell, a few words. Two people who already share a chat go on in that one.

Three things follow from that, and all three are real:

- **The release can be withdrawn.** If the donor withdraws it, it disappears from the requester's screen too, and the
  requester is told. What they have already seen, they have already seen.
- **So can the request.** Whoever asked can take it back, also after a yes. The donor is told, and what they shared is
  shown there no longer.
- **What a donor released is deliberately not in the export.** A row in a downloaded file is neither once nor
  withdrawable, and the requester has already seen it in the app. Making it durable is a decision the donor never made.

Your own listing and the requests you sent are in [the export](../reference/export-format.md). Somebody
else's number is not.

## What this is not

LifeWell does not arrange donations, verify eligibility, or contact a blood service. It is a directory and a
way to ask. Everything after that happens between two people and a hospital.
