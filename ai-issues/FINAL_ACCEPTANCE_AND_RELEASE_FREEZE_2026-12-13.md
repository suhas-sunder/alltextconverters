# Final acceptance and release freeze — 2026-12-13

Status: **LOCALLY VALIDATED AND BROWSER VALIDATED. NOT HOSTED-VALIDATED, NOT PUBLISHED, NOT LIVE.**
No application-branch push, no merge, no deploy, no preview, no ad activation, no indexing change.

Supersedes the *active calendar* in [RELEASE_PLAN_2026-12.md](RELEASE_PLAN_2026-12.md); that
document's R01–R21 provisional calendar is retained there as historical evidence.
Continues [INTEGRATED_PRODUCT_ACCEPTANCE_2026-12-12.md](INTEGRATED_PRODUCT_ACCEPTANCE_2026-12-12.md).
Read [AD-PLACEHOLDER-SAFETY.md](AD-PLACEHOLDER-SAFETY.md) and
[ADSENSE-PRODUCTION-ONLY.md](ADSENSE-PRODUCTION-ONLY.md) before anything in §9.

## 1. Actual integration HEAD

| | |
|---|---|
| Integration branch | `release/INT` |
| **Full HEAD** | **`ad4f24f913bf0f1dd2b8f6b83b6eeba2fc7dcd0a`** |
| Commits on Package G (`2d1ffc6cf992`) | **32** |
| New critical-fix package | `release/PKG-H` — **`5d5a0db4a8009f6c25ff7b7ae1bc4b6d1c8d85ba`**, on Package A |
| Documentation-only main | `f78de9fb9933724400977330ad5cd7212b6c0303` → this commit |
| Published Netlify deploy | `6ad02cf1071723e19c0b2ecd`, 2026-10-15 — **unchanged** |

Local worktrees only. No remote ref was created for either branch.

## 2. Browser acceptance — COMPLETE

The previous report's blocker is resolved. It was never a missing browser; it was a missing
`playwright-core` and an orphaned driver.

**Environment.** System Chromium **154.0.8037.57** at `/run/current-system/sw/bin/chromium`,
driven by **playwright-core 1.66.0** installed into a scratch directory outside the repository.
No production dependency changed. The Playwright-downloaded binaries in
`~/.cache/ms-playwright/chromium-1217` and `chromium_headless_shell-1217` are present and marked
`INSTALLATION_COMPLETE`, but **do not launch on this NixOS host** — unpatched library paths; the
system browser does, and was used.

**The driver was orphaned.** `verifyAllTools` was exported from
`scripts/tool-acceptance/verify.mjs` and *never called by anything*. That, not the browser, is
why 46 routes and 135 cases had never gated a single run. It is now invoked from
`scripts/verify-browser.mjs`.

**Result.**

| Check | Result |
|---|---|
| Converter acceptance | **46/46 routes fully passed, 0 failed, 0 known gaps, 135 cases** |
| Hydration | 63/63 prerendered documents at 375 px |
| JavaScript disabled | 63/63 documents degrade correctly |
| Viewport widths | 320 / 375 / 768 / 1280 / 1920 px |
| Keyboard | first tab stop is "Skip to content"; menu opens on Enter and closes on Escape, every route |
| Ad-network requests | intercepted and failed by the guard — none attempted |
| Conversion round trips | list-to-csv → download → csv-to-list returns the original source |

Reproduce with:

```
PLAYWRIGHT_CORE_PATH=<scratch>/qa-env/node_modules/playwright-core \
BROWSER_EXECUTABLE=/run/current-system/sw/bin/chromium \
node scripts/verify-browser.mjs
```

## 3. Workload benchmark — COMPLETE

`scripts/verify-workload-performance.mjs`, 120 measurements, 3 cold samples per case, **4× CPU
throttling**, 320 and 1280 px. Median action / frame times:

| Scenario | 10 KiB | 100 KiB | 1 MiB | 5 MiB |
|---|---|---|---|---|
| binary-encode | 28 / 45 | 37 / 62 | 75 / 93 | 212 / 230 |
| binary-decode | 27 / 52 | 38 / 60 | 119 / 134 | 453 / 472 |
| json-minify | 83 / 110 | 88 / 121 | 146 / 194 | refused |
| xml-compact | 83 / 104 | 104 / 129 | 161 / 195 (512 KiB) | refused |
| csv-to-json | 13 / 39 | 41 / 74 | 148 / 206 | refused |
| json-to-csv | 12 / 31 | 42 / 71 | 104 / 162 | refused |

