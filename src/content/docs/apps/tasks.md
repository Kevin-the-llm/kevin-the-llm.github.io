---
title: Kevin Tasks
description: Set up the to-do server, the Android app and the website.
sidebar:
  order: 4
---

Kevin Tasks is a to-do app for Android and the browser. It has lists, subtasks, repeating tasks, deadlines and reminders. It also works without a connection, and passes your changes on later.

![Kevin Tasks: a list with a repeating task and a trip with subtasks, and the page of one task](../../../assets/screens/kevin-tasks.webp)

## Turn it on

Kevin Tasks needs LibreChat as the chat server.

```yaml
tasks:
  enabled: true
  host: tasks.example.com
  users: [jane.doe@example.com, sam.doe@example.com]
```

`host` is both the website and the address that the app uses. Only the people in `users` can sign in, each to their own tasks.

The server encrypts the tasks it stores. Make its key with the image version in the chart's `tasks.version`, put it in the [Secret](/start/install/#make-the-secret) as `KEVINTASKS_STORE_KEY`, and keep a copy offline:

```sh
docker run --rm ghcr.io/kevin-the-llm/kevin-tasks:<version> python -m kevintasks.store.crypto
```

Install the app from the [F-Droid repo](/apps/fdroid/) or [Releases](https://github.com/kevin-the-llm/kevin-tasks/releases), then sign in with your Kevin login.

## Reminders

The phone rings at the time of a task. A task without a time, and a deadline, ring in the morning at the time you pick in the settings. Reminders also come when the phone is offline. The website reminds you while it is open.

## Bring in your Google Tasks

In the Android app, open Settings and tap "Import from Google". Google doesn't hand over the time, the repeat or the star of a task, so the app then shows the tasks that may miss one. Nothing changes at Google, and what came in before isn't added twice.

Google only answers an app that it knows. The [README](https://github.com/kevin-the-llm/kevin-tasks#import-from-google) says how to register yours.

## Connect Habitica

This is off until you set `tasks.habiticaClient` to `<your Habitica user ID>-KevinTasks`. Habitica asks every program for the user ID of the person who runs it.

```yaml
tasks:
  habiticaClient: 11111111-2222-3333-4444-555555555555-KevinTasks
```

Each person can then connect their own account in the app's settings. A task becomes a To Do, and a repeating task becomes a Daily. Changes go both ways, and finishing one in either place gives you its reward. Each repeating task that you miss costs health in Habitica.

You pick which lists are in Habitica. When both sides changed the same thing, the change in Kevin wins.

With an account connected, a **Habits** tab shows your Habits from Habitica. Tap plus or minus to score one, or add, change and delete them there. Each tap needs a connection to your server. Rewards and challenges stay in Habitica.
