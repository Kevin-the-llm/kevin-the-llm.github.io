---
title: Models and pictures
description: Run the chat model with Ollama and pictures with ComfyUI.
sidebar:
  order: 2
---

## Ollama

The chart runs Ollama by default (`ollama.enabled: true`). Pull the model named in `chat.model` once after installing:

```sh
kubectl -n kevin exec deploy/kevin-ollama -- ollama pull gemma4:26b
```

To use an Ollama you already run, turn the chart's off and point Kevin at yours:

```yaml
ollama:
  enabled: false
  externalUrl: http://ollama.example:11434
```

Without a graphics card, set `ollama.gpu.enabled: false`. Answers will be slow.

## ComfyUI

ComfyUI makes pictures, edits pictures people send, and makes short videos. Turn it on with `comfyui.enabled: true`, or set `comfyui.externalUrl` to use one you already run.

The first start installs ComfyUI into its volume. After that, copy these model files into its `models` folders:

| Folder | File |
| --- | --- |
| `diffusion_models` | `flux-2-klein-9b.safetensors` |
| `text_encoders` | `qwen_3_8b.safetensors`, `gemma_3_12B_it_fp4_mixed.safetensors` |
| `vae` | `flux2-vae.safetensors` |
| `checkpoints` | `ltx-2.3-22b-distilled-fp8.safetensors` |
| `latent_upscale_models` | `ltx-2.3-spatial-upscaler-x2-1.1.safetensors` |

If ComfyUI and Ollama share one graphics card, leave `comfyui.sharesGpuWithOllama` on. Ollama's models are unloaded while a picture is made, so both fit.
