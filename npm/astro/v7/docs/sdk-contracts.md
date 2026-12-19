# astro v7 — SDK & API contract inventory (engine-independent)

Pinned: **astro 7.5.2** (published 2026-12-15), upstream `withastro/astro` @
`9cd6a6657b328cec4ad98020e2bcd73c34a869ce`.

This is a complete, engine-independent inventory of published API contracts,
runtime throws, error pages, removed APIs and breaking behaviour changes for the
Astro 7 line. It is written for the engine team to implement checks in parallel and
for AI agents to avoid real bugs. **No contract here was dropped or censored because
of what the current AST engine supports.**

## Provenance note (read before citing a row)

Every `blob/<sha>/...` link below points at a file that exists in the pinned tree
for this release, with an anchor inside the real line count. Two facts about that
tree matter when reading the rows:

- The tree at this SHA carries `packages/astro/package.json` with
  `"version": "3.2.4"` and `engines.node: ">=18.14.1"`, while the published
  7.5.2 manifest declares `engines.node: ">=22.23.4"`. Engine-floor rows are
  therefore cited from the documentation, not from the tree.
- The tree predates several Astro 5-7 entry points (`astro:actions`, `astro/loaders`,
  `render()` from `astro:content`, `astro:config/*`). Rows for those contracts are
  marked **docs-only** and cite the documentation page instead of a source line.

Severity legend: **throw** = runtime exception; **compile** = rejected at build;
**removed** = symbol no longer exported or no longer read; **deprecated** = still
works but documented as legacy; **behavior** = silent behaviour change; **API** =
documented contract not enforced at runtime; **manifest** = package-manifest rule.

Mapping: rows covered by a deterministic rule name it (`ASTRO-00x`); the rest are
candidates with the engine gap recorded in [evidence.md](evidence.md).

## A. Configuration, CLI and project entry points

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 1 | `engines.node` floor for astro 7.5.2 | `running astro 7 on Node 20` | manifest: `>=22.23.4`, odd-numbered releases unsupported (ASTRO-001) | https://docs.astro.build/en/install-and-setup/ |
| 2 | `defineConfig(config)` only returns its argument | `export default defineConfig({ ... }) in astro.config.mjs` | API: the config object is what Astro reads; a missing or non-object argument leaves nothing to read (ASTRO-007, advisory) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/config/index.ts#L5-L7 |
| 3 | `getViteConfig(inlineConfig)` closes over its Vite config | `export default getViteConfig({ resolve: { alias } }) in vitest.config.ts` | throw: `inlineConfig.root` is dereferenced while settings are created and the object is merged into the resolved Vite config (ASTRO-008, advisory) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/config/index.ts#L9-L11 · https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/config/index.ts#L36-L39 |
| 4 | `sharpImageService()` and `passthroughImageService()` factories | `image: { service: passthroughImageService() }` | API: return `{ entrypoint, config }` image-service descriptors from astro/config | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/config.mjs#L3-L22 |
| 5 | `squooshImageService()` | `import { squooshImageService } from 'astro/config'` | removed (docs-only): the pinned tree still exports it, but the v7 `astro/config` export list no longer includes it | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/config.mjs#L10-L15 · https://docs.astro.build/en/reference/modules/astro-config/ |
| 6 | v7 `astro/config` surface | `import { envField, fontProviders, logHandlers, memoryCache, mergeConfig, sessionDrivers, validateConfig } from 'astro/config'` | docs-only: exports added across v5-v7 that do not exist in the pinned tree | https://docs.astro.build/en/reference/modules/astro-config/ |
| 7 | `astro:config/client` and `astro:config/server` virtual modules | `import { envField } from 'astro/config' schema used at build time` | docs-only: build-time config modules exposed to integrations | https://docs.astro.build/en/reference/modules/astro-config/ |
| 8 | Type checking and tsconfig templates | `astro check, extends: "astro/tsconfigs/strict", .astro/types.d.ts` | API: `astro dev` performs no type checking; `astro check` covers `.astro` and `.ts` files | https://docs.astro.build/en/guides/typescript/ · https://docs.astro.build/en/reference/cli-reference/ |

