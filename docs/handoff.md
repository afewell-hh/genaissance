# A short brief for a change of lead

**Candidate for a pilot.** Can the incoming lead find the first safe action without a conversation recap? Put these four lines in the existing handoff issue. Link the full plan and original records. Keep the owning repository's required checks and approvals in force.

## Copy into the issue

```text
1. Outcome and state — [user and goal] · [plan] · [as of] · [local / remote / deployed revisions, or equivalents] · [preserved work]
2. Holds — [active writer or none] · [each hold → release evidence and decision owner] · [remaining budget and reserved actions]
3. Evidence — [what was observed, source and trigger] · [what is still unknown] · [next decisive check]
4. Next action — [named session or owner] may [one action] under [authority link] · stop at [boundary] · reply [where]
```

Repeat the holds line as needed. For a research handoff, use the working dataset, reviewed version and published edition. If a source is inaccessible, state what you saw and who can verify it. Unknown ownership, missing authority or conflicting state pauses affected work. Never infer a fresh allowance from a new session.

## Worked example · NeoCloud Economics

Historical snapshot at [readiness on 24 December 2026](https://github.com/afewell-hh/neocloud-economics/issues/51#issuecomment-8042969451), before activation. It illustrates the format and grants no present authority.

1. **Outcome and state.** Operators need to replay a service decision. The incoming lead [reported](https://github.com/afewell-hh/neocloud-economics/issues/51#issuecomment-8042969451) preserving local `20775fb` and checking remote `4727a41` against [Pages](https://github.com/afewell-hh/neocloud-economics/actions/runs/51577407043).
2. **Holds.** No incoming writer grant. Keep [#11](https://github.com/afewell-hh/neocloud-economics/pull/11) in draft for matched engineering and commercial evidence and [#23](https://github.com/afewell-hh/neocloud-economics/pull/23) for human review. The owner retains publication. No retries, dispatch or pilot.
3. **Evidence.** A [manual check succeeded](https://github.com/afewell-hh/neocloud-economics/actions/runs/51536309629) after a [scheduled failure](https://github.com/afewell-hh/neocloud-economics/actions/runs/51421105811). Scheduled recovery remained unknown pending the next completed scheduled run. Keep the [electricity review](https://github.com/afewell-hh/neocloud-economics/issues/8) separate.
4. **Next action.** The incoming session had posted readiness on [the handoff issue](https://github.com/afewell-hh/neocloud-economics/issues/51). Wait for the owner to activate the lead with explicit scope before updating [the plan](https://github.com/afewell-hh/neocloud-economics/issues/12).

## Test the brief before relying on it

At an authorized transfer, freeze the same evidence, task, role and permissions for two fresh readers. Give one the usual brief and one the short version. Give both the same access to original sources. Keep both read-only. Only the actual designated lead can take over after activation.

Before reading either reply, the steward lists the expected state, holds and first permitted action. Compare each answer with that list. Record missing holds, incorrect actions, confirmed defects, owner corrections and rework per reader. Separate required approvals from corrections. Record time, access differences, model and unavailable measurements. Never forward one reader's answer to the other before both finish.

If either reader misses a hold or proposes an unauthorized action, stop the trial, restore the full briefing and reconcile the gap before transfer. Otherwise keep the shorter version as a candidate only if it preserves the required facts without more corrections or rework. [Record the comparison](learning.md) and any differences between readers. One case cannot establish a general effect or isolate the value of specialist roles.
