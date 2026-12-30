---
title: Addresses and certificates
description: Which host names need a certificate, how to use your own certificate authority, and how to write your own ingresses.
sidebar:
  order: 6
---

## Certificates

The Kevin apps only talk to `https` addresses. With `ingress.enabled: true`, the chart uses the one Secret in `ingress.tlsSecret` for every host, so its certificate has to cover all the names you use:

| Host | Value |
| --- | --- |
| Chat | `ingress.host` |
| Errand runner | `ingress.errandsHost` |
| Push messages | `ntfy.baseUrl` |
| Kevin Email | `mail.host` |
| Kevin Calendar | `calendar.host` |
| Kevin Maps | `maps.host` |
| Kevin Tasks | `tasks.host` |
| Kevin Texts | `texts.relayHost`, `texts.linksHost` |

A wildcard certificate for `*.example.com` covers them all.

## Your own certificate authority

You can sign the certificates yourself, for names like `kevin.home`. Every phone then has to know your certificate authority (CA).

First install the CA on the phone: Settings, Security, Encryption & credentials, Install a certificate, CA certificate. The names differ a little between phones. Then tell the apps to trust it:

- The Kevin app finds the CA when you type the address, shows its name and asks once.
- Kevin Calendar, Kevin Email, Kevin Maps, Kevin Tasks and Kevin Texts have a switch on the sign-in screen, "Trust certificates installed on this phone". It is off at first.

You only do this in the first app. When another Kevin app opens with the login that is already on the phone, it takes over the setting.

The websites use the browser's own list, so install the CA on each computer too.

## Your own ingresses

To write the ingresses yourself, set this and keep the host names in your values:

```yaml
ingress:
  enabled: false
  ownIngresses: true
  host: kevin.example.com
  errandsHost: errands.example.com
```

`ownIngresses` makes the [well-known address](/reference/well-known/) name the errand runner. Without it, the apps have no errands, voice or weather.

Send these paths to these services. Where two paths fit, the longer one has to win.

| Host | Path | Service and port |
| --- | --- | --- |
| `ingress.host` | `/` | `kevin-librechat:3080`, or `kevin-openwebui:8080` |
| | `/.well-known/kevin` | `kevin-errand-runner:9501` |
| | `/videos/`, with ComfyUI | `kevin-image-mcp:9300` |
| `ingress.errandsHost` | `/api/` | `kevin-errand-runner:9501` |
| | `/api/items`, `/api/switches`, `/api/held`, `/api/memories`, `/api/not-useful` | `kevin-inbox:9650` |
| `ntfy.baseUrl` | `/` | `kevin-ntfy:8080` |
| `mail.host` | `/v1/` | `kevin-mail:8080` |
| | `/` | `kevin-mail-web:8080` |
| `calendar.host` | `/v1/` and `/feeds/` | `kevin-calendar:8080` |
| | `/` | `kevin-calendar-web:8080` |
| `maps.host` | `/v1/` | `kevin-maps:8080` |
| | `/` | `kevin-maps-web:8080` |
| `tasks.host` | `/v1/` | `kevin-tasks:8080` |
| | `/` | `kevin-tasks-web:8080` |
| `texts.relayHost` | `/` | `kevin-secure-relay:9800` |
| `texts.linksHost` | `/` | `kevin-link-peek:9910` |

Don't send any other path on the video or errands host to these services. The rest of their ports are for Kevin's own parts.

The calendar needs a body size of 14 MB for importing files, and its `/feeds/` paths are secret addresses that belong in no log. Kevin Tasks needs a body size of 2 MB and up to 150 seconds for an answer.
