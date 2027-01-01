---
title: "Memories: photos, captions and a scrapbook"
description: "Photos, a scrapbook and the captions, dates and people that make them readable later, with the files themselves kept in your own Google Drive."
keywords: [lifewell memories, photo album, scrapbook, google drive photos, memory keeping]
topics: [domains, memories]
sidebar_position: 3
sidebar_label: "Memories"
---

# Memories

A photo with no caption and no date is a file. This area is about the part that makes it readable later.

## Photos and memories

`/photos` is the library: every photo, video and PDF you add, each with its own caption, date, place and people. A
memory gives a set of them an event, a day or a range of days, and a place.

`/memories/create` makes one out of what you already have: choose the dates, and it offers everything in your library
from those days. `/scrapbook` holds the pages, each one a layout made from a memory. Neither is a copy, and deleting a
page never deletes a photo.

## Where the files actually live

**In your own Google Drive**, not on our servers.

LifeWell asks for a Drive scope that only reaches the files LifeWell itself created. It cannot see the rest
of your Drive, and that is a property of the scope rather than a promise about our behaviour.

We hold a reference to the file, not the file itself. What that means in practice:

- Disconnecting Drive leaves your captions, dates and memories intact and the images unreachable.
- Deleting a file in Drive removes the image; LifeWell still knows there was one.
- The [export](../your-data/export.md) carries the references and the captions. It does not carry the image
  bytes, because they were never ours to hand over.

Full detail: [Where your record lives](../your-data/where-it-lives.md).

## Memories, pages and people \{#albums-tags-and-people}

- **A memory** groups photos. Each photo belongs to one memory at most.
- **A scrapbook page** lays them out. The same photo can be on any number of pages, and a page holds up to 200 things.
- **Who is in it** links a photo to a person in [People](./people.md). You choose each one by hand, and nothing in
  LifeWell recognises faces.

That last link has a consequence worth knowing before you use it: deleting **Family and work** removes the photo
tags too, because the tag points at a person who no longer exists. The app includes those rows in the number it shows
you afterwards, rather than letting them vanish into an area you did not choose. See
[Delete one area](../your-data/delete.md#delete-one-area).

## Maps over memories

`/maps/memories` draws connections among a memory, its date, its place name and related records. A place
here is the name you entered, not a coordinate LifeWell inferred from the photo. It reads the same rows;
there is no second geographic copy.

To see how a memory connects to its people, date and place, read [Maps and places](../features/maps.md).
