# PaperMC/patch-roulette

The scan reported no problems. 27 of the 52 checks stayed open.

| | |
|---|---|
| Project | [PaperMC/patch-roulette](https://github.com/PaperMC/patch-roulette) |
| Commit | [`edeb1f0`](https://github.com/PaperMC/patch-roulette/tree/edeb1f028aee778a01700a62c0c0a4cae3621c64) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 25 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 52 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 18 | The code follows the rule |
| Open | 27 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **52** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [PaperMC__patch-roulette.csv](PaperMC__patch-roulette.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 27 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **27** | |

<details>
<summary>All 27 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/lib/server/patch-roulette.ts:59](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/patch-roulette.ts#L59) | Cannot verify valibot#parse ~run |
| 2 | `VALIBOT-006` | [src/lib/server/patch-roulette.ts:425](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/patch-roulette.ts#L425) | Cannot verify valibot#parse ~run |
| 3 | `VALIBOT-006` | [src/lib/server/patch-roulette.ts:443](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/patch-roulette.ts#L443) | Cannot verify valibot#parse ~run |
| 4 | `VALIBOT-007` | [src/lib/domain.ts:6](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/domain.ts#L6) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [src/lib/domain.ts:7](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/domain.ts#L7) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [src/lib/schemas.ts:3](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/schemas.ts#L3) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [src/lib/schemas.ts:5](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/schemas.ts#L5) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/lib/server/api.ts:27](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/api.ts#L27) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [src/lib/server/api.ts:63](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/api.ts#L63) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/lib/server/api.ts:138](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/api.ts#L138) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [src/lib/server/api.ts:145](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/api.ts#L145) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-008` | [src/lib/domain.ts:6](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/domain.ts#L6) | Unresolved argument of valibot#pipe |
| 13 | `VALIBOT-008` | [src/lib/domain.ts:7](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/domain.ts#L7) | Unresolved argument of valibot#pipe |
| 14 | `VALIBOT-008` | [src/lib/schemas.ts:3](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/schemas.ts#L3) | Unresolved argument of valibot#pipe |
| 15 | `VALIBOT-008` | [src/lib/schemas.ts:5](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/schemas.ts#L5) | Unresolved argument of valibot#pipe |
| 16 | `VALIBOT-008` | [src/lib/server/api.ts:27](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/api.ts#L27) | Unresolved argument of valibot#pipe |
| 17 | `VALIBOT-008` | [src/lib/server/api.ts:63](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/api.ts#L63) | Unresolved argument of valibot#pipe |
| 18 | `VALIBOT-008` | [src/lib/server/api.ts:138](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/api.ts#L138) | Unresolved argument of valibot#pipe |
| 19 | `VALIBOT-008` | [src/lib/server/api.ts:145](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/api.ts#L145) | Unresolved argument of valibot#pipe |
| 20 | `VALIBOT-011` | [src/lib/domain.ts:9](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/domain.ts#L9) | Unresolved argument of valibot#picklist |
| 21 | `VALIBOT-015` | [src/lib/domain.ts:29](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/domain.ts#L29) | Cannot verify valibot#nullable ~run |
| 22 | `VALIBOT-015` | [src/lib/domain.ts:58](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/domain.ts#L58) | Cannot verify valibot#array ~run |
| 23 | `VALIBOT-015` | [src/lib/server/api.ts:27](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/api.ts#L27) | Cannot verify valibot#array ~run |
| 24 | `VALIBOT-015` | [src/lib/server/api.ts:136](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/api.ts#L136) | Cannot verify valibot#array ~run |
| 25 | `VALIBOT-015` | [src/lib/server/api.ts:145](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/api.ts#L145) | Cannot verify valibot#array ~run |
| 26 | `VALIBOT-015` | [src/lib/server/patch-roulette.ts:59](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/patch-roulette.ts#L59) | Cannot verify valibot#array ~run |
| 27 | `VALIBOT-015` | [src/lib/server/patch-roulette.ts:443](https://github.com/PaperMC/patch-roulette/blob/edeb1f028aee778a01700a62c0c0a4cae3621c64/src/lib/server/patch-roulette.ts#L443) | Cannot verify valibot#array ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.4.2 | 0 | 18 | 27 | 0 |
| `drizzle-orm` | 1.0.0-rc.4 | 0 | 0 | 0 | 4 |
| `@sveltejs/kit` | 2.70.3 | 0 | 0 | 0 | 2 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 1 |
| `hono` | 4.13.3 | 0 | 0 | 0 | 0 |
| `svelte` | 5.56.10 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **18** | **27** | **7** |

<details>
<summary>Results by rule (11 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 4 |
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 2 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 3 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 8 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 8 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 3 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 0 | 1 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 7 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 14 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.70.3 (rules cover 3.x), `drizzle-orm` 1.0.0-rc.4 (rules cover 0.x), `hono` 4.13.3 (rules cover 5.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `svelte`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/vitest-plugin`, `@cloudflare/workers-types`, `@fontsource-variable/inter`, `@hono/valibot-validator`, `@sveltejs/adapter-cloudflare`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@tanstack/svelte-query`, `@tanstack/svelte-table`, `bcryptjs`, `bits-ui`, `concurrently`, `drizzle-kit`, `echarts`, `kumo-svelte`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `phosphor-svelte`, `runed`, `svelte-check-native`, `svelte-toolbelt`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/PaperMC/patch-roulette.git
cd patch-roulette
git checkout edeb1f028aee778a01700a62c0c0a4cae3621c64
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
