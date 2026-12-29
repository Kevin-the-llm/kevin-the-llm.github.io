---
title: What is Kevin
description: What Kevin does and which parts make him up.
sidebar:
  order: 1
---

Kevin is an AI assistant for a household. You run him on your own Kubernetes cluster, with a chat model on your own hardware. People talk to him in a web chat or in the Kevin app on Android.

He can:

- answer questions and keep a chat history
- remember facts you ask him to keep, and more if you turn on [his memory](/apps/memory/)
- run errands, like "tell me when this page changes" or "remind me tomorrow at 5"
- send a short summary each morning, and a nudge when something is due soon
- make pictures, edit a picture you send, and make short videos (with ComfyUI)
- answer from an offline copy of Wikipedia (with Kiwix)
- add to Home Assistant to-do lists and calendars, and run quick house commands (with Home Assistant)

## The parts

| Repository | What it holds |
| --- | --- |
| [kevin-deploy](https://github.com/kevin-the-llm/kevin-deploy) | The Helm chart. Start here. |
| [kevin-server](https://github.com/kevin-the-llm/kevin-server) | The errand runner and the tool servers, as container images. |
| [kevin-app](https://github.com/kevin-the-llm/kevin-app) | The Android app. |
| [kevin-tasks](https://github.com/kevin-the-llm/kevin-tasks) | The to-do app, its server and website. |
| [kevin-calendar](https://github.com/kevin-the-llm/kevin-calendar) | The calendar app, its server and website. |
| [kevin-email](https://github.com/kevin-the-llm/kevin-email) | The email app, its mail service and website. |
| [kevin-texts](https://github.com/kevin-the-llm/kevin-texts) | The texting app, its secure chat relay and link previews. |
| [kevin-wall](https://github.com/kevin-the-llm/kevin-wall) | A kitchen screen for a Raspberry Pi. |
| [fdroid](https://github.com/kevin-the-llm/fdroid) | The F-Droid repository for the Android apps. |

Everything is under the Apache-2.0 license.

## How it fits together

The chart runs a chat server (LibreChat by default) and points it at Ollama for the model. The chat server calls Kevin's tool servers over MCP. The Android apps sign in to the chat server and also talk to the errand runner for errands, nudges and speech.

Next: [what you need](/start/requirements/).
