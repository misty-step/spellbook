---
name: sci-fi-capabilities
description: "Find Colab GPU notebooks, cheap OpenRouter Decision Models, Exa Monitors, Firecrawl, Fal media, Marmalade and Blood proofs. Manaburn primitives for optimistic form rollback, Cloudflare R2 and WebGL2. Live Feel waterfall for HTTPS TTFB. System 1 probabilities for spam screening, screenshots and rule audits. Not for: architecture comparisons or offline benchmarks."
metadata:
  category: method
  bucket: tool-and-primitive-pointers
  usage_pruning: never
---

# Sci-fi capabilities

## Compute and models

- **Google Colab CLI & MCP** · Google AI Ultra includes GPU units for fine-tuning, evals and renders.
  - CLI · `uv tool install google-colab-cli` → `colab run --gpu L4 job.py` or `colab run --gpu A100 job.py`
  - Notebook · `colab new -s job --gpu L4` → `colab exec -s job -f notebook.ipynb` → `colab stop -s job`
  - MCP · `https://colaboratory.googleapis.com/mcp`
- **OpenRouter** · Overmind provisions per-job POST budgets for cheap multimodal models and image, audio or video generation.
- **System 1 Decision Models** · [Yes/no probabilities](references/api.md) for routing and [rule audits](references/rule-audit.md) via `POST /api/alpha/decisions`.
  `liquid/d1.3-ultra` · `typesafe/jev-1.16` · `google/gemini-decision-2`

## Sources and media

- **Exa Search** · Semantic search (`POST /search`) replaces retired Context7. **Exa Monitors** (`POST /monitors`) power recurring [Radar watches](references/radar.md).
- **Firecrawl** · A known URL becomes Markdown or structured fields via `POST /v2/scrape`.
- **Fal** · Fast video with audio from text or a still. Muse Video 2 (~$0.08/s) · `meta/muse-video-2/text-to-video` or `meta/muse-video-2/image-to-video`.
- **Marmalade** · `marmalade pack` builds reference packs from the owner’s taste. `marmalade similar <id> --owner-only --limit 3 --json` finds visual and semantic matches live.

## Runtime and verification

- **[Blood verify](https://github.com/anomalyco/blood/tree/dev/pkg/verify)** · The model checker explores queue races with `verify.spec(...).explore(...)` under `blood test`. Linear resource types catch leaks and double consumption at compile time.
- **Manaburn** · Runtime primitives in `src/primitives/`
  - **Optimistic Action** · `mountOptimisticActions(region)` from `./optimistic-action.mjs` gives forms 0ms feedback with rollback and zero reloads.
  - **Cloudflare Edge Media** · `edgeMedia(request, env, authorize)` from `./cf-edge-media.mjs` streams authenticated media directly from R2.
  - **Canvas** · [Named export](references/probe.md#manaburn-canvas) `mountCanvasViz(host, { label, webgl2, fallback })` from `./canvas-viz.mjs` requires a label and a 2D fallback factory. WebGL2 is optional.
- **Live Feel & Waterfall Probe** · Chrome traces TTFB, cache headers, parallel requests, click latency, reloads and scroll jumps.
  - From the [probe repository](references/probe.md) · `node scripts/live-feel-probe.mjs https://deployed-preview/ --selector '#toggle'`
  - Optional `--selector` for a real click on a safe control.
