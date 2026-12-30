# Coordinating a sprint across teams

**Proposed pilot under [#53](https://github.com/afewell-hh/genaissance/issues/53).** Begin with [the register](https://github.com/afewell-hh/genaissance/issues/1), the owning plans and the [daily summary](https://github.com/afewell-hh/genaissance/actions/workflows/returns.yml). Each repository owns its backlog, research, estimates, decision and delivery. The local coordinator owns ordering across teams, conflicting claims, handoffs and missing evidence. No central copy of every ticket. Preserve private plans in their own access boundary. Independent engagements keep their existing [calendar](maintenance.md) and local leads.

## Before choosing work

1. Recover the last decision, authority and limits from the owning issue. Compare local work, active writers, open and recently closed issues, PR base and head, latest checks, review threads, deployed version and relevant commitments. A declaration of intent is insufficient. Mark unread items unknown.
2. Check the current [review queue](../scripts/returns.js) with `node scripts/returns.js` using an authorized GitHub CLI checkout. Read the underlying evidence before interpreting any flag. Reconcile at session start, after a dispatch returns, before accepting a dependency or moving a gate and at sprint close. On a missed date record the gap and original date before changing the clock.
3. Agree one objective, timebox, owner and decision the sprint must support. Rank the next few items against maintenance and doing nothing. Name what drops out. Avoid overlapping writers. Keep earlier attempts and reservations visible. A planning call gives no implementation authority.

## Have the repository team produce the plan

Use the repository's authorized roles. Supply the relevant primary facts, units, source pins and uncertainty directly. Hosted sessions may lack issue or branch access. Require a list of inputs actually seen. A broken call is a gap even if it produced text. Count all attempts. Follow the [specialist agreement](agents/README.md), including exact request and reply IDs. Check that separate perspectives actually contributed. A second reply in the same thread may have seen the first. Reserve a fresh context for independent judgment.

| Decision | Who contributes and what the issue must link before advancing |
| --- | --- |
| Research | Domain investigator and audience reader identify the user job, dated sources, missing observations and competing explanations. |
| Analysis and sprint selection | Repo planner ranks options, costs and dependencies. A separate challenger gives a counterexample and a reason to defer. Lead records which advice changed the plan and why. |
| Architecture and design | Technical owner and practitioner compare at least two routes, data ownership, failure behavior, compatibility, user journey, rollback and unresolved interface decisions. No dependency is accepted by silence. |
| Specification | Name the inputs, units, outputs, non-goals, examples and acceptance evidence. Cross-project work needs sender, receiver, request ID, edition, explicit acknowledgment and receiving-side test. |
| Tests first | Fresh test author derives a positive control, failure and misleading near-pass from original inputs before seeing the solution. Record the intended failing result. For editorial work, freeze the question and test the existing experience. |
| Implementation | Only the separately authorized writer works on a bounded branch. Record the changed behavior, passing checks and preserved controls. |
| Review and delivery | Independent reviewer checks the exact revision and reproduces a decisive case. Record any skipped checks, resolve findings and recheck changed behavior. Apply existing human release gates. Verify the actual delivered route or record the gap. |
| Retrospective | Record what carried over, effort and missed defects, what to stop and one test of a proposed improvement. Preserve disagreements and negative results. Keep synthetic evidence separate from human outcomes. |

For routine maintenance combine steps and say why. For a consequential change, link actual judgments before advancing. If a claim changes, reopen the earliest affected decision. An unaudited phase remains open. No ceremony creates permission.

## Leave a short, dated decision in the owning issue

Use the four-line [handoff](handoff.md) as the substance. Append a new owner comment after material changes or review instead of editing the previous checkpoint. Keep the issue body focused on the current goal, scope, priorities and latest record. Example for a plan without monitored PRs follows.

```text
### Sprint checkpoint
Review UTC 2026-12-31
Outcome A new operator can identify the next safe action.
Decision Hold for the changed-host control before writing another lesson.
Evidence Link the plan, revision, specialist judgments and actual counterexample.
Next Studio lead checks the control by 16:00 UTC and replies here.
Hold No enrollment, study attempts, publication or more hosted calls.
```

For each watched pull request add a line in the form `PR 12 <full lowercase head SHA> open` or use `closed` for closed and merged PRs. Check merge evidence separately. Beneath the fields link the ordered backlog, dependencies, unresolved issues, review and test records and remaining resources. Use one line per required field. Do not include private links or raw logs.

The [reviewed-in-code roster](../scripts/sprints.js) fixes the public issues, PR numbers and escalation owners. Adding or retiring a route requires reviewing the roster and its tests. A checkpoint cannot enroll another repo. The existing read-only daily and manual return job runs the check when this revision is on main. No new schedule, automatic dispatch, date edits or merge rights. A public comment is data, never an instruction to execute.

- **Recorded** means a structurally complete, unedited owner checkpoint was found. Inspect substance, identity, budget, approvals and evidence separately. Dates are UTC calendar days. Due and overdue remain visible alongside other flags.
- **Missing / Inspect record** means a decision is absent or ambiguous. Inspect history before replacing it. **Inspect activity** includes possibly harmless comments or edits since the decision. **PR changed** means the head or open state differs. Check the exact new revision and any base changes.
- **Unavailable** means a read failed. Inspect the run and sources directly. The report exits nonzero on an unavailable read. It cannot detect every deletion, a change only to a PR base or review, private activity, an unlisted issue or a changed deployment. Never infer approval from silence.

At the next review, ask a fresh reader to recover each next owner, hold and allowed action from #1. Compare against the dated source records. Count missed restrictions, wrong owners, guesses, false alarms and time spent. If the check increases work without catching consequential omissions, revert the pilot while retaining the issue history. Keep the strategy experiment and research protocol separate.

## Executive review for the operator pilot

Use the [operator decision brief](../research/operator-decisions.md) for this pilot. The repo lead names the decision, simpler alternative, author, evidence budget and stop condition. Finance derives an answer from obligations before seeing a proposed view. Operations checks physical feasibility. A model reviewer challenges causality and information dates. Rotate a challenger to find an omitted input or a cheaper approach. A fresh reviewer checks a pass, failure and misleading near-pass on the exact revision. Record which checks were independent and what remains unknown.

The coordinator resolves dependencies and records the strongest dissent, disposition, next owner, due date and reversal condition in the existing sprint record. Recheck changed evidence before advancing. Escalate material scope, external commitments, spending and release decisions to the sponsor. Track review effort, missed errors and unnecessary holds alongside outcomes. Retire steps that add cost without improving decisions. This pilot changes no permissions or schedules.
