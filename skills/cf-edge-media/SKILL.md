---
name: cf-edge-media
description: "Stream Cloudflare Worker media from R2 and static assets at the edge. Not for: uploads or video encoding."
metadata:
  category: method
  bucket: tool-and-primitive-pointers
---

# Cloudflare edge media

Manaburn’s package export `./cf-edge-media.mjs` maps to `src/primitives/cf-edge-media.mjs` and provides `edgeMedia` and `bearer`.
Use `edgeMedia` to stream authenticated `/media/<sha256>` requests directly from R2. Route static files to Workers Assets so both paths bypass Containers and Durable Object queues.