## B. Content collections (`astro:content`, `astro/loaders`)

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 9 | `defineCollection(config)` reads `config.type` | `defineCollection({ loader, schema }) in src/content.config.ts` | throw: dereferences the argument on its first statement, so a missing or non-object argument throws a TypeError during content config evaluation (ASTRO-002, advisory) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/content-module.template.mjs#L56-L59 |
| 10 | `astro:content` module identity and `z` re-export | `import { z } from 'astro:content' (legacy) vs astro/zod` | API: the virtual module id is `astro:content` and it re-exports `z` from `astro/zod` | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/content/consts.ts#L1-L6 · https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/content-module.template.mjs#L12-L12 |
| 11 | `getCollection(collection, filter?)` | `await getCollection('blog', ({ data }) => data.draft !== true)` | behavior: the name is looked up in the content/data maps; an unknown or empty name logs a warning and resolves to `undefined` (ASTRO-003, advisory) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/content/runtime.ts#L51-L62 |
| 12 | `getEntry(collection, id)` needs the positional identifier | `await getEntry('blog', 'post-1')` | throw: `getEntry() requires an entry identifier as the second argument.` when the first argument is a string and the second is falsy (ASTRO-004, advisory) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/content/runtime.ts#L189-L195 |
| 13 | `getEntry({ collection, id })` lookup-object form | `await getEntry(post.data.author)` | API: a single object with `collection` plus `id` or `slug` is accepted; the object form passes no second positional argument | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/content/runtime.ts#L197-L204 · https://docs.astro.build/en/reference/modules/astro-content/ |
| 14 | `getEntries(entries)` maps its first argument | `await getEntries(post.data.relatedPosts)` | throw: `entries.map(...)` — a non-array argument fails on the map call (ASTRO-005, advisory) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/content/runtime.ts#L237-L243 |
| 15 | `reference(collection)` schema transform | `author: reference('authors'), related: z.array(reference('blog'))` | behavior: builds a Zod transform that reads `lookupMap[collection]`; an unknown name reports an invalid-reference Zod issue (ASTRO-006, advisory) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/content/runtime.ts#L345-L355 |
| 16 | `getEntryBySlug(collection, slug)` | `await getEntryBySlug('blog', 'post-1')` | deprecated/removed (docs-only): still exported by the pinned tree, absent from the v7 `astro:content` export list and replaced by its deprecation error page | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/content/runtime.ts#L111-L139 · https://docs.astro.build/en/reference/errors/get-entry-deprecation-error/ |
| 17 | `render(entry)` returns `{ Content, headings, remarkPluginFrontmatter }` | `const { Content, headings } = await render(entry)` | API (docs-only, added in astro@5.0.0): the pinned tree renders through `entry.render()` instead | https://docs.astro.build/en/reference/modules/astro-content/ · https://docs.astro.build/en/guides/content-collections/ · https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/content/runtime.ts#L63-L76 |
| 18 | Live collections (`defineLiveCollection`, `getLiveCollection`, `getLiveEntry`) | `const { entries } = await getLiveCollection('products')` | API (docs-only, added in astro@6.0.0): request-time collections with `loader` and optional `schema` | https://docs.astro.build/en/reference/modules/astro-content/ · https://docs.astro.build/en/guides/content-collections/ |
| 19 | `astro/loaders` `glob()` and `file()` | `loader: glob({ base: './src/data/blog', pattern: '**/*.{md,mdx}' })` | docs-only: no `astro/loaders` entrypoint exists in the pinned tree | https://docs.astro.build/en/reference/content-loader-reference/ · https://docs.astro.build/en/guides/content-collections/ |
| 20 | `CollectionDoesNotExistError` | `querying a collection that is not defined` | behavior change: the pinned tree marks the error `@deprecated` ("Collections that do not exist no longer result in an error. A warning is given instead.") while v7 documents it as a thrown error page | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L1160-L1171 · https://docs.astro.build/en/reference/errors/collection-does-not-exist-error/ |
| 21 | `UnknownContentCollectionError` | `content collection runtime failure (render, getEntry identifier)` | throw: base error reused by content runtime failures, including the missing-identifier throw of `getEntry()` | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L1095-L1098 |

