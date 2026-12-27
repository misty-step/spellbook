# Spellbook

- Keep public contracts stable: `misty`, `compose.mjs catalog`, `compose --skills`, `catalog.json`, the `bin/` CLIs and `mistystack@mistystack` plugin/marketplace. The deployed Worker is still `mistystack-site`; keep `stack.mistystep.io` health probes and redirects to `spellbook.mistystep.io`.
- Every `SKILL.md` needs frontmatter `category:` and `metadata.bucket`. Regenerate the index with `node scripts/compose.mjs catalog --write`.
- Verify without skips, on a Boat box made for the job (Playwright, Chrome, `setpriv` and `landmark` on PATH): `./scripts/check doctor && ./scripts/check fast`, then `npm --prefix site run build && npm --prefix site run check`.
