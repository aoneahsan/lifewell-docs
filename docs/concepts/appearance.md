---
title: "Appearance: theme, colour, text and motion"
description: One icon and one panel for theme, colour, corners, spacing, text size, typeface, panels and motion. Your choice is in place before the first paint.
keywords: [lifewell theme, dark mode, appearance settings, accessibility text size, reduced motion]
topics: [concepts, appearance]
sidebar_position: 5
sidebar_label: "Appearance"
---

# Appearance

One icon in the top bar. One panel. Every appearance setting in it, on every screen, signed in or not.

## The eight settings

| Setting | Choices | What it changes |
|---|---|---|
| **Theme** | Dark, Light, System | Dark or light, or whichever your device is set to |
| **Colour** | Dusk, Ocean, Moss | The accent and the neutrals around it |
| **Corners** | Square, Slight, Soft, Round | How rounded everything is |
| **Spacing** | Cozy, Comfortable, Roomy | How much room each row takes |
| **Text size** | Small, Medium, Large | The whole type scale, not just body text |
| **Typeface** | Editorial, Plain | The font the app is set in. Both are already on your device |
| **Panels** | Solid, Translucent | How panels sit against the page |
| **Motion** | System, Full, Reduced | How much moves |

Changes apply as you make them, and **Reset to defaults** is at the foot of the panel.

## Applied before the first paint

The settings are read and written to the page **before anything renders**. There is no flash of the wrong
theme while the app boots, because the theme is decided before the app is running.

That is why they are stored in one place and applied from one table rather than being scattered across
components. A hard-coded colour or corner radius in a component is invisible to this panel, which is the
failure mode the single control exists to prevent.

## Motion

**Motion never carries meaning.** Reduced motion removes animation without removing information.

*System* follows your device. The page is given the answer rather than the word *System*, and that detail matters: a bare
`prefers-reduced-motion` media query would beat any setting, so somebody whose operating system asks for
reduced motion could not choose full motion in the app. Resolving it once means *Full* means full.

## Where it is kept

Your choices are kept on this device. While **Carry my appearance across devices** is on, in **Settings → Preferences**,
they follow your account too: change one on a device and the others match the next time they open. It starts on. Turn it
off if you want a different appearance on your laptop and phone, and each device keeps its own.

## Contrast and targets

AA contrast and a 44-pixel minimum touch target are the floors every screen is built to, along with visible
focus, full keyboard operation and a layout that holds from 320 to 2560 pixels wide.
