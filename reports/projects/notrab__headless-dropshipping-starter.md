# notrab/headless-dropshipping-starter

The scan reported no problems. 7 of the 49 checks stayed open.

| | |
|---|---|
| Project | [notrab/headless-dropshipping-starter](https://github.com/notrab/headless-dropshipping-starter) |
| Commit | [`c60d18b`](https://github.com/notrab/headless-dropshipping-starter/tree/c60d18b9475434431b64a9458df51cd5b7fb2b13) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 47 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 49 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 41 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **49** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [notrab__headless-dropshipping-starter.csv](notrab__headless-dropshipping-starter.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `STRIPE-002` | [src/lib/stripe.ts:6](https://github.com/notrab/headless-dropshipping-starter/blob/c60d18b9475434431b64a9458df51cd5b7fb2b13/src/lib/stripe.ts#L6) | Unresolved argument of stripe#default |
| 2 | `STRIPE-011` | [src/pages/api/stripe-webhook.ts:34](https://github.com/notrab/headless-dropshipping-starter/blob/c60d18b9475434431b64a9458df51cd5b7fb2b13/src/pages/api/stripe-webhook.ts#L34) | Unresolved argument of stripe#default |
| 3 | `STRIPE-012` | [src/pages/api/stripe-webhook.ts:34](https://github.com/notrab/headless-dropshipping-starter/blob/c60d18b9475434431b64a9458df51cd5b7fb2b13/src/pages/api/stripe-webhook.ts#L34) | Unresolved argument of stripe#default |
| 4 | `STRIPE-013` | [src/pages/api/stripe-webhook.ts:34](https://github.com/notrab/headless-dropshipping-starter/blob/c60d18b9475434431b64a9458df51cd5b7fb2b13/src/pages/api/stripe-webhook.ts#L34) | Unresolved argument of stripe#default |
| 5 | `STRIPE-019` | [src/actions/estimate-order.ts:61](https://github.com/notrab/headless-dropshipping-starter/blob/c60d18b9475434431b64a9458df51cd5b7fb2b13/src/actions/estimate-order.ts#L61) | A condition decides whether stripe#default runs |
| 6 | `STRIPE-019` | [src/lib/orders.ts:128](https://github.com/notrab/headless-dropshipping-starter/blob/c60d18b9475434431b64a9458df51cd5b7fb2b13/src/lib/orders.ts#L128) | A condition decides whether stripe#default runs |
| 7 | `STRIPE-019` | [src/pages/api/stripe-webhook.ts:73](https://github.com/notrab/headless-dropshipping-starter/blob/c60d18b9475434431b64a9458df51cd5b7fb2b13/src/pages/api/stripe-webhook.ts#L73) | A condition decides whether stripe#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 7.4.4 | 0 | 17 | 0 | 0 |
| `stripe` | 23.1.0 | 0 | 8 | 7 | 1 |
| `vitest` | 5.0.5 | 0 | 16 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **41** | **7** | **1** |

<details>
<summary>Results by rule (23 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 5 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 4 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-008`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L22-L67) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 5 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 1 | 0 | 0 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 1 | 0 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 1 | 0 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 1 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 1 | 0 | 0 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 1 | 0 | 0 |
| [`STRIPE-019`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 2 | 3 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 5 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 4 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 5 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@alpinejs/persist`, `@astrojs/alpinejs`, `@astrojs/check`, `@astrojs/netlify`, `@astrojs/node`, `@astrojs/vercel`, `@splidejs/splide`, `@stripe/stripe-js`, `@tailwindcss/forms`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@types/alpinejs`, `@types/alpinejs__persist`, `@types/node`, `alpinejs`, `astro-icon`, `clsx`, `tailwind-merge`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/notrab/headless-dropshipping-starter.git
cd headless-dropshipping-starter
git checkout c60d18b9475434431b64a9458df51cd5b7fb2b13
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
