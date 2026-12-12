# Integrated product and functional acceptance — 2026-12-12

Status: **STAGED / OWNER REVIEW REQUIRED. NOT PUSHED TO AN APPLICATION BRANCH, NOT MERGED, NOT
DEPLOYED, NO PREVIEW BUILT, NO ADS ACTIVATED, NO INDEXING CHANGED.**

Continues [VALIDATED_RELEASE_INVENTORY_2026-12-12.md](VALIDATED_RELEASE_INVENTORY_2026-12-12.md).
Read [AD-PLACEHOLDER-SAFETY.md](AD-PLACEHOLDER-SAFETY.md) before touching anything in §12.

Candidate branch: `release/INT`, 31 commits on `release/PKG-G-commafix` (`2d1ffc6cf992`).
Local worktree only; no remote ref was created.

## 0. Where the product stands

| | Start of this run | Now |
|---|---|---|
| Prerendered documents | 51 | 63 |
| Registered routes | 51 | 63 |
| Tests in `npm test` | 110 | 264 |
| Sitemap URLs | 48 | **48 — deliberately unchanged** |
| Production advisories (high/critical) | 0 | 0 |
| First-load transfer, `/word-counter/` | — | 143 KiB gzipped |

Twelve routes were added. Every one is `noindex,follow`, absent from the sitemap, and carries no
ad placement. Promoting any of them for indexing is an owner decision and has not been made.

## 1. Final cumulative acceptance

`scripts` in the scratchpad; 22 checks, **22 passed, 0 failed**:

- `npm run validate` exit 0; 264 tests pass, 0 fail
- all 37 Package A–F invariant checks hold
- sitemap still 48 URLs; all 12 new routes prerendered, `noindex`, out of the sitemap, ad-free
- `AD-PLACEHOLDER-SAFETY.md` byte-identical; no advertising source file changed; ad mode still
  `placeholder`; no ad script and no consent platform anywhere in the build
- no `fetch`/`XMLHttpRequest`/`sendBeacon`/`WebSocket` in any conversion module; `ssr: false`,
  prerender on, no serverless function directory
- `npm audit --omit=dev`: 0 advisories
- the acceptance corpus passes 61/61 and its fixtures are byte-identical to the staged originals
- first-load transfer 143 KiB gzipped, with none of jspdf, html2canvas, pdf.worker, mammoth or
  turndown in the first load

## 2. Wave-by-wave result

| Wave | Result |
|---|---|
| One — comma-tool source/result refactor | **COMPLETE** (Package G, `2d1ffc6cf992`) |
| Two — table workspace | **COMPLETE** — #17, #52, #64 |
| Three — eight deferred features | **COMPLETE** — all eight: #63, #46, #61, #30, #58, #23, #55, #64 |
| Four — counters and cleanup | **COMPLETE** for the capability gap (counter worker); the rest superseded, see §5 |
| Five — JSON structured data | **COMPLETE** — json-lines, json-lines-delimited |
| Six — case converter quality | **COMPLETE** — 19/19 acceptance cases pass; no defect found, see §4 |
| Seven — demand-backed capabilities | **COMPLETE** — text workflow, print view |
| Eight — cumulative advanced integration | **COMPLETE** — 11 tools integrated one commit each |
| Nine — deep functional acceptance | **COMPLETE** — corpus now gates CI; three real defects fixed |
| Ten — UI and accessibility | **COMPLETE** — live-region separation, decode safety, ux polish |
| Eleven — AdSense quality | **COMPLETE** — route copy, worked examples, two topic guides |
| Twelve — disabled monetization | **REJECTED WITH EVIDENCE — held for owner authorization**, see §12 |

## 3. Defects found and fixed

All of these were latent in the shipped product, not introduced by the integration.

### 3.1 Shared CSV core

1. **A closing quote could be followed by anything.** `x,"bad"y` silently parsed as the single
   value `bady`. RFC 4180 §2.5 permits only a delimiter, a line break or end of data after a
   closing `DQUOTE`, so the field is malformed and absorbing it corrupts data. Now rejected with
   a row and column.
2. **An explicitly quoted empty field was dropped.** `""` parsed to *no rows at all*, and
   `""\n""` returned one record instead of two.
3. **A single-column empty record serialized as a blank line.** `[["Empty"],[""]]` became
   `Empty\r\n\r\n`; RFC 4180 does not define a blank line as a record, so any reader that skips
   blank lines lost it. Now written as `""`. Multi-column empty fields are unambiguous already
   and deliberately stay bare.
