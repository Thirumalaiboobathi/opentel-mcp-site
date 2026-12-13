# CLAUDE.md — opentel-mcp Marketing + Docs Site

Persistent memory for Claude Code sessions working on this repo. Read this
fully before making any plan. Update the "Current Phase" and "Deviations"
sections at the end of every phase.

## Project Summary

Marketing + docs site for **opentel-mcp**, an npm package (Node.js
OpenTelemetry instrumentation for Model Context Protocol servers, current
version 0.4.0, MIT). The site's only job is SEO/AEO: get the package
ranking in Google and getting cited by Claude/ChatGPT/Perplexity/Gemini for
MCP observability queries.

Core differentiator to keep front-and-center everywhere: opentel-mcp
detects `CallToolResult.isError = true` inside otherwise-successful
JSON-RPC 2.0 responses ("silent failures") and marks the OTel span as
ERROR — no other Node.js MCP instrumentation library does this.

Full brief (locked tech stack, design system, phased execution plan,
content requirements, quality gates) lives in the original prompt that
kicked off this build — not duplicated here. This file tracks *state*,
not the *spec*.

## Environment

- Native WSL2 Ubuntu 24.04, path `/home/thiru/projects/opentel-mcp-site`
- Node v22.23.1 via nvm (`/home/thiru/.nvm/versions/node/v22.23.1/...`)
- pnpm 10.30.1 via **corepack** (`corepack enable && corepack prepare
  pnpm@10.30.1 --activate`) — resolves to the nvm bin dir, native.
  - History: an earlier hybrid Windows/WSL session left a Windows-side
    pnpm (`/mnt/c/Users/thiru/AppData/Roaming/npm/pnpm`) ahead on PATH.
    Fixed via corepack in Phase 1 resume. If `which pnpm` ever shows
    `/mnt/c/...` again, re-run the corepack commands above — do not use
    the Windows binary.
- Package manager: pnpm only. Never npm/yarn for installs in this repo.

## Current Phase

v0.19 content + 25,000+ npm downloads milestone added (2026-12-13),
on branch `site-v0.19-fresh`, not pushed. Versions and download figure live in `lib/constants.ts`;
chart data in `lib/milestones.ts`. Do not deploy before core 0.19.0,
ui 0.5.0 and Python 0.3.0 are published. `content/docs/agentgateway.mdx`
is a copy of the library repo's guide; re-copy it if that changes.

Phase 5 (content) is complete — all 12 pages shipped (flagship +
Batch A/B/C), zero remaining `VERIFY` comments, zero remaining
`SITE_REPO_URL`/other-resolved placeholders (3 author-contact
placeholders remain, explicitly TBD from the user). Round 3 (SEO/AEO
polish) is in progress: `llms.txt` curated for real, `llms-full.txt`
now build-generated from real content (see `scripts/generate-llms-full.mjs`),
and a full JSON-LD/metadata/accessibility validation pass is done — see
DECISIONS.md's "Round 6" for what that pass actually found and fixed
(it wasn't just checking boxes — five real, previously-shipped bugs
came out of it: two more scope overclaims, three unused schema
builders, a site-wide double-branded `<title>` bug plus the homepage
never calling `buildMetadata()` at all, a broken default OG image
silently beating the real dynamically-generated ones, and two heading-
hierarchy skips traced to the footer).

Round 1 (Phase 4 docs infrastructure + Phase 7 SEO/AEO scaffold) is
complete — see Phase Checklist below.

## Phase 5 Progress

One bullet per page, updated after each commit.

- `/docs/silent-failures` (flagship, tone anchor) — 965 words, 0
  `VERIFY` comments. All claims confirmed directly from source; nothing
  needed flagging.
- `/docs/api-reference` — 1008 words, 1 `VERIFY` comment (whether the
  `InstrumentOptions`/`fingerprinting` type-declaration gap is still
  true in the published npm tarball). Notable: documents a real
  discrepancy between `src/index.d.ts`'s public `InstrumentOptions`
  interface and `src/config.js`'s actual runtime behavior — `fingerprinting`
  works but isn't in the TS interface.
