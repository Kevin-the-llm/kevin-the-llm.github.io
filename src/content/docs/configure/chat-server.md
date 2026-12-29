---
title: Chat server
description: Choose LibreChat or Open WebUI, and give Kevin your own prompt.
sidebar:
  order: 1
---

Set `chat.type` to `librechat` (the default) or `openwebui`.

| | LibreChat | Open WebUI |
| --- | --- | --- |
| The Kevin apps | Yes | No |
| Kevin's tools on the web page | On in every chat | Turned on per chat with the tools button |
| Editing a picture you sent | Yes | No, but making new pictures works |
| New accounts | Made by hand | People sign up, and the admin approves them |

## Open WebUI

Open WebUI makes the first person who signs up the admin, so sign up yourself before anyone else can reach the page:

1. Install with `ingress.enabled: false`.
2. Sign up through `kubectl port-forward`.
3. Turn the ingress on.

After that, each new account waits until you approve it in the admin panel. Kevin knows people by the email address they typed, so check it before you say yes.

With Open WebUI, a small Job builds an Ollama model named `kevin` with Kevin's prompt on top of `chat.model`. It keeps retrying until that model is pulled.

## Fast answers

With LibreChat, the model sorts each question first. Kevin answers an easy one at once and thinks before he answers a hard one. Set `chat.skipThinkingWhenEasy: false` to let him always think.

## Your own prompt

`chat.prompt` replaces Kevin's prompt. `chat.mailPrompt` sets the one for Kevin Email, and `chat.calendarPrompt` the one for Kevin Calendar. They go in your values file.

With LibreChat, you can put a prompt in a Secret to keep it out of your values and out of git:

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
