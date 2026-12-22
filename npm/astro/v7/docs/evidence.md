# Release evidence for 7.5.2

The pinned repository checkout is `withastro/astro` @
`9cd6a6657b328cec4ad98020e2bcd73c34a869ce` (npm `astro@7.5.2`, published
2026-12-15). All package paths below are relative to the `packages/astro`
directory of that monorepo.

### Pinned-checkout facts that shaped the rule set

- `packages/astro/package.json` in the pinned tree declares `"version": "3.2.4"`
  and `engines.node: ">=18.14.1"`. The published 7.5.2 manifest declares
  `engines.node: ">=22.23.4"`, which is also what the documentation states
  ("Node.js - `v22.23.4` or higher"). ASTRO-001 therefore encodes `>=22.23.4`
  and cites the documentation page instead of that stale line.
- The pinned tree predates several Astro 5-7 entry points: there is no
  `astro:actions`, no `astro/loaders`, no `astro:config/*`, no `render()` export
  from `astro:content`, and no `defineLiveCollection`. Rules were written only
  for contracts whose implementation exists in the tree, with one source line
  range each; everything else is catalogued in
  [sdk-contracts.md](sdk-contracts.md) instead of being shipped as a check.
- All 14 rules are advisory. ASTRO-001 only compares declared version ranges;
  for the others no `prohibit` of a removed symbol
  is provable at this SHA (see the skipped list), and no paired upstream
  rejection test exists in the tree for the throws the rules describe.

