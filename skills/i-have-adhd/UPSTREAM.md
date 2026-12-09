# Upstream: `i-have-adhd`

Vendored unchanged from [ayghri/i-have-adhd@`e32d020`](https://github.com/ayghri/i-have-adhd/tree/e32d02007cdb317887b52327ea66da0cc9c7a319/skills/i-have-adhd) under the MIT licence in [LICENSE](LICENSE), Copyright (c) 2026 Ayoub Ghriss. `LICENSE` is the upstream repository-root `LICENSE`, byte for byte. Misty Step does not modify these bytes and the upstream author does not endorse Spellbook; the source map and notice are in `ATTRIBUTION.md` at the repository root.

- Repository: <https://github.com/ayghri/i-have-adhd>
- Pinned commit: `e32d02007cdb317887b52327ea66da0cc9c7a319`
- Source path: `skills/i-have-adhd/SKILL.md` (last changed upstream in `5a9244e0c9e69d966243a6104d4c69ac736c9396`)
- Upstream licence: `LICENSE` (MIT), SHA-256 `8acbb618089b738404f76ac60fca1aaa995d9a87995eddf95f0b777acd7f7d2c`

| File | SHA-256 |
| --- | --- |
| `SKILL.md` | `88955c019bbb1419ff4b49dbb1f80a867467de6233d7865af2e06a7d7b76c7d3` |

Only the markdown skill ships. Upstream's per-harness adapters (`skills/i-have-adhd/agents/*`, always-on hooks, plugin manifests, the TypeScript and OpenCode extensions, eval scripts and tests) are not vendored: the skill is opt-in through `/i-have-adhd` (`disable-model-invocation: true`) and needs no executable. `scripts/vendored-skills.test.ts` fails if any listed file drifts from its hash. To update, re-copy `SKILL.md` from a newer upstream commit, then refresh the pin and hashes here and in `ATTRIBUTION.md` in the same change.