## C. Server actions (`astro:actions`)

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 22 | `defineAction({ accept, input, handler })` | `likePost: defineAction({ input: z.object({ postId: z.string() }), handler })` | API (docs-only, added in astro@4.15.0): no `astro:actions` entrypoint exists in the pinned tree | https://docs.astro.build/en/reference/modules/astro-actions/ · https://docs.astro.build/en/guides/actions/ |
| 23 | `accept` property | `defineAction({ accept: 'form', input, handler })` | behavior (docs-only): JSON is the default; `'form'` enables `FormData` payloads | https://docs.astro.build/en/reference/modules/astro-actions/ · https://docs.astro.build/en/guides/actions/ |
| 24 | `ActionError` and `ActionErrorCode` | `throw new ActionError({ code: 'UNAUTHORIZED' })` | API (docs-only): handlers throw ActionError to return a structured failure with a code | https://docs.astro.build/en/reference/modules/astro-actions/ · https://docs.astro.build/en/guides/actions/ |
| 25 | `isInputError()` and `isActionError()` | `if (isInputError(error)) error.fields.email` | API (docs-only): narrows the `{ data, error }` result of an action call | https://docs.astro.build/en/reference/modules/astro-actions/ · https://docs.astro.build/en/guides/actions/ |
| 26 | Actions are public endpoints at `/_actions/<name>` | `POST /_actions/blog.like from outside the UI` | behavior (docs-only): every action is reachable by name, so handlers must authorize | https://docs.astro.build/en/guides/actions/ |
| 27 | `getActionContext(context)` in middleware | `const { action } = getActionContext(context); if (action?.calledFrom === 'rpc') ...` | API (docs-only, added in astro@5.0.0): exposes the inbound action name and whether it was called from an RPC function or a form | https://docs.astro.build/en/reference/modules/astro-actions/ · https://docs.astro.build/en/guides/actions/ |
| 28 | `Astro.callAction(action, input)` / `context.callAction` | `const { data, error } = await Astro.callAction(actions.findProduct, { query })` | API (docs-only): calls an action from server code with the same result shape as the client | https://docs.astro.build/en/guides/actions/ · https://docs.astro.build/en/reference/api-reference/ |
| 29 | `Astro.getActionResult(action)` | `const result = Astro.getActionResult(actions.newsletter)` | API (docs-only): reads the result of a form action POST on the rendered page | https://docs.astro.build/en/guides/actions/ |
| 30 | Action error pages | `actions used without an adapter, invalid action query string, malformed action data` | throw (docs-only): `actions-without-server-output`, `action-query-string-invalid`, `actions-returned-invalid-data`, `actions-cant-be-loaded`, `action-not-found`, `action-called-from-server` each have a reference page | https://docs.astro.build/en/reference/errors/actions-without-server-output-error/ · https://docs.astro.build/en/reference/errors/actions-returned-invalid-data-error/ · https://docs.astro.build/en/reference/errors/action-called-from-server-error/ · https://docs.astro.build/en/reference/errors/action-not-found-error/ |

