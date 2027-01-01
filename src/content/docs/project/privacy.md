---
title: Privacy policy
description: What the Kevin apps collect, where it goes, and who can see it.
sidebar:
  order: 3
---

This policy covers the Android apps Kevin, Kevin Calendar, Kevin Email, Kevin Maps, Kevin Tasks and Kevin Texts, from Google Play, F-Droid or GitHub Releases, and the websites of these apps that your own server runs.

## Summary

The Kevin project collects nothing on its own. The apps have no analytics, no ads and no crash reporting. They talk to the Kevin server that you, or your household, run and type the address of. Kevin Calendar, Kevin Email and Kevin Tasks also talk to Google, but only after you tap "Import from Google" or "Log into Google" and allow it. Kevin Tasks talks to Habitica if you connect it. Nobody at the Kevin project can see your data.

## Where your data goes

Each app sends your data to the server address you type when you set it up. What goes to Google is under [Google data](#google-data). The person who runs that server decides what is kept and for how long. See the [security model](/project/security/) for what the server keeps.

- **Kevin** sends your chats, the photos you share, and your voice while you talk to Kevin, so the server can answer. The camera and microphone are used only while you use those features, with one exception. If you turn on "Hey Kevin", the phone listens for his name, always or only while it charges, as you choose. That sound is checked on the phone and not saved, and none is sent until the phone hears the name.
- **Kevin Calendar** sends your calendars and events to your server, which stores their words encrypted, and keeps an encrypted copy on the phone so it works offline. When you subscribe to a calendar from a link, your server fetches it from that address.
- **Kevin Email** gets and sends your mail through your server's mail service, and keeps an encrypted copy of recent mail on the phone so it opens quickly. If you allow it, the phone reads its own contacts to suggest people to write to. Those stay on the phone.
- **Kevin Maps** reads your location while you use the map or a trip, and with the screen off only during a trip or while you share where you are. It asks your own server for the pictures of the map you look at, for places near the middle of the map, and for routes. So your location goes to your server when a search or a route starts where you are. Your server works out the answers and keeps no record of where you were or went, except the newest position that you share. No company gets your location or your trips. The place where you parked stays on your phone. The app deletes it with the next drive, or when you open the app after two days. These cases have more to know:
  - your server keeps the places you save and your recent searches, encrypted, until you delete them in the app;
  - during a trip, the phone keeps the map along your route, and deletes it when the trip ends;
  - when you share a trip, the phone sends your server your position every 30 seconds, with where you are going and when you arrive. The people you pick see it until the trip ends or you stop. The server keeps only the newest position, in its memory and not on its disk. It forgets it when you stop, or after 30 minutes without a new one;
  - when you share where you are without a trip, the phone sends your server its position when you open the app and about every 15 minutes, also while the app is closed if you allowed that. The people you pick see it until you stop or the time you chose is over. The server keeps only the newest position, in its memory, and forgets it then, or after a day without a new one;
  - your server keeps the name of each person who uses Kevin Maps, encrypted, with the last day they used it, so the others can pick them. A name goes after 30 days without use;
  - the microphone is used only while you talk to Kevin. The sound goes to your server, which turns it into words and doesn't keep it. Kevin reads the sentence and gets no location;
  - when you ask about something in your calendar, your server looks in your own Kevin Calendar;
  - when you tap to look up opening hours that the map lacks, the name and town of that business go to your server's web search, and from there to search engines.
- **Kevin Tasks** sends your lists and tasks to your server, which stores them encrypted, and keeps a copy on the phone so it works offline. When you connect Habitica, your server keeps your Habitica login encrypted, and sends Habitica the tasks of the lists you pick: their titles, details, subtasks, dates, repeats and difficulty, and when you finish them. It also sends the Habits that you add, change, score or delete in Kevin Tasks, and keeps no copy of them.
- **Kevin Texts** is your phone's texting app, so it reads, sends and stores your SMS and MMS messages and reads your contacts to show names. These stay on the phone. A text goes to your server only in these cases:
  - when you tap a Kevin button;
  - when you use secure chat, which is end-to-end encrypted: the server passes it on but can't read it;
  - when spam protection (off until you turn it on) checks the first texts from an unknown number, once;
  - when Kevin's memory (off until you turn it on) is on for a chat you picked: the new texts of that chat go to your server, also while the app is closed, so Kevin can remember things and set reminders. Secure and private chats never do;
  - when a text has a short Google Maps link: the link goes to your server, which finds the place so the text can show a place card.

If you turn on Kevin's memory in the Kevin app, he also reads what you write to him in chats, to remember what matters and set reminders. Kevin Calendar and Kevin Email have the same switch, for coming events and new mail.

Your login is kept in the phone's secure storage. Your password is sent to your server once, to sign in, and is never stored.

## Google data

This part covers what the Kevin apps do with data from your Google account. None of it is read until you tap the button and allow it on Google's own screen. The apps never see your Google password.

### What is read, and why

| App | What you allow | What it is used for |
| --- | --- | --- |
| Kevin Calendar | See your calendars and events (`calendar.readonly`) | To copy them into Kevin Calendar when you tap "Import from Google" |
| Kevin Tasks | See your task lists and tasks (`tasks.readonly`) | To copy the lists you pick into Kevin Tasks when you tap "Import from Google" |
| Kevin Email | Read, write, send and delete your Gmail (`mail.google.com`), and see your email address | To be your mail app: show, search, send, label, archive and delete mail |
| Kevin Email | See your contacts (`contacts.readonly`), only if you allow it | To suggest names and addresses when you write an email |

Kevin Calendar, Kevin Tasks and the contacts feature can't change anything at Google. Kevin Email changes your Gmail only as a mail app does, such as when you send, move or delete a message.

Kevin also helps with this data inside the apps. He can sum up and sort mail, suggest replies, check mail for spam and phishing, and answer questions about your days. If you turn on Kevin's memory, he also reads new mail and coming events to remember what matters. All of this runs on the AI model on your own server.

### How it is kept and protected

- **Calendar and Tasks.** Google gives the phone a code that works once. Your server swaps it at Google for a permission that can only read and ends after about an hour. The phone and the server use it for that one import, and neither keeps it. The server stores the imported events and tasks until you delete them. Their words are encrypted. Dates, times and repeat rules are not, because the server has to search by them.
- **Gmail.** Your server keeps a lasting key from Google, and a copy of your mail, both encrypted, for as long as the account is in Kevin Email.
- **Contacts.** Your server keeps names and email addresses in memory only and never writes them to disk.

### Who it is shared with

The Kevin project never receives your Google data, and nobody sells it or uses it for ads. It is on your phone and on the server your household runs. It leaves them only in these cases:

- an email you send goes to the people you send it to;
- a calendar you share is seen by the people at home you share it with, and one you give a secret address can be read with that address;
- the tasks of a list you connect to Habitica go to Habitica;
- when you show the pictures in an email, or a sender's logo is looked up, your server asks the sender's side for them, but doesn't send it your mail.

Whoever runs your server controls that server, so use one run by someone you trust.

### How to end it

- Remove the account in Kevin Email. That deletes the server's copy of its mail and the key.
- Delete the imported events and tasks in Kevin Calendar and Kevin Tasks.
- Take back the permission at [myaccount.google.com/connections](https://myaccount.google.com/connections). Do this too after you remove an account, because removing it in the app doesn't tell Google.

### Google's rules

The Kevin apps' use and transfer of information received from Google APIs follows the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

Data from Google Workspace APIs, which include Gmail, Calendar, Tasks and contacts, is not used to develop, improve or train generalized or non-personalized AI or machine learning models.

## Reports and debug logs

Nothing here is sent unless you send it.

- **Reports of Kevin's answers.** The flag beside something Kevin wrote opens a new GitHub issue in your browser. In Kevin and Kevin Email, his words are already filled in. In Kevin Texts they are not. You can change the issue before you send it. GitHub issues are public.
- **Debug logs.** Kevin Calendar and Kevin Email can send a debug log to your own server, where Kevin looks for what went wrong. Kevin Texts makes one that you send with an app you pick. You see the log first, and it has no messages, mail or event words in it.

## Demo mode

Each app has a demo mode with made-up sample data. It needs no server and sends nothing anywhere.

## Sharing

The Kevin project doesn't sell or share data, because it never receives any, except what you write in a public GitHub issue. Services that you turn on in your own server, such as web search, follow their own policies.

## Deleting your data

Uninstalling an app removes everything it kept on the phone. Signing out removes your login, and signs out the other Kevin apps on the phone that share it. You can delete your mail accounts, events and tasks in the apps, and whoever runs your server can delete everything on it. Backups of the server are kept for as long as its owner chooses.

## Children

The apps are not made for children under 13.

## Changes and contact

Changes to this policy are posted on this page, and its history is in the [site's repository](https://github.com/kevin-the-llm/kevin-the-llm.github.io/commits/main/src/content/docs/project/privacy.md). For questions, open an issue in [kevin-the-llm.github.io](https://github.com/kevin-the-llm/kevin-the-llm.github.io/issues).
