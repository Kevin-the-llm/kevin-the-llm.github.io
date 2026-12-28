---
title: Privacy policy
description: What the Kevin apps collect, where it goes, and who can see it.
sidebar:
  order: 3
---

This policy covers the Android apps Kevin, Kevin Email, Kevin Tasks and Kevin Texts, from Google Play, F-Droid or GitHub Releases.

## The short version

The Kevin project collects nothing. The apps have no analytics, no ads and no crash reporting. They talk only to the Kevin server that you, or your household, run and type the address of. The only exceptions are two features of Kevin Tasks that you turn on yourself: importing from Google Tasks and connecting Habitica. Nobody at the Kevin project can see your data.

## Where your data goes

Each app sends data only to the server address you type when you set it up, except for the two features of Kevin Tasks below. That server is yours: its owner decides what is kept and for how long. See the [security model](/project/security/) for what the server keeps.

- **Kevin** sends your chats, the photos you share, and your voice while you talk to Kevin, so the server can answer. The camera and microphone are used only while you use those features.
- **Kevin Email** gets and sends your mail through your server's mail service, and keeps a copy of recent mail on the phone so it opens quickly.
- **Kevin Tasks** sends your lists and tasks to your server, which stores them encrypted, and keeps a copy on the phone so it works offline. When you import from Google Tasks, the phone asks Google for permission to read your tasks, and Google gives it an access token that can only read them. The phone passes the token to your server, which uses it to fetch your tasks from Google and doesn't keep it. Google learns nothing about your tasks in Kevin. When you connect Habitica, your server keeps your Habitica login encrypted, and sends Habitica the tasks of the lists you pick: their titles, details, subtasks, dates, repeats and difficulty, and when you finish them. It also sends the Habits that you add, change, score or delete in Kevin Tasks, and keeps no copy of them.
- **Kevin Texts** is your phone's texting app, so it reads, sends and stores your SMS and MMS messages and reads your contacts to show names. These stay on the phone. A text goes to your server only in these cases:
  - when you tap a Kevin button;
  - when you use secure chat, which is end-to-end encrypted: the server passes it on but can't read it;
  - when spam protection (off until you turn it on) checks the first texts from an unknown number, once;
  - when a text has a short Google Maps link: the link goes to your server, which finds the place so the text can show a place card.

Your login is kept in the phone's secure storage. Your password is sent to your server once, to sign in, and is never stored.

## Demo mode

Each app has a demo mode with made-up sample data. It needs no server and sends nothing anywhere.

## Sharing

The Kevin project doesn't sell or share data, because it never receives any. Services that you turn on in your own server, such as web search, follow their own policies.

## Deleting your data

Uninstalling an app removes everything it kept on the phone. Signing out removes your login. Data on your server is deleted by whoever runs it.

## Children

The apps are not made for children under 13.

## Changes and contact

Changes to this policy are posted on this page, and its history is in the [site's repository](https://github.com/kevin-the-llm/kevin-the-llm.github.io/commits/main/src/content/docs/project/privacy.md). For questions, open an issue in [kevin-the-llm.github.io](https://github.com/kevin-the-llm/kevin-the-llm.github.io/issues).