## D. Middleware (`astro:middleware`, `astro/middleware`)

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 31 | `defineMiddleware(fn)` returns the handler unchanged | `export const onRequest = defineMiddleware((context, next) => next())` | API: type-only wrapper; a non-function argument is stored as the handler and fails when invoked (ASTRO-009, advisory) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/middleware/index.ts#L5-L7 |
| 32 | `sequence(...handlers)` chains handlers | `export const onRequest = sequence(timing, auth)` | throw: stores its variadic arguments and calls `handlers[i](context, next)`; an empty call returns a pass-through handler (ASTRO-010, advisory) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/middleware/sequence.ts#L9-L32 |
| 33 | `createContext({ request, params })` | `building an APIContext for integration-level rendering` | API: exported from `astro/middleware` for integrations | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/middleware/index.ts#L26-L33 · https://docs.astro.build/en/reference/modules/astro-middleware/ |
| 34 | `trySerializeLocals(value)` | `trySerializeLocals({ user: new Map() })` | throw: `The passed value can't be serialized.` for functions, class instances, Map, Set or Date inside locals | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/middleware/index.ts#L98-L104 |
| 35 | `astro/middleware` export list | `import { createContext, defineMiddleware, sequence, trySerializeLocals } from 'astro/middleware'` | API: the same four helpers are the documented integration-facing exports | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/middleware/index.ts#L107-L107 · https://docs.astro.build/en/reference/modules/astro-middleware/ |
| 36 | `MiddlewareNoDataOrNextCalled` | `a middleware that returns neither next() nor a Response` | throw: `Middleware handler did not return a response or call next()` | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L703-L707 |
| 37 | `MiddlewareNotAResponse` | `a middleware that returns a non-Response value` | throw: middleware must return a Response (or the result of `next()`) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L722-L726 |
| 38 | `src/middleware.ts` must export named `onRequest` | `export function onRequest(context, next) { ... }` | API: a default export is not picked up; wrap in `defineMiddleware` for typing | https://docs.astro.build/en/guides/middleware/ · https://docs.astro.build/en/reference/modules/astro-middleware/ |
| 39 | `LocalsNotAnObject` and locals reassignment | `context.locals = someNonObject, or page code writing to Astro.locals` | throw: locals must stay a plain object and is read-only outside middleware | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L743-L749 · https://docs.astro.build/en/reference/errors/locals-reassigned/ |

## E. Images and assets (`astro:assets`, `astro/assets`)

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 40 | `getImage(options)` throws `ExpectedImageOptions` | `await getImage('hero.png'), await getImage()` | throw: `Expected getImage() parameter to be an object.` (ASTRO-011, advisory) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/internal.ts#L70-L79 |
| 41 | `options.src` is required | `await getImage({ format: 'avif' })` | throw: `ExpectedImage` when `src` is missing or neither an imported image nor a string path (ASTRO-012, advisory) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/services/service.ts#L124-L135 |
| 42 | Local images must be imported, not path strings | `<Image src="../assets/hero.png" /> or an /@fs/ path` | throw: `LocalImageUsedWrongly` for `/@fs/` paths and relative paths that are not remote and do not start with `/` | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/services/service.ts#L137-L147 |
| 43 | Remote images need both dimensions | `<Image src={remoteUrl} /> with no width, height or inferSize` | throw: `MissingImageDimension` unless `width` and `height` are supplied or `inferSize` is set | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/services/service.ts#L149-L164 |
| 44 | Unsupported source formats | `an imported image whose format is not in the supported list` | throw: `UnsupportedImageFormat`; SVG inputs are forced to `format: 'svg'` | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/services/service.ts#L166-L181 |
| 45 | `getImage(options, imageConfig)` from `astro/assets` | `import { getImage } from 'astro/assets'; await getImage({ src }, imageConfig)` | throw: the second argument is forwarded to `validateOptions`, `getURL` and `getHTMLAttributes`; the base service destructures it, so it is required (ASTRO-013, advisory) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/internal.ts#L70-L73 · https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/internal.ts#L91-L96 |
| 46 | `<Image />` requires `alt` | `<Image src={hero} />` | throw: `ImageMissingAlt` — `The alt property is required.` (ASTRO-014, advisory) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/components/Image.astro#L12-L14 |
| 47 | `getConfiguredImageService()` fails on a broken service entrypoint | `image.service.entrypoint pointing at a module without a default service` | throw: `InvalidImageService` when the virtual image-service module cannot be imported | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/internal.ts#L51-L60 |
| 48 | `isRemoteAllowed(src, { domains, remotePatterns })` | `isRemoteAllowed(url, { domains: ['cdn.example.com'] })` | behavior: remote URLs are only transformed when matched by `domains` or `remotePatterns`; otherwise the original URL is returned | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/internal.ts#L35-L49 · https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/services/service.ts#L219-L229 |
| 49 | `<Image />` / `<Picture />` props: `layout`, `fit`, `position`, `priority`, `inferSize`, `quality`, `densities`, `formats` | `<Image src={hero} alt="..." layout="constrained" priority />` | API (docs-only surface, partly present in the pinned props types): `priority` sets loading/decoding/fetchpriority, `layout` generates srcset/sizes and is incompatible with `densities` | https://docs.astro.build/en/reference/modules/astro-assets/ · https://docs.astro.build/en/guides/images/ |
| 50 | Astro image components are unavailable inside UI framework components | `import { Image } from 'astro:assets' inside a .tsx component` | API: a client island must contain only valid code for its own framework; pass image metadata down as props instead | https://docs.astro.build/en/guides/images/ · https://docs.astro.build/en/guides/framework-components/ |
| 51 | `image.service` default and `image.layout`/`image.domains` defaults | `image: { service: { entrypoint: 'astro/assets/services/sharp' } }` | API: `image.service` defaults to the Sharp service, `image.domains` and `image.remotePatterns` default to `[]`, `image.layout` defaults to unset (component default `'none'`) | https://docs.astro.build/en/reference/configuration-reference/ |
| 52 | `ImageMetadata` shape | `<img src={hero.src} width={hero.width} height={hero.height} alt="..." />` | API: imported images expose `{ src, width, height, format }` | https://docs.astro.build/en/guides/images/ |

