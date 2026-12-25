# emiliodominguez/tinkit

The scan reported no problems. 4 of the 55 checks stayed open.

| | |
|---|---|
| Project | [emiliodominguez/tinkit](https://github.com/emiliodominguez/tinkit), "tink: strictly typed, zero-dependency, tree-shakeable TypeScript utilities for everyday JavaScript." |
| Commit | [`f4dfa0a`](https://github.com/emiliodominguez/tinkit/tree/f4dfa0a2a2622c93fffce5aef5a86db04ab358a7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 162 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 55 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 50 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **55** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [emiliodominguez__tinkit.csv](emiliodominguez__tinkit.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-009` | [bench/date.bench.mjs:174](https://github.com/emiliodominguez/tinkit/blob/f4dfa0a2a2622c93fffce5aef5a86db04ab358a7/bench/date.bench.mjs#L174) | Unresolved argument of date-fns#parseISO |
| 2 | `DATEFNS-010` | [bench/date.bench.mjs:201](https://github.com/emiliodominguez/tinkit/blob/f4dfa0a2a2622c93fffce5aef5a86db04ab358a7/bench/date.bench.mjs#L201) | Unresolved argument of date-fns#addDays |
| 3 | `DATEFNS-012` | [bench/date.bench.mjs:570](https://github.com/emiliodominguez/tinkit/blob/f4dfa0a2a2622c93fffce5aef5a86db04ab358a7/bench/date.bench.mjs#L570) | Cannot verify date-fns#eachDayOfInterval start, end |
| 4 | `DATEFNS-013` | [bench/date.bench.mjs:395](https://github.com/emiliodominguez/tinkit/blob/f4dfa0a2a2622c93fffce5aef5a86db04ab358a7/bench/date.bench.mjs#L395) | Cannot verify date-fns#intervalToDuration start, end |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 46 | 0 | 1 |
| `date-fns` | 4.4.0 | 0 | 4 | 4 | 0 |
| **Total** | | **0** | **50** | **4** | **1** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 3 | 0 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 0 | 1 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 1 | 0 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 1 | 0 |
| [`DATEFNS-013`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intervalToDuration/index.ts#L37-L42) | 0 | 0 | 1 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 1 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 13 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 22 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@commitlint/cli`, `@commitlint/config-conventional`, `@standard-schema/spec`, `@stryker-mutator/core`, `@stryker-mutator/jest-runner`, `@types/jest`, `@types/node`, `@typescript/native`, `bezier-easing`, `bytes`, `defu`, `es-toolkit`, `esbuild`, `fast-check`, `fast-json-stable-stringify`, `fuse.js`, `husky`, `jest`, `lint-staged`, `lodash-es`, `mitt`, `nanoid`, `oxfmt`, `oxlint`, `p-map`, `p-queue`, `p-throttle`, `radash`, `remeda`, `semver`, `ts-jest`, `typedoc`, `typescript`, `ufo`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/emiliodominguez/tinkit.git
cd tinkit
git checkout f4dfa0a2a2622c93fffce5aef5a86db04ab358a7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
