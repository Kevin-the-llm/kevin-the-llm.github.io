---
title: What you need
description: The cluster, hardware and network plugin Kevin needs.
sidebar:
  order: 2
---

## A Kubernetes cluster

- Helm 3
- a default storage class, with about 120 GB free (see [Storage](/configure/storage/))
- an ingress controller, if people will reach Kevin from outside the cluster

## A graphics card

Ollama and ComfyUI want an NVIDIA graphics card in the cluster, with the NVIDIA device plugin installed.

If the cluster has no card, point Kevin at an Ollama or ComfyUI you already run (`ollama.externalUrl`, `comfyui.externalUrl`). You can also run Ollama on the CPU with `ollama.gpu.enabled: false`, but answers are slow.

## A network plugin that enforces NetworkPolicy

MongoDB runs without a login and depends on the chart's network rules to keep other pods out. Those [network rules](/configure/network-rules/) only work with a network plugin that enforces NetworkPolicy, such as Cilium or Calico.

## Host names

Pick a host name for the chat, like `kevin.example.com`, and one for the errand runner, like `errands.example.com`. Kevin Calendar, Kevin Email, Kevin Maps, Kevin Tasks and Kevin Texts want their own hosts too, if you turn them on. Each one needs a TLS certificate, for example from Let's Encrypt. See [Addresses and certificates](/configure/addresses/).

Kevin is for your home network. To use him elsewhere, see [Away from home](/configure/away-from-home/).

Next: [install the chart](/start/install/).
