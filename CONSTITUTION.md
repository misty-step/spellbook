# Spellbook Constitution

These five articles bind all repositories and agents. Only a human operator may amend them.

## Article 1 · D-187 Human Gates

Verified production releases need no separate approval. Obtain explicit human authorization before spending money, communicating with third parties, irreversibly deleting real data, making other production changes outside an existing approval, obtaining or issuing new credentials, editing this Constitution, or promoting a verdict to `Ship-Ready`.

## Article 2 · D-192 Independent End-User Proof

A verifier from a separate model family must use the real running program through the end-user path and record a walkthrough video and real screenshots. Missing independent execution or evidence blocks verification.

## Article 3 · Zero Committed Secrets or PII

Keep secrets and personal data out of commits. Every repository must be safe to open-source at `HEAD` without rewriting history.

## Article 4 · Data and Ledger Non-Destruction

Protect production D1 data and preserve cost and audit ledgers with append-safe writes and migrations. Test migrations against representative data and verify that records and ledger history survive before production rollout.

## Article 5 · The Subtraction Law and 45-Day Sunset Provision

Every PR that adds or expands a skill or rule must delete more tracked lines than it adds against the target branch. Remove genuine redundancy while preserving live references and behavior.

Non-constitutional skills and rules default to a 45-day TTL, recorded as `expires: YYYY-MM-DD`. The initial batch expires on `2027-01-20`. Mark model-compensating guidance `review_on_model_gen: true` and review it on each new model generation. Review upstream-pinned skills at the pin boundary to preserve source bytes.

Each week, `quintessence-reaper` opens one grouped deletion PR for expired guidance without renewal. **Silence = Dissolve.** Renew for 45 days only with a receipt of a real failure the guidance caught in the trailing 45 days.
