# balazsorban44/openid-conformance-suite

The scan reported no problems. 54 of the 729 checks stayed open.

| | |
|---|---|
| Project | [balazsorban44/openid-conformance-suite](https://github.com/balazsorban44/openid-conformance-suite), "TypeScript port of the OpenID Foundation conformance suite (OpenID Connect Core OP and RP tests), driven by Playwright, runnable in GitHub Actions." |
| Commit | [`71b7dad`](https://github.com/balazsorban44/openid-conformance-suite/tree/71b7daddd46d6aa52d492509bb20d5edb4b55f16) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 217 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 729 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 186 | The code follows the rule |
| Open | 54 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 489 | The rule does not concern this place or the installed version |
| **Total** | **729** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [balazsorban44__openid-conformance-suite.csv](balazsorban44__openid-conformance-suite.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 14 | It comes from other components or from a condition. |
| An export or result cannot be read | 6 | Another function builds it. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **54** | |

<details>
<summary>All 54 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-002` | [src/op/jarm.test.ts:31](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/op/jarm.test.ts#L31) | Unresolved argument of jose#importJWK |
| 2 | `JOSE-002` | [src/suite/jose-jws.test.ts:100](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/suite/jose-jws.test.ts#L100) | Unresolved argument of jose#importJWK |
| 3 | `JOSE-002` | [src/suite/jose-jws.test.ts:116](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/suite/jose-jws.test.ts#L116) | Unresolved argument of jose#importJWK |
| 4 | `JOSE-002` | [src/suite/jose-jws.test.ts:118](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/suite/jose-jws.test.ts#L118) | Unresolved argument of jose#importJWK |
| 5 | `JOSE-002` | [src/suite/jose-jws.test.ts:128](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/suite/jose-jws.test.ts#L128) | Unresolved argument of jose#importJWK |
| 6 | `JOSE-002` | [src/suite/jose-jws.test.ts:135](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/suite/jose-jws.test.ts#L135) | Unresolved argument of jose#importJWK |
| 7 | `JOSE-002` | [src/suite/jose-jws.test.ts:151](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/suite/jose-jws.test.ts#L151) | Unresolved argument of jose#importJWK |
| 8 | `JOSE-002` | [targets/openid-client-rp/server.ts:96](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/targets/openid-client-rp/server.ts#L96) | Unresolved argument of jose#importJWK |
| 9 | `JOSE-003` | [src/suite/jose-jws.test.ts:101](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/suite/jose-jws.test.ts#L101) | Unresolved argument of jose#CompactSign |
| 10 | `JOSE-003` | [src/suite/jose-jws.ts:174](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/suite/jose-jws.ts#L174) | Unresolved argument of jose#CompactSign |
| 11 | `JOSE-005` | [src/rp/op.test.ts:127](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/rp/op.test.ts#L127) | Unresolved argument of jose#decodeJwt |
| 12 | `JOSE-005` | [src/rp/op.test.ts:150](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/rp/op.test.ts#L150) | Unresolved argument of jose#decodeJwt |
| 13 | `JOSE-005` | [targets/openid-client-rp/server.ts:204](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/targets/openid-client-rp/server.ts#L204) | Unresolved argument of jose#decodeJwt |
| 14 | `JOSE-005` | [targets/openid-client-rp/server.ts:996](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/targets/openid-client-rp/server.ts#L996) | A condition decides whether jose#decodeJwt runs |
| 15 | `JOSE-005` | [targets/openid-client-rp/server.ts:1026](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/targets/openid-client-rp/server.ts#L1026) | A condition decides whether jose#decodeJwt runs |
| 16 | `JOSE-005` | [targets/openid-client-rp/server.ts:1036](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/targets/openid-client-rp/server.ts#L1036) | A condition decides whether jose#decodeJwt runs |
| 17 | `JOSE-005` | [targets/openid-client-rp/server.ts:1569](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/targets/openid-client-rp/server.ts#L1569) | Unresolved argument of jose#decodeJwt |
| 18 | `JOSE-006` | [src/rp/jarm.test.ts:34](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/rp/jarm.test.ts#L34) | Cannot verify jose#createLocalJWKSet keys |
| 19 | `JOSE-006` | [src/rp/op.test.ts:88](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/rp/op.test.ts#L88) | Cannot verify jose#createLocalJWKSet keys |
| 20 | `JOSE-006` | [targets/openid-client-rp/server.ts:1125](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/targets/openid-client-rp/server.ts#L1125) | Cannot verify jose#createLocalJWKSet keys |
| 21 | `JOSE-010` | [src/op/jarm.test.ts:31](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/op/jarm.test.ts#L31) | Cannot verify jose#importJWK alg |
| 22 | `JOSE-010` | [src/suite/jose-jwk.ts:542](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/suite/jose-jwk.ts#L542) | Cannot verify jose#importJWK alg |
| 23 | `JOSE-010` | [src/suite/jose-jws.test.ts:100](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/suite/jose-jws.test.ts#L100) | Cannot verify jose#importJWK alg |
| 24 | `JOSE-010` | [targets/openid-client-rp/server.ts:96](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/targets/openid-client-rp/server.ts#L96) | Cannot verify jose#importJWK alg |
| 25 | `JOSE-011` | [src/op/jarm.test.ts:29](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/src/op/jarm.test.ts#L29) | Unresolved argument of jose#SignJWT |
| 26 | `NEXT-FETCH-001` | [ui/app/layout.tsx:1](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/layout.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-FETCH-001` | [ui/app/modules/\[testId\]/page.tsx:1](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/modules/%5BtestId%5D/page.tsx#L1) | Unresolved nested view calls |
| 28 | `NEXT-FETCH-001` | [ui/app/page.tsx:1](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/page.tsx#L1) | Unresolved nested view calls |
| 29 | `NEXT-FETCH-001` | [ui/app/plans/\[plan\]/page.tsx:1](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/plans/%5Bplan%5D/page.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-FETCH-001` | [ui/app/plans/page.tsx:1](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/plans/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-FETCH-001` | [ui/app/projects/\[name\]/page.tsx:1](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/projects/%5Bname%5D/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-FETCH-001` | [ui/app/runs/page.tsx:1](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/runs/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-HANDLER-001` | [ui/app/api/files/\[root\]/\[...path\]/route.ts:34](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/api/files/%5Broot%5D/%5B...path%5D/route.ts#L34) | Unresolved result flow for GET |
| 34 | `NEXT-HANDLER-001` | [ui/app/api/runs/\[id\]/events/route.ts:15](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/api/runs/%5Bid%5D/events/route.ts#L15) | Unresolved result flow for GET |
| 35 | `NEXT-HANDLER-001` | [ui/app/api/runs/\[id\]/route.ts:10](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/api/runs/%5Bid%5D/route.ts#L10) | Unresolved result flow for GET |
| 36 | `NEXT-HANDLER-001` | [ui/app/api/runs/\[id\]/route.ts:16](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/api/runs/%5Bid%5D/route.ts#L16) | Unresolved result flow for DELETE |
| 37 | `NEXT-HANDLER-001` | [ui/app/api/runs/route.ts:8](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/api/runs/route.ts#L8) | Unresolved result for GET |
| 38 | `NEXT-HANDLER-001` | [ui/app/api/runs/route.ts:15](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/api/runs/route.ts#L15) | Unresolved result flow for POST |
| 39 | `NEXT-ISR-001` | [ui/app/api/files/\[root\]/\[...path\]/route.ts:34](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/api/files/%5Broot%5D/%5B...path%5D/route.ts#L34) | Unresolved invocation target |
| 40 | `NEXT-ISR-001` | [ui/app/api/runs/\[id\]/route.ts:10](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/api/runs/%5Bid%5D/route.ts#L10) | Unresolved invocation target |
| 41 | `NEXT-ISR-001` | [ui/app/api/runs/\[id\]/route.ts:16](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/api/runs/%5Bid%5D/route.ts#L16) | Unsupported invocation path |
| 42 | `NEXT-ISR-001` | [ui/app/api/runs/route.ts:7](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/api/runs/route.ts#L7) | Unresolved invocation target |
| 43 | `NEXT-ISR-001` | [ui/app/api/runs/route.ts:15](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/api/runs/route.ts#L15) | Unsupported invocation path |
| 44 | `NEXT-LINK-001` | [ui/components/app-sidebar.tsx:81](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/components/app-sidebar.tsx#L81) | Cannot verify next/link#default href, as |
| 45 | `NEXT-LINK-001` | [ui/components/modules-table.tsx:53](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/components/modules-table.tsx#L53) | Cannot verify next/link#default href, as |
| 46 | `NEXT-LINK-001` | [ui/components/modules-table.tsx:110](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/components/modules-table.tsx#L110) | Cannot verify next/link#default href, as |
| 47 | `NEXT-LINK-001` | [ui/components/page-header.tsx:34](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/components/page-header.tsx#L34) | Cannot verify next/link#default href, as |
| 48 | `NEXT-RSC-001` | [ui/app/layout.tsx:1](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/layout.tsx#L1) | Unresolved nested view calls |
| 49 | `NEXT-RSC-001` | [ui/app/modules/\[testId\]/page.tsx:1](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/modules/%5BtestId%5D/page.tsx#L1) | Unresolved nested view calls |
| 50 | `NEXT-RSC-001` | [ui/app/page.tsx:1](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/page.tsx#L1) | Unresolved nested view calls |
| 51 | `NEXT-RSC-001` | [ui/app/plans/\[plan\]/page.tsx:1](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/plans/%5Bplan%5D/page.tsx#L1) | Unresolved nested view calls |
| 52 | `NEXT-RSC-001` | [ui/app/plans/page.tsx:1](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/plans/page.tsx#L1) | Unresolved nested view calls |
| 53 | `NEXT-RSC-001` | [ui/app/projects/\[name\]/page.tsx:1](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/projects/%5Bname%5D/page.tsx#L1) | Unresolved nested view calls |
| 54 | `NEXT-RSC-001` | [ui/app/runs/page.tsx:1](https://github.com/balazsorban44/openid-conformance-suite/blob/71b7daddd46d6aa52d492509bb20d5edb4b55f16/ui/app/runs/page.tsx#L1) | Unresolved nested view calls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.8 | 0 | 65 | 29 | 483 |
| `jose` | 6.2.12 | 0 | 53 | 25 | 6 |
| `react` | 19.3.0 | 0 | 40 | 0 | 0 |
| `vitest` | 5.0.3 | 0 | 28 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **186** | **54** | **489** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 1 | 8 | 0 |
| [`JOSE-003`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jws/flattened/sign.ts#L43-L46) | 0 | 0 | 2 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 7 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 3 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-008`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwk/thumbprint.ts#L70-L74) | 0 | 8 | 0 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 4 | 5 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 2 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 38 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 3 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 217 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 11 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 217 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 16 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 7 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 6 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 1 | 5 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 14 | 4 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 8 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 25 | 7 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 6 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 12 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 7 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 9 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 20 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 27 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@playwright/test`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `commander`, `geist`, `lucide-react`, `msw`, `oidc-provider`, `openid-client`, `oxfmt`, `oxlint`, `radix-ui`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/balazsorban44/openid-conformance-suite.git
cd openid-conformance-suite
git checkout 71b7daddd46d6aa52d492509bb20d5edb4b55f16
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
