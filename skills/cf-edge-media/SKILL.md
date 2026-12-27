---
name: cf-edge-media
description: "Stream Cloudflare Worker media from R2 and static assets at the edge. Not for: uploads or video encoding."
metadata:
  category: method
  bucket: tool-and-primitive-pointers
---

# Cloudflare edge media

Manaburn’s `src/primitives/cf-edge-media.ts` serves authenticated `/media/*` directly from R2. Static files go straight to Workers Assets.
Both paths stream in parallel, bypassing Containers and serialized Durable Object queues.
