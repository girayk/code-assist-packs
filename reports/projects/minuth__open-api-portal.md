# minuth/open-api-portal

The scan reported no problems. 40 of the 255 checks stayed open.

| | |
|---|---|
| Project | [minuth/open-api-portal](https://github.com/minuth/open-api-portal), "Centralized OpenAPI management portal built with Hono, Hono JSX, HTMX, and Alpine.js" |
| Commit | [`333f883`](https://github.com/minuth/open-api-portal/tree/333f88350c65ddd0bb24c62592b2ba20aa8d54a3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 101 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 255 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 210 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **255** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [minuth__open-api-portal.csv](minuth__open-api-portal.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 29 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 11 | It is added in a way that the source does not show completely. |
| **Total** | **40** | |

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-006` | [src/services/scm-service.ts:275](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/services/scm-service.ts#L275) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 2 | `DRIZZLE-018` | [src/services/scm-service.ts:313](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/services/scm-service.ts#L313) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 3 | `DRIZZLE-018` | [src/services/user-service.ts:58](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/services/user-service.ts#L58) | Unresolved argument of drizzle-orm/better-sqlite3#drizzle |
| 4 | `JOSE-002` | [src/mock/keys.ts:64](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/mock/keys.ts#L64) | Unresolved argument of jose#importJWK |
| 5 | `JOSE-002` | [src/services/jose-engine.ts:829](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/services/jose-engine.ts#L829) | A condition decides whether jose#importJWK runs |
| 6 | `JOSE-002` | [src/services/jose-engine.ts:903](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/services/jose-engine.ts#L903) | A condition decides whether jose#importJWK runs |
| 7 | `JOSE-002` | [test/mock-api-test.ts:34](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L34) | Unresolved argument of jose#importJWK |
| 8 | `JOSE-003` | [src/mock/routes/public-routes.ts:46](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/mock/routes/public-routes.ts#L46) | Unresolved argument of jose#CompactSign |
| 9 | `JOSE-003` | [src/services/jose-engine.ts:48](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/services/jose-engine.ts#L48) | Unresolved argument of jose#CompactSign |
| 10 | `JOSE-003` | [test/mock-api-test.ts:115](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L115) | Unresolved argument of jose#CompactSign |
| 11 | `JOSE-003` | [test/mock-api-test.ts:135](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L135) | Unresolved argument of jose#CompactSign |
| 12 | `JOSE-003` | [test/mock-api-test.ts:165](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L165) | Unresolved argument of jose#CompactSign |
| 13 | `JOSE-003` | [test/mock-api-test.ts:187](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L187) | Unresolved argument of jose#CompactSign |
| 14 | `JOSE-003` | [test/mock-api-test.ts:208](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L208) | Unresolved argument of jose#CompactSign |
| 15 | `JOSE-003` | [test/mock-api-test.ts:362](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L362) | Unresolved argument of jose#CompactSign |
| 16 | `JOSE-003` | [test/mock-api-test.ts:392](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L392) | Unresolved argument of jose#CompactSign |
| 17 | `JOSE-003` | [test/mock-api-test.ts:407](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L407) | Unresolved argument of jose#CompactSign |
| 18 | `JOSE-003` | [test/mock-api-test.ts:427](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L427) | Unresolved argument of jose#CompactSign |
| 19 | `JOSE-004` | [src/mock/routes/public-routes.ts:51](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/mock/routes/public-routes.ts#L51) | Unresolved argument of jose#CompactEncrypt |
| 20 | `JOSE-004` | [src/services/jose-engine.ts:102](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/services/jose-engine.ts#L102) | Unresolved argument of jose#CompactEncrypt |
| 21 | `JOSE-004` | [test/mock-api-test.ts:233](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L233) | Unresolved argument of jose#CompactEncrypt |
| 22 | `JOSE-004` | [test/mock-api-test.ts:253](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L253) | Unresolved argument of jose#CompactEncrypt |
| 23 | `JOSE-004` | [test/mock-api-test.ts:271](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L271) | Unresolved argument of jose#CompactEncrypt |
| 24 | `JOSE-004` | [test/mock-api-test.ts:291](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L291) | Unresolved argument of jose#CompactEncrypt |
| 25 | `JOSE-004` | [test/mock-api-test.ts:310](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L310) | Unresolved argument of jose#CompactEncrypt |
| 26 | `JOSE-004` | [test/mock-api-test.ts:333](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L333) | Unresolved argument of jose#CompactEncrypt |
| 27 | `JOSE-004` | [test/mock-api-test.ts:367](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L367) | Unresolved argument of jose#CompactEncrypt |
| 28 | `JOSE-004` | [test/mock-api-test.ts:382](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L382) | Unresolved argument of jose#CompactEncrypt |
| 29 | `JOSE-004` | [test/mock-api-test.ts:411](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/test/mock-api-test.ts#L411) | Unresolved argument of jose#CompactEncrypt |
| 30 | `JOSE-005` | [scratch/test-mode-both-decoupled.ts:85](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/scratch/test-mode-both-decoupled.ts#L85) | Unresolved argument of jose#decodeJwt |
| 31 | `JOSE-005` | [scratch/test-mode-both-decoupled.ts:126](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/scratch/test-mode-both-decoupled.ts#L126) | Unresolved argument of jose#decodeJwt |
| 32 | `JOSE-005` | [scratch/test-mode-both-decoupled.ts:179](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/scratch/test-mode-both-decoupled.ts#L179) | Unresolved argument of jose#decodeJwt |
| 33 | `JOSE-005` | [scratch/test-mode-both-decoupled.ts:217](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/scratch/test-mode-both-decoupled.ts#L217) | Unresolved argument of jose#decodeJwt |
| 34 | `JOSE-005` | [src/mock/routes/auth-routes.ts:98](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/mock/routes/auth-routes.ts#L98) | A condition decides whether jose#decodeJwt runs |
| 35 | `JOSE-005` | [src/services/jose-engine.ts:753](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/services/jose-engine.ts#L753) | A condition decides whether jose#decodeJwt runs |
| 36 | `JOSE-005` | [src/services/jose-engine.ts:798](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/services/jose-engine.ts#L798) | A condition decides whether jose#decodeJwt runs |
| 37 | `JOSE-007` | [src/services/jose-engine.ts:716](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/services/jose-engine.ts#L716) | A condition decides whether jose#createRemoteJWKSet runs |
| 38 | `JOSE-009` | [src/services/jose-engine.ts:716](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/services/jose-engine.ts#L716) | A condition decides whether jose#createRemoteJWKSet runs |
| 39 | `JOSE-010` | [src/services/jose-engine.ts:829](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/services/jose-engine.ts#L829) | A condition decides whether jose#importJWK runs |
| 40 | `JOSE-010` | [src/services/jose-engine.ts:903](https://github.com/minuth/open-api-portal/blob/333f88350c65ddd0bb24c62592b2ba20aa8d54a3/src/services/jose-engine.ts#L903) | A condition decides whether jose#importJWK runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.2 | 0 | 165 | 3 | 0 |
| `jose` | 6.2.10 | 0 | 45 | 37 | 2 |
| `hono` | 4.13.1 | 0 | 0 | 0 | 3 |
| **Total** | | **0** | **210** | **40** | **5** |

<details>
<summary>Results by rule (15 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 11 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 10 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 134 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 10 | 2 | 0 |
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 0 | 3 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 4 | 0 |
| [`JOSE-003`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jws/flattened/sign.ts#L43-L46) | 0 | 0 | 11 | 0 |
| [`JOSE-004`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44) | 0 | 0 | 11 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 7 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 1 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 2 | 2 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 43 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.1 (rules cover 5.x).
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hono/node-server`, `@modelcontextprotocol/sdk`, `@types/better-sqlite3`, `@types/js-yaml`, `@types/node`, `@types/sanitize-html`, `ajv`, `ajv-formats`, `better-sqlite3`, `drizzle-kit`, `js-yaml`, `marked`, `sanitize-html`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/minuth/open-api-portal.git
cd open-api-portal
git checkout 333f88350c65ddd0bb24c62592b2ba20aa8d54a3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
