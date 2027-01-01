---
title: Connect an AI assistant (MCP)
description: "Connect Claude, ChatGPT, Claude Code or Cursor to your LifeWell record through its MCP server: the connect page, how deletes are confirmed, how to disconnect."
keywords: [lifewell mcp server, connect claude to lifewell, chatgpt connector, claude code mcp, cursor mcp]
topics: [developers, mcp, ai]
sidebar_position: 4
last_update:
  date: 2026-12-26
  author: The LifeWell team
---

# Connect an AI assistant (MCP)

The LifeWell MCP server lets an AI assistant read and change your record when you ask it to — *"who in my
family has a birthday this month?"*, *"add the dentist on Thursday at half nine"*. You give the assistant one
address, sign in to LifeWell, and tick on the connect page what it may do. It works with Claude, ChatGPT,
Claude Code, Cursor, and any other assistant that speaks MCP.

What it reads goes to the assistant's company: Anthropic for Claude and Claude Code, OpenAI for ChatGPT, Anysphere for
Cursor. Their own terms cover what they keep.

## What is the address?

```text
https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/mcp
```

The same address is under **Settings → Other apps → AI assistants**, with a copy button. You never paste a key
into an assistant: it finds LifeWell's sign-in from this address and sends you there.

## How do I connect each assistant?

Menus in these apps move between releases. If a step below does not match what you see, look for
**Connectors** in the app's settings.

### Claude

1. In Claude, open **Settings → Connectors** and choose **Add custom connector**.
2. Name it LifeWell and paste the address above.
3. Claude opens a LifeWell page asking what it may see and change. Tick only what you want it to have, then press
   **Allow**.

### ChatGPT

1. In ChatGPT, open **Settings → Apps & Connectors** and choose **Create**. Some accounts need developer mode
   switched on first.
2. Name it LifeWell, paste the address above, and leave sign-in set to OAuth.
3. ChatGPT sends you to LifeWell's connect page. Tick what it may have, then press **Allow**.

### Claude Code

```bash
claude mcp add --transport http lifewell https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/mcp
```

Then start Claude Code, type `/mcp`, choose **lifewell** and then **Authenticate**. Your browser opens LifeWell's
connect page. Tick what it may have, then press **Allow**.

### Cursor

In Cursor, open **Settings → MCP** and choose **Add new MCP server**. Paste this into the file that opens, and save
it:

```json
{
  "mcpServers": {
    "lifewell": {
      "url": "https://mednqghfhaazsikbmtiz.supabase.co/functions/v1/mcp"
    }
  }
}
```

Cursor shows lifewell as needing sign-in. Press it, tick what it may have on LifeWell's page, then press **Allow**.

## What does the connect page ask? \{#what-does-the-consent-page-ask}

Before any assistant reaches your record, LifeWell shows you, at `https://lifewellapp.com/oauth/consent`:

- **which app is asking**, and the address it will return you to. If that is not where you started, press **Deny**;
- **which LifeWell account** it is about to reach — worth a glance if you have more than one;
- **what it may see**, **what it may add and change** and **what it may remove**, written as sentences, each with its
  own tick box. What it may see is ticked when the page opens, so untick what it does not need; the other two are
  yours to tick;
- a name of your own for the connection;
- **Allow** and **Deny**, side by side.

With [two-step sign-in](./two-step-sign-in.md) on, connecting an assistant asks for a code. The one exception is a
browser you asked LifeWell to remember, while the assistant may only look. Nothing is allowed for you: every new
connection goes through this page.

The assistant sees only the tools your choices allow. Tick only what it may see, and it has no way to change
anything.

## How are deletes handled?

An assistant can **prepare** a delete; only you can **carry it out**. When you ask it to remove something,
it shows what would go and gives you a link into LifeWell. You confirm there, in LifeWell, within 10 minutes,
or nothing is deleted. With two-step sign-in on, confirming asks for a fresh code. A sentence hidden in a web page or a pasted document cannot talk the assistant into
deleting part of your record, because the assistant cannot confirm its own request.

This applies only if you ticked something it may remove on the connect page. Without that, the assistant cannot
even prepare a delete.

## How do I disconnect an assistant?

Open **Settings → Other apps → Connected apps** and press **Disconnect** on its row twice. Its access ends on the next
request it makes. The list shows what each app may do, when it connected and when it was last used, and a new
connection appears there the moment you allow it. LifeWell also emails you when an app connects. To change what an
assistant may do, disconnect it and connect it again.

## Why is it not working?

| What you see | What to do |
|---|---|
| The assistant asks you to sign in again | Its sign-in ran out. Sign in to LifeWell again from the assistant |
| It says it lacks a permission | It was not given that one. Disconnect it, connect it again, and tick it on the connect page |
| LifeWell is gone from its list of tools, or every call fails | It was disconnected. Check **Connected apps**, then connect it again if you want it back |
| A delete did nothing | It was not confirmed in LifeWell within 10 minutes. Ask again |
| You want to know what it has been doing | **Connected apps** shows when each app was last used |
