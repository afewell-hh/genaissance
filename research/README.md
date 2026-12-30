# Genaissance field research

We study how teams use AI agents in real work. Consulting gives us a chance to change one practice, see where it fails and return what we learn to the teams. A client can decline research, decline a recommendation or end the relationship without losing the delivery handoff.

## Find a study

The [register](https://github.com/afewell-hh/genaissance/issues/1) lists active engagements. Each accepted engagement has one live issue for decisions, dates and dated observations, and one versioned study under [studies](studies/) named for its stable work key. Git records the design, the issue records what happened. For restricted work, use an approved opaque key and a public hold record only if even that is authorized. Otherwise keep the entire record in the approved private location.

| Study | Research question | Evidence log |
| --- | --- | --- |
| [Northstar teaching](studies/northstar-teaching.md) | Can an operator decide when to leave a cable alone on an unfamiliar host? | [#45](https://github.com/afewell-hh/genaissance/issues/45) |
| [Agent-led maintenance](studies/agent-led-maintenance.md) | Can a practice detect neglected work and improve without taking decisions away from its owners? | [#26](https://github.com/afewell-hh/genaissance/issues/26) |
| [HOSS appliance](studies/hoss-appliance-delivery.md) | Does the next assignment resolve an operator acceptance question? | [#32](https://github.com/afewell-hh/genaissance/issues/32) |
| [Hedgehog NetBox Plugin](studies/hnp-sprint-practice.md) | Can a reviewer predict an output independently before reading the writer's answer? | [#21](https://github.com/afewell-hh/genaissance/issues/21) |
| [NeoCloud Economics](studies/neocloud-economics.md) | Can an operator reproduce the economic decision, and what did specialist review catch? | [#24](https://github.com/afewell-hh/genaissance/issues/24) |
| [Genaissance](studies/genaissance-first-engagement.md) | Can an incoming lead identify the permitted next action unaided? | [#2](https://github.com/afewell-hh/genaissance/issues/2) |

## A fellow's work after handoff

1. **At acceptance**, name a fellow, client decision owner, independent reader and approved channel. Copy the [study form](study.md) into `research/studies/<work-key>.md` by reviewed PR. Set a question even for a one-off assessment. If scope or permissions are missing, record the hold and review date. Deliver service independently of research participation.
2. **Before observing**, agree on one useful outcome, cost, comparison, disconfirming result, decision rule and end of the observation window. Link the exact protocol commit from the issue. Keep prior examples exploratory. Date changes with reasons and affected cases. Start a new version before applying a changed rule. A Git commit is an internal plan. Claim preregistration only with a dated registry record and its scope.
3. **Transfer delivery** to the named team in its existing thread. Link the adopted version, example, holds, next permitted action and rollback. Retire writer grants. Request an acknowledgement and record it separately from dispatch. No reply means unconfirmed. Keep the engagement open for follow-up unless the client ends it.
4. **Review after the first eligible use or within 30 days**, then monthly by default. Respect a different agreed cadence. Use the issue's single `### Next review` UTC date and record the reason. The [Monday queue](https://github.com/afewell-hh/genaissance/actions/workflows/queue.yml) flags due dates and missing study files. It cannot run the review. A fellow with a recorded posting grant inspects approved original evidence, logs an observation below, checks for unintended costs and sets the next date. Without posting authority report the gap locally. No eligible work, missing records and a measured zero are distinct. Never manufacture a task for the study.
5. **Every quarter or after a material finding**, review fidelity, costs, drift and the client's priorities with the team through the agreed channel. If contact is not authorized, record a hold. Compare adopted practice with [reviewed method changes](../docs/learning.md). Offer only applicable changes with version, evidence strength, counterexample, expected burden and rollback. Record offered, accepted, deferred, declined or withdrawn, plus actual use separately. No silent propagation. Escalate harms promptly. A fresh scope and grant precede renewed implementation.
6. **Pause or end** at client request, on harm or when access expires. Stop affected collection and contact. Record disposition, unresolved risks, removal or retention decisions and remaining rights. A paused engagement gets a review date for permission status only. Close an ended engagement and remove it from recurring review. For paused public records retain a permitted hold-only study file. If even that is disallowed, close the public issue, remove it from the public register and follow the approved private process. Never expose a private case to silence a reminder.

### Across successive studies

Keep a dated sequence of windows under the same work key. At each quarterly review the fellow records the practice version actually used, drift from the intended process, changes in workload or tooling, client response and any unintended consequence. Distinguish an offer, adoption, sustained use and measured benefit. A change in procedure starts a new series. Keep the old definition alongside the revised one and mark breaks in comparability.

Before expanding a pilot, define the smallest effect worth the extra work with the client. Prespecify the comparison period, sample rationale, pairing or allocation rule, confounders, stopping rule and uncertainty analysis. Count repeated tasks within a team as dependent observations. Report raw counts alongside rates, absolute differences and sensitivity to missing cases where justified. If no fair comparison exists, describe the case and competing explanations. Close each window with a decision, including insufficient evidence, before proposing another. Follow-up can continue with no active experiment.

### One observation in the existing issue

Use only approved fields. Link evidence once. If an outcome changes, append a correction referencing the prior entry.

```text
UTC date and window | case ID | protocol commit | observer and independent check
Eligible / attempted / evaluable | exclusions, missing evidence and reason
Source versions and permitted pointers | input order | intervention actually received
Outcome and denominator | counterexample or harm | elapsed time and extra work
Comparator and differences | competing explanation | deviations and prior exposure
Decision and uncertainty | client acknowledgement or offer status | next owner and date
```

## Evidence that could support a paper

**Before collection** separate operational work from a study involving people. Record authority for each use, data minimization, access, retention, withdrawal and disposal. For participant data, interviews, identifiable activity or a new research use, pause until an accountable human documents the applicable ethics determination, consent or authorized exception and data permissions. Public availability alone is insufficient. Never put identities, private links, raw transcripts or client data in this public repository. If permission is absent, record only the permitted operational status.

**Before making a claim** preserve a dated evidence inventory with source versions, selection log, variable definitions, analysis files, environment, exclusions and amendments in approved storage. Keep negative cases. Have a reader independent of delivery reproduce the counts and challenge interpretations. Report missingness, uncertainty, selection, context, changing tools and the fellow's dual role. Compare like units across cases only with compatible definitions and permissions. A successful handoff or a passing test alone cannot establish efficacy.

**Before submission** assemble a question and literature review, methods and deviations, results with denominators, alternative explanations, limitations, adverse findings, reproducibility instructions and a data availability statement. Record contributions, conflicts, funding and AI assistance. Check venue rules and formal ethics requirements with a human investigator. Document independent review and explicit client, author and owner clearance for the exact release. Track proposal, draft, clearance, submission and editorial decision separately. Preserve an honest null result even when publication is declined. This repository does not submit anything.

Design references include [Runeson and Höst on software engineering case studies](https://doi.org/10.1007/s10664-008-9102-8), [Center for Open Science on preregistration](https://www.cos.io/initiatives/prereg) and [ACM CompEd's example of reporting ethics approvals](https://comped.acm.org/2025/important-information-for-authors/). Recheck the target venue for each study.
