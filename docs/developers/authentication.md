---
title: Access keys and authentication
description: "How a script or app proves it may read your LifeWell record: access keys with read, write and delete scopes, OAuth for apps, rate limits and error codes."
keywords: [lifewell access token, lifewell api key, lifewell api authentication, lifewell oauth, api scopes, rate limits]
topics: [developers, api, security]
sidebar_position: 2
last_update:
  date: 2026-12-26
  author: The LifeWell team
---

# Access keys and authentication

An access key, which other products call a personal access token, is a long secret you make in **Settings → Other
apps** and send with every API request as `Authorization: Bearer <key>`. It carries the scopes you ticked, it stops
on the date you chose, and you can delete it with two presses. An app that wants to connect on your behalf uses
OAuth instead, so you never hand it a key at all.

## How do I make a key? \{#how-do-i-create-a-token}

1. Open **Settings → Other apps → Access keys** and choose **Make a key**.
2. Say what will use it. *Kitchen calendar* says more, later, than *key 1*.
3. Tick what it may see and change, and choose when it stops.
4. LifeWell shows the key, with a copy button. Put it somewhere safe before you leave the page.

Making a key needs a sign-in from the last 10 minutes. If yours is older, LifeWell asks you to sign in again and
brings you back.

The list afterwards shows each key's name, what it may do, the first few characters, when it was made, when it was
last used and when it stops. It never shows the whole key. LifeWell sends you an email whenever a key is made, so
one you did not make does not go unnoticed.

## Can I see a key again? \{#can-i-see-a-token-again}

Yes, within **10 minutes of signing in**. Choose **Reveal** on the key's row:

- **Signed in less than 10 minutes ago** — the key is shown.
- **Signed in longer ago than that** — LifeWell says so and offers **Sign in again to reveal**, which brings you
  back to the same page.
- **Two-step sign-in is on** — a code from your authenticator app takes the place of signing in again. The code you
  signed in with counts for 10 minutes; a browser that skips the code does not count.

Staying signed in for days is convenient, and it is also exactly what a stolen laptop looks like. A fresh
sign-in is the proof that the person asking is you. Revealing is limited to 10 times an hour, and each reveal
is recorded on your account. A key is never sent by email.

## What do the scopes mean?

Each part of your record has up to three scopes:

| Scope | Lets the key |
|---|---|
| `<part>:read` | Read that part of your record |
| `<part>:write` | Read it, add to it and change it |
| `<part>:delete` | Delete from it |

These are the parts, in the words the page uses:

| Part of your record | In a scope | Scopes it has |
|---|---|---|
| People and your family tree | `people` | read, write, delete |
| Appointments and meetings | `calendar` | read, write, delete |
| Memories | `memories` | read, write, delete |
| Notes | `notes` | read, write, delete |
| Shopping lists | `shopping` | read, write, delete |
| What you track | `readings` | read, write |
| Medicines | `medications` | read, write |
| A child's firsts | `milestones` | read, write |
| Your account | `account` | read: your name, plan and language |

Nothing else can be reached. Your journal, your photos, your conversations and what other people share with you have
no scope.

**Delete is never implied.** Write does not include delete, and the delete scopes sit apart on the screen, off
until you tick one. A key that has one deletes straight away, without asking you again. A key's scopes never grow
after it is made: when you need more, make a new key and delete the old one. No key can ever hold an admin
permission.

## How long does a key last? \{#how-long-does-a-token-last}

You choose **30 days, 90 days or a year**. For a key that only looks there is also **Never**. LifeWell emails you a
week before a key stops. After that date the key no longer works, and requests made with it answer `401`.

## How do I replace or delete a key? \{#how-do-i-replace-or-revoke-a-token}

- **Replace** makes a new key with the same name and the same scopes. The old one keeps working for 24 hours, though
  never past its own last day, so you have time to swap it into your script. The new one stops after 90 days,
  whatever the old one had; a key that never stops is replaced by one that never stops.
- **Delete** stops a key at once. The next request made with it answers `401`. Press it twice to confirm; there is
  no dialog.

Deleting your LifeWell account ends every key, connected app, webhook and feed with it.

## How does an app connect without a key? \{#how-does-an-app-connect-without-a-token}

Through OAuth 2.1, the same sign-in an AI assistant uses. The app sends you to LifeWell's connect page at
`https://lifewellapp.com/oauth/consent`, which shows:

- the app's name and the address it will send you back to;
- the LifeWell account being connected;
- what it may see, what it may add and change, and what it may remove, each with its own tick box. What it may see
  is ticked when the page opens; the other two are not;
- a name of your own for the connection, so two of them are easy to tell apart;
- **Allow** and **Deny**, side by side.

With two-step sign-in on, connecting an app asks for a code. The one exception is a browser you asked LifeWell to
remember, while the app may only look. The app then appears under **Settings → Other apps → Connected apps**, where
you can disconnect it. Disconnecting ends its access on the next request, not when its current sign-in would have
run out. An app that asks the API to delete something gets a link, not a deletion: nothing goes until you confirm it
in LifeWell. More on the connect page: [AI assistants (MCP)](./mcp.md#what-does-the-consent-page-ask).

## What are the rate limits?

Each key and each connected app may send 120 requests a minute. On top of that, your whole account has a
daily total that comes from your plan — 5,000 a day on Free, 50,000 on Pro and Family — shared by every key
and app you have, so making more keys never raises it. **What your plan allows**, under Settings → Other apps,
shows the total for your plan. Every answer to a valid key or app carries:

| Header | Means |
|---|---|
| `RateLimit-Limit` | Requests allowed in the current window |
| `RateLimit-Remaining` | Requests left in it |
| `RateLimit-Reset` | Seconds until the window starts again |

Past the limit the API answers `429` with a `Retry-After` header. Wait that many seconds before trying again.

Sending many requests at the same instant can also get a `546` from the hosting platform before LifeWell sees
the request. Send requests one after another, or a few at a time, and retry a `546` after a second.

## What does an error look like?

Every error, from every route, has the same shape:

```json
{
  "error": {
    "code": "scope_required",
    "message": "This credential needs the people:write permission.",
    "details": { "scope": "people:write" },
    "correlation_id": "…"
  }
}
```

`code` is the one to program against; `message` is for people and may be reworded. Quote the
`correlation_id` if you write to us about a `500` — it is how we find that request and nothing else.

| Status | `code` | Usually means |
|---|---|---|
| `400` | `invalid_request` | A field, a filter or the body is not valid; `details` often names which |
| `401` | `invalid_token` | No key, a wrong one, or one that was deleted or has stopped |
| `403` | `scope_required` | The key lacks a scope the request needs; `details` names it |
| `404` | `not_found` | Nothing with that id in your record — including anything that belongs to somebody else |
| `405` | `method_not_allowed` | That part of your record does not take this kind of request |
| `409` | `conflict` | It is there already, or one of LifeWell's own rules refuses it; `message` says which |
| `413` | `payload_too_large` | The body is larger than 64 KB |
| `429` | `rate_limited` | Rate limit reached; see `Retry-After` |
| `500` | `internal` | Something went wrong on our side |
