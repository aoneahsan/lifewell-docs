---
title: "Two-step sign-in with an authenticator app"
description: Turn on two-step sign-in for your LifeWell account with an authenticator app, keep your recovery codes, and choose whether a browser is remembered for 30 days.
keywords: [lifewell two-step sign-in, two-factor authentication, authenticator app, recovery codes]
topics: [developers, security]
sidebar_position: 7
last_update:
  date: 2026-12-31
  author: The LifeWell team
sidebar_label: "Two-step sign-in"
---

# Two-step sign-in

Two-step sign-in asks for a six-digit code from an authenticator app each time you sign in to LifeWell, after
you have signed in with Google. Someone who gets into your Google account still cannot get into your
LifeWell record without your phone. It is optional for you, and it is required for everyone who runs the
admin panel.

## How do I turn it on?

1. Open **Settings → Security → Two-step sign-in** and choose **Turn on two-step sign-in**.
2. Scan the QR code with an authenticator app — Google Authenticator, Microsoft Authenticator, 1Password,
   Bitwarden or any other that makes six-digit codes. If you cannot scan, type in the key shown under it.
3. Enter the code the app shows. Two-step sign-in is on once LifeWell accepts it.

## What are recovery codes?

When you turn it on, LifeWell shows **10 recovery codes**, once. Each one is ten letters and numbers, like
`K7M2P-9QXDT`, and gets you in a single time if your phone is lost or wiped. Save them as a text file or copy them
somewhere that is not your phone.

- Each code works once.
- For ten minutes after you use one, you can set up your new phone. It comes with ten new recovery codes. If you still
  have your old phone, you can skip that.
- **Make new codes** replaces the whole set, and the old codes stop working. It asks for a current code first.

If you have lost your phone and your codes, write to us through the [contact page](https://lifewellapp.com/contact)
from the email you sign in with. We check that the account is yours before we turn two-step sign-in off for you.

## What does "Remember this browser for 30 days" do?

Where you enter the code, the sign-in screen also offers **Remember this browser for 30 days**. It is unticked, and
it stays that way unless you tick it.

- **Unticked** — the next time you sign in, LifeWell asks for a code again.
- **Ticked** — this browser, on this device, skips the code for 30 days from now. Another browser, or another
  device, still asks.

The Android app has no such box. It asks for the code once, when you sign in there, and not again until you sign out.

Signing out ends it for that browser. **Settings → Security → Browsers that skip the code** lists every
remembered browser with when it was remembered and when that runs out; **Forget this browser** ends one,
**Forget every browser** ends every one. Turning two-step sign-in off forgets them all.

A remembered browser still asks for a code to make or show an access key or a webhook secret, to let an app change
something, to confirm a delete an app prepared, and to change two-step sign-in itself.

## Where else does it ask for a code?

- **Making an access key, a feed or a webhook address, or showing one again** — unless you gave a code in the last 10
  minutes. See [Access keys](./authentication.md#can-i-see-a-token-again).
- **Connecting an app or an AI assistant** — see [AI assistants](./mcp.md#what-does-the-consent-page-ask).
- **Confirming a delete** an app or an assistant prepared.
- **Making new recovery codes, and turning two-step sign-in off.**

## Do admins have to use it?

Yes. [Admin pages](../admin.md) include account and plan controls, so staff sign in with a code from an
authenticator app as well as Google. A browser you asked LifeWell to remember skips it for 30 days, here too.
