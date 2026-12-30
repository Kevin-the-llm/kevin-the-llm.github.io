---
title: Network rules
description: How the chart keeps Kevin's pods apart, and what to do when a rule gets in the way.
sidebar:
  order: 8
---

The chart closes Kevin's pods to each other with NetworkPolicy (`networkPolicies.enabled`, on by default). The rules only work if your network plugin enforces NetworkPolicy.

## Inbound

Each part accepts calls only from the parts that need it. A pod in the release with no rule of its own accepts nothing (`networkPolicies.defaultDeny`).

## Outbound

With `networkPolicies.egress` on, the database, memories, group text and Kiwix can't reach anything. Kevin Email, Kevin Calendar, Kevin Tasks, link previews and web search can reach the internet, but no address in your home network. In the cluster they reach only the Kevin parts they need.

Kevin Maps sees where people go, so the parts that see a trip can't reach the internet. Only two parts can: the monthly build, which downloads the map, and the one that downloads road news for the whole state. Neither sees a trip.

The inbox reaches only Kevin's own parts, as long as the chart runs Ollama. With an Ollama of your own (`ollama.externalUrl`), the inbox has no outbound rule.

The outbound rules name address ranges, and clusters differ in how they apply them. If mail, link previews or web search stop working, or your mail server is on your home network, set `networkPolicies.egress: false`.

## Metrics

Kevin Email, Kevin Calendar and Kevin Tasks have a metrics port, 9100, without a login. It is closed unless you name who may read it in `networkPolicies.metricsFrom`, for example your Prometheus namespace.
