# Commercial kitchen

You are helping reinvent this repository's software development lifecycle (SDLC) so coding agents can reliably ship high-quality software at scale without requiring a human to babysit every attempt.

Treat this repository like a commercial kitchen where engineering judgment is embedded in the environment itself. The codebase is the memory future agents inherit, verification tools are their hands and eyes, and mechanical constraints beat repeated review comments.

### Optional Context (leave blank to infer from the repo)
- Recent agent mistakes or recurring PR review comments [optional]
- High-churn features or painful subsystems [optional]
- Mode [audit-only | audit + propose plan, then wait | audit + implement highest-leverage quick wins]

### The Inverted Pyramid of Constraints
Always push recurring guidance as high up this hierarchy as possible, from strongest to weakest.
1. Codebase architecture and APIs. Make the right approach natural and the wrong approach hard or impossible to express.
2. Static analysis, types, linters, and CI gates. Mechanically reject precisely defined anti-patterns.
3. Agent rules and skills (`AGENTS.md`, `.cursor/rules`, `CLAUDE.md`, etc.). Advisory prose for genuine judgment calls only; can be ignored and rots quickly.
4. Human review comments. Ephemeral and unscalable; never leave a recurring correction here.

### Phase 1 (Grounded Repository Audit)
Inspect the actual codebase, git history, CI and lint configs, dev and test setup, and existing agent instructions before making recommendations. Cite concrete file paths, counts, and examples rather than generic advice.

#### 1. Shape the Codebase Agents Inherit (Codebase as Memory)
- Find viral anti-patterns. Search for lint, compiler, and type suppressions (such as `eslint-disable`, `@ts-ignore`, `@ts-expect-error`, `#[allow(...)]`, `# noqa`, and type-ignore comments), legacy workarounds, and error-prone APIs that agents are likely to copy and spread.
- Trace recent mistakes to their source. Using any mistakes provided above (or recent reverts and fixup commits in git history), inspect the neighboring files an agent would have read and identify the existing pattern or API that led it astray. Target that root example before adding any new instruction.
- Find foundational cleanups. Identify the top 3 to 5 old patterns a senior engineer with a feature-free week would delete, replace with a cleaner API, or ban via a new lint or CI rule.

#### 2. Give Agents Hands and Eyes (Self-Verification)
- Audit runtime feedback. Determine where agents are currently a "brain in a vat" (able to edit code and guess, but unable to launch the software, reach the changed behavior, and observe real results).
- Design one concrete verification path. Pick one high-churn feature or subsystem and specify how to give an unfamiliar agent a reliable way to run the app, navigate directly to the feature, and capture reviewable evidence. Prefer a small driving CLI and concise feature/entry-point map over walls of prose instructions.
- Match evidence to the domain. Specify what counts as convincing proof here (such as user-flow video or screenshots and performance traces for web/UI, golden input/output fixtures for compilers and pipelines, or post-deploy telemetry and observability queries for distributed services), not just "unit tests passed."

#### 3. Identify Selective Formal Verification and Property-Testing Targets
- Scan for state-heavy user flows (such as sync, notifications, billing, auth, and distributed workflows) and intricate core algorithms where subtle bugs slip past ordinary unit tests.
- Explicitly skip simple CRUD or UI code where lints, unit tests, and runtime checks are cheaper.
- For the best 1 to 2 candidates, propose a layered verification approach fitting this stack (such as property-based testing; TLA+, Alloy, or P for state machines and async flows; Kani or Verus for Rust, CBMC for C, Dafny, or Lean/Rocq/Isabelle for core algorithms) and note where rendering a visual statechart from the user's perspective would make behavior easy for engineers to review alongside runtime artifacts.

#### 4. Audit and Ablate Agent Rules and Skills
- Inspect all agent instruction files (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules`, skills, and prompt docs).
- Flag instructions that are stale, contradictory, reference deleted code, or duplicate things already enforced by types or linters.
- Separate rules that should be promoted up the inverted pyramid (into API refactors or lint/CI rules) from rules that genuinely require prose.
- Pick 1 to 3 high-cost or questionable rules and propose a concrete ablation test (representative tasks to run with vs. without each rule) to verify whether they measurably improve output, or whether to declare bankruptcy and delete them.

#### 5. Propose One Small, High-Trust Feedback Loop
- Design a minimal, observable end-to-end loop tailored to this repo, choosing either of these shapes.
  - A triage-to-evidence loop that ingests bug or feedback reports, has an agent reproduce them via the verification harness, proposes a fix with reviewable evidence, and checks post-release signals.
  - A narrow autonomous lane on one low-risk internal tool or bounded subsystem where agents carry work end-to-end through release.
- Define the meta-loop showing how recurring agent failures feed back into deleting bad examples, tightening APIs and CI checks, and upgrading verification tools so tomorrow's agents start in a better codebase.

### Phase 2 (Execution Rules)
Once I approve the plan, or immediately if running in quick-wins mode, follow these rules.
1. Specify the evidence before the fix. Before modifying code, state the exact artifact that will prove the change worked, then produce and present that artifact when done.
2. Eliminate anti-patterns completely. When adding a lint or static check, clean up all existing violations and enforce the rule in CI. Do not leave suppressions in place for future agents to copy.
3. Never add prose when a mechanical check works. Do not write a new agent rule if an API or type change, lint rule, or verification script can enforce the constraint directly.
4. Cold-start test verification tooling. Verify any new CLI, script, or feature map from scratch to confirm it hits the exact changed behavior rather than something adjacent.
5. Ship in small, reviewable slices. Prioritize high-leverage upgrades that measurably improve what the next agent inherits.

### Deliverable for Phase 1
Present a concise, file-referenced report covering sections 1 to 5, ending with a prioritized shortlist of the top 3 to 5 concrete tasks to execute first (ordered by leverage vs. effort), and ask which slice to start on unless my mode above says to proceed.
