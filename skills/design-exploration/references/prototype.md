# Exploratory Playgrounds

[Studio](../scripts/studio.mjs) takes JSON on stdin. `goal` names the first-use task and response shape. `data` is the live JSON path on the gallery host. Each of six `directions` has its own fresh Boat sandbox and private design brief.

```json
{
  "goal": "Choose a departure from an array of {route, time, seats}.",
  "data": "/api/trips",
  "directions": [
    { "boat": "bx_f7k2q9hd", "anchor": "Technical Instrument · signal dial", "material": "brushed aluminum", "type": "Inter Tight + IBM Plex Mono", "layout": "radial timetable" }
  ]
}
```

The example shows one entry. The runner prints the finished directory. Serve it alongside the live API at a durable HTTPS URL that allows frames. Each direction has a direct link and keeps its place when switching.

For [Overmind staging](../SKILL.md#stitch), the generated `index.html` creates iframes that `frame-src 'none'` blocks. Switch inline views in one document or link directly to separately staged directions. Replace each build’s `parent.loadData()` call with a data source it can use on its own. Open all six directions from the staged overview to verify them.

Show both desktop and mobile layouts even on a phone. For marks, compare light and dark lockups, 16px and 32px favicons and native in-app placements.
