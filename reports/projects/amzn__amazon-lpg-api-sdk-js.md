# amzn/amazon-lpg-api-sdk-js

The scan reported no problems. 9 of the 57 checks stayed open.

| | |
|---|---|
| Project | [amzn/amazon-lpg-api-sdk-js](https://github.com/amzn/amazon-lpg-api-sdk-js), "TypeScript SDK for the Amazon Lending Partner Gateway (LPG) API" |
| Commit | [`8f04a02`](https://github.com/amzn/amazon-lpg-api-sdk-js/tree/8f04a02baf8ef7cc744b2e752da94e06a8370376) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 93 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 57 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 48 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **57** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [amzn__amazon-lpg-api-sdk-js.csv](amzn__amazon-lpg-api-sdk-js.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-003` | [test/client-bank-verification.test.ts:58](https://github.com/amzn/amazon-lpg-api-sdk-js/blob/8f04a02baf8ef7cc744b2e752da94e06a8370376/test/client-bank-verification.test.ts#L58) | Unresolved argument of jose#CompactSign |
| 2 | `JOSE-003` | [test/client-bank-verification.test.ts:196](https://github.com/amzn/amazon-lpg-api-sdk-js/blob/8f04a02baf8ef7cc744b2e752da94e06a8370376/test/client-bank-verification.test.ts#L196) | Unresolved argument of jose#CompactSign |
| 3 | `JOSE-003` | [test/envelope.test.ts:383](https://github.com/amzn/amazon-lpg-api-sdk-js/blob/8f04a02baf8ef7cc744b2e752da94e06a8370376/test/envelope.test.ts#L383) | Unresolved argument of jose#CompactSign |
| 4 | `JOSE-003` | [test/setup/amazon-side.ts:101](https://github.com/amzn/amazon-lpg-api-sdk-js/blob/8f04a02baf8ef7cc744b2e752da94e06a8370376/test/setup/amazon-side.ts#L101) | Unresolved argument of jose#CompactSign |
| 5 | `JOSE-004` | [test/client-bank-verification.test.ts:61](https://github.com/amzn/amazon-lpg-api-sdk-js/blob/8f04a02baf8ef7cc744b2e752da94e06a8370376/test/client-bank-verification.test.ts#L61) | Unresolved argument of jose#CompactEncrypt |
| 6 | `JOSE-004` | [test/client-bank-verification.test.ts:199](https://github.com/amzn/amazon-lpg-api-sdk-js/blob/8f04a02baf8ef7cc744b2e752da94e06a8370376/test/client-bank-verification.test.ts#L199) | Unresolved argument of jose#CompactEncrypt |
| 7 | `JOSE-004` | [test/envelope.test.ts:299](https://github.com/amzn/amazon-lpg-api-sdk-js/blob/8f04a02baf8ef7cc744b2e752da94e06a8370376/test/envelope.test.ts#L299) | Unresolved argument of jose#CompactEncrypt |
| 8 | `JOSE-004` | [test/envelope.test.ts:340](https://github.com/amzn/amazon-lpg-api-sdk-js/blob/8f04a02baf8ef7cc744b2e752da94e06a8370376/test/envelope.test.ts#L340) | Unresolved argument of jose#CompactEncrypt |
| 9 | `JOSE-004` | [test/setup/amazon-side.ts:104](https://github.com/amzn/amazon-lpg-api-sdk-js/blob/8f04a02baf8ef7cc744b2e752da94e06a8370376/test/setup/amazon-side.ts#L104) | Unresolved argument of jose#CompactEncrypt |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.0 | 0 | 38 | 0 | 0 |
| `jose` | 6.2.17 | 0 | 10 | 9 | 0 |
| **Total** | | **0** | **48** | **9** | **0** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-003`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jws/flattened/sign.ts#L43-L46) | 0 | 0 | 4 | 0 |
| [`JOSE-004`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44) | 0 | 0 | 5 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 10 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 6 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 15 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 8 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/credential-providers`, `@eslint/js`, `@microsoft/api-extractor`, `@smithy/signature-v4`, `@types/node`, `@vitest/coverage-v8`, `eslint`, `globals`, `prettier`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/amzn/amazon-lpg-api-sdk-js.git
cd amazon-lpg-api-sdk-js
git checkout 8f04a02baf8ef7cc744b2e752da94e06a8370376
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
