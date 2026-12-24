# Two repository assessments

Both teams have evidence that a step succeeded. What does that allow the owner to do next? These retrospective briefs use dated public records. Neither authorizes a new trial or action in the source repository.

| Owner's question | What the evidence establishes | Recommendation at the checkpoint |
| --- | --- | --- |
| [Will an operator understand the rate change?](#neocloud-economics) | The calculation crosses a price increment in one scenario. | Check interpretation with one contrasting example. |
| [Should we send the request again?](#bounded-agent-workflow) | The sender verified delivery. The receiver had yet to acknowledge it. | Preserve the hold and the original request. |

[Write a decision brief](../assessment.md) · [Bring a different example](https://github.com/afewell-hh/genaissance/issues/new?template=engagement.yml)

## NeoCloud Economics

**Decision for the research lead** · At the [24 December 2026 design review](https://github.com/afewell-hh/neocloud-economics/issues/4#issuecomment-8044221619), the open question was whether a reader can explain why two prices changed by different amounts. Keep the tested calculation. Before adding more controls, check if a reader can distinguish the underlying threshold from the lowest passing price in whole cents.

**Evidence** · We replayed the [calculation](https://github.com/afewell-hh/neocloud-economics/issues/53#issuecomment-8044161017) using [model 4727a41](https://github.com/afewell-hh/neocloud-economics/blob/4727a41c8555a9e88872ac8b5619cf0192e383cd/economy/model.js) and [edition 2026-12-21.1](https://github.com/afewell-hh/neocloud-economics/blob/4727a41c8555a9e88872ac8b5619cf0192e383cd/economy/releases/2026-12-21.1.json). For licensed service at 95% billed share, the revised Nevada electricity input raises the zero net present value (NPV) threshold by **0.6106¢** per billed GPU-hour. The lowest whole-cent price that clears it rises **1¢**. At a fixed $8.71 per billed GPU-hour, project NPV changes sign. These are scenario results at a 12% annual hurdle. Customer demand remains unknown.

| Power input | Threshold in USD per billed GPU-hour | Lowest passing whole-cent rate | Project NPV at $8.71 |
| --- | ---: | ---: | ---: |
| 9.83¢/kWh | $8.70624757 | $8.71 | +$15,397.72 |
| 10.01¢/kWh | $8.71235338 | $8.72 | −$9,656.85 |

**What could change our mind** · A reader might think the one-cent change always follows from this power revision. Or they might already understand the distinction. The [reported tests](https://github.com/afewell-hh/neocloud-economics/issues/53#issuecomment-8044395393) cover arithmetic and browser behavior. They do not settle that question.

We tested the [diagnostician's timing challenge](https://github.com/afewell-hh/genaissance/issues/10#issuecomment-8046711207). At the same 95% share, discounting only operating receipts and expenses half a month earlier yields $8.68071086 and $8.68681666. **Both clear at $8.69.** Timing changes the level. In each pair we held timing fixed and changed only power. The illustration does not change the model's convention.

**Options and next step** · Cheapest is to retain the current explanation. If the owner authorizes a comprehension check, the research lead can show a fresh reader the two pairs of thresholds, with the passing prices hidden. Ask which whole-cent prices clear the hurdle and what the comparison establishes about willingness to pay. This takes one reader and no build. Do not contact customers, change model inputs in the repository or publish anything on this assessment's authority.

**Follow-up** · At the next authorized design review, record the four prices, the reader's explanation and any prompting in the owning issue. If they distinguish rounding from demand unaided, keep the current explanation. If they struggle, try one sentence on rounding before redesigning the tool. One response is a diagnostic clue. It cannot establish comprehension across users.

<details>
<summary>Reproduce the nine paired checks from the pinned revision</summary>

Use Node in a clean checkout of the linked revision. Run the following JavaScript from the repository root. The model uses Spectrum-X, a month-three license decision and 36 months. The script interpolates the zero crossing in the linear price term, then verifies both adjacent cents. It prints the billed percentage, months earlier, and each input's threshold, passing cents and NPV at $8.71.

```js
const E = require('./economy/model.js')
const book = require('./economy/releases/2026-12-21.1.json')
function floor(energy, managedFill, earlier) {
  function value(premium) {
    const p = E.params(book, {energy, managedFill, premium})
    const r = E.project(p, 'sx', 'buy', 3)
    const discount = m => (1 + p.hurdle / 100) ** (-m / 12)
    return r.npv + r.rows.reduce((sum, row) => sum + (row.sales - row.op) *
      (discount(row.m - earlier) - discount(row.m)), 0)
  }
  const at = value(8.71)
  const rate = 8.71 - at * 0.01 / (value(8.72) - at)
  const cents = Math.ceil(rate * 100)
  if (!(value(cents / 100) >= 0 && value((cents - 1) / 100) < 0)) throw Error('Boundary')
  return [rate.toFixed(8), cents, at.toFixed(2)]
}
for (const fill of [90, 95, 100]) {
  for (const earlier of [0, 0.5, 1]) {
    console.log(fill, earlier, floor(0.0983, fill, earlier), floor(0.1001, fill, earlier))
  }
}
```

The zero-offset row uses the model's unmodified NPV. The other rows are timing sensitivities calculated outside the model. They leave capital outlay, license fee and resale timing unchanged and do not recompute cash feasibility.

| Managed share billed | Month end | Half a month earlier | One month earlier |
| --- | ---: | ---: | ---: |
| 90% | 919 → 919 | 916 → 917 | 913 → 914 |
| 95% | 871 → 872 | 869 → 869 | 866 → 867 |
| 100% | 828 → 829 | 826 → 827 | 824 → 824 |

Each cell is the lowest passing rate in **cents per billed GPU-hour**, preliminary → revised. The exact threshold rose in nine of nine pairs. The passing cent was unchanged in three. These nine selected scenarios carry no probability weights.

</details>

## Bounded Agent Workflow

**Decision for the sending lead** · Preserve the hold. At the [21 December 2026 checkpoint](https://github.com/afewell-hh/bounded-agent-workflow/issues/59#issuecomment-7898945473), the remaining dependency was a receiving team's response.

**Evidence** · The [routing change](https://github.com/afewell-hh/bounded-agent-workflow/pull/58) had merged. The sender recorded one delivery of `BAW-REPO-PEER-01`, verified its contents and found no matching acknowledgement at the checkpoint. The initial comment allowance was 1 of 1 spent. A separate candidate was recorded locally but remained unreviewed and unmerged. We read the sender's record. We did not contact the recipient, inspect their current queue or verify the local candidate.

**What could change our mind** · Silence could reflect a reader who has yet to see the request. The checkpoint cannot establish refusal, a routing fault or the receiver's current position. Older replies and a successful send cannot establish agreement to this request.

**Options and next step** · Waiting requires no new run. A resend would duplicate a request and exceed the initial comment allowance. A separate clarification allowance does not automatically permit resending. Under the [recorded scope](https://github.com/afewell-hh/bounded-agent-workflow/issues/59#issuecomment-7898913225), the receiving team can respond under its own authority. When an actual response arrives, the sending lead can match the request ID, respondent, scope and disposition before deciding what evidence is still missing.

**Follow-up** · Revisit on an authorized response. Record acknowledgement, readiness and final acceptance separately in the owning issue. A decline or a request for clarification does not authorize execution. Without the required evidence, keep the hold. No new polling, outreach, budget reset or integration follows from this brief.
