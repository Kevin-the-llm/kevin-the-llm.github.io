---
title: Install the chart
description: Make the secret, write your values and install Kevin with Helm.
sidebar:
  order: 3
---

The kevin-deploy chart installs the chat server, memories and the errand runner on your cluster, plus any optional parts you turn on.

:::caution[Before you start]
Check that your network plugin enforces NetworkPolicy. MongoDB runs without a login and relies on it. See [Network rules](/configure/network-rules/).
:::

## Make the secret

Every value is a long random string.

```sh
kubectl create namespace kevin
kubectl -n kevin create secret generic kevin-secrets \
  --from-literal=MCP_TRUSTED_SECRET="$(openssl rand -hex 32)" \
  --from-literal=CREDS_KEY="$(openssl rand -hex 32)" \
  --from-literal=CREDS_IV="$(openssl rand -hex 16)" \
  --from-literal=JWT_SECRET="$(openssl rand -hex 32)" \
  --from-literal=JWT_REFRESH_SECRET="$(openssl rand -hex 32)"
```

Some optional parts need more keys in the same Secret. Each part's page says which.

| Key | Needed for |
| --- | --- |
| `WEBUI_SECRET_KEY` | Open WebUI, a random string |
| `HA_TOKEN` | Home Assistant, a long-lived access token |
| `SEARXNG_SECRET` | Web search, a random string |
| `KEVINTASKS_STORE_KEY` | Kevin Tasks, see [Turn it on](/apps/tasks/#turn-it-on) |
| `PUSH_TOPICS_JSON` | ntfy, see [Push messages](/configure/add-ons/#push-messages) |

## Write your values

Save this as `my-values.yaml` and change it to fit your house:

```yaml
# The chat accounts of the people in your house.
owners: [jane.doe@example.com, sam.doe@example.com]
timeZone: America/Chicago
ingress:
  enabled: true
  className: nginx
  host: kevin.example.com
  errandsHost: errands.example.com
  tlsSecret: kevin-tls
```

People type only `host` into the Kevin apps. The apps then read `https://<host>/.well-known/kevin`, which the chart serves, to find the other servers.

These parts are optional. Turn each one on in your values:

| Part | Value | What you get |
| --- | --- | --- |
| Ollama | `ollama.enabled` (on by default) | Runs the chat model |
| ComfyUI | `comfyui.enabled` | Pictures, picture edits and short videos |
| Home Assistant | `homeAssistant.enabled` | To-dos, calendar, house commands and voice |
| Kiwix | `kiwix.enabled` | Offline Wikipedia answers |
| ntfy | `ntfy.enabled` | Nudges and finished errands pushed to phones |
| Web search | `webSearch.enabled` | A private SearXNG for web answers |
| Kevin Tasks | `tasks.enabled` | The to-do app's server and website |
| Kevin Texts | `texts.enabled` | The secure chat relay and link previews |

Every setting is listed in [Chart values](/reference/chart-values/).

## Install

Pick the newest chart version from the [kevin-deploy releases](https://github.com/kevin-the-llm/kevin-deploy/releases).

```sh
helm install kevin oci://ghcr.io/kevin-the-llm/charts/kevin \
  --version <chart version> --namespace kevin --values my-values.yaml
```

Next: [pull the model and sign in](/start/first-sign-in/).