## F. Rendering, routing, endpoints and the render context

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 53 | `Astro.redirect()` must be returned by a page | `return Astro.redirect('/login', 302)` | throw: redirects that are not returned, or redirects without a location, fail (`OnlyResponseCanBeReturned`, `RedirectWithNoLocation`) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L120-L128 · https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L822-L825 · https://docs.astro.build/en/reference/api-reference/ |
| 54 | Static routes cannot serve custom redirect status codes | `Astro.redirect('/login', 301) on a prerendered page` | behavior: statically generated routes emit a meta-refresh redirect (`StaticRedirectNotAvailable`) | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L47-L53 · https://docs.astro.build/en/reference/api-reference/ |
| 55 | `Astro.rewrite()` / `context.rewrite()` | `return Astro.rewrite('/es/articles/introduction')` | behavior: serves another route at the same URL and re-runs middleware for the new route | https://docs.astro.build/en/reference/api-reference/ · https://docs.astro.build/en/guides/routing/ |
| 56 | `clientAddress` on prerendered routes | `Astro.clientAddress in a static page` | throw: `ClientAddressNotAvailable` / `StaticClientAddressNotAvailable` outside on-demand routes | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L62-L67 · https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L78-L84 |
| 57 | `getStaticPaths()` is required for prerendered dynamic routes | `export async function getStaticPaths() { return [{ params: { id: '1' } }]; }` | throw: `GetStaticPathsRequired` when the export is missing; `InvalidGetStaticPathsReturn` and `InvalidGetStaticPathsEntry` reject malformed results | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L383-L392 · https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L285-L291 · https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L261-L267 |
| 58 | Dynamic route params must match the filename | `[id].astro returning { params: { slug: 'x' } }` | throw: `GetStaticPathsExpectedParams` / `InvalidGetStaticPathParam` / `NoMatchingStaticPathFound` | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L327-L332 · https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L238-L244 · https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L92-L99 |
| 59 | `Astro.glob()` availability | `Astro.glob('../content/*.md') outside a .astro file or matching nothing` | throw: `AstroGlobUsedOutside` and `AstroGlobNoMatch` | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L794-L800 · https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L809-L814 |
| 60 | Endpoints export HTTP method functions returning `Response` | `export const GET = (async ({ params }) => new Response(...)) satisfies APIRoute` | API: `APIRoute` types the handler; `OnlyResponseCanBeReturned` enforces a Response result | https://docs.astro.build/en/guides/endpoints/ · https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L120-L128 |
| 61 | `Astro.response` and `ResponseSentError` | `Astro.response.headers.set('Cache-Control', '...')` | throw: mutating the response after it has been sent raises `ResponseSentError` | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L683-L687 · https://docs.astro.build/en/reference/api-reference/ |
| 62 | Request context surface | `Astro.url, Astro.params, Astro.props, Astro.request, Astro.session, Astro.locals` | API: the same properties are available on the `APIContext` passed to endpoints and middleware | https://docs.astro.build/en/reference/api-reference/ |
| 63 | Sessions need on-demand rendering and a driver | `const cart = await Astro.session?.get('cart')` | API: `session: { driver: sessionDrivers.lruCache({ max: 800 }) }` (or `session: false`); default cookie `astro-session`, sameSite `lax`, httpOnly and secure | https://docs.astro.build/en/guides/sessions/ · https://docs.astro.build/en/reference/configuration-reference/ |
| 64 | Cookies through the request API | `context.cookies.set('visited', '1', { path: '/' })` | API: cookies are read and written through `Astro.cookies` / `context.cookies`, never by hand-built headers | https://docs.astro.build/en/guides/on-demand-rendering/ · https://docs.astro.build/en/reference/api-reference/ |

