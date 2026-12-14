---
title: Network rules
description: How the chart keeps Kevin's pods apart, and what to do when a rule gets in the way.
sidebar:
  order: 5
---

The chart closes Kevin's pods to each other with NetworkPolicy (`networkPolicies.enabled`, on by default). Your network plugin has to enforce NetworkPolicy for this to do anything.

## Inbound

Each part accepts calls only from the parts that need it. A pod in the release with no rule of its own accepts nothing (`networkPolicies.defaultDeny`).

Kevin Email's metrics port (9100) stays closed unless you say who may scrape it:

```yaml
networkPolicies:
  metricsFrom:
    - namespaceSelector:
        matchLabels:
          kubernetes.io/metadata.name: monitoring
```

## Outbound

With `networkPolicies.egress` on, the database, memories, group text and Kiwix can't reach anything. Mail, link previews and web search can reach the internet, but no address in your home network or your cluster.

The outbound rules name address ranges, and clusters differ in how they apply them. If mail, link previews or web search stop working, or your mail server is on your home network, set `networkPolicies.egress: false`.
