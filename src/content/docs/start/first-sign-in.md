---
title: Pull the model and sign in
description: Download the chat model, make accounts and connect the app.
sidebar:
  order: 4
---

## Pull the chat model

If the chart runs Ollama, download the model once:

```sh
kubectl -n kevin exec deploy/kevin-ollama -- ollama pull gemma4:26b
```

To use another model, set `chat.model` in your values and pull that one instead.

## Make the accounts

With LibreChat, nobody can sign up on the page. Make each person's account by hand:

```sh
kubectl -n kevin exec -it deploy/kevin-librechat -c librechat -- npm run create-user
```

A person is known by the whole email address of their chat account. Use the same addresses you listed in your values, such as in `owners`. [People and logins](/configure/people/) covers passwords and removing someone.

If you chose Open WebUI, see [Chat server](/configure/chat-server/) first.

## Sign in

Open `https://kevin.example.com` in a browser and sign in. For the phone, install the [Kevin app](/apps/kevin/), type the same address and sign in with the same account.
