---
title: Kevin Email
description: Set up the mail service and the Kevin Email app.
sidebar:
  order: 2
---

Kevin Email is an email app for Android and the web, with Kevin built in. Gmail and any IMAP server work. Kevin sums up threads, suggests replies, helps you write and proofread, sorts the inbox, and screens for spam and phishing. Mail is stored encrypted on your server.

It's meant for your home network and VPN, not the open internet.

## Turn it on

Kevin Email needs LibreChat as the chat server.

```yaml
mail:
  enabled: true
  host: mail.example.com
  users: [jane.doe@example.com]
```

Make the mail store's key with the mail image, add it to the Secret as `KEVINMAIL_STORE_KEY`, and keep a copy offline. Mail stored with a lost key can't be read.

```sh
docker run --rm ghcr.io/kevin-the-llm/kevin-mail:<version> python -m kevinmail.store.crypto
```

Use the `kevin-mail` version from your chart's `mail.version`.

## Kevin's help with mail

For summaries and draft replies, make a LibreChat account for Kevin and put its login in the Secret as `KEVINMAIL_LIBRECHAT_EMAIL` and `KEVINMAIL_LIBRECHAT_PASSWORD`. It uses the `mail-helper` prompt, which has no tools, because mail holds text that strangers wrote.

## The apps

- **Android.** Install from the [F-Droid repo](/apps/fdroid/) or [Releases](https://github.com/kevin-the-llm/kevin-email/releases). Type Kevin's address once and sign in with your Kevin login. The app reads `/.well-known/kevin` to find the mail service.
- **Web.** Open `https://mail.example.com` on a computer and sign in with your Kevin login. Set `mail.webApp: false` to leave the web app out.

If your server uses its own certificate authority, see the [kevin-email README](https://github.com/kevin-the-llm/kevin-email#how-the-app-finds-the-service) to build the app with it.

The threat model is in [kevin-email/docs](https://github.com/kevin-the-llm/kevin-email/tree/main/docs).