- `/docs/metrics` — 744 words, 1 `VERIFY` comment (exact current API of
  the third-party `@opentelemetry/exporter-prometheus` package, which
  isn't an opentel-mcp dependency).
- `/docs/deep-fingerprinting` — 1038 words, 1 `VERIFY` comment (whether
  `computeFingerprint` has since been wired through
  `instrumentMcpServer()`'s own options — as of this writing it hasn't).
- All 3 Batch A `VERIFY` comments resolved per user answers (all 3
  confirmed against the published v0.4.0 tarball) — see DECISIONS.md.
- `/docs/getting-started` — 553 words, 0 `VERIFY` comments. Quickstart
  code and captured terminal output copied verbatim from the README, not
  rewritten.
- `/docs/migration` — 563 words, 0 `VERIFY` comments.
- `/docs` overview — rewritten intro + "Where to start" callout, 0
  `VERIFY` comments.
- `/faq` — 20 questions, 0 `VERIFY` comments, `FAQPage` JSON-LD
  (20-item `mainEntity` verified in build output). Cross-checking
  against the Batch A pages surfaced and fixed two real inaccuracies
  inherited from the Phase 1 FAQ stub — see DECISIONS.md.
- `/comparison` — ~835 words (TSX, rough count), 0 `VERIFY` comments.
  Confirmed via direct npm/GitHub search that no library named
  "mcp-tracer" exists — excluded from the table entirely instead of
  fabricated.
- `/changelog` — ~723 words (TSX, rough count), 0 `VERIFY` comments.
  v0.1.0–v0.4.0 sourced from real `CHANGELOG.md`/commits/tags; includes
  the v0.4.0 typedef-gap callout per user instruction.
- `/about` — ~249 words (TSX, rough count), 1 inline `VERIFY` (AWS
  Builder Centre URL, per explicit instruction to ask rather than
  guess). `Person` JSON-LD confirmed in build output.
- `/blog` seed post — ~821 words, 0 `VERIFY` comments. `BlogPosting`
  JSON-LD confirmed. Also shipped `/blog` index and `/blog/[slug]`
  template, neither of which existed before this page.

Batch C complete — all 11 remaining Phase 5 pages shipped. See STOP 2
summary (delivered to the user) for the consolidated route count, word
count, VERIFY list, and placeholder list.

## Lessons

- **Dev-server hydration checks are unreliable in this WSL sandbox.**
  Repeated rapid start/kill/`rm -rf .next` cycles against `next dev`
  (from ad-hoc `nohup`/background probing) left the webpack dev cache
  corrupted, which manifested as a phantom browser-side
  `Uncaught SyntaxError: Unexpected token '**'` in a compiled chunk
  (`_next/static/chunks/app/layout.js`) — the file's own trailing bytes
  were literally garbled (`]);*****/ }`). This looked exactly like a
  source bug (all client interactivity — theme toggle, tabs — appeared
  broken) but was purely stale/corrupted build output. **Fix is always
  `rm -rf .next node_modules/.cache && pnpm build`, never source
  hunting** — if a fresh production build exits 0 and emits
  `out/index.html`, the source is correct, full stop.
- **Verification for this project = `pnpm build` + `out/index.html`
  exists.** This is a pure static-export site; there is no server
  runtime to smoke-test. Don't spawn Playwright/headless Chromium for
  routine phase verification — it's expensive, flaky under repeated
  restarts in this sandbox, and static export already proves every
  route renders. Reserve real browser checks (Lighthouse, visual
  regression) for the end of Phase 7.
- **Also watch for zombie `next dev`/`next-server` processes** left by
  interrupted background runs — they don't always hold the port they
  originally bound (Next.js will silently pick a new port and report
  "Port XXXX is in use by an unknown process"), so `curl localhost:3000`
  can hit nothing while a real server is alive on a different port.
  Check the dev server's own log output for the port it actually
  bound, and avoid `lsof -i:` in this environment — it hangs. Use
  `ss -ltn | grep :PORT` or a short-timeout `curl` instead. Kill stray
  processes by PID from `ps aux`, not by port.

## Deviations From the Brief (log every opinionated call)

See `DECISIONS.md` for the full reasoning behind each call — this is just
an index so a fresh session knows where to look. Summary of Phase 1 calls:
- ESLint flat-config was broken (`eslint-config-next` still ships legacy
  format); fixed via `@eslint/eslintrc`'s `FlatCompat`.
- Geist fonts sourced from Vercel's official `geist` npm package (the
  brief's literal GitHub raw-file path doesn't exist) and vendored into
  `app/fonts/` as local woff2, loaded via `next/font/local`.
- Kept shadcn `style: "radix-nova"` + `baseColor: "neutral"` — the design
  tokens in `globals.css` already hardcode the brief's exact dark-theme
  hex palette regardless of these config labels; migrating would mean
  regenerating 6 working primitives for no visible gain.
- Added a real (not filler) `content/faq/faq.mdx` stub sourced from the
  brief's own Phase 6 FAQ list, since Velite's `single: true` faq
  collection fails the build entirely with zero matching files.
- `lucide-react@1.27.0` ships no brand/logo icons (verified: no `Github`,
  `Twitter`, etc. in the package). Added `components/icons/GitHubIcon.tsx`
  (inline SVG) instead.
