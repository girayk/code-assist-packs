# astro pack (v7)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for the `astro` framework, pinned to **astro 7.5.2**
(upstream `withastro/astro` commit
`e5cd3347b605d598d50995825f7eb149937fc3e8`).

Every deterministic rule cites a pinned `blob/<SHA>/...#Lx-Ly` source verified
against the upstream repository at that commit; every best practice cites
official Astro documentation. See [evidence.md](evidence.md) for the rule
ledger, the smoke-fixture table and the engine-gap list, and
[sdk-contracts.md](sdk-contracts.md) for the full engine-independent contract
inventory (80 rows).

## Deterministic rules (14: 10 blocking, 4 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| ASTRO-001 | manifest `engines.node` | no | Consumer Node range must overlap `>=22.23.4` (Astro 7 floor; documented as "Node.js v22.23.4 or higher"). |
| ASTRO-002 | call `defineCollection` from `astro:content` argument 0 | yes | Needs a collection config object: the helper reads `config.type`, so a missing, null or primitive argument throws. |
| ASTRO-003 | call `getCollection` from `astro:content` argument 0 | yes | A missing or null argument throws a TypeError; an unknown or empty name only warns and returns `[]`. |
| ASTRO-004 | call `getEntry` from `astro:content` argument 0 | yes | Needs a collection name or a `{ collection, id }` object; a missing or null argument throws a TypeError. |
| ASTRO-005 | call `getEntries` from `astro:content` argument 0 | yes | Must be an array of lookups; the implementation calls `entries.map(...)`. |
| ASTRO-006 | call `reference` from `astro:content` argument 0 | no | Target collection name must be a non-empty string; with another value entries still parse, but `getEntry()` on the reference finds nothing. |
| ASTRO-007 | call `defineConfig` from `astro/config` argument 0 | no | Should be a config object: other values are ignored and the build runs with default options. |
| ASTRO-008 | call `getViteConfig` from `astro/config` argument 0 | yes | Must not be missing or null: `userViteConfig.root` is read when Vite loads the config. |
| ASTRO-009 | call `defineMiddleware` from `astro:middleware` argument 0 | no | Should be a handler function: an empty value means that no middleware runs, another non-function fails when Astro invokes it. |
| ASTRO-010 | call `defineCollection` from `astro:content` option `type` | yes | `type: 'live'` throws `LiveContentConfigError`; use `defineLiveCollection()` in `src/live.config.ts`. |
| ASTRO-011 | call `getImage` from `astro:assets` argument 0 | yes | Options must be one object; otherwise `ExpectedImageOptions` is thrown (`ExpectedImage` for an array). |
| ASTRO-012 | call `getImage` from `astro:assets` option `src` | yes | `src` must be present in the options object; `getImage()` throws `ExpectedImage` without it. |
| ASTRO-013 | call `getImage` from `astro/assets` argument 1 | yes | The image config is required when the options set no `layout`: `imageConfig.layout` is read. |
| ASTRO-014 | jsx `<Image />` from `astro:assets` prop `alt` | yes | `alt` is required; the component throws `ImageMissingAlt`, including for decorative images (`alt=""`). |

Every blocking rule was run with the release and fails every time. ASTRO-001 only
compares declared version ranges; the code that ASTRO-006, ASTRO-007 and
ASTRO-009 report can still run, so they are advisory. `.astro` templates are not indexed by the engine, so ASTRO-014 only
inspects `<Image />` rendered from JSX/TSX files (see the engine-gap table).

## Best practices (40 across 8 topics)

`core` renders inline in `guides/astro.md`; the other topics render as
`guides/astro/<topic>.md` with a compact index in the main guide
(topic-split mode). Each entry gives concrete API names, defaults, code
patterns, a `checklist` and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 4 | `astro.config.mjs` + `defineConfig()` and project layout, server-only frontmatter and `Astro.props`, processed `<script>` vs `is:inline`, strict tsconfig + `astro check` + `App.Locals`. |
| islands-and-hydration | 5 | Zero-JS default, `client:load`/`idle`/`visible`/`media`/`only`, serializable island props, Nano Stores for shared island state, `server:defer` server islands with fallback slots. |
| content-collections | 5 | `src/content.config.ts` + `defineCollection({ loader, schema })`, Zod schemas and `reference()`, `getCollection`/`getEntry`/`getEntries` guards, `render(entry)` + `CollectionEntry`, `getStaticPaths()` vs on-demand lookups. |
| routing-and-endpoints | 4 | File-based routes with `[param]`/`[...rest]`, `getStaticPaths()` params, exported HTTP methods returning `Response` with `APIRoute`, `Astro.redirect()`/`Astro.rewrite()` and request-aware context APIs. |
| actions-and-middleware | 6 | `defineAction()` in `src/actions/index.ts`, `accept: 'form'` + `isInputError()`, authorization with `ActionError`, `Astro.callAction()`, `defineMiddleware` in `src/middleware.ts`, `sequence()` + typed per-request `locals`. |
| ssr-and-adapters | 4 | `output` defaults + `export const prerender`, adapter per runtime, `cookies`/`session` per-request state, `setAdapter()` and `supportedAstroFeatures`. |
| images-and-performance | 5 | `<Image />`/`<Picture />` with mandatory `alt`, `image.layout` responsive output, `priority` for LCP images, `image.domains`/`remotePatterns` + `getImage()`, keeping Astro image components out of framework islands and picking an image service. |
| v7-upgrades | 7 | Node 22.23.4 floor, removed experimental flags, Rust compiler strict HTML, `compressHTML: 'jsx'` spacing, Sätteri vs unified Markdown processor, reserved `src/fetch.ts`, removed `astro:transitions` internals and container-renderer entrypoints. |

## Scope boundaries

- Framework renderer rules belong to those packages: writing or typing React,
  Vue, Svelte, Preact or Solid components rendered as Astro islands is covered by
  the `react` / `react-dom` / `vue` / `svelte` packs, not here. This pack only
  covers Astro's own integration surface (`client:*` directives, serializable
  island props, `server:defer`).
- Official integration packages (`@astrojs/react`, `@astrojs/node`,
  `@astrojs/vercel`, `@astrojs/mdx`, …) are separate npm packages; their own
  options and hooks are not selectors here. Best-practice entries reference them
  only where Astro's own configuration is what selects them.
- Every selector is bound to an `astro` module specifier: `astro/config`,
  `astro:content`, `astro:middleware`, `astro:assets` and `astro/assets`.
- `astro:actions`, `astro/loaders`, `astro:config/*`, live collections and
  `render()` from `astro:content` are documented as contracts in
  [sdk-contracts.md](sdk-contracts.md) and in the best practices, but carry no
  deterministic rule.
- Engine-independent contract inventory: [sdk-contracts.md](sdk-contracts.md).
  Rule ledger, fixtures and engine gaps: [evidence.md](evidence.md).
