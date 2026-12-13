# Release handoff — 2026-12-13

Status: **LOCALLY VALIDATED AND BROWSER VALIDATED. NOT HOSTED-VALIDATED, NOT PUBLISHED, NOT LIVE.**
No application-branch push, no merge, no hosted build, no deployment, no ad activation, no CMP,
no indexing change.

Authoritative successor to
[FINAL_ACCEPTANCE_AND_RELEASE_FREEZE_2026-12-13.md](FINAL_ACCEPTANCE_AND_RELEASE_FREEZE_2026-12-13.md),
whose §7 release table **contained two ordering errors corrected here** (§3).
Read [AD-PLACEHOLDER-SAFETY.md](AD-PLACEHOLDER-SAFETY.md),
[ADSENSE-PRODUCTION-ONLY.md](ADSENSE-PRODUCTION-ONLY.md) and
[CLIENT_SIDE_ARCHITECTURE.md](CLIENT_SIDE_ARCHITECTURE.md) first; all three are unmodified.

## 1. Candidate SHAs — all verified to resolve

| Candidate | Full SHA | Base |
|---|---|---|
| Final integration | `ad4f24f913bf62a57ada78c2aa2410fe940fa35c` | Package G |
| Package H — critical data integrity | `5d5a0db4a8006794a4f9d43c7286ab5c5b6c8ce3` | `3062a6a` (A) |
| **Package J — font privacy (new)** | `2a6f90a22e9ed99e12747e727611e90ecd3265a8` | integration HEAD |
| **Cumulative A+H+B (new)** | `bf5cb5bfadd4eea94e09e03a7a2317ecb2d689bf` | Package H |

No SHA in this document was extrapolated; each was read from the repository and confirmed to
resolve to a commit with the intended tree.

## 2. Package J — font privacy and maintenance

Every one of the 63 pages requested `https://fonts.googleapis.com/css2` plus two preconnect
hints, sending each visitor's IP address and User-Agent to a third party on first paint — on a
site whose premise is that text never leaves the browser, and before any consent mechanism
exists.

**Licence confirmed before any bytes were shipped.** Inter is **SIL Open Font License 1.1** with
**no Reserved Font Name declared**, so the family name is used unmodified. OFL condition 1 (not
sold by itself) is satisfied; condition 2 is satisfied by serving the copyright notice and full
licence at `/fonts/inter/OFL.txt` as a stand-alone text file. Source:
`@fontsource-variable/inter` 5.3.2 (OFL-1.1), copied as **static assets — not added as a
production dependency**.

The same seven subsets and `unicode-range` splits Google served are kept (latin, latin-ext,
cyrillic, cyrillic-ext, greek, greek-ext, vietnamese), normal and italic, variable weight
100–900 with optical sizing, `font-display: swap`. A browser still downloads only the subset it
renders — typically latin alone, about 73 KB. 14 woff2 files, 732 KB on disk.

Dead Poppins removed from 30 components. Tailwind's `font-[Poppins]` emits `font-family: Poppins`
with no fallback, and Poppins was never loaded, so those headings had been rendering in the
browser's **default** font — a different face from the rest of the site.

### Verified in a real browser against the build it replaces

6 routes × 3 widths, 108 metric groups compared element by element:

| Check | Result |
|---|---|
| External hosts contacted | `fonts.googleapis.com` → **none** |
| Inter reported loaded | every route, every width |
| Glyph coverage | **identical** across Chinese, Japanese, Korean, Cyrillic, Arabic, Devanagari, Greek, Latin-ext, Vietnamese, emoji ZWJ |
| Computed-name-only differences | 6 of 8, with byte-identical geometry |
| Real layout change | **bounded and measured** — see below |
| Tests | 264 pass, 13 static-build, invariants A–F hold |

The one real change: at **exactly 320 px**, 6 of 63 routes gain one heading line because Inter is
marginally wider than Chromium's default — `/case-insensitive-sort/`, `/comma-to-json-array/`,
`/csv-to-list/`, `/list-to-csv/`, `/remove-duplicate-lines/`, `/remove-extra-spaces/`. **57
routes unchanged, and every route is identical at 360 px and above.** This is the price of those
headings using the site's own font instead of the browser default; it is reported rather than
hidden. No design change, no new font.

## 3. Release composition — CORRECTED against actual ancestry

The previous freeze table was wrong in two ways, both found by checking ancestry rather than
trusting the manifest:

1. **It scheduled the twelve new routes (`R-T1…T12`) *after* `R-K`.** In the real ancestry those
   routes are registered at commits **#1–#16 of 32**, long before `R-I`. Any publication of an
   `R-I` candidate necessarily carries all twelve. They cannot be deferred to the end without
   rebuilding the chain.
2. **It listed `R-I2` (`468a862`, commit #15) as succeeding `R-I1` (`6dd05e3`, commit #20).**
   The predecessor relationship was inverted; document-import hardening actually lands inside the
   dark-routes span.

Corrected, in ancestry order. **Indexable path count measured at every boundary: 48 at all of
them**, while the noindex list grows 3 → 15 as the routes land. Every release therefore adds
**0 new indexable URLs**.

| ID | Candidate | Predecessor | Scope | Routes added | New indexable |
|---|---|---|---|---|---|
| **R-A** | `3062a6a` | live deploy | Security dependencies | 0 | 0 |
| **R-H** | `5d5a0db4a800` | `3062a6a` | Critical data integrity, 11 fixes | 0 | 0 |
| **R-B** | `bf5cb5bfadd4` (A+H+B) | `5d5a0db4a800` | Canonical and routing repair | 0 | 0 |
| **R-C/D/E/F/G** | `ffcba03` `882171a` `907352f` `c09ec31` `2d1ffc6cf992` | prior | Editorial, tooling, comma-list, byte budget, source/result refactor | 0 | 0 |
| **R-T** | `4fd0653` (#16) | `2d1ffc6cf992` | **Twelve new routes, all dark** + #19 #45 #47 #48 #49 #50 #53 #54 #30 #57 #63 #46 #61 #23 #58 #55 | **12, all noindex** | **0** |
| **R-I1** | `36e0ffd` (#17) | `4fd0653` | Shared CSV core corrections | 0 | 0 |
| **R-I2** | `6dd05e3` (#20) | `36e0ffd` | Table workspace #17 / #52 / #64, clipboard #29 | 0 | 0 |
| **R-I3** | `c65abd4` (#21) | `6dd05e3` | Counter metrics worker | 0 | 0 |
| **R-I4** | `259c893` (#23) | `c65abd4` | JSON Lines and tabular export | 0 | 0 |
| **R-I5** | `a9bb44c` (#25) | `259c893` | Text workflow, non-Latin PDF remediation | 0 | 0 |
| **R-J1** | `a4f789b` (#27) | `a9bb44c` | Acceptance corpus in CI + its 3 fixes | 0 | 0 |
| **R-J2** | `d838147` (#31) | `a4f789b` | UI, accessibility, editorial quality | 0 | 0 |
| **R-K** | `ad4f24f913bf` (#32) | `d838147` | Browser acceptance wiring + its 6 fixes | 0 | 0 |
| **R-FONT** | `2a6f90a22e9e` | `ad4f24f913bf` | Package J, font privacy | 0 | 0 |

**A+H+B composition proven exactly.** The cumulative tree differs from the old `445363e` (A+B)
in precisely Package H's eight files and nothing else — no B work lost, nothing extra. All
eleven of H's fixes were re-proven behaviourally *after* B's 83-file delta landed on top. 51
tests pass (41 A baseline + 7 chained H corrections + 3 from B) plus 5 static-build checks.

*Method note worth keeping:* a first attempt piped `git apply` through `head`, and SIGPIPE killed
the apply partway while still looking successful. Read `git apply`'s exit status directly.

## 4. Publication schedule

Weekly windows. Critical fixes are not held behind feature work.

| Window | Release | Rationale |
|---|---|---|
| **On authorization** | **R-A** | Security dependencies |
| **On authorization, same window** | **R-H** | Eleven silent-corruption fixes. No route, canonical or redirect change, so it cannot disturb R-B. |
| **Week 1** | **R-B** (`bf5cb5bfadd4`) | Canonical and routing repair — the 47/48 sitemap 301s. **Requires hosted verification first** (§5). |
| Week 2 | R-C | Editorial quality |
| Week 3 | R-D | Tooling correctness |
| Week 4 | R-E/F | Comma-list family, byte budget |
| Week 5 | R-G | Source/result refactor |
| Week 6 | **R-FONT** | Font privacy — may be brought forward to any window; it depends only on the integration HEAD for its current form and is otherwise independent |
| Week 7 | R-T | Twelve routes, **dark** |
| Weeks 8–13 | R-I1 … R-I5, R-J1, R-J2 | One per week |
| Week 14 | R-K | Browser acceptance wiring |
| 2027 as justified | Indexing cohorts | One cohort per window, each separately authorized |

All twelve routes stay `noindex` and outside the sitemap until separately authorized. No release
automation was activated.

## 5. Hosted acceptance target

**First hosted routing-verification target: `bf5cb5bfadd4eea94e09e03a7a2317ecb2d689bf`
(cumulative A+H+B).** The previously named `445363e` does not contain Package H and is superseded.

Prepared, **not executed** — no preview was built and no application branch pushed:

```
node scripts/verify-browser.mjs --base https://<preview-host>/ --normalized-host \
  --expect-no-placeholders \
  --playwright /tmp/atc-qa/node_modules/playwright-core \
  --executable /run/current-system/sw/bin/chromium
```

Required hosted response contract: 48 direct HTTP 200 sitemap URLs; canonical equals serving URL;
single-hop alternate redirects; preserved legitimate aliases; real 404 responses; no accidental
`noindex` on an indexable production page. Local tests cannot establish any of this — Netlify's
pretty-URL and trailing-slash behaviour is host-side.

Free-plan caution: one preview per authorized window, not one per candidate. Build minutes and
bandwidth are limited, and the twelve dark routes add 12 documents to every build.

## 6. Backup and recovery

| | |
|---|---|
| Location | `/home/admin/personal-projects/atc-backup/` |
| Bundle | `alltextconverters-release-2026-12-13.bundle`, 8.0 MB, `--all` refs |
| SHA-256 | `503cc82560a894b247ca837503af4d4e4d44d4ae14f9003f078315f1395cde74` |
| Integrity | `sha256sum -c` **OK**; `git bundle verify` reports a **complete history** |
| Recovery | **Executed as a test**: clone → 44 branches → checkout `ad4f24f913bf` → `npm ci` → `npm run validate` = **264 passed, 0 failed** |
| Instructions | `/home/admin/personal-projects/atc-backup/RECOVERY.md` |

The bundle carries all 37 `release/*` branches and every worktree HEAD, so no historical branch
or candidate is lost. **No worktree or branch was deleted.** Dependencies are reproduced from the
committed `package-lock.json` (lockfileVersion 3) rather than archived as files.
`qa-harness/` carries the browser QA that git does not hold — `playwright-core` pinned at 1.66.0
the invariant suite, the 22-check gate, the fixture-integrity check and the font, privacy
and layout probes. `font-source/` records Package J's provenance and the OFL text.

Application-branch push commands are written out in `RECOVERY.md` for later authorization. **None
was executed.** Pushing an application branch to this repository may trigger a Netlify build;
confirm the branch is excluded from deploys first.

## 7. Monetization and indexing — unchanged

Monetization remains **DEFERRED — OWNER AUTHORIZATION REQUIRED**, not rejected. The site's
intended model is still ad-funded. The staged subsystem stays preserved on its branches. The
current `AdSlot` is an inert reserved-space placeholder and is **not** live advertising
infrastructure. Verified again on Package J's build: no `adsbygoogle`, `googlesyndication` or
`pagead` reference, no consent platform, and **0 blocked ad-endpoint attempts** across all
browser QA with a context-wide ad block installed before navigation per
`ADSENSE-PRODUCTION-ONLY.md`. Zero live verifications were performed, so the weekly cap does not
apply. The confirmed category remains **LOW VALUE CONTENT**; the pre-review checklist in the
freeze report §10 stands, with R-FONT a sensible addition before a CMP exists.

Indexing: the demand-ranked cohorts in the freeze report §8 stand unchanged. No URL was promoted
and no indexing request was submitted.

## 8. Remaining owner authorizations

1. Approve **R-A + R-H** for the first publication window.
2. Authorize **one hosted preview** of `bf5cb5bfadd4` to verify the routing contract — required
   before R-B publishes.
3. Authorize application-branch pushes if the candidates should live on the remote
   (`RECOVERY.md` has the exact commands).
4. Decide where **R-FONT** lands; it is independent and could accompany R-H.
5. Decide indexing cohort 1 after the routing repair is hosted-verified.
6. Decide when to request AdSense re-review.
7. Separately authorize the monetization phase, with its own AD-PLACEHOLDER-SAFETY §§4–6
   acceptance run.

No engineering blocker remains. Every item is a decision.
