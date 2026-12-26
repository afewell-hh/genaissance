# How an engagement stays current

Start at [the register](https://github.com/afewell-hh/genaissance/issues/1). Its single **Agent work plan** comment is a view of the current issues. The durable history is the dated decision log on each engagement. The [maintenance study](../research/studies/agent-led-maintenance.md) asks whether this saves work or simply shifts it.

| Who acts | What they do | Where they stop |
| --- | --- | --- |
| GitHub Actions | Read Genaissance issues, check the study and date, mark holds, surface overdue decisions and turn a recorded signal into a suggested comparison | One bot comment on #1. No model session, client access, changes to dates or decision about evidence |
| Assigned fellow | Check original evidence, state uncertainty, choose the next question and schedule a return visit within the recorded grant | No new client authority, cost, experiment or publication |
| Lead and independent reader | Separate author and verifier. Test one reversible change, challenge the result and document what failed | Stop on conflicting evidence, unclear ownership, a spent allowance or a failed gate |
| Human owner and client | Choose objectives and limits, decide reserved actions, accept or decline a method and pause or end participation | One client's choice cannot grant rights in another repository |

## Pick the right boundary

Every accepted engagement gets a work key, study, fellow, current issue and date. The [reviewed profiles](../scripts/maintenance.js) pair that key with the issue number. An unrecognized engagement receives a hold until the lead reviews its scope and adds a profile by PR. No client installation is implied. For a private or withdrawn study follow the [retention rules](../research/README.md).

- **Genaissance** can maintain its public register automatically. Its lead can coordinate work within standing grants. The owner decides transfers and changes to reserved authority.
- **NeoCloud Economics** controls any expansion of its own autonomy. Our fellow screens only approved public artifacts. Its own lead controls its automation and releases. This register cannot trigger work there.
- **HNP** retains local decisions on experiments, product changes and releases. An invitation to check in does not let a bot contact the team. A new intervention needs approval from that team.

## Schedule the next decision

Only a lead or fellow authorized on the named Genaissance issue may change the plan. Preserve the other fields. Post a dated issue comment linking evidence and the prior decision before changing dates. Keep the body fields free of commentary. Keep one mandatory `### Next review` UTC date. Use the following optional headings in the same issue body. Omit unused headings. Never place commands in them.

```text
### Next review

2027-01-31

### Review task

assess

### Follow-up

2027-01-12 verify

### Method signal

counterexample 123456789
```

A fellow can schedule one additional dated task without displacing the main review. Choose `screen`, `verify`, `assess`, `improve` or, for the internal succession study only, `transfer`. After a check, record what happened and remove or replace its follow-up. Dates become due on the UTC day. After seven days the plan asks for escalation. A late date never grants extra attempts and never marks work complete. Editing a date replaces it immediately in this view. Audit prior obligations against dated comments and run summaries, including holds caused by malformed records.

## Change the method deliberately

A signal pairs a category with the numeric ID of an existing evidence comment on the same issue. The planner suggests an experiment. It cannot assess the reference. An assigned fellow verifies the source, asks what would disprove the suggestion and records a reason to try, defer or discard it.

- **counterexample** — Compare the current check with one that can catch the observed error. Preserve the existing gate.
- **friction** — Identify a redundant optional step. Compare quality, effort and harm with and without it on authorized work.
- **replication** — Test whether the finding survives a change of context. Seek a negative case.

For a trial, record scope, baseline, reviewer, cost ceiling, outcome, stop rule and rollback on the issue. Route any implementation through an authorized PR. After acceptance record the version and schedule the next measurement. Remove the signal once disposition is logged. A failed test is evidence. Revert a harmful practice by reviewed change and keep the result. Never self-expand permissions, renew allowances or automatically propagate a client method.

## Check the opening commitments

Through 13 Feb 2027 UTC, the maintenance run summary and local preview compare the same issue snapshot with [six frozen obligations](https://github.com/afewell-hh/genaissance/issues/26#issuecomment-8089478710). This [comparison](../scripts/obligation-audit.js) covers the opening cohort only. Preserve later commitments separately in #26. The job prints the same public summary in its log for CLI verification. It adds nothing to the register comment.

Read the plan and comparison together. Match issue, UTC date and task. A different task on that day is a change. A moved, removed or closed entry is absent on its original date. Check the dated decision before treating any difference as a failure. Inspect the plan for the reason behind a hold. A paused register gives unavailable evidence. If the comparison fails, use the plan and frozen schedule directly and record the gap on #26. A missing run leaves no summary. A change confined to the comparison file takes effect at the next eligible run.

The weekly flag applies the existing reminder rule to the issue on the same UTC day. It can flag a different task or a missing study. It does not show that a Monday reminder ran. For example, the 28 Dec follow-up can be due while the 31 Dec main review is still ahead.

At the audit open the first matching completed run, check the visible alert and UTC completion time, then record the run link, any changed input, gaps and disposition on #26 under the [study rules](../research/studies/agent-led-maintenance.md). A preview cannot establish detection. Remove the comparison by reviewed revert if it interferes with maintenance.

## Operate and recover

[Actions](../.github/workflows/maintenance.yml) reconciles daily at 09:17 UTC, on relevant issue and main-branch changes, and on a manual dispatch on main. The [Monday review](../.github/workflows/queue.yml) remains a separate reminder. [Scheduled runs can be delayed or missed](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule). A later run reads current state. Check the [run history](https://github.com/afewell-hh/genaissance/actions/workflows/maintenance.yml), including failures, superseded jobs and whether the schedule is still enabled, at every review. A stale comment does not establish that a job ran.

Preview with `node scripts/maintenance.js` in an authenticated checkout. The hosted job has repository-wide issue write access and contents read access. The reviewed script narrows its writes to the marked comment on #1. It reads no client repositories, generates text from fixed options, updates only its own marked comment and skips unchanged output. No model or webhook is called. Inspect the step summary for each snapshot. Do not depend on [bot actions triggering another workflow](https://docs.github.com/en/actions/how-tos/write-workflows/trigger-a-workflow).

Set an engagement to `state:blocked` to limit it to permission review. Close an ended engagement. To pause all automatic plan updates, disable this workflow or pause #1. A pause leaves the last snapshot visible. On a duplicate bot marker, partial write or failure, inspect the register and run before another authorized dispatch. Never replay a failed run to reset an allowance. Verify recovery against the actual issue list.
