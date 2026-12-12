# P0 — AdSense low-value-content remediation
**Updated 2026-12-12 | confirmed site-review category: Low value content | staging only**

## Evidence and interpretation
Owner reviewed the AdSense Sites dashboard on December 12. The review notice identifies low value content and emphasizes substantial distinctive utility, sustained maintenance and genuine audience interest. Do not continue treating the category as unknown. Google does not identify an offending URL, a quantitative traffic target, the relative weighting of these factors, or a specific remedy in the supplied notice. The category is confirmed; underlying page-level causes remain to be demonstrated. The source screenshot stays private. This is a site-approval issue, not evidence of a search penalty, invalid traffic, missing CMP or an account-wide ban. Technical verification remains a secondary check, not the diagnosis.

The live application is still the older October production build; extensive staged code and editorial improvements (#69/#70) are not evidence of improvements on the public site. The historical search baseline and recent growth establish some real user interest but not a guaranteed approval threshold. Consult the private A1 analytics report and match settled periods, not guessed traffic. No artificial traffic, paid traffic scheme, reciprocal link schemes, fabricated dates/credentials, SEO filler, word-count targets or speculative mass page creation.

## LV2 progress — the remediation is built (2026-12-12)
The content and delivery halves of this workstream now exist as independently publishable
packages, all +0 indexable URLs: **B** `d2233cd41edc` (one canonical URL per tool and a real
404 — what a reviewer or crawler meets first), **C** `4e8381be50b6` (developer-facing copy
removed from visible text and FAQPage structured data), **D** `31bc70021ba7` (−436 KB per page
plus three real CSV defects), **E** `dfce4f30a74d` (the comma-list family differentiated by
job — two of those three routes previously exposed a single setting each), **F**
`4cc64782cc37` (a byte-limit checker, the task the byte counter never actually answered), and
**A** `2f490f3028fc` (security, zero advisories). Recommended publication order A → B → C → D.

None of this is live. **Re-review must wait until the content and delivery changes are published
and verified on production**, and the request remains the owner's decision. Staged branches are
not evidence of a maintained site.

## LV1 progress — measured 2026-12-12 (see [inventory](VALIDATED_RELEASE_INVENTORY_2026-12-12.md) §A3)
Duplication was measured rather than assumed, so the remedy is not guesswork. Pairwise 5-gram shingle similarity of rendered visible text across all 51 built documents, shared nav and footer excluded: **0 pairs at or above 60%**; one pair at 46.2% (`/lowercase-converter/` vs `/uppercase-converter/`); 39 of 1,275 pairs (3.1%) at or above 25%. Separately every route's transform engine was executed on identical inputs and grouped by output signature: **no two routes produce identical output**. **This site is not a near-duplicate farm and wholesale consolidation is not warranted** — it would risk live URLs for no evidenced gain.

Thinness is concentrated in one family. By unique visible word count the thinnest functional pages are the case converters (lowercase 257, uppercase 267, sentence 279, title 293, alternating 294), which are also the most mutually similar cluster, alongside a `/case-converter/` that already offers all those modes. Disposition: **KEEP, low-priority enrichment, explicitly do not consolidate** — distinct intents and distinct transformations, not synonyms, and low demand (0–2 clicks each in the settled 28 days), so they rank below the high-demand routes for investment.

Remaining uncertainty stated plainly: Google names no offending URL and its weighting is unknown. The contributors this work addresses are developer-facing copy (R04 and R08), broken canonical and 404 delivery (R02), tool correctness (R03 and R07) and page weight (R05) — not duplication.

## Workstream LV1 — establish real differentiated value
Audit the actual live site and exact staged candidate, every current indexable tool route (48 sitemap entries, 46 functional routes), homepage/navigation, trust/error pages. Include overlapping route families and compare on desktop and mobile to at least two directly relevant alternatives for each priority family (not generic competitors for every route). Capture actual task results, inputs, errors, export formats, interaction count, first-viewport usability, accessibility and meaningful missing functionality. Use synthetic examples. Audit matrix: canonical path, job/audience, unique capability, similar own URLs, competitor strengths/gaps, public explanatory content, existing draft dependency, concrete fix, acceptance test, and KEEP / REPAIR / CONSOLIDATION REVIEW / HOLD INDEXING decision. Separate demonstrated facts from hypotheses. No blanket noindex or redirects, especially on current winners. Investigate comma-list/list-to-CSV and simple case/format variants specifically; distinguish genuine transformations or output modes from synonyms. Preserve existing ranking pages unless evidence supports an owner-approved consolidation with URL and redirect plan.

## LV2 — implement and release useful improvements, not a content-length exercise
Prepare exact independent slices from staged source ranges in the release plan. Advance proven high-demand core workflows and editorial/UX fixes in the earliest safe owner-approved windows rather than defer until final catalog polish. Security #42, routing #7 and hydration #3 remain prerequisites where applicable. Prioritize table/list/CSV (#11/#15/#10), comma/list clarity (#8/#14/#2), Byte Counter (#9), JSON results (#35 with prerequisites), and applicable existing-route portions of #67/#68. Earlier #67/#68 contain staged future-feature assumptions; adapt safely without shipping unrelated work. Add actual missing functionality if audit proves need. For each priority page, demonstrate an end-to-end task that current users can complete, including meaningful settings, real examples whose results match the implementation, visible useful limitations, accurate error and copy/download behavior, and relevant next-task links. A good tool may need very little supporting prose; do not insert an article above the tool or pad FAQs. Provide genuine original practical guides only where they solve real tasks (e.g. quoted multiline CSV, spreadsheet clipboard, UTF-8 byte limits and safe JSON conversion), preferably in relevant existing tools; separate indexed guide only if distinctly justified. Verify primary sources (format specifications, official documentation) for material technical claims, and cite subtly where useful. Review creator/About/contact and accurate privacy, no fake expertise. No visually generic AI-style redesign; benchmark audience-appropriate competing UIs and keep tools immediately usable. Existing blank ad areas warrant a specific UX review in disabled state; no change to protected placeholder lifecycle or post-fill behavior without separate authorization.

## LV3 — prove ongoing maintenance and legitimate utilization
Use existing private GSC/Bing archive for current settled page/query/device/country and return-use evidence if already authorized and available; do not add telemetry by default or collect private pasted content. Prioritize genuine market demand in English-speaking markets, preserving global access. Distinguish impressions, clicks, sessions, repeat visits and ad metrics. Maintain a real dated change ledger, live deployment evidence and unresolved defects; no fake freshness. Review meaningful release increments on exact immutable candidate previews, then (after owner approval) verify actual public content, 404/redirect/canonical, sitemap and Google/Bing crawl, hydration and mobile performance. Reconcile current Git docs-only main with the actual published application base. Measure 24–48h stability and settled 7/14/28-day cohorts. These are internal checkpoints, not Google requirements or minimum waiting periods. Use evidence to decide if more observation or product repair is needed. Favor sustained genuine usage over increasing URL count.

## LV4 — pre-review acceptance gate
Prepare a dedicated owner-review bundle after material changes are published. Requirements:
- confirmed category recorded and root-cause hypotheses tied to real audit evidence; remaining uncertainties explicit
- materially differentiated useful tools, not just larger inventory, with sitewide route/intent review completed; no broken or misleading functionality, generic boilerplate, future-feature instructions or developer implementation text in public pages
- exact published SHA/deploy, live browser checks including mobile, keyboard and appropriate screen-reader/zoom, tested real conversions, crawlable meaningful explanatory content, navigation, truthful About/contact/privacy and working relevant links; all protected winners tracked
- technical checks for live review access, ownership method and ads.txt; don't treat them as a substitute for content quality; no global bot-protection weakening
- authentic audience and maintenance evidence from dated first-party reports; do not invent minimum clicks, word count, pages or domain age, or guarantee Google approval
- no premature new-indexable mass expansion; individual pilots permitted only with distinct functionality, source-backed demand and separate approval per release plan; do not wait for all 21 release windows if live quality is already materially improved
- advertising remains disabled; certified CMP configuration, genuine creative test and account activation are separately gated; keep AD-PLACEHOLDER-SAFETY.md unchanged.

Requesting review requires an explicit owner decision after reviewing the live evidence, not a mocked test, completed staging branch, or passage of a fixed number of days. Do not click the AdSense confirmation checkbox or request review on the owner's behalf. If rejected again, log the new category/date privately and compare the exact reviewed version and new evidence before another material corrective pass. Never repeatedly resubmit unchanged site.

## Official references
- https://support.google.com/adsense/answer/12176698
- https://support.google.com/adsense/answer/7299563
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- https://developers.google.com/search/docs/essentials/spam-policies

Implementation agents: execute this alongside REMAINING_BUILDOUT_2026-12.md and RELEASE_PLAN_2026-12.md. Prioritize meaningful quality repairs, reuse existing code, follow current Drive standards, stage only, no spending, no main application changes or deployments without authorization. Update the technical plan with actual evidence and candidate refs, and keep detailed private analytics private.
