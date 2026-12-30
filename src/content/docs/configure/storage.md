---
title: Storage
description: How much disk space each part asks for, and how to change it.
sidebar:
  order: 7
---

Each part that keeps data gets a volume of its own. The standard install asks for about 120 GB, most of it for the chat models. With every part on, it is about 450 GB.

| Part | Value | Default |
| --- | --- | --- |
| Ollama's models | `ollama.storage` | 100Gi |
| ComfyUI and its models | `comfyui.storage` | 150Gi |
| Offline Wikipedia | `kiwix.storage` | 150Gi |
| LibreChat's accounts and chats | `mongodb.storage` | 10Gi |
| Files and pictures in LibreChat | `librechat.storage` | 5Gi |
| Open WebUI | `openWebui.storage` | 5Gi |
| Kevin Email | `mail.storage` | 20Gi |
| Kevin Calendar | `calendar.storage` | 5Gi |
| Kevin Maps, the map | `maps.storage` | 100Gi |
| Kevin Maps, saved places | `maps.placesStorage` | 1Gi |
| Kevin Tasks | `tasks.storage` | 2Gi |
| Memories | `memory.storage` | 2Gi |
| Kevin Texts' relay | `texts.relayStorage` | 2Gi |
| Errand runner | `errandRunner.storage` | 1Gi |
| Inbox | `inbox.storage` | 1Gi |
| Push messages | `ntfy.storage` | 1Gi |
| Group text search | `texts.groupText.storage` | 1Gi |

If you use an Ollama or ComfyUI that you already run, the chart makes no volume for it.

## Choose the disk

`storageClass` sets the storage class of every volume. Leave it empty for the cluster's default. The databases need a disk that is attached to the node or a block device, because a network share such as NFS can damage them.

Choose before you install. Kubernetes can't change the class of a volume that exists, so an upgrade with another `storageClass` fails. To move, [make a backup](/configure/backup/), uninstall, install with the new class and restore.

## Change a size

Raise the number in your values and upgrade. This works if your storage class allows volumes to grow (`allowVolumeExpansion`). A volume can't shrink.

## Try Kevin without keeping anything

`throwawayStorage: true` gives every part an empty folder that is deleted with its pod. Use it only for a test cluster. On an install that holds data, an upgrade with this setting deletes the volumes.
