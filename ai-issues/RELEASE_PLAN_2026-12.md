> **ACTIVE CALENDAR SUPERSEDED BY THE 2026-12-13 FREEZE.** The R01–R21 provisional calendar
> below is retained as historical evidence. The authoritative release composition and schedule is
> [FINAL_ACCEPTANCE_AND_RELEASE_FREEZE_2026-12-13.md](FINAL_ACCEPTANCE_AND_RELEASE_FREEZE_2026-12-13.md) §7.

# Rolling release plan — December 2026 onward
Status: PROPOSED / NO PRODUCTION OR SCHEDULING AUTHORIZATION. Active successor to November dates and the previous long calendar. Build and bank ahead; publish in coherent monitored slices. Dates are targets (Toronto), not promises; use relative order if past. Owner may authorize faster zero-new-indexable corrections and may approve standing release authority separately. Existing integration PRs are evidence, never merge them wholesale. See REMAINING_BUILDOUT_2026-12.md and exact prior inventories linked there.

## Immediate parallel work (now)
A1 first-party analytics and protected URLs; A2 confirmed low-value-content remediation and live audit; A3 independent candidate preparation. A verified ownership/access failure or material security issue can be a narrow expedited owner-approved release independent of the calendar. No reason to wait until summer to make the live site reviewable. Bring existing-route trust, tool and copy fixes forward; split final editorial patch into applicable portions and later features. AdSense review itself is an owner/account decision; no guaranteed acceptance. Keep ads disabled.

## Publication packages (updated December 12, 2026)
Built from **isolated per-candidate deltas** applied to current main, not by combining candidate SHAs, and each validated as its own tree on Node v22.23.5. All +0 indexable URLs. See [VALIDATED_RELEASE_INVENTORY_2026-12-12.md](VALIDATED_RELEASE_INVENTORY_2026-12-12.md) §B2.

| Package | SHA | Contents | Advisories |
|---|---|---|---|
| A security | `2f490f3028fc` | pdfjs 6.5.438, react-router 8.5.4, dompurify 3.5.1, xmldom 0.8.15 | **0 / 0** |
| B routing | `d2233cd41edc` | one canonical URL per tool, real 404, 1-hop aliases, hydration, text fidelity | — |
| C editorial | `4e8381be50b6` | developer-facing copy removed from visible text and FAQPage JSON-LD | — |
| D tooling | `31bc70021ba7` | −436 KB/page, counter PDF pagination, file-read race, three CSV defects | — |
| E comma-list | `dfce4f30a74d` | the three comma routes differentiated by the job each does | — |
| F byte-limit | `4cc64782cc37` | byte-limit checker on /byte-counter/ | — |

**Order: A → B → C → D, then E and F.** Security is first on exposure and risk. The earlier
recommendation to publish security last, on the grounds it is invisible to visitors, is
withdrawn. B is second because any crawler or reviewer meets the URL contract before it meets
content; C third so a reviewer on a corrected URL also reads corrected copy.

**Only Package B needs a hosted preview.** It is the one package whose behaviour depends on the
host's redirect engine and 404 handling. A, C, D, E and F change no routing and are fully
covered locally. No existing immutable preview is reusable as acceptance here, because none was
built from these SHAs.

## Candidate status (updated December 12, 2026)
Eight candidates are built and locally validated; see [VALIDATED_RELEASE_INVENTORY_2026-12-12.md](VALIDATED_RELEASE_INVENTORY_2026-12-12.md) for manifests, measurements and gates. All are +0 indexable URLs. Nothing is pushed, deployed or hosted-validated.

