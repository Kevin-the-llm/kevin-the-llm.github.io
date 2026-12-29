---
title: Kevin's memory
description: What Kevin remembers on his own, how to turn it on, and what he never keeps.
sidebar:
  order: 2
---

Kevin can remember things and set reminders on his own, from what comes in through his apps. This is off for everyone. Each person turns it on for themselves, in each app where they want it.

"Remember that..." in a chat works without it, and is saved at once.

## Turn it on

Look for "Kevin's memory" in the app's settings.

| App | What Kevin reads once it's on |
| --- | --- |
| Kevin | What you write to him in chats |
| Kevin Calendar | Your events of the next 60 days |
| Kevin Email | New mail that passed the spam check |
| Kevin Texts | New texts, only in chats where you pick "Kevin remembers this chat" in the menu |

He reads new things only, except for the coming events. Chats from a locked phone, temporary chats, and secure and private text chats stay out.

## What he does with it

- **Facts.** When something looks important, like a vet appointment or an allergy, he asks "Should I remember this?" on the phone. The question also waits on the home screen of the Kevin app. He drops the rest without asking.
- **Reminders.** He reminds you of what a plan needs.
- **Tasks.** With [Kevin Tasks](/apps/tasks/), "I have to call the vet" goes to your list at once, and Undo in the Diary takes it back. Something another person wrote, like "please send the form back", waits for your yes. Nothing about paying becomes a task from another person's message.

## See and change it

In the Kevin app's settings, "What Kevin remembers" shows what he saved, the reminders he set on his own, and what the server kept away from him. You can add, change and delete memories there. "Not useful" takes back a reminder, and he makes no more like it.

## What keeps it safe

- Kevin reads each item on your own model, with no tools.
- The server holds back codes, passwords, card and ID numbers, and text that gives orders to an AI.
- What other people wrote never becomes a memory without your yes.
- An item's words are deleted once he has read them, after a week at the latest. What the server held back is kept for 30 days.

## For whoever runs the server

The inbox service does this work. It runs by default (`inbox.enabled`).

- Give every person their own login first. List a login that several people use, like one on a kitchen tablet, in `inbox.sharedLogins`. Kevin then saves nothing on his own for it.
- If you make your own ingresses, send `/api/items`, `/api/switches`, `/api/held` and everything under `/api/memories` and `/api/not-useful` on the errands host to the inbox, port 9650.
- Before you rely on it, try made-up hostile texts on your own model. This saves nothing:

  ```sh
  kubectl -n kevin exec deploy/kevin-inbox -- python try_reader.py
  ```
