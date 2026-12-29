---
title: Kevin Wall
description: A kitchen screen for MagicMirror on a Raspberry Pi.
sidebar:
  order: 7
---

Kevin Wall is a [MagicMirror²](https://magicmirror.builders/) module for a 1920 x 1080 screen, made for a Raspberry Pi. The left third shows today: Kevin on his hill with a speech bubble, the date, the weather, today's events and what comes next. The right side has a to-do card for each person and a three-week calendar.

![Kevin Wall: Kevin on his hill with today's weather and events, to-do cards for three people, and a three-week calendar](../../../assets/screens/kevin-wall.webp)

The wall needs no Kevin server and no passwords. Anyone in the kitchen can read it, so don't give it anything private.

## Install

1. Install MagicMirror² on the Pi.
2. Get the module and copy it into MagicMirror:

   ```sh
   git clone https://github.com/kevin-the-llm/kevin-wall
   cp -r kevin-wall/MMM-KevinWall ~/MagicMirror/modules/
   ```

3. In `~/MagicMirror/config/config.js`, keep the stock `calendar` module as the event source and add this one:

   ```js
   {
     module: "calendar",
     config: {
       broadcastPastEvents: true,
       calendars: [{ url: "https://example.com/family.ics", color: "#3b82f6" }]
     }
   },
   {
     module: "MMM-KevinWall",
     position: "fullscreen_above",
     config: {
       dataUrl: "modules/MMM-KevinWall/wall.json",
       colors: { sam: "#3b82f6", alex: "#ec4899" }
     }
   }
   ```

## Weather and to-dos

`dataUrl` points to a JSON file with the weather and the to-do cards. Leave it empty for a calendar-only wall. Something on your side writes the file, like a cron job that reads your weather service and to-do lists. The [kevin-wall README](https://github.com/kevin-the-llm/kevin-wall#weather-and-to-dos) shows the format.

## Everyday events

An event at the same hours on most weekdays, like school, shows as one thin line under the day. `usual` gives it a short name or a colour:

```js
usual: [{ match: "^Lincoln Elementary", label: "School", color: "#f59e0b" }]
```

## A Pi that runs hot

Kevin moves less by himself when the Pi gets warm. To set the most he moves, use `motion`: `"always"` (the default), `"calm"` for a still picture where he blinks and sometimes waves, or `"off"`.

## The Pi

The repo has a script that installs the Pi's own updates by itself, and one that hides the mouse pointer. See [kevin-wall/pi](https://github.com/kevin-the-llm/kevin-wall/tree/main/pi).
