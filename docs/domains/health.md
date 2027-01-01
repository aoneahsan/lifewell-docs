---
title: "Health: trackers, medications and meals"
description: Trackers, medications, food and meals, exercise and conditions — one area around the people in your life, there if you want it, and not the point of LifeWell.
keywords: [lifewell health, health tracking, medication tracker, symptom tracker, vitals]
topics: [domains, health]
sidebar_position: 6
sidebar_label: "Health"
---

# Health

One area around the people in your life, and there if you want it. LifeWell keeps the people and moments of
your life in one place; health is one of the things around them that help your life go well, not the point of
the app.

## Trackers

`/health/water` and every screen beside it are views over **one** store. A glass logged from the dashboard
quick action, from `/health/water` and from `/tracking` is the same row — there is no second copy to fall out
of step.

Each tracker carries a unit, a way of collapsing a day, and sane bounds. Two behave differently on purpose:

- **Adding up** — water, steps, calories, walking. A second entry in a day is another reading.
- **Latest wins** — weight, blood pressure, sleep, mood. A second entry in a day is a correction.

That difference is enforced in the database rather than in a screen, so it holds however the row arrives.

The dated screens are water, steps, calories, weight and BMI, blood pressure, blood sugar, cholesterol, heart rate,
sleep and walking. LifeWell does not read a pedometer or another health app: what is here is what you put here.

**Your day is your day.** The date on an entry comes from your device, not from a server clock — someone in
UTC+5 logging water at two in the morning is on today, and their day does not reset at five in the morning.

## Medications

`/health/medications` holds what you take: the medicine, the dose, the schedule, and a record of the doses
actually taken. `/health/child-medication` is the same list, filtered to the children in your record. Their medicines are
kept on their record, not yours.

LifeWell does not suggest doses and does not check interactions, and nothing you type there is checked against a medical
database. A medicine can raise a [reminder](../features/reminders.md) once you tick *Remind me about this one*; it
starts off.

## Food and meals

`/diet-plan` is the way in. Under it:

- **Meals** — what you ate, when.
- **Meals you keep** — the things you eat often, so a repeat is one tap. This is not a recipe book.
- **The meal planner**, and **[the shopping list](../features/shopping-list.md)** it can fill.
- **An eating window**, for people who keep one.
- **Portions**, and **What it came to**, where every energy figure is an estimate. There is no target.

## Exercise

`/exercise` records sessions — what you did, how long, how hard. `/health/stretching`, `/health/yoga` and
`/health/kegel` come with a timer that counts the moves for you. `/health/workout-timer`, headed **Workouts**, is the
record afterwards.

## Conditions

`/health/symptoms` is the way in. A condition is a standing record — what it is, since when — and an episode
is a dated one underneath it. Around them sit allergies, asthma, arthritis, migraine, vaccinations, lab
results and a medical history.

The point of the split is reading it back later: a list of episodes with no condition attached tells you
almost nothing.

## What this area is not

It does not score you, rank you, or keep a streak. The only marks are your own, such as how bad an episode was to you.
A gap in the record is a gap in the record — *a record with gaps in it is still a record*.

## Taking it out

You can include health records from a selected date range in [an export](../your-data/export.md). JSON and
CSV include the supported table fields, with a 5,000-row cap per table. The PDF is a shorter summary for an
appointment; it leaves out some private fields and high-volume rows.
