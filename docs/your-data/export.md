---
title: "Export a copy of your LifeWell record"
description: "Export a selected date range of your LifeWell record as JSON or a CSV zip, or make a PDF summary. Each table is capped at 5,000 rows per export file."
keywords: [lifewell export, export health data, download my data, json csv pdf export]
topics: [your-data, export]
sidebar_position: 1
sidebar_label: "Export a copy"
---

# Export a copy

Open `/health/export`, or choose **Export a copy** near the foot of the menu.

A record you cannot read back is not a record. This is the page that makes that true. You can make a copy whenever you
like, on any plan and as often as you want.

## The three formats

| Format | File | Scope | Best for |
|---|---|---|---|
| **JSON** | `lifewell-export-<date>.json` | Selected date range; 5,000 rows per table | The most detail, and another program |
| **CSV** | `lifewell-export-<date>.zip` | Selected date range; 5,000 rows per table | A spreadsheet |
| **PDF** | `lifewell-export-<date>.pdf` | A readable summary, not everything | An appointment |

The PDF leaves things out on purpose, your journal among them. JSON and CSV leave out dated rows from before or after
the range you chose, rows beyond a table's ceiling, and the photo and video files themselves. Table by table, it is in
[The export file format](../reference/export-format.md).

## The file is built on your device \{#an-immediate-file-is-built-on-your-device}

**Download your record** reads your record into the page you have open and builds the file there. No copy of that file is
kept on our side.

Stay on the page while it works: leaving cancels it. A scheduled copy is made another way, described below.

## Choosing a date range

Everything, this year, the last 12 months, or between two dates you pick.

Some rows belong to a day, and some are what those rows mean.

- **Dated rows** — a reading, a meal, a dose, a calendar event — honour the range you pick.
- **Standing rows** — a medicine, a condition, a saved meal, a tracker's target — are always included, even
  when they were created before the range.

Dropping the standing rows would produce an export of doses with no medicines attached, which reads as data
loss.

## The row ceiling

Each table exports at most **5,000 rows**. If a table reaches that ceiling, the JSON file names it in its own header
rather than being discovered to be short a year later. In the CSV archive, a table with 5,000 rows is one that did. For
a very long record, export a year at a time.

## Scheduled exports

On Pro and Family, **Email me a copy every week** makes one without you. You choose how often: every Sunday night,
every Wednesday night, on the first of the month or every three months. It is always JSON, and it always holds
everything, whatever range you last chose on the page.

LifeWell makes this file on its own side, keeps it for seven days and emails you a link. The link opens LifeWell rather
than the file, and only you, signed in to this account, can download the copy from there. Use the page itself if you
need a copy today.

**Earlier exports**, on the same page, has a line for each copy: its format, its day and how many records it held. While
a scheduled copy's file is still there, **Save it again** downloads it; on any other line, **Make it again** builds a new
file with the same settings. **Lines to keep** decides how many scheduled copies the list remembers.

## Jobs

`/jobs`, beside *Export a copy* near the foot of the menu, lists your exports and the recordings Speak is reading, each
with one action: *Open* or *Try again*. A recording says **Working** until it is read, and then **Ready** or **Did not
finish**. An export appears once its file is made.

When an export is ready, a notification arrives, and its **Open** leads to the export page. If a scheduled copy fails, no
notification is sent; Jobs shows it as *Did not finish*. An export you make yourself fails in front of you, on the page,
and the partial file is thrown away.

## Deleting instead

In **Settings → Your data**, export and delete are on the same screen, in that order, deliberately. See
[Delete your record](./delete.md).
