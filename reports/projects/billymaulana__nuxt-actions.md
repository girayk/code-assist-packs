# billymaulana/nuxt-actions

The scan reported no problems. 30 of the 394 checks stayed open.

| | |
|---|---|
| Project | [billymaulana/nuxt-actions](https://github.com/billymaulana/nuxt-actions), "Type-safe server actions for Nuxt with Zod, Valibot, or ArkType validation, middleware, caching, streaming, and optimistic updates" |
| Commit | [`9b9ea46`](https://github.com/billymaulana/nuxt-actions/tree/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 234 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 394 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 364 | The code follows the rule |
| Open | 30 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **394** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [billymaulana__nuxt-actions.csv](billymaulana__nuxt-actions.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 28 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **30** | |

<details>
<summary>All 30 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NUXT-002` | [src/runtime/composables/useActionQuery.ts:104](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useActionQuery.ts#L104) | Unresolved argument of #app#useAsyncData |
| 2 | `NUXT-002` | [src/runtime/composables/useInfiniteActionQuery.ts:124](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useInfiniteActionQuery.ts#L124) | Unresolved argument of #app#useAsyncData |
| 3 | `VUE-008` | [src/runtime/composables/useActionQuery.ts:127](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useActionQuery.ts#L127) | A condition decides whether vue#watch runs |
| 4 | `VUE-008` | [src/runtime/composables/useInfiniteActionQuery.ts:163](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useInfiniteActionQuery.ts#L163) | A condition decides whether vue#watch runs |
| 5 | `VUE-010` | [src/runtime/composables/useAction.ts:325](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useAction.ts#L325) | Unresolved argument of vue#readonly |
| 6 | `VUE-010` | [src/runtime/composables/useAction.ts:326](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useAction.ts#L326) | Unresolved argument of vue#readonly |
| 7 | `VUE-010` | [src/runtime/composables/useAction.ts:327](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useAction.ts#L327) | Unresolved argument of vue#readonly |
| 8 | `VUE-010` | [src/runtime/composables/useAction.ts:334](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useAction.ts#L334) | Unresolved argument of vue#readonly |
| 9 | `VUE-010` | [src/runtime/composables/useActionState.ts:113](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useActionState.ts#L113) | Unresolved argument of vue#readonly |
| 10 | `VUE-010` | [src/runtime/composables/useActionState.ts:115](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useActionState.ts#L115) | Unresolved argument of vue#readonly |
| 11 | `VUE-010` | [src/runtime/composables/useActions.ts:125](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useActions.ts#L125) | Unresolved argument of vue#readonly |
| 12 | `VUE-010` | [src/runtime/composables/useActions.ts:126](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useActions.ts#L126) | Unresolved argument of vue#readonly |
| 13 | `VUE-010` | [src/runtime/composables/useActions.ts:127](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useActions.ts#L127) | Unresolved argument of vue#readonly |
| 14 | `VUE-010` | [src/runtime/composables/useFormAction.ts:34](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useFormAction.ts#L34) | Unresolved argument of vue#reactive |
| 15 | `VUE-010` | [src/runtime/composables/useInfiniteActionQuery.ts:262](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useInfiniteActionQuery.ts#L262) | Unresolved argument of vue#readonly |
| 16 | `VUE-010` | [src/runtime/composables/useInfiniteActionQuery.ts:264](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useInfiniteActionQuery.ts#L264) | Unresolved argument of vue#readonly |
| 17 | `VUE-010` | [src/runtime/composables/useInfiniteActionQuery.ts:267](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useInfiniteActionQuery.ts#L267) | Unresolved argument of vue#readonly |
| 18 | `VUE-010` | [src/runtime/composables/useOptimisticAction.ts:324](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useOptimisticAction.ts#L324) | Unresolved argument of vue#readonly |
| 19 | `VUE-010` | [src/runtime/composables/useOptimisticAction.ts:325](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useOptimisticAction.ts#L325) | Unresolved argument of vue#readonly |
| 20 | `VUE-010` | [src/runtime/composables/useOptimisticAction.ts:326](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useOptimisticAction.ts#L326) | Unresolved argument of vue#readonly |
| 21 | `VUE-010` | [src/runtime/composables/useOptimisticAction.ts:327](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useOptimisticAction.ts#L327) | Unresolved argument of vue#readonly |
| 22 | `VUE-010` | [src/runtime/composables/useStreamAction.ts:331](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useStreamAction.ts#L331) | Unresolved argument of vue#readonly |
| 23 | `VUE-010` | [src/runtime/composables/useStreamAction.ts:332](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useStreamAction.ts#L332) | Unresolved argument of vue#readonly |
| 24 | `VUE-010` | [src/runtime/composables/useStreamAction.ts:333](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useStreamAction.ts#L333) | Unresolved argument of vue#readonly |
| 25 | `VUE-010` | [src/runtime/composables/useStreamAction.ts:334](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useStreamAction.ts#L334) | Unresolved argument of vue#readonly |
| 26 | `VUE-010` | [src/runtime/composables/useStreamActionQuery.ts:147](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useStreamActionQuery.ts#L147) | Unresolved argument of vue#readonly |
| 27 | `VUE-010` | [src/runtime/composables/useStreamActionQuery.ts:148](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useStreamActionQuery.ts#L148) | Unresolved argument of vue#readonly |
| 28 | `VUE-010` | [src/runtime/composables/useStreamActionQuery.ts:149](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useStreamActionQuery.ts#L149) | Unresolved argument of vue#readonly |
| 29 | `VUE-010` | [src/runtime/composables/useStreamActionQuery.ts:150](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useStreamActionQuery.ts#L150) | Unresolved argument of vue#readonly |
| 30 | `VUE-010` | [src/runtime/composables/useStreamActionQuery.ts:151](https://github.com/billymaulana/nuxt-actions/blob/9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058/src/runtime/composables/useStreamActionQuery.ts#L151) | Unresolved argument of vue#readonly |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.1 | 0 | 222 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 115 | 0 | 0 |
| `vue` | 3.5.46 | 0 | 26 | 28 | 0 |
| `nuxt` | 4.7.0 | 0 | 0 | 2 | 0 |
| `valibot` | 1.5.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **364** | **30** | **0** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-002`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L411-L415) | 0 | 0 | 2 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 6 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 75 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 66 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 74 | 0 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 3 | 2 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 23 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 0 | 26 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 57 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 56 | 0 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `valibot`, `zod`, so their rules did not run.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/geist-mono`, `@fontsource-variable/onest`, `@nuxt/devtools`, `@nuxt/eslint-config`, `@nuxt/kit`, `@nuxt/module-builder`, `@nuxt/schema`, `@nuxt/test-utils`, `@types/node`, `@vitest/coverage-v8`, `@vue/test-utils`, `arktype`, `changelogen`, `destr`, `eslint`, `h3`, `nitro`, `nitropack`, `typescript`, `vitepress`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/billymaulana/nuxt-actions.git
cd nuxt-actions
git checkout 9b9ea46530d9a6b32c27da4c98fd9f5d4ce11058
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
