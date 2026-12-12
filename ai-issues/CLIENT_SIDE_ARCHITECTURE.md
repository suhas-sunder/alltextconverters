# Client-side architecture and hosting constraints
**Binding owner requirement. Recorded 2026-12-12.**

Every conversion this site performs runs in the visitor's browser. The site is a statically
hosted frontend on the **free Netlify plan**. These are product and cost requirements, not
implementation preferences, and they constrain what any future change may introduce.

## Verified current state

| Property | Value | Where it is set |
|---|---|---|
| Rendering | Build-time prerender only; no runtime SSR | `react-router.config.ts`: `ssr: false`, `prerender: true` |
| Deploy output | `build/client`, static files | `netlify.toml` `[build] publish` |
| Documents emitted | 51 `index.html` (48 indexable + 3 noindex policy) + `404.html` | `npm run build` |
| Server code | none | No Functions, no Edge Functions, no server bundle; asserted by `tests/static-build.test.mjs` |
| Loaders / actions | none | No `loader`, `action` or `redirect()` anywhere in `app/` |
| Network calls from converters | none | `tests/text-tools.static.test.mjs` forbids `fetch(` in tool sources |
| Document engines | `pdfjs-dist`, `mammoth`, `jspdf`, `html2canvas` | Dynamically imported, never in a route's initial document |

## Not permitted without a separate owner-approved proposal

Netlify Functions or Edge Functions · runtime server-side rendering · server-side document
processing · remote conversion APIs · paid third-party processing · cloud storage of user
documents · databases or user accounts · analytics or telemetry beyond what is already
approved · anything that creates a recurring cost.

Build-time prerendering and the owner's private offline analytics archive are permitted and
already in use.

## Required techniques when work gets heavy

Web Workers · browser-native APIs · WebAssembly only where justified · chunked processing ·
streaming · lazy-loaded engines · bounded memory · cancellable long tasks · efficient parsers ·
safe clipboard handling · browser-native downloads · clear and honest file-size limits.

**Never silently truncate.** If a limit is reached, say so in the interface. Where a preview is
bounded, the copy and download paths must still carry the complete result, and the caption must
say so — `tests/text-tools.static.test.mjs` now enforces that wording for the CSV pair.

**Never transmit** user text, filenames, clipboard contents, document contents or generated
output anywhere.

## Performance posture

Heavy engines stay out of the initial document. Verified on the current candidate: no route's
initial HTML references the pdf, pdf.worker, mammoth or jspdf chunks. Initial per-route payload
is roughly 547–573 KB after R05 removed a 1024×1024 logo that was being served for a 36×36 CSS
pixel slot, down from 983–1,009 KB.

A previously rejected direction stays rejected: very large native `textarea` rendering is itself
expensive, and no editor re-architecture should be reopened without new measured evidence of a
real improvement. Optimise for ordinary inputs first; do not trade everyday responsiveness for
rare very large workloads.

## If a backend ever becomes genuinely necessary

DigitalOcean is the preferred environment **if** a backend is ever justified. This records a
preference only. It is not authorisation to provision anything, move processing off the browser,
or incur cost. A proposal must first cover: why browser-local processing is insufficient;
alternatives investigated; actual commercial value; resource requirements; expected operating
cost; privacy implications; security and abuse controls; deployment architecture; and ongoing
maintenance.

**Do not introduce backend processing to pursue AdSense approval.** A browser-local utility can
carry substantial unique value, and the confirmed low-value-content finding is being addressed
through tool quality, correctness and editorial work — see
[ADSENSE_LOW_VALUE_REMEDIATION_2026-12.md](ADSENSE_LOW_VALUE_REMEDIATION_2026-12.md).

## Free-plan discipline

A push to a branch Netlify watches can trigger a build. Documentation-only commits to `main`
therefore carry `[skip netlify] [skip ci]`, and the diff must be verified as documentation only
before pushing. Local verification comes first: clean `npm ci`, typecheck, behaviour tests,
static-output tests, production-mode build, and local routing checks. Hosted previews are
requested deliberately and sparingly, because build minutes are finite. A local emulation of the
host's routing rules is a useful harness but is **not** equivalent to hosted verification, and
the two are reported separately.