## G. On-demand rendering, adapters, caching and prefetch

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 65 | `output` values and default | `output: 'static' (default) or output: 'server'` | API: static prerenders the whole site; server renders every route on demand (requires an adapter) | https://docs.astro.build/en/reference/configuration-reference/ · https://docs.astro.build/en/guides/on-demand-rendering/ |
| 66 | `export const prerender` per route | `export const prerender = false in a page or endpoint` | API: the route-level opt-out/opt-in that mixes static and on-demand routes | https://docs.astro.build/en/guides/on-demand-rendering/ |
| 67 | `NoAdapterInstalled` | `on-demand rendering with no adapter configured` | throw: on-demand rendering cannot build without an adapter integration | https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L414-L419 · https://docs.astro.build/en/reference/errors/no-adapter-installed/ |
| 68 | `setAdapter()` in the `astro:config:done` hook | `setAdapter({ name, entrypointResolution: 'auto', serverEntrypoint, supportedAstroFeatures })` | API (docs-only): `entrypointResolution: 'explicit'` + `exports` is legacy Astro 5 adapter API | https://docs.astro.build/en/reference/adapter-reference/ |
| 69 | `supportedAstroFeatures` | `supportedAstroFeatures: { sharpImageService: 'limited', envGetSecret: 'stable' }` | API (docs-only): adapters declare feature support so Astro can warn instead of failing silently | https://docs.astro.build/en/reference/adapter-reference/ |
| 70 | Server islands with `server:defer` | `<Avatar server:defer><GenericAvatar slot="fallback" /></Avatar>` | API (docs-only): requires an adapter; props are encrypted into the URL, so functions and circular objects cannot be passed | https://docs.astro.build/en/guides/server-islands/ · https://docs.astro.build/en/reference/directives-reference/ |
| 71 | `routeRules` and `cache` (new top-level options in v7) | `routeRules: { '/blog/[...path]': { maxAge: 300, swr: 60 } }, cache: { provider: memoryCache() }` | API (docs-only): graduated from `experimental` in Astro 7 | https://docs.astro.build/en/guides/caching/ · https://docs.astro.build/en/guides/upgrade-to/v7/ |

## H. Astro 7 behaviour changes and removals (docs-only)

