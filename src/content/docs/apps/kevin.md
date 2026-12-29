---
title: Kevin for Android
description: Install the Kevin app and connect it to your server.
sidebar:
  order: 1
---

The Kevin app is how most people in the house will use Kevin. It needs LibreChat as the chat server.

![The Kevin app: the home screen with a question from Kevin, a chat about soup, and three errands](../../../assets/screens/kevin-app.webp)

## What it has

The home screen shows what is waiting for you, such as a question from Kevin or something he found. From there you can:

- type to Kevin, or have a spoken conversation, with the camera on if you want him to see something
- talk to him without touching the phone, with ["Hey Kevin"](#hey-kevin)
- see what he watches for you, and undo it
- read the diary of everything the errand runner did for you
- see and change what he [remembers](/apps/memory/)

"Remind me at 5" rings at 5 even if the phone has no connection.

When your quiet hours end, Kevin sends a short summary of the day. After that he only sends a nudge when something is due soon. You get four messages a day at most, and you can mute words and set your own quiet hours.

There are two home screen widgets, an "Ask Kevin" bar and a square Kevin. They show no data and never use the network.

Errands, nudges, muted words and quiet hours are for the people in the chart's `owners` list. Everyone else can chat, talk and have reminders.

See [What to say to Kevin](/apps/what-to-say/) for examples.

## Install

Add the [F-Droid repo](/apps/fdroid/), or download the APK from [Releases](https://github.com/kevin-the-llm/kevin-app/releases) and check it against its `.sha256` file. Obtainium can follow the Releases page too.

## Connect

1. Type the address of your Kevin chat, for example `https://kevin.example.com`.
2. Sign in with your chat account's email and password.

If another Kevin app on the phone is already signed in, Kevin opens signed in and skips both steps. Signing out signs out all of them.

To look around without a server, tap **Try the demo** on the address screen. It has made-up chats and errands, and sends nothing.

The app reads `https://<your address>/.well-known/kevin` to find the errand runner and ntfy. It only uses `https` addresses. If the list has no errand runner, you can chat, but errands, voice and weather are off.

## Certificates

With a public certificate, such as one from Let's Encrypt, there is nothing to set up. If you have your own certificate authority, see [Addresses and certificates](/configure/addresses/#your-own-certificate-authority).

## "Hey Kevin"

Kevin can listen for his name. Choose when, in the settings:

| Setting | When he listens |
| --- | --- |
| Off, the default | Only after a tap or a held button |
| Charging | While the phone or tablet is on a charger or a dock |
| Always | On battery too, which drains it faster |

It needs Android 12 or newer, and Kevin has to be the digital assistant app: Settings, Apps, Default apps, Digital assistant app. He doesn't know who speaks, so a guest or the TV can wake him too. The sound stays on the device until he hears his name.

## Reminders that ring on time

From Android 14 on, tap Allow under "Nudges and reminders" on the settings page. Without it, Android can hold a reminder back for a few minutes or more. A reminder set on another device can take about 15 minutes to reach the phone.

## Events and emails

With [Kevin Calendar](/apps/calendar/), you can say "Add the dentist on Tuesday at 3", "Move the dentist to Thursday" or "Delete the dentist". A card shows what he did, with Undo. He asks first when other people see that calendar, or when several events fit.

With [Kevin Email](/apps/email/), you can say "Write Sam that I'm late". A card shows the whole email, and you can change it. Nothing is sent until you tap Send.

Both are off until whoever runs the server sets `calendar.kevinCanAct` or `mail.kevinCanAct` to `true`. Update the Kevin app on every phone first: to 0.13.0 or newer for events, and 0.14.0 or newer for emails. Emails also need Kevin Email 0.17.1 or newer.

## On a locked phone

The assistant panel can open over the lock screen. While the phone is locked, Kevin only does things that are safe for anyone holding the phone:

- the weather
- a timer or an alarm
- lights, switches, fans, thermostats, TVs, speakers and vacuums
- other Home Assistant devices you name in `LOCKED_PHONE_ENTITIES` on the errand runner, through `errandRunner.extraEnv`
- plain chat with no tools

For anything else, such as door locks, garage doors, errands and memories, he asks you to unlock first.

## Build it yourself

The app needs Flutter. See the [kevin-app README](https://github.com/kevin-the-llm/kevin-app#build-it-yourself) for the version and the commands. To ship your own build, change `applicationId` in `android/app/build.gradle.kts` and sign it with your own key.
