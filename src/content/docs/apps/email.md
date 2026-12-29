---
title: Kevin Email
description: Set up the mail service, the Android app and the website.
sidebar:
  order: 6
---

Kevin Email is a mail app for Android and the browser, with Kevin built in. He sums up threads, suggests replies, helps you write, sorts the inbox, and checks for spam and phishing. All of that runs on your own model.

## Turn it on

Kevin Email needs LibreChat as the chat server.

```yaml
mail:
  enabled: true
  host: mail.example.com
  users: [jane.doe@example.com]
```

`host` is both the website and the address that the app uses. Set `mail.webApp: false` to leave the website out. Only the people in `users` can sign in, each to their own mail.

The server encrypts its copy of the mail. Make its key with the image version in the chart's `mail.version`, put it in the [Secret](/start/install/#make-the-secret) as `KEVINMAIL_STORE_KEY`, and keep a copy offline. Stored mail can't be read without it:

```sh
docker run --rm ghcr.io/kevin-the-llm/kevin-mail:<version> python -m kevinmail.store.crypto
```

Install the app from the [F-Droid repo](/apps/fdroid/) or [Releases](https://github.com/kevin-the-llm/kevin-email/releases), then sign in with your Kevin login. If another Kevin app on the phone is signed in, Kevin Email opens signed in. The sign-in screen also has a demo that needs no server.

Run it for your home network and [VPN](/configure/away-from-home/) only, not open to the internet.

## Your mailbox

Kevin Email works with IMAP mailboxes. A new account shows its newest 5,000 messages of each folder first. Older mail follows in the background, at about 1 GB a day, so give the volume (`mail.storage`) room for the whole mailbox.

If your mail server is on your home network, set `networkPolicies.egress: false`. The outbound rules close your home network otherwise.

## Kevin's help

For summaries and draft replies, the service needs a LibreChat account of its own. [Make one](/start/first-sign-in/#make-the-accounts), and put its login in the Secret as `KEVINMAIL_LIBRECHAT_EMAIL` and `KEVINMAIL_LIBRECHAT_PASSWORD`. Kevin reads mail with no tools, because mail holds text that strangers wrote.

To let people ask Kevin in a chat to write or answer an email, set `mail.kevinCanAct: true`. Everyone in `mail.users` gets it, and nothing is sent until they tap Send. Update the Kevin app to 0.14.0 or newer on every phone first, and run Kevin Email 0.17.1 or newer. See [Events and emails](/apps/kevin/#events-and-emails).

[Kevin's memory](/apps/memory/) can remember what matters in new mail. Each person turns it on in the mail app's settings.

If another program takes turns with Ollama on your graphics card, set `mail.waitForSharedGpu: true`. Checks of new mail then wait while Ollama has no model loaded, at most 15 minutes.

## Pictures and links

Pictures in an email stay hidden until you ask for them. Your server then fetches them, so the sender never sees your phone's address. Before a link opens, the app shows where it really goes.
