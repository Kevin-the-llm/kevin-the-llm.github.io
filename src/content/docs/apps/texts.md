---
title: Kevin Texts
description: Set up the secure chat relay and the Kevin Texts app.
sidebar:
  order: 3
---

Kevin Texts is an Android texting app. It becomes the phone's main SMS and MMS app, adds end-to-end encrypted chat between people who have it, and asks Kevin for help when you tap a Kevin button.

![Kevin Texts: a list of chats, and a chat with the Replies, Help me write and Sum up buttons](../../../assets/screens/kevin-texts.webp)

## Turn it on

Kevin Texts needs LibreChat as the chat server.

```yaml
texts:
  enabled: true
  relayHost: secure.example.com
  linksHost: links.example.com
```

`relayHost` is the secure chat relay. `linksHost` finds the place behind a short Google Maps link so a text can show a place card, without the phone asking Google.

Install the app from the [F-Droid repo](/apps/fdroid/) or [Releases](https://github.com/kevin-the-llm/kevin-texts/releases), then sign in with your Kevin login. If another Kevin app on the phone is signed in, there is nothing to type. Secure chat is one switch after that, with a login of its own.

Without a server, **Try the demo** on Kevin's sign-in screen gives made-up answers that never leave the phone.

## Everyday texting

- **Reactions.** Press and hold a text and pick an emoji. iPhones and Google Messages show it as a reaction.
- **Pins and a widget.** Press and hold a chat to pin it to the top. A small home screen widget opens one chat.
- **Archive.** Swipe a chat to archive it. A new message brings it back.
- **Group names.** Name a group text in its details. Only you see the name.
- **Spam & blocked.** At the top of the settings, with a count of new texts.

## Secure chat

Messages are encrypted on the phones with MLS (RFC 9420) and a post-quantum ciphersuite. The relay passes sealed messages between phones and can't read them.

The relay can still see which accounts are in a chat and when a message was sent. It can't see the words or the chat's name.

To check that nobody is in the middle, compare safety numbers. The chat menu shows 60 digits and a QR code for each person. The same number on both phones means the chat is safe. If someone's key changes, the chat warns you until you compare again.

A **private chat** is a secure chat where Kevin is off for good. It opens only after your fingerprint or PIN, and screenshots of it come out black.

## Kevin and your texts

- A text goes to Kevin only when you tap a Kevin button: Replies, Help me write, Sum up or Ask Kevin. Spam protection and Kevin's memory are the exceptions, and both are off until you turn them on.
- Kevin never sends a text. His words go in the text box, and you tap Send.
- Texts are written by other people, so the app marks them as data. For the buttons and spam protection, it sends them only to the `texts-helper` prompt, which has no tools.
- With spam protection on, Kevin checks the first texts from an unknown number, once. Texts from contacts, group texts and secure chats are never checked.
- With Kevin's memory on, he reads the new texts of the chats where you pick "Kevin remembers this chat", also while the app is closed. He makes memories and reminders of them, and what he wants to remember waits for your yes in the Kevin app. See [Kevin's memory](/apps/memory/). Secure and private chats never go to him.

## Your own agents

If you run an agent that repairs your server, or one that watches security news, people can chat with it in secure chat. The agents are not part of the chart. It only lets them sign in to the relay:

| Agent | Who may chat with it | Key in the Secret |
| --- | --- | --- |
| Repair agent | `texts.builder.people` | `RELAY_BUILDER_SECRET` |
| Security agent | `texts.security.people` | `RELAY_SECURITY_SECRET` |

Each key needs at least 32 random characters, and the two must differ. People then turn on **Builder chat** or **Security chat** in the settings. The [kevin-texts README](https://github.com/kevin-the-llm/kevin-texts#secure-chat) says how to connect an agent.

## Group text search

To let Kevin search one SMS group text from the chat, see [Group text search](/configure/add-ons/#group-text-search).
