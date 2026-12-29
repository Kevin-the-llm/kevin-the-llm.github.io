---
title: Kevin for Android
description: Install the Kevin app and connect it to your server.
sidebar:
  order: 1
---

The Kevin app is how most people in the house will use Kevin. It needs LibreChat as the chat server.

![The Kevin app: the home screen with a question from Kevin, a chat about soup, and three errands](../../../assets/screens/kevin-app.webp)

## What it has

- **Home.** Kevin says hello and shows what is waiting for you: his questions, with Allow and Deny, and what he found.
- **Chats.** Talk to Kevin by typing. Pictures and clips he makes show in the chat.
- **Talk.** A spoken conversation, with the camera on if you want Kevin to see something.
- **Errands.** What Kevin watches for you. Each errand has an Undo button.
- **Diary.** Everything the errand runner did for you, newest first.
- **Reminders.** "Remind me at 5" rings at 5, also without a connection.
- **Morning summary and nudges.** One short message when your quiet hours end, with what the day holds. During the day a nudge comes only for something due soon, at most four messages a day with the summary. You can mute words and set your own quiet hours.
- **Widgets.** An "Ask Kevin" bar and a square Kevin for the home screen. The widgets show no data and never use the network.

Errands, nudges, muted words and quiet hours are for the people in the chart's `owners` list. Everyone else can chat, talk and have reminders.

## Install

Add the [F-Droid repo](/apps/fdroid/), or download the APK from [Releases](https://github.com/kevin-the-llm/kevin-app/releases) and check it against its `.sha256` file. Obtainium can follow the Releases page too.

## Connect

1. Type the address of your Kevin chat, for example `https://kevin.example.com`.
2. Sign in with your chat account's email and password.

The app reads `https://<your address>/.well-known/kevin` to find the errand runner and ntfy. It never guesses a host name, and it only uses `https` addresses. With no errand runner listed, the chat still works, but errands, voice and weather do not.

## Certificates

A public certificate, such as one from Let's Encrypt, works with nothing more to do.

Your own certificate authority works too, for an address like `https://kevin.home`. Add the CA on the phone first (Settings, Security, Encryption & credentials, Install a certificate, CA certificate). At setup the app finds it, shows its name and asks once. From then on it trusts that CA for Kevin's servers.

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
