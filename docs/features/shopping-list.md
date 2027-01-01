---
title: "The shopping list from your meal plan"
description: "A shopping list built from the meals you planned for the week, with what you add by hand, ticked off in the shop and shared as plain text that needs no account."
keywords: [lifewell shopping list, meal planner shopping list, share shopping list]
topics: [features, everyday, health]
sidebar_position: 9
sidebar_label: "The shopping list"
---

# The shopping list

**Build a shopping list from the plan** stands with the week in the food and meals area, `/diet-plan`. Each week has its
own list.

## Where a list comes from

- **From the meal planner.** Every meal planned for the week is on it, and one planned three times is one line with
  *× 3* beside it. LifeWell keeps what you eat, not instructions for cooking it, so a meal is not split into its
  ingredients.
- **By hand**, for the things no planner knows about, once at least one meal is planned. **Remove** takes such a line off
  again. A line from a meal goes when the meal does.

A line you tick moves to *In the basket*, and you can untick it. Change a meal and the list recounts; anything already
ticked stays ticked, and what you added by hand stays too. Each tick is saved to your account, and that needs a
connection. If the shop has no signal, copy the list before you go.

## Getting it out of the app

**Copy the list** puts it on the clipboard. **Share** opens one of two things, decided when you press the button rather
than when the page loads:

| Where | What happens |
|---|---|
| Web | The in-app share view opens, with an explicit copy-to-clipboard |
| Android | The platform share sheet opens |

The list leaves as **plain text**. The person doing the shop does not need LifeWell, an account, or a link
that expires.

Changing your mind and closing the share sheet is a silent no-op. It is not a failure, so it does not produce
an error.

## What is in the export

Shopping lists and their items are in [the export](../reference/export-format.md), in the JSON and CSV
formats. They are not in the PDF: a PDF is a document you hand to a clinician, and a shopping list is not for
that reader.
