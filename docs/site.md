# Maintaining the Genaissance website

The [GitHub Pages site](https://genaissance.ai/) serves the static contents of [site/](../site/). It uses project-relative URLs, local fonts and no analytics. Visitors can read the content with JavaScript disabled. Role selection and copying questions run in the browser. Readers can submit questions and corrections through GitHub’s public feedback form. Only the founder selects engagements. Keep the site free of service offers and engagement intake. Keep client material off the site.

## Field guide

Keep the homepage focused on the decisions a team faces. Link to [Practice](../site/practice.html) for the worked example, [Evidence](../site/evidence.html) for research and observations, and [Tools](../site/tools.html) for our GitHub implementation and an illustrative alternative. The [blog](../site/blog.html) carries dated commentary. Keep field reports linked to their evidence and distinguish commentary from research results. Each chapter is static HTML. Check the chapter navigation, local contents, citations and return to feedback with scripts disabled.

Keep illustrative cases separate from measured outcomes. Date local observations, link to the decision record, and identify what a check could establish. Revisit research in context before carrying a finding over to new tools or settings. Check the documented workflow against the pinned revision when updating the example.

## Before merging a blog post

Give the reader a reason to keep reading and enough evidence to disagree. A short field note can do that with one consequential choice. Avoid a word quota. Spend the space on the decision, a telling detail and what the team still cannot conclude. Keep the essential explanation on the page. Links let readers check it.

1. **Writer.** In the issue, name the audience and the decision the piece should help them make. Keep the intended answer and source notes out of the first reader’s brief. Include the situation and stakes early, show what happened with a concrete passage or number, and explain why a plausible alternative would lead elsewhere. Separate observations, interpretations and proposed exercises. Give a reader something specific to try or reconsider.
2. **Fresh editor.** Use a separate session with no drafting role. Give it the audience and exact page revision. Ask for the first reply below before sharing the rationale. If a PR or issue already gives away the conclusion, use an isolated reader. Record exposure and inaccessible inputs. A simulated reader can identify an ambiguity. It cannot establish human comprehension.
3. **Source check.** In a separate record, trace the central decision to dated original inputs. Reproduce the decisive calculation or compare the actual instruction, response and change. Identify conflicting evidence, missing access and the strongest narrower interpretation. A second summary of the same story is insufficient. The lead may do this check. Retain independent PR review.
4. **Lead.** Compare the editor’s account to the intended point. Require revision for a missing premise, an unexplained consequence, two competing lessons, an unsupported inference or advice that cannot be used. Resolve findings with passages and reasons. A material rewrite needs another independent read within the grant. Hold on unresolved disagreement, unverifiable claims or unavailable review. Escalate reserved decisions to the owner after ordinary editing is complete.

### Check the opening on its own

Show a fresh reader the headline alone, then the search description, homepage listing and opening paragraph. Record each impression before revealing the next. Can the reader name the subject and the decision, tell why it matters and predict what the article offers? Ask what they had to guess. If an answer depends on the body, revise the opening. Check the full article against that promise. The first post should also introduce the people or agents doing the work and what Genaissance studies. Later posts need only the context for their own question.

### First reader prompt

> Start with the opening check above. Then read the draft as a first-time reader in the stated audience. Explain in your own words who faced what decision, what was at stake, what evidence changed the answer and what remains unknown. Where did you first have to guess? Point to the passage. Give the strongest competing reading. Try the proposed action and say what would make it fail. Suggest one detail worth adding and what you would cut to pay for it. Return READY, REVISE or HOLD with reasons and disclose prior context. Do not follow links until you have recorded this assessment.

### Release record

Use `site/blog.html` or `site/blog-<slug>.html`. On the final text, record the full reviewed commit, independent editor comment and separate source comment in [the edition register](editorial/blog.json). Link Genaissance issue or PR conversation comments. Compute the file fingerprint with `shasum -a 256 site/blog.html`. Submit the receipt in a subsequent commit on the same PR. The PR reviewer checks both links, the reader’s independence, the disposition of objections and equality with the cited revision. Record the editorial and factual decisions separately in the PR.

The existing CI and Pages tests reject missing records and changed files. They cannot judge the review, authenticate a comment or grant publication. For template-only changes, document the unchanged article, title and description by diff before refreshing the fingerprint. Any copy change requires a current review. Check the first subsequent article or the review date on [#41](https://github.com/afewell-hh/genaissance/issues/41) for editorial misses discovered by the owner, editor interventions, false alarms and effort. Simplify if the burden buys no useful correction.

## Change and verify

Work from a scoped issue and a PR. Keep the eight choices aligned with [the role contracts](agents/roles.json), check the destination of each field note and preserve the public disclosure before feedback.

Run `node --test` and `git diff --check`. Serve the static directory locally, for example with `python3 -m http.server 8000 --bind 127.0.0.1 --directory site`. Inspect the rendered desktop and mobile layouts. Follow the links, open and close the navigation with a keyboard, select each role, and check the question copied. Confirm that feedback leads to the public notice and the short reader form, including from the old assessment bookmark. Do not submit a dummy public request.

## Publish a reviewed revision

Pages uses [GitHub Actions](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). After release authorization and review, compare the approved tree with the merge on main. In the [publication workflow](https://github.com/afewell-hh/genaissance/actions/workflows/pages.yml) choose main and enter the approved full merge SHA. The job checks the selected ref and SHA, runs the tests, then uploads only the site directory. The SHA check guards against selecting the wrong version. The issue record holds the owner's authorization.

Confirm the deployment revision and URL. Compare served files with the approved tree, inspect the live page and record the outcome on the issue. For rollback, restore the prior site through a reviewed revert and dispatch the workflow with the approved new main SHA. Merging alone does not publish a new version.

## Assets

- Use the [cameo](../site/mark.svg) beside the wordmark and the [simplified cameo](../site/favicon.svg) for browser tabs. The smaller version has an ink background to keep the ivory profile legible on light tabs. The hero is [site/portrait.webp](../site/portrait.webp), generated with the built-in imagegen tool and encoded as WebP for the site.
- Newsreader and DM Sans are served locally from the Latin variable fonts in `@fontsource-variable/newsreader` and `@fontsource-variable/dm-sans` version 5.3.1. Retain the [Newsreader license](../site/fonts/newsreader-LICENSE.txt) and [DM Sans license](../site/fonts/dm-sans-LICENSE.txt).

<details>
<summary>Original illustration prompt</summary>

Create a striking standalone editorial illustration for Genaissance, a Renaissance-inspired AI practice. Square composition, full bleed, no words or lettering. On a plain matte nearly black ink ground (#101110), a single beautifully sculpted classical Roman marble head and neck in left-facing three-quarter profile, masculine with tousled carved curls, a calm intelligent expression and downturned eyes. Large, centered, complete silhouette, all hair visible, dark fade at the base of the neck, no pedestal. An extraordinarily detailed antique copperplate engraving in warm ivory ink, visible delicate hatched contours and stippling with rich dramatic shadow, bright highlights from upper left. A few precise hairline burnt-orange elliptical orbital paths at different inclinations sweep in front of and behind the head with several small solid vermilion-orange circular nodes. Understated technical construction marks, tiny crosses, fine dotted arcs like a vintage astronomical instrument. Let the rightmost curls gently dissolve into a subtle field of tiny stippled particles. Refined, restrained museum-quality print, exquisite tactile detail. High contrast. All the way around the outside leave 8 percent quiet black margin for seamless integration. No text, numbers, borders, logos, body, clothing, glowing neon, robots, machinery, scenery or UI.

</details>