**Longest main-thread task anywhere: 61 ms at 4× throttle.** Oversize inputs were correctly
refused in 5 scenario/size pairs rather than attempted.

**First load, measured per route** rather than generalised from one:

| Route | gzipped | Route | gzipped |
|---|---|---|---|
| `/` | 138 KiB | `/json-formatter/` | 135 KiB |
| `/word-counter/` | 143 KiB | `/html-markdown-converter/` | 134 KiB |
| `/csv-to-list/` | 136 KiB | `/xml-formatter/` | 134 KiB |
| `/text-diff/` | 136 KiB | `/markdown-table-converter/` | 133 KiB |
| `/file-base64-converter/` | 133 KiB | `/unicode-inspector/` | 133 KiB |
| `/batch-text-files/` | 132 KiB | `/tools/` | 132 KiB |

Range 132–143 KiB, 118 KiB of which is the framework. **No route ships jspdf, html2canvas,
pdf.worker, mammoth, turndown or jsdiff in its first load** — verified by searching first-load
chunk contents for library internals, not filenames.

Lab figures only. Field Core Web Vitals remain a post-publication observation.

## 4. Defects fixed in this run

Six more, all found by the browser corpus once it actually ran.

1. **Accessibility.** Four live indexable routes rendered their primary source textarea with
   **no accessible name at all** — no `aria-label`, no associated `<label>`, no wrapping label —
   so a screen reader announced the main input of the tool as bare "edit text". The read-only
   result boxes added in Package G *were* named, which hid the omission. Fixed on
   text-to-comma-separated-list, list-to-table, comma-separated-to-list, list-to-comma-separated,
   using the names the fixtures already expected.
2. **A regression I introduced.** The Package G refactor dropped the Clear button from
   comma-separated-to-list while rewriting its action row — two occurrences before, zero after.
   Restored.
3. **table-to-list discarded malformed input.** `parseDelimited` called the shared `parseCsv` and
   returned only `.rows`, throwing away the `.error` produced one line earlier, so
   `city,"unterminated` gave an empty box and no explanation. It is now reported — and because
   that card replaces the source with the extracted column, it also no longer overwrites a
   malformed paste with an empty result, which destroyed the visitor's text.
4. **list-to-csv emitted a header from an empty source**, so Clear left `﻿value\n` in the
   result box — content the visitor never entered.
5. **`serializeCsv` emitted a lone byte-order mark** for an empty row set.
6. **The byte counter's Copy button** was an unqualified "Copy" on a page of numeric readouts;
   now "Copy text".

### Test mechanism corrected, not weakened

Four fixtures declared Convert buttons that Packages D and G deliberately removed when those
routes became live-derived (invariants assert their absence), and two predated the separate
result box, so the driver read the source textarea back. A fixture may now declare
`button: null`, and the driver asserts a live route offers **no** Convert button at all.

Measured against the staged originals: **0 expected / error / download / source values changed;
4 interaction-locator fields changed.** That check now runs as part of the acceptance gate, so an
altered expectation fails the build.

### Self-corrections

I twice changed a fixture label based on the *visible* button text and had to revert: those
buttons carry `aria-label="Copy text"` and `"Copy output"`, which is what the driver queries and
what the original fixtures already said. The originals were right.

## 5. The fourteen earlier fixes — re-verified as permanent requirements

All fourteen hold in the final tree. Eleven are additionally proven behaviourally in the
isolated Package H worktree (§7). Specifically re-verified in a real browser this run: malformed
CSV rejection, quoted empty records, single-column empty-record serialization, quote-aware
delimiter detection, working preserve-line-breaks, correct CSV quote escaping, Unicode joiner
preservation, counter responsiveness, document-import limits, mobile search matching, and
independent accessibility announcements.

