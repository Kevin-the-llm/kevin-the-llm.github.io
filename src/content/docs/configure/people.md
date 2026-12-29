---
title: People and logins
description: Add a person, reset a password and remove someone, and what the 90-day sign-out means.
sidebar:
  order: 2
---

This page is about LibreChat, which holds the accounts for all of the Kevin apps.

## Add a person

[Make their account](/start/first-sign-in/#make-the-accounts), then decide what else they may use:

| List in your values | What it gives |
| --- | --- |
| `owners` | Errands, nudges, videos and the to-do tools |
| `calendar.users`, `mail.users`, `tasks.users` | The app of that name |

Use the whole email address of the chat account, and upgrade the chart after you change a list. Someone who is in no list can still chat, keep their own memories and set reminders.

## The 90-day sign-out

A login ends 90 days after the person signed in, however often they use the app. They then type their email and password again. The Kevin apps on one phone share a login, so signing in to one of them is enough.

To change the number of days, set `librechat.loginDays`. It counts from the next sign-in.

## A forgotten password or a lost phone

People can't reset a password themselves. Do it for them, and type their email address and a new password when it asks:

```sh
kubectl -n kevin exec -it deploy/kevin-librechat -c librechat -- npm run reset-password
```

This also ends every login they have, so a lost phone can no longer reach your server. Copies of mail, events and tasks that were already on the phone stay there.

## Remove a person

Deleting the chat account deletes the chats, but what the person has in the other apps stays on your server under their email address. If you make an account with the same address later, that account gets it all back. Ask them to clear their data in the apps first: mail accounts, calendars, tasks, and "What Kevin remembers" in the Kevin app.

1. Take the address out of `owners` and the other lists in your values, and upgrade the chart.
2. Delete the chat account. The person can do that in LibreChat's settings on the web, under **Account**. If they can't, see the next section.
3. If you use ntfy, delete their user with `kubectl -n kevin exec deploy/kevin-ntfy -- ntfy user del jane-doe`, and take their entry out of `PUSH_TOPICS_JSON`.

### Delete an account for someone

LibreChat has to be stopped while its delete command runs, or an answer that is being written could be saved after the account is gone. The chat is down for everyone during these steps.

1. Start the LibreChat pod without its server:

   ```sh
   kubectl -n kevin patch deployment kevin-librechat --type=json \
     -p '[{"op":"add","path":"/spec/template/spec/containers/0/command","value":["sleep","infinity"]}]'
   ```

   Wait until `kubectl -n kevin get pods` shows a new `kevin-librechat` pod that is `Running`, and the old one is gone. The new pod never becomes fully ready.

2. Delete the account, and answer `y` to its questions:

   ```sh
   kubectl -n kevin exec -it deploy/kevin-librechat -c librechat -- npm run delete-user -- jane.doe@example.com
   ```

   Kubernetes restarts this pod about every three minutes. If the command is cut off, run it again.

3. Start the server again:

   ```sh
   kubectl -n kevin patch deployment kevin-librechat --type=json \
     -p '[{"op":"remove","path":"/spec/template/spec/containers/0/command"}]'
   ```

To check who is left, run `npm run list-users` the same way.
