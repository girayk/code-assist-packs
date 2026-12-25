# Rules for astro

This page shows the evidence for each of the 14 rules for `astro`. The rules were reviewed for release 7.5.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 10 |
| Catches known mistakes, no decision in real code | 4 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`ASTRO-001`](#astro-001) | Warning | Catches known mistakes, decides in real code | 49 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`ASTRO-002`](#astro-002) | Error | Catches known mistakes, decides in real code | 146 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`ASTRO-003`](#astro-003) | Error | Catches known mistakes, decides in real code | 88 | 5 | 0 | 0 | 0 | 9 of 9 |
| [`ASTRO-004`](#astro-004) | Error | Catches known mistakes, decides in real code | 11 | 5 | 0 | 0 | 0 | 9 of 9 |
| [`ASTRO-005`](#astro-005) | Error | Catches known mistakes, no decision in real code | 0 | 2 | 0 | 0 | 0 | 9 of 9 |
| [`ASTRO-006`](#astro-006) | Warning | Catches known mistakes, decides in real code | 9 | 1 | 0 | 0 | 0 | 3 of 3 |
| [`ASTRO-007`](#astro-007) | Warning | Catches known mistakes, decides in real code | 116 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`ASTRO-008`](#astro-008) | Error | Catches known mistakes, decides in real code | 8 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`ASTRO-009`](#astro-009) | Warning | Catches known mistakes, decides in real code | 18 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`ASTRO-010`](#astro-010) | Error | Catches known mistakes, decides in real code | 146 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`ASTRO-011`](#astro-011) | Error | Catches known mistakes, decides in real code | 27 | 5 | 0 | 0 | 0 | 9 of 9 |
| [`ASTRO-012`](#astro-012) | Error | Catches known mistakes, no decision in real code | 0 | 32 | 0 | 0 | 0 | 9 of 9 |
| [`ASTRO-013`](#astro-013) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`ASTRO-014`](#astro-014) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |

## ASTRO-001

The consumer Node.js engine declaration must overlap the Node.js range supported by astro 7.5.2, which requires Node.js v22.23.4 or higher (odd-numbered releases are not supported). ([source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 49 checks passed and 0 stayed open. The rule reached a decision in 44 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 7.5.2: 1 of 1, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 7.4.4: 1 of 1, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 7.5.0: 1 of 1).

## ASTRO-002

defineCollection(config) reads config.type before validating the collection config, so it must be called with a collection config object. ([source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 146 checks passed and 0 stayed open. The rule reached a decision in 58 repositories.
- **New projects:** 16 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 7.5.2: 3 of 3, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 7.4.4: 3 of 3, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 7.5.0: 3 of 3).

## ASTRO-003

getCollection(collectionOrQuery, filter?) destructures its first argument when it is not a string, so a missing or null argument throws a TypeError. Pass a collection name or a query object ({ name, ... }). ([source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 88 checks passed and 5 stayed open. The rule reached a decision in 35 repositories.
- **New projects:** 8 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 7.5.2: 3 of 3, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 7.4.4: 3 of 3, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 7.5.0: 3 of 3).

## ASTRO-004

getEntry(collectionOrLookupObject, ...) reads the collection from its first argument, so a missing or null argument throws a TypeError. Pass a collection name with an entry id, or a { collection, id } reference object. ([source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L230-L258))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 11 checks passed and 5 stayed open. The rule reached a decision in 7 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 7.5.2: 3 of 3, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 7.4.4: 3 of 3, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 7.5.0: 3 of 3).

## ASTRO-005

getEntries(entries) resolves each lookup with entries.map(...), so its first argument must be an array of { collection, id } lookups; anything else fails on the map call. ([source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L331-L338))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 2 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 7.5.2: 3 of 3, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 7.4.4: 3 of 3, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 7.5.0: 3 of 3).

## ASTRO-006

reference(collection) stores the collection name in every parsed reference ({ id, collection }). Without a valid name a string id still parses, but getEntry() on it finds nothing and a { collection, id } value fails validation. ([source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L834-L868))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 9 checks passed and 1 stayed open. The rule reached a decision in 6 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 7.5.2: 1 of 1, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 7.4.4: 1 of 1, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 7.5.0: 1 of 1).

## ASTRO-007

defineConfig(config) only returns its argument, and Astro reads options only from an object: with a string, an array or no argument the build runs with default options and your settings are ignored. ([source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 116 checks passed and 0 stayed open. The rule reached a decision in 86 repositories.
- **New projects:** 11 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 7.5.2: 1 of 1, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 7.4.4: 1 of 1, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 7.5.0: 1 of 1).

## ASTRO-008

getViteConfig(userViteConfig, inlineAstroConfig) reads userViteConfig.root when Vite calls the returned getter, so a missing or null argument makes every Vite or Vitest start fail with a TypeError (use {} when no Vite options are needed). ([source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L22-L67))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 8 checks passed and 0 stayed open. The rule reached a decision in 7 repositories.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 7.5.2: 3 of 3, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 7.4.4: 3 of 3, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 7.5.0: 3 of 3).

## ASTRO-009

defineMiddleware(fn) is a type-only wrapper that returns its argument unchanged. A missing or empty value is skipped, so no middleware runs; any other non-function handler makes every request fail with a TypeError. ([source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/middleware/defineMiddleware.ts#L3-L5))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 18 checks passed and 0 stayed open. The rule reached a decision in 12 repositories.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 7.5.2: 1 of 1, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 7.4.4: 1 of 1, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 7.5.0: 1 of 1).

## ASTRO-010

defineCollection({ type: 'live' }) throws LiveContentConfigError; live collections must be defined with defineLiveCollection() in src/live.config.ts. ([source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 146 checks passed and 0 stayed open. The rule reached a decision in 58 repositories.
- **New projects:** 16 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 7.5.2: 2 of 2, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 7.4.4: 2 of 2, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 7.5.0: 2 of 2).

## ASTRO-011

getImage(options) throws ExpectedImageOptions ('Expected getImage() parameter to be an object') when the first argument is missing or not an object, and ExpectedImage when it is an array: image options must be passed as one object rather than positionally. ([source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L75))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 27 checks passed and 5 stayed open. The rule reached a decision in 17 repositories.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 7.5.2: 3 of 3, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 7.4.4: 3 of 3, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 7.5.0: 3 of 3).

## ASTRO-012

getImage() throws ExpectedImage when options.src is missing and a TypeError when it is null: src is the one required key of the options object. ([source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L76-L85))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 32 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 7.5.2: 3 of 3, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 7.4.4: 3 of 3, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 7.5.0: 3 of 3).

## ASTRO-013

getImage(options, imageConfig, logger) from the astro/assets entrypoint reads imageConfig.layout when options has no layout, so a missing image config throws a TypeError. The astro:assets wrapper supplies the config and the logger. ([source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L155))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 7.5.2: 3 of 3, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 7.4.4: 3 of 3, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 7.5.0: 3 of 3).

## ASTRO-014

The &lt;Image /> component throws ImageMissingAlt ('Image missing "alt" property.') when alt is undefined or null, including for decorative images, which must pass alt="" explicitly. Inside a UI framework component such as React it cannot render at all (InvalidComponentArgs). ([source](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/components/Image.astro#L14-L16))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 7.5.2: 3 of 3, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 7.4.4: 3 of 3, [stonith404/umpteenth](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) with release 7.5.0: 3 of 3).

[All rules](../rules.md)
