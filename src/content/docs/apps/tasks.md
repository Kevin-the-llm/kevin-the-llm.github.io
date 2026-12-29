---
title: Kevin Tasks
description: Set up the to-do server, the Android app and the website.
sidebar:
  order: 5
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

Install the app from the [F-Droid repo](/apps/fdroid/) or [Releases](https://github.com/kevin-the-llm/kevin-tasks/releases), then sign in with your Kevin login. If another Kevin app on the phone is signed in, Kevin Tasks opens signed in. The sign-in screen also has a demo that needs no server.

A few settings depend on your cluster:

- **Sign-in limits.** Set `tasks.ingressNetwork` to your cluster's pod network if that is not in `10.0.0.0/8`. Otherwise the whole household shares one limit of sign-in tries.
- **Backup.** Everything is in one file, `/data/kevintasks.db`, on the volume of the tasks service. Add that volume to your [backup](/configure/backup/). Tasks can't be read without the key.
- **Another ingress controller.** The default `tasks.ingressAnnotations` are for ingress-nginx. Set your own for another one.

## Kevin and your tasks

With Kevin Tasks on, "add milk to my to-do list" and the morning summary use it. [Kevin's memory](/apps/memory/) can also find tasks in what comes in. [Kevin Calendar](/apps/calendar/) shows each person's own tasks between their events.

## Bring in Home Assistant to-dos

If Kevin kept your to-dos in Home Assistant before, a script can copy the open ones to one person's list. The person has to open Kevin Tasks once first.

Download it from the kevin-server version that you run, which is the `appVersion` of your chart, and pipe it into the errand runner:

```sh
curl -O https://raw.githubusercontent.com/kevin-the-llm/kevin-server/v<version>/scripts/import-ha-todos.py
kubectl -n kevin exec -i deploy/kevin-errand-runner -- python - jane.doe@example.com < import-ha-todos.py
```

It copies the list in `homeAssistant.todoEntity`, with the notes and dates. Nothing changes in Home Assistant. You can run it again within a week without getting anything twice.

## Widget and shared text

On Android, a home screen widget shows one list. You can also share text from another app to Kevin Tasks, to make a task of it.

## Reminders

The phone rings at the time of a task. A task without a time, and a deadline, ring in the morning at the time you pick in the settings. Reminders also come when the phone is offline. The website reminds you while it is open.

## Bring in your Google Tasks

In the Android app, open Settings and tap "Import from Google". Google doesn't hand over the time, the repeat or the star of a task, so the app then shows the tasks that may miss one. Nothing changes at Google, and what came in before isn't added twice.

The app shows this only when your server has its own client at Google. The [README](https://github.com/kevin-the-llm/kevin-tasks#import-from-google) says how to make one.

## Connect Habitica

This is off until you set `tasks.habiticaClient` to `<your Habitica user ID>-KevinTasks`. Habitica asks every program for the user ID of the person who runs it.

```yaml
tasks:
  habiticaClient: 11111111-2222-3333-4444-555555555555-KevinTasks
```

Each person can then log in with their Habitica username and password in the app's settings. The server sends the password to Habitica once and keeps only the API token it gets, encrypted. Someone who signs in to Habitica with another service can type their user ID and API token instead. A task becomes a To Do, and a repeating task becomes a Daily. Changes go both ways, and finishing one in either place gives you its reward. Each repeating task that you miss costs health in Habitica.

You pick which lists are in Habitica. When both sides changed the same thing, the change in Kevin wins.

With an account connected, a **Habits** tab shows your Habits from Habitica. Tap plus or minus to score one, or add, change and delete them there. Each tap needs a connection to your server. Rewards and challenges stay in Habitica.
