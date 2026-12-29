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

You can skip the card in two ways:

- Point Kevin at an Ollama or ComfyUI you already run (`ollama.externalUrl`, `comfyui.externalUrl`).
- Run Ollama on the CPU with `ollama.gpu.enabled: false`. It works, but slowly.

## A network plugin that enforces NetworkPolicy

MongoDB runs without a login and depends on the chart's network rules to keep other pods out. Your network plugin has to enforce NetworkPolicy, or those rules do nothing. Cilium and Calico both do. See [Network rules](/configure/network-rules/).

## Host names

Pick a host name for the chat, like `kevin.example.com`, and one for the errand runner, like `errands.example.com`. Kevin Calendar, Kevin Email, Kevin Tasks and Kevin Texts want their own hosts too, if you turn them on. You need TLS certificates for each one. Let's Encrypt works. See [Addresses and certificates](/configure/addresses/).

Kevin is for your home network. To use him elsewhere, see [Away from home](/configure/away-from-home/).

Next: [install the chart](/start/install/).
