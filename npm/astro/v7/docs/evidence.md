# Release evidence for 7.5.2

The pinned repository checkout is `withastro/astro` @
`e5cd3347b605d598d50995825f7eb149937fc3e8` (npm `astro@7.5.2`, tag
`astro@7.5.2`, published 2026-12-15). Package paths below are relative to the
`packages/astro` directory of that monorepo; the error catalogue lives in
`packages/runtime/src/internal/core/errors/errors-data.ts`.

| Rule | Status | Evidence |
| --- | --- | --- |
| ASTRO-001 | Manifest | `packages/astro/package.json` declares `engines.node: ">=22.23.4"`. The check compares the declared semver ranges of the consumer manifest against this floor. [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) · [docs](https://docs.astro.build/en/install-and-setup/). |
| ASTRO-002 | Reproduced (blocking) | `defineCollection(config)` reads `config.type` first, so a missing or null argument throws `TypeError: Cannot read properties of undefined (reading 'type')`, and a string, number or boolean throws on the `in` operator that follows. Run with the release: every reported form throws and `astro build` exits 1. An array does not throw; it is only logged as an invalid collection. `argumentContract` argument 0 with `anyOf` `plainObject` or `array`. No upstream test asserts these shapes. [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892). |
| ASTRO-003 | Reproduced (blocking) | `getCollection(collectionOrQuery, filter?)` destructures a first argument that is not a string, so a missing or null argument throws `TypeError: Cannot destructure property 'name'`. Run with the release: an empty, unknown or numeric name only logs a warning and returns `[]`, and the query object form works, so the test is `present` on argument 0. No upstream test asserts these shapes. [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163). |
| ASTRO-004 | Reproduced (blocking) | `getEntry(collectionOrLookupObject, ...)` reads `collection` from a first argument that is not a string, so a missing or null argument throws `TypeError: Cannot read properties of undefined (reading 'collection')`. `argumentContract` argument 0 with `present`. The missing identifier in `getEntry('blog')` throws too but is not covered (see the engine gaps). No upstream test asserts these shapes. [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L230-L258). |
| ASTRO-005 | Reproduced (blocking) | `getEntries(entries)` calls `entries.map(...)`, so a missing or null argument, a string, a number, a boolean and a single lookup object all throw a TypeError. Run with the release: arrays work, and a dead reference gives an `undefined` item. `argumentContract` argument 0 with `array`. No upstream test asserts these shapes. [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L331-L338). |
| ASTRO-006 | Document (advisory) | `reference(collection)` stores the name in every parsed reference. Advisory because reported code runs: with a missing or empty name a string id still parses to `{ id, collection }`, and `getEntry()` on it returns `undefined`; only a `{ collection, id }` value fails validation. `argumentContract` argument 0 with `nonEmptyString`. [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L834-L868). |
| ASTRO-007 | Document (advisory) | `defineConfig(config)` only returns its argument. Advisory because reported code runs: with a string, an array or no argument `astro build` exits 0 with default options and the settings are ignored. `argumentContract` argument 0 with `plainObject`. [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17). |
| ASTRO-008 | Reproduced (blocking) | `getViteConfig(userViteConfig, inlineAstroConfig)` returns a config getter that reads `userViteConfig.root`. Run with the release: a missing or null argument makes Vite fail with `TypeError: Cannot read properties of undefined (reading 'root')`; a string or an array resolves and is ignored, so the test is `nonNullish` on argument 0. No upstream test asserts these shapes. [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L22-L67). |
| ASTRO-009 | Document (advisory) | `defineMiddleware(fn)` returns its argument unchanged. Advisory because some reported code runs: `sequence()` drops falsy handlers, so an empty value only means that no middleware runs, and `sequence(...defineMiddleware([a, b]))` works. A string or an object as `onRequest` stops the build with `TypeError: (0 , filtered[i]) is not a function`. `argumentContract` argument 0 with `function`. [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/middleware/defineMiddleware.ts#L3-L5) · [filter](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/middleware/sequence.ts#L21). |
| ASTRO-010 | Reproduced (blocking) | `defineCollection({ type: 'live' })` throws `LiveContentConfigError` and `astro build` exits 1. In `src/live.config.ts` `defineCollection()` always throws, so the call has no working place. `checks` on argument 0, field `type`, `notEquals live` with `objectOnly`. No upstream test asserts this shape. [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) · [live config](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/virtual-modules/live-config.ts). |
| ASTRO-011 | Reproduced (blocking) | `getImage(options)` throws `ExpectedImageOptions` (`Expected getImage() parameter to be an object.`) for a missing, null, string or number argument, and `ExpectedImage` for an array. The upstream test renders a page that calls `getImage()` and asserts the message. `argumentContract` argument 0 with `plainObject`. [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L75) · [upstream test](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/test/core-image.test.ts#L905-L912). |
| ASTRO-012 | Reproduced (blocking) | `getImage()` throws `ExpectedImage` when `options.src` is missing or undefined; `src: null` throws a TypeError. The upstream test calls it with an undefined `src` and asserts the message. `checks` on argument 0, field `src`, `expect: present`. `src: ''` and `src: 0` throw too and are not covered. [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L76-L85) · [upstream test](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/test/core-image.test.ts#L914-L921). |
| ASTRO-013 | Reproduced (blocking) | The `astro/assets` entrypoint exports the `getImage(options, imageConfig, logger)` that the `astro:assets` wrapper calls with the resolved config. Run with the release: without `options.layout` a missing or null config throws `TypeError: Cannot read properties of undefined (reading 'layout')`; `imageConfig` from `astro:assets` works. With a `layout` only the image service reads the config, so those calls are left out. `argumentContract` argument 1 with `nonNullish` and `whenArg` on `layout`. No upstream test asserts these shapes. [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L155). |
| ASTRO-014 | Reproduced (blocking) | `components/Image.astro` throws `ImageMissingAlt` (`Image missing "alt" property.`) when `alt` is undefined or null, including for decorative images, which must pass `alt=""`. Run with the release in Astro JSX. In a React component every `<Image />` fails, with or without `alt` (`InvalidComponentArgs`). `kind: jsx` selector with a `present` check on `alt`. No upstream test asserts this shape. [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/components/Image.astro#L14-L16). |

### Scope and examples

Snippets use named imports from `astro:content`, `astro/config`, `astro:middleware`,
`astro:assets` and `astro/assets`, plus JSX for ASTRO-014. All inputs
in this table were checked with the engine. The contract behind every rule except
ASTRO-001 was also run with the release (see the table above).

| Rule | Invalid input | Valid neighbour | Unresolved input |
| --- | --- | --- | --- |
| ASTRO-001 | `"engines": { "node": "20.x" }` | `"engines": { "node": ">=22.23.4" }` | `"engines": { "node": "team-runtime" }` |
| ASTRO-002 | `defineCollection('blog')`, `defineCollection()` | `defineCollection({ loader, schema })`, `defineCollection([])` (logged only) | `defineCollection(config)` from a helper call |
| ASTRO-003 | `getCollection()`, `getCollection(null)` | `getCollection('blog')`, `getCollection({ name: 'blog' })`, `getCollection('')` (warns only) | `getCollection(open ? 'blog' : undefined)` |
| ASTRO-004 | `getEntry()`, `getEntry(null)` | `getEntry('blog', 'enterprise')`, `getEntry({ collection: 'blog', id: 'enterprise' })` | `getEntry(...lookup)` spread |
| ASTRO-005 | `getEntries('blog')` | `getEntries([{ collection: 'blog', id: 'post-1' }])` | `getEntries(lookups)` parameter, `getEntries(post.data.relatedPosts)` |
| ASTRO-006 | `reference()` | `reference('authors')`, `z.array(reference('blog'))` | `reference(target)` from a helper call |
| ASTRO-007 | `defineConfig('static')` | `defineConfig({ output: 'static', integrations: [] })` | `defineConfig(sharedConfig)` imported object |
| ASTRO-008 | `getViteConfig()`, `getViteConfig(null)` | `getViteConfig({})`, `getViteConfig({ resolve: { alias: {} } })` | `getViteConfig(viteOptions)` imported object |
| ASTRO-009 | `defineMiddleware('auth')` | `defineMiddleware((context, next) => next())`, `defineMiddleware(auth)` declared function | `defineMiddleware(handler)` from an awaited call |
| ASTRO-010 | `defineCollection({ type: 'live', loader })` | `defineCollection({ loader })`, `defineLiveCollection({ loader })` in `src/live.config.ts` | `defineCollection({ type: kind, loader })` variable |
| ASTRO-011 | `getImage('hero.png')` | `getImage({ src: hero, format: 'avif', width: 800 })` | `getImage(imageOptions)` parameter |
| ASTRO-012 | `getImage({ format: 'avif', width: 800 })` | `getImage({ src: '/images/bird.jpg', width: 50, height: 50 })` | `getImage({ src: hero, format: 'avif' })` imported image, `getImage({ ...defaults, format: 'avif' })` spread object |
| ASTRO-013 | `getImage({ src: hero })` from `astro/assets` | `getImage({ src }, { domains: [], remotePatterns: [] })`, `getImage({ src: hero })` from `astro:assets` | `getImage({ src: hero }, imageConfig)` imported config, `getImage(options, config)` parameters |
| ASTRO-014 | `<Image src={hero} />` | `<Image src={hero} alt="A rocket on the launch pad" />`, `<Image src={hero} alt="" />` | `<Image {...props} />` spread props |

## Engine gaps (contracts verified but not expressible without false positives)

| Contract | Why the current engine cannot check it | Pinned source |
| --- | --- | --- |
| `.astro` template contracts (`<Image alt>`, `client:*`, `server:defer`, `slot="fallback"`) | The engine parses `.ts/.tsx/.js/.jsx/.mts/.cts` only; `.astro` single-file components are never indexed, so ASTRO-014 only sees `<Image />` rendered from JSX/TSX files and no rule can inspect `.astro` markup. | [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/components/Image.astro#L14-L16) · [Docs](https://docs.astro.build/en/guides/images/) |
| `getEntry('blog')` and `getEntry('blog', '')` | The runtime throw is definite for a string first argument, but a missing second argument is also correct for the `getEntry({ collection, id })` object form. `whenArg` can only test presence/equality of an argument, not its shape, so ASTRO-004 checks argument 0 only. | [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L240-L247) |
| `getImage({ src: '' })` and `getImage({ src: 0 })` | Both throw `ExpectedImage`, but `expect: present` accepts them, so ASTRO-012 reports only a missing or null `src`. | [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/services/service.ts#L156-L167) |
| `getViteConfig(() => ({}))` | Vite refuses to merge a function (`Cannot merge config in form of callback`), but `nonNullish` accepts it, so ASTRO-008 misses this case. | [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L22-L67) |
| `getImage({ src: hero })` with an imported image, `getImage(options, imageConfig)` with the imported config | The engine does not resolve an image file or a virtual module export to a value, so these correct calls are unresolved instead of a pass. They are never reported as a violation. | [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L85) |
| A test that mocks `astro:content`, `astro:assets` or `astro/assets` | `vi.mock('astro:content', ...)` in the same file is not recognized as a replacement, because the engine compares the mocked name with the package name `astro`. A mocked call with an invalid argument is still reported. | [Source](https://docs.astro.build/en/guides/testing/) |
| `getCollection` with a name that is not a defined collection | Whether a name resolves depends on the project's `collections` object, not on the call site; flagging names would need cross-file data flow over the content config. | [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L192-L200) |
| `LocalImageUsedWrongly` (relative path string passed as `src`) | Requires classifying a string literal by content (relative path vs `/`-prefixed public path vs remote URL). | [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/services/service.ts#L169-L179) |
| `MissingImageDimension` (remote image without `width`/`height` or `inferSize`) | Needs to know whether `src` is a remote URL string or an imported `ImageMetadata` object at the use site; the engine models literal values, not the imported module's type. | [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/services/service.ts#L181-L196) |
| `trySerializeLocals(value)` non-serializable payloads | Serializability is a deep property (Map, Set, Date, class instances nested inside objects/functions); the engine's object model does not track those value types. | [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/middleware/index.ts#L163-L227) |
| `OnlyResponseCanBeReturned`, `MiddlewareNoDataOrNextCalled`, `MiddlewareNotAResponse` | These depend on the return value and control flow of a page or middleware function, not on an argument at a call site; the middleware contract is an export shape (`onRequest` in `src/middleware.ts`), which no selector kind covers. | [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/middleware/callMiddleware.ts#L60-L89) · [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/runtime/src/internal/core/errors/errors-data.ts#L870-L875) |
| `GetStaticPathsRequired` and the other route-file contracts | Requires inspecting exports of `.astro`/endpoint route files (and, for pages, files the engine does not parse) plus the `output` setting. | [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/runtime/src/internal/core/errors/errors-data.ts#L368-L376) |
| `astro.config` value validation (`output`, `compressHTML`, `image.layout`, `fetchFile`, removed `experimental` keys) | Needs the `files.settingContracts` mechanism, which validates configuration objects rather than selector call sites and is outside the selector surface used by this pack. | [Source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/config/schemas/base.ts#L519-L520) · [Docs](https://docs.astro.build/en/reference/configuration-reference/) |
| Request-time API availability (`clientAddress`, `cookies`, `session`) | Availability depends on whether a route is prerendered or on demand, which is declared in another file (`export const prerender`) that the engine does not parse for pages. | [Docs](https://docs.astro.build/en/reference/api-reference/) |

## Skipped (no rule yet, or false-positive risk)

- **Exports that always fail in 7.5.2:** `getEntryBySlug` and `getDataEntryById`
  throw `GetEntryDeprecationError` on every call
  ([source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L903-L918)); `squooshImageService`, `createAnimationScope`,
  `TRANSITION_*`, `isTransitionBeforePreparationEvent` and
  `isTransitionBeforeSwapEvent` are no longer exported, so the import stops the
  build. They have no rule yet; see [sdk-contracts.md](sdk-contracts.md) rows 5, 16
  and 77 and best practice ASTRO-BP-040.
- **Deprecated or package-level changes:** the package-root import of
  `getContainerRenderer` still works with a warning, `@astrojs/db` is a separate
  package, and removed `experimental` keys are configuration values (see the
  engine-gap table).
- **`astro:actions` contracts** (`defineAction`, `getActionContext`,
  `ActionError`): failures depend on the handler result or the request, not on an
  argument of the call. Catalogued in [sdk-contracts.md](sdk-contracts.md) rows
  22-30.
- **Error-catalogue rows** (`OnlyResponseCanBeReturned`, `GetStaticPathsRequired`,
  `InvalidGetStaticPathsReturn`, `NoAdapterInstalled`, `ClientAddressNotAvailable`,
  `ResponseSentError`, `LocalsNotAnObject`): every one is a real throw, but they
  are properties of route files, middleware return values or `Astro.*` members — not
  arguments of a call to an imported package symbol — so no selector can match
  them without flagging valid code.
- **`CollectionDoesNotExistError`:** 7.5.2 has no such error; an unknown collection
  only logs a warning. The error page in the docs is a leftover.
- **`sequence()` with a non-function entry:** falsy entries are dropped, and a
  handler from another module cannot be classified, so it has no rule.
- **Server island contracts** (`server:defer` needs an adapter, props are
  encrypted, functions cannot be serialized): template-only and configuration-
  dependent; covered as best practice ASTRO-BP-009 and engine-gap row 1.

## Post-audit re-pin to Astro 7.5.2 (`e5cd3347b605d598d50995825f7eb149937fc3e8`)

- Re-pinned all `withastro/astro` source permalinks from the older archive checkout to the published `astro@7.5.2` commit `e5cd3347b605d598d50995825f7eb149937fc3e8`.
- Updated `ASTRO-003` (`getCollection`) to `present` because Astro 7.5.2 accepts `string | CollectionQuery` objects (`packages/astro/src/content/runtime.ts#L149-L163`).
- Updated `ASTRO-004` (`getEntry`) to validate argument 0 `present` because Astro 7.5.2 accepts an options object as argument 1 for reference lookups (`packages/astro/src/content/runtime.ts#L230-L258`).
- Replaced `ASTRO-010` (`sequence` filters falsy handlers at `packages/astro/src/core/middleware/sequence.ts#L21`) with `defineCollection({ type: "live" })` rejection (`packages/astro/src/content/runtime.ts#L882-L892`).
- Ran every rule with the release. Ten rules whose failure is certain now block; ASTRO-001, ASTRO-006, ASTRO-007 and ASTRO-009 stay advisory.
- `ASTRO-002` accepts an array, `ASTRO-008` and `ASTRO-013` accept every value that is not missing or null, `ASTRO-013` skips calls that set `layout`, and `ASTRO-010` reports object arguments only.