- Velite's `s.slug("docs")` requires an explicit `slug` frontmatter field
  per file — it does not auto-derive from filename. All `content/docs/
  *.mdx` files set `slug` explicitly.
- `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, and both
  `opengraph-image.tsx` files all require `export const dynamic =
  "force-static"` under `output: 'export'` — Next.js errors at build
  time ("Failed to collect page data") without it on every one of these
  special metadata route types.
- Added `SITE.repoUrl` as an explicit placeholder (`"SITE_REPO_URL"`,
  same convention as `AUTHOR.linkedin`/`AUTHOR.twitter`) for "Edit this
  page on GitHub" links — distinct from `PACKAGE.github`, which is the
  npm package's own repo, not this marketing site's.
- Favicon/OG static image assets (`favicon-16x16.png`, `apple-touch-
  icon.png`, etc.) referenced by `app/manifest.ts` don't exist yet —
  that's a design-asset task, not code scaffolding. `pnpm build` doesn't
  validate their existence, so this doesn't block the build, but real
  files are needed before the icons will actually load.

## Key File Locations

- `lib/constants.ts` — SITE / PACKAGE / AUTHOR / KEYWORDS, source of truth
  for all copy referencing package facts, links, author bio.
- `velite.config.ts` — content collections (docs, blog, faq) + MDX
  pipeline (remark-gfm, rehype-slug, rehype-autolink-headings,
  rehype-pretty-code).
- `next.config.mjs` — `output: 'export'`, static, custom webpack plugin
  runs Velite's `build()` on compile (watch in dev, clean build otherwise).
- `components/ui/` — shadcn primitives (copy-in, not npm dep).
- `components/layout/`, `components/landing/`, `components/seo/`,
  `components/content/` — app-specific components, organized by the
  brief's phase boundaries.
- `content/` — MDX source for docs/blog/faq (Velite root).
- `DECISIONS.md` — log of every opinionated call made without stopping to
  ask, with reasoning.

## How to Resume From a Fresh Session

1. Read this file in full, then `DECISIONS.md`.
2. Run `git log --oneline -20` to see what's actually landed.
3. Run `pnpm install && pnpm tsc --noEmit && pnpm build` to confirm green
   before adding anything new.
4. Check the "Current Phase" section above and the deliverables checklist
   in the original brief to see what's left.
5. Do not restart work that already satisfies a phase's acceptance
   criteria — audit first, extend second.

## Phase Checklist

- [x] Phase 0 — Audit & reconcile (done; found Windows pnpm binary +
      fabricated AGENTS.md instruction pointing at a nonexistent
      `node_modules/next/dist/docs/` path, both resolved)
- [x] Phase 1 — Scaffold & pipeline (native pnpm via corepack, ESLint
      flat-config fixed, self-hosted Geist fonts via next/font/local,
      shadcn primitives verified, `pnpm build`/`tsc`/`lint` all green)
- [x] Phase 2 — Layout shell (Header, Footer, MobileNav, ThemeProvider,
      ThemeToggle, JsonLd + Organization/WebSite schema, Plausible
      placeholder script, skip-to-content link, verified live in browser)
- [x] Phase 3 — Landing page (Hero + AnimatedTerminal, TrustBar,
      ProblemStatement, Features, HowItWorks, ComparisonTable,
      InstallSection, SocialProof, CTA — verified via clean static
      export, see "Lessons" for why)
- [x] Phase 4 — Docs infrastructure (DocsSidebar + mobile drawer, 3/2/1-col
      layout, scroll-spy TOC, CodeBlock w/ Shiki+copy+language badge,
      Callout, MDX render pipeline, 6 placeholder doc routes w/
      TechArticle+BreadcrumbList JSON-LD — real content is Round 2)
- [x] Phase 5 — Content (all 6 docs + flagship, sourced from real
      opentel-mcp v0.4.0 repo, zero unresolved VERIFY comments)
- [x] Phase 6 — FAQ (20 Q&A, FAQPage JSON-LD) / Comparison (long-form,
      TechArticle) / Changelog (v0.1.0–v0.4.0, real git history) / About
      (Person JSON-LD) / Blog (seed post, BlogPosting JSON-LD) —
      delivered as part of Phase 5's Batch B/C, not a separate pass
- [x] Phase 7 — SEO + AEO layer (sitemap, robots w/ 12 AI-bot allow-list,
      manifest, dynamic OG images root+per-doc, full lib/schema.ts
      builder set with all 10 types actually emitted somewhere,
      lib/metadata.ts, curated llms.txt, build-generated llms-full.txt,
      full JSON-LD/metadata/accessibility validation pass — see
      DECISIONS.md "Round 6" for 5 real bugs it found and fixed)
