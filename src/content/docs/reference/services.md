---
title: Services and ports
description: The services in kevin-server and the ports they listen on.
sidebar:
  order: 2
---

Each service is a small Python program in its own container image, published as `ghcr.io/kevin-the-llm/<service>:<version>`. The chart runs them for you. You only need this page to change or build them.

| Service | What it does | Port |
| --- | --- | --- |
| `errand-runner` | Errands, nudges, the morning summary, Home Assistant to-dos and calendar, house commands, weather, music, maps, timers, alarms, and speech in and out | 9500 (MCP), 9501 (app API) |
| `home-guard` | Passes Home Assistant's own MCP tools to the chat | 9810 |
| `image-mcp` | Pictures, picture edits and short videos with ComfyUI | 9300 |
| `inbox` | What Kevin reads on his own, for each person who turned on his memory | 9650 |
| `memory-mcp` | Facts you ask Kevin to remember | 9400 |
| `kiwix-mcp` | Wikipedia answers from an offline Kiwix copy | 9600 |
| `web-guard` | Passes web search to the chat, and opens only pages that a search found or the person linked | 9210 |

## How a caller proves who it is

The chat server sends two headers with every tool call:

- `X-MCP-Secret`, a shared secret. It matches `MCP_TRUSTED_SECRET` in each service.
- `X-User-Email`, the signed-in person's email address, in lower case.

The model never sets these headers, so it can't act as someone else. A call without the right secret is refused.

The app API works differently. The app sends the person's chat login, and the errand runner asks the chat server whose login it is. The inbox checks the apps the same way.

## Add-ons

A feature that only makes sense in your house can live in your own image instead of a fork. Build `FROM ghcr.io/kevin-the-llm/errand-runner:<version>`, copy your Python modules next to `server.py`, and list them in `ERRAND_ADDONS`. `errand-runner/addons.py` lists what a module can add.

Every setting for every service is in the [kevin-server README](https://github.com/kevin-the-llm/kevin-server#settings).
