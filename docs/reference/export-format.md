---
title: The export file format
description: What is in a LifeWell export, field by field and table by table — the JSON header, the CSV archive, what the PDF leaves out, and what no format ever contains.
keywords: [lifewell export format, json export schema, csv export, import lifewell data, data portability]
topics: [reference, export, your-data]
sidebar_position: 1
---

# The export file format

This describes the file [Export a copy](../your-data/export.md) produces, so another application can read
it without guessing.

It is not a LifeWell format. JSON is JSON, and the archive is an ordinary zip of ordinary CSV files.

## The three files

| Format | File name | Media type | Scope |
|---|---|---|---|
| JSON | `lifewell-export-<YYYY-MM-DD>.json` | `application/json` | Selected range; 5,000 rows per table |
| CSV | `lifewell-export-<YYYY-MM-DD>.zip` | `application/zip` | Selected range; 5,000 rows per table |
| PDF | `lifewell-export-<YYYY-MM-DD>.pdf` | `application/pdf` | Summary — see below |

The date is your own local day, not a server day. The name stays ASCII and the same shape in every language,
because it is something you will search a downloads folder for.

A [scheduled copy](../your-data/export.md#scheduled-exports) is always JSON, and it is the same document. It is made on
our side rather than on your device, so the day in its name is the day in UTC.

## The JSON document

One object. A small header, then one key per table, each holding an array of rows.

```json
{
  "exportedAt": "2026-12-26T11:04:22Z",
  "schema": 1,
  "range": { "from": "2026-01-01", "to": "2026-12-26" },
  "rowCap": 5000,
  "truncated": ["metric_entries"],
  "profile": { "id": "…", "display_name": "…" },
  "conditions": [],
  "medications": [ { "…": "…" } ]
}
```

| Header field | Type | Meaning |
|---|---|---|
| `exportedAt` | ISO 8601 string, UTC | When the file was made |
| `schema` | number | The format version. Currently **1** |
| `range.from` / `range.to` | ISO date | The window you chose. An open end reads `1900-01-01` or `9999-12-31`, and **Everything** has both |
| `rowCap` | number | The per-table ceiling that was applied — **5000** |
| `truncated` | array of table names | Tables that reached the ceiling. Empty means nothing was cut |
| `profile` | object or `null` | Your profile row, carried whole rather than as a one-row array |

Three things worth knowing before you write a reader:

- **A table with no rows is an empty array, not an absent key.** `"meals": []` is a statement; a missing
  `meals` key would be a question.
- **`truncated` is the only signal that a file is partial.** Read it before you conclude somebody has no
  history.
- **The JSON is pretty-printed**, two spaces. It is a file you are meant to open and search, and a single
  eight-megabyte line is not something a text editor opens gracefully.

## The CSV archive

A zip holding **one `.csv` per table**, named `<table>.csv`. The columns are the table's own columns. There is no
header file: a table with 5,000 rows in it is one that reached the ceiling.

| Detail | Value |
|---|---|
| Line endings | CRLF, per RFC 4180 |
| Encoding | UTF-8 **with a byte-order mark** |
| Quoting | RFC 4180 — doubled quotes, fields containing `"`, `,`, CR or LF are quoted |
| Empty cell | `null` and `undefined` both become an empty cell |
| Nested values | Kept whole as JSON in the cell, rather than flattened across rows |

Two deliberate choices that will otherwise look like bugs:

- **A table with no rows still gets a file**, with `id` for its only heading. A missing file is
  indistinguishable from a failed export; a heading alone proves the table was considered.
- **A cell whose text begins `=`, `+`, `-`, `@`, a tab or a carriage return is prefixed with an
  apostrophe.** Spreadsheets treat those characters as the start of a formula. You wrote what is in the file, so
  this is not protection from a stranger — it is protection for whoever you hand it to, who is often a doctor. Strip the
  leading apostrophe if you are parsing rather than opening.

The byte-order mark is there because Excel on Windows reads an unmarked UTF-8 file as the local code page,
which mangles any name with an accent in exactly the tool this format exists for.

## Every table in the file

Seventy-two tables, grouped and named as the export page has them. In the JSON file your profile stands under
`profile` and not under `profiles`.

- **Range** — *Dated* rows honour the date window you chose. *Standing* rows are always included, because a
  dose with no medicine attached reads as data loss.
- **In the PDF** — *Listed in full* prints the rows. *Counted, not listed* prints how many there are and not the rows.
  *Not in the PDF* means exactly that.

A few columns are left out of their table: the fingerprint LifeWell keeps of a sharing link's address, the photographs
of an identity card, the account of somebody you invited, the payment provider's own numbers for a card subscription,
and which of our staff decided something. `voice_notes` holds the words of a recording; the recording itself stays in
your account.

### Health

| Table | What it holds | Range | In the PDF |
|---|---|---|---|
| `conditions` | Conditions | Standing | Listed in full |
| `condition_episodes` | Episodes | Dated | Listed in full |
| `medications` | Medications | Standing | Listed in full |
| `medication_doses` | Medication doses | Dated | Counted, not listed |
| `metric_entries` | Tracker readings | Dated | Counted, not listed |
| `user_metric_settings` | Tracker settings | Standing | Listed in full |
| `metric_definitions` | Tracker types | Standing | Listed in full |
| `meals` | Meals | Dated | Counted, not listed |
| `saved_meals` | Saved meals | Standing | Not in the PDF |
| `saved_meal_items` | Saved meal items | Standing | Not in the PDF |
| `eating_windows` | Fasting window | Standing | Listed in full |
| `shopping_lists` | Shopping lists | Standing | Not in the PDF |
| `shopping_list_items` | Shopping list items | Standing | Not in the PDF |
| `movement_sessions` | Workouts | Dated | Counted, not listed |
| `wellness_breaks` | Wellness breaks | Dated | Not in the PDF |
| `wellness_nudges` | Wellness nudges | Standing | Not in the PDF |

### Mind

| Table | What it holds | Range | In the PDF |
|---|---|---|---|
| `journal_entries` | Journal entries | Dated | Not in the PDF |
| `mind_sessions` | Guided sessions | Dated | Counted, not listed |

### Life stages

| Table | What it holds | Range | In the PDF |
|---|---|---|---|
| `cycle_days` | Cycle days | Dated | Counted, not listed |
| `babies` | Children | Standing | Listed in full |
| `baby_growth` | Growth measurements | Standing | Listed in full |
| `baby_logs` | Baby logs | Dated | Counted, not listed |
| `baby_milestones` | Milestones | Standing | Listed in full |

### Family and work \{#people}

| Table | What it holds | Range | In the PDF |
|---|---|---|---|
| `people` | People | Standing | Listed in full |
| `person_edges` | Relationships | Standing | Not in the PDF |
| `connections` | Connections | Standing | Listed in full |
| `connection_prefs` | Connection settings | Standing | Not in the PDF |
| `share_links` | Shares | Standing | Listed in full |
| `share_submissions` | Sent through a share link | Standing | Not in the PDF |
| `connection_grants` | Who can see what | Standing | Not in the PDF |
| `access_comments` | Comments you wrote | Standing | Not in the PDF |
| `community_members` | Groups you joined | Standing | Not in the PDF |
| `posts` | Community posts | Standing | Listed in full |
| `post_replies` | Community replies | Standing | Not in the PDF |
| `blocks` | People you blocked | Standing | Not in the PDF |
| `chats` | Conversations | Standing | Not in the PDF |
| `chat_members` | Who is in each conversation | Standing | Not in the PDF |
| `messages` | Messages you sent | Standing | Not in the PDF |
| `message_hides` | Messages you hid | Standing | Not in the PDF |
| `professionals` | Your professional listing | Standing | Listed in full |
| `professional_claims` | What you told us about yourself | Standing | Not in the PDF |
| `professional_slots` | Times you offered | Standing | Not in the PDF |
| `professional_verifications` | Register checks | Standing | Not in the PDF |
| `blood_donor_profiles` | Your blood donor listing | Standing | Listed in full |
| `blood_requests` | Blood requests you sent | Standing | Listed in full |

### Memories

| Table | What it holds | Range | In the PDF |
|---|---|---|---|
| `memories` | Memories | Standing | Not in the PDF |
| `scrapbook_items` | Scrapbook items | Standing | Not in the PDF |
| `media_files` | Media items | Standing | Counted, not listed |
| `media_albums` | Albums | Standing | Listed in full |
| `media_people` | Who is in a photo | Standing | Not in the PDF |
| `tags` | Tags | Standing | Listed in full |
| `taggables` | Tagged items | Standing | Not in the PDF |

### Everyday

| Table | What it holds | Range | In the PDF |
|---|---|---|---|
| `notes` | Notes | Standing | Not in the PDF |
| `voice_notes` | Voice notes | Standing | Not in the PDF |
| `note_folders` | Note folders | Standing | Not in the PDF |
| `location_points` | Saved places | Standing | Counted, not listed |
| `location_settings` | Location settings | Standing | Listed in full |
| `events` | Calendar | Dated | Listed in full |
| `event_checklist_items` | Appointment notes | Standing | Not in the PDF |
| `reminder_schedules` | Reminders | Standing | Listed in full |

### Your profile and settings \{#your-account}

| Table | What it holds | Range | In the PDF |
|---|---|---|---|
| `profiles` | Your profile | Standing | Listed in full |
| `notifications` | Messages sent to you | Dated | Not in the PDF |
| `export_runs` | Earlier exports | Standing | Not in the PDF |
| `export_schedules` | Scheduled exports | Standing | Not in the PDF |
| `plan_grant_requests` | Plan requests | Standing | Not in the PDF |
| `user_activity_days` | Daily activity totals | Standing | Not in the PDF |
| `campaign_attributions` | Where you signed up from | Standing | Not in the PDF |
| `billing_subscriptions` | Card subscription | Standing | Not in the PDF |
| `referrals` | People you invited | Standing | Not in the PDF |
| `referral_rewards` | What your invitations earned | Standing | Not in the PDF |
| `account_audit` | Changes to your account | Dated | Not in the PDF |
| `national_ids` | National identity card | Standing | Not in the PDF |

## What each format leaves out

**JSON and CSV hold every table above for the range you chose.** Dated rows outside it are left out, and a table stops
at 5,000 rows. Neither file can be uploaded to restore a LifeWell account.

**The PDF is a summary, and that is the point of it.** A PDF is a document people print, hand to a receptionist and
leave on a desk. So it carries what a clinician actually reads, in the language and the units you use LifeWell in:

- **Listed in full** — what you keep once and look up again: conditions and their episodes, medications, tracker types
  and settings, your fasting window, children, growth measurements, milestones, people, connections, shares, community
  posts, your professional listing, your blood donor listing, blood requests you sent, albums, tags, location settings,
  calendar, reminders, your profile. A table prints at most **60 rows** and then says that there are more.
- **Counted, not listed** — what grows every day: tracker readings, medication doses, meals, workouts, cycle days, baby
  logs, guided sessions, media items, saved places. Forty rows out of four thousand is a sample, and a sample in a
  document labelled *your record* misleads the one reader it exists for.
- **Not in the PDF at all** — the journal, memories, notes, scrapbook items, messages, community replies, and
  everything else somebody wrote for themselves.

:::warning[The journal is never in the PDF, and that one is not a preference]
Everything else on this page is a choice about what is useful. The journal is the one surface in LifeWell that
must not leave on a sheet of paper somebody sets down on a desk. It is in the JSON and the CSV, which are
files you open yourself.
:::

## What no format ever contains

Eight things, and the reason for each.

| Absent | Why |
|---|---|
| **The photo and video files themselves** | They live on your own Google Drive, not on our servers. The file carries every caption, date, album and a link |
| **Anything another person shared with you** | Somebody else's record is theirs. You can see it while they allow it; you cannot take a copy away |
| **Things you have deleted** | The file is a copy of your record as it stands. Older encrypted backups are kept apart from it and are not included |
| **Our operational logs** | Sign-in times, device types, crash reports and rate-limit counters. They are about the service rather than about your life. You can still ask for them: the [privacy notice](https://lifewellapp.com/privacy) says how |
| **A password** | There is not one. You sign in with Google |
| **The address of a sharing link** | Whoever has it can open what you shared. The file says which links you made, what each one shows and when it was last opened |
| **Your own AI key** | It is stored encrypted, and a working credential does not belong in a file you leave in a downloads folder |
| **How much AI you have used** | The monthly counter is metering for a service. It is not part of your record |

A few more things are held back. Most of them are a credential, or somebody else's.

| Held back | Why |
|---|---|
| Your access keys, connected apps, webhook addresses, calendar feeds, recovery codes and remembered browsers | Each one is a way into your record. You manage them in **Settings** |
| Your Google Drive connection | It holds a live refresh token |
| A Google Play purchase | It holds a purchase token Google will honour. The plan it gave you is on your profile |
| The other people on a Family plan | They are other people's accounts |
| A blood donor's contact details | Given once, to one person, and the donor can take them back. A row in a file is neither |
| Photographs of an identity card you added for somebody | They are kept for a check by LifeWell administrators, and the app does not show them to you again either |
| Reports you made about a post | Nobody can read them back, including you. A moderation queue that leaks through a download is the same leak with an extra step |
| Notices you closed | They say which announcement you closed, and hold nothing you wrote |

The list of plans, the community groups and the food database are the same for everybody, so they are not in the file
either.

## Reading it back

There is no import. Nothing in LifeWell reads one of these files back in.

The format is documented so that **something else** can — a script, a spreadsheet, another application, or
you in five years with a text editor. Two properties make that practical, and both are deliberate:

1. Every identifier in the file is the database's own name for it, so a table or a column means the same thing in the
   JSON, the CSV and this page.
2. The JSON header names its own limits. A partial file says that it is partial.

## When this page changes

When LifeWell gets a new table, a test in the app fails until that table is either in the file or named with the reason
it is not. This page follows by hand; it was last compared with the app on 26 December 2026.

If you are writing a reader, key off `schema`. It is `1` today, and it will increase before anything in the
shape above changes meaning.
