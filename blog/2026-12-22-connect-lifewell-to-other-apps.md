---
slug: connect-lifewell-to-other-apps
title: "Calendar feeds, the API, MCP and webhooks"
authors:
  - name: "The LifeWell team"
    title: "The people who build and maintain LifeWell"
    url: https://lifewellapp.com
    image_url: /img/icon-robin.svg
topics: [lifewell, release]
description: "Since 19 November 2026 your LifeWell record can reach other apps: calendar feeds, access keys for the API, an MCP server for AI assistants, and webhooks."
---

On 19 November 2026 LifeWell switched on four ways for something outside the app to reach your record, along with
two-step sign-in to protect it. None of them is on until you open it, and each one closes from the same page.

{/* truncate */}

## Four doors, each opened by you

All four live under **Settings → Other apps**.

- **Calendar feeds.** A read-only address your calendar app subscribes to, so LifeWell's events show beside the rest
  of your week in Google Calendar, Apple Calendar or Outlook. The calendar app cannot change them.
  [Calendar feeds](/developers/calendar-feeds).
- **Access keys and the API.** A key you make, with the permissions you tick and the end you choose, lets a script read
  or change your record through the `/v1` API. An OpenAPI file describes every route.
  [The LifeWell API](/developers/api).
- **An AI assistant, through MCP.** Claude, ChatGPT, Claude Code or Cursor can read and change your record when you
  ask it to. You sign in to LifeWell and choose on a consent page what it may do; a delete waits until you confirm it in
  LifeWell. [Connect an AI assistant](/developers/mcp).
- **Webhooks.** A signed message to an address you own each time something in your record changes, retried for just
  over a day if your server does not answer. [Webhooks](/developers/webhooks).

## Two-step sign-in

Two-step sign-in asks for a six-digit code from an authenticator app after you sign in with Google, so someone who
gets into your Google account still cannot open your record. It is optional for you and required for everyone who
runs the admin panel. Turn it on under **Settings → Security**; [Two-step sign-in](/developers/two-step-sign-in)
walks through it.

Every change to these four is listed, newest first, in the [developer changelog](/developers/changelog).
