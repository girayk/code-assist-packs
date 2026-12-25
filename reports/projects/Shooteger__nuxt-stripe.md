# Shooteger/nuxt-stripe

The scan reported no problems. 5 of the 33 checks stayed open.

| | |
|---|---|
| Project | [Shooteger/nuxt-stripe](https://github.com/Shooteger/nuxt-stripe), "Stripe integration for Nuxt — server-side and client-side composables for payments, Checkout, and Connect" |
| Commit | [`9c9add7`](https://github.com/Shooteger/nuxt-stripe/tree/9c9add7de3dea2da08391dd0ad9be3be448fd9a0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 23 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 33 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 28 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **33** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Shooteger__nuxt-stripe.csv](Shooteger__nuxt-stripe.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `STRIPE-002` | [src/runtime/server/services/useServerStripe.ts:38](https://github.com/Shooteger/nuxt-stripe/blob/9c9add7de3dea2da08391dd0ad9be3be448fd9a0/src/runtime/server/services/useServerStripe.ts#L38) | Unresolved condition argument of stripe#default |
| 2 | `STRIPE-003` | [src/runtime/server/services/useServerStripe.ts:38](https://github.com/Shooteger/nuxt-stripe/blob/9c9add7de3dea2da08391dd0ad9be3be448fd9a0/src/runtime/server/services/useServerStripe.ts#L38) | Unresolved argument of stripe#default |
| 3 | `STRIPE-008` | [src/runtime/server/services/useServerStripe.ts:38](https://github.com/Shooteger/nuxt-stripe/blob/9c9add7de3dea2da08391dd0ad9be3be448fd9a0/src/runtime/server/services/useServerStripe.ts#L38) | Unresolved condition argument of stripe#default |
| 4 | `STRIPE-009` | [src/runtime/server/services/useServerStripe.ts:38](https://github.com/Shooteger/nuxt-stripe/blob/9c9add7de3dea2da08391dd0ad9be3be448fd9a0/src/runtime/server/services/useServerStripe.ts#L38) | Cannot verify stripe#default authenticator, apiVersion, typescript, maxNetworkRetries, httpAgent, httpClient, timeout, host, port, protocol, telemetry, emitEven |
| 5 | `STRIPE-010` | [src/runtime/server/services/useServerStripe.ts:38](https://github.com/Shooteger/nuxt-stripe/blob/9c9add7de3dea2da08391dd0ad9be3be448fd9a0/src/runtime/server/services/useServerStripe.ts#L38) | Cannot verify stripe#default appInfo |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 26 | 0 | 0 |
| `stripe` | 23.3.0 | 0 | 1 | 5 | 0 |
| `nuxt` | 4.7.1 | 0 | 1 | 0 | 0 |
| `vue` | 3.5.47 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **28** | **5** | **0** |

<details>
<summary>Results by rule (12 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 1 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 1 | 0 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 1 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 12 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 7 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 3 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 3 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vue` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nuxt/devtools`, `@nuxt/eslint-config`, `@nuxt/kit`, `@nuxt/module-builder`, `@nuxt/schema`, `@nuxt/test-utils`, `@stripe/stripe-js`, `@types/node`, `@vue/test-utils`, `changelogen`, `defu`, `eslint`, `happy-dom`, `typescript`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Shooteger/nuxt-stripe.git
cd nuxt-stripe
git checkout 9c9add7de3dea2da08391dd0ad9be3be448fd9a0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
