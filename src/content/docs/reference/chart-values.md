---
title: Chart values
description: The settings you'll change most often, and where to find the rest.
sidebar:
  order: 1
---

Every setting, with a comment on what it does, is in [charts/kevin/values.yaml](https://github.com/kevin-the-llm/kevin-deploy/blob/main/charts/kevin/values.yaml). These are the ones most people change.

| Value | What it does |
| --- | --- |
| `owners` | Email addresses of the people who get errands, nudges, videos and the Home Assistant to-do tools |
| `timeZone` | Your time zone. Reminders, nudges and quiet hours use it |
| `ingress.host` | Kevin's address. People type this into the apps |
| `ingress.errandsHost` | The errand runner's address |
| `ingress.className`, `ingress.tlsSecret` | Your ingress controller and TLS certificate |
| `chat.type` | `librechat` (default) or `openwebui` |
| `chat.model` | The Ollama model Kevin chats with |
| `chat.skipThinkingWhenEasy` | Let Kevin answer easy questions without thinking first |
| `chat.prompt`, `chat.promptSecret` | Your own prompt, in values or in a Secret |
| `ollama.enabled`, `ollama.externalUrl` | Run Ollama in the chart, or use yours |
| `ollama.gpu.enabled` | Turn off to run Ollama on the CPU |
| `comfyui.enabled`, `comfyui.externalUrl` | Pictures and video |
| `comfyui.imageModel` | The picture model and its files |
| `homeAssistant.enabled`, `homeAssistant.url` | Home Assistant |
| `kiwix.enabled`, `kiwix.zimFile` | Offline Wikipedia |
| `ntfy.enabled`, `ntfy.baseUrl` | Push messages |
| `webSearch.enabled` | Private web search |
| `inbox.enabled`, `inbox.sharedLogins` | Kevin's memory, and the logins that several people use, for which he saves nothing on his own |
| `errandRunner.quietFrom`, `errandRunner.quietTo` | The household's quiet hours |
| `calendar.enabled`, `calendar.host`, `calendar.users`, `calendar.kevinCanAct` | Kevin Calendar |
| `mail.enabled`, `mail.host`, `mail.users`, `mail.kevinCanAct` | Kevin Email |
| `maps.enabled`, `maps.host`, `maps.users`, `maps.buildSchedule`, `maps.satelliteSchedule` | Kevin Maps |
| `tasks.enabled`, `tasks.host`, `tasks.users`, `tasks.habiticaClient` | Kevin Tasks |
| `texts.enabled`, `texts.relayHost`, `texts.linksHost` | Kevin Texts |
| `librechat.loginDays` | How many days a login lasts |
| `storageClass`, and `storage` under each part | [Where the data goes, and how much room it gets](/configure/storage/) |
| `networkPolicies.enabled`, `networkPolicies.egress` | Network rules |
| `kevinServer.version` | Run another kevin-server release with this chart |
