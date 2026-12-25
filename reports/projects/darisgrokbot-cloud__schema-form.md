# darisgrokbot-cloud/schema-form

The scan reported no problems. 4 of the 27 checks stayed open.

| | |
|---|---|
| Project | [darisgrokbot-cloud/schema-form](https://github.com/darisgrokbot-cloud/schema-form), "Schema Form — schema-driven form inputs for Nuxt 4, built on Nuxt UI." |
| Commit | [`32a5dd0`](https://github.com/darisgrokbot-cloud/schema-form/tree/32a5dd0b480668afdc84360dfc22241a729edeea) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 52 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 27 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 23 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **27** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [darisgrokbot-cloud__schema-form.csv](darisgrokbot-cloud__schema-form.csv).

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
| 1 | `VALIBOT-007` | [test/core/standard-schema.test.ts:105](https://github.com/darisgrokbot-cloud/schema-form/blob/32a5dd0b480668afdc84360dfc22241a729edeea/test/core/standard-schema.test.ts#L105) | Cannot verify valibot#pipe ~run |
| 2 | `VALIBOT-007` | [test/core/standard-schema.test.ts:106](https://github.com/darisgrokbot-cloud/schema-form/blob/32a5dd0b480668afdc84360dfc22241a729edeea/test/core/standard-schema.test.ts#L106) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-008` | [test/core/standard-schema.test.ts:105](https://github.com/darisgrokbot-cloud/schema-form/blob/32a5dd0b480668afdc84360dfc22241a729edeea/test/core/standard-schema.test.ts#L105) | Unresolved argument of valibot#pipe |
| 4 | `VALIBOT-008` | [test/core/standard-schema.test.ts:106](https://github.com/darisgrokbot-cloud/schema-form/blob/32a5dd0b480668afdc84360dfc22241a729edeea/test/core/standard-schema.test.ts#L106) | Unresolved argument of valibot#pipe |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 18 | 0 | 0 |
| `valibot` | 1.5.0 | 0 | 2 | 4 | 0 |
| `vitest` | 5.1.1 | 0 | 2 | 0 | 0 |
| `nuxt` | 4.6.4 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **23** | **4** | **0** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 2 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 2 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 1 | 0 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 13 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@iconify-json/lucide`, `@internationalized/date`, `@nuxt/kit`, `@nuxt/module-builder`, `@nuxt/schema`, `@nuxt/test-utils`, `@nuxt/ui`, `@standard-schema/spec`, `@testing-library/vue`, `@types/node`, `@vue/test-utils`, `arktype`, `defu`, `happy-dom`, `typescript`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/darisgrokbot-cloud/schema-form.git
cd schema-form
git checkout 32a5dd0b480668afdc84360dfc22241a729edeea
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