4. **Delimiter detection counted delimiters inside quoted fields.**
   `"Toronto, ON";"Montreal, QC"` was confidently detected as comma-delimited, splitting every
   value in half. Detection is now quote-aware.
5. **The spreadsheet-formula guard was under-inclusive.** `/^[\t\r]*[=+\-@]/` missed a leading
   space, a leading NUL and the fullwidth operators, all of which still reach the formula parser
   in Excel, Sheets and LibreOffice. Measured against a 14-case hazard/safe set: 4 missed, 0
   false positives. Now delegates to the shared, complete detector.

### 3.2 Found by the acceptance corpus

6. **`/text-cleaner/` stripped zero-width joiners.** The range `[​-‍﻿]` includes
   U+200C and U+200D, which are functional: they build emoji sequences and Indic conjuncts and
   control ligature breaking in Persian and Arabic. The family emoji came out as four separate
   people. Only U+200B and U+FEFF are removed now, matching the shared `cleanUnicodeWhitespace`,
   which had always been correct.
7. **`/remove-extra-spaces/` had a checkbox wired to nothing.** "Preserve line breaks" reached
   only the returned stats object; `cleanExtraSpaces` does not accept such an option, so
   unchecking it changed nothing. The same return hard-coded `collapsedRuns`, `removedZeroWidth`
   and `replacedTabs` to `0`, which is why the card's "removed invisible characters" message
   could never appear. Both are real now.
8. **`/text-to-comma-separated-list/` did not escape embedded quotes.**
   `value.replace(/"/g, '\"')` is a no-op inside single quotes, despite the comment claiming
   CSV-style escaping. With "Quote items" on, a value containing a quote produced output that
   cannot be parsed back: `"He said "x""` is rejected by our own parser as malformed, while the
   correct `"He said ""x"""` round-trips. Now doubled per RFC 4180 §2.7.

### 3.3 Elsewhere

9. **PDF export silently lost non-Latin text.** jsPDF's standard-14 fonts use WinAnsiEncoding.
   Measured against the jspdf 4.2.1 in this tree, CJK, Cyrillic and Arabic are dropped from the
   content stream **and no error is thrown**, so the existing `catch { window.print(); }` never
   fired. A visitor pasting Japanese and clicking Download PDF received a PDF with their text
   missing and no warning — on a site whose converters exist for exactly that text. Such text now
   goes to a local print view rendered by the browser with the device's fonts.
10. **Counter metrics blocked the main thread.** `getTextMetrics` runs `Intl.Segmenter` over the
    whole input: 70 ms at 100 KiB, 670 ms at 1 MiB, 2.7 s at 4 MiB, measured here. The card
    debounced but then computed synchronously, and it accepts up to 5 MB. Large inputs now go to
    a worker, with a live region explaining the wait and stale replies discarded.
11. **Local document import was unbounded and unvalidated.** No size cap at all, so a large PDF
    or a DOCX zip bomb could hang the tab; `mammoth.extractRawText` was called with no options,
    so `externalFileAccess` defaulted on; `readAsText` with no encoding check turned non-UTF-8
    input into silent mojibake; one generic message covered every failure. Replaced with the
    hardened path: magic-byte validation before any parser sees the data, 10 MiB document and
    2 MiB text caps, 16 MiB inflate and 2048-entry archive budgets, path-traversal rejection,
    `externalFileAccess: false`, neutralised embedded images, fatal UTF-8 decoding, cancellation.
12. **`fflate` was imported but never declared.** `batch-text/batch-zip.ts` resolved it only
    transitively through jspdf. Now a direct dependency; lockfile effect was 0 packages added or
    removed and one patch bump, 0.8.3 → 0.8.4, inside jspdf's own range.
13. **Mobile drawer search was substring-only.** It lowercased a joined haystack and asked for one
    substring, so "UTF-8 bytes" matched nothing on token order and accented input never matched an
    unaccented label. Now uses the same NFKD-normalising, ranked matcher as the tool finder.
14. **Copy announcements and tool status shared one live region**, so copying masked whatever the
    tool was reporting and a stale "copied" line could outlive its output. Two regions now, with
    an attempt counter so a slow clipboard promise cannot announce a copy of replaced output.

## 4. Tests corrected, and why that is not the same as relaxing them

Per the standing rule, the intended behaviour was determined from the relevant format standard or
from independent reasoning, not from what the code happened to do. Three test mechanisms were
corrected; **no expected value was weakened**, and the acceptance fixtures are byte-identical to
the staged originals.