**The non-Latin print fallback was browser-tested.** The export path diverts text outside
cp1252 to a browser print view, and the status line says so explicitly: *"Opened a print view.
Choose Save as PDF in the print dialog."* It does **not** promise a direct PDF download. The
fallback covers Chinese, Japanese, Korean, Cyrillic, Arabic, Indic scripts and mixed-language
text by delegating to the browser's own font stack, so glyph coverage depends on the device —
which the print view's own note states. Latin-1 text keeps the direct jsPDF download.

**Spreadsheet formula protection is not claimed as universal.** The guard prefixes values that
Excel, Sheets and LibreOffice evaluate as formulas; whether a given receiving application honours
that depends on the application, and the copy does not say otherwise.

## 6. Open findings — not fixed, reported for decision

1. **Every page requests `https://fonts.googleapis.com/css2` (Inter).** Observed in a real
   browser on all 63 documents. No converter text leaves the origin — a dedicated runtime probe
   pushed a private marker through five conversion engines, a document import and a worker path
   and recorded **0 requests carrying it** — but the font request itself sends each visitor's IP
   and User-Agent to Google before any consent exists. The privacy policy is carefully scoped
   ("not intentionally sent to an AllTextConverters application server") and is therefore **not**
   contradicted, but this matters for the CMP milestone and for EU visitors. Self-hosting Inter
   would remove it. Not changed here: it affects font delivery, CLS and the policy text, and is
   an owner-visible decision.
2. **30 components use `font-[Poppins]` but Poppins is never loaded** (`root.tsx` loads only
   Inter). Those headings silently fall back. Rendering is already whatever the fallback gives,
   so there is no visual defect to fix — but the class is dead and should either be removed or
   backed by a real font. Left alone deliberately at freeze.

## 7. Release composition — FROZEN

Grouped into coherent packages, not 32 individual releases. Security first; data integrity
brought forward out of discovery order.

