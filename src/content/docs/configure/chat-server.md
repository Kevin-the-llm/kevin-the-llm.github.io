---
title: Chat server
description: Choose LibreChat or Open WebUI, and give Kevin your own prompt.
sidebar:
  order: 1
---

Set `chat.type` to `librechat` (the default) or `openwebui`.

| | LibreChat | Open WebUI |
| --- | --- | --- |
| The Kevin apps | Yes | No, the apps need LibreChat |
| Kevin's tools on the web page | On in every chat | Turned on per chat with the tools button |
| Editing a picture you sent | Yes | No, but making new pictures works |
| New accounts | Made by hand | People sign up, and the admin approves them |

Pick LibreChat if you want the apps.

## Open WebUI

Open WebUI makes the first person who signs up the admin. Sign up yourself before anyone else can reach the page:

1. Install with `ingress.enabled: false`.
2. Sign up through `kubectl port-forward`.
3. Turn the ingress on.

After that, each new account waits until you approve it in the admin panel. Only say yes to people you know, and check the email address they typed. Kevin knows people by that address.

With Open WebUI, a small Job builds an Ollama model named `kevin` with Kevin's prompt on top of `chat.model`. It keeps retrying until that model is pulled.

## Fast answers

With LibreChat, Kevin answers an easy question at once and thinks first about a hard one. The model sorts each question. Set `chat.skipThinkingWhenEasy: false` to let him always think.

## Your own prompt

`chat.prompt` replaces Kevin's prompt. `chat.mailPrompt` sets the one for Kevin Email, and `chat.calendarPrompt` the one for Kevin Calendar. They go in your values file.

To keep a prompt out of your values and out of git, put it in a Secret instead. This works with LibreChat:

```sh
kubectl -n kevin create secret generic kevin-prompts \
  --from-file=assistant=my-prompt.txt
```

The keys `mail-helper` and `calendar-helper` hold the other two prompts, and are optional.

```yaml
chat:
  promptSecret: kevin-prompts
  promptVersion: "1"
```

LibreChat reads the Secret only when it starts, so change `promptVersion` each time you change the prompt.
