# [0.7.10](https://github.com/misty-step/spellbook/compare/v0.7.9...v0.7.10) (2026-12-30)
<!-- landmark:protected-release previous=v0.7.9 source=3d88daf76c35f3f7a3c3d2340d38a8eb4845a3780732445886ba7afdae781c0a -->

### Features

* **skills:** adopt 3-tier elemental stack, blinded A/B skill gate, and Spellbook MCP ([75d6df0](https://github.com/misty-step/spellbook/commit/75d6df03ea2fc650dcf3619e67879a82058ca85f))
* **library:** add a routed skill library, MCP registry and earned eval status ([668261d](https://github.com/misty-step/spellbook/commit/668261d1e8a1319cb313d864541353b6e9781baa))
# [0.7.9](https://github.com/misty-step/spellbook/compare/v0.7.8...v0.7.9) (2026-12-26)

### Features

* **present:** open with impetus/stakes, 5-step linear flow & project-native design (-25 words) (#853) ([ef0eef1](https://github.com/misty-step/spellbook/commit/ef0eef10bc06b1c241c5b9e0cdd3ece8c2300d0d))
# [0.7.8](https://github.com/misty-step/spellbook/compare/v0.7.7...v0.7.8) (2026-12-25)
<!-- landmark:protected-release previous=v0.7.7 source=59c694e603c3fdd417e44bbcd81a2787eff30a5b572c94ed92dab55ef14f3294 -->

### Features

* **Decision Models:** audit apps for rules that should be judgments (#848) ([bc2e091](https://github.com/misty-step/spellbook/commit/bc2e091230c0d7c1672294f7d3084d76fecf62b2))
# [0.7.7](https://github.com/misty-step/spellbook/compare/v0.7.6...v0.7.7) (2026-12-22)
<!-- landmark:protected-release previous=v0.7.6 source=e46684bb414ec46f66b30fe54e3b5a3e60ea223ed4f26c0ed20b8a8f344917c8 -->

### Features

* **design:** search and apply motion references across five dimensions (#846) ([58b6a41](https://github.com/misty-step/spellbook/commit/58b6a41485661cc8d35a1da71372cd14cf8a044b))

### Bug Fixes

* **skills:** run QA, browsers and desktops only on a Boat box ([3d99247](https://github.com/misty-step/spellbook/commit/3d992471e22058b2e3acbe577ee8a757d3ff19d8))
# [0.7.6](https://github.com/misty-step/spellbook/compare/v0.7.5...v0.7.6) (2026-12-22)
<!-- landmark:protected-release previous=v0.7.5 source=2a5ff12b6a4ddd52a21492c5dc8a4640f83813192cfd02c1b8370a21b192fb7c -->

### Features

* **evals:** replay real past tasks and plant known faults ([a681d17](https://github.com/misty-step/spellbook/commit/a681d17b49bd9525c258ed432cb4845917ec3497))
* cut three quarters of the always-on rules and publish miss rates ([cd6f699](https://github.com/misty-step/spellbook/commit/cd6f6991e63b166c2efa79edafcc7afc46ee9ede))
* keep only two safeguards always on and stop offering an unmeasured checker ([2f785e7](https://github.com/misty-step/spellbook/commit/2f785e7d314e34c6c2d1e03138751690c2a3585c))
* mark every untested skill and safeguard as not tested ([f7c3d88](https://github.com/misty-step/spellbook/commit/f7c3d886f15bab9e2890076715bdeaddc69849d6))
* name the test bugs, show how to repeat the test and keep animation-review ([8b43356](https://github.com/misty-step/spellbook/commit/8b43356f71823d552e4b2f5fb7f99367513b37aa))
# [0.7.5](https://github.com/misty-step/spellbook/compare/v0.7.4...v0.7.5) (2026-12-22)
<!-- landmark:protected-release previous=v0.7.4 source=cdfb599f818d30b7f6ce85de34919bde4f96b8fc520c314943eeb69187be88b0 -->

### Features

* **skills:** lead with intent, trim the library and put the task first ([991763a](https://github.com/misty-step/spellbook/commit/991763af40c7edcd903824fbb4cb3b6233f57665))
* **site:** put the install command beside every skill ([cffcbe3](https://github.com/misty-step/spellbook/commit/cffcbe33f05c7c04eb0f0c78809cc284ed25e84a))
* **site:** show plain-language release notes and measured cuts ([ba1146e](https://github.com/misty-step/spellbook/commit/ba1146ebf0f866dab47a4e7279f2c0457c12cb5e))

### Bug Fixes

* **site:** wrap long example lines and fit the search hint on phones ([7ee1d84](https://github.com/misty-step/spellbook/commit/7ee1d8431a52bf2a448f92626522b01d28645e9f))
# [0.7.4](https://github.com/misty-step/spellbook/compare/v0.7.3...v0.7.4) (2026-12-21)

### Features

* **registry,cli,site:** add zero-duplicate project-skill registry (`project-skills.json`) indexing canonical skills across `overmind`, `manaburn`, `cantrip`, `proviso`, `pitchrail`, `scry`, and `parlor` with unified `spellbook list`/`search`/`registry` CLI resolution, `/project-skills.json`, `/api/skills`, `/api/find` project-skill ranking, unified homepage Compose picker, and `/library/projects/<name>/` pointer pages ([8018107](https://github.com/misty-step/spellbook/commit/8018107f9aed546c62bb481ab46026642b4ac931), [f3098c8](https://github.com/misty-step/spellbook/commit/f3098c821ad728359a904c623eeab918e3454a1d), [a19d8d8](https://github.com/misty-step/spellbook/commit/a19d8d8a862aa920ad49953ea46d8c1bd5a565f6))

### Bug Fixes

* **registry,site:** reject empty or misidentified local sibling `SKILL.md` files as `invalid_local`, hide copyable invocations for pending project skills in `/find/`, and filter spurious short-prefix Pagefind search matches ([f6350a3](https://github.com/misty-step/spellbook/commit/f6350a3f2d5a343000e1f8fb7263c8a448f5738b), [26f6497](https://github.com/misty-step/spellbook/commit/26f6497de36fc61d888460782acf5f60bf9038b2))

# [0.7.3](https://github.com/misty-step/spellbook/compare/v0.7.2...v0.7.3) (2026-12-21)
<!-- landmark:protected-release previous=v0.7.2 source=d10f20fa3c69b4e86f248fe01b369f319ced02f25f39a88469a97a931f780699 -->

### Features

* **design,site:** remove anti-footer rule, rename .sp-plate, upgrade references.mjs ([a117970](https://github.com/misty-step/spellbook/commit/a11797059b74d5e670d4ee4bfb534b122b58a08c))

### Bug Fixes

* **site:** rename bundled .sp-plate rule to .sp-table-scroll and publish DESIGN.md and references.mjs under /source/ ([bc41b4e](https://github.com/misty-step/spellbook/commit/bc41b4eb1436e13dcccf7a57bc1e8079a0e7ce64))
# [0.7.2](https://github.com/misty-step/spellbook/compare/v0.7.1...v0.7.2) (2026-12-21)
<!-- landmark:protected-release previous=v0.7.1 source=59aec31345da0182b01c5c1ffc5a6350fd5629181c97c50547a52122ba3fda03 -->

### Features

* **skills:** shift-left invariant and hygiene checks; lock video media stack ([8e2b619](https://github.com/misty-step/spellbook/commit/8e2b61923432e608a2a18a0503f640b6c515a5b4))

### Bug Fixes

* **skills:** reviewer-side retry calibration, portable names, one motion stack ([beee527](https://github.com/misty-step/spellbook/commit/beee5270efef0ed7eeb9d2520369b233d1b102ab))
# [0.7.1](https://github.com/misty-step/spellbook/compare/v0.7.0...v0.7.1) (2026-12-21)
<!-- landmark:protected-release previous=v0.7.0 source=267bc3feacedd6b16cdd02304110e73e6f865849982bfa8aa5e353edbc568c5d -->

### Features

* **animation:** test cause and continuity across edits (#839) ([7defdac](https://github.com/misty-step/spellbook/commit/7defdac66db4f94686327b83455b5f6ac745f798))
* **skills:** look outward and inward; ask friction -> product ([357fc5b](https://github.com/misty-step/spellbook/commit/357fc5b6dc9f9c1799f945d016268c8493fa5c9d))
# [0.7.0](https://github.com/misty-step/spellbook/compare/v0.6.2...v0.7.0) (2026-12-21)
<!-- landmark:protected-release previous=v0.6.2 source=26a7fff9be2ce59272d74726eb85f142a81c0c43ad086da512c809e882e1a0f9 -->

### BREAKING CHANGES

* retire Blind Verdict and standardize Exploratory Playgrounds ([08f2ed2](https://github.com/misty-step/spellbook/commit/08f2ed24b3df316fc3f08b5a209c1e147550cd70))

### Features

* **animation:** stage one reversal and check recoil across edits (#837) ([5416a23](https://github.com/misty-step/spellbook/commit/5416a23eecc909af3a5342d39221e9a5657a0522))
* **video:** choreograph real product proof to a directed read and measured audio mix ([5d629c6](https://github.com/misty-step/spellbook/commit/5d629c6dc6b27846cac7f305ffa7310525210d1c))
* **video:** lead with buyer value and warm sharp narration without dulling quiet consonants ([1161e60](https://github.com/misty-step/spellbook/commit/1161e60b91c8628eff15e1ff9430d5ec7f9c436e))
* **animation:** preserve acting through dialogue edits and check playback (#838) ([a56fdc9](https://github.com/misty-step/spellbook/commit/a56fdc927d7c8cd3a147762b5b93bc110909dad9))
* **skills:** catch false passes and polish real screens before handoff ([d5fefa8](https://github.com/misty-step/spellbook/commit/d5fefa8302ba229dac1fc5caa564499616937aaf))
* **skills:** check live ancestry and visual parity before cutover ([888a1a2](https://github.com/misty-step/spellbook/commit/888a1a2a8e55ef57e2c6b13f5b8eb4dd2ce10175))
# [0.6.2](https://github.com/misty-step/spellbook/compare/v0.6.1...v0.6.2) (2026-12-20)
<!-- landmark:protected-release previous=v0.6.1 source=0a4217b8c2fabd3562f8a2016564f060f0cd5024ff3177ec873314f58ddb85d6 -->

### Features

* teach human-edited launch video craft and native audio/video review ([b901528](https://github.com/misty-step/spellbook/commit/b9015281b6bec3f2f7bdbda66bfcaa0c905a6eb5))

### Bug Fixes

* **site:** group animation and video craft skills in library order ([337be6b](https://github.com/misty-step/spellbook/commit/337be6b9390eb895e7fe20ff27e8eb916a883263))
* **site:** show each skill's exact name so search finds hyphenated names ([674b8e6](https://github.com/misty-step/spellbook/commit/674b8e67e13b036f975ec1552e49a46c204a19b3))
# [0.6.1](https://github.com/misty-step/spellbook/compare/v0.6.0...v0.6.1) (2026-12-20)
<!-- landmark:protected-release previous=v0.6.0 source=2bda09d30f498e53aff4a83c1f88019fd357847dc1377ae5d302b1e69389c28d -->

### Bug Fixes

* **site:** restore privacy and terms pages with footer links ([4f76e2d](https://github.com/misty-step/spellbook/commit/4f76e2d122fcde7457dd8332dfc369bb7a489f16))
* **site:** make the contact address a full-size email target on both pages ([9a66cbb](https://github.com/misty-step/spellbook/commit/9a66cbb23237e61ee7ea6db2b937f98e3e99a669))
# [0.6.0](https://github.com/misty-step/spellbook/compare/v0.5.26...v0.6.0) (2026-12-20)
<!-- landmark:protected-release previous=v0.5.26 source=feb2af9c23047a14c12f56fd23536d7c4f67ba0bfcfea0417014451db5c1939b -->

### BREAKING CHANGES

* retire the repository checker and teach reviewers to catch layout jumps ([e6afb75](https://github.com/misty-step/spellbook/commit/e6afb759917063126520a73aa2e51bd166f402c4))

### Bug Fixes

* put the guide before file details on every screen ([90a4744](https://github.com/misty-step/spellbook/commit/90a4744986ac3599f748511cdf54e43e68533d87))
# [0.5.26](https://github.com/misty-step/spellbook/compare/v0.5.25...v0.5.26) (2026-12-20)
<!-- landmark:protected-release previous=v0.5.25 source=fc6e446f18cb406e09c032797a89c9a0355f4dbb0f8041b312902d68a33ec832 -->

### Features

* teach animation direction and independent contact review (#832) ([0b1cfab](https://github.com/misty-step/spellbook/commit/0b1cfab51635fe94b4d612ea214068a2898dac3c))
* teach semantic spacing and default multimodal decisions to Gemini Decision 2 ([d7008d1](https://github.com/misty-step/spellbook/commit/d7008d1c735cf5d8a3f0a827c1a0ae4cde690bf8))

### Bug Fixes

* publish the blind comparison, explain API options and download the versioned CLI ([7199201](https://github.com/misty-step/spellbook/commit/7199201ed387ff524b134ecf3b073a321ce376c8))
# [0.5.25](https://github.com/misty-step/spellbook/compare/v0.5.24...v0.5.25) (2026-12-19)
<!-- landmark:protected-release previous=v0.5.24 source=31e88e0b207d573ec6b7f0a58b273c01bc1c44fc5187af463714ec495c5c044c -->

### Features

* **design:** show five to eight distinct directions and review motion in use (#830) ([14be3e9](https://github.com/misty-step/spellbook/commit/14be3e91b042d87d1ed2802060975c47605e76f5))
# [0.5.24](https://github.com/misty-step/spellbook/compare/v0.5.23...v0.5.24) (2026-12-19)
<!-- landmark:protected-release previous=v0.5.23 source=20121bae001ced25a450aed6308f46641a89ae0577453bad5a8ecb1acc2832a9 -->

### Features

* **verify,overmind:** reject fake-AI heuristics; require real intelligence ([1d0073e](https://github.com/misty-step/spellbook/commit/1d0073e087f28c2511760011f52b934ec0da0b9e))
# [0.5.23](https://github.com/misty-step/spellbook/compare/v0.5.22...v0.5.23) (2026-12-19)
<!-- landmark:protected-release previous=v0.5.22 source=0d5eacd394f6db5d332bbcce6ef65be5db672e9ca7735a0ae2912591da744022 -->

### Features

* **design:** save shared inspiration and consult the original references ([267bfa4](https://github.com/misty-step/spellbook/commit/267bfa4864077420154ad30b28815c6795224bc3))

### Bug Fixes

* **design:** keep signed links and access tokens out of reference records ([7040b42](https://github.com/misty-step/spellbook/commit/7040b422714d223563df6e14a5016cad50a4d121))
# [0.5.22](https://github.com/misty-step/spellbook/compare/v0.5.21...v0.5.22) (2026-12-18)
<!-- landmark:protected-release previous=v0.5.21 source=33b8318efb27c0484d1b99c21e98b19578f71862dc3664c8a3c64edcb1784de6 -->

### Features

* **design:** give each product its own look, keep showcase images out of apps and footers below the fold ([a490dbd](https://github.com/misty-step/spellbook/commit/a490dbd34d7910b87a26d96ae7c184f158f16311))
# [0.5.21](https://github.com/misty-step/spellbook/compare/v0.5.20...v0.5.21) (2026-12-18)
<!-- landmark:protected-release previous=v0.5.20 source=f0e8fe4a5e306f3843e6cba618d05f7f2a3f0c3b09039ff75812eab47f5b9076 -->

### Features

* **design:** pair creative freedom with honest imagery, direct browsing and clearer copy ([9853dc2](https://github.com/misty-step/spellbook/commit/9853dc245d44aae0144ab97833321b9dac1c4c49))
# [0.5.20](https://github.com/misty-step/spellbook/compare/v0.5.19...v0.5.20) (2026-12-17)
<!-- landmark:protected-release previous=v0.5.19 source=8bdfc5ef85cf7527909ad079fe52149f17ad1769acf7f7f4d5cfc5d464c00e52 -->

### Features

* **skills:** codify pure non-technical intents and always-latest internal packages ([00d9d17](https://github.com/misty-step/spellbook/commit/00d9d17795b26144b6a7dbb66a281fcdded2641b))
* **skills:** codify strong-typing default and automated SemVer/release-notes standards ([999520d](https://github.com/misty-step/spellbook/commit/999520d5ecb462e520ad2ef49d654ebbace74cac))
* **design:** follow each product’s identity and separate polish from release blockers ([64f823c](https://github.com/misty-step/spellbook/commit/64f823c357f780efa98f9b4d42eaafdc4603133b))

### Bug Fixes

* **verify:** make user intent authoritative when expectations change ([7b38f77](https://github.com/misty-step/spellbook/commit/7b38f77aba7d67a867f47fe84e38e1fb9e3c5d1b))
# [0.5.19](https://github.com/misty-step/spellbook/compare/v0.5.18...v0.5.19) (2026-12-16)
<!-- landmark:protected-release previous=v0.5.18 source=0f3c0881ae21c53b8f7c17a2c28558484bfdfbf2f38df5402406d6ccb0deb24c -->

### Features

* **design:** choose spacing by relationship and test visual hierarchy ([c91dd1a](https://github.com/misty-step/spellbook/commit/c91dd1afcfe65a61bd256eda0e6d7aab096349bb))
* **verify:** publish one commit-pinned GitHub PR proof card ([2812915](https://github.com/misty-step/spellbook/commit/28129153348d2f3ceb4874190e2e27a0ecebb861))
* **eval-engineering:** replay historical reviews against healthy controls ([092dd14](https://github.com/misty-step/spellbook/commit/092dd14d28ebddcce17cc7039a36b321e5e541ba))
* **skills:** test ambition framing and reflect on collaboration ([64e4b3c](https://github.com/misty-step/spellbook/commit/64e4b3c1338b6309a78e95a14b99b63d6df37a7c))
* **skills:** ground design, briefings and proof in the cold reader ([e66f8bc](https://github.com/misty-step/spellbook/commit/e66f8bcd1967ad020fbdcc85fa0bd5437c8af3ed))
# [0.5.18](https://github.com/misty-step/spellbook/compare/v0.5.17...v0.5.18) (2026-12-15)
<!-- landmark:protected-release previous=v0.5.17 source=dd97c6b0da25b25d9dc37489b5c28c9f43624e6d49ad56f2eae0b40cc770d1c9 -->

### Features

* preserve original prompts and let agents choose how to deliver ambitious outcomes ([129c5ce](https://github.com/misty-step/spellbook/commit/129c5ce2c39c90417a1227d7da87387e7cf3346f))

### Bug Fixes

* let agents retrieve tools alongside any standalone prompt ([a24d755](https://github.com/misty-step/spellbook/commit/a24d755fba1622837af439607e88f97c54aa4a34))
* make the composer and source credits reachable without a checkout ([d087b80](https://github.com/misty-step/spellbook/commit/d087b804890dbabe676f0e2cf5ab6b036e41bfb0))
# [0.5.17](https://github.com/misty-step/spellbook/compare/v0.5.16...v0.5.17) (2026-12-15)
<!-- landmark:protected-release previous=v0.5.16 source=6e21d3bf9d77d1fbfd030c65fa4052a06f1a5dd411dca3719634b4a617aecc63 -->

### Bug Fixes

* allow least-privilege credentials for authorized work ([156cb33](https://github.com/misty-step/spellbook/commit/156cb3397f803af48e862d80cd330e44bb033643))
# [0.5.16](https://github.com/misty-step/spellbook/compare/v0.5.15...v0.5.16) (2026-12-15)
<!-- landmark:protected-release previous=v0.5.15 source=2b90b0e32c304d8aa254a29e12e9e44a67ccf182137f75d73f542ee811c26cf3 -->

### Features

* **skills:** pull focused cleanup, UI and taste guidance into a task ([f775478](https://github.com/misty-step/spellbook/commit/f7754787f67389542128b13947a331636df1f86c))

### Bug Fixes

* let agents work within budgets and verify outcomes without owner rituals ([4664f15](https://github.com/misty-step/spellbook/commit/4664f1521434459fccf0361bdaf78230ab87f0b2))
* **reflect:** make mistakes and commandments discoverable from the library ([a00aa5c](https://github.com/misty-step/spellbook/commit/a00aa5c7a996d3f3b529e9c9b1c718755ddf88d1))
# [0.5.15](https://github.com/misty-step/spellbook/compare/v0.5.14...v0.5.15) (2026-12-14)
<!-- landmark:protected-release previous=v0.5.14 source=7af472fbcf70c81e564365d92d9334286995f5fbd7a96448f24272dd93749b0e -->

### Bug Fixes

* check Overmind flow and walkthrough target before dispatch ([97b6508](https://github.com/misty-step/spellbook/commit/97b650803b4ac12547d96c3db5468a96560af72b))
# [0.5.14](https://github.com/misty-step/spellbook/compare/v0.5.13...v0.5.14) (2026-12-14)
<!-- landmark:protected-release previous=v0.5.13 source=4ce5076199c487a0f0b0b45b7a39240dbf0c7e8665cacff5dcb5fddc97aec908 -->

### Bug Fixes

* teach agents to launch one Overmind job and recover its receipt ([ba4b621](https://github.com/misty-step/spellbook/commit/ba4b621f3e3a9c1e0e32f36db509a9d8f981f142))
* keep discovery read-only and protect owner receipts ([7d0f9e1](https://github.com/misty-step/spellbook/commit/7d0f9e1bf8e2928930d780f8158df86cad77c9ef))
# [0.5.13](https://github.com/misty-step/spellbook/compare/v0.5.12...v0.5.13) (2026-12-14)
<!-- landmark:protected-release previous=v0.5.12 source=c89a50e082c08e89eaf654807895778b7f3b29793cc7444e06616ec1b7a8277d -->

### Bug Fixes

* allow verified production releases without separate approval (#818) ([1baf72c](https://github.com/misty-step/spellbook/commit/1baf72c6963d45a1114da43b196fcca23e65fc56))
# [0.5.12](https://github.com/misty-step/spellbook/compare/v0.5.11...v0.5.12) (2026-12-13)
<!-- landmark:protected-release previous=v0.5.11 source=f5919ad0b219618c903fa9c3228dea20ec58f53428fa1835d09c877a2530ae91 -->

### Features

* **foundations:** add Ousterhout layout guard and .misty-check.allow to misty-check (#754) ([da889ef](https://github.com/misty-step/spellbook/commit/da889ef9f899e75033471ed9c9d707dee9f90f84))
* **method:** incorporate Parnas (1972) information-hiding decomposition and headed browser proof (#755) ([d264796](https://github.com/misty-step/spellbook/commit/d2647967ff399f325b94360081c087ed0003180a))
* **brand:** rebrand mistystack to spellbook, philosophy-first (#756) ([52790ad](https://github.com/misty-step/spellbook/commit/52790ad3082f059e744de5785ef462355a571223))
* **skills:** add portable present skill (show, don't tell) (#757) ([ef54462](https://github.com/misty-step/spellbook/commit/ef54462ef3d1a665b659b155ed8163a4be3ca0c2))
* **skills:** add design-exploration and trace-mining skills (#758) ([51611df](https://github.com/misty-step/spellbook/commit/51611dff34c2ffb120ce7564db5443af871cc850))
* observability and auto-triage by default, interactive HTML briefings (#759) ([b1e5fd0](https://github.com/misty-step/spellbook/commit/b1e5fd03e450dfa7dcecd68ff343a620457318c5))
* **skills:** two-axis verify, research, project-anatomy and reflect skills (#761) ([2d87393](https://github.com/misty-step/spellbook/commit/2d87393d17e4c06754abc766e52eff24dd0becc3))
* **foundations:** agents as first-class users, wall-clock diagnostics, Unix scope discipline (#763) ([4fdbc6f](https://github.com/misty-step/spellbook/commit/4fdbc6fcfa8fc3d362e28ed616a3ebd0e0936764))
* **skills:** add pre-design-research checkpoint skill (#764) ([3a171bc](https://github.com/misty-step/spellbook/commit/3a171bcead3225a5a9b8500cda6657eb9dbde94f))
* **skills:** add harness-experiments skill (#766) ([6bcc05c](https://github.com/misty-step/spellbook/commit/6bcc05cd320c5ebd5f7c51aa602bc8e1fc4d8122))
* **site:** spellbook.mistystep.io cutover + self-describing apps in foundations (#767) ([fb98561](https://github.com/misty-step/spellbook/commit/fb985616c73628153eae7c8f2c5f3192516acac5))
* **design:** steer visual craft with exemplars (#776) ([b463d0b](https://github.com/misty-step/spellbook/commit/b463d0b4c59edea3c5a07419935345bedb5b552d))
* **catalog:** add catalog.json and digest-verified compose CLI (#777) ([f53726c](https://github.com/misty-step/spellbook/commit/f53726c182de6625491fa3c31fcd950cfe96589f))
* **site:** compose skills in a unified Spellbook hero (#778) ([ce91aa1](https://github.com/misty-step/spellbook/commit/ce91aa157d0440a47f7ce197832922798242ebca))
* **foundations:** achieve 100% Misty Step Foundations adherence (#781) ([857bff6](https://github.com/misty-step/spellbook/commit/857bff66887de67615dee9508885f4c8fc023d70))
* **skills:** add design-extract skill with Chromium visual digest, Taste Canvas, and D-192 pixel-audit gate (#785) ([818c88e](https://github.com/misty-step/spellbook/commit/818c88e49b8442aa3bad1c2d874dca3675a838f5))
* **skills:** Phaedrus-calibrated anti-median design gate & Chrome 151 anti-slop linter (#787) ([a1439e5](https://github.com/misty-step/spellbook/commit/a1439e5e69bb4a8d54aeb6e50278d32be66360c2))
* require canonical design runs and cold UI proof (#794) ([c8a14a6](https://github.com/misty-step/spellbook/commit/c8a14a667fd88a4c7276856b6e670196ec0966dd))
* **skills:** vendor gemini-frontend-design and add nano-banana-3 skill (#795) ([21be87d](https://github.com/misty-step/spellbook/commit/21be87daf06ff7b4988590f4284b70c3be56bbb5))
* **skills:** add sci-fi capability exploration & research-depth skill (#796) ([04913aa](https://github.com/misty-step/spellbook/commit/04913aac97220928b7ee0285fea8b122df15102d))
* Six Foundations lens, media/explore craft laws, standalone workstation CLIs, and subtraction pass (#798) ([3cd3748](https://github.com/misty-step/spellbook/commit/3cd3748269ebe0ddc29498b527d64f62f7874bae))
* **skills:** vendor Jane Street socratic-tutor (#799) ([7bb8da7](https://github.com/misty-step/spellbook/commit/7bb8da70b358fb9d4d52e5b751b34bfdb0183009))
* **skills:** sync emilkowalski/skills to fba220c and vendor five motion skills (#803) ([199f09f](https://github.com/misty-step/spellbook/commit/199f09f4e17509a2c4b01aee162490eb8b625917))
* **freshness:** watch vendored skill pins and group dependency updates (#804) ([beae99b](https://github.com/misty-step/spellbook/commit/beae99be0d48cbb743dce46e4cd6ca1aafcb4aeb))
* **present:** add Owner Briefing Altitude Law (#809) ([f7f2eff](https://github.com/misty-step/spellbook/commit/f7f2eff1e90188cd3e5f536a6cd2311ab6e99cf6))
* **skills:** add visual-antislop-gate — rendered structural slop audit, Sculptor pass, screenshot critic (#810) ([02827be](https://github.com/misty-step/spellbook/commit/02827be0cbf5848f8d6809df0bd77b5302c4f39b))
* **gemini-decision-1:** calibrated --boundary d192 and --boundary design-slop (#811) ([71cd840](https://github.com/misty-step/spellbook/commit/71cd840119fa2aa000aad43963848f5b1700189a))
* **bin:** openrouter-tts + RADAR provider fallback cascades for decisions and images (#812) ([faf34da](https://github.com/misty-step/spellbook/commit/faf34da278725576523d5b453663923d24b55867))
* **gemini-decision-1:** promote liquid/d1.3-ultra to text cascade primary (#813) ([b183680](https://github.com/misty-step/spellbook/commit/b18368031fb4083cab624ddaf821b2b5e0d152ac))
* **bin:** scoped OpenRouter keys per tool + phonetic Marin pronunciation (Wave P1) (#814) ([4805670](https://github.com/misty-step/spellbook/commit/48056708a01c7cc2d2cccaedd4910646d82b7465))
* **site:** present the 15-skill library without presets; tell the truth in docs ([e6557eb](https://github.com/misty-step/spellbook/commit/e6557ebce9dd1d24e79189bebdc82fd9ba465a72))
* **verify:** replace ritual checklist with one goal-driven, delta-scoped skill ([cff1ff7](https://github.com/misty-step/spellbook/commit/cff1ff77a2a58df2360c7e50f01a6d28e2bbb0d9))
* **design:** give designers creative control and check real interactions ([6e11a75](https://github.com/misty-step/spellbook/commit/6e11a75fd3a6bab42fcde928390a7275678c4c7f))

### Bug Fixes

* **misty-check:** fail closed on incomplete observability scans, accept /api/health in the baseline (#760) ([8ac6126](https://github.com/misty-step/spellbook/commit/8ac6126e3f941b4ca90e8bd28c3e88ed51450477))
* **site:** conform /healthz and /api/health to the observability health contract (#765) ([331218e](https://github.com/misty-step/spellbook/commit/331218e720e066d05960794a0aa7fba6ba610e8f))
* **gemini-decision-1:** call OpenRouter Decisions API; vendor ayghri/i-have-adhd (#807) ([3badc8f](https://github.com/misty-step/spellbook/commit/3badc8fe79dd10006442d9d2da5fb06ace53ca0e))
# [0.5.11](https://github.com/misty-step/spellbook/compare/v0.5.10...v0.5.11) (2026-11-23)
<!-- landmark:protected-release previous=v0.5.10 source=8d77ab92f314b2ce6231476d21a1312291c302e6a430c3c3945b51bfa8a5af93 -->

### Features

* **method:** embody effortless Folio-reconcile loop, explicit state machines, and DST (#752) ([1296955](https://github.com/misty-step/spellbook/commit/12969553968b25446f0a10df9d022eb48e1c9765))
# [0.5.10](https://github.com/misty-step/mistystack/compare/v0.5.9...v0.5.10) (2026-11-23)
<!-- landmark:protected-release previous=v0.5.9 source=caa35e86cf7af1a81c19e1f2f7b2a6cf83cd2291098a62a430782b4611112ef1 -->

### Features

* **method:** codify 3-Layer Intent Stack and surface-class advisory checks (#750) ([3ce5eec](https://github.com/misty-step/mistystack/commit/3ce5eece9e6075b684dad036f7cdc438a7427bd8))
# [0.5.9](https://github.com/misty-step/mistystack/compare/v0.5.8...v0.5.9) (2026-11-23)
<!-- landmark:protected-release previous=v0.5.8 source=911c5a54161bbeddad7a4786b47b33ffd2f3dbac380ba2f91b163d6acb5d7b88 -->

### Features

* **method:** canonize Active Folio as core operating principle (#748) ([2b58220](https://github.com/misty-step/mistystack/commit/2b58220e80bff8761017037a61ff52287e84c4a7))
# [0.5.8](https://github.com/misty-step/mistystack/compare/v0.5.7...v0.5.8) (2026-11-21)
<!-- landmark:protected-release previous=v0.5.7 source=55e7d1f9ec4e9ef765200d338db38c2adb8076068af43b3890542b2347eb6651 -->

### Features

* **friction:** qualify native Pi RPC completion capture (MIS-1218 s1) (#729) ([de34f7a](https://github.com/misty-step/mistystack/commit/de34f7aedef8a35313da2c924ecc2c1e3685a79d))

### Bug Fixes

* **friction:** qualify Codex subagents and Misty completion journeys (#731) ([498c42e](https://github.com/misty-step/mistystack/commit/498c42e5f7cb238495601ffa6912b34db90b0a29))
* **context:** route agent work through authorized context (#738) ([86403fd](https://github.com/misty-step/mistystack/commit/86403fd11635b8bb17a27cefbcd79563afb6b472))
* **context:** honor explicit source intent for personal material (#739) ([747395b](https://github.com/misty-step/mistystack/commit/747395b235b0af80f70ee488d696b938bd6fe0db))
# [0.5.7](https://github.com/misty-step/mistystack/compare/v0.5.6...v0.5.7) (2026-11-16)
<!-- landmark:protected-release previous=v0.5.6 source=8b87cf5c5b66d8447b0db7a1d1665f9783412cbc7786e1384e08904bc05bb9a5 -->

### Features

* **coordinator:** one Herdr space per project with Ownership and Understanding tabs (#715) ([f70d1f6](https://github.com/misty-step/mistystack/commit/f70d1f66ccd4aaecfa4cad1cd788dae269107d4b))
* **roles:** one provisioning card for harness, model class and effort (#716) ([a8e06ee](https://github.com/misty-step/mistystack/commit/a8e06ee5e3faebd97ce2c46c9e8e3c67ab623992))
* **recompile:** rebuild seat inputs, round triggers and a grading protocol (#717) ([22b7938](https://github.com/misty-step/mistystack/commit/22b7938cc5e94f031ce668bd16ab1ee969c9aff4))

### Bug Fixes

* **herdr:** message a done agent that is still in the foreground (#718) ([b94c4d5](https://github.com/misty-step/mistystack/commit/b94c4d55e4c3bce1132f20b86722a173b8da542b))
* **coordinator:** launch owners without --keep (#720) ([5cf8dd0](https://github.com/misty-step/mistystack/commit/5cf8dd0d803e62e339323a8f662b741c09b17ea2))
* **herdr:** send to a done agent only when its terminal is not kept (#721) ([6d95d94](https://github.com/misty-step/mistystack/commit/6d95d949bdaac285524d04b0c3b507414655d368))
# [0.5.6](https://github.com/misty-step/mistystack/compare/v0.5.5...v0.5.6) (2026-11-15)
<!-- landmark:protected-release previous=v0.5.5 source=63446a8484b1a7cc537e876923946b6f2386ca52266b4aa9f3412ab25340b06e -->

### Features

* **skills:** add explicit coordinator role for Chief of Staff and project owners ([fd30cb5](https://github.com/misty-step/mistystack/commit/fd30cb5a8b2cca6ab9488bf23ae735fcf908447f))

### Bug Fixes

* **skills:** simplify coordinator and send only to live agents ([bb49a7a](https://github.com/misty-step/mistystack/commit/bb49a7ae062e50f75a820abb14ea076ea6133bdf))
# [0.5.5](https://github.com/misty-step/mistystack/compare/v0.5.4...v0.5.5) (2026-11-15)
<!-- landmark:protected-release previous=v0.5.4 source=60a9597092be35a7bda74c2f6190680c522cc4b68c8b26c91e04902d3f8ecdb3 -->

### Features

* **skills:** explain and defend system design from evidence (#710) ([b78a1d6](https://github.com/misty-step/mistystack/commit/b78a1d6d04e609b19305d7e0d87181bf68837ef0))
# [0.5.4](https://github.com/misty-step/mistystack/compare/v0.5.3...v0.5.4) (2026-11-15)
<!-- landmark:protected-release previous=v0.5.3 source=0faab81085036202f190789da6c4213f68a40dd24fc4931a1278c1fcd10852c1 -->

### Bug Fixes

* **verification:** keep verification procedures with installed guidance (#708) ([732d4b9](https://github.com/misty-step/mistystack/commit/732d4b9eee9c1241393862bd58b06ff418bee175))
# [0.5.3](https://github.com/misty-step/mistystack/compare/v0.5.2...v0.5.3) (2026-11-15)
<!-- landmark:protected-release previous=v0.5.2 source=29a17030267e5f03af7a493904648731c8d3890be9ac1c6b6a22fdccab6f26dc -->

### Features

* **skills:** separate context vaults from executable guidance (#706) ([444edb9](https://github.com/misty-step/mistystack/commit/444edb91ee87738f28532428f12454c55112f8b9))
# [0.5.2](https://github.com/misty-step/mistystack/compare/v0.5.1...v0.5.2) (2026-11-14)
<!-- landmark:protected-release previous=v0.5.1 source=6ffb69b16666901031107c4f5b9d1c4d1b109e0044eb0719052a09789620e356 -->

### Features

* **check:** enforce ADR 0029 verification contract and verified cursor (#704) ([8ccd2ed](https://github.com/misty-step/mistystack/commit/8ccd2eda252d333ed629fd75e7edb64683273256))

### Bug Fixes

* **antigravity:** align cloud resource skill discovery note with live ACE VM behavior (#703) ([2b57653](https://github.com/misty-step/mistystack/commit/2b576536c0487e3c6e57f66e5612356e43e535e3))
# [0.5.1](https://github.com/misty-step/mistystack/compare/v0.5.0...v0.5.1) (2026-11-14)
<!-- landmark:protected-release previous=v0.5.0 source=3aa294a061dcbe3e8dedeff31d9dab63745fd9c511d8325187d52431fde5d399 -->

### Bug Fixes

* **design,spec:** enforce SPEC.md and DESIGN.md homeostasis on UI slices (#697) ([57503c4](https://github.com/misty-step/mistystack/commit/57503c4f2490f300e9f60b59bb9d4015f9176d6c))
# [0.5.0](https://github.com/misty-step/mistystack/compare/v0.4.0...v0.5.0) (2026-11-14)
<!-- landmark:protected-release previous=v0.4.0 source=db6423fc68c920256b3449539b4a395d8a4e38da18e7c0162fa6ed5290ff5c8c -->

### BREAKING CHANGES

* **spec:** make SPEC.md the declarative target state and fold DOMAIN.md and USER_STORIES.md (#694) ([4f262a2](https://github.com/misty-step/mistystack/commit/4f262a2c26324503a3d24c53e3ece13abbc45185))

### Features

* **antigravity:** add native Antigravity plugin and self-bootstrapping cloud core (#695) ([81b7a5a](https://github.com/misty-step/mistystack/commit/81b7a5a9da95d2037e2d60a7a75ce18b4cdcfb9b))
# [0.4.0](https://github.com/misty-step/mistystack/compare/v0.3.25...v0.4.0) (2026-11-13)
<!-- landmark:protected-release previous=v0.3.25 source=aa43cec7bcceb54309514ec47a1b93d007ce9c1e6245569cc84207c9fbb70f9e -->

### BREAKING CHANGES

* **method:** make the method one page and stop vendoring pstack (#690) ([5341a5c](https://github.com/misty-step/mistystack/commit/5341a5c88fddc69559bff2e5026e3793efc1a42c))
* drop OMP support and add the deepen skill (#692) ([8939d48](https://github.com/misty-step/mistystack/commit/8939d4873eda1e46dceed5c550f06fc8fb815837))

### Features

* **skills:** codify first-principles draft rewrite before proof (#691) ([a8c877e](https://github.com/misty-step/mistystack/commit/a8c877edff14408338b7908618529ea24593556f))
# [0.3.25](https://github.com/misty-step/mistystack/compare/v0.3.24...v0.3.25) (2026-11-07)
<!-- landmark:protected-release previous=v0.3.24 source=49035cca0fa15c9e84f4cf6c282cec4dcfc7e52e66f1efec46472f4f50391c24 -->

### Bug Fixes

* **skills:** preserve task comprehension and qualified conclusions (#685) ([49cca01](https://github.com/misty-step/mistystack/commit/49cca01436aed9fd3ebb4d4773d30388904952bd))
# [0.3.24](https://github.com/misty-step/mistystack/compare/v0.3.23...v0.3.24) (2026-11-06)
<!-- landmark:protected-release previous=v0.3.23 source=8cc438bfc925af1cf636952174aaf6d872f3d380a8ee823ad60b64030856af59 -->

### Features

* vendor Warp merge-risk and conflict skills ([a84f585](https://github.com/misty-step/mistystack/commit/a84f5851d32f12a66b59d4348f199579d941f35b))
* **site:** adopt the locked Misty Step identity ([d336151](https://github.com/misty-step/mistystack/commit/d336151fa3629a5a1678f6c79a8ee81cebf3b701))
# [0.3.23](https://github.com/misty-step/mistystack/compare/v0.3.22...v0.3.23) (2026-11-06)
<!-- landmark:protected-release previous=v0.3.22 source=e2da65dcfa87a224fe8bc5b5df9ab757f299b934a65db14b2a59be5504205ec0 -->

### Features

* **skills:** route orient, look-back, supervise and explain intents ([9d5f39a](https://github.com/misty-step/mistystack/commit/9d5f39a38446f7bb5600d47c05831cbd674d7c53))
* **site:** find preferred skills with Jev-ranked relevance ([5f19b0c](https://github.com/misty-step/mistystack/commit/5f19b0c2ad313b32a7a9c1df3246471edfa64682))

### Bug Fixes

* **site:** let the first finder release deploy before its secret exists ([6b9e5b6](https://github.com/misty-step/mistystack/commit/6b9e5b6832d8d07ce5f4e50c822aca4ca1eacee8))
# [0.3.22](https://github.com/misty-step/mistystack/compare/v0.3.21...v0.3.22) (2026-11-06)
<!-- landmark:protected-release previous=v0.3.21 source=bdf8b5584cec2b2285d8d0a609ddfd8ed82190d07ed56f3f157459e56340f557 -->

### Features

* **skills:** route shaping through vendored Pocock grilling skills ([36119c4](https://github.com/misty-step/mistystack/commit/36119c46016d1b21da0f6c44e3142920588934a9))

### Bug Fixes

* **scripts:** refuse Pocock lock paths outside skills/ before syncing ([ae5d5c6](https://github.com/misty-step/mistystack/commit/ae5d5c6ae9abb4dd314a10107898e8fbd1942a06))
# [0.3.21](https://github.com/misty-step/mistystack/compare/v0.3.20...v0.3.21) (2026-11-04)
<!-- landmark:protected-release previous=v0.3.20 source=bf16c4805cb9b8208868a473312d0b5cf40c812062eaa0b395a5f9ab0f5c35b6 -->

### Features

* **method:** compose small programs and define conformance ([0bcc4a1](https://github.com/misty-step/mistystack/commit/0bcc4a131c526e9204b8903d230487a4ffa9c777))
# [0.3.20](https://github.com/misty-step/mistystack/compare/v0.3.19...v0.3.20) (2026-11-03)
<!-- landmark:protected-release previous=v0.3.19 source=472eae2728cd1fbe73579b52815ae4de42b999d860a7efd6f26f03e2de2ff91b -->

### Bug Fixes

* **pstack:** trim portability swaps and harden sync checks (#668) ([1d7a630](https://github.com/misty-step/mistystack/commit/1d7a630e135c82e855eb26b77dc116d138cbc89f))
# [0.3.19](https://github.com/misty-step/mistystack/compare/v0.3.18...v0.3.19) (2026-11-03)
<!-- landmark:protected-release previous=v0.3.18 source=0df97ccff7ba90e5185f84a6cba202f2783011a73b6bbb2b8fc583a42d25a30b -->

### Features

* **method:** adopt pstack as the foundation (#667) ([f74a5e1](https://github.com/misty-step/mistystack/commit/f74a5e1e541cfbbd7d6413b870b791fb858362e3))
* verify live changes and supervise open-ended delivery ([e9c822c](https://github.com/misty-step/mistystack/commit/e9c822c1b9ea386223308510297498c80497dd25))

### Bug Fixes

* **misty:** restore owner intent and completion guardrails (#666) ([a28daa2](https://github.com/misty-step/mistystack/commit/a28daa287ed41ca6b31903294a559203d5da5756))
# [0.3.18](https://github.com/misty-step/mistystack/compare/v0.3.17...v0.3.18) (2026-11-02)
<!-- landmark:protected-release previous=v0.3.17 source=38c12779a0440f86d3f090714a743b42cd64111b5c2393983df0d0e27d082cce -->

### Bug Fixes

* **site:** render decision status badges as plain text (#649) ([cdcd40b](https://github.com/misty-step/mistystack/commit/cdcd40b327401ae8c9b0831c7a6e5a7f7980157c))
* **skills:** narrow audit triggers and clarify tracker ownership (#652) ([e0277e6](https://github.com/misty-step/mistystack/commit/e0277e6449e261c56dbea014e0e1f47430ba998f))
* **method:** close step-one audit followups (#655) ([99d5379](https://github.com/misty-step/mistystack/commit/99d5379ccf1b6d63f85e8030df697ecd50424794))
# [0.3.17](https://github.com/misty-step/mistystack/compare/v0.3.16...v0.3.17) (2026-11-02)
<!-- landmark:protected-release previous=v0.3.16 source=3426766bb758389c40f7f9d7f06be9635a4b938cf1fc24e0a29cb3e286dfcd1d -->

### Features

* **forge:** GitHub hosts code and PRs; Linear tracks work (#645) ([251b67b](https://github.com/misty-step/mistystack/commit/251b67b2e176451f5c88f6a540bb1c2d15cce1bb))
# [0.3.16](https://github.com/misty-step/mistystack/compare/v0.3.15...v0.3.16) (2026-10-31)
<!-- landmark:protected-release previous=v0.3.15 source=3a9b28cd63c7c6ea7a2c40159e58aac5f45548db8752805b29ad478e26cf30a7 -->

### Features

* **forge:** migrate tickets and backlog to Entire trails (#637) ([7e8b65a](https://github.com/misty-step/mistystack/commit/7e8b65a273dd0f17559fdff26d4b7dfaf5090b6b))
# [0.3.15](https://github.com/misty-step/mistystack/compare/v0.3.14...v0.3.15) (2026-10-31)
<!-- landmark:protected-release previous=v0.3.14 source=edcbf07be2d9999436fa8ababc20aaa5f24ad5e03eea22a377b22525d7933666 -->

### Features

* **ship-loop:** preserve rounds through the Entire cutover (#636) ([ecdb9ea](https://github.com/misty-step/mistystack/commit/ecdb9eac94f5d845547643b1ce18dc5f658c847a))
# [0.3.14](https://github.com/misty-step/mistystack/compare/v0.3.13...v0.3.14) (2026-10-30)
<!-- landmark:protected-release previous=v0.3.13 source=cb411f388564ef1780837bfeb4c5f488f2d5ece9af0d552561d562ba314f0dec -->

### Features

* **recompile:** monthly rebuild review from the vision (#634) ([3969127](https://github.com/misty-step/mistystack/commit/3969127be6bd9d6d7430c155cad4ccdcc1d96afc))
# [0.3.13](https://github.com/misty-step/mistystack/compare/v0.3.12...v0.3.13) (2026-10-30)
<!-- landmark:protected-release previous=v0.3.12 source=89a9a1d9f990450f8ae57c40947f73be2ec7e160e082a15352978907d850f35b -->

### Bug Fixes

* **principles:** resolve re-review blockers from f7e4a8d (#624) ([f45c9cb](https://github.com/misty-step/mistystack/commit/f45c9cb23a6abf2a85893b223db08be74923097a))
# [0.3.12](https://github.com/misty-step/mistystack/compare/v0.3.11...v0.3.12) (2026-10-30)
<!-- landmark:protected-release previous=v0.3.11 source=47c33b54dbfa64bfeea12f94784ca55f6a40766955fa2a8f195c8fb0bfdc8acb -->

### Features

* **site:** publish stack.mistystep.io in the locked Misty Step identity (#625) ([b93eb4b](https://github.com/misty-step/mistystack/commit/b93eb4bb026d8b799ad559043cd89e3aab6dd711))
# [0.3.11](https://github.com/misty-step/mistystack/compare/v0.3.10...v0.3.11) (2026-10-29)
<!-- landmark:protected-release previous=v0.3.10 source=cbb2b721356588cd0ada8afdcba263543aeb6dba67ea76fe839a8d02f261fe27 -->

### Features

* **principles:** adopt Scholar's pstack picks and make Grug a core design lens (#619) ([f7e4a8d](https://github.com/misty-step/mistystack/commit/f7e4a8d0985a19bba4c1967810ffb312a8a8aff7))
# [0.3.10](https://github.com/misty-step/mistystack/compare/v0.3.9...v0.3.10) (2026-10-29)
<!-- landmark:protected-release previous=v0.3.9 source=7dab980f7d517440ccd06e3b67477bfdb0394f48346be6aff6b18563237314f8 -->

### Bug Fixes

* **placement:** name environment differences once in harness notes (#613) ([229d831](https://github.com/misty-step/mistystack/commit/229d831628b9947d9e7324e8292985c332112650))
# [0.3.9](https://github.com/misty-step/mistystack/compare/v0.3.8...v0.3.9) (2026-10-29)
<!-- landmark:protected-release previous=v0.3.8 source=1d91382ee4965fbf60faa34c3c87b8d75baba84e6f3953758a81ab7399aead10 -->

### Bug Fixes

* **placement:** keep working environments in harness notes so Grok Bots use Boat without Tern+OMP (#610) ([7a12f90](https://github.com/misty-step/mistystack/commit/7a12f903f1f21d0ad22bb919978eae5646fab915))
# [0.3.8](https://github.com/misty-step/mistystack/compare/v0.3.7...v0.3.8) (2026-10-29)
<!-- landmark:protected-release previous=v0.3.7 source=8141300c01bdd1b4163bbce555b3356fd844fc25bfce7b543a03110a9e8c2018 -->

### Bug Fixes

* **boat-workers:** bound worker lifetime and clarify browser, egress and CLI steps (#605) ([bdb8435](https://github.com/misty-step/mistystack/commit/bdb84352c7ac2fff6ac174ec677d3ad487914aaf))
# [0.3.7](https://github.com/misty-step/mistystack/compare/v0.3.6...v0.3.7) (2026-10-29)
<!-- landmark:protected-release previous=v0.3.6 source=66a504a3d0c363bce81a3204630f27c4749463d921e1c230b018c4a56a4b9961 -->

### Features

* **execution:** develop in Tern+OMP and run isolated work on Boat workers (#602) ([e0fb2d1](https://github.com/misty-step/mistystack/commit/e0fb2d134996c87c9e8b6dd4e1d7a814240eddf4))
# [0.3.6](https://github.com/misty-step/mistystack/compare/v0.3.5...v0.3.6) (2026-10-29)
<!-- landmark:protected-release previous=v0.3.5 source=f2a9f04610d0249d8b33afef741d1412e18f5f46d668734b0a32355de459ee80 -->

### Bug Fixes

* **codex:** current rigor model defaults and native hook trust steps (#597) ([7ea333b](https://github.com/misty-step/mistystack/commit/7ea333bb6bb4cbac60efecf51997115775de58cd))
# [0.3.5](https://github.com/misty-step/mistystack/compare/v0.3.4...v0.3.5) (2026-10-29)
<!-- landmark:protected-release previous=v0.3.4 source=149abeafa5010727adec2bf50e8b7a9dcfffbf606f2f0d63aa16cc41f58eb849 -->

### Features

* load shared method through native harness adapters (#593) ([c02055e](https://github.com/misty-step/mistystack/commit/c02055e460b572cb38c5a0695b37333559467aed))
# [0.3.4](https://github.com/misty-step/mistystack/compare/v0.3.3...v0.3.4) (2026-10-28)
<!-- landmark:protected-release previous=v0.3.3 source=c5ff4de48694f3a19b082082618c84f9b90d010b8f43b374bf245c4744b30b0e -->

### Bug Fixes

* **skills:** preserve JSON string dates in metadata (#589) ([1334c55](https://github.com/misty-step/mistystack/commit/1334c553deb0b75a00e4529b5f4e1eeab6f4e9da))
# [0.3.3](https://github.com/misty-step/mistystack/compare/v0.3.2...v0.3.3) (2026-10-28)
<!-- landmark:protected-release previous=v0.3.2 source=e1146cf6eb411d110d30cf23dc2625092f0673e66c15ec2ba41c514a5ecdd22e -->

### Features

* **design:** unify UI method and real-surface review (#575) ([87cf1fb](https://github.com/misty-step/mistystack/commit/87cf1fbd3c7895d6f11d5efd4a563b68492d079b))
# [0.3.2](https://github.com/misty-step/mistystack/compare/v0.3.1...v0.3.2) (2026-10-28)
<!-- landmark:protected-release previous=v0.3.1 source=1a4eb4078d33206cee4e15114d47232d11df009e49aa964719dccd3ca4b6ffd5 -->

### Features

* **skills:** rebuild OMP shipping workflows (#578) ([a8c2cc6](https://github.com/misty-step/mistystack/commit/a8c2cc6af2f3810a379dcf56bcdc1e5fc39ee644))
# [0.3.1](https://github.com/misty-step/mistystack/compare/v0.3.0...v0.3.1) (2026-10-28)
<!-- landmark:protected-release previous=v0.3.0 source=bb88a94cb56dcb3249cd147adb921c1cb91590225d3117dd69274c6d647bdb88 -->

### Features

* add foundation audit and OMP setup method (#577) ([3edf06d](https://github.com/misty-step/mistystack/commit/3edf06d7408c74dac229e2cd6247a41ef299a199))
# [0.3.0](https://github.com/misty-step/mistystack/compare/v0.2.49...v0.3.0) (2026-10-28)
<!-- landmark:protected-release previous=v0.2.49 source=2e509d4bb894de23d1ddad1b2d0f41f5487f6ec2dbda59806055f191abc6d14a -->

### BREAKING CHANGES

* make mistystack an OMP-only method plugin (#580) ([26f4a5c](https://github.com/misty-step/mistystack/commit/26f4a5cae47d184dbee150005f3990379e0e01b7))

### Features

* add the OMP method plugin kernel (#579) ([0c2fca0](https://github.com/misty-step/mistystack/commit/0c2fca0b79283fba2d63bdf3191827b4b0583ba2))
* **skills:** unify shaping, writing, agent design, and research (#576) ([d61f40c](https://github.com/misty-step/mistystack/commit/d61f40c849a4fed66347bf060c8e4333ce1bcc91))
# [0.2.49](https://github.com/misty-step/mistystack/compare/v0.2.48...v0.2.49) (2026-10-28)
<!-- landmark:protected-release previous=v0.2.48 source=979d3ead165eae73a2a1e5307abec51e9098dbb913a07502fdd5040a1e1ee01b -->

### Bug Fixes

* **chief:** fetch stopped worker reports without whole snapshots (#571) ([97fd421](https://github.com/misty-step/mistystack/commit/97fd421dbbe7145678b08195c7c0ec8b552925c0))
# [0.2.48](https://github.com/misty-step/mistystack/compare/v0.2.47...v0.2.48) (2026-10-28)
<!-- landmark:protected-release previous=v0.2.47 source=9d8b39db99f1d7627a92b381554b7cf8b8881e032b07212e8ac209832f712740 -->

### Bug Fixes

* **chief:** publish live results only after successful SSH render (#564) ([51c79d2](https://github.com/misty-step/mistystack/commit/51c79d20ef3a560784fefe3ab78682e6daecd204))
# [0.2.47](https://github.com/misty-step/mistystack/compare/v0.2.46...v0.2.47) (2026-10-28)
<!-- landmark:protected-release previous=v0.2.46 source=b86ba0215b6b0b3e8281acf897aa3827f39e6074c50eb3f592bb3a5dcd3595e0 -->

### Bug Fixes

* **chief:** re-land first-boot seed with base-built tool migration ([9762175](https://github.com/misty-step/mistystack/commit/97621751bd12bfab1a06a26c7d67936c2b320706))
# [0.2.46](https://github.com/misty-step/mistystack/compare/v0.2.45...v0.2.46) (2026-10-28)
<!-- landmark:protected-release previous=v0.2.45 source=a920feacb3de53c639a3442daf1f2477af733a801867f942dbb0e3f2c85b626a -->

### Bug Fixes

* **chief:** allowlist stopped worker snapshot collection (#559) ([7823152](https://github.com/misty-step/mistystack/commit/782315219661539f593c521ed9afb0aff6159be1))
# [0.2.45](https://github.com/misty-step/mistystack/compare/v0.2.44...v0.2.45) (2026-10-28)
<!-- landmark:protected-release previous=v0.2.44 source=397dfdbaa856a0d4231bcbb658c7aa2e7e5a8641d5327fee2e2fb0dfc726a950 -->

### Bug Fixes

* **chief:** bound live worker collection without changing snapshots (#556) ([5bafc54](https://github.com/misty-step/mistystack/commit/5bafc5411143ea73fefebbac7daacfc5806e1d1b))
# [0.2.44](https://github.com/misty-step/mistystack/compare/v0.2.43...v0.2.44) (2026-10-28)
<!-- landmark:protected-release previous=v0.2.43 source=c480dbd6928bb1c5df02632031421fd794ff9698eea464a46afece694b21ac0b -->

### Bug Fixes

* **ship-loop:** carry against corresponding bases and refresh unreviewed heads (#535) ([c543c08](https://github.com/misty-step/mistystack/commit/c543c082bf272d167b910a277c53558ba05614ce))
# [0.2.43](https://github.com/misty-step/mistystack/compare/v0.2.42...v0.2.43) (2026-10-27)
<!-- landmark:protected-release previous=v0.2.42 source=58a152cd4383bfdb3fb6c26e5794a1127ccf12b5bb6bf10ecdccae14f8c9d3af -->

### Features

* **chief:** dispatch engineering tasks on isolated workers (#534) ([c768b84](https://github.com/misty-step/mistystack/commit/c768b848e4b2a9a1d5fa206e64fff6eeb667c4c1))

### Bug Fixes

* **release:** follow the harness to mistystack rename in the protected release check (#538) ([eb94af4](https://github.com/misty-step/mistystack/commit/eb94af41d254a5c7d168ea94886461511b3c4b02))
# [0.2.42](https://github.com/misty-step/mistystack/compare/v0.2.41...v0.2.42) (2026-10-26)
<!-- landmark:protected-release previous=v0.2.41 source=97d5dd52bbebe0a1273fc2ff7fea58b8a6e70b5f97c95a717daacbcb6ecc63cf -->

### Features

* add chief and OMP bootstrap guidance (#526) ([8a10c73](https://github.com/misty-step/mistystack/commit/8a10c73c96d011c250a0cdcdef1ef4ca27ee883c))
# [0.2.41](https://github.com/misty-step/harness/compare/v0.2.40...v0.2.41) (2026-10-24)
<!-- landmark:protected-release previous=v0.2.40 source=8fb049f710aa9fff597e462ba2fc1bec41d04dcb24a812f76b5dff8119177f42 -->

### Features

* **t3-access:** renew approved read-only watcher grants (#512) ([2058563](https://github.com/misty-step/harness/commit/2058563c85e4e7793c4210af966381e23e4e3fc3))
# [0.2.40](https://github.com/misty-step/harness/compare/v0.2.39...v0.2.40) (2026-10-24)
<!-- landmark:protected-release previous=v0.2.39 source=ec3443b0608182d497e4972d00c7e581d19d4d70ca6270a6aac27878893027b2 -->

### Features

* **pi:** default to DeepSeek V4.1 Flash 1017 and retire account pools (#520) ([f4c3bbf](https://github.com/misty-step/harness/commit/f4c3bbfc245d96985020b1c527e98f6799093f65))
# [0.2.39](https://github.com/misty-step/harness/compare/v0.2.38...v0.2.39) (2026-10-23)
<!-- landmark:protected-release previous=v0.2.38 source=b869e702d3bd8d631448e40d50a2a545fc0b6e99f7d47605998108ad02eadd11 -->

### Features

* **accounts:** plain and pull hosts, reader-payload/pull-report, restore keepalive (#507) ([f02875d](https://github.com/misty-step/harness/commit/f02875d41cba9346e37ceb3346b0d18bab2c5e5b))
# [0.2.38](https://github.com/misty-step/harness/compare/v0.2.37...v0.2.38) (2026-10-23)
<!-- landmark:protected-release previous=v0.2.37 source=0de2faf54d7bb45a00e4c361e4613335651a602e642e0688775a0e9dc1c84c97 -->

### Features

* **accounts:** report fresh room transitions to Home (#496) ([e2c61af](https://github.com/misty-step/harness/commit/e2c61af7fab2e02cc449c740ad0d84b6c1720068))
# [0.2.37](https://github.com/misty-step/harness/compare/v0.2.36...v0.2.37) (2026-10-23)
<!-- landmark:protected-release previous=v0.2.36 source=8a04e2ae94907acb88ba1dbb45303d5acad6fe02dfb0fc985f4c8cd16074c25c -->

### Features

* route T3 commands through existing SSH hops (#505) ([7925e0e](https://github.com/misty-step/harness/commit/7925e0ee03179dc50fc01fc8cf1a244208a52ed4))
# [0.2.36](https://github.com/misty-step/harness/compare/v0.2.35...v0.2.36) (2026-10-23)
<!-- landmark:protected-release previous=v0.2.35 source=b826c4907976158f940d840a7a020b2eb31ce566d08001085f1a3a145e85f0d6 -->

### Features

* add scriptable T3 access and health notifications (#498) ([f834c2b](https://github.com/misty-step/harness/commit/f834c2b7e7e702f2ddf0e9b662bf0f4e7315c7d0))
* use existing native MCP profiles and SOCKS transport (#502) ([2e7cc0c](https://github.com/misty-step/harness/commit/2e7cc0c3ad1d2f71834ffdfab8bdcfa8016b643a))
# [0.2.35](https://github.com/misty-step/harness/compare/v0.2.34...v0.2.35) (2026-10-23)
<!-- landmark:protected-release previous=v0.2.34 source=e1166171c54420e7611968eb0434362a7e6938f8e3300b862df3a5a0bf2ff6a8 -->

### Features

* **accounts:** expose canonical T3 roster and credential references (#494) ([4feea8c](https://github.com/misty-step/harness/commit/4feea8c3c91a26ec68aebf496ad4c2e01136cb1e))

### Bug Fixes

* **guidance:** route accounts from fresh Upkeep evidence (#493) ([3c12e11](https://github.com/misty-step/harness/commit/3c12e1178e8bb45bab4fa25e5adbb827e9e70dfc))
# [0.2.34](https://github.com/misty-step/harness/compare/v0.2.33...v0.2.34) (2026-10-22)
<!-- landmark:protected-release previous=v0.2.33 source=d2de1b35cadd84cf41d05cf869e0e91f1e389e5c51c1ee784dca5dadd0550557 -->

### Features

* **agent-config:** remote-run CLI for exe.dev VMs and Hetzner builds (#476) ([4e076de](https://github.com/misty-step/harness/commit/4e076de397ad8526c982d6a15c90c0ac51d41c08))
# [0.2.33](https://github.com/misty-step/harness/compare/v0.2.32...v0.2.33) (2026-10-22)
<!-- landmark:protected-release previous=v0.2.32 source=1b4a0d12095bbedbab1384e8821e6447536d9e93bbbc98fb8a1a5814dada02f0 -->

### Bug Fixes

* **claude:** leave AskUserQuestion and ExitPlanMode to the harness (#480) ([bf8e8dc](https://github.com/misty-step/harness/commit/bf8e8dc36929101e8d872149e0d8cb94c7049344))
# [0.2.32](https://github.com/misty-step/harness/compare/v0.2.31...v0.2.32) (2026-10-22)
<!-- landmark:protected-release previous=v0.2.31 source=b832f151db47e06068edd22fcb26ffe01e676aa863a00c26628a52a15911f3e6 -->

### Bug Fixes

* **claude:** refuse unanswerable approval requests instead of stalling delegated runs (#477) ([da2da73](https://github.com/misty-step/harness/commit/da2da736f5ae0d4e167485f048baef41dfae25f2))
# [0.2.31](https://github.com/misty-step/harness/compare/v0.2.30...v0.2.31) (2026-10-22)
<!-- landmark:protected-release previous=v0.2.30 source=d256619231c455e1b9835efb189a951250b61307cb637248d3ef8c7de46a3b20 -->

### Features

* **guard:** refuse host-affecting shell commands on workstations (#474) ([06cc127](https://github.com/misty-step/harness/commit/06cc12724ead0a096bec7592cfaf0ba813789f8d))
# [0.2.30](https://github.com/misty-step/harness/compare/v0.2.29...v0.2.30) (2026-10-22)
<!-- landmark:protected-release previous=v0.2.29 source=ef360057bca06138151be749457bd5ade976232ec56570f9274c47f9fbc9a182 -->

### Features

* **guidance:** run development, QA and builds remotely first (#471) ([3c9e199](https://github.com/misty-step/harness/commit/3c9e199e9e56ed26d6c871b930d1828eae000aaa))
# [0.2.29](https://github.com/misty-step/harness/compare/v0.2.28...v0.2.29) (2026-10-22)
<!-- landmark:protected-release previous=v0.2.28 source=aa757cad9099ff6e859559c439388980374c72cfac0d83213de23bfd0d4239ff -->

### Bug Fixes

* **lage:** return a compact result for inline rendering (#464) ([d50d76d](https://github.com/misty-step/harness/commit/d50d76d6660e905685bd705b0ff6fc1bf447ca23))
# [0.2.28](https://github.com/misty-step/harness/compare/v0.2.27...v0.2.28) (2026-10-21)
<!-- landmark:protected-release previous=v0.2.27 source=5d71dd6ddd9332ac200907d5d5e2014fc32ed1387b5db8a9ca74311cbecc0c22 -->

### Features

* **notes:** publish isolated concurrent changes (#461) ([1226661](https://github.com/misty-step/harness/commit/1226661f4897f0003c4f73c569d2391117a0a29b))
# [0.2.27](https://github.com/misty-step/harness/compare/v0.2.26...v0.2.27) (2026-10-21)
<!-- landmark:protected-release previous=v0.2.26 source=f59d1f07678b80a7906b71f432a7a8fd899434ada8f8f16effeb0741435953c2 -->

### Features

* **ship-loop:** keep PR review rounds in a comment ledger (#454) ([75063ec](https://github.com/misty-step/harness/commit/75063ec9023016a63210170cf363e20f70c34990))
# [0.2.26](https://github.com/misty-step/harness/compare/v0.2.25...v0.2.26) (2026-10-21)
<!-- landmark:protected-release previous=v0.2.25 source=8e67f2d4ba86e1efffa54f6cee2ac52da6893d1200641fd8d2d491fae62440f9 -->

### Bug Fixes

* **qa:** scope verification to the changed user path (#455) ([0e7f455](https://github.com/misty-step/harness/commit/0e7f455f4a178e408f484fb35e385343897ae39e))
# [0.2.25](https://github.com/misty-step/harness/compare/v0.2.24...v0.2.25) (2026-10-21)
<!-- landmark:protected-release previous=v0.2.24 source=50d5cbf2fbc9fe2a2c46ca62fdb890fcd464570b52566cd8779ec27e1ac43732 -->

### Bug Fixes

* **review:** bound fix rounds behind judge rulings (#450) ([ae3d68d](https://github.com/misty-step/harness/commit/ae3d68dbb0a9866dae6c2ee517107dd1691bb776))
# [0.2.24](https://github.com/misty-step/harness/compare/v0.2.23...v0.2.24) (2026-10-21)
<!-- landmark:protected-release previous=v0.2.23 source=5c99739dd17ef85fe73a4ac4d4fe2cdd7de60957837a587ddf4940f78c850c7b -->

### Features

* **heartbeat:** dispatch named roster successions automatically (#441) ([67c95b3](https://github.com/misty-step/harness/commit/67c95b3b294ad903531393442875d9aa8d05a3ff))
# [0.2.23](https://github.com/misty-step/harness/compare/v0.2.22...v0.2.23) (2026-10-21)
<!-- landmark:protected-release previous=v0.2.22 source=939212e181770bca37de0d61b42aff6089eae871f3a6e6b3c1c3b08362363d0b -->

### Bug Fixes

* **verify:** request raw native guidance heading (#438) ([3a8b528](https://github.com/misty-step/harness/commit/3a8b528d67bd7a145c8f9917407701ddaab5237e))
# [0.2.22](https://github.com/misty-step/harness/compare/v0.2.21...v0.2.22) (2026-10-21)
<!-- landmark:protected-release previous=v0.2.21 source=edcee4e0598a8f0354cdf02d7f77c8cb7028af2f7b2d3d57b5694037fbf9e955 -->

### Features

* **t3:** hand oversized lanes to a successor thread (#419) ([50f26c3](https://github.com/misty-step/harness/commit/50f26c3b0ad5fb29c943137e3714d1a8e12b9752))
# [0.2.21](https://github.com/misty-step/harness/compare/v0.2.20...v0.2.21) (2026-10-21)
<!-- landmark:protected-release previous=v0.2.20 source=994e88247f8b05ff611f487ab3cacc67b10861c4a5aa53ae2a43a2301b7230cc -->

### Features

* **t3-pool:** restrict recovery to Home-named lanes and children (#420) ([2e64595](https://github.com/misty-step/harness/commit/2e64595c802c20b1dcf288c35c3de4576422bbdc))
# [0.2.20](https://github.com/misty-step/harness/compare/v0.2.19...v0.2.20) (2026-10-21)
<!-- landmark:protected-release previous=v0.2.19 source=c393b64b2ed0656f35c9defb447fdf89f377a6d4547fe464b99d808a863a9f28 -->

### Features

* **agents:** lead full initiatives through small shippable PRs (#427) ([738a3c2](https://github.com/misty-step/harness/commit/738a3c2efce4c958f27c9c5568b5ebc9d4f4cf14))
# [0.2.19](https://github.com/misty-step/harness/compare/v0.2.18...v0.2.19) (2026-10-21)
<!-- landmark:protected-release previous=v0.2.18 source=4894464aadbf39088f237a6ea76974b65ebd46fcbb4d22be236e991cc9e9dd1e -->

### Features

* canonicalize agent instructions and QA account policy (#426) ([a12f6df](https://github.com/misty-step/harness/commit/a12f6dfd9bc4ee5fd2773782e270747f1e363769))
# [0.2.18](https://github.com/misty-step/harness/compare/v0.2.17...v0.2.18) (2026-10-21)
<!-- landmark:protected-release previous=v0.2.17 source=c8600aac5112d0912d6f0f16b2a1bba1ac99fb4f015e93c271277973f46fb57b -->

### Bug Fixes

* require clickable review links and neutral professional design (#410) ([ec4229b](https://github.com/misty-step/harness/commit/ec4229babb201bb5180844ae1bb3a45c9d89fb2a))
# [0.2.17](https://github.com/misty-step/harness/compare/v0.2.16...v0.2.17) (2026-10-21)
<!-- landmark:protected-release previous=v0.2.16 source=cecf0d254cad18ffa6e215dc078a69980b8ab399d92af756d128c98dc8462f72 -->

### Features

* **guidance:** require real journeys and budget-sized WIP (#413) ([848f51a](https://github.com/misty-step/harness/commit/848f51aa74ca9da920827e923403e1edd105db76))
# [0.2.16](https://github.com/misty-step/harness/compare/v0.2.15...v0.2.16) (2026-10-21)
<!-- landmark:protected-release previous=v0.2.15 source=f3ac304b422f10cdc20a2593a60eb44d162a2b14eb0f1bf44a2c0902d60dfe7f -->

### Features

* **verify:** add verify-harness operator verification skill (#414) ([9dc76ee](https://github.com/misty-step/harness/commit/9dc76ee89eb41828f30563d201e4e1bc77a48cc9))
# [0.2.15](https://github.com/misty-step/harness/compare/v0.2.14...v0.2.15) (2026-10-20)
<!-- landmark:protected-release previous=v0.2.14 source=e01b292698a950955adbd94394ffe77c2ea109976527b9fa99543bb6abb076ca -->

### Features

* **t3:** pool accounts after usage limits (#402) ([fcb87f2](https://github.com/misty-step/harness/commit/fcb87f2a69170e2a9ff50441facd33d75e940a2f))
# [0.2.14](https://github.com/misty-step/harness/compare/v0.2.13...v0.2.14) (2026-10-20)
<!-- landmark:protected-release previous=v0.2.13 source=dcff4130a706200555ed215a5a0e569cf47966c281226b11565c00f5abb313e4 -->

### Features

* **ship-loop:** scale rigor by risk and link PRs to stories (#397) ([ef4f261](https://github.com/misty-step/harness/commit/ef4f261671f954e049d766d609c1da672a43023c))

### Bug Fixes

* **heartbeat:** preserve native agent liveness before restart (#404) ([26c306f](https://github.com/misty-step/harness/commit/26c306f163cb0e02afff3d86db136e76dcd75fbc))
# [0.2.13](https://github.com/misty-step/harness/compare/v0.2.12...v0.2.13) (2026-10-20)
<!-- landmark:protected-release previous=v0.2.12 source=ae94e6e510f09c75265da846bc0b6b074c266eaaa6088599170e2d0481a91e56 -->

### Features

* **claude-config:** install t3-runtime-mode on PATH (#400) ([57217a0](https://github.com/misty-step/harness/commit/57217a0efc18c5a83c4d92fe8cf522aca257bd58))
* **codex-config:** compose ~/.codex/AGENTS.md and deploy shared skills (#396) ([c3dd6bd](https://github.com/misty-step/harness/commit/c3dd6bd0a7488e521567564fd799c601185b484b))
# [0.2.12](https://github.com/misty-step/harness/compare/v0.2.11...v0.2.12) (2026-10-20)
<!-- landmark:protected-release previous=v0.2.11 source=91052456d4a60c96f0e32a6395bf821aa2f14eb44c656cdfd1197ab0ae032798 -->

### Features

* **agent-config:** set T3 thread runtime modes over local RPC (#393) ([c9ad1b7](https://github.com/misty-step/harness/commit/c9ad1b76b2b0334da572b83f50484000a49b9831))
# [0.2.11](https://github.com/misty-step/harness/compare/v0.2.10...v0.2.11) (2026-10-20)
<!-- landmark:protected-release previous=v0.2.10 source=83b0a4f6900d47ca885e92a33f7ee8daf442d4924f3fa0a3c6ad8596d4d6c087 -->

### Bug Fixes

* **omp-display:** make signal routing and setup race-free so its test cannot hang (#367) ([ce37e2a](https://github.com/misty-step/harness/commit/ce37e2a5829e8484e23bdce4f19411bfe9e01445))
# [0.2.10](https://github.com/misty-step/harness/compare/v0.2.9...v0.2.10) (2026-10-20)
<!-- landmark:protected-release previous=v0.2.9 source=24c371134f795f333435797b6489117b74bbecc45682e421b2be64b1d8aa1596 -->

### Bug Fixes

* **release-watch:** complete installer and recovery paths (#372) ([d08adc0](https://github.com/misty-step/harness/commit/d08adc0920894b32eb209407342b1b8e595f1bc3))
# [0.2.9](https://github.com/misty-step/harness/compare/v0.2.8...v0.2.9) (2026-10-20)
<!-- landmark:protected-release previous=v0.2.8 source=4b13b872ca1feb4f253974a90d6bdb209ec9174372ea0275fd0a52f2a2da2dc2 -->

### Bug Fixes

* apply autonomy gate everywhere and route reports to Home inbox (#377) ([350161d](https://github.com/misty-step/harness/commit/350161d8e9ac8f873a7399c5c4b8e21281f35df8))
* **ship-loop:** close the routing, stack, report and watch gaps from #350 (#376) ([d668200](https://github.com/misty-step/harness/commit/d6682008f03501fc5e736f0c2bccda2a80860630))
# [0.2.8](https://github.com/misty-step/harness/compare/v0.2.7...v0.2.8) (2026-10-20)
<!-- landmark:protected-release previous=v0.2.7 source=22e6032ee27d4952a3891912951074959286c20deda4ae4317335863abc44254 -->

### Bug Fixes

* **heartbeat:** cover live lane states and preserve principal asks (#349) ([b8decd8](https://github.com/misty-step/harness/commit/b8decd8d6c899a3ef66a092a657aed1e376d6612))
# [0.2.7](https://github.com/misty-step/harness/compare/v0.2.6...v0.2.7) (2026-10-20)
<!-- landmark:protected-release previous=v0.2.6 source=d26dbe884fa7a58e5c8550cf47d603719b7bc7fd01d41d50695d55c8c039579e -->

### Bug Fixes

* **release-watch:** watch installer-from-source releases, honor r90group review, trigger after the window (#346) ([0d1a510](https://github.com/misty-step/harness/commit/0d1a510dcfc2e3ede542fed5ade740ba12a6fd95))
# [0.2.6](https://github.com/misty-step/harness/compare/v0.2.5...v0.2.6) (2026-10-20)
<!-- landmark:protected-release previous=v0.2.5 source=65d79f0d3b5d4708987f620230655f873672a846809b0a5457421ccbbce75437 -->

### Bug Fixes

* **lage:** fit the brief to a phone, bound roster reads, and rank lane states truthfully ([fb2d78a](https://github.com/misty-step/harness/commit/fb2d78ab690a8780b5a3eb8ac7ab69b89c209d2b))
# [0.2.5](https://github.com/misty-step/harness/compare/v0.2.4...v0.2.5) (2026-10-20)
<!-- landmark:protected-release previous=v0.2.4 source=e9e2bb48ec7ae9d0a68e2ef95bc80d4cc3a843bc25de89440b730e0d26558898 -->

### Bug Fixes

* **ship-loop:** route, stack and file follow-ups as the pilot and judges found ([178c07f](https://github.com/misty-step/harness/commit/178c07ffa20368d4c48400679602ffe0484f3525))
# [0.2.4](https://github.com/misty-step/harness/compare/v0.2.3...v0.2.4) (2026-10-20)
<!-- landmark:protected-release previous=v0.2.3 source=a7bb90a2665511e3cd6fed0dd223de6a575612be31c9fba9056006926b8d4035 -->

### Features

* **claude:** add lage, an executive brief across every lane ([f0b6257](https://github.com/misty-step/harness/commit/f0b6257ffa54db6997d8cc81fcc71764a40b2f30))
* **claude:** add the ship loop, judge, release watch, heartbeat and autonomy policy ([ce354e7](https://github.com/misty-step/harness/commit/ce354e78fb3f25bf6cf1eb9e36e8f644e13f9419))

### Bug Fixes

* **session-backup:** don't fail when retired glass is absent (#306) ([3a9e254](https://github.com/misty-step/harness/commit/3a9e254ce3b2d0e0f101574c66a5859508b7ecd6))
* **session-backup:** remove a retired agent from the nightly backup (#308) ([b152bd9](https://github.com/misty-step/harness/commit/b152bd91f3e9839e450882025e3135cf1f903d5e))
* **lage:** hand off through a scratch launch when the coordinator's checkout has its own CLAUDE.md ([54908fc](https://github.com/misty-step/harness/commit/54908fc35b783fb655b2b0b2a3769e06ba7cad09))
* **ship-loop:** fold in the Team Rocket pilot: stacks, routing, deploy-gated watches ([b6c9779](https://github.com/misty-step/harness/commit/b6c9779eeaf7439075a3a17f1d8922543e3a8904))
* **installers:** never delete or overwrite what the installer doesn't own ([7b64584](https://github.com/misty-step/harness/commit/7b6458458c7d0e851f0462c0f83cc5df69dc4f5c))
* **release:** withdraw the stranded 0.2.4 changelog entry so releases resume ([ae016ff](https://github.com/misty-step/harness/commit/ae016ff5c28770e105b5d6d61f067f97d6ded700))
# [0.2.3](https://github.com/misty-step/harness/compare/v0.2.2...v0.2.3) (2026-10-16)
<!-- landmark:protected-release previous=v0.2.2 source=5283e0a9306c830631315966b620d59cbc37dac716da4885cc88ac1225ff24b8 -->

### Bug Fixes

* **omp:** allow Cantrip management without desktop access ([ddd51d9](https://github.com/misty-step/harness/commit/ddd51d96fc17cd524aa1dc8d123771e5e6de9c14))
# [0.2.2](https://github.com/misty-step/harness/compare/v0.2.1...v0.2.2) (2026-10-15)
<!-- landmark:protected-release previous=v0.2.1 source=468a92a5fac1303289ab4cd3b10c6dcf640f121a7b752ecefccacccfdd55b28d -->

### Bug Fixes

* **release:** merge verified generated release notes promptly (#300) ([dd60cff](https://github.com/misty-step/harness/commit/dd60cff18880da6d7ea636eb457e2993a267d768))
# [0.2.1](https://github.com/misty-step/harness/compare/v0.2.0...v0.2.1) (2026-10-15)
<!-- landmark:protected-release previous=v0.2.0 source=b693083bf594a74ce770d3ff77cb2c951fe2e4f6ffa6b39f043410a911bb66d9 -->

### Features

* **video:** screen, fit and listen before film music ships (#254) ([aea379b](https://github.com/misty-step/harness/commit/aea379b35d56dfcef899e8ac8cb714bf76720ccd))
* **video:** brief the job, prompt each model its way, fit music to the cuts (#255) ([4f0b168](https://github.com/misty-step/harness/commit/4f0b168c34f0ce694890cc002bd3096d957cb655))
* **harness:** sync portable preferences and native OpenAI logins (#261) ([17f36d3](https://github.com/misty-step/harness/commit/17f36d399ab79fc419b8cc46725d7dc830325095))
* default native agents to Sol xhigh fast (#264) ([501b47a](https://github.com/misty-step/harness/commit/501b47aa691fc2a73bf83a2a2f4c96b9562047d3))
* **omp:** request exact merged repository installs (#265) ([f98968e](https://github.com/misty-step/harness/commit/f98968e371c29dc69e7224af7de4f63ad234ebf1))
* **omp:** address Powder evidence notes explicitly (#266) ([ca7064b](https://github.com/misty-step/harness/commit/ca7064b2d2c2630753e4e1b9fd5c259c4fc3efc7))
* **omp:** admit fixed Iron Forest repository installs ([a0747d8](https://github.com/misty-step/harness/commit/a0747d88dbbd553b87f6a82f9c354deb90247c55))
* **scripts:** show module code-line change from Glass ledger ([e16e6c8](https://github.com/misty-step/harness/commit/e16e6c8cc74380fde48353c2f6f5ce33a681fee7))
* **foundation:** decision 0012 — docs/decisions + primitives.yaml in Foundation Standard 1.9.0 (#281) ([86580d1](https://github.com/misty-step/harness/commit/86580d135e29ce668c74fcfab0707c6029ba242f))
* **shippr:** scaffold risk-gated PR ship loop CLI (#280) ([afbaf33](https://github.com/misty-step/harness/commit/afbaf33b3f940108ccaf06c74841c9fbfa812bd0))
* **shippr:** System recap blocks in PR bodies (KAF-05) (#286) ([f3cd603](https://github.com/misty-step/harness/commit/f3cd603565c389480424e33ed195b649aefeaf11))
* **omp:** load applicable taste skills for visual tasks ([3b43342](https://github.com/misty-step/harness/commit/3b4334225874b7c007e95a42b3689564ae417833))
* **pi:** share the existing native OMP Codex pool ([498797a](https://github.com/misty-step/harness/commit/498797aad7897dc51f93e9c59051ad0e9a877571))
* **session-backup:** bounded recoverable source snapshots (#293) ([692a985](https://github.com/misty-step/harness/commit/692a985dbec446bbf93798580f4cfd435494790f))

### Bug Fixes

* **skills:** clarify GitHub credential terminology (#256) ([bb3af18](https://github.com/misty-step/harness/commit/bb3af186e90772bacd20536a0bfd48501b3923e4))
* **omp:** remove the individual account requirement for engineer launches (#257) ([b00a655](https://github.com/misty-step/harness/commit/b00a65531b23bcf8968336bf3d80baf7ef96b75a))
* **omp:** route cage evidence notes through canonical Glass writer (#260) ([911c950](https://github.com/misty-step/harness/commit/911c950d76717026475a2dfd1df5117f4645208a))
* **omp:** preserve usage-aware specialist roles and gated fallback (#270) ([48f3c45](https://github.com/misty-step/harness/commit/48f3c45458a9755dbf0052394208e99731a93218))
* **scripts:** refuse LOC change across different scopes ([fdb2435](https://github.com/misty-step/harness/commit/fdb2435bd094f1ccf9fd3c8b570e9b0c366dcedf))
* **scripts:** require comparable scc and scope for LOC change ([175a163](https://github.com/misty-step/harness/commit/175a163e7049f4badd0e4383e850bb970fbf7c9d))
* **scripts:** treat a receipt without a commit as unknown ([ade3c08](https://github.com/misty-step/harness/commit/ade3c08f5c12a8382896f1a5fa33d06e78a01332))
* **omp:** wait for active tools before steering (#290) ([99987b3](https://github.com/misty-step/harness/commit/99987b375528fd7790e9a525fb0254a52c93f9c0))
# [0.2.0](https://github.com/misty-step/harness/compare/v0.1.79...v0.2.0) (2026-10-06)
<!-- landmark:protected-release previous=v0.1.79 source=337965cb6979ab0a438b9b1b6c056be7de762b29a905f86a409290dbc0c6ab9c -->

### BREAKING CHANGES

* **harness:** retire custom control planes and repair native routing (#249) ([b7a0b48](https://github.com/misty-step/harness/commit/b7a0b485b592b488c85a609eff55a89ca196c89d))

### Features

* **skills:** adopt TypeSafe's official Jev skill (#190) ([18b4902](https://github.com/misty-step/harness/commit/18b490205706e8575c7eeded635e8f3e2d7da7ec))
* back up agent session history and prove restored ledgers (#198) ([f9ec17a](https://github.com/misty-step/harness/commit/f9ec17a8e3d965691b2f9552d05ae8a49cfc1d0e))
* **omp:** surface missing A/B pairs in launch plans (#202) ([f4df994](https://github.com/misty-step/harness/commit/f4df9948351d671cf5fb02c537376f5f053b6267))
* **omp:** weekly read-only repository auditors, one per repository (#206) ([6a674ec](https://github.com/misty-step/harness/commit/6a674ecfbd9fc4f10d7ec80378f5addf0352ed6b))
* **skills:** video, a repeatable explainer and intro film method (#182) ([6f0d1d9](https://github.com/misty-step/harness/commit/6f0d1d9e985c22b96ffc8b92f45798b22fac977e))
* **foundation:** lean candidate proof and nightly safety cadence (#209) ([4af8f99](https://github.com/misty-step/harness/commit/4af8f993680bad75ff13446302e3669cc4308ee4))
* **omp-roster:** make experiments automatic and evidence-backed ([fab05bf](https://github.com/misty-step/harness/commit/fab05bf88c0b80aa2a0fba883d8a42f9207c2842))
* **omp:** audit findings land ticket-complete on Glass; set-aside projects are not audited (#216) ([b4b49f0](https://github.com/misty-step/harness/commit/b4b49f0e0b95a99118b8d5c03faa43533c6de2f2))
* nothing fails silently — reviewers record their runs (K-20261002) (#213) ([78ee784](https://github.com/misty-step/harness/commit/78ee7843148047695fa4d8f692b33aafc28a4c15))
* **agent-config:** review-check keeps a review page's point and every ask on one screen (#220) ([c4a4729](https://github.com/misty-step/harness/commit/c4a47298fde27c502cb80bc683e7b8057f15a261))
* **foundation:** audit agent feedback and brand kits (#223) ([cc42793](https://github.com/misty-step/harness/commit/cc42793b4a24e0a4fd102fd2a1657fa109d480fc))
* **shared:** hold story-removing deletions for operator approval (US-051) (#225) ([bca1b7e](https://github.com/misty-step/harness/commit/bca1b7e4574c9aeb323edc2a3e1ddea5480bb433))
* **omp-config:** mask credential assignment values before they reach providers (US-039) (#92) ([cf4f957](https://github.com/misty-step/harness/commit/cf4f957e0e1f716d9860ca65c879cbf972a83fee))
* **omp:** audited engineer host-install client (#233) ([2bedb8d](https://github.com/misty-step/harness/commit/2bedb8d726cdf9a13bb2f29107e9574cfd9e5f2e))
* **factory:** add reviewed bounded Summon and native source (#234) ([36b1ce2](https://github.com/misty-step/harness/commit/36b1ce26dc154bf270a31a5bb08641896f576fd4))
* **factory:** retain observed evidence and named commission gaps (#235) ([d56cdcd](https://github.com/misty-step/harness/commit/d56cdcd266b1f6f834ff1ebd415097c8ad0c0990))
* **factory:** verify scoped Access and original archive freshness (#236) ([05b5f21](https://github.com/misty-step/harness/commit/05b5f2109aace60350e1497d05c4ca219692f352))
* **factory:** add scoped Mage and Pi HTTP transports (#237) ([6569fb1](https://github.com/misty-step/harness/commit/6569fb1c3565137b043a90f91d54dad456d3ad3e))
* **summon:** add bounded account admission and typed Jev source seam ([b1e8fea](https://github.com/misty-step/harness/commit/b1e8fea758ef673f4f16326e9c87bcbc13ba5c3b))
* **docs:** add phone-accessible factory explainer ([1417826](https://github.com/misty-step/harness/commit/14178267673f7a2a426d834e68a0eb307b363107))
* **omp:** default to Sol and integrate Cursor subscription routes ([24405fd](https://github.com/misty-step/harness/commit/24405fde88cf6119012f2f21d7d98a486903b69e))

### Bug Fixes

* **merge:** remove server approval and CI gates uniformly (#187) ([94d8984](https://github.com/misty-step/harness/commit/94d8984ada87a68022d62de46fc4ce3008b81121))
* **foundation:** read images through the vision role; keep the designated decision separate (US-027) (#173) ([20062c5](https://github.com/misty-step/harness/commit/20062c5271c695006e1a02fc2f9f3c1ddf978a7e))
* **review:** enforce cross-family reviewers without fallback (#186) ([6057c72](https://github.com/misty-step/harness/commit/6057c7274e761b0b232ddbdd6487ae54080cb8ac))
* **omp:** default Sol implementation recovery to xhigh ([3e20bc1](https://github.com/misty-step/harness/commit/3e20bc155c309d42fcf36b861199cd84afeab388))
* **omp:** restore fleet launches at the 20-GiB floor (#191) ([a78dc72](https://github.com/misty-step/harness/commit/a78dc7285a446081a919578705e0bf0fdc5be555))
* **foundation:** preserve approved preview and rollback outcomes (#195) ([172792b](https://github.com/misty-step/harness/commit/172792b45c32954c02f630491690ca0c1d42736b))
* **omp:** warn on memory capacity and launch anyway (#196) ([921b36e](https://github.com/misty-step/harness/commit/921b36e3ea7ba019874ee322dad808718d6aed70))
* **omp:** isolate only native engineers and remove reservation diagnostics (#193) ([53b6510](https://github.com/misty-step/harness/commit/53b651023f0b4aec2b772657e19f0c02472f4b47))
* **omp:** keep memory advisories off Glass (US-043) (#197) ([3a1a610](https://github.com/misty-step/harness/commit/3a1a6103b5b4fb36e41b36029e00883c7a1d4f62))
* **omp:** make Steward opt-in and restore semantic find (#199) ([ecb0b6d](https://github.com/misty-step/harness/commit/ecb0b6d4963d2e91fabd1d8e962151ec40a768bc))
* **omp-roster:** own the working-engineer cap default (#201) ([59c5f0e](https://github.com/misty-step/harness/commit/59c5f0ed2c4d91ebb57160353197a6e162c3436c))
* **omp:** fence engineers from the live desktop (#204) ([8e2e85a](https://github.com/misty-step/harness/commit/8e2e85aa99594969e0c6795009e00094ccf57639))
* **omp:** auditor names fit Herdr's 32-character agent names (#207) ([9c7f332](https://github.com/misty-step/harness/commit/9c7f33208ee0ac1e3c5b583ef60ba959d0944e48))
* **omp:** auditors record; the launcher files to Glass or Habitat and fails loudly (#210) ([dea18b8](https://github.com/misty-step/harness/commit/dea18b8a0f1eb5f24746da8b32ca639c3b91c24b))
* **omp:** board titles and whys are plain words; audit items open as later (#214) ([f2d76bc](https://github.com/misty-step/harness/commit/f2d76bc7d49c424b9a8c2501f5d5cea5a3aa0365))
* **omp-roster:** separate capacity reads from dispatch (#212) ([29907be](https://github.com/misty-step/harness/commit/29907beefb2cff7971d8f379bae832235d039e53))
* **review:** record outcomes in the reviewed repository context (#217) ([76d873b](https://github.com/misty-step/harness/commit/76d873b4956ea0b2b6faff477d11ba7f241c2277))
* **ci:** forward review secret to reusable release verification (#222) ([1c1f8b8](https://github.com/misty-step/harness/commit/1c1f8b81d38e78be8e614a471b3bd38c70646b9b))
* **omp-roster:** probe provider before selecting launch route (US-046) (#226) ([821879a](https://github.com/misty-step/harness/commit/821879af11e20d660634355ea8c0753da9acd37a))
* **omp-display:** bootstrap probes with visible system Python (US-043, US-046) (#228) ([e95f630](https://github.com/misty-step/harness/commit/e95f630350318d752f356be79a28fabb495f03f1))
* **ci:** load story checker from trusted workflow revision (US-051) (#229) ([ebf4115](https://github.com/misty-step/harness/commit/ebf41157d60c2984276e6eeb4721d11fea7bfbe1))
* **omp:** keep admission overlays visible across the display fence (#230) ([cb9a964](https://github.com/misty-step/harness/commit/cb9a964b0d15c9901fff741103ae7e02f1b4a1fc))
* **omp:** isolate native find billing from shared judgment credentials (#231) ([15a9bba](https://github.com/misty-step/harness/commit/15a9bba99b9a176055105603f91327586294bb69))
* **omp:** own paired native verdicts and expose provider failures (#227) ([a1b4514](https://github.com/misty-step/harness/commit/a1b4514eefde70178f698e8a171d079f8959ac94))
* **omp:** wait for journal admission in verdict watchers (#232) ([e7dd29f](https://github.com/misty-step/harness/commit/e7dd29ff3cf516d97f273f017409094bb59f76d2))
* **docs:** ship supporting publication notes and verify source links ([740ec98](https://github.com/misty-step/harness/commit/740ec98e7d2dd599b17d33120558f509c4cd5f3c))
* **shared:** bind verified Access services to exact principals (#244) ([7bbcb53](https://github.com/misty-step/harness/commit/7bbcb53cd41b7b236a985132fc32c197c8955a3e))
* **pi:** recover supervision passes by original cause (#247) ([13718c4](https://github.com/misty-step/harness/commit/13718c4cf037849fab812a9820f854f9a168b7d6))
* **harness:** finish retiring tracker integration and guidance (#250) ([f44eb18](https://github.com/misty-step/harness/commit/f44eb188de28912751b4e3854d5ebdb6355b94b6))
# [0.1.79](https://github.com/misty-step/harness/compare/v0.1.78...v0.1.79) (2026-10-01)
<!-- landmark:protected-release previous=v0.1.78 source=89f5c34bd6d2051d23007ebfa7a75c31245761cec5cac545bee66c06969d1e49 -->

### Features

* **shared:** agent-owned PR previews and native evidence (US-049) (#183) ([6519719](https://github.com/misty-step/harness/commit/65197199971d04aa8e58b71a9116a9050539c1c8))
# [0.1.78](https://github.com/misty-step/harness/compare/v0.1.77...v0.1.78) (2026-09-30)
<!-- landmark:protected-release previous=v0.1.77 source=3b1432168b89359a826525319f3a40b7cfe1854ec3e7af3d0d898c24018208e2 -->

### Bug Fixes

* **omp-roster:** count only working OMP engineers (US-047) (#179) ([82d1424](https://github.com/misty-step/harness/commit/82d1424755dd1d73b56712541f405dd3af053719))
# [0.1.77](https://github.com/misty-step/harness/compare/v0.1.76...v0.1.77) (2026-09-30)
<!-- landmark:protected-release previous=v0.1.76 source=23dec38646816841755391cda0f6d84821d670e7eff62e3eb4a2fda3c3cc7496 -->

### Features

* **session-close:** require landed or explicitly parked sessions (US-004) (#176) ([0a4696e](https://github.com/misty-step/harness/commit/0a4696e25484c806075c06a89eb58a69184999ce))
# [0.1.76](https://github.com/misty-step/harness/compare/v0.1.75...v0.1.76) (2026-09-30)
<!-- landmark:protected-release previous=v0.1.75 source=fc533d19453227ba6df2ad426227f9f18bff6856c66e0ced08e485dbcd3a3628 -->

### Features

* **doctrine:** braver engineers and safe continuous deployment (#174) ([e48d880](https://github.com/misty-step/harness/commit/e48d88069c9331aad89a8121c9b2ff76cc4261d2))
# [0.1.75](https://github.com/misty-step/harness/compare/v0.1.74...v0.1.75) (2026-09-29)
<!-- landmark:protected-release previous=v0.1.74 source=6f0aeede4ef884bd678146f673eb8d5d3720107902bb5cec4309feb2df2d831d -->

### Features

* **foundation:** the reviewing agent approves through its designated account (US-027) (#169) ([d57543b](https://github.com/misty-step/harness/commit/d57543b157c7e301a6f2f0a36fa628633c05ad0f))
# [0.1.74](https://github.com/misty-step/harness/compare/v0.1.73...v0.1.74) (2026-09-29)
<!-- landmark:protected-release previous=v0.1.73 source=a394c2135e68f14c28dd9284c928edb2188b343806b9065d99a64d86cbc4c124 -->

### Features

* **omp-roster:** enforce working-engineer fleet limit (US-047) (#170) ([a9406db](https://github.com/misty-step/harness/commit/a9406db07dca50fd25221ffc37464703b64356e1))
# [0.1.73](https://github.com/misty-step/harness/compare/v0.1.72...v0.1.73) (2026-09-29)
<!-- landmark:protected-release previous=v0.1.72 source=b3062869a142d821f9bd65b58bd32c7d1a75215385ca6a3c4e5fc1b14d43919b -->

### Features

* **foundation:** a registered model reviewer's passing status satisfies FND-REV-001 (US-027) (#164) ([e1cd424](https://github.com/misty-step/harness/commit/e1cd424ea6e108d29d5854efb7d4cd24bd39e94a))
# [0.1.72](https://github.com/misty-step/harness/compare/v0.1.71...v0.1.72) (2026-09-29)
<!-- landmark:protected-release previous=v0.1.71 source=67d2ac98c5186c7472dbc2ca635df63dfeb0c70135a2a75c14f2a0310c95f783 -->

### Features

* **harness:** route Codex seats to GPT-6.1 Sol (#162) ([fd483f6](https://github.com/misty-step/harness/commit/fd483f627146cb74717d56f5200573a6094a0b2d))
# [0.1.71](https://github.com/misty-step/harness/compare/v0.1.70...v0.1.71) (2026-09-29)
<!-- landmark:protected-release previous=v0.1.70 source=ce15f27345a50edcf2bee34ca89a574423093a24e9c8e3b3168a0890c2425239 -->

### Features

* **guidance:** publish review rounds with glass review publish (US-045) ([f811936](https://github.com/misty-step/harness/commit/f811936aaca326444c82afcc89fcb4ff85b75082))
# [0.1.70](https://github.com/misty-step/harness/compare/v0.1.69...v0.1.70) (2026-09-29)
<!-- landmark:protected-release previous=v0.1.69 source=3c66f7442e16e399e67cae8455bcb97b6a4c719943d123ac6c6151debe9b7ffb -->

### Features

* **omp-config:** omp-roster reads the board as glass once installed, else board (US-046) (#160) ([654a744](https://github.com/misty-step/harness/commit/654a74466db9e1b2dc938163e65069684f4d2302))
# [0.1.69](https://github.com/misty-step/harness/compare/v0.1.68...v0.1.69) (2026-09-29)
<!-- landmark:protected-release previous=v0.1.68 source=64e3188ac444c687cdbbc034ceb96fd64780202aecc2f603bf3a0ae20cdf469d -->

### Features

* **omp-config:** launch OMP engineers without a ticket on one route (US-046, US-014) (#158) ([e5745ea](https://github.com/misty-step/harness/commit/e5745ea3daa4a56ca4dcddeba435cd4b205d609b))
# [0.1.68](https://github.com/misty-step/harness/compare/v0.1.67...v0.1.68) (2026-09-29)
<!-- landmark:protected-release previous=v0.1.67 source=e4b16182a0f587d8258d792a14116da71983a911bba2732739ae5d80804c2ea5 -->

### Features

* **omp-config:** launch OMP engineers only on the ticket's model roster (US-046, US-014) (#155) ([0c5fc6e](https://github.com/misty-step/harness/commit/0c5fc6e19020267a8075f60a040b948012cf2aa3))
# [0.1.67](https://github.com/misty-step/harness/compare/v0.1.66...v0.1.67) (2026-09-29)
<!-- landmark:protected-release previous=v0.1.66 source=0922cdd0d1d33fc37b346833187c99fed127e2bc5085918c0ec59017b164bd9b -->

### Bug Fixes

* **openrouter:** reuse the existing credential reference for launchers (#151) ([461b37c](https://github.com/misty-step/harness/commit/461b37cc056281d579b44c12bb3fcf15e34f669d))
# [0.1.66](https://github.com/misty-step/harness/compare/v0.1.65...v0.1.66) (2026-09-29)
<!-- landmark:protected-release previous=v0.1.65 source=4a8f24295881301c1d6db8e6cf5e3eb98d8061278d8676914fa18980696cc48a -->

### Bug Fixes

* **pi:** start on the pool when startup resolves Anthropic (US-045) (#149) ([69cc3cb](https://github.com/misty-step/harness/commit/69cc3cbfbfd6cfe3552edb2969d5ca1fc671b014))
# [0.1.65](https://github.com/misty-step/harness/compare/v0.1.64...v0.1.65) (2026-09-29)
<!-- landmark:protected-release previous=v0.1.64 source=1f808cd23337971c5fdf2e3ce8fb33bf890d7348a12c553b2bab2629e584f21d -->

### Features

* **pi:** balance accounts per provider with shared blocks (US-045) (#147) ([5f585e4](https://github.com/misty-step/harness/commit/5f585e44a89e355a1a188f0cfb8ea5db18020f0a))
# [0.1.64](https://github.com/misty-step/harness/compare/v0.1.63...v0.1.64) (2026-09-29)
<!-- landmark:protected-release previous=v0.1.63 source=771dcb890158e3de96fc0f96a21ea1ccb2909817689e895c20586c7346a3bc88 -->

### Features

* **pi:** use only OpenAI, Grok and OpenRouter; refuse Anthropic (#145) ([4c14be0](https://github.com/misty-step/harness/commit/4c14be0c817255e4837952dfabbf6324cfca08ea))
# [0.1.63](https://github.com/misty-step/harness/compare/v0.1.62...v0.1.63) (2026-09-29)
<!-- landmark:protected-release previous=v0.1.62 source=050f57d67ea4f6c0e9b7e0ebeb08b44720c29e3958bc840bf55859f0f4cb3f38 -->

### Bug Fixes

* **omp:** make credential awareness non-interrupting (MIS-161) ([0251673](https://github.com/misty-step/harness/commit/025167356a36a0753e6d28617563e09ae1e1f69e))
# [0.1.62](https://github.com/misty-step/harness/compare/v0.1.61...v0.1.62) (2026-09-29)
<!-- landmark:protected-release previous=v0.1.61 source=f9e5ae1e808119318726d02b85435a5286309e9177af0a447d86860797c30d2f -->

### Features

* **guidance:** publish board review rounds (US-045) (#132) ([ece8005](https://github.com/misty-step/harness/commit/ece80056c49f0a0db8941508318731bd31587eac))
# [0.1.61](https://github.com/misty-step/harness/compare/v0.1.60...v0.1.61) (2026-09-29)
<!-- landmark:protected-release previous=v0.1.60 source=6c6a8a9bb42af9aa1ceb313e6332ea5529827faa37ead6cd4ecd400b15fc4096 -->

### Features

* **pi:** add extra account slots for OpenAI Codex (US-045) (#140) ([6e284b7](https://github.com/misty-step/harness/commit/6e284b750b276a09dd1cebe34bca5cf4143d180b))
# [0.1.60](https://github.com/misty-step/harness/compare/v0.1.59...v0.1.60) (2026-09-28)
<!-- landmark:protected-release previous=v0.1.59 source=37685f53c109e73a2e8f9f0ccd90fc5a7452a1769d731c0562985257568dcdff -->

### Features

* **guidance:** codify taste, strategic design, and agile delivery (US-041) (#137) ([02a2d69](https://github.com/misty-step/harness/commit/02a2d69b228ba9d8d583129464f9f798681870a6))
# [0.1.59](https://github.com/misty-step/harness/compare/v0.1.58...v0.1.59) (2026-09-28)
<!-- landmark:protected-release previous=v0.1.58 source=76e74effe52f6ee1cd563dc2aa29082831cdf16f290bd6ced7289ea19708abe8 -->

### Features

* **routing:** lower subscription spend without downgrading visual work (#135) ([4d5378d](https://github.com/misty-step/harness/commit/4d5378d9fb5c0228dc74a9214a6ad5bb12f261cf))
# [0.1.58](https://github.com/misty-step/harness/compare/v0.1.57...v0.1.58) (2026-09-28)
<!-- landmark:protected-release previous=v0.1.57 source=847b62bed6052669578a93e4b1cd811c5b9d85de1fd64c38e026aee4af67a50f -->

### Bug Fixes

* **omp:** reject retired model routes (#133) ([725d476](https://github.com/misty-step/harness/commit/725d476fbbb050fce540398ad6560ed117013ac5))
# [0.1.57](https://github.com/misty-step/harness/compare/v0.1.56...v0.1.57) (2026-09-28)
<!-- landmark:protected-release previous=v0.1.56 source=ddef4dbddf44ed04f11acf879538c5f9021783df1bcb0e41b25868426224e82b -->

### Bug Fixes

* **harness:** narrow subtraction and keep visual floor (US-044, US-014) (#130) ([27280a9](https://github.com/misty-step/harness/commit/27280a984cf1bcf24af23bbacf21d33313c63021))
# [0.1.56](https://github.com/misty-step/harness/compare/v0.1.55...v0.1.56) (2026-09-28)
<!-- landmark:protected-release previous=v0.1.55 source=b5ad12d6c47af486bfa6e2ddcdd30bba292e9225e0f4e613264299e0cbb1f9a8 -->

### Features

* **omp:** focus Steward on the task victory (#127) ([44595ea](https://github.com/misty-step/harness/commit/44595eab7f4c42e5b26d20b2487bed469b84ecfa))
# [0.1.55](https://github.com/misty-step/harness/compare/v0.1.54...v0.1.55) (2026-09-28)
<!-- landmark:protected-release previous=v0.1.54 source=74d939ac268852b8de599582b6d349c0d3678925d0586d8524aa66d563b79f19 -->

### Bug Fixes

* **omp:** inherit parent task model and thinking (US-014) (#126) ([7a88ce1](https://github.com/misty-step/harness/commit/7a88ce12bb7ec80664ddbd0e30c2ae4e656435aa))
# [0.1.54](https://github.com/misty-step/harness/compare/v0.1.53...v0.1.54) (2026-09-28)
<!-- landmark:protected-release previous=v0.1.53 source=c01af7a8d1fd885286b75f8c5e843ec308fd50c72394883ad85dd5a8e476526a -->

### Bug Fixes

* **gallery:** require source on subtraction pairs (US-044) (#123) ([f91e790](https://github.com/misty-step/harness/commit/f91e7904444689dd52e66a22fa97a747bc1492c6))
# [0.1.53](https://github.com/misty-step/harness/compare/v0.1.52...v0.1.53) (2026-09-28)
<!-- landmark:protected-release previous=v0.1.52 source=c91ec6a82d19987fe2930918d4d22eccacb35cf25a39ddd8d7804b4b1fbbea99 -->

### Bug Fixes

* **hooks:** admit one public release SHA false positive (US-025) (#121) ([94cfde0](https://github.com/misty-step/harness/commit/94cfde098dff35a61122359dd469e4f1b51cb659))
# [0.1.52](https://github.com/misty-step/harness/compare/v0.1.51...v0.1.52) (2026-09-28)
<!-- landmark:protected-release previous=v0.1.51 source=1c95f206987ee19c839fa1d025252f09b33c4ea575b3d3eb79f7a4e1b81d58b9 -->

### Bug Fixes

* **gallery:** preserve optional capture kind in pairs (US-044) (#119) ([d21e5da](https://github.com/misty-step/harness/commit/d21e5daa244f2f0ed88bbaaffa0c4b3449c7a265))
# [0.1.51](https://github.com/misty-step/harness/compare/v0.1.50...v0.1.51) (2026-09-28)
<!-- landmark:protected-release previous=v0.1.50 source=22d1c4d0725ce13808e519d7133834936474d374aa9e6fd32d14c125782d3650 -->

### Bug Fixes

* **gallery:** require matched capture provenance (US-044) (#117) ([301aaae](https://github.com/misty-step/harness/commit/301aaae004b3ad470805a99f44e0130bc7280e3c))
# [0.1.50](https://github.com/misty-step/harness/compare/v0.1.49...v0.1.50) (2026-09-28)
<!-- landmark:protected-release previous=v0.1.49 source=4d522a49e10abebe9629faa47dc8f4b05a3996678ec631f69c6f4da84365abf6 -->

### Features

* **design:** require subtraction evidence before handoff (US-044) ([70c8cd1](https://github.com/misty-step/harness/commit/70c8cd177fcaaba6255350d030b9efb52a29f723))
# [0.1.49](https://github.com/misty-step/harness/compare/v0.1.48...v0.1.49) (2026-09-28)
<!-- landmark:protected-release previous=v0.1.48 source=788b62f95f6d98da66c3ae128ae53c7b6588cfd08e802133a206cfb6b93f7b33 -->

### Features

* **agent-config:** hold every application to continuous deployment, loud alerting and incident response (ADR-005, US-040, MIS-150) ([4de8e17](https://github.com/misty-step/harness/commit/4de8e17e7b541f75142d84ba9557a60e4f869dde))
* **foundation:** require agent alert intake (US-040, MIS-150) ([c2187e3](https://github.com/misty-step/harness/commit/c2187e36eef1e33416278ccf4f99f2d84b5faa1c))
* **foundation:** require tenant-wide continuous delivery (US-040, MIS-150) ([5823063](https://github.com/misty-step/harness/commit/5823063a21c61b113117d5c89fdff34b1c952209))
* **agent-config:** route every agent to the foundations constitution (US-041, MIS-150) ([59edd24](https://github.com/misty-step/harness/commit/59edd24708bdf5a32b56b01fae607a2893cff78b))
* **system-one:** advisory foundation assessment pilot (US-042, MIS-150) ([8b3449e](https://github.com/misty-step/harness/commit/8b3449e95b658423e14257b27c480db7b3cc55cc))
* **foundation:** catalog 1.5.0 per ADR-006 (US-024, US-027, US-040, MIS-150) ([42ad4cf](https://github.com/misty-step/harness/commit/42ad4cfdae9da96e1bb45a9b23f3a05b43ba3d00))
* **workstation:** stage native fleet memory containment (US-043) (#110) ([4487bbf](https://github.com/misty-step/harness/commit/4487bbfaaa06e4bf7e4ea0a54555720a05febaa3))

### Bug Fixes

* **agent-config:** close ship-trigger loopholes and require review to leave ADR-005 (ADR-005, US-040, MIS-150) ([9f1622f](https://github.com/misty-step/harness/commit/9f1622fba9a7cd89121bd5bce0c88b9942f5bec0))
* **agent-config:** accept only ship conditions and upstream gates that keep every green push shipping (ADR-005, US-040, MIS-150) ([2faccb8](https://github.com/misty-step/harness/commit/2faccb8009ab890bc05c0a845f228d9d56bf0546))
* **agent-config:** hold the jobs a ship job needs to the same gate rules (ADR-005, US-040, MIS-150) ([678bf98](https://github.com/misty-step/harness/commit/678bf986db61de80d4f9df6ec46cbca7fde395a2))
* **agent-config:** report a story with no walk yet as advisory instead of failing the story walk (US-027, MIS-150) ([41f0e8e](https://github.com/misty-step/harness/commit/41f0e8ec83294424cbc29ea6b8453e729845d000))
* **agent-config:** give Pi a readable constitution path and reserve escape removal for the operator (US-041, MIS-150) ([a308564](https://github.com/misty-step/harness/commit/a30856438b6e32963d192abf032ec364088d56f1))
* **agent-config:** stop promising dated gaps before catalog 1.5.0 ships (US-041, MIS-150) ([0eb31db](https://github.com/misty-step/harness/commit/0eb31db1cac38aefeab41a5f1291c53f162d2bcf))
* **system-one:** abstain on any unapproved Jev revision in the foundation pilot (US-042, MIS-150) ([597de35](https://github.com/misty-step/harness/commit/597de353798a64dad385f1fc79e53d797d093dc4))
* **system-one:** close foundation pilot review findings (US-042, MIS-150) ([db084f0](https://github.com/misty-step/harness/commit/db084f080f747378753037f77e5664cdfb3cbf44))
* **system-one:** mask keys at read, find real function bodies, pin the requested model (US-042, MIS-150) ([7265d16](https://github.com/misty-step/harness/commit/7265d168605792152f4fe21739f0aafb52a923ce))
* **system-one:** take the brace group that ends the declaration as a function body (US-042, MIS-150) ([8b03101](https://github.com/misty-step/harness/commit/8b0310138f08b54ca534b9253599c63dc45a03b0))
* **system-one:** read past comments before deciding a declaration ended (US-042, MIS-150) ([b53030c](https://github.com/misty-step/harness/commit/b53030c6a28c109b9d5ebf6dc508f2380b94fe58))
* **system-one:** scan to the next code token, not a fixed window, to find a declaration's end (US-042, MIS-150) ([8e5b559](https://github.com/misty-step/harness/commit/8e5b5595f3d4ae3786db56db69b0f455d3757415))
* **system-one:** never conclude an absence from Sentry code excerpts (US-042, MIS-150) ([2862dc3](https://github.com/misty-step/harness/commit/2862dc32b69f5ae3ec895716a3745b95d72e3b53))
* **system-one:** skip commented-out code at every evidence site; hidden maps are not private (US-042, MIS-150) ([ba58787](https://github.com/misty-step/harness/commit/ba5878715bd81bbc3bf0919bbf989c6bc1767cd4))
* **system-one:** filter Python comments on every definition lookup (US-042, MIS-150) ([ac7a50f](https://github.com/misty-step/harness/commit/ac7a50f32eecde0f05f21b42f997fd998c052bc9))
* **system-one:** close foundation pilot follow-ups (US-042, MIS-150) ([4e44133](https://github.com/misty-step/harness/commit/4e441332b487b04eba844eef716935ac35801081))
* **system-one:** tell overloads from bodies ending in ';', never take another scope's function (US-042, MIS-150) ([52d3f36](https://github.com/misty-step/harness/commit/52d3f36fc4f2d03aa2dd6002a297504a0babe981))
* **foundation:** allow step-level always() in the dependency gate job (US-040, MIS-150) ([c68744f](https://github.com/misty-step/harness/commit/c68744f556d9140a28aecc784c71016ce745ebba))
* **foundation:** enforce catalog 1.5.0 review edges (US-024, US-027, US-040, MIS-150) ([4cf87d3](https://github.com/misty-step/harness/commit/4cf87d321edac91f4d3fa9dd0761bd84489393bd))
* **foundation:** handle unborn installer smoke repository (US-024, MIS-150) ([4c95169](https://github.com/misty-step/harness/commit/4c9516934d9a24f7aa730705fd2446131f638601))
* **foundation:** close review gate bypasses (US-024, US-027, US-040, MIS-150) ([4e0f604](https://github.com/misty-step/harness/commit/4e0f60454121c5927ce34ccf5b8da62aeacbba3b))
* **foundation:** resolve committed enforcement symlinks (US-024, MIS-150) ([1befb10](https://github.com/misty-step/harness/commit/1befb1082255be6c47da6842080c60200c640827))
* **foundation:** judge ship guards per shipping event and accept a manual trunk re-run (US-040, MIS-150) ([5866131](https://github.com/misty-step/harness/commit/5866131812606ee31fe73200bfaaa6fbf7f3eb01))
* **foundation:** keep ship-guard literals exact (US-040, MIS-150) ([3a4f709](https://github.com/misty-step/harness/commit/3a4f709119918f462526588152184284370f54ac))
* **foundation:** require one shipping event across the ship chain (US-040, MIS-150) ([2addd4e](https://github.com/misty-step/harness/commit/2addd4e466606efeebfe4d2a00af560485848bb2))
* **omp:** fail closed for Opus-primary sessions (#113) ([4ec7ab4](https://github.com/misty-step/harness/commit/4ec7ab4f1c3fdee3960536b79699ef008d8031b1))
* **release:** reject stale candidates before merge (MIS-177) (#114) ([8c704a3](https://github.com/misty-step/harness/commit/8c704a3755cad41fe28cef0d58604af149e0ce06))
# [0.1.48](https://github.com/misty-step/harness/compare/v0.1.47...v0.1.48) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.47 source=4197fbc3464a2b7e8c6d426a69ed62af927e79708f24777c426b3e11f1827181 -->

### Bug Fixes

* **agent-config:** fetch the reviewed PR as git objects instead of checking it out (US-027, MIS-150) ([d6287e8](https://github.com/misty-step/harness/commit/d6287e8858749b078672e50df8d9edca2e517ed4))
# [0.1.47](https://github.com/misty-step/harness/compare/v0.1.46...v0.1.47) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.46 source=1a274b9e1cb4282b49e48ae7488f2f9e3d5cf177655bd8824dd55b1155b1ffe0 -->

### Features

* **agent-config:** record r90group review decisions under the operator's account and stop a first map marking every story (US-024, US-027, MIS-150) ([efdbaa8](https://github.com/misty-step/harness/commit/efdbaa8cb06b070ca18971782bca08748b2e85b3))

### Bug Fixes

* **agent-config:** a pending review records no r90group decision (US-027, MIS-150) ([acead6b](https://github.com/misty-step/harness/commit/acead6b9ea6aa3cc1605724f958ac8b7ad275190))
* **agent-config:** keep pre-existing feature edits and timestamp ties conservative (US-024, US-027, MIS-150) ([d55f8ed](https://github.com/misty-step/harness/commit/d55f8edd75b849224c8a2f1004bf3fd8946cbadc))
* **agent-config:** exempt a first map only when no map file existed at the merge base (US-024, MIS-150) ([dc00ddb](https://github.com/misty-step/harness/commit/dc00ddb325aac73e8a3f06596ce3b6603c8517e4))
# [0.1.46](https://github.com/misty-step/harness/compare/v0.1.45...v0.1.46) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.45 source=967e6106ba20962002e1985e019f3c6b0d93d3b7fda81dfe4a7499d6037040e3 -->

### Features

* **harness:** bill OpenRouter by working directory (US-028) ([e902b76](https://github.com/misty-step/harness/commit/e902b76ab6c25d63621b0cd844fd385f7f95695f))

### Bug Fixes

* **pi:** initialize missing auth file safely (US-028) ([b4f60a9](https://github.com/misty-step/harness/commit/b4f60a94c346cafb14e827e909f0256fd6cd379f))
* **shared:** bound OpenRouter lookup and reject Git errors (US-028) ([b2bb65f](https://github.com/misty-step/harness/commit/b2bb65f3b624663e3ce47292334cd3d6e8a9010c))
# [0.1.45](https://github.com/misty-step/harness/compare/v0.1.44...v0.1.45) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.44 source=3846eed66aac530e693a16e3b9c9697df5a3fed1abe6f492b652308d810e8c6a -->

### Bug Fixes

* **agent-config:** clear an escalation only on a standalone resolution line (US-027, MIS-150) ([1970d1e](https://github.com/misty-step/harness/commit/1970d1e62c592dfe55777fecc14eb2a8da549dc8))
* **agent-config:** count the resolution marker only as the review's unfenced last line (US-027, MIS-150) ([5879b6d](https://github.com/misty-step/harness/commit/5879b6db54423eefa7bf009fadb02fc795d09bbc))
* **agent-config:** count the resolution marker only as the review's exact first line (US-027, MIS-150) ([1d62123](https://github.com/misty-step/harness/commit/1d621239c724edb9348a3914ba8a53ac2881baea))
# [0.1.44](https://github.com/misty-step/harness/compare/v0.1.43...v0.1.44) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.43 source=432e2f1c48a824078da036842570a0176a489a8f6b271384b010864b1faffc63 -->

### Bug Fixes

* **agent-config:** clear a review escalation only through the agent reviewer's recorded decision (US-027, MIS-150) ([2443207](https://github.com/misty-step/harness/commit/24432070db325509ee89f34e7abf6a44e7928360))
# [0.1.43](https://github.com/misty-step/harness/compare/v0.1.42...v0.1.43) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.42 source=7a5e0657b18f60f139dcb9b0f2b6dcdfb14f8b2c52a1d5cd7c02dedbbb214b17 -->

### Features

* **agent-config:** gate first stories and baseline extensions on the designated reviewer (US-027, MIS-150) ([b5e15f1](https://github.com/misty-step/harness/commit/b5e15f147b4f375e300cf1e5e3f8426eebc2aef2))

### Bug Fixes

* **agent-config:** bind the review gate to the PR's revisions and the pinned reviewer registry (US-027, MIS-150) ([fe09b8a](https://github.com/misty-step/harness/commit/fe09b8aa58e2c80be60d6154b8b9aa3f3851ab92))
* **agent-config:** run the review gate outside the checkout under review (US-027, MIS-150) ([4cf9c49](https://github.com/misty-step/harness/commit/4cf9c499acca0d4e9ac48425dcfebc5fea2557f5))
* **agent-config:** run the review gate from the base branch's workflow (US-027, MIS-150) ([2aa7b41](https://github.com/misty-step/harness/commit/2aa7b41adad569d3c4624c3d4b06cd7bdf57a4ea))
* **agent-config:** re-run the review gate on retargeting and label changes (US-027, MIS-150) ([64e90b2](https://github.com/misty-step/harness/commit/64e90b2b6539a3e91eb1b69a5eca7804e19f0f35))
# [0.1.42](https://github.com/misty-step/harness/compare/v0.1.41...v0.1.42) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.41 source=1f83307cf649a1ef5f1f7d0a1074e705a8213b100f8981bb8e2d88ba29dd09f7 -->

### Features

* **agent-config:** add foundation ratchet mode and bootstrap baseline (US-027, MIS-150) ([b427708](https://github.com/misty-step/harness/commit/b4277087fbf33b65f7011bec65b676fa1bcd349a))

### Bug Fixes

* **agent-config:** validate baseline exemptions everywhere and key each feature defect (US-027, MIS-150) ([16419d6](https://github.com/misty-step/harness/commit/16419d670e6bfc5b64d5ed2a882c65bd11c3d892))
* **agent-config:** walk unmapped stories in change receipts (US-027, MIS-150) ([cee334e](https://github.com/misty-step/harness/commit/cee334e7767c135689a8520be6cc35bf436cb799))
# [0.1.41](https://github.com/misty-step/harness/compare/v0.1.40...v0.1.41) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.40 source=19973695a5d8cc254b3ebcc655288573178fec2b179951e4963656bd694452af -->

### Bug Fixes

* **omp-config:** route a local:// load cell that ends with a newline ([b1ba3c2](https://github.com/misty-step/harness/commit/b1ba3c2b4afa68513380b1bda4a27d93c81c2b21))
# [0.1.40](https://github.com/misty-step/harness/compare/v0.1.39...v0.1.40) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.39 source=0468ff327aa0ebd03dfd3352d60a1dda244bda6a7ae32f59fb4ce8d9e75e1745 -->

### Bug Fixes

* **omp-config:** resolve local:// loads the way OMP does in the audio sandbox ([09ce5c9](https://github.com/misty-step/harness/commit/09ce5c9f897424a37c58d98df0ff0d3c32632afa))
# [0.1.39](https://github.com/misty-step/harness/compare/v0.1.38...v0.1.39) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.38 source=9ff14f7721c221507e68f9817b38c282eb74dae647ba916683930d76720bb4f9 -->

### Bug Fixes

* **agent-config:** fail closed on foreign audio sandbox state and route local Python loads ([8e3712f](https://github.com/misty-step/harness/commit/8e3712fdeebc5ecd84abc02b494a9b064bda45b6))
# [0.1.38](https://github.com/misty-step/harness/compare/v0.1.37...v0.1.38) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.37 source=3059cd9f2e8509eaff55c399ef88ed012ed0f6f9415730fd406e6be45fa1d5a9 -->

### Features

* **agent-config:** route agent audio to a silent sandbox sink ([7ae98e7](https://github.com/misty-step/harness/commit/7ae98e7133aa4b069ccfbb5c04cb47a801e49e4d))
* **omp-config:** route OMP Python eval cells into the audio sandbox ([ef96d21](https://github.com/misty-step/harness/commit/ef96d21212a4d97a375a6788388f7dd8d510510f))
# [0.1.37](https://github.com/misty-step/harness/compare/v0.1.36...v0.1.37) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.36 source=0adcb7909be7f712a74df296e122b79abd88012f9b8d0093546856aa286c8dae -->

### Features

* **routing:** apply the operator model policy to OMP and Pi (US-014) (MIS-150) ([e696990](https://github.com/misty-step/harness/commit/e6969905e2071b79f3601546491f13c045bd93ec))
# [0.1.36](https://github.com/misty-step/harness/compare/v0.1.35...v0.1.36) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.35 source=4de33f2345b820bff99d19336502a39330635bee9cc85c667048b2b7e48390c5 -->

### Bug Fixes

* **omp:** try Opus before Grok when a Codex session fails over (US-014) (MIS-150) ([e2f7fbc](https://github.com/misty-step/harness/commit/e2f7fbcdb0a0a2674827841ec63f4efcf0b66fe5))
# [0.1.35](https://github.com/misty-step/harness/compare/v0.1.34...v0.1.35) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.34 source=cd28bac5e1ce9d623d42c5aaecf9cb2539b4ee99136bec0ef02fcc17225a13f8 -->

### Features

* **diff-review:** resolve the Jev key at runtime through pass-env (US-005) (MIS-150) ([4d66362](https://github.com/misty-step/harness/commit/4d66362b2ef063c84a1a93a0b1c91ed8725cca11))
# [0.1.34](https://github.com/misty-step/harness/compare/v0.1.33...v0.1.34) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.33 source=f51b57ea1eebc292d8f5dd7bd51706837507427d4c5be1e430e19bccfba027b2 -->

### Bug Fixes

* **foundation,ws:** require every story criterion in receipts; refuse untagged VMs (US-024, US-025) (MIS-150) ([ea50f38](https://github.com/misty-step/harness/commit/ea50f384796d30eba7ee91b0fb9a8544467f0ab7))
# [0.1.33](https://github.com/misty-step/harness/compare/v0.1.32...v0.1.33) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.32 source=940cb6475b3e1a02b15d742b58a4bb8dbe208389ce7ffd0f04b3091f9602d9cb -->

### Bug Fixes

* **ws:** remove pulled evidence from the VM on down (US-025) (MIS-150) ([0eade00](https://github.com/misty-step/harness/commit/0eade0058d6fa30daa33cdb9623dff78e11792e8))
# [0.1.32](https://github.com/misty-step/harness/compare/v0.1.31...v0.1.32) (2026-09-25)
<!-- landmark:protected-release previous=v0.1.31 source=f160131e45f0bb887ddb0aeb9e4a8cc8b119c642b6c2ace8526196d51725f285 -->

### Features

* **omp:** default to Opus 5.5 by operator model ranking (US-014) (MIS-150) ([39ed088](https://github.com/misty-step/harness/commit/39ed088f620024e6e799dcc10866746cd1a1246d))
* **agent-config:** enforce foundations and add owned exe.dev workspaces (US-003, US-004, US-024, US-025) (MIS-150) ([b45bfdf](https://github.com/misty-step/harness/commit/b45bfdf088b350384fcfc15a0cd6d2c877f8fe3f))

### Bug Fixes

* **ws:** name the project VM after the repository, not the worktree directory (US-025) (MIS-150) ([5779f34](https://github.com/misty-step/harness/commit/5779f3426bd73bb1b03846222bdb405e8ec8fce0))
* **ws:** quote the VM comment for the exe.dev lobby parser (US-025) (MIS-150) ([e812336](https://github.com/misty-step/harness/commit/e812336addf4cbb800589f6c31e34dac2eacb2ae))
# [0.1.31](https://github.com/misty-step/harness/compare/v0.1.30...v0.1.31) (2026-09-24)
<!-- landmark:protected-release previous=v0.1.30 source=c16f9f03b31caa0822377b1f4e70ef9490a050ae154397a0028c6859da35f5e4 -->

### Features

* **shared:** add test-audit skill for both harnesses (MIS-166) ([3b94e77](https://github.com/misty-step/harness/commit/3b94e7739006efe326eef7cdbaa5911cac44a03c))
# [0.1.30](https://github.com/misty-step/harness/compare/v0.1.29...v0.1.30) (2026-09-24)
<!-- landmark:protected-release previous=v0.1.29 source=03bd5fbe7a714fd499368ffe5ab51545f52492321ca50e2d14820d7088196175 -->

### Bug Fixes

* **sachstand:** declare speech auth and guard retention opt-out (MIS-161) ([3f0538c](https://github.com/misty-step/harness/commit/3f0538c81c3e8c7c714e6b2bb5e516004ed360b3))
# [0.1.29](https://github.com/misty-step/harness/compare/v0.1.28...v0.1.29) (2026-09-24)
<!-- landmark:protected-release previous=v0.1.28 source=6556fdf6bd887a1bce3674f832f48d7aba42345264531c79ea437dac81b851f4 -->

### Features

* **omp:** account for whole-task token cost (MIS-161) ([f703953](https://github.com/misty-step/harness/commit/f703953f8cba0242a0705012562545c1d306dd22))
* **omp:** gate on-demand credential context (MIS-161) ([b21d77b](https://github.com/misty-step/harness/commit/b21d77b6625632e03452e17a49b0050df04da5a1))
* **harness:** lower advisor cost and add executive status briefs (MIS-161) ([f56f879](https://github.com/misty-step/harness/commit/f56f8792893724e6e88ee8b3b996172100d1f2ff))

### Bug Fixes

* **omp:** deduplicate credential recovery turns (MIS-161) ([5db51aa](https://github.com/misty-step/harness/commit/5db51aa484e791b4f832db29e162bde0a259cf16))
* **harness:** guard task accounting and private speech output (MIS-161) ([aeaa659](https://github.com/misty-step/harness/commit/aeaa6596970754875596bc3abc212b01d37c063c))
# [0.1.28](https://github.com/misty-step/harness/compare/v0.1.27...v0.1.28) (2026-09-24)
<!-- landmark:protected-release previous=v0.1.27 source=0de7fdc117c5a74b977b4efcecfd3f8d4dfc1ce199fa51f405f54cd08c6b8f1e -->

### Features

* **omp:** credential awareness hook (MIS-161) (#41) ([772c88b](https://github.com/misty-step/harness/commit/772c88bdafb0b748c093caa3fe76016a03b68800))
* **harness:** inventory worktrees and align OMP theme (#43) ([3f182d4](https://github.com/misty-step/harness/commit/3f182d425ac751c56fd1423298b096499c1894be))
# [0.1.27](https://github.com/misty-step/harness/compare/v0.1.26...v0.1.27) (2026-09-23)
<!-- landmark:protected-release previous=v0.1.26 source=c87b4794ee59fa1e849b2839cbd456084cbde8022267d5def8e6a2f76b7a78cb -->

### Features

* **omp:** enable copy-on-write task isolation for parallel writers (#39) ([52c36c0](https://github.com/misty-step/harness/commit/52c36c0c3ca4adc154c4a152ce23f11f6af801d8))
# [0.1.26](https://github.com/misty-step/harness/compare/v0.1.25...v0.1.26) (2026-09-23)
<!-- landmark:protected-release previous=v0.1.25 source=8fab38e62ca2a4d87036c9ecece5bfd95dfedc77626f9123578503cf9700ad6a -->

### Features

* add semantic quality engine core ([a171da0](https://github.com/misty-step/harness/commit/a171da09ee7742f4022e1581789462c05a2e75b8))
* **foundation:** publish versioned engineering standard (#24) ([b2802e1](https://github.com/misty-step/harness/commit/b2802e12e3927a0e80473ba161585b9b25700905))
* complete semantic quality candidate ([9da1624](https://github.com/misty-step/harness/commit/9da1624148a34f3e4be8c42f75acaddf0713430c))
* **jev:** invoke shared advisory checks in hooks and CI ([66810d4](https://github.com/misty-step/harness/commit/66810d4280d300fbbf44d39c824ec2725a999960))
* **omp:** route daily work through subscriptions ([557e142](https://github.com/misty-step/harness/commit/557e14230903a84cf44bd737277343609c416e3b))

### Bug Fixes

* **system-one:** route uncalibrated non-security Jev findings to warnings (#26) ([7ff0bc7](https://github.com/misty-step/harness/commit/7ff0bc7430602b92a5fe15cf3ba8cb9015534dae))
* avoid duplicate source-oracle findings ([8f97821](https://github.com/misty-step/harness/commit/8f97821874a03f36a8c2cdf8ecf45d2219f4097f))
* **release:** verify generated changelog before publishing (#36) ([1f57739](https://github.com/misty-step/harness/commit/1f5773923aff3b1271e271541bc1145b4c54569c))
## [0.1.25](https://github.com/misty-step/harness/compare/v0.1.24...v0.1.25) (2026-09-20)


### Features

* **system-one:** shadow spawn-time seat router (decision 5) ([#10](https://github.com/misty-step/harness/issues/10)) ([0e24e80](https://github.com/misty-step/harness/commit/0e24e80d9ca55d6cf00da429daf23d0c94242101))

## [0.1.24](https://github.com/misty-step/harness/compare/v0.1.23...v0.1.24) (2026-09-20)


### Bug Fixes

* **system-one:** pass multi-token diff ranges as separate git argv entries ([#21](https://github.com/misty-step/harness/issues/21)) ([678115f](https://github.com/misty-step/harness/commit/678115f7fab6a5f0075935f30e433e6d0146cbf0)), closes [#20](https://github.com/misty-step/harness/issues/20)

## [0.1.23](https://github.com/misty-step/harness/compare/v0.1.22...v0.1.23) (2026-09-20)


### Bug Fixes

* **hooks:** scan only commits absent from all remotes in pre-push ([#20](https://github.com/misty-step/harness/issues/20)) ([b7a0168](https://github.com/misty-step/harness/commit/b7a0168d775626cacd7ed459cb5d9e678e31c1c3))

## [0.1.22](https://github.com/misty-step/harness/compare/v0.1.21...v0.1.22) (2026-09-20)


### Features

* **system-one:** evidence packets + provenance checks (US-005, evidence-1) ([#12](https://github.com/misty-step/harness/issues/12)) ([32b0201](https://github.com/misty-step/harness/commit/32b020122124af8d8e063642c96793a1d9fb708a))

## [0.1.21](https://github.com/misty-step/harness/compare/v0.1.20...v0.1.21) (2026-09-20)


### Features

* **continuation-nudge:** wire the pi installer component (US-010) ([#18](https://github.com/misty-step/harness/issues/18)) ([d2005a9](https://github.com/misty-step/harness/commit/d2005a90ca6b1c8aae2e980dbe051931a91c0a30)), closes [#8](https://github.com/misty-step/harness/issues/8) [#15](https://github.com/misty-step/harness/issues/15)

## [0.1.20](https://github.com/misty-step/harness/compare/v0.1.19...v0.1.20) (2026-09-20)


### Features

* **continuation-nudge:** bounded Jev continuation nudge for pi and OMP (US-010) ([#15](https://github.com/misty-step/harness/issues/15)) ([20691b7](https://github.com/misty-step/harness/commit/20691b734fa2241b85128a4b1f98777a29bdd284))

## [0.1.19](https://github.com/misty-step/harness/compare/v0.1.18...v0.1.19) (2026-09-20)


### Features

* **agent-config:** add design-studio exploration skill and routing guidance ([#13](https://github.com/misty-step/harness/issues/13)) ([4a3975f](https://github.com/misty-step/harness/commit/4a3975f4c43565ffe53b17e980f35235304dd8c1))

## [0.1.18](https://github.com/misty-step/harness/compare/v0.1.17...v0.1.18) (2026-09-20)


### Features

* **system-one:** review-1 advisory diff-review contract + hook policy matrix (t_62351821) ([#14](https://github.com/misty-step/harness/issues/14)) ([cbd725d](https://github.com/misty-step/harness/commit/cbd725d2b11928f0e78fedf9b4fc0ad3fde94974))

## [0.1.17](https://github.com/misty-step/harness/compare/v0.1.16...v0.1.17) (2026-09-19)


### Bug Fixes

* **harness:** retire Cerebras (too expensive) ([#11](https://github.com/misty-step/harness/issues/11)) ([b92534a](https://github.com/misty-step/harness/commit/b92534ae2d5cecf59a0d1118170f09d9d1b9160e))

## [0.1.16](https://github.com/misty-step/harness/compare/v0.1.15...v0.1.16) (2026-09-18)


### Features

* **visual-state-review:** capture every named UI state (US-006) ([#5](https://github.com/misty-step/harness/issues/5)) ([fedc266](https://github.com/misty-step/harness/commit/fedc266c0be0a2d31104cd64361f5a304f80644b))

## [0.1.15](https://github.com/misty-step/harness/compare/v0.1.14...v0.1.15) (2026-09-18)


### Features

* **system-one:** add multi-chunk parallel review and untracked file visibility (US-005) ([2d78d69](https://github.com/misty-step/harness/commit/2d78d69d1098f132a22c3da3cf7a232f84101c23))

## [0.1.14](https://github.com/misty-step/harness/compare/v0.1.13...v0.1.14) (2026-09-18)


### Features

* **skills:** add system-one skill for classical software and agent harnesses (US-005) ([c9c8714](https://github.com/misty-step/harness/commit/c9c87143b2040ee7419ee20d7f1288caffd86d80))

## [0.1.13](https://github.com/misty-step/harness/compare/v0.1.12...v0.1.13) (2026-09-18)


### Bug Fixes

* **system-one:** bound diff context size and handle provider errors gracefully (US-005) ([7df7310](https://github.com/misty-step/harness/commit/7df7310e3215f25a2ff715ce05171ccc973e1c76))


### Features

* **system-one:** centralize shared engine, wire pre-push, CI gate, and guidance (US-005) ([51fa5c1](https://github.com/misty-step/harness/commit/51fa5c1d3db6891b765db18aa7dafd6bd2b2c033))

## [0.1.12](https://github.com/misty-step/harness/compare/v0.1.11...v0.1.12) (2026-09-18)


### Features

* **diff-review:** Hickey complecting, erasure, small-app (US-005) ([#4](https://github.com/misty-step/harness/issues/4)) ([87f42f5](https://github.com/misty-step/harness/commit/87f42f54f1452ffb8849634d2ba345d38f2624b2))

## [0.1.11](https://github.com/misty-step/harness/compare/v0.1.10...v0.1.11) (2026-09-18)


### Features

* **extensions:** deep Jev System One review integration in OMP and Pi (US-005) ([56d74bd](https://github.com/misty-step/harness/commit/56d74bd1b902f434781d53a54fe1fb8fda5f7573))

## [0.1.10](https://github.com/misty-step/harness/compare/v0.1.9...v0.1.10) (2026-09-18)


### Features

* **omp-config:** wire OpenRouter typesafe/jev-1.13 into semantic diff review (US-005) ([63202bd](https://github.com/misty-step/harness/commit/63202bd36fb7e51ed559488b2d8706c9d0a30d89))

## [0.1.9](https://github.com/misty-step/harness/compare/v0.1.8...v0.1.9) (2026-09-18)


### Features

* **omp-config:** implement continuous semantic diff review and security sentinel (US-005) ([c0a607f](https://github.com/misty-step/harness/commit/c0a607fd4d3a9aabfaefa1677c2e6359a3523e0d))

## [0.1.8](https://github.com/misty-step/harness/compare/v0.1.7...v0.1.8) (2026-09-18)


### Features

* **omp-config:** implement continuous System One diff review and security sentinel ([4b1d04b](https://github.com/misty-step/harness/commit/4b1d04b104aed317d570f2b3d9372b890c2f8aa7))

## [0.1.7](https://github.com/misty-step/harness/compare/v0.1.6...v0.1.7) (2026-09-18)


### Bug Fixes

* **omp-config:** restore subscription route preference to global guidance ([7d419fc](https://github.com/misty-step/harness/commit/7d419fcf6244610f480348c66c5b669215eb3f21))

## [0.1.6](https://github.com/misty-step/harness/compare/v0.1.5...v0.1.6) (2026-09-18)


### Bug Fixes

* **omp-config:** rewrite global guidance to cheap triad for daily roles ([bee6b05](https://github.com/misty-step/harness/commit/bee6b0582465ab649c4621436d4cbcc726f3f46e))
* **omp-config:** route daily roles to the cheap triad, keep Astra strategic ([#3](https://github.com/misty-step/harness/issues/3)) ([a9c1f92](https://github.com/misty-step/harness/commit/a9c1f926e07814251dddad374bbb52eec34a8f55))

## [0.1.5](https://github.com/misty-step/harness/compare/v0.1.4...v0.1.5) (2026-09-17)


### Features

* **session-close:** lease-gated wrap of session-owned host resources (US-004) ([5a6ffe0](https://github.com/misty-step/harness/commit/5a6ffe00d05e53c22cef68aabba598fd7f5691ae))

## [0.1.4](https://github.com/misty-step/harness/compare/v0.1.3...v0.1.4) (2026-09-17)


### Features

* **guidance:** lift exe.dev mandate into agent-config (US-003) ([7577b6f](https://github.com/misty-step/harness/commit/7577b6fea8b002929d00fd082610d381f2c571fe))

## [0.1.3](https://github.com/misty-step/harness/compare/v0.1.2...v0.1.3) (2026-09-17)


### Features

* **guidance:** add the user-stories root primitive ([73b4365](https://github.com/misty-step/harness/commit/73b4365c383b567a2a97f978980afe9a6e97f259))
* **guidance:** mandate exe.dev for heavy execution ([1c91f44](https://github.com/misty-step/harness/commit/1c91f44fbe02ad84b375c6ef5b7e76eb6f55a83c))

## [0.1.2](https://github.com/misty-step/harness/compare/v0.1.1...v0.1.2) (2026-09-16)


### Bug Fixes

* **dev-exec:** point deployed skill to canonical workstation runbook ([5d00e61](https://github.com/misty-step/harness/commit/5d00e61fe714968fb58da1c149daf2f3f6a65747))
* **references:** repair deployed navigation and guard package boundaries ([0ba6496](https://github.com/misty-step/harness/commit/0ba64964213a272b0cc34ba8de8db5fb08c74803))

## [0.1.1](https://github.com/misty-step/harness/compare/v0.1.0...v0.1.1) (2026-09-16)


### Bug Fixes

* **hooks:** reject unknown remote revisions before secret scanning ([9655a4b](https://github.com/misty-step/harness/commit/9655a4b974e05db0bf690d670cf27924ca5baddb))

## [0.0.1](https://github.com/misty-step/harness/compare/v0.0.0...v0.0.1) (2026-09-16)


### Bug Fixes

* **audit:** needs-user stops the run per premise gate ([349043b](https://github.com/misty-step/harness/commit/349043b4647c2c35714ba2d65744aff293c4fc20))
* **ci:** pin Landmark action to nested-extends repair ([552deaa](https://github.com/misty-step/harness/commit/552deaa6fb0e23252b113a4924eb34c9ff3217ea))
* **config:** align openrouter x-ai/grok-4.6 and google gemini model identifiers ([9ab66a5](https://github.com/misty-step/harness/commit/9ab66a50739e6404176134e1c7959d429a78b2c8))
* **config:** disable browser relay by default ([3433283](https://github.com/misty-step/harness/commit/3433283b914e07ba0c46dbe1bbb2400037fec42b))
* **config:** persist Pi composer shape ([6c5da23](https://github.com/misty-step/harness/commit/6c5da23c57d0a153ec10a2fd8e922a40adbad03a))
* **config:** remove hostname status segment ([53e10e4](https://github.com/misty-step/harness/commit/53e10e4b1afc9ae88fd9fac3949718a272483ada))
* **config:** restore hostname status segment (MIS-40) ([c0be3fc](https://github.com/misty-step/harness/commit/c0be3fc20e54335460c22f42eb8fbd7c4ea6b549))
* **config:** retune task/smol roles and expand fallback chains ([5b7e668](https://github.com/misty-step/harness/commit/5b7e6688ee5a6c75e94a7f7f173e120d34332d0b))
* **config:** update google-antigravity gemini-3.8-flash model slug ([06c1c17](https://github.com/misty-step/harness/commit/06c1c179d6f1e7b4dd1297ea3f271fd6ab0a82bd))
* **config:** update google-antigravity gemini-3.8-flash model slug ([ff2165a](https://github.com/misty-step/harness/commit/ff2165a1d193753522c878527865d346a5d39a79))
* **elicitation:** agents hand off to /explore-unknowns, never self-load ([73c9c3a](https://github.com/misty-step/harness/commit/73c9c3aa7fa1230e6729f66c76baff24c6ffb326))
* **evidence:** inspect sanitizes before unprimed critique dispatch ([968641f](https://github.com/misty-step/harness/commit/968641f497935b20f94509382b95e6649e329251))
* **executive:** respect operational authority boundaries in step 9 and escalation ([fe4f464](https://github.com/misty-step/harness/commit/fe4f46498bffb91ea3a699b86806b5d088e0e76c))
* **executive:** separate pre-merge gates from post-merge deploy and harden lease handling ([1ff31d4](https://github.com/misty-step/harness/commit/1ff31d4a3fb4e0a97990f9683a71afd2779084b7))
* **extensions:** pin LOC metrics to HEAD snapshot and simplify status row ([c9d6b23](https://github.com/misty-step/harness/commit/c9d6b23babf9a72d4af5e3075f39f79d0957d60e))
* **forest:** scope credential authority ([9b9d619](https://github.com/misty-step/harness/commit/9b9d6191a69781189e77375c0fbf8a909bd982ec))
* **foundation:** differentiate Rust structural nesting proxy from size limits ([7f3ed0f](https://github.com/misty-step/harness/commit/7f3ed0f0889ce665fd54d0006c8790831989b7d6))
* **foundation:** gate counts packed output; use lean pack flags ([40dcaa5](https://github.com/misty-step/harness/commit/40dcaa5bfde78f5bc3ae0fd5723407025dbaea5b))
* **foundation:** scope Rust complexity proxies to control flow ([b2ce5e2](https://github.com/misty-step/harness/commit/b2ce5e2fa4c2233c567a23a676587f07766050cb))
* **harness:** give deepseek a fallback runway; make the chain walk drift-free ([f90ec78](https://github.com/misty-step/harness/commit/f90ec78abfc87e66616f994ede28082330c08929))
* **harness:** run delegated tasks in the working tree, not worktrees ([0e0083c](https://github.com/misty-step/harness/commit/0e0083cae95b26d84a148827c22f339e0a0ccf81))
* **hooks:** exclude .git from trufflehog filesystem scan ([39d0a5f](https://github.com/misty-step/harness/commit/39d0a5f193d61eb15afd4b7c877ac5e613f2f099))
* **install:** maintain workspace root AGENTS.md symlink ([d05727d](https://github.com/misty-step/harness/commit/d05727d5f73d2d7bee9d3b4c6431f3b7ad77c634))
* **loc:** batch committed object reads and cache-only passive hooks ([3f2eb56](https://github.com/misty-step/harness/commit/3f2eb564f08aee768ef90124aa9d21d21ac36580))
* **models:** keep DeepSeek V4 Pro at max effort ([5e319d2](https://github.com/misty-step/harness/commit/5e319d28c060eec16148ac23734efa08049ed57d))
* omit unset optional fields from Landmark manifest ([aa0fcad](https://github.com/misty-step/harness/commit/aa0fcada8c3b0615aada99e6b1aae7db686fdec5))
* **policy:** portable skill://research reference in grounding mandate ([7618176](https://github.com/misty-step/harness/commit/76181765d4ebc27f1987433692be56bfc54ce9f8))
* **pulse:** condition complexity percentile aggregates on numeric analyzers ([7b914a6](https://github.com/misty-step/harness/commit/7b914a69046c5d75dff2256403f427bb599788d5))
* **pulse:** condition complexity percentile aggregates on numeric analyzers ([3757c7f](https://github.com/misty-step/harness/commit/3757c7f1c474bd813992da172de64f8f6a11b038))
* **pulse:** make report baselines deterministic ([c30d758](https://github.com/misty-step/harness/commit/c30d7582d6a7def14fa5a8d09d06e08b78e95022))
* **release:** complete Landmark product context ([5142993](https://github.com/misty-step/harness/commit/514299363155362d2793f053ddd92696be1fbdb5))
* **sdlc:** clarify native attachment capabilities and fallback boundaries ([8e67e39](https://github.com/misty-step/harness/commit/8e67e396900dcc2c215bc6ef84bd3c60232fcb58))
* **skills:** make six options a floor on every prototype pass ([4a0150c](https://github.com/misty-step/harness/commit/4a0150c09e3e6d76fe85b6e84cd049efaa207103))
* **skills:** preserve backlog read-only contract ([7128c37](https://github.com/misty-step/harness/commit/7128c374a0312568597673f630161067c890ee99))
* **skills:** require annotated Hunk walkthroughs ([4d6cb43](https://github.com/misty-step/harness/commit/4d6cb43128d3eff2e91aeab61b58ed9cf8d4c82a))
* **skills:** require primary-source research in core-docs ([94b8895](https://github.com/misty-step/harness/commit/94b889506fbe7257f4b7f613b6218ea4c485bfbf))
* **skills:** separate credentials from workload identity ([216dfaf](https://github.com/misty-step/harness/commit/216dfafa7e3ae91ba395d2d703a0cd1dbb69fcc1))
* **skills:** taste-gate code-review and deliver findings ([fbb35fa](https://github.com/misty-step/harness/commit/fbb35fabb5d1ade898d86603e60509891b25cb66))
* **skills:** taste-gate code-review and deliver findings ([#55](https://github.com/misty-step/harness/issues/55)) ([b644052](https://github.com/misty-step/harness/commit/b6440521e61fc7bd72c3e2fcb61778d1f292be82))
* **telemetry:** track the parser 5330df9 claimed but gitignored ([a92b889](https://github.com/misty-step/harness/commit/a92b8895aaba05a854f139977fd5c7c147cb1226))
* **theme:** enforce dark-ember across dark and light slots ([c7c52f0](https://github.com/misty-step/harness/commit/c7c52f068f33a2b095802ce7c1e178da2797d302))
* **workstation:** latch pressure alerts with hysteresis and per-key cooldown ([4c54650](https://github.com/misty-step/harness/commit/4c54650af133c8162e8a4ff25edc0b3e3cc6c624))
* **workstation:** recover invalid health state and resolve Bun path ([052864b](https://github.com/misty-step/harness/commit/052864bb5380b9b175bb25fef66c2f162be4c747))
* **workstation:** send a plain uint32 to gdbus CloseNotification ([065d547](https://github.com/misty-step/harness/commit/065d5472f1ec20082e0a6162af79fa12bb732c46))


### Features

* add Exa web-search extension and authenticated-commands skill ([f58f177](https://github.com/misty-step/harness/commit/f58f177c4899a48f7b03dd49ebc6bad07cf6d1c9))
* add polish interaction loop ([324ea63](https://github.com/misty-step/harness/commit/324ea630a05fce75a582e49518ed6e3febc37782))
* add Torvalds design review ([0d34d97](https://github.com/misty-step/harness/commit/0d34d97afe7c188a2c1b48c220f419b951c1b142))
* **advisors:** add focused review council ([f160031](https://github.com/misty-step/harness/commit/f160031440fd497965283b77b58a93e1f31df475))
* **advisors:** strengthen lane model routing ([3aa0112](https://github.com/misty-step/harness/commit/3aa0112f078a4a77d98741bd85c66234324b28fc))
* **audit-simplifications:** add dependency-ladder lenses ([3c42760](https://github.com/misty-step/harness/commit/3c42760cf6b218b7d4abd81b1182504e1948fcb6))
* **audit:** port audit-choices skill ([41a9c9c](https://github.com/misty-step/harness/commit/41a9c9c732bfc54abdab8b4bebc617b361fd4cf0))
* **brief:** consolidate orient and priorities into one executive brief ([3554717](https://github.com/misty-step/harness/commit/355471782d2abcc5e029500c668ac2d81ead8ef3))
* **chrome:** session card and tool-aware working state (ADR-017) ([6eb0f08](https://github.com/misty-step/harness/commit/6eb0f08250c54d4ae4b7cdd3ea4a89b391379698))
* codify software delivery workflow ([242dad9](https://github.com/misty-step/harness/commit/242dad9f9446080affce02db03af2aad7f61d31a))
* **config:** add ast-grep skill, tokyonight theme, and statusline ([c50d018](https://github.com/misty-step/harness/commit/c50d0186d3f70b53679d7c19f282c264640653ea))
* **config:** default Astra roles to high and introduce extreme alias ([6376169](https://github.com/misty-step/harness/commit/6376169aaf8d7fee74d77209f01eecff0405d9bf))
* **config:** expand enabledModels with frontier, Grok 4.6, and high-performance open weights ([bc0302f](https://github.com/misty-step/harness/commit/bc0302fc98b3b12b83c6f3c1b8207b38cf3dbd17)), closes [hi#performance](https://github.com/hi/issues/performance)
* **config:** pin security reviewer to deepseek, keep fallback chains flat-rate ([a4e76b0](https://github.com/misty-step/harness/commit/a4e76b03626669baffab6f525355ccccbf64a716))
* **config:** prefer Flash default and consolidate fallback chains ([bfeaa19](https://github.com/misty-step/harness/commit/bfeaa1980bb71d3ed3777bccfa4e0a353b512c47))
* **config:** remove enabledModels allowlist to expose all catalog models ([eebcbf2](https://github.com/misty-step/harness/commit/eebcbf2dfa834bd2383f3e858c305cd1c62f390a))
* **config:** restore Astra-first routing and prune retired owned keys ([5343a1b](https://github.com/misty-step/harness/commit/5343a1b8e4366df2a073deaec2ee8bd07ad70a74))
* **config:** set default gemini 3.8 flash, switch muse spark to contributor, restore external skills verbatim, and establish provenance rule ([216d378](https://github.com/misty-step/harness/commit/216d37851a2d86b8526cc9f32563b496d4d22505))
* **config:** shrink default model and MCP surface ([1cb8044](https://github.com/misty-step/harness/commit/1cb8044262db6f3cfdf18cfe339e41fef98b63bf))
* **config:** subscription-first fallbacks at catalog-max effort ([523f46d](https://github.com/misty-step/harness/commit/523f46dd865a99a9f03406292fa018fc42b4b990))
* **config:** tune fallback chains to Pareto frontier with Muse Spark 1.3 and GLM-5.3 ([0cbfbe7](https://github.com/misty-step/harness/commit/0cbfbe75c692ea938e3c1d6279552faba37ee1da))
* **config:** update Claude Fable to 5.1 ([4af2b35](https://github.com/misty-step/harness/commit/4af2b35d82c087a70986332557cd52c4e4e4ed94))
* **config:** update Gemini Flash to 3.8 ([58d56dd](https://github.com/misty-step/harness/commit/58d56dd199c4ca551023db5cef26ae9c6cb8de0d))
* default to Cerebras qwen-3.8-27b with one-shot failover to OpenRouter mercury-2.5 ([cac2b69](https://github.com/misty-step/harness/commit/cac2b69ddefb6e23cadc6224e93dbde77399045e))
* **dispatch:** update model roles, fallback chains, and policy ([b07f8fb](https://github.com/misty-step/harness/commit/b07f8fb0a899715804e41e013fd3828e2f40b2c3))
* document privilege routing and deploy guidance safely ([1318755](https://github.com/misty-step/harness/commit/131875585a249a21b290519a7ccebf483eb8c9dc))
* **elicitation:** adopt explore-unknowns wholesale, retiring grilling ([5bac8ed](https://github.com/misty-step/harness/commit/5bac8ed28c580f929f6d7243ff71ca027674f851))
* establish pi-config for pi harness preferences ([7b2fdc8](https://github.com/misty-step/harness/commit/7b2fdc898ed929d876a6d54f97e6118daecea423))
* **evidence:** publish reviewer-open PR media on here.now ([c88980f](https://github.com/misty-step/harness/commit/c88980f432d65502dd8e66ba577583181f133047))
* **evidence:** require reviewer-open PR attachments ([357de87](https://github.com/misty-step/harness/commit/357de87dbc0c468985c266dd7a332975b473e587))
* **evidence:** unprimed subagent critique gates visual acceptance ([fa17d89](https://github.com/misty-step/harness/commit/fa17d893e1eda40fb6a046931d41a6edfe8bae97))
* **executive:** add tracker mode branches and separate gates from deploy commands ([9745cca](https://github.com/misty-step/harness/commit/9745ccaaa97e584cd32e1b102204a0bb57e5c25b))
* **executive:** enforce recursive delegation and scoped deployment ([5c9be02](https://github.com/misty-step/harness/commit/5c9be02d239c40187384b30953540672f1ab00dd))
* **exocortex:** generate skill from misty-step/exocortex ([789ae58](https://github.com/misty-step/harness/commit/789ae58ddd0aecad34063f53304665f215a9418a))
* **extensions:** deploy LOC extension with hook-maintained cache ([cb9d440](https://github.com/misty-step/harness/commit/cb9d4402decbaf6bd29f39fe8555094a0055ff60))
* **foundation:** add behavioral test baseline controls ([495bba9](https://github.com/misty-step/harness/commit/495bba934cfbbad63d0e98fb73be757af9272b6f))
* **foundation:** add per-module context budget control ([bbd29ff](https://github.com/misty-step/harness/commit/bbd29ff75fea48ef1895ca94f93a07a40322f07f))
* **foundation:** test discipline — outermost surface, stored-value assertions ([ffb7e32](https://github.com/misty-step/harness/commit/ffb7e32bf20c7f2a9b891219cd85b5855fafd301))
* **harness:** add agent ergonomic judgment ([e78eea5](https://github.com/misty-step/harness/commit/e78eea55bc7db2bb263b97d7191713dff7a194ca))
* **harness:** add pokayoke as an explicit error-proofing skill ([2b98b32](https://github.com/misty-step/harness/commit/2b98b3274a45d07ede8b37375a116f1cf103c383))
* **harness:** carry the host-resource rule into every pi session ([f012891](https://github.com/misty-step/harness/commit/f012891a412d4348ee9fcd6a40e7b7567b95a4cd))
* **harness:** declare the retry budget; walk a configured fallback chain ([5dfad82](https://github.com/misty-step/harness/commit/5dfad82c6101baa0f90b1f39c5289fcb32664d3e))
* **harness:** hang run-scoped scratch routing off the pi() launch hook ([15c3b87](https://github.com/misty-step/harness/commit/15c3b87006763e73e2690455a93e49241d7fd54d))
* **harness:** make host-resource bounds binding in the global guidance ([519aa2c](https://github.com/misty-step/harness/commit/519aa2c30b180caca13d078279eb064408ddeb8e))
* **harness:** name pokayoke in pi-config primitives ([643fad1](https://github.com/misty-step/harness/commit/643fad1801b0cf8ae2dd4982dfa661aa1d91b43d))
* **harness:** name pokayoke in the global standing guidance ([eeba5c2](https://github.com/misty-step/harness/commit/eeba5c2ee63d9c39cb0115c6bf7a91275dffc290))
* **harness:** own global AGENTS.md so every pi session carries pokayoke ([30edf53](https://github.com/misty-step/harness/commit/30edf538793af7fcc84f8a0cba95b98dd2c774dd))
* **harness:** repartition core rules and session context ([21213a1](https://github.com/misty-step/harness/commit/21213a1b904f84987e363538de58ef230625f783))
* **harness:** vendor exe.dev skill and Astra default (MIS-40) ([fa8f7a4](https://github.com/misty-step/harness/commit/fa8f7a468ad310b9fe199866db1bdad3134e0569))
* **image-budget:** cap inline image bytes per request (ADR-019) ([b9833a7](https://github.com/misty-step/harness/commit/b9833a753791575612a7a3523ba3edfc76a595b1))
* **install:** reinstall OMP config on pre-push ([941f904](https://github.com/misty-step/harness/commit/941f904aec731c93f2ea3b41fa66f54153b1c4fa))
* introduce evidence-packet skill and clean runtime configuration ([#44](https://github.com/misty-step/harness/issues/44)) ([b1042cd](https://github.com/misty-step/harness/commit/b1042cddc9c46b0df4e8b6d7ccbbbccb0c285564))
* **linear:** small workspace CLI instead of an MCP bridge ([7fa2224](https://github.com/misty-step/harness/commit/7fa2224d43fee1b439bf71db84bd9f101da470f8))
* **loc:** add in-process async cache worker and worktree resolution ([06e082a](https://github.com/misty-step/harness/commit/06e082a1f663130fd635ca7f83d7c47917ff5058))
* **measurement:** fleet telemetry parser; checkpoint removed; CR-03 edge ([5330df9](https://github.com/misty-step/harness/commit/5330df9a9d80fdf60efc42249c5357b0f49af246))
* **openrouter-live:** bridge pi's model catalog to the live OpenRouter list ([7590ad2](https://github.com/misty-step/harness/commit/7590ad2de53fe553e9015cd8fc1ed3eea10c5795))
* own the shared harness primitives (skills, guidance, pass-env) ([6d51473](https://github.com/misty-step/harness/commit/6d5147332e812478e27b11d267039e545fe46140))
* **pass-env:** add portable pass launcher and harness guidance ([eb22181](https://github.com/misty-step/harness/commit/eb221816a409f9959c9b3d2ec51e5cb23df82856))
* **policy:** render operator policy statements before acting on them ([63e49ba](https://github.com/misty-step/harness/commit/63e49ba1eb5c45f45057bd1148651f86e4a2a714))
* **policy:** vendor exocortex skill; aggressive ground-and-write-back mandates ([128f4a5](https://github.com/misty-step/harness/commit/128f4a5390b13900a96cb8ff2c165f1a04e896c6))
* **pulse:** render indexed engineering health reports ([c7b0a46](https://github.com/misty-step/harness/commit/c7b0a461fe3e94ad9676bd6c1b59726038b8a4a4))
* **research:** add primary-source research skill ([6d2a8b2](https://github.com/misty-step/harness/commit/6d2a8b2494468d6e73a738b4c2da497c5a904af4))
* scope integrations and clarify documentation ownership ([7d7276b](https://github.com/misty-step/harness/commit/7d7276b7e38830ae636e9626dd0cbd0ca0ee6a6d))
* **sdlc:** establish pull request visual and native media standard ([85c5c25](https://github.com/misty-step/harness/commit/85c5c257b142fca6d94dd708660c76480afd9b61))
* **security-review:** enforce approved-model policy, block remediation ([bbe7f03](https://github.com/misty-step/harness/commit/bbe7f032ee0fe6fdb20f13ba2202caf6128cdef4))
* **skills:** add 'decide' executive brief skill ([dcc1165](https://github.com/misty-step/harness/commit/dcc1165a345d3f774d24b4406472c67d522bbc01))
* **skills:** add 'decide' executive brief skill (ADR-016) ([6108cbc](https://github.com/misty-step/harness/commit/6108cbc8bf9a57d30f79c4f9638ad0a3c15b7d98))
* **skills:** add audit-simplifications coverage audit ([1bb7ba5](https://github.com/misty-step/harness/commit/1bb7ba5b270d4594d574fce2dafe89fc0fdbb9c7))
* **skills:** add backlog assessment and grooming flows ([0232cd0](https://github.com/misty-step/harness/commit/0232cd064b6b0160345c5b0ec7af04486c937372))
* **skills:** add backlog skill ([bd6b51a](https://github.com/misty-step/harness/commit/bd6b51adef64a3aa1c9f7c944da5c216693bc28c))
* **skills:** add checkpoint skill for the interval ledger CLI ([8dcf51a](https://github.com/misty-step/harness/commit/8dcf51a4ec7a47c184822cf5fe21cf82231aa677))
* **skills:** add core-docs skill and design note ([1151ae2](https://github.com/misty-step/harness/commit/1151ae2ea8369d3e05b5e97a384033883aeaf732))
* **skills:** add curated global skills and installer wiring ([4955db6](https://github.com/misty-step/harness/commit/4955db6b8d3983afa87e8adb3d084bc19ade2628))
* **skills:** add cyclomatic and structural complexity controls to foundation, audit, and pulse ([69aecf6](https://github.com/misty-step/harness/commit/69aecf695e7603403e5edd4cc06c159b7bc8c8d1))
* **skills:** add cyclomatic and structural complexity controls to foundation, audit, and pulse ([2f5065e](https://github.com/misty-step/harness/commit/2f5065e821ef9454032263c225ef51367b3f3ab3))
* **skills:** add deliver ([178bf66](https://github.com/misty-step/harness/commit/178bf660304d6cacdcfeec08af2e9700225c8b6f))
* **skills:** add diagnose ([8443b77](https://github.com/misty-step/harness/commit/8443b77e58bde1c26499c55a29b85a74b489e0d6))
* **skills:** add executable-design and now-next flows ([c4a4a08](https://github.com/misty-step/harness/commit/c4a4a08c2c54a920c7e3e2c9697336e62e03729c))
* **skills:** add extract-module investigation pipeline ([3d95aa7](https://github.com/misty-step/harness/commit/3d95aa7a777773fbbd62901ff5dc251f3041dda3))
* **skills:** add Field Station repository reports ([#66](https://github.com/misty-step/harness/issues/66)) ([784c6f2](https://github.com/misty-step/harness/commit/784c6f2f10211e4fc9c7d9e080ed2ac96bf20280))
* **skills:** add forest-executive skill ([f008bd3](https://github.com/misty-step/harness/commit/f008bd3993a239f8f4378e27a7d05b8b0ce3b399))
* **skills:** add general executive skill ([2f2f38f](https://github.com/misty-step/harness/commit/2f2f38ff34bc6ffb2ee2928a3e0fb3f14f6a7155))
* **skills:** add observability audit program ([1832432](https://github.com/misty-step/harness/commit/18324325cb2e7e74d98e5b2e1757bdabd6ff33d7))
* **skills:** add operator-invoked understanding flow ([1b74783](https://github.com/misty-step/harness/commit/1b747830afc89d114f403d4443cfeb8f5130cb5a))
* **skills:** add resilience skill and wire prerequisites into foundation ([2a2e8d9](https://github.com/misty-step/harness/commit/2a2e8d94786b2c9c9e2da2013d73f7dfd49c1c48))
* **skills:** add show-me visual guidance ([914aa47](https://github.com/misty-step/harness/commit/914aa47adb59d69c13bcbb734abdd726866f5f6a))
* **skills:** add tri-model security-review skill (GLM 5.3, Kimi K3, DeepSeek V4 Pro) ([f501825](https://github.com/misty-step/harness/commit/f50182543e097a1eeac15a2e09b96447cde718f3))
* **skills:** add user-invoked brief variants for evaluation ([1730870](https://github.com/misty-step/harness/commit/17308702e269a9c3e435b28333e7b03ad53ba423))
* **skills:** add user-invoked product-description skill ([46d3582](https://github.com/misty-step/harness/commit/46d358257e86380b069c53c15ab558fe0a7e2dc3))
* **skills:** add user-invoked pulse dashboard skill ([da500c3](https://github.com/misty-step/harness/commit/da500c32fc6a5da08416c96b046aa792f690c915))
* **skills:** consolidate brief skill on brief-editor specification ([d39088f](https://github.com/misty-step/harness/commit/d39088fb047624b260ba8ae257fe6c151f027df7))
* **skills:** gated lens code-review ([c474660](https://github.com/misty-step/harness/commit/c4746605b579faa4acc454e0da4a5da6637f0224))
* **skills:** give groom a default multi-lens investigation pass ([8139ca0](https://github.com/misty-step/harness/commit/8139ca013900a445ad41a5e2617ac9fe6cf14c16))
* **skills:** instruct code-review to delegate to verifier subagents ([a1dc090](https://github.com/misty-step/harness/commit/a1dc09047c19a8bceef3dc038b54b49f21cc030f))
* **skills:** introduce hunk tool skill and interactive review guidance ([#45](https://github.com/misty-step/harness/issues/45)) ([b3936eb](https://github.com/misty-step/harness/commit/b3936eb948377acee2f4d3b10ee2454fb7bfe472))
* **skills:** overhaul SDLC suite with capture, refactor, explore-design, and decoupled review ([4a8cbec](https://github.com/misty-step/harness/commit/4a8cbecefc74c6b0731ef276855187de2c49c8c0))
* **skills:** prototype catalog and Emil/Leon refs ([837f1de](https://github.com/misty-step/harness/commit/837f1de92c033457ba67e1dd1a26f474c132e5eb))
* **skills:** replace grill-me with grilling ([70dda1b](https://github.com/misty-step/harness/commit/70dda1b36ebbc8d6fc3773a01427d04d09f0c27a))
* **skills:** rewrite release as review, CI, ship, watch ([6b0b6ba](https://github.com/misty-step/harness/commit/6b0b6bacfe5520f68bbecea4068f1ada6c8670d7))
* **skills:** separate deterministic linting from contextual review ([b11c5bd](https://github.com/misty-step/harness/commit/b11c5bd94008ee9c9e11d80014506f4a9aceb644))
* **skills:** task security-review models with full-spectrum audits and fix script paths ([580e59d](https://github.com/misty-step/harness/commit/580e59d151c0ae7dbae7f9df7a4eb560a5d1dd90))
* **skills:** vendor show-me, wrangler, and find-bugs verbatim from upstream ([cc75b01](https://github.com/misty-step/harness/commit/cc75b013907f022f7934736223137bab9e633dd0))
* **statusbar:** replace built-in path with cwd extension ([7de6a75](https://github.com/misty-step/harness/commit/7de6a7508304fc61babf9966a591e395a271f479))
* **statusbar:** surface cwd and loc on the main status segment ([87c40e6](https://github.com/misty-step/harness/commit/87c40e6abd5484306f561c532df81868817a0cfa))
* **statusline:** restore mode segment for loop and goal visibility ([c110ed1](https://github.com/misty-step/harness/commit/c110ed1a0ebac41439a1f91b2bfee86a0707cfea))
* **statusline:** streamline segments and update host icon to padded server glyph ([1871261](https://github.com/misty-step/harness/commit/1871261ca92964f7d18cf5f7bc636c3f81aa8881))
* **theme:** align default omp theme with tokyonight ([f4cef25](https://github.com/misty-step/harness/commit/f4cef25e6937a29a9f40c2bd4ddbf97fa403df24))
* **themes:** add ember-dawn light theme ([63a684d](https://github.com/misty-step/harness/commit/63a684d5164d3cb8982c9d897ef6bb2f65e74d9e))
* **themes:** switch defaults to Everforest ([42cde5c](https://github.com/misty-step/harness/commit/42cde5cd0ecf47af5eded6d750feb47aa012aa64))
* **tooling:** add grievance inbox CLI, install target, and headless config ([e36798b](https://github.com/misty-step/harness/commit/e36798b583d61f9ddc7a6227a28365c163ca568f))
* **verification:** add repository-owned verification authoring ([6a7430b](https://github.com/misty-step/harness/commit/6a7430bd37cd5d024d12ba483f20c46d07bbb316))
* **watch-deploy:** add soak gate, hand off from deliver ([886d2fb](https://github.com/misty-step/harness/commit/886d2fb69ee826fba57f1bb4ce320c06cb0d050f))
* **watchdog:** adopt philosophy-first CANON and continuous Steward advisor ([f7b3487](https://github.com/misty-step/harness/commit/f7b3487aba61e63ebad2a215ecec4667a4957e0f)), closes [hi#reasoning](https://github.com/hi/issues/reasoning)
* **watchdog:** slim closeout to flat-rate correctness advisor ([9c92312](https://github.com/misty-step/harness/commit/9c92312f6cf42d33fccca0256cffd187067e2748))
* **workspace:** consolidate harness setup, guidance and release automation ([b11caa4](https://github.com/misty-step/harness/commit/b11caa4a52aed2b2d1339dcc30efd8f62ddd706c))
* **workstation:** publish opt-in bounds and memory postmortem ([1470033](https://github.com/misty-step/harness/commit/1470033788822558be44ae1323440c7295d5072c))
* **workstation:** specify run-scoped TMPDIR scratch routing ([fbf5b53](https://github.com/misty-step/harness/commit/fbf5b53f87d58ddb9e47be23a0dde94fafbeb69a))


### Reverts

* **chrome:** keep pi's stock working spinner (ADR-017) ([9dfb12f](https://github.com/misty-step/harness/commit/9dfb12fc0e1098d4038c55c97442e219bf76bccd))
* **install:** remove workspace root AGENTS.md coupling ([34eea5b](https://github.com/misty-step/harness/commit/34eea5b2b3bceb63627283530dceb4cc10b795f7))