| # | Contract | Real code pattern | Severity + why | Pinned source / docs |
| --- | --- | --- | --- | --- |
| 72 | Rust compiler is the only compiler | `unclosed tags or invalid HTML nesting in .astro templates` | compile: non-void elements must be closed and invalid HTML is no longer auto-corrected | https://docs.astro.build/en/guides/upgrade-to/v7/ |
| 73 | `compressHTML` default changed to `'jsx'` | `<span>hello</span><em>world</em> rendering as helloworld` | behavior: whitespace is stripped with JSX rules; use `{" "}` or `compressHTML: true` | https://docs.astro.build/en/guides/upgrade-to/v7/ · https://docs.astro.build/en/reference/configuration-reference/ |
| 74 | Sätteri is the default Markdown processor | `remark/rehype plugins after upgrading` | behavior: `@astrojs/markdown-remark` is no longer installed by default; select `markdown.processor: unified(...)` to keep remark/rehype | https://docs.astro.build/en/guides/upgrade-to/v7/ · https://docs.astro.build/en/guides/markdown-content/ |
| 75 | Experimental flags removed | `experimental: { logger, queuedRendering, rustCompiler, advancedRouting, cache, routeRules }` | removed: stable equivalents are top-level `logger`, `cache` and `routeRules`; queued rendering and advanced routing are always on | https://docs.astro.build/en/guides/upgrade-to/v7/ · https://docs.astro.build/en/reference/modules/astro-config/ |
| 76 | `src/fetch.ts` is a reserved filename | `an existing src/fetch.ts after upgrading` | behavior: imported automatically for advanced routing; rename it or set `fetchFile` | https://docs.astro.build/en/guides/upgrade-to/v7/ · https://docs.astro.build/en/guides/routing/ |
| 77 | Removed `astro:transitions` internals | `TRANSITION_BEFORE_PREPARATION, TRANSITION_AFTER_PREPARATION, TRANSITION_BEFORE_SWAP, TRANSITION_AFTER_SWAP, TRANSITION_PAGE_LOAD, isTransitionBeforePreparationEvent(), isTransitionBeforeSwapEvent(), createAnimationScope()` | removed: compare `event.type` with the lifecycle event names instead | https://docs.astro.build/en/guides/upgrade-to/v7/ · https://docs.astro.build/en/reference/modules/astro-transitions/ |
| 78 | `getContainerRenderer()` import path | `import { getContainerRenderer } from '@astrojs/react'` | deprecated: import from `<integration>/container-renderer` | https://docs.astro.build/en/guides/upgrade-to/v7/ · https://docs.astro.build/en/reference/container-reference/ |
| 79 | `@astrojs/db` removed | `@astrojs/db in dependencies` | removed: use `node:sqlite`, Drizzle or another database library | https://docs.astro.build/en/guides/upgrade-to/v7/ |
| 80 | Vite 8 CSS minification and vendor prefixes | `-webkit-backdrop-filter missing from production CSS` | behavior: set `vite.build.cssTarget` to the browsers you support | https://docs.astro.build/en/guides/upgrade-to/v7/ |

## Coverage summary

80 rows in total. The pack's 14 deterministic rules cover these rows:

| Rule | Inventory rows |
| --- | --- |
| ASTRO-001 | 1 — `engines.node` floor for astro 7.5.2 |
| ASTRO-002 | 9 — `defineCollection(config)` reads `config.type` |
| ASTRO-003 | 11 — `getCollection(collection, filter?)` |
| ASTRO-004 | 12 — `getEntry(collection, id)` needs the positional identifier |
| ASTRO-005 | 14 — `getEntries(entries)` maps its first argument |
| ASTRO-006 | 15 — `reference(collection)` schema transform |
| ASTRO-007 | 2 — `defineConfig(config)` only returns its argument |
| ASTRO-008 | 3 — `getViteConfig(inlineConfig)` closes over its Vite config |
| ASTRO-009 | 31 — `defineMiddleware(fn)` returns the handler unchanged |
| ASTRO-010 | 32 — `sequence(...handlers)` chains handlers |
| ASTRO-011 | 40 — `getImage(options)` throws `ExpectedImageOptions` |
| ASTRO-012 | 41 — `options.src` is required |
| ASTRO-013 | 45 — `getImage(options, imageConfig)` from `astro/assets` |
| ASTRO-014 | 46 — `<Image />` requires `alt` |

Everything else in this inventory is either a runtime throw with no static call-site
shape the engine can see (see the engine-gap table in [evidence.md](evidence.md)),
or an Astro 5-7 contract whose implementation is not present in the pinned tree.
