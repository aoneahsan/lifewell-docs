---
title: Developer changelog
description: "Every change to the LifeWell API, MCP server, webhooks and calendar feeds, newest first and dated. The API version sits in its address, under /v1 today."
keywords: [lifewell api changelog, lifewell api changes, api versions]
topics: [developers, changelog]
sidebar_position: 8
last_update:
  date: 2026-12-26
  author: The LifeWell team
---

# Developer changelog

Every change to the LifeWell API, the MCP server, webhooks and calendar feeds is listed here, newest first.
The API's version is part of its address — `/v1` — and the [OpenAPI file](./api.md#where-is-the-full-reference)
always describes the version it sits under.

Changes to the app itself are in the [main changelog](../about/changelog.md).

## December 2026

- **Your account.** A key and a connected app can be given `account:read`. `GET /v1/account` and the assistant's tool
  `list_account` answer with your name, your plan and your language, and with nothing else about your account.
- **Appointments.** An event carries `with_name`: who it is with, as you typed it, when that is nobody in your people.
- **Access keys.** LifeWell emails you a week before a key stops.
- **LifeWell's address.** The connect page and the page where you confirm a delete are at `https://lifewellapp.com`
  now. The base address of the API, the MCP server's address and your feeds' addresses have not changed.

## 27 November 2026

- **Calendar feeds.** A feed carries every repeat of an entry, and birthdays drawn from your people's dates of birth.

## 26 November 2026

- **Safe retries.** `Idempotency-Key` is honoured on every request that adds something: within 24 hours, the same key
  and body give back the first record.

## 20 November 2026

- **Webhooks.** One message that fails eight times no longer turns its address off. An address turns off on `410 Gone`,
  or when nothing has got through for five days.
- **Errors.** What LifeWell's own rules refuse is answered with `409` or another `4xx` that says why, where it used to
  be `500`.

## 19 November 2026

- Switched on in LifeWell: access keys (Settings → Other apps), the `/v1` API with its OpenAPI file, the MCP
  server for AI assistants, webhooks, calendar feeds, and two-step sign-in (Settings → Security).
