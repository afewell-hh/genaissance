# Field note · NeoCloud Economics

**Question** · When do additional specialist perspectives earn their cost in a living research product?

At [revision 4727a41](https://github.com/afewell-hh/neocloud-economics/commit/4727a41c8555a9e88872ac8b5619cf0192e383cd), a local lead coordinated scoped GitHub work. The site let an operator replay how archived electricity prices affected a service choice. The [operating record](https://github.com/afewell-hh/neocloud-economics/issues/12) distinguishes local checks, specialist runs and owner publication decisions.

| Observation | What we would try again | Limit |
| --- | --- | --- |
| A reviewer saw implementation before reconstructing the economics. The lead requested a [fresh calculation](https://github.com/afewell-hh/neocloud-economics/issues/43#issuecomment-8029297083) and [recorded corrections](https://github.com/afewell-hh/neocloud-economics/pull/44#issuecomment-8029379602). | Give the first reader the original quantities and units. Capture a result before sharing the proposed solution. | An instruction alone cannot guarantee an independent view. |
| A reviewer [withdrew a cash concern](https://github.com/afewell-hh/neocloud-economics/pull/47#issuecomment-8030285641) after the lead [checked 360 cases](https://github.com/afewell-hh/neocloud-economics/pull/47#issuecomment-8030305199). | Define what would disprove a review finding before assigning a fix. | A critique can create unnecessary work. |
| A [modeler worked first](https://github.com/afewell-hh/neocloud-economics/issues/49#issuecomment-8031376730). [Browser verification](https://github.com/afewell-hh/neocloud-economics/pull/50#issuecomment-8031550087) exposed a Back navigation defect. [Published evidence](https://github.com/afewell-hh/neocloud-economics/issues/49#issuecomment-8031696039) covered 52 study links. | Name who verifies each claim and test the actual user journey. | Code inspection does not establish browser behavior. |

**Disposition** · Pilot distinct evidence responsibilities and explicit verification locally. Keep the number of agents small. We lack a matched speed comparison, measured subscription use and an estimate of how much personality alone contributed.

## What transferred to the next lead?

The [incoming lead](https://github.com/afewell-hh/neocloud-economics/issues/51#issuecomment-8042969451) reported a stale checkout, preserved two draft holds and distinguished a manual success from scheduled recovery. The owner [activated the lead](https://github.com/afewell-hh/neocloud-economics/issues/51#issuecomment-8043529599). A [later progress report](https://github.com/afewell-hh/neocloud-economics/issues/4#issuecomment-8044221619) described a reviewed draft and a correction. These records establish a handoff and reported progress. They cannot establish a released improvement or measure owner effort.

The [Genaissance evaluator](https://github.com/afewell-hh/genaissance/issues/3#issuecomment-8044333184) could only see a summary of the receipt. The summary omitted the draft numbers. [Checking the original](https://github.com/afewell-hh/genaissance/issues/3#issuecomment-8044370144) resolved that uncertainty. Keep direct links and ask readers to distinguish what they inspected from what someone reported.

The [short brief](../handoff.md) is a retrospective example. The incoming lead actually received the longer instructions. Compare length first, keeping the role fixed. A separate experiment would be needed to assess the role itself.

## Replaying a procurement decision

The [ongoing study](../../research/studies/neocloud-economics.md) follows later changes. This worked example predates enrollment. It uses hypothetical dollar amounts from [the original modeler request](https://github.com/afewell-hh/neocloud-economics/issues/74#issuecomment-8086644768).

Before placing the order, compare two server offers. A has a fixed net present value of −$8,072,682.58. For B, weight its on-time and late outcomes by the delay probability. The following Python calculation keeps the supplied precision until display and rounds to cents with ties to even.

```python
from decimal import Decimal as D

a = D("-8072682.57878775")
on_time, late = D("-6830157.923034057"), D("-8407605.106950345")
for p in (D("0.5"), D("0.9")):
    expected = (1 - p) * on_time + p * late
    print(p, round(expected, 2), round(expected - a, 2))
```

| Delay probability | Expected B NPV | B minus A | Higher expected NPV |
| --- | ---: | ---: | --- |
| 50% | −$7,618,881.51 | +$453,801.06 | B |
| 90% | −$8,249,860.39 | −$177,177.81 | A |

The ranking reverses even though both options have negative expected NPV. Once a delay is confirmed the decision changes. Waiting gives B's late outcome. Compare it with the [supplied replacement outcome](https://github.com/afewell-hh/neocloud-economics/issues/74#issuecomment-8086644768) of −$8,852,464.16. Waiting leads by $444,859.05. Substituting that later choice into the original expectation would mix two different decisions.

The arithmetic agrees with the [specialist calculation](https://github.com/afewell-hh/neocloud-economics/issues/74#issuecomment-8086652042). A [separate review](https://github.com/afewell-hh/neocloud-economics/pull/75#issuecomment-8086703332) and [print correction](https://github.com/afewell-hh/neocloud-economics/pull/75#issuecomment-8086742867) concerned what an operator could actually save or print. [Publication](https://github.com/afewell-hh/neocloud-economics/actions/runs/51911826653) ran on [a95e2e3](https://github.com/afewell-hh/neocloud-economics/commit/a95e2e350289d7ccbf2ef9b768201e4f8d2e20be). The [site team's verification](https://github.com/afewell-hh/neocloud-economics/issues/74#issuecomment-8087031926) leaves native mobile print dialogs untested. This replay checks the supplied arithmetic only. It cannot isolate how much the specialist contributed.
