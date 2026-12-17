# AllTextConverters build-time release plan

**18 documented development boundaries; 0 remotely staged/ready from the December bank.** Finish these before new roadmap work. The [corrected December handoff](RELEASE_HANDOFF_2026-12-13.md) controls: R-A, R-H, R-B, R-C/D/E/F/G, R-T (12 noindex tools), R-I1–I5, R-J1–J2, R-K and R-FONT. Do not count earlier overlapping inventory twice. R-C onward still needs scoped reconciliation after A/H/B changes.

| Priority | Exact source | Predecessor | Evidence and work remaining |
|---|---|---|---|
| R-A dependency security | `3062a6a` (resolve full SHA from verified bundle) | current published app base, preserve main docs | 41 tests + 5 static historically; verify exact scoped transfer. |
| R-H data integrity | `5d5a0db4a8006794a4f9d43c7286ab5c5b6c8ce3` | R-A | 11 silent-corruption fixes independently exercised; verify exact scoped transfer. |
| R-B slash and canonical repair | `bf5cb5bfadd4eea94e09e03a7a2317ecb2d689bf` | R-H | 51 tests + 5 static with H retained; verify production Netlify routing during development. |

Netlify production `6ad02cf1071723e19c0b2ecd` remains ready at `7189874058e86e26e8ea52d031d990f7687e517a`; main ahead only in documentation. #65 and #69 are mixed historical evidence; their old preview records now return 404. Do not merge or reconstruct a release from either aggregate.

## Recover and verify in development

Connect the original authorized NixOS workspace or transfer the verified `alltextconverters-release-2026-12-13.bundle` and its QA harness from the handoff. Exact bundle SHA-256: `503cc82560a894b247ca837503af4d4e4d44d4ae14f9003f078315f1395cde74`. Validate the checksum, run `git bundle verify` in a repository, clone into an isolated workspace, and use `git rev-parse` and `git show --stat` to inspect the exact accepted heads. GitHub returns 422 for all three heads, and the connected cloud workspace and available Library have no exact copy. Reconcile only one validated delta at a time against real main or the accepted predecessor, verify exact scope with Node 22 production-mode build/static checks and ad-blocked browser cases, preserve 48 indexable sitemap entries, and keep ads/CMP/analytics and indexing unchanged.

The build agent resolves scope, ancestor and authority before staging and records exact candidate, predecessor, evidence and rollback. Use equivalent exact-candidate evidence where available; not every release needs a hosted preview. A routing candidate must actually demonstrate the host behavior it changes. Only then push a dedicated accepted release branch without triggering unapproved hosting activity. Release day is only the normal non-force exact push to main, never a first build or verification. Keep unresolved work in development; ship independently ready work separately. No dates, timers, deploys or main push authorized here.

## Resume checkpoint: exact-source recovery

The connected cloud workspace still contains neither the December bundle nor its QA harness; the original NixOS computer was not listed. The isolated A and its two earlier local security pins (181bbc9 and 9cc79aa) do not resolve on GitHub. The original #42, #7 and #3 source heads do resolve, but the verified December inventory documents additional dependency, data-integrity and routing changes outside those refs. #42 alone does not reproduce the final dependency set; #7/#3 alone do not contain Package H or the documented additional slash-alias repair. Do not stage a guessed equivalent, regenerate the dependency lock as a substitute for the tested one, or derive a candidate from #69. Resume at R-A when the original authorized checkout is accessible or the exact bundle and QA harness are available. Then transfer and test R-H and R-B as separate scopes. No app release refs were written at this checkpoint.
