---
title: Kevin Calendar
description: Set up the calendar server, the Android app and the website.
sidebar:
  order: 5
---

Kevin Calendar is a calendar for the household, on Android and in the browser. It has schedule, day, 3-day, week, month and year views, repeating events, search and reminders. The Android app also works without a connection, and passes your changes on later.

## Turn it on

Kevin Calendar needs LibreChat as the chat server.

```yaml
calendar:
  enabled: true
  host: calendar.example.com
  users: [jane.doe@example.com, sam.doe@example.com]
```

`host` is both the website and the address that the app uses. Only the people in `users` can sign in.

The server encrypts the words of the events it stores. Make its key with the image version in the chart's `calendar.version`, put it in the [Secret](/start/install/#make-the-secret) as `KEVINCAL_STORE_KEY`, and keep a copy offline. Events can't be read without it:

```sh
docker run --rm ghcr.io/kevin-the-llm/kevin-calendar:<version> python -m kevincal.store.crypto
```

Install the app from the [F-Droid repo](/apps/fdroid/) or [Releases](https://github.com/kevin-the-llm/kevin-calendar/releases), then sign in with your Kevin login. If another Kevin app on the phone is signed in, Kevin Calendar opens signed in. The sign-in screen also has a demo that needs no server.

## Share and subscribe

- **Sharing.** People at home can share calendars. For each calendar you choose who sees it and what they see.
- **Subscriptions.** Show a calendar from a link, or a country's public holidays.
- **Files.** Bring in calendar files from other apps, and save your calendars as files.
- **Secret address.** Give a calendar an address that other programs can read. Anyone who has it can read that calendar, so make a new one if it gets out.

Inviting guests, finding a time that suits everyone, and CalDAV are not there yet.

With [Kevin Tasks](/apps/tasks/) on, each person sees their own open tasks between their events. You change them in Kevin Tasks.

## Kevin's help

Kevin can fill in an event from a sentence, and answer questions about your days. You save the event yourself. For this the service needs a LibreChat account of its own. [Make one](/start/first-sign-in/#make-the-accounts), and put its login in the Secret as `KEVINCAL_LIBRECHAT_EMAIL` and `KEVINCAL_LIBRECHAT_PASSWORD`. Kevin Email can use the same account.

To let people ask Kevin in a chat to add, move or delete an event, set `calendar.kevinCanAct: true`. Everyone in `calendar.users` gets it. Update the Kevin app to 0.13.0 or newer on every phone first. Kevin then no longer puts their events in Home Assistant's calendar. See [Events and emails](/apps/kevin/#events-and-emails).

[Kevin's memory](/apps/memory/) can remind you of what to bring. Each person turns it on in the calendar's settings.

## Settings that depend on your cluster

- **Another ingress controller.** The default annotations are for ingress-nginx. For another one, allow a body size of 14 MB in `calendar.ingressAnnotations`, for importing files. In `calendar.feedsIngressAnnotations`, keep paths under `/feeds/` out of the log, because they are the secret addresses.
- **Sign-in limits.** Set `calendar.ingressNetwork` to your cluster's pod network if that is not in `10.0.0.0/8`. Otherwise the whole household shares one limit of sign-in tries.
- **Calendars from hosts at home.** Name the hosts in `calendar.homeHosts`, and set `networkPolicies.egress: false`. The outbound rules close your home network otherwise.
