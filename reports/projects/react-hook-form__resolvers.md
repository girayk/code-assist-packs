# react-hook-form/resolvers

The scan reported no problems.

| | |
|---|---|
| Project | [react-hook-form/resolvers](https://github.com/react-hook-form/resolvers), "React Hook Form validation resolvers: Yup, Joi, Superstruct, Zod, Vest, Class Validator, io-ts, Nope, computed-types, TypeBox, arktype, Typanion, Effect-TS and VineJS" |
| Commit | [`e48261c`](https://github.com/react-hook-form/resolvers/tree/e48261c10d95d2b2c25233fac0dd836f18879987) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 160 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **6** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [react-hook-form__resolvers.csv](react-hook-form__resolvers.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `@testing-library/react` | 16.3.2 | 0 | 0 | 0 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 0 | 0 | 0 |
| `react` | 19.2.8 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `react-hook-form` | 7.83.0 | 0 | 0 | 0 | 0 |
| `valibot` | 1.0.0-beta.12 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.3 | 0 | 0 | 0 | 0 |
| `vitest` | 3.2.7 | 0 | 0 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 0 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **6** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `vite` 6.4.3 (rules cover 8.x), `vitest` 3.2.7 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `@testing-library/react`, `@testing-library/user-event`, `react`, `react-dom`, `react-hook-form`, `valibot`, `yup` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `react-hook-form`, `valibot`, `zod`, so their rules did not run.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@standard-schema/spec`, `@standard-schema/utils`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@typeschema/core`, `@typeschema/main`, `@typeschema/zod`, `@vinejs/vine`, `ajv`, `ajv-errors`, `ajv-formats`, `arktype`, `ata-validator`, `check-export-map`, `class-transformer`, `class-validator`, `computed-types`, `cross-env`, `effect`, `fluentvalidation-ts`, `fp-ts`, `io-ts`, `io-ts-types`, `joi`, `jsdom`, `lefthook`, `microbundle`, `monocle-ts`, `newtype-ts`, `nope-validator`, `npm-run-all`, `reflect-metadata`, `superstruct`, `typanion`, `typebox`, `typescript`, `vest`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/react-hook-form/resolvers.git
cd resolvers
git checkout e48261c10d95d2b2c25233fac0dd836f18879987
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
