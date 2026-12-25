# Bitpify/Bitpify

The scan reported no problems. 10 of the 19 checks stayed open.

| | |
|---|---|
| Project | [Bitpify/Bitpify](https://github.com/Bitpify/Bitpify), "Bitcoin-only store back office on Cloudflare Workers: admin, customer accounts, BTCPay invoices, sealed customer data." |
| Commit | [`da9e2cb`](https://github.com/Bitpify/Bitpify/tree/da9e2cb0a08aa976902c6bbfe9b59cfec0ff4227) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 310 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 19 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 9 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **19** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Bitpify__Bitpify.csv](Bitpify__Bitpify.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **10** | |

<details>
<summary>All 10 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `HONO-016` | [src/lib/auth.ts:41](https://github.com/Bitpify/Bitpify/blob/da9e2cb0a08aa976902c6bbfe9b59cfec0ff4227/src/lib/auth.ts#L41) | Cannot verify hono/cookie#setCookie partitioned |
| 2 | `HONO-016` | [src/lib/auth.ts:191](https://github.com/Bitpify/Bitpify/blob/da9e2cb0a08aa976902c6bbfe9b59cfec0ff4227/src/lib/auth.ts#L191) | Cannot verify hono/cookie#setCookie partitioned |
| 3 | `HONO-016` | [src/lib/auth.ts:201](https://github.com/Bitpify/Bitpify/blob/da9e2cb0a08aa976902c6bbfe9b59cfec0ff4227/src/lib/auth.ts#L201) | Cannot verify hono/cookie#setCookie partitioned |
| 4 | `HONO-016` | [src/lib/auth.ts:223](https://github.com/Bitpify/Bitpify/blob/da9e2cb0a08aa976902c6bbfe9b59cfec0ff4227/src/lib/auth.ts#L223) | Cannot verify hono/cookie#setCookie partitioned |
| 5 | `HONO-016` | [src/lib/storefrontLock.ts:62](https://github.com/Bitpify/Bitpify/blob/da9e2cb0a08aa976902c6bbfe9b59cfec0ff4227/src/lib/storefrontLock.ts#L62) | Cannot verify hono/cookie#setCookie partitioned |
| 6 | `HONO-016` | [src/routes/account.tsx:260](https://github.com/Bitpify/Bitpify/blob/da9e2cb0a08aa976902c6bbfe9b59cfec0ff4227/src/routes/account.tsx#L260) | Cannot verify hono/cookie#setCookie partitioned |
| 7 | `HONO-016` | [src/routes/admin/index.tsx:269](https://github.com/Bitpify/Bitpify/blob/da9e2cb0a08aa976902c6bbfe9b59cfec0ff4227/src/routes/admin/index.tsx#L269) | Cannot verify hono/cookie#setCookie partitioned |
| 8 | `JOSE-007` | [src/lib/access.ts:46](https://github.com/Bitpify/Bitpify/blob/da9e2cb0a08aa976902c6bbfe9b59cfec0ff4227/src/lib/access.ts#L46) | A condition decides whether jose#createRemoteJWKSet runs |
| 9 | `JOSE-009` | [src/lib/access.ts:46](https://github.com/Bitpify/Bitpify/blob/da9e2cb0a08aa976902c6bbfe9b59cfec0ff4227/src/lib/access.ts#L46) | A condition decides whether jose#createRemoteJWKSet runs |
| 10 | `JOSE-011` | [test/access.test.ts:23](https://github.com/Bitpify/Bitpify/blob/da9e2cb0a08aa976902c6bbfe9b59cfec0ff4227/test/access.test.ts#L23) | Unresolved argument of jose#SignJWT |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `hono` | 5.0.2 | 0 | 1 | 7 | 0 |
| `jose` | 6.3.1 | 0 | 4 | 3 | 0 |
| `astro` | 7.5.1 | 0 | 4 | 0 | 0 |
| **Total** | | **0** | **9** | **10** | **0** |

<details>
<summary>Results by rule (11 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 1 | 0 | 0 |
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 7 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 3 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/markdown-remark`, `@astrojs/starlight`, `@cloudflare/workers-types`, `@simplewebauthn/server`, `@types/node`, `ajv`, `ajv-formats`, `axe-core`, `jsdom`, `miniflare`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Bitpify/Bitpify.git
cd Bitpify
git checkout da9e2cb0a08aa976902c6bbfe9b59cfec0ff4227
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
