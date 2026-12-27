---
name: studio-capabilities
description: "Find studio capabilities for Colab GPUs, cheap OpenRouter models, Fal media generation, web monitors, Blood proofs and Manaburn primitives. Not for: notebook setup or benchmark design."
metadata:
  category: method
  bucket: tool-and-primitive-pointers
---

# Studio capabilities

## Google Colab CLI & MCP
- Google AI Ultra includes GPU units for QLoRA fine-tuning, vision/audio evals, Blender renders and batch experiments.
- Scripts `colab run --gpu L4 job.py` · Notebooks `colab new -s job --gpu A100 && colab exec -s job -f nb.ipynb`
- MCP `https://colaboratory.googleapis.com/mcp`

## OpenRouter
- Fast, cheap models and image/audio/video generation. Request a per-job POST budget from Overmind’s capability broker.
- System 1 **Decision Models** classify, grade and route on calibrated probabilities. Short calls can finish in under 200 ms with zero output tokens.
- `POST /api/alpha/decisions` with `model`, `state` and `questions` of type `noul`
- `liquid/d1.3-ultra` · `typesafe/jev-1.16` · `google/gemini-decision-2`

## Exa Search & Exa Monitors
- Neural search replaces Context7 in the studio. Monitors flag new frontier releases and competitor changes.
- `POST /search` with `query` · `POST /monitors` with `search`, `trigger` and `webhook` · [Radar watches](../studio-tools/references/radar.md)

## Firecrawl
- Scrape a known URL into clean Markdown or structured fields such as plan names and prices.
- `POST /v2/scrape` with `{"url":"https://example.com","formats":["markdown"]}`

## Fal
- Fast video with audio for ad hooks and explainers. Muse Video 2 list price ~$0.08/s.
- `meta/muse-video-2/text-to-video` with `prompt` · `meta/muse-video-2/image-to-video` for a starting frame

## Marmalade
- Ground design and critique in the owner’s reference packs. Find visual and semantic matches in the live collection.
- `marmalade pack` · `marmalade similar <id> --owner-only --limit 3 --json` · `/api/similar` · `/api/discover`

## Blood · model checking & linear types
- Explore queue and lease state machines for races. The compiler catches leaked or double-consumed linear handles.
- `blood test` runs `verify.spec(...).explore(...)` in v0.0.24 · `verify.explore_dpor` in v0.0.22

## Manaburn primitives
- [Optimistic Action](../optimistic-action/SKILL.md) · `mountOptimisticActions(region)` for 0ms form feedback with rollback.
- [Cloudflare Edge Media](../cf-edge-media/SKILL.md) · `edgeMedia(request, env, authorize)` streams directly from R2.
- Manaburn’s `./canvas-viz.mjs` exports `mountCanvasViz(host, { label, webgl2, fallback })`. WebGL2 is optional. Supply a label and a 2D fallback factory.

## Live Feel & Waterfall Probe
- Real Chrome on HTTPS traces TTFB, request parallelism, cache headers and 304s. Clicks reveal interaction latency and full-page reloads.
- From the [probe repository](../live-feel-probe/references/probe.md), run `node scripts/live-feel-probe.mjs https://deployed-preview/ --selector '#toggle'`. The optional `--selector` targets a safe control for a real click.
