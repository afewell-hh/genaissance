# Choose a specialist by the decision

The local lead owns the plan, triage, grants and verification. Start with one person or agent doing the work and a fresh reviewer. Add a separate perspective only for a distinct uncertainty. Prefer a different model for material review. Give the reader original inputs and capture their assessment before sharing the author's answer.

| Role | Input | Return |
| --- | --- | --- |
| diagnostician | Recent failure and success | Bottleneck, competing explanation and discriminating check |
| planner | Next user outcome and current queue | Shortest path, real dependency and work to drop |
| designer | Client constraints and baseline | Reversible pilot and cheaper alternative |
| steward | Grants, holds, run and Git evidence | Remaining authority and next allowed action |
| evaluator | Comparable cases and measurements | Effect, costs and confounders |
| challenger | Proposed practice | Concrete failure case and a way to test it |
| reviewer | Original acceptance inputs, then identified candidate | Expected result, evidence inspected, defect or uncertainty |
| editor | Fresh-session entry point | First ambiguity blocking the next decision |

For a blog assignment, the editor starts from the article as a new reader. Use the [first reader prompt](../site.md#first-reader-prompt) in a fresh session. Record the verdict before inspecting the rationale. Code review, link checks and factual review answer different questions.

## Local session

Read the matching [contract](roles.json) and the assignment. Use one role at a time. Local implementers require a separate recorded writer grant. A role prompt alone conveys no file permission. A session cannot independently review its own work.

## GitHub issue session

After intake, the authorized owner account can post a new comment on an open issue. Use the exact first line, a newline, then a bounded question. Replace the role as needed.

```text
@claude role:evaluator
Using the linked dated observations, identify one unsupported improvement claim and the smallest comparison that could test it. Return one reply. Stop if inputs are missing.
```

Only the eight role names above are recognized. No implicit default, nested calls or hosted builder. Openings, assignments, edits, PR comments and schedules cannot dispatch this workflow. A shared login cannot establish human authorization. Keep approval and actual implementation separate. The workflow restricts several tools. Treat instructions as process controls and inspect effective app access before enabling it. Do not give untrusted material or confidential client content to a hosted session.

## Pull request reviews

Codex automatic PR review is configured separately from these Actions. Check the actual review or response for the current revision. If there is no independent result, record that gap.

For an additional Claude review, the owner can start a new open PR conversation comment, inline comment or review body with `@claude ` followed by a question. Use the mention at the beginning with a space before the question. Keep specialist role commands on issues. The [PR workflow](../../.github/workflows/claude.yml) ignores ordinary issues, role requests, quoted mentions later in a message and workflow reruns. Review never grants merge authority.

## Connect Claude once, if desired

The local route works without a GitHub secret. For hosted replies the owner must grant the [Claude GitHub App](https://github.com/apps/claude) access to this repo and use the [subscription option in Anthropic's setup guide](https://code.claude.com/docs/en/github-actions). Run `claude setup-token` locally and put the resulting value directly into the [repository Actions secret](https://github.com/afewell-hh/genaissance/settings/secrets/actions/new) named `CLAUDE_CODE_OAUTH_TOKEN`. Keep the value out of chat, Git, logs and issue text. Do not copy client credentials. No API key fallback. Stop on quota exhaustion.

For the first authorized question check the [workflow summary](https://github.com/afewell-hh/genaissance/actions/workflows/specialist.yml), selected role and actual issue reply. A skipped job or missing connection does not count as delivery. Record model use as unknown when unmeasured. Never replay a failed assignment without checking allowance and existing replies.

## Maintainer checks

Use `node --test` for local checks. From the authenticated checkout run `GITHUB_REPOSITORY=afewell-hh/genaissance node scripts/work-queue.js` for a read-only queue. Only a maintainer setting up labels runs `node scripts/labels.js`. Queue matches are hints. Inspect aliases, file trees, PRs and issued grants manually.
