# When both sides of a break-even check look right

[Experiment #30](https://github.com/afewell-hh/genaissance/issues/30) · [Study #26](https://github.com/afewell-hh/genaissance/issues/26) · [Reference calculation](https://github.com/afewell-hh/genaissance/issues/30#issuecomment-8090365328)

A Genaissance analyst reused a payment date across scenarios. At 4,624,000 accepted requests each month, the [original calculation](https://github.com/afewell-hh/genaissance/issues/24#issuecomment-8090236635) implies a loss of $284.35 relative to wholesale. With the [corrected date](https://github.com/afewell-hh/genaissance/issues/24#issuecomment-8090256488), the same hypothetical service gains $84.60. Both figures are incremental net present value over 36 months. The small sign change illustrates sensitivity to assumptions. It cannot establish commercial viability.

## Reproduce the decision

Run `node --test research/experiments/cash-timing.test.js` from the repository root. The [replay](cash-timing.test.js) discounts each month directly and searches whole volumes. The reference reproduced below rolls cash backwards with decimal arithmetic and solves for the threshold from the slope. Both use a 12% effective annual discount rate, month-end cash and service in months 6 through 36. Only the payment month varies within each example.

| Hypothetical decision | First viable monthly volume paying $40,000 in month 2 | Paying in month 3 | Source month |
| --- | ---: | ---: | ---: |
| [Build automation versus templates](https://github.com/afewell-hh/neocloud-economics/issues/85#issuecomment-8089727630), no extra rent | 10 handoffs | 10 handoffs | 2 |
| [Metered service versus wholesale](https://github.com/afewell-hh/neocloud-economics/issues/89#issuecomment-8090177623), 85% former occupancy | 4,625,394 requests | 4,623,586 requests | 3 |

- Automation saves 2.75 labor hours per handoff at $80 per hour and costs $600 monthly. At ten handoffs the correct incremental value is $1,570.82. Moving the payment later raises it to $1,939.77 without changing the whole-volume decision.
- Metering earns $0.008 per accepted request. It replaces 4,964 billed GPU-hours per month at $6.30, then $5.67 from month 15 and $5.103 from month 27. Monthly incremental costs are $7,000 plus $134.387296875 of electricity. At the correct threshold the value changes from −$0.104875 at the preceding request to +$0.099237. Feasible throughput is unknown.

## Which check earns its cost?

Requiring an explicit month rejects an omission. A caller can still supply the wrong month. Testing the last losing volume and the first winning one succeeds under **both** dates in both examples. It tests the search and rounding. It cannot establish which cash schedule was intended.

For this discrepancy a shorter calculation is available. Read the payment month from the original assignment and compute one difference. Moving the spend from month 2 to month 3 adds $40,000 × (1.12^(−2/12) − 1.12^(−3/12)), or $368.9491 at any volume. Check a value as well as the winning volume. A constant difference alone could also come from another fixed cost. This consistency check assumes all other flows stay fixed and cannot validate the original assumptions.

This retrospective used two known examples and an exchanged payment date in each. The analyst had already seen the correction. Two calculation paths can share a transcription mistake. No estimate of error frequency or time saved is possible here. Keep this as evidence for the scheduled review. It grants no change to practice, client work or publication.

## Replay the separate reference

The author transcribed these two payment instructions from the dated inputs linked in the table. For automation the input says “Build pays $40000 end month 2”. For hosting it says “Spend $40000 end month 3, still rent through month 5.” Both specify a month 6 start. The reference uses the same analyst's inputs, so a separate reader should check those against the originals.

This Python 3 block reproduces the reference comment verbatim. For each payment date it prints the first passing volume, the values immediately below, at and above it, and a fixed comparison point. The offset check inside the JavaScript tests uses their own discount function.

```python
from decimal import Decimal as D, getcontext,ROUND_CEILING
getcontext().prec=45
q=D("1.12")**(-D(1)/12)
def value(case,units,month):
    pv=D(0)
    for m in range(36,0,-1):
        pv*=q
        if m==month: pv-=40000
        if m<6: continue
        if case=="network":
            pv+=220*units-600
        else:
            rate=D("6.30") if m<=14 else D("5.67") if m<=26 else D("5.103")
            pv+=D("0.008")*units-7000-D("134.387296875")-4964*rate
    return pv*q
for case in ["network","metered"]:
    for month in (2,3):
        first=value(case,0,month)
        slope=value(case,1,month)-first
        n=int((-first/slope).to_integral_value(rounding=ROUND_CEILING))
        print(case,month,n, [round(value(case,i,month),6) for i in (n-1,n,n+1)],"at common point",round(value(case,10 if case=="network" else 4624000,month),6))
print(40000*(q**2-q**3))
```