| Rule | Status | Evidence |
| --- | --- | --- |
| ASTRO-001 | Manifest | The consumer `engines.node` range must overlap the floor astro 7.5.2 supports: `>=22.23.4`. The check compares the declared semver ranges of the consumer manifest against this floor. [Docs](https://docs.astro.build/en/install-and-setup/). |
| ASTRO-002 | Document (advisory) | `defineCollection(config)` is `if (!config.type) config.type = 'content'; return config;` in the `astro:content` module template, so it dereferences its first argument: missing or non-object arguments throw a TypeError while the content config is evaluated. `argumentContract` argument 0 with `plainObject`. [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/content-module.template.mjs#L56-L59). |
| ASTRO-003 | Document (advisory) | `getCollection(collection, filter?)` looks the name up in `contentCollectionToEntryMap` / `dataCollectionToEntryMap`; an unknown name only logs `The collection **…** does not exist or is empty.` and returns `undefined`, so the collection name is the one argument that must be a usable string. `argumentContract` argument 0 with `nonEmptyString`. [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/content/runtime.ts#L51-L62). |
| ASTRO-004 | Document (advisory) | `getEntry(collection, id)` throws `getEntry() requires an entry identifier as the second argument.` (an `AstroError` built from `UnknownContentCollectionError`) when the first argument is a string and the second is falsy. The single-object form `getEntry({ collection, id })` passes no second positional argument, so the test is `nonEmptyString` with `allowMissing`. [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/content/runtime.ts#L189-L195). |
| ASTRO-005 | Document (advisory) | `getEntries(entries)` resolves `entries.map((e) => getEntry(e))`, so a non-array first argument fails on the `map` call. `argumentContract` argument 0 with `array`. [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/content/runtime.ts#L237-L243). |
| ASTRO-006 | Document (advisory) | `reference(collection)` returns a Zod transform that reads `lookupMap[collection]` and reports `Reference to … invalid. Collection does not exist or is empty.` when the key is missing, so the collection name must be a non-empty string. [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/content/runtime.ts#L345-L355). |
| ASTRO-007 | Document (advisory) | `defineConfig(config: AstroUserConfig) { return config; }` — the helper is identity, so the module default export is exactly what was passed; a string, an array or no argument leaves Astro without a config object. [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/config/index.ts#L5-L7). |
| ASTRO-008 | Document (advisory) | `getViteConfig(inlineConfig: UserConfig)` closes over `inlineConfig`, reads `inlineConfig.root` when creating settings (`createSettings(config, inlineConfig.root)`) and merges it into the resolved Vite config, so a Vite config object is required (`{}` when nothing is needed). [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/config/index.ts#L9-L11) · [dereference](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/config/index.ts#L36-L39). |
| ASTRO-009 | Document (advisory) | `defineMiddleware(fn) { return fn; }` is a type-only wrapper, so whatever is passed becomes the `onRequest` handler; a non-function fails when Astro invokes it. `argumentContract` argument 0 with `function`. [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/middleware/index.ts#L5-L7). |
| ASTRO-010 | Document (advisory) | `sequence(...handlers)` stores its variadic arguments and calls `handlers[i](context, next)` while the chain runs; an empty call returns a pass-through handler, so the test is `function` with `allowMissing` on argument 0. [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/middleware/sequence.ts#L9-L32). |
| ASTRO-011 | Document (advisory) | `getImage(options, imageConfig)` throws `ExpectedImageOptions` (`Expected getImage() parameter to be an object.`) when `!options || typeof options !== 'object'`, so options must be a single object rather than positional arguments. [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/internal.ts#L70-L79). |
| ASTRO-012 | Document (advisory) | The image service `validateOptions` step throws `ExpectedImage` when `!options.src || (typeof options.src !== 'string' && typeof options.src !== 'object')`, so `src` is the required key of the options object. `checks` on argument 0, field `src`, `expect: present`. [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/services/service.ts#L124-L135). |
| ASTRO-013 | Document (advisory) | The `astro/assets` entrypoint re-exports the same `getImage(options, imageConfig)` used by the `astro:assets` wrapper, which passes the resolved config. `imageConfig` is forwarded to `service.validateOptions`, `service.getURL` and `service.getHTMLAttributes`; the base service destructures `{ domains = [], remotePatterns = [] }` from it, so the second argument is required. `argumentContract` argument 1 with `plainObject`. [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/internal.ts#L70-L73) · [forwarding](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/internal.ts#L91-L96) · [destructure](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/services/service.ts#L219-L229). |
| ASTRO-014 | Document (advisory) | `components/Image.astro` throws `new AstroError(AstroErrorData.ImageMissingAlt)` when `props.alt === undefined || props.alt === null` — `The alt property is required.`, including for decorative images, which must pass `alt=""`. `kind: jsx` selector with a `present` check on `alt`. [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/components/Image.astro#L12-L14). |

### Scope and examples

Snippets use named imports from `astro:content`, `astro/config`, `astro:middleware`,
`astro:assets` and `astro/assets`, plus JSX for ASTRO-014. Every rule was
smoke-tested against the engine with three fixtures (violating, valid neighbour,
unresolved): 14 rules × 3 cases, all passing, plus a 7-file idiomatic-project
sanity run with zero findings.

| Rule | Invalid input | Valid neighbour | Unresolved input |
| --- | --- | --- | --- |
| ASTRO-001 | `"engines": { "node": "20.x" }` | `"engines": { "node": ">=22.23.4" }` | `"engines": { "node": "team-runtime" }` |
| ASTRO-002 | `defineCollection('blog')` | `defineCollection({ type: 'content', schema })` | `defineCollection(config)` from a helper call |
| ASTRO-003 | `getCollection('')` | `getCollection('blog')`, `getCollection('blog', ({ data }) => data.draft !== true)` | `getCollection(name)` from a helper call |
| ASTRO-004 | `getEntry('blog', '')` | `getEntry('blog', 'enterprise')`, `getEntry({ collection: 'blog', id: 'enterprise' })` | `getEntry('blog', id)` from a helper call |
| ASTRO-005 | `getEntries('blog')` | `getEntries([{ collection: 'blog', id: 'post-1' }])`, `getEntries(post.data.relatedPosts)` | `getEntries(lookups)` parameter |
| ASTRO-006 | `reference()` | `reference('authors')`, `z.array(reference('blog'))` | `reference(target)` from a helper call |
| ASTRO-007 | `defineConfig('static')` | `defineConfig({ output: 'static', integrations: [] })` | `defineConfig(sharedConfig)` imported object |
| ASTRO-008 | `getViteConfig()` | `getViteConfig({ resolve: { alias: {} } })` | `getViteConfig(viteOptions)` imported object |
| ASTRO-009 | `defineMiddleware('auth')` | `defineMiddleware((context, next) => next())`, `defineMiddleware(auth)` declared function | `defineMiddleware(handler)` from an awaited call |
| ASTRO-010 | `sequence('auth')` | `sequence(validation, auth)`, `sequence()` | `sequence(...middleware)` spread |
| ASTRO-011 | `getImage('hero.png')` | `getImage({ src: hero, format: 'avif', width: 800 })` | `getImage(imageOptions)` parameter |
| ASTRO-012 | `getImage({ format: 'avif', width: 800 })` | `getImage({ src: hero, format: 'avif' })`, `getImage({ src: '/images/bird.jpg', width: 50, height: 50 })` | `getImage({ ...defaults, format: 'avif' })` spread object |
| ASTRO-013 | `getImage({ src: hero })` from `astro/assets` | `getImage({ src: hero }, imageConfig)`, `getImage({ src: hero }, { domains: [], remotePatterns: [] })` | `getImage(options, config)` parameters |
| ASTRO-014 | `<Image src={hero} />` | `<Image src={hero} alt="A rocket on the launch pad" />`, `<Image src={hero} alt="" />` | `<Image {...props} />` spread props |

## Engine gaps (contracts verified but not expressible without false positives)

| Contract | Why the current engine cannot check it | Pinned source |
| --- | --- | --- |
| `.astro` template contracts (`<Image alt>`, `client:*`, `server:defer`, `slot="fallback"`) | The engine parses `.ts/.tsx/.js/.jsx/.mts/.cts` only; `.astro` single-file components are never indexed, so ASTRO-014 only sees `<Image />` rendered from JSX/TSX files and no rule can inspect `.astro` markup. | [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/components/Image.astro#L12-L14) · [Docs](https://docs.astro.build/en/guides/images/) |
| `getEntry('blog')` with the identifier omitted entirely | The runtime throw is definite for a string first argument, but a missing second argument is also correct for the `getEntry({ collection, id })` object form. `whenArg` can only test presence/equality of an argument, not its shape, so ASTRO-004 checks a supplied identifier and lets the missing case through. | [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/content/runtime.ts#L189-L195) |
| `getCollection` with a name that is not a defined collection | Whether a name resolves depends on the project's `collections` object, not on the call site; flagging names would need cross-file data flow over the content config. | [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/content/runtime.ts#L51-L62) |
| `LocalImageUsedWrongly` (relative path string passed as `src`) | Requires classifying a string literal by content (relative path vs `/`-prefixed public path vs remote URL). `checks` has no string-shape expectation, and `when.field.startsWith` is a condition rather than an assertion. | [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/services/service.ts#L137-L147) |
| `MissingImageDimension` (remote image without `width`/`height` or `inferSize`) | Needs to know whether `src` is a remote URL string or an imported `ImageMetadata` object at the use site; the engine models literal values, not the imported module's type. | [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/assets/services/service.ts#L149-L164) |
| `trySerializeLocals(value)` non-serializable payloads | Serializability is a deep property (Map, Set, Date, class instances nested inside objects/functions); the engine's object model does not track those value types. | [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/middleware/index.ts#L41-L104) |
| `OnlyResponseCanBeReturned`, `MiddlewareNoDataOrNextCalled`, `MiddlewareNotAResponse` | These depend on the return value and control flow of a page or middleware function, not on an argument at a call site; the middleware contract is an export shape (`onRequest` in `src/middleware.ts`), which no selector kind covers. | [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L703-L726) |
| `GetStaticPathsRequired` and the other route-file contracts | Requires inspecting exports of `.astro`/endpoint route files (and, for pages, files the engine does not parse) plus the `output` setting. | [Source](https://github.com/withastro/astro/blob/9cd6a6657b328cec4ad98020e2bcd73c34a869ce/packages/astro/src/core/errors/errors-data.ts#L383-L392) |
| `astro.config` value validation (`output`, `compressHTML`, `image.layout`, `fetchFile`) | Needs the `files.settingContracts` mechanism, which validates configuration objects rather than selector call sites and is outside the selector surface used by this pack. | [Docs](https://docs.astro.build/en/reference/configuration-reference/) |
| Request-time API availability (`clientAddress`, `cookies`, `session`) | Availability depends on whether a route is prerendered or on demand, which is declared in another file (`export const prerender`) that the engine does not parse for pages. | [Docs](https://docs.astro.build/en/reference/api-reference/) |
| `astro:actions` argument contracts (`defineAction`, `getActionContext`, `ActionError`) | The pinned tree has no `astro:actions` implementation, so there is no source line range to cite as evidence; a check would rest on documentation alone. Catalogued in [sdk-contracts.md](sdk-contracts.md) rows 22-30. | [Docs](https://docs.astro.build/en/reference/modules/astro-actions/) |

## Skipped (runtime-only / not provable at the pinned SHA / false-positive risk)

- **Astro 5-7 removals and renames:** `getEntryBySlug`, `squooshImageService`,
  live collections, `render()` from `astro:content`, the `astro:actions` and
  `astro/loaders` entry points, the removed `astro:transitions` internals
  (`createAnimationScope`, `TRANSITION_*`, `isTransition*Event`), the
  `getContainerRenderer` package-root import, `@astrojs/db` and the removed
  experimental flags. None of them can be proven at the pinned SHA: the symbols
  are either still exported by that tree (`getEntryBySlug`,
  `squooshImageService`) or absent from it altogether (`astro:actions`,
  `astro/loaders`, `astro:transitions` internals), and blocking `prohibit` rules
  require a repo source that shows the removal or throw. They are catalogued as
  [sdk-contracts.md](sdk-contracts.md) rows 5, 16, 18, 19 and 75-80, and as best
  practices ASTRO-BP-034 to ASTRO-BP-040.
- **Error-catalogue rows** (`OnlyResponseCanBeReturned`, `GetStaticPathsRequired`,
  `InvalidGetStaticPathsReturn`, `NoAdapterInstalled`, `ClientAddressNotAvailable`,
  `StaticRedirectNotAvailable`, `ResponseSentError`, `AstroGlobUsedOutside`,
  `AstroGlobNoMatch`, `LocalsNotAnObject`): every one is a real throw, but they are
  properties of route files, middleware return values or `Astro.*` members — not
  arguments of a call to an imported package symbol — so no selector can match
  them without flagging valid code.
- **`getEntryBySlug` deprecation** (`reference/errors/get-entry-deprecation-error`):
  the pinned tree exports the function without any deprecation notice, so an
  advisory `prohibit` would be an opinion rather than a contract.
- **`CollectionDoesNotExistError`:** the pinned tree marks it `@deprecated`
  ("Collections that do not exist no longer result in an error") while the v7
  docs document it as an error page; the two disagree, so no rule was shipped.
- **`trySerializeLocals` failure:** nested value classification is out of reach
  for the current value model (see the engine-gap table).
- **`sequence()` / `defineMiddleware()` with a non-function entry:** covered by
  ASTRO-009 / ASTRO-010 for the first argument only; later variadic entries are
  not enumerable with the current `argumentContract` argument index.
- **Server island contracts** (`server:defer` needs an adapter, props are
  encrypted, functions cannot be serialized): template-only and configuration-
  dependent; covered as best practice ASTRO-BP-009 and engine-gap row 1.

## Post-audit re-pin to Astro 7.5.2 (`e5cd3347b605d598d50995825f7eb149937fc3e8`)

- Re-pinned all `withastro/astro` source permalinks from the older archive checkout to the published `astro@7.5.2` commit `e5cd3347b605d598d50995825f7eb149937fc3e8`.
- Updated `ASTRO-003` (`getCollection`) to `present` because Astro 7.5.2 accepts `string | CollectionQuery` objects (`packages/astro/src/content/runtime.ts#L149-L163`).
- Updated `ASTRO-004` (`getEntry`) to validate argument 0 `present` because Astro 7.5.2 accepts an options object as argument 1 for reference lookups (`packages/astro/src/content/runtime.ts#L230-L258`).
- Replaced `ASTRO-010` (`sequence` filters falsy handlers at `packages/astro/src/core/middleware/sequence.ts#L21`) with `defineCollection({ type: "live" })` rejection (`packages/astro/src/content/runtime.ts#L882-L892`).
