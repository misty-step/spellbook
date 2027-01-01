# Attribution

Spellbook (formerly Mistystack) vendors and adapts the material listed below. Misty Step owns the method, and upstream authors do not endorse this plugin. Reference-only reading is listed in [docs/exemplars.md](docs/exemplars.md).

Misty-authored skills keep a short source identity and pointer in `metadata.source`; [Skill provenance](#skill-provenance) owns their complete directory-level source records. Original source files may include their own frontmatter. Retain contributing upstreams, required copyright and licence notices and identify modifications; moving a file does not remove attribution.

pstack is no longer vendored ([ADR 0026](docs/decisions/0026-one-page-method.md)). From 2026-11-02 to 2026-11-10 mistystack installed the pstack tree at `cursor/plugins@c742dd61706fbacc1b95f1a20b7b988cf096ce6c/pstack`; Git history holds those bytes and their lock. The current method page, its principles and several task skills were shaped by pstack's structure and ideas and restate some of them in our own words, so the MIT notice below is retained.

## Lineage credits

[Philosophy & Lineage](docs/philosophy.md) restates these ideas in portable voice; credit for them belongs here.

| Idea | Credit |
| --- | --- |
| Runtime context maps and single-variable harness comparisons | Microsoft AgentOpt and FreeHand methodologies |
| Information hiding (*On the Criteria To Be Used in Decomposing Systems into Modules*, 1972) | David Parnas |
| Deep modules (*A Philosophy of Software Design*) | John Ousterhout |
| Evidence before confidence (`pstack`) | Lauren Tan |
| [Statechart-first verification](skills/statechart-formal/SKILL.md) | [Lauren Tan (@poteto), pstack](https://x.com/poteto/status/2115880102601101414) |
| [Factory loops](skills/factory-self-improve/SKILL.md) | Kent C. Dodds (complaints), [Ben Holmes, Warp](https://x.com/BHolmesDev/status/2133925534094491979) (trace replay), [@PatrickToulme](https://x.com/PatrickToulme/status/2137622937284833301) (harness rot) |
| [Code-generated explainers](skills/explainer-video/SKILL.md) | Misty Step, Manaburn instrument register and the blind selection of Video 3 (jade-comet). Original animation; reference media omitted. |
| Spend inference once | Kent C. Dodds |
| Fast-loop shipping | Zach Lloyd |
| Good taste in data structures and control flow | Linus Torvalds and John Carmack |
| Present-tense product intent | Nate Berkopec |
| *The Bitter Lesson* | Richard Sutton |
| Depth over breadth (`#depth`) | Felix Rieseberg |
| Subtract and inline (PufferLib `SKILL_ISSUES.md`) | Joseph Suarez |
| Show, don't tell (`present`: reader-first medium, five-beat catch-up) | Putri Karunia |
| Deep modules as counter-pressure (`reflect` entropy audit) | John Ousterhout, *A Philosophy of Software Design* |
| Measures that become targets stop measuring (`docs/verification-philosophy.md`) | Charles Goodhart |
| UI Design Vocabulary taxonomy (`skills/design/references/vocabulary.md`), restated in our words | Chris Ashby (`@chris_bgp`) |
| [Semantic spacing](skills/design/references/polish.md) and nested surfaces, [thumbnail and skin-swap critiques](skills/design/references/anti-slop.md) | Michael Barsky (Rogo) and [Tone UI](https://tonenote.chendahuang.com/packs/tone/SKILL.md), adapted |
| Goal-oriented subagent briefs (`prompting-models`: Goal, Finish Line, Unique Context; constraint scope/reason/exception; delete stale cautions) | Josh (`@jjpcodes`) |
| Non-overlapping UI craft behaviors (URL-synced tabs/filters, zero font-weight shift on active/selected states, full-row click cue, single focal element per viewport) | `@gwevans6` |
| [UI Unslop](skills/design/SKILL.md#ui-unslop) geometry, interactions, surfaces and copy | `@jaimintf`, `@gkurttech`, Pablo / Serval and `@batukrskl` |

## Original prompts and sources

Historical credits include retired prompts; see catalog.json for what ships.

- The [framing experiment](skills/eval-engineering/references/harness-experiments.md) tests a short excerpt from Matt Shumer’s ambition prompt, “Be as ambitious as John Carmack.” The collaboration audit adapts Varun Srinivasan’s idea in our own words.

- The contributor supplied the master prompt, simplification and 100 commandments. We retained the wording, including the screenshot transcription.
- [Jakub Krehel](https://x.com/jakubkrehel) wrote the cleanup prompt. [Eric Zakariasson](https://x.com/ericzakariasson) wrote Commercial kitchen. We separated the supplied prompt text from the surrounding posts and formatted headings and lists.
- The [AI for UI index](skills/design/references/ai-for-ui.md) links to all 16 entries in [Emil Kowalski’s collection](https://aiforui.dev/prompts) as of 14 December 2026. The publisher hosts the text, credits and source links.
- [Samim’s Unhobble the Agents](https://samim.io/p/2026-12-10-unhobble-the-agents/) informed the focus on ambitious outcomes, agent discretion and rapid experiments.
- Socratic Tutor and i-have-adhd matched the original upstream hashes below before retirement.

## Source map

| Upstream revision | Material adapted here | Licence |
| --- | --- | --- |
| [ibelick/skills](https://github.com/ibelick/skills/tree/main/skills/extract-taste) | Inspired the visual-reference-to-canvas workflow in `design-extract`. Spellbook implements its own measurement tool, viewer and pixel-audit workflow. | MIT, Ibelick |
| [janestreet/agent_skills@45a7e47ad18b692e0df94df5619bc38b482f3d51](https://github.com/janestreet/agent_skills/tree/45a7e47ad18b692e0df94df5619bc38b482f3d51/socratic-tutor) | Original in `skills/socratic-tutor/references/original.md`. Spellbook wrote the current entry point. The upstream root `LICENSE.md` ships byte for byte as skills/socratic-tutor/LICENSE. Pin and original file hash: [Upstream pins](#upstream-pins). | MIT, Jane Street Group, LLC |
| [ayghri/i-have-adhd@e32d02007cdb317887b52327ea66da0cc9c7a319](https://github.com/ayghri/i-have-adhd/tree/e32d02007cdb317887b52327ea66da0cc9c7a319/skills/i-have-adhd) | Original in `skills/i-have-adhd/references/original.md`. Spellbook wrote the current entry point. The upstream root `LICENSE` ships byte for byte as skills/i-have-adhd/LICENSE. Upstream hooks, extensions and harness adapters are not bundled. | MIT, Ayoub Ghriss |
| [OpenAI’s GPT-6.3 guide](https://developers.openai.com/api/docs/guides/latest-model?site_locale=en) | Test removing broad instructions while retaining product requirements. | Guidance only |
| [Gemini frontend design](https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md) and [Emil Kowalski’s skills](https://github.com/emilkowalski/skills/tree/main/skills) | The design rewrite draws on subject-specific art direction, attention throughout a visit, interruption testing and working alternatives. The older integrations below record provenance. | Independent synthesis |
| [google-gemini/demolab@482f4ef68d6faf4daca4443aca7a63d073f8f21d](https://github.com/google-gemini/demolab) | `gemini-frontend-design`, with Misty Step brand and image-spend guidance, formerly adapted in [skills/design/references/interaction-craft.md](skills/design/references/interaction-craft.md) (2026-12-11). The Apache-2.0 licence ships in [skills/design/LICENSE](skills/design/LICENSE). | Apache-2.0, Google Gemini |
| [vtrivedy/skills at `0bfbf8c`](https://github.com/vtrivedy/skills/blob/0bfbf8cbc5f4f3d91c00c9a6d037879c20c8265b/skills/research-depth/SKILL.md) | The single-vector frontier research method in `research-depth`, credited to `@Vtrivedy10` and restated with a technical evidence chain and architectural decision format. | Reference only. No licence was published at the pinned revision. |
| [pstack at `c742dd6`](https://github.com/cursor/plugins/tree/c742dd61706fbacc1b95f1a20b7b988cf096ce6c/pstack) | Not installed. Its mode, principles and playbooks informed `misty`, `skills/misty/principles.md`, agent-design, setup, verification, design, ship-loop, research and test-audit. | MIT, Lauren Tan |
| [mattpocock/skills@59db609eb1e18aaf59b63284d0e52255aff0c63c](https://github.com/mattpocock/skills/tree/59db609eb1e18aaf59b63284d0e52255aff0c63c) | Shaping, research, domain-language and agent-writing methods from `grill-me`, `grilling`, `grill-with-docs`, `to-spec`, `to-tickets`, `domain-modeling`, `writing-for-agents`, `research` and `pr`. | MIT, Matt Pocock |
| [mattpocock/skills, revision and files in the Pocock lock](https://github.com/misty-step/spellbook/blob/e45695541349df3d061bb6812fd14bb10374a8f8/vendor/pocock.lock.json) | `grilling`, `grill-me`, `grill-with-docs`, `domain-modeling`, `to-questionnaire` and `retro`, vendored unchanged and routed by `misty` ([ADR 0024](docs/decisions/0024-pocock-shaping-skills.md), narrowed by [ADR 0028](docs/decisions/0028-spec-drives-the-application.md)). | MIT, Matt Pocock |
| [warpdotdev/common-skills, revision and files in the Warp lock](https://github.com/misty-step/spellbook/blob/e45695541349df3d061bb6812fd14bb10374a8f8/vendor/warp.lock.json) | `merge-risk` and `resolve-merge-conflicts`, including its conflict extractor, vendored unchanged; Misty and ship-loop route their use, and the names adapter resolves installed script paths ([ADR 0024 extension](docs/decisions/0024-pocock-shaping-skills.md#extension-multiple-unchanged-upstreams)). | MIT, Denver Technologies, Inc. |
| [humanlayer/skills@653b6411c1f70c275a18e37673b042ff99f67ceb](https://github.com/humanlayer/skills/tree/653b6411c1f70c275a18e37673b042ff99f67ceb/plugins/show-me/skills/show-me) | Historical smallest-useful-visual guidance in the retired Misty publications procedure. Its notice remains for prior adaptations. | MIT, HumanLayer |
| [emilkowalski/skills@2d228630ba1446365f614a108cb8252f1feda202](https://github.com/emilkowalski/skills/tree/2d228630ba1446365f614a108cb8252f1feda202) | `emil-design-eng`, animation vocabulary, animation performance, animate and motion-review methods rewritten in `skills/design/`. | MIT, Emil Kowalski |
| [pbakaus/impeccable@5adaee704634e9031ec8943721c4ffa1a3c22221](https://github.com/pbakaus/impeccable/tree/5adaee704634e9031ec8943721c4ffa1a3c22221) | Critique, polish and audit references rewritten in `skills/design/`; modified by Misty Step for its review contract and reduced scope. No upstream executable is bundled. | Apache-2.0, Paul Bakaus |
| [emilkowalski/skills@64eb3deb9a5fbfa041faf783e0bc3fd635872e9c](https://github.com/emilkowalski/skills/tree/64eb3deb9a5fbfa041faf783e0bc3fd635872e9c) | Interaction design-engineering ideas from `emil-design-eng`, `animate`, `review-animations` (`STANDARDS.md`) and `gestures` — animate-or-not by frequency, sub-300ms durations, strong ease-out and never ease-in for UI, no `scale(0)`, origin-aware popovers, press feedback, interruptible transitions and velocity-based gestures — adapted as design guidance (2026-11-28). No upstream text or code copied. | MIT, Emil Kowalski |
| [emilkowalski/skills@fba220cc17cf5699e925e6b7eac006c36eed0d00](https://github.com/emilkowalski/skills/tree/fba220cc17cf5699e925e6b7eac006c36eed0d00) | `emil-design-eng`, `animate` (+`RECIPES.md`), `interrupt-ui`, `animation-performance`, `review-animations` (+`STANDARDS.md`), `find-animation-opportunities`, `remove-animations`, `improve-animations` (+`AUDIT.md`, `PLAN-TEMPLATE.md`) and `prototype` (+`PICKER.md`), vendored 2026-12-03 to 2026-12-09 and consolidated on 2026-12-11 into [skills/design/references/](skills/design/references/) (`interaction-craft.md`, `motion.md`, `motion-audit.md`) and [skills/design-exploration/references/prototype.md](skills/design-exploration/references/prototype.md). Modifications: frontmatter and the per-skill *Initial Response* boilerplate removed, headings demoted one level, sibling-skill references rewritten to point at the merged files; `prototype` keeps its earlier Quintessence adaptation. The MIT notice ships in [skills/design/LICENSE](skills/design/LICENSE) and [skills/design-exploration/LICENSE](skills/design-exploration/LICENSE). Pins and original file hashes: [Upstream pins](#upstream-pins). | MIT, Emil Kowalski |
| [pbakaus/impeccable@2fc5e1459efbbf06d92c7306517c286bf12490cf](https://github.com/pbakaus/impeccable/tree/2fc5e1459efbbf06d92c7306517c286bf12490cf) | Craft-floor heuristics from `reference/craft-floor.md` (one-sided accent bars, nested cards, gradient text, hard offset shadows, zero-offset glows, eyebrow labels, glyphs as icons, undesigned browser surfaces) and surface modes from `SKILL.md`, adapted as design guidance (2026-11-28). No upstream text or executable copied. | Apache-2.0, Paul Bakaus |
| [Leonxlnx/taste-skill@952435f63acece7d2fcb4b4d3c1786c1c43603e0](https://github.com/Leonxlnx/taste-skill/tree/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill) | Brief inference before any page (what is sold, who uses it, the one main action, the real material), real assets and icons over drawn lookalikes, and rendered-page verification at fixed viewports, restated in `skills/design/SKILL.md` (2026-11-28). No upstream text, assets or scripts copied. | MIT, Leonxlnx |
| [vercel-labs/agent-skills@5a37a6329fbad3666c3207392a6a7c0110e92efb](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/web-design-guidelines) (snapshot of [vercel-labs/web-interface-guidelines@434b7f9](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/command.md)) | Accessibility, focus-visible, form, layout-shift, animation and content-handling guidelines, restated in the complete-states section of `skills/design/SKILL.md` and encoded as the `focus-outline`, `img-size`, `transition-all` and `reduced-motion` checks (2026-11-28). No upstream text copied. | MIT (web-interface-guidelines), Vercel |
| [gmchande/explorable-skills@0d677335f2241c95b243d4dcbf4508c8c087fde9](https://github.com/gmchande/explorable-skills/tree/0d677335f2241c95b243d4dcbf4508c8c087fde9) | The primitive selection test and Zinsser cut behind `library/explorable-visuals`, rewritten by Misty Step. | MIT, Gaurav Chande |
| [cursor/plugins, pstack](https://github.com/cursor/plugins/tree/main/pstack) and [Lauren Tan’s list of factory techniques](https://x.com/poteto/status/2130046873268334977) | Ideas behind `library/factory-craft` and `library/state-machine-verification`: corrections move into code, hands before agents, invariants over example paths. No text copied. | Ideas only |
| John Ousterhout, *A Philosophy of Software Design* | Deep modules, defining errors out of existence and designing it twice, in `library/strategic-simplicity`. No text copied. | Ideas only |
| [Diátaxis](https://diataxis.fr/), Daniele Procida | The four kinds of documentation in `library/technical-writing-diataxis`. No text copied. | Ideas only |
| Emil Kowalski, Rauno Freiberg and [Arc UI’s press rule](https://x.com/eliakuratli/status/2134979003333407104) | Frequency, origin, interruption and press feedback in `library/functional-motion`. No text copied. | Ideas only |
| [Kit Langton](https://x.com/kitlangton/status/2128243598760284608), [a storyboard-first method for generated fights](https://x.com/dogukanbuilds/status/2133698606393671840) and [Alex Albert’s viewer prompt](https://x.com/alexalbert__/status/2136114693060313461) | Idea before polish, storyboard sheets and one-viewing scripts in `library/video-production`. No text copied. | Ideas only |
| [A persona-study skill](https://x.com/justalexoki/status/2137954436827791531) | Fresh users with no product knowledge, in `library/simulacra-walkthrough`. No text copied. | Ideas only |
| [cloudflare/security-audit-skill@c1c8a8c1471069fb0e188eeaff69b8e8db6564a8](https://github.com/cloudflare/security-audit-skill/tree/c1c8a8c1471069fb0e188eeaff69b8e8db6564a8) | Focused finding review and `skills/security-audit/references/safety.md`, adapted by Misty Step; local licence retained. The full-audit workflow, companions, schema and validators are read from upstream at this pin only when a full audit is explicitly commissioned; they are not bundled. | MIT, Cloudflare, Inc. |
| [openclaw/openclaw@80930af448ebabc84174146b56bc106d37fab3b4](https://github.com/openclaw/openclaw/tree/80930af448ebabc84174146b56bc106d37fab3b4/.agents/skills/test-audit) | `skills/test-audit`, previously adapted by Misty Step; local licence retained. | MIT, OpenClaw Foundation |
| Prior Misty Step foundations work | Constitution and way of working in core, principles, method skills and Foundation. The canonical checklist was copied from the live production `index.md`, with stable anchors and the approved vocabulary sentence added. | MIT, Misty Step |
| [misty-step/omp-config@1c6c749e70dfe11975a8622b2d5fd45104ba74e1](https://github.com/misty-step/omp-config/tree/1c6c749e70dfe11975a8622b2d5fd45104ba74e1) and [misty-step/mistystack@0ccc1a308cdeefa29e991d3b7c1dbab016cfea03](https://github.com/misty-step/mistystack/tree/0ccc1a308cdeefa29e991d3b7c1dbab016cfea03) | Misty Step's existing foundation reasoning, method skills, evidence and shipping procedures, moved or rewritten into this plugin. | Misty Step material; this repository's licence governs its contributions. |
| Prior private remote-execution guidance | Source of Boat placement, credential and cleanup safety, rewritten for one snapshot-backed worker per slice under the 2026-11-03 owner directive. | Misty Step material; this repository's licence governs its contributions. |
| Installed Misty Step `evidence-packet/SKILL.md`, SHA-256 `08fb52a436fbc663c59648b9b07b87a9c3d3f782c5fd7f55a5568be886f78923` | Evidence method folded into `skills/verification`; this local source is not attributed to a repository revision that does not contain it. | Misty Step material; no third-party notice. |

Kody is FSL-1.1 reference material only: no Kody text or implementation is copied. Taste, Hallmark, TypeSafe, and the linked essays are references, not bundled upstream material.

## Upstream pins

Recorded when the separate vendored skill directories and their `UPSTREAM.md` files were retired (2026-12-11). Hashes are of the files as shipped before consolidation; git history at `dbed86f` holds those bytes.

| Upstream skill | Pinned commit | File | SHA-256 |
| --- | --- | --- | --- |
| emilkowalski/skills `animate` | `fba220c` | `SKILL.md` | `4ce49ea635ec175b45552bae070ea07b2d6aa5367047994250c1c095b71c8585` |
| emilkowalski/skills `animate` | `fba220c` | `RECIPES.md` | `129cddcba35dedacd307ef2de7f2c71e6d23efd9c1756dde44168241207581f9` |
| emilkowalski/skills `animation-performance` | `fba220c` | `SKILL.md` | `6481e7a611b54c0d1d229ac3ac516c05648e63aa79de88c0a1bdc5ae2666ab80` |
| emilkowalski/skills `emil-design-eng` | `fba220c` | `SKILL.md` | `cdbfe467e6c9a4940c3a19e795cecf1ba659378d7412e06c245c6ae49da47da6` |
| emilkowalski/skills `find-animation-opportunities` | `fba220c` | `SKILL.md` | `331479e0d867f90d637ef3ef1bdbbd38498d144ab493442afdfbc138abc751b4` |
| emilkowalski/skills `improve-animations` | `fba220c` | `SKILL.md` | `632be90e04261192112571b05abd5708fbb846808a4a7780717ee206daa6c6f6` |
| emilkowalski/skills `improve-animations` | `fba220c` | `AUDIT.md` | `90312d201cd8ce7dc8add4147570cd47cdb6c901e9980951d9f7b4851b738524` |
| emilkowalski/skills `improve-animations` | `fba220c` | `PLAN-TEMPLATE.md` | `e25250c49937e183cca5bc42a057d9f5407a0cacd30d0aad1a4b6d59d7b2a844` |
| emilkowalski/skills `interrupt-ui` | `fba220c` | `SKILL.md` | `bc11d2c366eb7256e2597bce7fdc51a32a06fea3656e68a5c42a28169a833a04` |
| emilkowalski/skills `prototype` (adapted) | `fba220c` | `SKILL.md` | `b50a82ad96aa4b0317d3bfaac277550dcbb6252f87cd989dbfbd65059a55e9c0` |
| emilkowalski/skills `prototype` | `fba220c` | `PICKER.md` | `6c1d7a8d1f34dbc83a2e2068cd49f42107f1d02fb4e80369bb4e978d1e026b8d` |
| emilkowalski/skills `remove-animations` | `fba220c` | `SKILL.md` | `228d98a3d05637f2ff8fc2d1c2bd88c14783c8c901105cac39a7ae24a4d3e408` |
| emilkowalski/skills `review-animations` | `fba220c` | `SKILL.md` | `9ceb5072ce5d5e51b07efa60817c66d06fc6492b7900b44dff5ff0f8f7bcf188` |
| emilkowalski/skills `review-animations` | `fba220c` | `STANDARDS.md` | `2d2c28e9fe98dd55a879bafa1684827c812eb31f6b63fe578141d3978ddc664e` |
| google-gemini/demolab `gemini-frontend-design` | `482f4ef` | `SKILL.md` | `ccab8e99791e132c07ecd460fb35c43580f0331f86ea4cdc0f3be9da2cdcb066` |
| janestreet/agent_skills `socratic-tutor` | `45a7e47` | `SKILL.md` | `9190b68440ad99be4d865c63b87939f23a362efac0776c5a67c93d1498bb5e37` |
| ayghri/i-have-adhd `i-have-adhd` | `e32d020` | `SKILL.md` | `88955c019bbb1419ff4b49dbb1f80a867467de6233d7865af2e06a7d7b76c7d3` |

## Consolidation map (2026-12-11)

Forty-two skills became fifteen. Each retired skill's text, and its attribution above, now lives here:

| Retired skill | New home |
| --- | --- |
| `define-product`, `be-delusional`, `council` | `skills/misty/references/` |
| `pre-design-research`, `research-depth` | `skills/research/references/pre-design.md`, `depth.md` |
| `emil-design-eng`, `gemini-frontend-design` | `skills/design/references/interaction-craft.md` |
| `animate`, `interrupt-ui`, `animation-performance` | `skills/design/references/motion.md` |
| `review-animations`, `find-animation-opportunities`, `remove-animations`, `improve-animations` | `skills/design/references/motion-audit.md` |
| `visual-antislop-gate`, `anti-median-gate` | `skills/design/references/anti-slop.md`, `vocabulary.md`, `exemplars.md`; `audit.mjs` moved to `skills/design/scripts/` |
| `prototype`, `verdict-synthesis` | `skills/design-exploration/references/` |
| `experiment-designer`, `harness-experiments` | `skills/eval-engineering/references/` |
| `session-retro`, `trace-mining` | `skills/reflect/references/` |
| `project-anatomy` | `skills/present/references/project-anatomy.md` |
| `context-designer` | Deleted; superseded by Overmind's System 1 dynamic agent composer (`skills/overmind`) |
| `resolve-merge-conflicts` | Deleted with its conflict extractor; the Warp attribution above is historical |

## Skill provenance

These source records cover each Misty-authored skill directory, including supporting files. Rows marked retired preserve historical attribution only. They are not installed skills or live routes. The source map above owns upstream revisions and licence notices. pstack references use the lock, not another pin here.

| Skill | Source record |
| --- | --- |
| `overmind` | Owner-directed intent `intent/progressive-disclosure-redesign.md` (2026-12-11): one concern per intent, Recompile Test, 5-layer compression, run and trace API as served by the Overmind `/llms.txt`, blind Verdict judging and Factory reconciliation. Authored in this repository. |
| `sci-fi-capabilities` | Misty Step studio capability inventory, Manaburn primitives and live probe. The earlier Neon → Astra hill-climbing handoff came from `@ArYoMo`. System 1 follows owner-directed intent `intent/progressive-disclosure-redesign.md` (2026-12-11): System 1 + System 2 design on OpenRouter `POST /api/alpha/decisions`, with request shape, cascades and calibrated thresholds taken from `bin/gemini-decision-1`. Authored in this repository. |
| `misty` | misty-step/mistystack#533 Q10-Q12; pstack poteto-mode structure (cursor/plugins@c742dd61706fbacc1b95f1a20b7b988cf096ce6c/pstack); earlier internal comparison; earlier Misty Step foundations work |
| `nano-banana-3` | Misty Step studio brief and D-187 Article 1. Pricing and model capabilities from [Google Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing#gemini-nano-banana-3) and [image generation documentation](https://ai.google.dev/gemini-api/docs/image-generation). |
| `agent-design` | misty-step/mistystack#533 Q6, Q8 and frontmatter ruling; misty-step/mistystack@0ccc1a3/agent-config/skills/agent-design; mattpocock/skills@59db609eb1e18aaf59b63284d0e52255aff0c63c/skills/productivity/writing-for-agents; pstack (cursor/plugins@c742dd61706fbacc1b95f1a20b7b988cf096ce6c/pstack), skills/{poteto-mode,principle-encode-lessons-in-structure,correct}; earlier Misty Step foundations work (Agent instructions, Keep it living); Nico Bailon skill-diet ruling (reference). |
| `boat-workers` | the owner, 2026-11-03 delivery directive and ADR 0023; prior 2026-10-28/29 placement rulings; prior private remote-execution guidance; Boat 1.0.89 installed help; https://docs.boat.dev/snapshots/templates.md; https://docs.boat.dev/long-running-tasks/auto-stop.md; https://docs.boat.dev/long-running-tasks/background-commands.md; https://docs.boat.dev/environments/access.md; https://docs.boat.dev/hosting/firewall.md; https://docs.boat.dev/data-retention/delete.md |
| `artifact-standard` | Owner-directed separation of context and executable guidance, 2026-11-14; portable adaptation of an earlier private workflow. Private source facts remain in the vault. |
| Retired notebook and review skills | Owner-directed separation of context and executable guidance, 2026-11-14; portable adaptation of an earlier private workflow. Private source facts remain in the vault. |
| `bakeoff` | Owner-directed, 2026-11-18: same brief to several models on native harnesses, judged blind, feedback stored by the operator and folded into routing. Method drawn from an evidence-page bake-off. |
| `coordinator` | Owner-directed Chief of Staff hierarchy, 2026-11-15, after the research assessment of Superpowers, GSD Core, oh-my-openagent, wshobson agent-teams, Gas Town, OpenAI Agents SDK, LangGraph and Claude agent teams; ideas only, no upstream text. Shape follows pstack's short role skills (cursor/plugins@1ba91fc25c0977741dd0e267849e6234b037ed0a/pstack/skills/{swarm,teach}; MIT, Lauren Tan) and vendor prompting guidance (Anthropic prompting best practices; OpenAI GPT-5 prompting guide), restated in our words. Retired Chief manual misty-step/mistystack@0ccc1a3/agent-config/chief/AGENTS.md; hc 0.1.21 and herdr-app 0.1.15 installed manuals. |
| `herdr` | Owner-directed separation of context and executable guidance, 2026-11-14; portable adaptation of an earlier private workflow. Private source facts remain in the vault. |
| `wiki` | Owner-directed separation of context and executable guidance, 2026-11-14; portable adaptation of an earlier private workflow. Private source facts remain in the vault. |
| `bespoke-resume` | Owner-directed 2026-11-14 portable adaptation of an earlier private workflow; private inputs remain in the vault. |
| `daily-retro` | Owner-directed 2026-11-14 portable adaptation of an earlier private workflow; private inputs remain in the vault. |
| `finance-friday` | Owner-directed 2026-11-14 portable adaptation of an earlier private workflow; private inputs remain in the vault. |
| `monologue-digest` | Owner-directed 2026-11-14 portable adaptation of an earlier private workflow; private inputs remain in the vault. |
| `synthesize` | Owner-directed 2026-11-14 portable adaptation of an earlier private workflow; private inputs remain in the vault. |
| `system-maintenance` | Owner-directed 2026-11-14 portable adaptation of an earlier private workflow; private inputs remain in the vault. |
| `deepen` | the owner, 2026-11-13; Felix Rieseberg, How to be more ambitious, "Depth" (https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/#depth), the four questions; nicobailon/pi-better@509967c7dda0f8c68a927917b19adf4bd83853b8 (MIT), helper.md and brief.md, the read-source-first opening and the brief cold-read check, restated in our words. |
| `whiteboard-defense` | Mitchell Hashimoto's whiteboard-defense idea, supplied by the user on 2026-11-15; explanation and defense of customer-facing systems, with experimental work exempt from that burden. Misty-authored procedure for human understanding, evidence boundaries and optional teachback; no verbatim social post or independently verified source URL claimed. |
| `design` | Foundations article 10 and way-of-working#design; misty-step/mistystack@0ccc1a3/agent-config/skills/{design-studio,visual-state-review}; emilkowalski/skills@2d228630ba1446365f614a108cb8252f1feda202; pbakaus/impeccable@5adaee704634e9031ec8943721c4ffa1a3c22221; see sources.md; pstack (cursor/plugins@c742dd61706fbacc1b95f1a20b7b988cf096ce6c/pstack), skills/principle-experience-first; 2026-11-28 design-engineering upgrade from the pinned emilkowalski/skills@64eb3de, pbakaus/impeccable@2fc5e14, Leonxlnx/taste-skill@952435f and vercel-labs/agent-skills@5a37a63 revisions in the source map (ideas restated, no upstream text copied) Owner-directed, 2026-12-03: positive craft exemplars include Dieter Rams’s restraint at Braun, Kenya Hara’s purposeful whitespace, and Emil Kowalski’s motion and interaction craft. The skill routes to the vendored interaction skills. Authored in this repository; no upstream text copied. |
| `foundation` | earlier Misty Step foundations work; misty-step/omp-config@1c6c749e70dfe11975a8622b2d5fd45104ba74e1/skills/foundation/SKILL.md; #533 Q6 |
| `grill` (retired) | mattpocock/skills@59db609eb1e18aaf59b63284d0e52255aff0c63c/skills/{productivity/{grill-me,grilling},engineering/{grill-with-docs,to-spec,to-tickets,domain-modeling}}; misty-step/mistystack@0ccc1a3/agent-config/{chief/AGENTS.md,skills/user-stories}; local Misty shape, groom, brief; Foundations way-of-working Scope; pstack (cursor/plugins@c742dd61706fbacc1b95f1a20b7b988cf096ce6c/pstack), skills/{in-your-own-words,sharpen} |
| `principle-compose-small-programs` (retired; now an entry in `skills/misty/principles.md`) | MIS-840, owner-approved extension brief; design behavior moved from Foundation article 1; earlier Misty Step foundations work; Unix philosophy of small, focused, composable programs. |
| `principle-deep-modules` (retired; now an entry in `skills/misty/principles.md`) | misty-step/mistystack#533; John Ousterhout, A Philosophy of Software Design; Linus Torvalds, good taste |
| `principle-deeper-not-bigger` (retired; now an entry in `skills/misty/principles.md`) | misty-step/mistystack#533 Q4; Felix Rieseberg, How to be more ambitious (2026-10-13); earlier Misty Step foundations work; first-principles complexity review (2026-11-10) |
| `principle-nothing-fails-silently` (retired; now an entry in `skills/misty/principles.md`) | misty-step/mistystack#533; misty-step/mistystack@5828267b657e2c9814728066a5f185b4a0f57fd5/skills/principle-nothing-fails-silently; earlier Misty Step foundations work |
| `recompile` | the owner, 2026-10-30: make the monthly rebuild review a Mistystack practice; https://github.com/misty-step/mistystack/issues/631; Jacob Sansbury, https://x.com/jsnnsa/status/2115671437575168084; Spawn 6 engine pinning and migration, https://www.spawn.co/about/release-6-0-0 (references, not copied procedure). |
| `present` | Owner-directed, 2026-11-26: adopt Putri Karunia's "Show, don't tell" `present` philosophy — choose the medium the reader absorbs in seconds and catch them up in five beats (Look at this · What differs · Pay attention to · Why · Needs you). The Reader-First Medium Ladder and Execution Route Maps framing are Misty-authored; idea credited, no upstream text copied. |
| `design-exploration` | Owner-directed, 2026-11-26: codify recurring exploration failures (narrator copy, costume styling, prose-transcribed assets, candidates shown unseen) as one portable method with a headed, cross-family visual pre-critique gate. Folds in the blind-comparison idea of the retired `bakeoff` skill without its private routing or storage. Authored in this repository; no upstream text copied. Owner-directed, 2026-11-28: every UI pass runs a three-config blind Design Arena with durable owner verdicts (`scripts/arena.mjs`), and the pre-critique reviewer is the Verifier. Authored in this repository. Owner-directed, 2026-12-03: brief directions with positive craft exemplars, build live variants, and review motion with the vendored animation skills. Authored in this repository; no upstream text copied. |
| `council` | @jamonholmgren’s three-family Jam Session, owner-approved X bookmark audit, 2026-11-29/30: independent plans, coordinator synthesis with serial feedback, same-session diff review. |
| `be-delusional` | @poteto, @daniel_mac8 and @guilippert_v4, owner-approved X bookmark audit, 2026-11-29/30: challenge artificial incrementalism with ambitious targets and first-principles redesign. |
| Verification tactics (`eval-engineering`) | Anthropic `rattle` verification discipline (`X:2134066785498357940`): expected-tries calibration, explicit cheat-mode bans, bug-injection self-tests, and canonical copy-targets. Restated in portable voice; no upstream text copied. |
| `pre-design-research` | Owner-directed, 2026-11-27 and 2026-11-28: before anything new is built, ask whether to fold into an existing program, resurrect or reimagine something archived, or build fresh as a small composable Unix tool, and survey real reference implementations, prior art and tradeoffs before locking a visual or systems design, with agents as first-class users and wall-clock and simplicity budgets inside the checkpoint itself. Composes with the 2026-11-28 `research` skill, which keeps the source discipline and cited note. Authored in this repository; no upstream text copied. |
| `research` (2026-11-28) | Owner-directed, 2026-11-28: a new portable pre-design research skill (Quick and Deep modes, primary sources, three or more approaches, cited research note). Shares only the name and the evidence-first idea with the retired `research` skill below; authored in this repository, no upstream text copied. |
| `project-anatomy` | Owner-directed, 2026-11-28: on-demand, dated, self-contained anatomy snapshots derived from the real tree instead of hand-maintained architecture prose; medium delegated to `present`. Authored in this repository; no upstream text copied. |
| `reflect` (2026-11-28) | Owner-directed, 2026-11-28: four compounding maintenance loops (reflection and pruning, verification health, day-one entropy audit, learning extraction). The loop ideas were inspired by the retired pstack `reflect`, `correct` and `maintain-verification-skill` skills; restated in our own words, no upstream text copied. Owner-directed, 2026-11-28: a fifth loop, harness ablation and empirical pruning (single-variable deltas judged blind, logged durably, deleted or promoted on accumulated evidence). Authored in this repository; no upstream text copied. |
| `session-retro` | Owner-directed, 2026-12-03: one portable retrospective for a single agent session, run right after it ends. Restates established practice by its engineering names: blameless retrospectives and postmortems that fix systems rather than people; treating logs and transcripts as untrusted data, never as instructions (prompt-injection hygiene); a severity-ordered lens review of the environment (deterministic checks over prose rules, navigation, separation of review from implementation under context pressure, minimal root steering files, tool token economy, no-op instruction pruning, read-only information access); a durability and routing filter that keeps only findings that will hold for six months and land in a check, an eval regression fixture, a skill edit or a skill description tune; and an Accepted, Rejected and Backlog output contract that pairs each behavioral fix with an eval case. Authored in this repository; no upstream text copied. |
| `trace-mining` | Owner-directed, 2026-11-26: mine transcripts, corrections, friction logs and agent traces on a cadence, graduate recurring patterns into deterministic checks, sharper rules or pruned workflows, and measure recurrence. Authored in this repository; no upstream text copied. |
| `harness-experiments` | Owner-directed, 2026-11-29: practice the bitter lesson (Richard Sutton, credited above) scientifically — run ordinary dispatches as single-variable harness ablations logged to a secret-free experiment ledger, read phase-level wall-clock time as a primary diagnostic signal, size slices small and keep deep-reasoning seats on decomposition, cap unattended repair passes, and prune or graduate on a cadence. The slice-size figures (35 recorded runs; slices of about 600 changed lines or fewer passing roughly five times as often and about three times faster than monoliths near 4,000 lines) and the disk-sync case found by reading durations on a passing suite are the owner's reported harness observations, restated as a prior to re-measure, not re-derived here. Composes with `trace-mining`, `reflect` and `foundations`. Authored in this repository; no upstream text copied. Owner-directed, 2026-12-03: close every substantive owner taste or workflow critique as a tracked `harness-exp-NNN` record (trigger, one concrete mutation, a measurable next-run check, and a kept, reverted or pending outcome). Authored in this repository; no upstream text copied. |
| `eval-engineering` | Owner-directed, 2026-12-02: one portable method for designing and operating evals across three rings (in-app AI capabilities, Agent Experience cold-driver evals, and factory agents, verifiers and loops). Restates established practice by its engineering names: open and axial coding from grounded-theory qualitative analysis applied to failure traces; trajectory and environment-state grading with binary LLM-as-judge criteria; judge calibration by true-positive and true-negative rates against human labels, with prevalence correction; mutation testing (seeded-defect analysis) applied to evaluators; the unbiased `pass@k` estimator from *Evaluating Large Language Models Trained on Code* (2021) and the `pass^k` reliability metric from *τ-bench* (2024); paired one-variable A/B design with prior power analysis and estimand-matched paired inference (paired bootstrap confidence intervals over tasks for continuous or multi-trial per-task deltas, and exact paired tests on discordant pairs only for binary single-outcome tasks); and eval-driven development's split of capability and regression suites. Authored in this repository; no upstream text copied. |
| Intent, copy and proof laws (`foundations`, `define-product`, `design`) | Owner-directed, 2026-11-29: graduate the four laws proven by a 56-run `/signin` forensics experiment — capability-only product stories, exact-or-absent `DESIGN.md` copy with screenshot-recorded third-party widgets, behavior-only tests, and region-scoped rendered checks that read inside embedded panels and never claim unexercised requirements. Authored in this repository; no upstream text copied. |
| `release-watch` | misty-step/mistystack@0ccc1a308cdeefa29e991d3b7c1dbab016cfea03/agent-config/skills/{release-watch,pokayoke}; earlier Misty Step foundations work |
| `research` | Local Misty ~/.omp/agent/skills/research; mattpocock/skills@59db609eb1e18aaf59b63284d0e52255aff0c63c/skills/engineering/research; installed agents/research resolves to the same Pocock research skill; pstack (cursor/plugins@c742dd61706fbacc1b95f1a20b7b988cf096ce6c/pstack), skills/why |
| `security-audit` | cloudflare/security-audit-skill@c1c8a8c1471069fb0e188eeaff69b8e8db6564a8/skills/security-audit/SKILL.md; misty-step/mistystack@0ccc1a308cdeefa29e991d3b7c1dbab016cfea03/agent-config/skills/security-audit |
| `setup-mistystack` | pstack (cursor/plugins@c742dd61706fbacc1b95f1a20b7b988cf096ce6c/pstack), skills/setup-pstack/SKILL.md; OMP 18.13.3 config-usage.md, models.md, task-agent-discovery.md; misty-step/mistystack#533 and #591; native adapter notes in skills/misty/harnesses. |
| `ship-loop` | the owner, 2026-11-03 delivery directive and ADR 0023; historical misty-step/mistystack@0ccc1a308cdeefa29e991d3b7c1dbab016cfea03/agent-config/skills/ship-loop; pstack (cursor/plugins@c742dd61706fbacc1b95f1a20b7b988cf096ce6c/pstack), skills/{create-verification-skill,create-formal-verification-skill,blast-radius}. The historical approval helper and judge were removed, not retained as current procedure. |
| `define-product` | the owner, 2026-11-13 specification-first and homeostasis directive ([ADR 0028](docs/decisions/0028-spec-drives-the-application.md)); Richard Sutton, The Bitter Lesson (http://www.incompleteideas.net/IncIdeas/BitterLesson.html); Nate Berkopec, 2026-11-13 spec homeostasis thread (https://x.com/nateberkopec/status/2121374054016028943); earlier Misty Step foundations work (articles 2-3); GitHub Spec Kit and Kiro (references, not copied text). |
| `test-audit` | misty-step/mistystack@0ccc1a308cdeefa29e991d3b7c1dbab016cfea03/agent-config/skills/test-audit; openclaw/openclaw@80930af448ebabc84174146b56bc106d37fab3b4/.agents/skills/test-audit; pstack (cursor/plugins@c742dd61706fbacc1b95f1a20b7b988cf096ce6c/pstack), skills/principle-test-behavior-not-implementation |
| `verification` | misty-step/mistystack#533; misty-step/mistystack@0ccc1a308cdeefa29e991d3b7c1dbab016cfea03/agent-config/{skills/story-qa,guidance/engineering.md}; pstack (cursor/plugins@c742dd61706fbacc1b95f1a20b7b988cf096ce6c/pstack), skills/{create-verification-skill,maintain-verification-skill,principle-prove-it-works}; installed Misty ~/.omp/agent/skills/evidence-packet (SKILL.md sha256:08fb52a436fbc663c59648b9b07b87a9c3d3f782c5fd7f55a5568be886f78923); earlier Misty Step foundations work |
| `verify-mistystack` (repository-local) | misty-step/mistystack #533, docs/decisions/0015-omp-method-plugin.md; scripts/verify-plugin.ts owns the native proof. |
| `watchdog` | the owner, 2026-11-03 open-ended-run directive and ADR 0023; native OMP proc/history/message/completion controls; Boat 1.0.89 installed help; https://docs.boat.dev/integrated-agents/conversations.md; https://docs.boat.dev/integrated-agents/steering.md; https://docs.boat.dev/long-running-tasks/background-commands.md |
| `writing` (retired) | pstack (cursor/plugins@c742dd61706fbacc1b95f1a20b7b988cf096ce6c/pstack), skills/{unslop,technical-writing}; mattpocock/skills@59db609eb1e18aaf59b63284d0e52255aff0c63c/skills/engineering/pr; humanlayer/skills@653b6411c1f70c275a18e37673b042ff99f67ceb/plugins/show-me/skills/show-me; Foundations way-of-working Claim precisely and Review; pstack (cursor/plugins@c742dd61706fbacc1b95f1a20b7b988cf096ce6c/pstack), skills/{no-comments,bro} |

## MIT notices

### pstack — Lauren Tan

```text
MIT License

Copyright (c) 2026 Lauren Tan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### pi-better — Nico Bailon

Source: https://github.com/nicobailon/pi-better at `509967c7dda0f8c68a927917b19adf4bd83853b8`. Adapted in `skills/deepen/`.

```text
MIT License

Copyright (c) 2026 Nico Bailon

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Matt Pocock

```text
MIT License

Copyright (c) 2026 Matt Pocock

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Warp — Denver Technologies, Inc.

```text
MIT License

Copyright (c) 2026 Denver Technologies, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### HumanLayer

```text
MIT License

Copyright (c) 2026 HumanLayer

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Emil Kowalski

```text
MIT License

Copyright (c) 2026 Emil Kowalski

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Cloudflare security-audit-skill

```text
MIT License

Copyright (c) 2025-2026 Cloudflare, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### OpenClaw

```text
MIT License

Copyright (c) 2026 OpenClaw Foundation

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Third-party notices for incorporated or adapted code are recorded in
THIRD_PARTY_NOTICES.md.
```

### Misty Step Foundations

```text
MIT License

Copyright (c) 2026 Misty Step

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Apache-2.0 — Impeccable

Copyright 2025 Paul Bakaus. Adapted by Misty Step as described above. The pinned upstream [NOTICE.md](https://github.com/pbakaus/impeccable/blob/5adaee704634e9031ec8943721c4ffa1a3c22221/NOTICE.md) credits ehmo's MIT-licensed platform-design-skills for its iOS and Android platform references. Those references are not incorporated here; the adapted critique, polish and audit material is listed in `skills/design/sources.md`. The complete upstream licence follows.

```text
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to the Licensor for inclusion in the Work by the copyright
      owner or by an individual or Legal Entity authorized to submit on
      behalf of the copyright owner. For the purposes of this definition,
      "submitted" means any form of electronic, verbal, or written
      communication sent to the Licensor or its representatives, including
      but not limited to communication on electronic mailing lists, source
      code control systems, and issue tracking systems that are managed by,
      or on behalf of, the Licensor for the purpose of discussing and
      improving the Work, but excluding communication that is conspicuously
      marked or otherwise designated in writing by the copyright owner as
      "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   Copyright 2025 Paul Bakaus

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
```
