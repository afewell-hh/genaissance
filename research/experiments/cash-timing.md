# When both sides of a break-even check look right

[Experiment #30](https://github.com/afewell-hh/genaissance/issues/30) · [Study #26](https://github.com/afewell-hh/genaissance/issues/26) · [Reference calculation](https://github.com/afewell-hh/genaissance/issues/30#issuecomment-8090365328)

A Genaissance analyst reused a payment date across scenarios. At 4,624,000 accepted requests each month, the [original calculation](https://github.com/afewell-hh/genaissance/issues/24#issuecomment-8090236635) implies a loss of $284.35 relative to wholesale. With the [corrected date](https://github.com/afewell-hh/genaissance/issues/24#issuecomment-8090256488), the same hypothetical service gains $84.60. Both figures are incremental net present value over 36 months. Neither is a forecast.

## Reproduce the decision

Run `node --test research/experiments/cash-timing.test.js` from the repository root. The [replay](cash-timing.test.js) discounts each month directly and searches whole volumes. The reference linked above rolls cash backwards with decimal arithmetic and solves for the threshold from the slope. Both use a 12% effective annual discount rate, month-end cash and service in months 6 through 36. Only the payment month varies within each example.

| Hypothetical decision | First viable monthly volume paying $40,000 in month 2 | Paying in month 3 | Source month |
| --- | ---: | ---: | ---: |
| [Build automation versus templates](https://github.com/afewell-hh/neocloud-economics/issues/85#issuecomment-8089727630), no extra rent | 10 handoffs | 10 handoffs | 2 |
| [Metered service versus wholesale](https://github.com/afewell-hh/neocloud-economics/issues/89#issuecomment-8090177623), 85% former occupancy | 4,625,394 requests | 4,623,586 requests | 3 |

- Automation saves 2.75 labor hours per handoff at $80 per hour and costs $600 monthly. At ten handoffs the correct incremental value is $1,570.82. Moving the payment later raises it to $1,939.77 without changing the whole-volume decision.
- Metering earns $0.008 per accepted request. It replaces 4,964 billed GPU-hours per month at $6.30, then $5.67 from month 15 and $5.103 from month 27. Monthly incremental costs are $7,000 plus $134.387296875 of electricity. At the correct threshold the value changes from −$0.104875 at the preceding request to +$0.099237. Feasible throughput is unknown.

## Which check earns its cost?

Requiring an explicit month rejects an omission. A caller can still supply the wrong month. Testing the last losing volume and the first winning one succeeds under **both** dates in both examples. It tests the search and rounding. It cannot establish which cash schedule was intended.

For this discrepancy a shorter calculation is available. Read the payment month from the original assignment and compute one difference. Moving the spend from month 2 to month 3 adds $40,000 × (1.12^(−2/12) − 1.12^(−3/12)), or $368.9491 at any volume. Check a value as well as the winning volume. A constant difference alone could also come from another fixed cost. The calculation assumes all other flows stay fixed.

This retrospective used two known examples and one scripted reversal of the control date. The analyst had already seen the correction. Two calculation paths can share a transcription mistake. No estimate of error frequency or time saved is possible here. Keep this as evidence for the scheduled review. It grants no change to practice, client work or publication.
