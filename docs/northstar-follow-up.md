# Northstar specialist follow-up

The coordinator uses [the Actions summary](https://github.com/afewell-hh/genaissance/actions/workflows/returns.yml) to see the latest owner request on the [public thread roster](../scripts/returns.js). The report runs daily, on demand and on local #47 and #48 issue comments, including edits. GitHub does not forward the other repositories’ comment events here. Run `node scripts/returns.js` with a signed-in GitHub CLI for an immediate check. The script checks 17 public threads and seven PRs. It reports dates and record links without reproducing free text. It never assigns, retries or changes work. Check the five [sprint decisions](sprint-coordination.md) separately from reply status. A decision can be recorded even when a specialist request failed and still needs inspection.

## Reading the report

* **Requested** means there is no later app reply. A missed trigger or a failed job can look identical. Check the workflow before considering any new request.
* **In progress** is an observed progress message. **Check reply** identifies a candidate with a run link. The API does not provide a reliable trigger-comment ID in the run record. Compare the actual request, run and reply. A delayed answer to an earlier request could appear in this slot.
* **Inspect thread** means the request changed, multiple bot replies appeared, or the reply format was unfamiliar. **Unavailable** means retrieval failed. The run fails on incomplete retrieval while still reporting the other threads.
* **Acknowledged** records the lead’s inspection of one pair. It conveys no approval, work grant, study attempt, completion or authority to release. Preserve unresolved work on its owning ticket.

After reading the response, the authorized lead may put this on the first line of the existing decision comment, replacing the numbers with the two comment IDs from the evidence links.

```
Reviewed request 123 reply 456

The proposed check misses an unpaid invoice. Add that case before integration.
```

Only an owner comment created after the latest edit to the reply counts. If a reply changes, inspect it again. If a newer request appears, look for its own response. Do not post extra acknowledgments solely to clear a queue. Check earlier obligations in the original thread. Change the fixed list only through review. Remove this pilot if it adds effort without catching missed handoffs.
