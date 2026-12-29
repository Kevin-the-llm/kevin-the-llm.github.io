---
title: Security model
description: What Kevin protects, how, and how to report a problem.
sidebar:
  order: 1
---

## What stays on your hardware

The chat model runs in Ollama on your cluster. Chats, memories and errands are stored in your cluster's volumes. Kevin doesn't call a cloud AI. Things leave your network only when you turn on a part that needs the internet, like web search, link previews or Kevin Email.

## Who is asking

Every tool call carries the signed-in person's email address and a shared secret, set by the chat server. The model never sets them, so it can't act as someone else or call a tool without the chat server.

A person is known by the whole email address of their chat account. Make accounts yourself, or check the address of everyone who signs up.

## Text from strangers

Texts and web pages hold words that other people wrote, and those words might try to give Kevin orders. The Kevin apps send texts and mail only to a prompt that has no tools, and mark them as data. What Kevin reads for his memory is also read without tools.

A web page could tell Kevin to put private facts in an address and open it, so he opens only pages that his search found or, with LibreChat, that a person linked. The words of a search still go to the search engines.

## The network

The chart's NetworkPolicy rules let each pod accept calls only from the parts that need it. With `networkPolicies.egress` on, they also keep the database, memories, group text and Kiwix from reaching anything. See [Network rules](/configure/network-rules/).

## Builds

Images, the chart and APKs are built in public CI with signed build provenance. See [Verify releases](/reference/verify-releases/).

## Report a problem

Report a security problem privately, with GitHub's private vulnerability reporting on the repository it affects. Please don't open a public issue for it. The steps are in [SECURITY.md](https://github.com/kevin-the-llm/.github/blob/main/SECURITY.md).
