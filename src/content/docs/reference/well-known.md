---
title: .well-known/kevin
description: How the apps find Kevin's other servers from one address.
sidebar:
  order: 3
---

People type one address into the Kevin apps, like `kevin.example.com`. The apps then fetch `https://kevin.example.com/.well-known/kevin` to find everything else.

The errand runner answers that path. The chart routes it there on the chat's host and fills in the addresses from your values.

| Entry | Server | Set by |
| --- | --- | --- |
| `errands` | The errand runner's app API | `ingress.errandsHost` |
| `ntfy` | Push messages | `ntfy.baseUrl` |
| `mail` | Kevin Email | `mail.host` |
| `calendar` | Kevin Calendar | `calendar.host` |
| `maps` | Kevin Maps | `maps.host` |
| `tasks` | Kevin Tasks | `tasks.host` |
| `links` | Link previews for Kevin Texts | `texts.linksHost` |
| `secure` | The secure chat relay for Kevin Texts | `texts.relayHost` |

An entry is left out when its part is off. Each app then turns off what needs it and keeps the rest working.

If you run the services without the chart, set `KEVIN_ERRANDS_URL`, `KEVIN_NTFY_URL`, `KEVIN_MAIL_URL`, `KEVIN_CALENDAR_URL`, `KEVIN_MAPS_URL`, `KEVIN_TASKS_URL`, `KEVIN_LINKS_URL` and `KEVIN_SECURE_URL` on the errand runner, and route `/.well-known/kevin` on the chat's host to its app API port.