| What changed | Why the test, not the code |
|---|---|
| `foundation.test.mjs` browser-capability guard | Asserted the literal strings `FileReader`, `pdfjs-dist`, `mammoth/mammoth.browser` appear *inside `CounterToolCard.tsx`*. The requirement — file handling stays in the browser — is right; the mechanism pinned those capabilities to being inlined in one component, so extracting them into modules broke the assertion without changing what it protects. Now asserts each capability against the module that owns it, plus reachability from the card and the specific hardening. Verified non-vacuous: removing `externalFileAccess`, the PDF magic-byte check, the hook wiring, or the `fflate` declaration each makes it fail. |
| `text-tools.static.test.mjs` debounce assertion | Asserted the literal `setTimeout(() => setMetrics`. The requirement — counting is deferred, not per-keystroke — still holds; the spelling broke on the worker refactor. Now asserts the deferral plus the off-thread guarantee and worker teardown. |
| Package D trailing-record invariant | Asserted the source text `if (field.length \|\| row.length)`. Strictly *widening* that same condition to also cover an explicitly quoted empty field broke the spelling check while the guarantee it stood for still held. Replaced with three behavioural checks that parse real input. Verified non-vacuous: reverting either fix makes them fail. |

A fourth case went the other way and is recorded as a **self-correction**: when first integrating
#30 I replaced its assertion that `Empty\r\n""\r\n` is the serialized form with a weaker
round-trip property, reasoning that both byte forms re-parse identically through our own parser.
The measurement was right and the conclusion was wrong — round-tripping through our own parser is
not the requirement, because CSV output exists to be read by other programs. The original
assertion was protecting real interoperability; it is restored and the serializer corrected to
satisfy it (§3.1 item 3).

A fifth: I briefly read the alternating-case emoji fixture as incomplete and edited it. That was
also wrong. The fixtures are a *sequence* — the browser driver applies each case's settings to a
page it does not reload, so a control set in one case is still set in the next. Read that way the
original expectation is correct and so is the engine. The fixture is restored and verified
byte-identical.

## 5. What was assessed and deliberately not taken

| Source | Decision |
|---|---|
| `atc-b07-tool-finder` full NavBar rewrite | **Rejected.** 233 lines against a 2026-10-14 base; would have discarded the portal-based desktop menu, the mobile drawer's focus management and `canonicalPath` routing, all of which landed later. The feature was wired in by hand instead. Its diff against `atc-f-final-acceptance` also *appeared* to delete the whole advertising subsystem, markdown-table and batch-text — a wrong-base artifact, since that branch forked before those existed. Against its own merge-base the real delta is five files touching no ad file. |
| `atc-m13-task-navigation` full delta | **Rejected.** Carries its own older copies of csv-json, compare-two-lists, text-diff, unicode-inspector and url-query, all already integrated from their dedicated branches; a wholesale apply silently regressed five working tools. Only the three genuinely new directory files were taken. |
| `atc-b03-table-workspace` card rewrite | **Rejected.** Would have reintroduced the imperative `convert()` and the Convert button that Package D had already replaced with derived state. |
| `atc-02-byte-counter`, `atc-04-line-break-remover`, `atc-06-list-csv-correctness`, `atc-08-file-safety` | **Superseded.** Their capabilities already exist, at or above the staged level; `atc-08-file-safety` produced an empty delta against the current tree. |
| `scripts/verify-workload-performance.mjs` | **Integrated but not wired into `validate`, and not executed.** It drives a real browser through operator-supplied `playwright-core`; wiring it in would break the Netlify build. No browser is available here. |
| `scripts/tool-acceptance/verify.mjs` | **Integrated, not executed.** Same reason. Its fixtures *are* exercised — see §6. |

## 6. Wave Nine, precisely

#c03 staged a 46-route, 135-case corpus whose expected values are authored independently of the
implementations, so a regression cannot update the code and the expectation through one path, plus
a Playwright driver that walks them at five viewport widths. That driver has never gated anything
and **has not been run here.**

A Node driver now runs the part that needs no DOM: **61 pure-transform cases across 23 routes, on
every `npm test`.** Routes whose behaviour genuinely needs a DOM are deliberately left to the
browser driver — `html-to-text` and `xml-to-text` parse markup, the counters only render numbers,
and the file and clipboard paths need real browser APIs. That is 74 cases still browser-only, and
the gap is stated rather than papered over.

Both gaps the corpus had itself recorded as deferred — `text-cleaner-joiners` and
`spaces-line-break-setting` — are now closed (§3.2 items 6 and 7), and a test asserts the
recorded-gap list has not changed so neither can be silently re-deferred.

