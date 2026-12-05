---
proof: walkthrough
---
# The product has one public website

The product has one public website on its own domain, served over HTTPS. Every page loads with no console errors under a strict Content Security Policy: scripts and styles come only from files on the same origin, and nothing runs inline. No page scrolls sideways at 390 or 1440 pixels wide, in light, dark or the system's theme, with motion on or reduced. Every link to another site opens in a new tab and carries `rel="noopener noreferrer"`. The site publishes `llms.txt` and a Markdown twin of its home page, so an agent reads it without a browser.
