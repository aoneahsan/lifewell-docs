---
title: "The LifeWell API: REST and OpenAPI"
description: "The LifeWell REST API: one base address, cursor pagination at 20 rows a page by default and 50 at most, and the OpenAPI file that describes every route."
keywords: [lifewell api, lifewell rest api, openapi, api pagination, next_cursor]
topics: [developers, api, reference]
sidebar_position: 3
last_update:
  date: 2026-12-26
  author: The LifeWell team
sidebar_label: "The LifeWell API"
---

# The LifeWell API

The LifeWell API is a REST API at one base address. Every route and field it has is described in a
machine-readable OpenAPI file, and that file — not this page — is the reference. This page tells you where
it is, how to read it, and the rules every route follows.

## What is the base address?

```text
https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1
```

The `v1` at the end is the API's version. Every request needs an access key or an app connection — see
[Authentication](./authentication.md). Call it from a script or a server: a request from a page on another website
is refused.

```bash
curl -H "Authorization: Bearer $LIFEWELL_KEY" \
  https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/token
```

`/v1/token` is a good first request: it says which scopes the key has, and any key may ask it. With the scope
`account:read`, `/v1/account` answers with your name, your plan and your language.

## Where is the full reference?

| File | Address | Read it with |
|---|---|---|
| OpenAPI 3.1, JSON | [`/v1/openapi.json`](https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/openapi.json) | Any OpenAPI tool: Swagger UI, Redocly, Postman, Insomnia, or a client generator |
| The same, as Markdown, with the webhook events of each part | [`/v1/openapi.md`](https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/api/v1/openapi.md) | A browser, a text editor, or an AI assistant you paste it into |

Neither needs a key. Both are built from the same source as the API itself, so they cannot describe a route that
does not exist or miss one that does. There is no page per resource on this site; the file is where the detail
lives.

## How do I read the OpenAPI file?

Three parts of it answer most questions:

- **`paths`** — every route, its method, which scope it needs, and the filters and orders a list takes.
- **`components.schemas`** — every field a response can carry, with its type. A field that is not listed
  there is never sent.
- **`components.securitySchemes`** — the two ways in: an access key, and OAuth.

The parts of your record the API reaches, and which fields of each, are exactly the ones the file lists.
Anything absent from it is not reachable, by design.

## How does pagination work?

Every list is cut into pages:

- **20 rows a page** by default, and **50 at most**. `limit` sets the number.
- A page that has more after it carries a `next_cursor`, under `meta`. Send that value back as `cursor` to get the
  next page.
- On the last page `next_cursor` is `null`.

A cursor is a bookmark, not a page number, so a row added while you are reading does not shift everything
by one.

## How do I retry without adding something twice?

Send an `Idempotency-Key` header, any unique string of up to 128 characters, with a request that adds something. If
the answer never reached you, send the same request with the same key again within 24 hours: you get the first
record back, and nothing is added twice. The same key with a different body is refused with `409`.

## What about rate limits and errors?

They are the same on every route. Both are on the [Authentication](./authentication.md#what-are-the-rate-limits)
page.
