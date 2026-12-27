# Operating agreement

## Find one source of work

[Issue #1](https://github.com/afewell-hh/genaissance/issues/1) indexes engagements in priority order. Each engagement has one living GitHub plan. Search all issue states, PRs, file lists and active branches for the work key, aliases and shared assets before opening another issue. Join the same outcome. Link a different decision on the same subject under its key. Plain issues enter triage. A Project can provide views when the queue outgrows the register. Labels here remain authoritative.

Use exactly one [type, area and state](docs/agents/labels.json). Intake automation adds missing labels only on opening. Resolve ambiguities manually. Reopening requires a fresh scope check. Keep the issue body current and append a dated evidence comment for decisions. Preserve the frozen assignment by reference on revision.

| State | Required evidence |
| --- | --- |
| intake | Request awaiting scope or classification |
| ready | Named outcome, authority, allowed effects, dependencies, acceptance and stop conditions |
| active | Named session has rechecked the grant and base, with no overlapping writer |
| review | Candidate revision or finding, checks, gaps and independent review owner |
| blocked | Specific missing fact or permission, resolution owner and recheck |
| done | Disposition and evidence, linked integration or reason to stop, next owner. Close the issue |

## Reader feedback and owner selection

Use [Reader feedback](https://github.com/afewell-hh/genaissance/issues/new?template=feedback.yml) for public questions, corrections and observations. Triage as a finding. Check the original page, acknowledge uncertainty and link an eventual answer or reviewed correction on the same issue. Do not start an assessment, contact a third party or count a report as verified user research.

External engagement intake is closed. Only the founder may initiate an engagement. Record that decision before creating an internal engagement issue with the existing work type, area, work key, scope, limits and review date. A label or a request alone cannot initiate work.

## Make each decision reconstructible

Record these fields in the current issue or link an accepted receipt. Never infer the operator's intent from a shared account name.

```text
Outcome and next user-visible proof | parent | priority reason | work key
Owner instruction or standing delegation | reservations | completion authority
Session and role | base, branch and exact writes | resources and exclusions
Dependencies | expected result and falsifier | independent reviewer
Rough target | hard attempts and resources consumed / remaining | stop rule
Observed result and artifact | failed or skipped checks | disposition
Next permitted action | responsible session | next review date
```

The lead serializes grants for overlapping files, data, environments and issue sections. Default to one implementation at a time. Parallel work needs separate owners and independent inputs. A hard limit follows its lineage. No silent renewal on retry or handoff. Resolve conflicting claims before editing. Stop on quota exhaustion.

## Review, integrate and learn

Run `node --test` from the root with Node 22 or later. Run `git diff --check` and inspect the staged diff too. For workflow changes test accepted and ignored events, permissions and a real permitted journey. Exercise the relevant user experience and inspect actual outputs. State what was skipped. For research, trace material claims to original dated evidence and reproduce a decisive quantity or counterexample.

A fresh reviewer challenges the original objective and checks the identified revision independently. Use a different model where available. The lead verifies findings against evidence. The author cannot supply their own independent review. Follow repository protections and recorded integration authority. The owner retains method adoption, client rollout, spending, new permissions and publication unless explicitly delegated. Verify the resulting revision, update the plan and record [lessons](docs/learning.md).

## Research appointments

The lead names a consulting fellow for each accepted engagement. A fellow maintains the [study and observation log](research/README.md) and checks in after delivery returns to the client. This role carries no client write access or authority to use participant data. Link the versioned protocol and a UTC review date on the engagement issue. Keep it open during follow-up. A closed implementation PR alone cannot settle a research question.

Use the [maintenance procedure](docs/maintenance.md) to record dates and signals. The reviewed script limits writes to one register comment. GitHub grants the job repository-wide issue write permission. A fellow can propose an expiring test within a grant. Before adoption require independent evidence, owner approval of the method and a review date. Preserve the old practice and its failures in the decision log.

## Cross-repository work

Agree on one request ID, the sending and receiving owners, approved scope in each repo, input version, output, checks, finite allowance and reply location. Link both ways only when authorized and safe for both audiences. Require explicit acknowledgement before work, then receiving-side acceptance and an integration check. Track the dependency here. Client implementation stays in its own queue. Never expose private links on a public tracker.
