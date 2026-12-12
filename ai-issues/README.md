# AllTextConverters — AI issues and release planning

## Active handoff (updated December 12, 2026)
- **[Validated release inventory](VALIDATED_RELEASE_INVENTORY_2026-12-12.md)** — eight staged, locally validated candidates R01–R08 with exact SHAs, measured before/after evidence, the LV1 duplication and thinness measurements, disposition of all 69 open PRs, and the owner gates. Nothing pushed, nothing deployed, no hosted preview.
- **[Client-side architecture and hosting constraints](CLIENT_SIDE_ARCHITECTURE.md)** — binding browser-local processing and free-plan requirements.
- **[P0 AdSense low-value-content remediation](ADSENSE_LOW_VALUE_REMEDIATION_2026-12.md)** — confirmed rejection category; differentiated tool quality, live maintenance, legitimate demand and owner re-review gate. This is the first commercial priority.
- **[Remaining buildout and commercial readiness](REMAINING_BUILDOUT_2026-12.md)** — start here. Actual outstanding engineering, private analytics, AdSense diagnosis, quality acceptance, staged work reuse, research and owner gates.
- **[Rolling release plan](RELEASE_PLAN_2026-12.md)** — supersedes older provisional calendars; scope/dependencies, early quality fixes, separate indexing and advertising gates.
- **[Protected ad placeholder safety rule](AD-PLACEHOLDER-SAFETY.md)** — binding owner directive.
- [Issue #71](https://github.com/suhas-sunder/alltextconverters/issues/71) — work discussion; this folder is the technical execution source, not the issue or Drive summary.

**Canonical planning location: `main/ai-issues`.** Keep owner-authorized documentation-only updates here, use `[skip netlify] [skip ci]` on those commits, and verify that the published deploy remains unchanged. Do not include application files in documentation commits. Latest integration #69 and acceptance #70 are historical staged evidence, not authorization to merge. `main` is still the production application branch; its documentation-only head can be newer than the deployed application SHA. Work on isolated candidates; no production, new indexing, provider activation, spending or actual scheduling without explicit authority.

## Historical references (do not re-execute)
- [November release train](RELEASE_TRAIN_2026-11.md) and [initial schedule](RELEASE_SCHEDULE_POST_BUILD_2026-11.md) — older dates superseded.
- [November search baseline](SEARCH_BASELINE_2026-11-09.md), [Western-market SEO](WESTERN_SEO_AD_MONETIZATION_2026-11.md)
- [Full product target](COMPLETE_COMMERCIAL_BUILDOUT_2027.md), [extended implementation](CODEX_EXTENDED_IMPLEMENTATION_RUN.md), [Tranche C](CODEX_TRANCHE_C_COMMERCIAL_COMPLETION.md), [commercial hardening](CODEX_FINAL_COMMERCIAL_HARDENING_2026-11.md), [marathon implementation](CODEX_MULTI_HOUR_PRODUCT_EXPANSION_AND_POWEROFF.md) — prior build instructions; no repeat build or PC shutdown authorization.
- [Exact A/B/C/F patch inventory](https://github.com/suhas-sunder/alltextconverters/blob/537ef2bb9b9119f8d26887e5f259690354259ce0/ai-issues/FINAL_RELEASE_INVENTORY_2026-11.md), [M01–M16 runway](https://github.com/suhas-sunder/alltextconverters/blob/f9e08b1566dd54cc67bae28ac6abf7dbb82318ad/ai-issues/2027_RELEASE_RUNWAY.md), [final polish evidence](https://github.com/suhas-sunder/alltextconverters/blob/baff421495b280f8ba0c76708128cb018f285d60/docs/audits/final-polish/OWNER_REVIEW.md).
