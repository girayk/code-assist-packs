# astro pack (v7)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for the `astro` framework, pinned to **astro 7.5.2**
(upstream `withastro/astro` commit
`9cd6a6657b328cec4ad98020e2bcd73c34a869ce`).

Every deterministic rule cites a pinned `blob/<SHA>/...#Lx-Ly` source verified
against the upstream repository at that commit; every best practice cites
official Astro documentation. See [evidence.md](evidence.md) for the rule
ledger, the smoke-fixture table and the engine-gap list, and
[sdk-contracts.md](sdk-contracts.md) for the full engine-independent contract
inventory (80 rows).

## Deterministic rules (14: 0 blocking, 14 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| ASTRO-001 | manifest `engines.node` | no | Consumer Node range must overlap `>=22.23.4` (Astro 7 floor; documented as "Node.js v22.23.4 or higher"). |
| ASTRO-002 | call `defineCollection` from `astro:content` argument 0 | no | Needs a collection config object: the helper reads `config.type`, so a missing or non-object argument throws. |
| ASTRO-003 | call `getCollection` from `astro:content` argument 0 | no | Collection name must be a non-empty string; an unknown name only warns and resolves `undefined`. |
| ASTRO-004 | call `getEntry` from `astro:content` argument 1 | no | Positional entry identifier must be a non-empty string; the `{ collection, id }` object form is unaffected. |
| ASTRO-005 | call `getEntries` from `astro:content` argument 0 | no | Must be an array of lookups; the implementation calls `entries.map(...)`. |
| ASTRO-006 | call `reference` from `astro:content` argument 0 | no | Target collection name must be a non-empty string; the Zod transform reads `lookupMap[collection]`. |
| ASTRO-007 | call `defineConfig` from `astro/config` argument 0 | no | Must be a config object: `defineConfig(config)` only returns its argument. |
| ASTRO-008 | call `getViteConfig` from `astro/config` argument 0 | no | Must be a Vite config object: `inlineConfig.root` is dereferenced and the object is merged. |
| ASTRO-009 | call `defineMiddleware` from `astro:middleware` argument 0 | no | Must be a handler function: the helper returns its argument unchanged and Astro invokes it. |
| ASTRO-010 | call `sequence` from `astro:middleware` argument 0 | no | Handlers must be functions (missing argument is allowed: `sequence()` is a pass-through). |
| ASTRO-011 | call `getImage` from `astro:assets` argument 0 | no | Options must be one object; otherwise `ExpectedImageOptions` is thrown. |
| ASTRO-012 | call `getImage` from `astro:assets` option `src` | no | `src` must be present in the options object; the image service throws `ExpectedImage` without it. |
| ASTRO-013 | call `getImage` from `astro/assets` argument 1 | no | The image config object is required: it is forwarded to `validateOptions`, `getURL` and `getHTMLAttributes`. |
| ASTRO-014 | jsx `<Image />` from `astro:assets` prop `alt` | no | `alt` is required; the component throws `ImageMissingAlt`, including for decorative images (`alt=""`). |

All rules are advisory. ASTRO-001 only compares declared version ranges; for the
others, at the pinned commit no removed-symbol
`prohibit` is provable and no paired upstream rejection test exists for these
throws. `.astro` templates are not indexed by the engine, so ASTRO-014 only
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
- Astro 5-7 APIs that do not exist in the pinned tree (`astro:actions`,
  `astro/loaders`, `astro:config/*`, live collections, `render()` from
  `astro:content`) are documented as contracts in
  [sdk-contracts.md](sdk-contracts.md) and in the best practices, but carry no
  deterministic rule because there is no source line at the pinned commit to
  prove them.
- Engine-independent contract inventory: [sdk-contracts.md](sdk-contracts.md).
  Rule ledger, fixtures and engine gaps: [evidence.md](evidence.md).
