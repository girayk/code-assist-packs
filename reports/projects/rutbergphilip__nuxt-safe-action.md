# rutbergphilip/nuxt-safe-action

The scan reported no problems. 18 of the 108 checks stayed open.

| | |
|---|---|
| Project | [rutbergphilip/nuxt-safe-action](https://github.com/rutbergphilip/nuxt-safe-action), "Type-safe Nuxt actions with advanced forms, declared business errors and mutation-driven query refresh" |
| Commit | [`ee9fcc4`](https://github.com/rutbergphilip/nuxt-safe-action/tree/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 80 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 108 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 21 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 69 | The rule does not concern this place or the installed version |
| **Total** | **108** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [rutbergphilip__nuxt-safe-action.csv](rutbergphilip__nuxt-safe-action.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-007` | [test/schema.test.ts:42](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/test/schema.test.ts#L42) | Cannot verify valibot#pipe ~run |
| 2 | `VALIBOT-007` | [test/schema.test.ts:43](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/test/schema.test.ts#L43) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-008` | [test/schema.test.ts:42](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/test/schema.test.ts#L42) | Unresolved argument of valibot#pipe |
| 4 | `VALIBOT-008` | [test/schema.test.ts:43](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/test/schema.test.ts#L43) | Unresolved argument of valibot#pipe |
| 5 | `VALIBOT-013` | [test/schema.test.ts:42](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/test/schema.test.ts#L42) | Unresolved argument of valibot#transform |
| 6 | `VALIBOT-013` | [test/schema.test.ts:43](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/test/schema.test.ts#L43) | Unresolved argument of valibot#transform |
| 7 | `VUE-010` | [src/runtime/composables/useAction.ts:199](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/src/runtime/composables/useAction.ts#L199) | Unresolved argument of vue#readonly |
| 8 | `VUE-010` | [src/runtime/composables/useAction.ts:200](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/src/runtime/composables/useAction.ts#L200) | Unresolved argument of vue#readonly |
| 9 | `VUE-010` | [src/runtime/composables/useAction.ts:200](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/src/runtime/composables/useAction.ts#L200) | Unresolved argument of vue#readonly |
| 10 | `VUE-010` | [src/runtime/composables/useAction.ts:201](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/src/runtime/composables/useAction.ts#L201) | Unresolved argument of vue#readonly |
| 11 | `VUE-010` | [src/runtime/composables/useAction.ts:202](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/src/runtime/composables/useAction.ts#L202) | Unresolved argument of vue#readonly |
| 12 | `VUE-010` | [src/runtime/composables/useAction.ts:203](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/src/runtime/composables/useAction.ts#L203) | Unresolved argument of vue#readonly |
| 13 | `VUE-010` | [src/runtime/composables/useAction.ts:204](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/src/runtime/composables/useAction.ts#L204) | Unresolved argument of vue#readonly |
| 14 | `VUE-010` | [src/runtime/composables/useAction.ts:204](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/src/runtime/composables/useAction.ts#L204) | Unresolved argument of vue#readonly |
| 15 | `VUE-010` | [src/runtime/composables/useFormAction.ts:203](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/src/runtime/composables/useFormAction.ts#L203) | Unresolved argument of vue#readonly |
| 16 | `VUE-010` | [src/runtime/composables/useFormAction.ts:205](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/src/runtime/composables/useFormAction.ts#L205) | Unresolved argument of vue#readonly |
| 17 | `VUE-010` | [src/runtime/composables/useOptimisticAction.ts:112](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/src/runtime/composables/useOptimisticAction.ts#L112) | Unresolved argument of vue#readonly |
| 18 | `YUP-002` | [test/yup.test.ts:91](https://github.com/rutbergphilip/nuxt-safe-action/blob/ee9fcc424f0c5686f4737afaf8d0d8a979bd180b/test/yup.test.ts#L91) | Unresolved argument of yup#array |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76 | 0 | 0 | 0 | 44 |
| `vue` | 3.5.28 | 0 | 19 | 11 | 0 |
| `vitest` | 4.0.18 | 0 | 0 | 0 | 17 |
| `yup` | 1.7.1 | 0 | 0 | 1 | 8 |
| `valibot` | 1.5.0 | 0 | 1 | 6 | 0 |
| `nuxt` | 4.3.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **21** | **18** | **69** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 2 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 2 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 0 | 2 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 10 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 5 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 19 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 0 | 11 | 0 |
| [`YUP-002`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/array.ts#L193-L198) | 0 | 0 | 1 | 0 |
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 0 | 4 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 0 | 0 | 4 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 15 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 26 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.0.18 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **Version not found.** The lock file does not show a usable version of `nuxt`, `zod`, so their rules did not run.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nuxt/devtools`, `@nuxt/eslint-config`, `@nuxt/kit`, `@nuxt/module-builder`, `@nuxt/schema`, `@nuxt/test-utils`, `@types/node`, `arktype`, `changelogen`, `docus`, `eslint`, `eslint-config-prettier`, `h3`, `nuxt-shiki`, `ofetch`, `typescript`, `vue-tsc`, `yup-min`, `zod3`, `zod4`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rutbergphilip/nuxt-safe-action.git
cd nuxt-safe-action
git checkout ee9fcc424f0c5686f4737afaf8d0d8a979bd180b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
