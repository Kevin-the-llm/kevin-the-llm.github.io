---
title: Chat server
description: Choose LibreChat or Open WebUI, and give Kevin your own prompt.
sidebar:
  order: 1
---

Set `chat.type` to `librechat` (the default) or `openwebui`.

| | LibreChat | Open WebUI |
| --- | --- | --- |
| Kevin, Kevin Email and Kevin Texts apps | Yes | No, the apps need LibreChat |
| Kevin's tools on the web page | On in every chat | Turned on per chat with the tools button |
| Editing a picture you sent | Yes | No, but making new pictures works |
| New accounts | Made by hand | People sign up on the page |

Pick LibreChat if you want the apps.

## Open WebUI

Open WebUI hands control of the server to the first person who signs up. Sign up yourself before anyone else can reach the page:

1. Install with `ingress.enabled: false`.
2. Sign up through `kubectl port-forward`.
3. Turn the ingress on.

After that, only say yes to sign-ups from people you know, and check the email address they typed. Kevin knows people by that address.

With Open WebUI, a small Job builds an Ollama model named `kevin` with Kevin's prompt on top of `chat.model`. It keeps retrying until that model is pulled.

## Your own prompt

`chat.prompt` replaces Kevin's prompt, and `chat.mailPrompt` gives Kevin Email its own. Both go in your values file.

To keep a prompt out of your values and out of git, put it in a Secret instead. This works with LibreChat:

```sh
kubectl -n kevin create secret generic kevin-prompts \
  --from-file=assistant=my-prompt.txt \
  --from-file=mail-helper=my-mail-prompt.txt
```

```yaml
chat:
  promptSecret: kevin-prompts
  promptVersion: "1"
```

`mail-helper` is optional. LibreChat reads the Secret only when it starts, so change `promptVersion` each time you change a prompt.
