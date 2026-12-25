# Takashi-Matsumura/oidc-demo

The scan reported no problems. 40 of the 392 checks stayed open.

| | |
|---|---|
| Project | [Takashi-Matsumura/oidc-demo](https://github.com/Takashi-Matsumura/oidc-demo) |
| Commit | [`92f6188`](https://github.com/Takashi-Matsumura/oidc-demo/tree/92f6188b31ccbae35ef4a97b6a9841723f7663c2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 45 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 392 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 118 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 234 | The rule does not concern this place or the installed version |
| **Total** | **392** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Takashi-Matsumura__oidc-demo.csv](Takashi-Matsumura__oidc-demo.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 13 | Another function builds it. |
| The call cannot be followed | 13 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 10 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **40** | |

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-005` | [app/lib/jwt-utils.ts:10](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/lib/jwt-utils.ts#L10) | Unresolved argument of jose#decodeJwt |
| 2 | `JOSE-011` | [app/lib/jwt-utils.ts:46](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/lib/jwt-utils.ts#L46) | Unresolved argument of jose#SignJWT |
| 3 | `JOSE-011` | [app/lib/oidc-provider.ts:290](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/lib/oidc-provider.ts#L290) | Unresolved argument of jose#SignJWT |
| 4 | `NEXT-FETCH-001` | [app/page.tsx:1](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [app/provider/clients/page.tsx:1](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/provider/clients/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [app/provider/consent/page.tsx:1](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/provider/consent/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [app/provider/page.tsx:1](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/provider/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [app/provider/users/page.tsx:1](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/provider/users/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-HANDLER-001` | [app/api/oidc/auth/route.ts:16](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/oidc/auth/route.ts#L16) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [app/api/oidc/callback/route.ts:11](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/oidc/callback/route.ts#L11) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [app/api/oidc/flow-log/route.ts:5](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/oidc/flow-log/route.ts#L5) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [app/api/oidc/logout/route.ts:5](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/oidc/logout/route.ts#L5) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [app/api/oidc/session/route.ts:5](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/oidc/session/route.ts#L5) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [app/api/oidc/userinfo/route.ts:10](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/oidc/userinfo/route.ts#L10) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [app/api/provider/.well-known/openid-configuration/route.ts:5](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/provider/.well-known/openid-configuration/route.ts#L5) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [app/api/provider/authorize/route.ts:23](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/provider/authorize/route.ts#L23) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [app/api/provider/consent/route.ts:18](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/provider/consent/route.ts#L18) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [app/api/provider/jwks/route.ts:5](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/provider/jwks/route.ts#L5) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [app/api/provider/register/route.ts:5](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/provider/register/route.ts#L5) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [app/api/provider/token/route.ts:25](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/provider/token/route.ts#L25) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [app/api/provider/userinfo/route.ts:9](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/provider/userinfo/route.ts#L9) | Unresolved result flow for GET |
| 22 | `NEXT-ISR-001` | [app/api/oidc/auth/route.ts:16](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/oidc/auth/route.ts#L16) | Unresolved invocation target |
| 23 | `NEXT-ISR-001` | [app/api/oidc/callback/route.ts:11](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/oidc/callback/route.ts#L11) | Unresolved invocation target |
| 24 | `NEXT-ISR-001` | [app/api/oidc/flow-log/route.ts:5](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/oidc/flow-log/route.ts#L5) | Unresolved invocation target |
| 25 | `NEXT-ISR-001` | [app/api/oidc/logout/route.ts:5](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/oidc/logout/route.ts#L5) | Unresolved invocation target |
| 26 | `NEXT-ISR-001` | [app/api/oidc/session/route.ts:5](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/oidc/session/route.ts#L5) | Unresolved invocation target |
| 27 | `NEXT-ISR-001` | [app/api/oidc/userinfo/route.ts:10](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/oidc/userinfo/route.ts#L10) | Unsupported invocation expression |
| 28 | `NEXT-ISR-001` | [app/api/provider/.well-known/openid-configuration/route.ts:5](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/provider/.well-known/openid-configuration/route.ts#L5) | Unsupported invocation expression |
| 29 | `NEXT-ISR-001` | [app/api/provider/authorize/route.ts:23](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/provider/authorize/route.ts#L23) | Unresolved invocation target |
| 30 | `NEXT-ISR-001` | [app/api/provider/consent/route.ts:18](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/provider/consent/route.ts#L18) | Unresolved invocation target |
| 31 | `NEXT-ISR-001` | [app/api/provider/jwks/route.ts:5](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/provider/jwks/route.ts#L5) | Unsupported invocation expression |
| 32 | `NEXT-ISR-001` | [app/api/provider/register/route.ts:5](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/provider/register/route.ts#L5) | Unresolved invocation target |
| 33 | `NEXT-ISR-001` | [app/api/provider/token/route.ts:25](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/provider/token/route.ts#L25) | Unsupported invocation expression |
| 34 | `NEXT-ISR-001` | [app/api/provider/userinfo/route.ts:9](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/api/provider/userinfo/route.ts#L9) | Unresolved invocation target |
| 35 | `NEXT-LINK-001` | [app/components/nav-sidebar.tsx:51](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/components/nav-sidebar.tsx#L51) | Cannot verify next/link#default href, as |
| 36 | `NEXT-RSC-001` | [app/page.tsx:1](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/page.tsx#L1) | Unresolved nested view calls |
| 37 | `NEXT-RSC-001` | [app/provider/clients/page.tsx:1](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/provider/clients/page.tsx#L1) | Unresolved nested view calls |
| 38 | `NEXT-RSC-001` | [app/provider/consent/page.tsx:1](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/provider/consent/page.tsx#L1) | Unresolved nested view calls |
| 39 | `NEXT-RSC-001` | [app/provider/page.tsx:1](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/provider/page.tsx#L1) | Unresolved nested view calls |
| 40 | `NEXT-RSC-001` | [app/provider/users/page.tsx:1](https://github.com/Takashi-Matsumura/oidc-demo/blob/92f6188b31ccbae35ef4a97b6a9841723f7663c2/app/provider/users/page.tsx#L1) | Unresolved nested view calls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.4 | 0 | 101 | 37 | 233 |
| `jose` | 6.2.2 | 0 | 7 | 3 | 1 |
| `react` | 19.2.4 | 0 | 10 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **118** | **40** | **234** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 1 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 2 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 4 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 74 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 25 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 74 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 10 | 0 | 16 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 5 | 5 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 12 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 13 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 13 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 13 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 13 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 23 | 5 | 5 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 13 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 26 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 12 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 7 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `eslint`, `eslint-config-next`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Takashi-Matsumura/oidc-demo.git
cd oidc-demo
git checkout 92f6188b31ccbae35ef4a97b6a9841723f7663c2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