| ID | SHA | Scope |
|---|---|---|
| R01 | `181bbc906c83` | pdfjs / xmldom / dompurify advisories (#42 = #4+#39) |
| R02 | `b2b4249c6133` | one canonical URL per tool, real 404 (#7) |
| R03 | `50114ee2e395` | two hydration defects, three text-fidelity bugs (#3) |
| R04 | `5f320c0ec252` | developer-facing copy, visible text and JSON-LD |
| R05 | `dd8bf90af8ed` | −436 KB per page, counter PDF pagination, file-read race (#6) |
| R06 | `9cc79aa69c3d` | react-router 8.5.4 + dompurify 3.5.1 → **zero advisories** |
| R07 | `41d3c0f5ae0d` | three real CSV defects + competitor-parity options |
| R08 | `80d7363` | twenty developer passages R04's pattern check missed |

**SUPERSEDED — do not follow this ordering.** It placed security last on the grounds that it is user-invisible, which confuses visibility with exposure. Retained only so the change of reasoning is visible. The authoritative order is in "Publication packages" above: **A security → B routing → C editorial → D tooling → E → F**. Security is first because the pdfjs advisory is arbitrary JavaScript execution on a visitor-supplied PDF and the react-router ReDoS is reachable from a crafted link in the visitor's own browser.

## P0 approval-remediation lane (updated December 12)
The AdSense category is confirmed. [Low-value-content remediation](ADSENSE_LOW_VALUE_REMEDIATION_2026-12.md) controls the quality gate. Dates below remain provisional, not a reason to delay verified existing-route repairs. Prepare R01–R07 in parallel where independent; after prerequisites and exact acceptance, bring useful current-route editorial fixes, tool differentiation and Byte Counter/table/list/JSON usability forward in coherent zero-new-indexable increments. Owner can approve accelerated windows when justified, with scoped smoke/rollback and observation; never merge #69 wholesale. Do not make re-review contingent on completing all later new tools or inventing a traffic/word-count threshold. Re-review only after material live improvements and owner approval. The remaining calendar is subordinate to actual demand and the approval evidence.

## Proposed sequence
Each row is a logical release scope (or an internal review lane), not permission to include every commit of a stacked PR. Actual patch dependencies and reconciled net diff govern. Start at 48 intended sitemap URLs, +0 for all implementation rows; new functional pages noindex,follow outside sitemap. New indexability only via separate pilot gates below. Use the exact patch bases and source heads in historical inventories and latest #70. If a package can't be separated safely, re-scope and revalidate; do not silently bring future features along.

| ID / target Monday | Scope / source PRs | Dependencies and acceptance focus |
| --- | --- | --- |
| R01 Dec 14 2026 | Security #42 = #4+#39 | Verify current advisories, document processing and lockfile; independent scope. |
| R02 Dec 21 | #7 canonical/slash, real 404 | Protect existing URLs; complete sitemap/anchors/redirect/404 and actual rendered HTML, no new routes. |
| R03 Dec 28 | #3 hydration/encoding + #25 QA prerequisite | R02; fix two hydration defects, ASCII/UTF-8/XML; #25 scoped after #7/#3. |
| R04 Jan 4 2027 | #5+#6 file safety and focus; applicable #67 existing-route UI subset | R01; no future features; stale imports, PDF pagination, mobile/keyboard/modal; split if unrelated/too broad. |
| R05 Jan 11 | #11 CSV correctness + #15 long cells + #10 Table to List access | R02, #11 before #10; protect ranking tools; quotes, CR-only, keyboard, responsive and exact output. |
| R06 Jan 18 | #8/#14/#2 comma/list guidance & discovery; applicable #68 existing-route copy | R02/R03/R05; #14 before #2; no future links, accurate worked examples; A1/A2 findings govern metadata. |
| R07 Jan 25 | #9 Byte Counter and #12 line breaks, #36 followup | R02; #36 after #12; scope/partition if needed; UTF-8 counts and paragraph fidelity. |
| R08 Feb 1 | #24 Unicode print + #38 counter worker | R01/R04/R07; #24 before #38; accurate download/print, large-input cancel. |
| R09 Feb 8 | #17/#29/#52 table workspace and cleanup | R05; #17 before #29 before #52; parser/formula mitigation and spreadsheet output. |
| R10 Feb 15 | #26/#34/#35 JSON Lines and result/key integrity; #32 QA | R03/R05/R08/R07; #26 before #34; #32 after #25/#35/#36; exact lexemes and stable keys. |
| R11 Feb 22 | #18/#56 reversible text recipes | R04; undo, preview, default one-click workflows; no source persistence. |
| R12 Mar 1 | #46 CSV/JSON + #61 worker + applicable #64 parser budgets | R05/R09/R10; noindex; bounded paste, exact row/numeric fidelity and cancellation. |
| R13 Mar 8 | #30 Markdown tables + #23 finder (split if unrelated) | R02/R05/R06; Markdown noindex; useful navigation no future links. |
| R14 Mar 15 | #45 Compare Two Lists + applicable #62 | R02/R05; set/multiset and stable order, noindex. |
| R15 Mar 22 | #47 Text Diff + final newline helper/correction + applicable #62 | R02/R07; isolate shared helper per runway; noindex, robust CRLF and worker cancellation. |
| R16 Mar 29 | #50 JSON formatter + #57/#63 XML formatter | R03/R10; structured-data cohort noindex; exact JSON lexemes, XML lexical fidelity and DTD protection; split if necessary. |
| R17 Apr 5 | #54 HTML/Markdown | R03; noindex; safe inert rich paste, sandbox, no external requests. |
| R18 Apr 12 | #49 Unicode + #48 URL query builder + applicable #62 | R07/R03; noindex; exact codepoints/bidi and ordered duplicate parameters; split if unrelated. |
| R19 Apr 19 | #19 batch TXT + #53 file Base64 | R02/R03/R04; noindex, worker/file limits, byte-exact roundtrip, error/cancel. |
| R20 Apr 26 | #58 document import extensions | R01/R04/R07/R08; PDF/DOCX errors, exact text, local processing. |
| R21 May 3 | #55 task directory + M14 catalog closure + remaining #67/#68/#62 corrections | all linked destinations; final focus and label fix from runway, noindex directory, 48-route editorial verification. |
| Internal (alongside R03–R21) | #25/#32/#59 QA, #22 offline report; documentation and acceptance records #1/#13/#16/#27/#43/#66/#70 | Not separate SEO publication windows; attach to relevant candidate, retain private evidence. |

### Separate lanes (can advance before R21)
- AdSense approval remediation: A2 confirmed low-value-content category; execute LV1–LV4; scoped verification/access fix if applicable, existing-route quality repairs as soon as verified. Re-review after actual deployed remediation and owner approval, not after arbitrary number of releases. Prepare disabled #20→#21 after R02; #31 after R07 and #20; #33 after #21; #40 after #31/#33. Keep actual ads OFF. No standalone account activation date. If owner approves a disabled code release, use a zero-URL update window or separate approved slice; do not bundle provider changes with unrelated tool changes.
- Index pilot: after a distinct staged tool is live noindex, A1/competitor research complete, exact owner decision and quality gate, prioritize first candidate family (e.g. CSV/JSON + Markdown tables after R12/R13 if evidence supports). Target earliest eligible weekly window from March onward; no guarantee. Initial 1–3 indexable URLs, not automatic; update sitemap/crawlable links and count; at least seven days between new-indexable promotions as internal default, review settled 7/14/28 days. Each subsequent candidate depends on evidence, not calendar. Keep batch/File Base64/directory noindex pending justified change; legal routes noindex. If blocked, keep existing-route fixes moving.
- Demand-driven future research: after A1, prototype distinct missing workflow only if justified; avoid duplicate work. Reorder candidate dates based on verified need and prerequisites. If data disproves need, skip rather than ship filler.

## Exact release manifest and gate
Agent must materialize each scoped candidate and update this plan/manifest with: release ID, proposed/live date, authority, current published SHA/deploy, predecessor candidate, exact patch-base/source heads and applied followups, changed paths, route cohort and indexable delta, protected URLs, expected user benefit/hypothesis, candidate SHA and immutable preview, QA results, rollback target, 24–48h smoke and 7/14/28-day settled review. Use status PLANNED / STAGED / VALIDATED / APPROVED / PUBLISHED / LIVE VERIFIED / BLOCKED / SKIPPED. No exact candidate generated by this document. Current #69 full preview is not acceptance of a narrower slice. Node 22 clean install, validate, targeted security audits and production-mode browser gates; actual preview and live status/redirect/canonical/robots/sitemap, protected workflows, performance/accessibility and provider flags. Check preview noindex and no unintended production noindex. No cost-incurring action without permission. On authorized release, verify exact Netlify commit_ref, ready/current state and live domain; if regression, use scoped rollback/revert in reverse dependency order under applicable owner authority, not reset/force. Keep postrelease evidence private where necessary.
