# beeequeue/isthepatchout

The scan reported no problems. 18 of the 40 checks stayed open.

| | |
|---|---|
| Project | [beeequeue/isthepatchout](https://github.com/beeequeue/isthepatchout) |
| Commit | [`ce62c29`](https://github.com/beeequeue/isthepatchout/tree/ce62c29bf543757b417cdf80cc28dcdffab9ad3a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 24 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 40 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 22 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **40** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [beeequeue__isthepatchout.csv](beeequeue__isthepatchout.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 17 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTEKIT-002` | [src/routes/callback/discord/+server.ts:22](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/routes/callback/discord/%2Bserver.ts#L22) | A condition decides whether @sveltejs/kit#error runs |
| 2 | `VALIBOT-006` | [src/routes/callback/discord/+server.ts:20](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/routes/callback/discord/%2Bserver.ts#L20) | Cannot verify valibot#safeParse ~run |
| 3 | `VALIBOT-007` | [src/env.ts:6](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/env.ts#L6) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [src/env.ts:12](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/env.ts#L12) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [src/routes/callback/discord/+server.ts:12](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/routes/callback/discord/%2Bserver.ts#L12) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [src/routes/subscription.remote.ts:6](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/routes/subscription.remote.ts#L6) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [src/routes/subscription.remote.ts:11](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/routes/subscription.remote.ts#L11) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/routes/subscription.remote.ts:12](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/routes/subscription.remote.ts#L12) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-008` | [src/env.ts:6](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/env.ts#L6) | Unresolved argument of valibot#pipe |
| 10 | `VALIBOT-008` | [src/env.ts:12](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/env.ts#L12) | Unresolved argument of valibot#pipe |
| 11 | `VALIBOT-008` | [src/routes/callback/discord/+server.ts:12](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/routes/callback/discord/%2Bserver.ts#L12) | Unresolved argument of valibot#pipe |
| 12 | `VALIBOT-008` | [src/routes/subscription.remote.ts:6](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/routes/subscription.remote.ts#L6) | Unresolved argument of valibot#pipe |
| 13 | `VALIBOT-008` | [src/routes/subscription.remote.ts:11](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/routes/subscription.remote.ts#L11) | Unresolved argument of valibot#pipe |
| 14 | `VALIBOT-008` | [src/routes/subscription.remote.ts:12](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/routes/subscription.remote.ts#L12) | Unresolved argument of valibot#pipe |
| 15 | `VALIBOT-015` | [src/env.ts:20](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/env.ts#L20) | Cannot verify valibot#optional ~run |
| 16 | `VALIBOT-015` | [src/env.ts:23](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/env.ts#L23) | Cannot verify valibot#optional ~run |
| 17 | `VALIBOT-015` | [src/env.ts:28](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/env.ts#L28) | Cannot verify valibot#optional ~run |
| 18 | `VALIBOT-015` | [src/env.ts:31](https://github.com/beeequeue/isthepatchout/blob/ce62c29bf543757b417cdf80cc28dcdffab9ad3a/src/env.ts#L31) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.6.0 | 0 | 11 | 17 | 0 |
| `vitest` | 5.1.2 | 0 | 6 | 0 | 0 |
| `@sveltejs/kit` | 3.5.3 | 0 | 3 | 1 | 0 |
| `svelte` | 5.61.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **22** | **18** | **0** |

<details>
<summary>Results by rule (15 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 0 | 1 | 0 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 2 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 6 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 6 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 3 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 5 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 4 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 3 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 3 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antfu/eslint-config`, `@iconify-json/lucide`, `@iconify-json/simple-icons`, `@sveltejs/adapter-node`, `@sveltejs/vite-plugin-svelte`, `@tsconfig/node26`, `@tsconfig/strictest`, `@types/canvas-confetti`, `@types/node`, `@unocss/cli`, `@unocss/extractor-svelte`, `@unocss/preset-icons`, `@unocss/preset-web-fonts`, `@unocss/preset-wind3`, `@unocss/reset`, `@unocss/transformer-compile-class`, `@unocss/transformer-directives`, `@unocss/vite`, `alleviate`, `canvas-confetti`, `croner`, `dotaver`, `eslint`, `eslint-plugin-svelte`, `evlog`, `nano-staged`, `oxfmt`, `simple-git-hooks`, `sonda`, `strip-indent`, `svelte-check`, `typescript`, `web-push`, `xior`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/beeequeue/isthepatchout.git
cd isthepatchout
git checkout ce62c29bf543757b417cdf80cc28dcdffab9ad3a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
