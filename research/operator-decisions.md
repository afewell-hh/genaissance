# Can Northstar afford the better deal?

Decision brief · 30 December 2026 · [Genaissance #59](https://github.com/afewell-hh/genaissance/issues/59) · [Tycoon #27](https://github.com/afewell-hh/neocloud-tycoon/issues/27)

**Build a decision view that a skeptical operator can audit.** The first test is whether a CEO can spot a profitable-looking contract that leaves the business unable to pay its lender, negotiate one term and explain why that changes the answer. Keep a dated obligations table as the competing design.

The larger opportunity is free, open decision support for the supply side of AI. Start with a hardware owner, then support hybrid operators that buy capacity from others and sell multiple services on their own and leased equipment. A good model should explain when remaining a wholesaler beats building a platform. Any professional edition would need separate evidence, access and release decisions.

## One decision with a checkable answer

All terms below are fictional. The [CoreWeave annual report](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm) illustrates why commitments, consumption, advance payments and debt deserve separate treatment. None of the prices or utilization assumptions below estimate that company's business.

Northstar has 32 eight-GPU hosts for 730 hours. Two contracts already occupy 16 and eight hosts at $4.25 and $3.75 per committed GPU-hour. They collect $397,120 and $175,200 on day +5 after service close. Cash at close is $250,000. Operating costs take $400,000 on +8. Principal of $525,000 falls due on +15. This leaves **$422,320 available before the new contract and $102,680 still to find**. The last eight hosts move as one block. There is no credit line.

| Remaining block | Block proceeds | Fleet contribution before principal | Cash available on +15 before principal | Result at deadline |
| --- | ---: | ---: | ---: | --- |
| Decline both | $0 | $172,320 | $422,320 | $102,680 short |
| $4 fixed, +10 | $186,880 | $359,200 | $609,200 | $84,200 left |
| $5 partner, 90% paid, +20 | $210,240 | $382,560 | $422,320 | $102,680 short |
| Same partner, +12 | $210,240 | $382,560 | $632,560 | $107,560 left |

Contribution here is modeled service proceeds less the stated operating costs. It excludes financing, depreciation and tax. Principal uses cash. Paid fill describes compensated hours on eligible hosts, independent of measured GPU activity. The choice assumes all quoted payments arrive as agreed. A late receipt leaves an unpaid obligation at the deadline. A cure would require explicit terms.

Choose fixed for timely payment under the original terms. Moving only collection to +12 makes the partner feasible and adds $23,360 over fixed at 90% paid fill. For early collection at $5, 43% misses the deadline by $2,232 and 44% clears it by $104. Matching fixed proceeds takes **80%**. These are two different thresholds. At 90%, keeping one partner host unpaid as a spare reduces proceeds to $183,960, reversing the contribution ranking again. Even 100% paid fill cannot clear the deadline with +20 collection.

## What to borrow and how to challenge it

This is a comparison of documented methods against the same decisions. Vendor descriptions establish features. They give us no comparative performance, licensing or user-success evidence. No product was purchased or installed.

| Decision | Reference and useful technique | Northstar test |
| --- | --- | --- |
| What changed since approval? | [Pigment scenarios](https://kb.pigment.com/docs/compare-scenarios), [snapshots](https://kb.pigment.com/docs/use-compare-to-snapshot) and [drill-down](https://kb.pigment.com/docs/drill-down-into-your-data) suggest comparing a frozen plan with a working copy down to inputs. | Save +20, negotiate +12. Only timing, cash and deadline status should move. Preserve the original vintage and the signed agreements. |
| What can I negotiate? | [Power BI parameters](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-what-if) bound a numeric input. [OpenSolver](https://opensolver.org/using-opensolver/) makes integer choices, constraints and objectives explicit. | Show the smallest feasible fill and the better-paying threshold. Reject fractional or split hosts. Only enumerate the nine fixed/partner splits if a later contract allows splitting. |
| Can finance reproduce this view? | [Apache Superset](https://superset.apache.org/user-docs/using-superset/creating-your-first-dashboard/) offers reusable SQL metrics and scoped filters. [CloudZero Explorer](https://docs.cloudzero.com/docs/explorer) traces changes to contributing resources. | Export the same dated rows to an independent table. Filter one site, then clear it. Confirm totals, units and unassigned costs survive. Keep company-wide debt visible while inspecting one asset. |
| Can we actually deliver the order? | [Run:ai metrics](https://run-ai-docs.nvidia.com/self-hosted/2.22/platform-management/monitor-performance/metrics) and [scheduling constraints](https://run-ai-docs.nvidia.com/self-hosted/platform-management/runai-scheduler/scheduling/concepts-and-principles) separate usage, allocation and placement. | Eight free GPUs across eight nodes cannot satisfy a single eight-GPU host order. Check topology, maintenance and overlapping reservations over the entire term. Missing observations mean unknown availability. |
| Which lease is losing money? | [CloudZero cost types](https://docs.cloudzero.com/docs/cost-types) show why unused commitments can disappear under some cost definitions. [Unit economics](https://docs.cloudzero.com/docs/unit-economics) need a stated denominator. | A $200 minimum buys 100 GPU-hours. Selling 60 at $3 earns $180. Attributing $120 to consumed time alone shows a $60 surplus. Restore $80 idle cost and the pool loses $20. |
| Should we expand a hosted endpoint? | [vLLM metrics](https://docs.vllm.ai/en/stable/usage/metrics/) distinguish token flows and latency. Stripe describes [usage metering lag](https://docs.stripe.com/billing/subscriptions/usage-based/recording-usage) and [recognition over service periods](https://docs.stripe.com/revenue-recognition/methodology/subscriptions-and-invoicing). | Internal test traffic incurs cost with zero sales. Reconcile cached inputs, generated tokens, retries, quality and latency against actual billable events, credits, invoices and receipts. Never add wholesale rent for the same exclusive hours. |
| What could put cash at risk? | [AnyLogic experiments](https://www.anylogic.help/online/anylogic/experiments/about.html) separate the model from experiments. [Crystal Ball sensitivity](https://docs.oracle.com/cd/E52437_01/en/crystal_ball_users_guide/sensitivity_window_tab.htm) ranks uncertainty drivers. | Stress payment delays and fill together. Report the first unpaid obligation and minimum cash per path. A high-variance price may be irrelevant to the deadline. Use named cases until distributions and dependencies can be defended. |

## From operator to economic model

Three independent views should reconcile. The fleet view follows sites, racks, hosts and feasible time blocks. The commercial view follows suppliers, customers, products and committed terms. Treasury follows dated claims, bank receipts and obligations. Cross owned and leased supply with wholesale, managed compute, inference, training, fine-tuning and retrieval. Each cost and sale appears once, including idle capacity and unattributed spend. Trace every exception to a contract, asset, unit, period, source date and calculation. Let the operator ask what would reverse the choice.

A living economy needs an explicit rule for each path from evidence to outcomes. These precedents answer different parts of that problem.

| Precedent | Mechanism to try | Limit and test |
| --- | --- | --- |
| [Eurostat FIGARO](https://ec.europa.eu/eurostat/web/esa-supply-use-input-tables/database) and [Oxford Global Economic Model](https://www.oxfordeconomics.com/subscriptions/global-economic-model/) | Trace cross-industry inputs and shared shocks through linked markets. | Aggregate flows cannot identify an individual lease. Trace an energy shock through exposed sites, contracted power prices and reset dates. A fixed tariff stays fixed until reset. |
| [Austrian agent model, sections 5.4–5.5](https://irihs.ihs.ac.at/id/eprint/6453/1/poledna-miess-et-al-2023-economic-forecasting-with-an-agent-based-model.pdf#page=20) and [Bank of Italy BeforeIT](https://bancaditalia.github.io/BeforeIT.jl/stable/examples/scenario_analysis_via_shock.html) | Reconcile counterparties and compare baseline and shock ensembles. | Aggregate forecasting skill can hide sector errors. A wholesale invoice is one operator's receivable and another's payable. Settlement clears both once. Consolidating the supply chain must eliminate internal transfers. |
| [Hungarian supply network research](https://www.nature.com/articles/s41598-022-11522-z) | Model essential inputs, substitutability and bottlenecks. | Add qualification time before a substitute supplier is eligible. With 100 ready GPUs, power for 80 and demand for 90, removing ten ready GPUs changes nothing. Removing 30 reduces delivery to 70 under divisible demand. |
| [ABIDES](https://arxiv.org/abs/1904.12066) and [AI Economist](https://arxiv.org/abs/2108.02755) | Replay timestamped events with separate random streams and test incentives with strategic agents. | Financial exchange rules and tax simulations do not establish GPU demand. Replay identical seeds with a no-op event, then inject one delayed delivery. Check for changed past bids, duplicated rewards and profitable manipulation of retries. |

**Proposed division of work.** Economics curates observations, rights, age limits, estimates and versioned calculations under its own lead. Geniverse defines counterparties, shock transmission and validation across products. Tycoon owns the playable company, role-specific choices and event journal. A professional pilot could reuse the auditable calculation and explanation with separately authorized private inputs. Synthetic saves, telemetry and real commercial records must stay separate.

Publish dated editions on source-appropriate schedules. Preserve observation, publication, ingestion and effective times. Replay only facts available at the decision. New editions affect new offers and contractual resets. On expiry, mark data stale and withhold unsupported comparisons. Keep cloud list prices, net wholesale proceeds and demand estimates distinct. Scheduled refresh, event-driven updates and deterministic catch-up on read can support the first tests. Measure settlement latency, contention and replay cost before running persistent workers.

Advance from one deterministic book to multiple suppliers and dated shocks, then to calibrated buyer behavior. Freeze past editions and forecast successive unseen periods. Compare with unchanged prices and simple allocation by segment and horizon. Record absolute errors in realized price, paid fill, delivery date and cash, missed shortfalls, interval coverage and missing outcomes. Drop complexity that fails to beat the simple alternative. Gameplay choices can suggest hypotheses. They cannot establish market elasticities.

## The strongest objection and next decision

The [independent challenger](https://github.com/afewell-hh/genaissance/issues/59#issuecomment-8234547339) identified a shared blind spot. Every reviewer could accept correct numbers from an incomplete feed. Finance should derive the decision from an independent obligations register first. Withhold the $525,000 principal from a test feed while retaining it in the register. Require a missing-item warning and suppress any affordability recommendation. With no independent register, disclose incomplete coverage. The current teaching case assumes a complete fictional book.

The Tycoon lead owns the next comparison. Start with synthetic review. Before any human study, agree scope and permission separately. A proposed formative trial gives five operators two comparable unseen cases in alternating order, one with a plain dated table and one with the richer view. Allow two minutes each. Record first unaided choice, correct shortfall and date, reversal term, time and false confidence. Include a legitimate pass. Any missed binding obligation sends the design back for repair. If both approaches perform equally, prefer the simpler one. Five readers can expose confusion but cannot establish market demand.

The coordinator records dissent, cost and the decision by the next [portfolio review](https://github.com/afewell-hh/genaissance/issues/53). Revisit professional product scope only if independent operators can reconcile their own permitted cases and repeatedly choose to use the tool. No operator data, research enrollment or deployment is included here.
