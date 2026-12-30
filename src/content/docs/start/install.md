---
title: Install the chart
description: Make the secret, write your values and install Kevin with Helm.
sidebar:
  order: 3
---

The kevin-deploy chart installs the chat server, memories, the errand runner and the inbox on your cluster, plus any optional parts you turn on.

:::caution[Before you start]
Check that your network plugin enforces NetworkPolicy, because MongoDB runs without a login and relies on the chart's [network rules](/configure/network-rules/).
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

Some optional parts need more keys in the same Secret.

| Key | Needed for |
| --- | --- |
| `WEBUI_SECRET_KEY` | Open WebUI, a random string |
| `HA_TOKEN` | Home Assistant, a long-lived access token |
| `SEARXNG_SECRET` | Web search, a random string |
| `KEVINTASKS_STORE_KEY` | Kevin Tasks, see [Turn it on](/apps/tasks/#turn-it-on) |
| `KEVINCAL_STORE_KEY` | Kevin Calendar, see [Turn it on](/apps/calendar/#turn-it-on) |
| `KEVINCAL_LIBRECHAT_EMAIL`, `KEVINCAL_LIBRECHAT_PASSWORD` | Optional, see [Kevin's help](/apps/calendar/#kevins-help) |
| `KEVINMAIL_STORE_KEY` | Kevin Email, see [Turn it on](/apps/email/#turn-it-on) |
| `KEVINMAIL_LIBRECHAT_EMAIL`, `KEVINMAIL_LIBRECHAT_PASSWORD` | Optional, see [Kevin's help](/apps/email/#kevins-help) |
| `KEVINMAPS_STORE_KEY` | Optional, see [Saved places](/apps/maps/#saved-places) |
| `KEVINMAPS_LIBRECHAT_EMAIL`, `KEVINMAPS_LIBRECHAT_PASSWORD` | Optional, see [Ask Kevin](/apps/maps/#ask-kevin) |
| `PUSH_TOPICS_JSON` | ntfy, see [Push messages](/configure/add-ons/#push-messages) |
| `RELAY_BUILDER_SECRET`, `RELAY_SECURITY_SECRET` | Optional, see [Your own agents](/apps/texts/#your-own-agents) |
| `NUDGE_AGENT_ID`, `NUDGE_API_KEY` | Optional, see [Friendlier nudges](/configure/add-ons/#friendlier-nudges) |

## Write your values

Save this as `my-values.yaml` and change it to fit your house:

```yaml
# The people who run the house, by the email of their chat account.
owners: [jane.doe@example.com, sam.doe@example.com]
timeZone: America/Chicago
ingress:
  enabled: true
  className: nginx
  host: kevin.example.com
  errandsHost: errands.example.com
  tlsSecret: kevin-tls
```

`owners` get errands, nudges, videos and the Home Assistant to-do tools, and can change the memories that everyone shares. Everyone else with an account gets the chat, their own memories and reminders.

People type only `host` into the Kevin apps. The apps then read `https://<host>/.well-known/kevin`, which the chart serves, to find the other servers.

Turn on the optional parts you want in your values:

| Part | Value | What you get |
| --- | --- | --- |
| Ollama | `ollama.enabled` (on by default) | Runs the chat model |
| ComfyUI | `comfyui.enabled` | Pictures, picture edits and short videos |
| Home Assistant | `homeAssistant.enabled` | To-dos, calendar, house commands and voice |
| Kiwix | `kiwix.enabled` | Offline Wikipedia answers |
| ntfy | `ntfy.enabled` | Nudges and finished errands pushed to phones |
| Web search | `webSearch.enabled` | A private SearXNG for web answers |
| Kevin Calendar | `calendar.enabled` | The calendar's server and website |
| Kevin Email | `mail.enabled` | The mail service and website |
| Kevin Maps | `maps.enabled` | The map, search and directions, and their website |
| Kevin Tasks | `tasks.enabled` | The to-do app's server and website |
| Kevin Texts | `texts.enabled` | The secure chat relay and link previews |

The inbox (`inbox.enabled`) is on by default. It is how Kevin remembers things on his own, and it reads nothing until a person turns on [Kevin's memory](/apps/memory/) in an app.

[Chart values](/reference/chart-values/) lists the settings you'll change most often.

## Install

Pick the newest chart version from the [kevin-deploy releases](https://github.com/kevin-the-llm/kevin-deploy/releases).

```sh
helm install kevin oci://ghcr.io/kevin-the-llm/charts/kevin \
  --version <chart version> --namespace kevin --values my-values.yaml
```

Next: [pull the model and sign in](/start/first-sign-in/).
