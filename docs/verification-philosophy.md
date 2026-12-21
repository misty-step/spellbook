# Verification philosophy: why adversarial critics bloat code, and the goal-driven fix

This page is for human readers. The agent-facing rules live in [`skills/verify/SKILL.md`](../skills/verify/SKILL.md); this explains why they are shaped that way.

## The primitive comes first

Verification is one principle: **observed proof, on the real running artifact, that the change keeps what its intent promises.** Every rule in the skill follows from it. The real artifact is why mocks, summaries and green CI are never proof. The intent's promises are why the review starts from the intent and acts as the user it describes, and why findings outside those promises do not block. Independence — someone other than the builder, ideally from another model family, doing the breaking — is preferred because builders see what they meant to build.

The principle also says what verification is not. Refactoring, tidying, redesign and full-project recompilation are valuable, but they answer a different question ("is this the codebase we would build today?") on a different cadence. Folded into a slice's review, they turn a bounded proof into an open-ended rewrite, so they run in separately scheduled passes: the [`reflect`](../skills/reflect/SKILL.md) loops, a recompile, a [design exploration](../skills/design-exploration/SKILL.md).

## The symptom

A recent slice shipped with a green unit suite, a passing live walkthrough on the real running path, and syscall-level proof that its writes reached disk. It still went through eight review passes. Each pass was run by a fresh, capable, cross-family critic told to be adversarial and to answer `VERDICT: FAIL` if anything was wrong, and each found something: a crash between two writes, then power loss in the same window, then a hand edit to a data file during a hundred-millisecond request, then the same edit against a legacy schema mid-upgrade. Every finding was technically real. Almost none described a failure the tool's single operator would ever meet. The builder answered each with another guard and another test, and the module came out of review larger, shallower and harder to change than it went in.

That is not one bad review. It recurs wherever a strong model is handed an open-ended gate, and the cause is structural.

## Four root causes

1. **Asymmetric incentive gradient.** An adversarial critic is rewarded, implicitly, for finding any defect, and charged nothing for the complexity its findings cause. A guard against an impossible race costs the critic nothing and the codebase forever. Optimizing a reviewer for "defects found" is Goodhart's law: the measure stops tracking quality once it becomes the target.
2. **Unbounded failure-model scope.** Without an explicit statement of what this system must survive — derived from who runs it and what is at stake — there is no floor under the next hypothetical. `SIGKILL` leads to power loss, to a concurrent manual edit, to a legacy upgrade that drops a column twice. Each step is plausible in isolation, and a capable model can generate them indefinitely.
3. **No simplicity counter-pressure.** The gate asks "can any synthetic reproduction break this?" and never "did this pass make the module deeper or more tangled?". Nothing in the loop values deletion, so complexity only flows one way. Deep modules — small interfaces over substantial implementations, as *A Philosophy of Software Design* argues — are what make software cheap to change, and nothing defended them.
4. **Pass-count amnesia.** Every pass starts cold, so pass six reviews with the energy of pass one. It cannot see that the curve has flattened, that earlier passes already closed the real defects, or that it is now polishing armor with diminishing returns.

## The redesign

The [`verify`](../skills/verify/SKILL.md) skill removes each cause by giving the verifier one goal instead of a recipe: act as the intent's real user on the live artifact, try to break what this intent promises, and return `PASS` or `FAIL` with observed proof.

- **Delta-scoped blocking** answers the incentive and scope problems. `FAIL` is reserved for a broken intent promise, a security, auth or data flaw, or a regression the change introduced. Pre-existing UI or hygiene debt and hypotheticals outside the real operating contract are recorded as one-line follow-up and never block, so there is nothing to gain from inventing the next guard.
- **Right-sizing to blast radius** replaces scripted rituals. A backend or config change is checked against real endpoints and inputs in minutes; a UI change is checked in its real rendered states. Fixed checklists of viewports, videos and crawls spent twenty minutes proving things the change never touched and gave the reviewer more surface to fail on.
- **A two-value verdict** keeps the loop short. Without intermediate grades or pass-by-pass rules, a second pass only asks whether the blockers are gone and nothing new broke.

Real security, secret and data flaws still block whenever they are found, and proof still runs on the real artifact, never on mocks or green CI.

## Why this is a bitter-lesson design

It states a goal and a boundary, not a procedure. Frontier models are good at deciding what evidence a change needs; a checklist written for an older model caps them at its author's imagination and costs time on every run. What bounds the review is the intent's promises and the delta, not the reviewer's appetite, so a stronger model finds real defects faster and still converges.

## How to tell it works

Count, in fresh traces, verify wall-clock time, passes to convergence and net lines added per review pass after the first. All three should fall without an increase in post-merge regressions. If regressions rise, intents are promising too little; fix them there, not by reopening the gate. The [trace mining](../skills/reflect/references/trace-mining.md) skill owns that measurement, and the [`reflect`](../skills/reflect/SKILL.md) loops keep the verification suite itself lean.

Named credit for the ideas here lives in [`ATTRIBUTION.md`](../ATTRIBUTION.md).
