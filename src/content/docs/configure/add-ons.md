---
title: Add-ons
description: Offline Wikipedia, push messages, web search, friendlier nudges and group text search.
sidebar:
  order: 4
---

## Offline Wikipedia

Set `kiwix.enabled: true`. Download a Wikipedia `.zim` file from the [Kiwix library](https://library.kiwix.org) and copy it into the `kevin-kiwix` volume under the name in `kiwix.zimFile` (`wikipedia.zim` by default).

## Push messages

Set `ntfy.enabled: true` and `ntfy.baseUrl` to the address phones use, like `https://ntfy.example.com`. Nobody can read or write a topic without a login, so make one user and one private topic per person:

```sh
kubectl -n kevin exec -it deploy/kevin-ntfy -- ntfy user add jane-doe
kubectl -n kevin exec deploy/kevin-ntfy -- ntfy access jane-doe jane-doe-topic rw
```

Then add `PUSH_TOPICS_JSON` to the Secret, with one entry per person, keyed by their email address:

```json
{"jane.doe@example.com": {"url": "http://kevin-ntfy:8080/jane-doe-topic", "user": "jane-doe", "password": "..."}}
```

The Kevin app subscribes to the same topic with the same login.

## Web search

Set `webSearch.enabled: true` and add `SEARXNG_SECRET` to the Secret. The chart runs a private SearXNG, and Kevin can search the web through it. Search requests go out to the search engines from your SearXNG.

## Friendlier nudges

Nudges work with plain wording. For friendlier sentences, the errand runner can ask the chat server to reword them, using a LibreChat agent or an Open WebUI model that has no tools. Put its id and an API key in the Secret as `NUDGE_AGENT_ID` and `NUDGE_API_KEY`. The chart doesn't make the agent for you yet.

## Group text search

With `texts.groupText.enabled`, Kevin can search one SMS group text.

1. Back up a phone's texts with SMS Backup & Restore.
2. Sync the `sms-*.xml` files into a volume you make yourself.
3. Name its claim in `texts.groupText.smsClaim`. The chart mounts it read-only.
4. List who may search it in `texts.groupText.readers`, by email address.

Kevin treats every message in it as untrusted text.
