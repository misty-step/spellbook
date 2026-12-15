# A faster first load

What can wait until after the person sees what they came for? Compare production builds on the same device, network and route with a cold cache. Repeat runs to see the noise. Check the next interaction too.

## Measure the initial JavaScript bundle

Record compressed JavaScript bytes by route and the element and time reported for Largest Contentful Paint (LCP). Follow the requests and main-thread work that delayed it. Inspect the largest imports. Remove unused code or defer a feature until it's wanted. If that makes the first click slow, test fetching on intent such as focus or hover. Try touch without hover.

## Which font bytes buy a visible difference?

Measure actual transfers per file and page. Check the faces, weights, variable axes, glyphs and typographic features used across languages and dynamic content. Where the licence permits, try a smaller subset. For a multilingual site, test a small core subset with additional ranges loaded via `unicode-range`. Preload only what earns the early request.

Hold fallbacks and display policy steady. Compare screenshots pixel by pixel, including accents, currency and names outside the sample. Investigate changed line breaks or missing glyphs. Report bytes and paint time before and after alongside any visual or interaction cost.