Independent corroboration: the editorial copy taken in Wave Eleven, written before this work,
already *describes* the behaviour those fixes produce — "Joiners are preserved" for the text
cleaner, "Preserve line breaks controls whether newlines stay separate" for remove-extra-spaces.
The implementation had diverged from the documented intent. It no longer does.

## 7. Release train

Each commit on `release/INT` is independently revertible and was validated with the full suite and
the A–F invariant set before being committed. Suggested publication order, security first:

1. **Packages A–G** as already recorded in the validated inventory (A and B carry the dependency
   and header work; security order is by exposure, not by visibility).
2. **Shared CSV core corrections** — `36e0ffd95b33`. Touches every CSV-dependent route, so it
   should land before the tools that build on it.
3. **Document-import hardening** — `468a8629c61f`. Caps, magic bytes, `externalFileAccess: false`.
4. **The twelve new routes**, in integration order, each already `noindex` and out of the sitemap.
   They can ship dark and be promoted individually once reviewed.
5. **Wave Nine acceptance corpus plus its three fixes** — `a4f789bdf2e0`.
6. **Editorial and UI waves** — `9f50f7b9b884`, `899e1f747f76`, `d8381478f80f`.

## 8. Still open, and owner-dependent

- **Indexing promotion for the twelve new routes.** They are built, tested and dark. Nothing has
  been submitted for indexing.
- **The 47 of 48 sitemap 301s and the canonical/serving mismatch** remain as recorded in the
  earlier inventory; those are a deploy-time fix and nothing here changes them.
- **The browser acceptance drivers** (`verify.mjs`, `verify-workload-performance.mjs`,
  `verify-browser.mjs`) need an operator-supplied browser. 74 fixture cases and the whole
  workload benchmark are unverified in this environment.
- **Monetization** — §12.

## 9. Restrictions observed

No push to any application branch, no merge, no deploy, no preview, no hosted artifact, no paid
service, no backend, no DigitalOcean provisioning, no live advertisement, no CMP activation, no
analytics change, no indexing submission, no AdSense review request, no release automation
enabled. `AD-PLACEHOLDER-SAFETY.md` is byte-identical and no advertising source file was touched.

## 12. Monetization — REJECTED WITH EVIDENCE, held for owner authorization

The staged monetization subsystem (`atc-b01-ads`, `atc-b02-consent`, `atc-c01-regional-consent`,
`atc-f-gpp-contract`) was assessed and **not integrated**.

**What the tree actually has.** `AD-PLACEHOLDER-SAFETY.md` §4 asks that this be checked rather
than assumed, so it was. `app/client/components/advertising/` contains exactly one file,
`AdSlot.tsx`. It renders an inert `<aside>` with a text label to reserve space. There is no ad
script, no provider, no fill detection and no lifecycle; the build contains no `adsbygoogle`,
`googlesyndication` or `pagead` reference and no consent platform. **The owner's protected
invariant — once the first real ad renders, hide all placeholders for that page session — is
therefore not implemented, and is not currently needed, because no ad ever loads.** The moment
monetization is switched on, that invariant becomes required and is absent. This is the divergence
§4 asks to be flagged.

**What the staged subsystem would add, and whether it satisfies the directive.** It does appear to
implement the invariant as written: `createPlaceholderLatch()` is a one-way latch with no reset,
shared through `useSyncExternalStore`, so a single `confirmFill()` suppresses placeholders globally
for the page session and nothing can un-suppress them. It is conservative in other respects too —
`runtime.enabled && !runtime.emergencyStop`, an exact approved-origin check pinned to
`https://www.alltextconverters.com`, an allowed-path set, an explicit blocklist of the policy and
information pages, and only one eligible placement (`below-utility`).

**Why it was still not integrated.** §4 forbids introducing a new ad lifecycle as an incidental
change and requires explicit owner approval; §5 requires that approval *first*, with a concrete
explanation of how overlays are prevented, and states that no agent should claim policy safety
from a local PASS; §6 requires production-representative verification with genuine ad-network
rendering, across blocked scripts, delayed loads, unfilled slots, first fill, later fills,
navigation, resizing, desktop and mobile, plus actual DOM stacking and screenshot or video
evidence. None of that can be produced in this environment — there is no browser, no ad account
access and no deploy. Integrating the subsystem would mean introducing an ad lifecycle on the
strength of reading the code, which is precisely what the directive prohibits.

**Recommended next step for the owner.** Decide monetization separately from this release train.
If it is to proceed, it wants its own change, its own authorization, and the §6 acceptance run
against a real deploy with real creatives. Nothing in `release/INT` depends on it, and every route
added in this run is ad-free, so the train can publish without touching advertising at all.
