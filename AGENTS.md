# Spellbook

- Keep public contracts stable: `misty`, `misty-check.mjs` and its flags, `.misty-check.allow`, `compose.mjs catalog`, `compose --skills`, `catalog.json`, the `bin/` CLIs and `mistystack@mistystack` plugin/marketplace. The deployed Worker is still `mistystack-site`; keep `stack.mistystep.io` health probes and redirects to `spellbook.mistystep.io`.
- Every `SKILL.md` needs frontmatter `category:`. Regenerate the index with `node scripts/compose.mjs catalog --write`.
- Verify without skips (Playwright, Chrome, `setpriv` and `landmark` on PATH): `./scripts/check doctor && ./scripts/check fast`, then `npm --prefix site run build && npm --prefix site run check`.