| ID | Candidate | Predecessor | Scope | New routes | New indexable URLs | Rollback |
|---|---|---|---|---|---|---|
| **R-A** | `3062a6a` | live | Security dependencies | 0 | 0 | live deploy |
| **R-H** | `5d5a0db4a800` | `3062a6a` | **Critical data integrity** — 11 silent-corruption fixes | 0 | 0 | `3062a6a` |
| **R-B** | `445363e` | R-H | Canonical and routing repair | 0 | 0 | prior |
| **R-C** | `ffcba03` | R-B | Editorial quality | 0 | 0 | prior |
| **R-D** | `882171a` | R-C | Tooling correctness | 0 | 0 | prior |
| **R-E/F** | `907352f`, `c09ec31` | R-D | Comma-list family, byte budget | 0 | 0 | prior |
| **R-G** | `2d1ffc6cf992` | R-F | Comma-tool source/result refactor | 0 | 0 | prior |
| **R-I1** | `6dd05e3` | R-G | Shared CSV core, table workspace (#17/#52/#64/#29) | 0 | 0 | prior |
| **R-I2** | `468a862` | R-I1 | Document-import hardening, tool finder | 0 | 0 | prior |
| **R-I3** | `259c893` | R-I2 | JSON structured data, counter worker | 0 | 0 | prior |
| **R-I4** | `a9bb44c` | R-I3 | Text workflow, non-Latin PDF remediation | 0 | 0 | prior |
| **R-J** | `d838147` | R-I4 | Acceptance corpus in CI, UI/a11y, editorial | 0 | 0 | prior |
| **R-K** | `ad4f24f913bf` | R-J | Browser acceptance wiring + its six fixes | 0 | 0 | prior |
| **R-T1…T12** | the twelve route commits | after R-K | One cohort per indexing decision (§8) | 12 total | **0 until promoted** | prior |

**R-H is the reordering.** It was constructed and validated for this purpose: an isolated delta
on Package A carrying only the silent-corruption fixes, so they do not wait months behind the
feature train. 48 tests pass on it (41 Package A baseline + 7 chained corrections) and all
eleven fixes are proven behaviourally in that exact tree. It deliberately excludes the counter
worker and the PDF diversion, which need new modules and are responsiveness/export concerns
rather than corruption of data already on screen.

Every row above is locally validated and, for `release/INT`, browser validated. **None is
hosted-validated.** Weekly windows for R-I onward; R-A and R-H are available immediately on owner
approval.

## 8. Demand-ranked indexing plan — PREPARED, NOT EXECUTED

The twelve new routes stay `noindex` and outside the sitemap. **No URL was promoted and no
indexing request was submitted.** The first-party analytics MCP server was disconnected during
this session, so this ranking rests on the demand evidence already recorded in the earlier
inventory and on tool-intent analysis, not on a fresh query.

| Cohort | Routes | Rationale |
|---|---|---|
| **1 — distinct intent, complements winners** | `/text-diff/`, `/compare-two-lists/` | Comparison is a separate search intent from conversion and does not cannibalise any ranking route |
| **2 — established adjacent demand** | `/json-formatter/`, `/xml-formatter/` | Formatting/validation sits beside the existing json-to-text and xml-to-text routes |
| **3 — needs more evidence** | `/markdown-table-converter/`, `/html-markdown-converter/`, `/csv-json-converter/` | Real intent, but overlaps existing table and CSV routes; promote only after cohort 1–2 show no cannibalisation |
| **Functional, keep noindex** | `/batch-text-files/`, `/file-base64-converter/`, `/unicode-inspector/`, `/url-query-builder/`, `/tools/` | Utility and navigation surfaces with thin or developer-only query demand; `/tools/` is a directory and would compete with the home page |

Promote one cohort at a time, verify the existing winners hold, then proceed. Nothing here is a
Google requirement; the cadence is a risk-management choice.

## 9. Monetization — DEFERRED, OWNER AUTHORIZATION REQUIRED

**Status corrected from the previous report: DEFERRED, not permanently rejected.** The site's
intended business model remains ad-funded. The staged subsystem (`atc-b01-ads`,
`atc-b02-consent`, `atc-c01-regional-consent`, `atc-f-gpp-contract`) **remains preserved on its
branches** for the authorized monetization phase. It was not integrated, not activated, and no
CMP was provisioned. `AD-PLACEHOLDER-SAFETY.md` is byte-identical.

The current `AdSlot` is an inert reserved-space placeholder: no ad script, no provider, no fill
detection, no lifecycle. **It is not live advertising infrastructure.** Verified again this run:
no `adsbygoogle`, `googlesyndication` or `pagead` reference in the build, no consent platform,
and the browser guard recorded no attempted ad-network request.

As recorded previously and unchanged: the owner's placeholder-suppression invariant is **not**
implemented in the current tree and becomes required the moment ads are switched on. The staged
latch appears to satisfy it, but §§4–6 require owner approval first plus production verification
with genuine ad rendering.

### 9.1 Compliance with ADSENSE-PRODUCTION-ONLY.md

That rule landed on main (`8e54f4d`…`991da13`) while this session's browser QA was running, so
compliance was checked explicitly rather than assumed.

| Requirement | Evidence |
|---|---|
| No real AdSense in local dev, locally served production builds, previews, CI or automated QA | The build emits **no ad entry point of any kind**: 0 references to `adsbygoogle`, `googlesyndication` or `pagead`; 0 preconnect or dns-prefetch to an ad host; 0 Auto-ads or slot pushes. Nothing could load. |
| Context-wide network block on real ad endpoints, installed before navigation, recording attempts | `verify-browser.mjs` installs `context.route()` against a seven-host ad pattern, records every attempt as a failure and aborts it. The runtime privacy probe was amended this session to do the same — it had recorded off-origin requests without blocking, which did not meet the rule. |
| Fresh context; service workers prevented from bypassing interception | `browser.newContext({ serviceWorkers: "block" })` in both the driver and the probe; a new context per run. |
| Assert zero attempts to reach live ad endpoints, including during hydration and client-side navigation | **0 blocked ad-endpoint attempts** across 46 converter routes, 63 hydrated documents, 63 JavaScript-disabled documents and the probe's conversion/import/worker paths. |
| Never click a real ad | No ad exists to click. |
| On an unmonetized repo, do not add ad code | None added. See §9. |
| Weekly cap of five live verifications per site | **Not applicable — zero live verifications were performed.** Nothing was deployed and no production hostname was contacted. |

One deliberate note: the rule's inventory requirement ("every AdSense entry point… preconnect, or
DNS prefetch") is what surfaced §6.1. There is no *ad* preconnect, but there is a third-party
font preconnect and stylesheet on all 63 pages, which is the same class of early third-party
request and should be settled before a CMP exists.

## 10. AdSense pre-review checklist — OWNER ACTIONS

The confirmed category remains **LOW VALUE CONTENT**. No review was requested. Approval is never
guaranteed and no traffic or word-count threshold is claimed.

Live before requesting re-review — **R-A, R-H, R-B, R-C, R-G, and R-J**:

- [ ] **R-A** security dependencies live
- [ ] **R-H** critical data integrity live — reviewers encountering silent CSV corruption or a
      checkbox that does nothing see exactly the "low value" signal at issue
- [ ] **R-B** canonical and routing repair live, and the §11 hosted contract verified — the 47/48
      sitemap 301s and the canonical/serving mismatch are the single most likely cause of a
      reviewer seeing redirect chains instead of content
- [ ] **R-C** and **R-J** editorial quality live: specific route copy, worked examples, the two
      topic guides
- [ ] **R-G** comma tools no longer destroy the visitor's input
- [ ] Mobile usability confirmed on the hosted build at 320/375 px
- [ ] Decide the Google Fonts question (§6.1) before a CMP exists

Deliberately **not** required: the twelve advanced routes. Adequate genuine product value is
established by the published converters without them, and holding re-review for the whole
backlog would delay it for months.

## 11. Hosted verification target

The previously selected first hosted target was `445363e` (A+B). **With R-H inserted, the first
hosted routing-preview target becomes `release/PKG-H` → `5d5a0db4a800`, then the rebuilt A+B+H
cumulative tree.** R-H touches no route, no canonical and no redirect, so it cannot change the
routing contract B repairs — but the preview should carry it so the routing fix is verified on
top of the corrected engines rather than beneath them.

Prepared, **not executed** (no preview was triggered, no application branch pushed):

```
node scripts/verify-browser.mjs --base https://<preview-host>/ --normalized-host \
  --expect-no-placeholders \
  --playwright <scratch>/qa-env/node_modules/playwright-core \
  --executable /run/current-system/sw/bin/chromium
```

Required hosted response contract: 48 direct HTTP 200 sitemap URLs; canonical equals serving URL;
single-hop alternate redirects; preserved legitimate aliases; real 404 responses; no accidental
`noindex` on an indexable production page. Local tests cannot establish any of this — Netlify's
pretty-URL and trailing-slash behaviour is host-side. Every authorized production release still
requires its own live verification.

## 12. Final quality gate — Node 22

| Check | Result |
|---|---|
| Toolchain | Node **v22.23.5**, npm 10.9.9 |
| Clean install | `npm ci` exit 0, 208 packages |
| `npm run validate` | exit 0 |
| Tests | **264 pass, 0 fail** (+13 static-build) |
| `npm audit` | total 0 |
| `npm audit --omit=dev` | total 0, critical 0, high 0 |
| Cumulative invariants A–F | 37 checks, all held |
| Browser acceptance | 46/46 routes, 0 failed |
| Final acceptance script | **22 checks, 22 passed** |
| Routes / documents | 63 prerendered |
| Sitemap | **48 URLs, unchanged** |
| Noindex documents | 15 |
| Ad activation | none; `adMode: "placeholder"` |
| Client-side only | no network call in conversion code; runtime probe recorded 0 requests carrying private text |

## 13. Status separation

- **Locally validated:** every package in §7, plus Package H.
- **Browser validated:** `release/INT` at `ad4f24f913bf` — 46/46 routes, 135 cases, 63/63
  hydration, five viewport widths, workload benchmark, runtime privacy probe.
- **Hosted validated:** nothing. No preview exists.
- **Published:** nothing from this work.
- **Live verified:** nothing. The production deploy is still `6ad02cf1071723e19c0b2ecd`
  from 2026-10-15 and is unchanged.

## 14. Remaining external owner decisions

1. Approve R-A and R-H for immediate publication, or hold them with the train.
2. Authorize the first hosted preview (§11) — required before any production release.
3. Decide the Google Fonts third-party request (§6.1) before a CMP is provisioned.
4. Decide indexing cohort 1 (§8) after the routing repair is hosted-verified.
5. Decide when to request AdSense re-review against the §10 checklist.
6. Separately authorize the monetization phase (§9), with its own §§4–6 acceptance run.

No engineering blocker remains. Every item above is a decision, not a missing implementation.
