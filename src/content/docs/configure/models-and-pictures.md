---
title: Models and pictures
description: Run the chat model with Ollama and pictures with ComfyUI.
sidebar:
  order: 3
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

Without a graphics card, set `ollama.gpu.enabled: false` and expect slow answers.

## ComfyUI

ComfyUI makes pictures, edits pictures people send, and makes short videos. Turn it on with `comfyui.enabled: true`, or set `comfyui.externalUrl` to use one you already run.

The first start installs ComfyUI into its volume. After that, copy these model files into its `models` folders:

| Folder | File |
| --- | --- |
| `diffusion_models` | `flux2-dev-Q4_K_M.gguf` |
| `text_encoders` | `mistral_3_small_flux2_fp4_mixed.safetensors`, `gemma_3_12B_it_fp4_mixed.safetensors` |
| `loras` | `Flux_2-Turbo-LoRA_comfyui.safetensors` |
| `vae` | `flux2-vae.safetensors` |
| `checkpoints` | `ltx-2.3-22b-distilled-fp8.safetensors` |
| `latent_upscale_models` | `ltx-2.3-spatial-upscaler-x2-1.1.safetensors` |

The picture model, FLUX.2 dev, also needs custom nodes in ComfyUI. The [kevin-deploy README](https://github.com/kevin-the-llm/kevin-deploy#pictures-and-videos) names them and says where each file comes from.

FLUX.2 dev fills a 24 GB card. If you run your own ComfyUI, start it with `--reserve-vram 3`, as the chart does, or most of the LoRA fails to load.

To use another picture model, set `comfyui.imageModel`. Copy the whole block from the chart's values, because each key you leave out keeps its FLUX.2 dev value.

Only the people in `owners` can make videos.

If ComfyUI and Ollama share one graphics card, leave `comfyui.sharesGpuWithOllama` on. Ollama's models are unloaded while a picture is made, so both fit.
