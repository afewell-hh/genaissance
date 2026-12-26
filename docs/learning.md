# How this practice learns

**Question for every change** · Does it move a real decision forward at an acceptable cost without sacrificing quality or owner control?

Use the [field research procedure](../research/README.md) for each study, including the observation format, consent boundaries, follow-up and submission review. Check for overdue work and missing studies in the register.

The [daily plan](maintenance.md) turns dates, recorded signals and holds into review questions. This is itself a [prospective study](../research/studies/agent-led-maintenance.md). At the weekly audit check for missed or duplicate reminders, decisions advanced without evidence, and cases where a person had to intervene. A generated proposal earns no credit for a method change.

## Review rhythm

- **At each material result, incident or handoff**, the lead records evidence on the engagement issue. If a proof stalls twice, challenge the approach before adding enabling work. Ask a second reader to challenge material conclusions.
- **Each Monday**, the [queue](https://github.com/afewell-hh/genaissance/actions/workflows/queue.yml) lists open work, overlaps, missing classifications and due reviews. The lead opens the underlying evidence for each due engagement, requests an authorized update when needed and records a decision or a blocker. Set a new `### Next review` ISO date in the issue body with a reason. The scheduled check also posts a single reminder on the register when reviews are due or an engagement lacks a date. It cannot inspect client systems or decide adoption.
- **At handoff and the next agreed checkpoint**, ask whether the client can run the method without us. Reopen a failed assumption, record a fresh example or retire a step that costs more than it saves. End monitoring when the owner ends the engagement.

## Record a comparable observation

Use the [work form](https://github.com/afewell-hh/genaissance/issues/new?template=work.yml) for a materially distinct decision. Otherwise append to the current issue.

```text
Question and expected effect | context, revision, relevant constraints
Comparison case and mismatch | intervention | assigned role and input order
Original evidence | observed result | relevant failure or near miss
Time from ready to accepted | owner corrections | lead interventions | rework
Confirmed defects and false alarms | regressions | quota used or unknown
Evidence for an alternative explanation | independent challenge
Keep / revise / retire / insufficient evidence | owner | next observation and date
```

Count an owner correction when a person must repair a misunderstanding, missing constraint or wrong result. Record reserved decisions separately. Count a defect only after reproduction. Report denominators, incomplete attempts, waiting time and differing difficulty. Missing data is unknown. A faster PR can hide extra review work or a worse outcome.

## Change the method

Prefer a matched single-writer task with ordinary review. Change one material factor at a time where practical. Never withhold a required check. Treat one success as a local observation. Seek a second setting and an adverse example before recommending a general default. If a practice is costly, try removing it on a low-risk case.

Propose a short PR with the evidence, applicability, failure mode, owner, check and rollback. The existing rules govern its review. After owner acceptance, link the decision and version from the register. Offer it to suitable engagements individually. Each client controls adoption. No automatic propagation.
