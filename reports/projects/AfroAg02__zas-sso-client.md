# AfroAg02/zas-sso-client

The scan reported no problems. 12 of the 537 checks stayed open.

| | |
|---|---|
| Project | [AfroAg02/zas-sso-client](https://github.com/AfroAg02/zas-sso-client), "Paquete SSO para Next.js con autenticación basada en tokens, manejo de sesión en cookies cifradas, refresco automático y control de permisos." |
| Commit | [`ba464dd`](https://github.com/AfroAg02/zas-sso-client/tree/ba464dd90c781412181f0844c05aae0820f23d96) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 61 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 537 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 81 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 444 | The rule does not concern this place or the installed version |
| **Total** | **537** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AfroAg02__zas-sso-client.csv](AfroAg02__zas-sso-client.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-004` | [dist/edge.mjs:47](https://github.com/AfroAg02/zas-sso-client/blob/ba464dd90c781412181f0844c05aae0820f23d96/dist/edge.mjs#L47) | Unresolved argument of jose#CompactEncrypt |
| 2 | `JOSE-004` | [dist/index.mjs:50](https://github.com/AfroAg02/zas-sso-client/blob/ba464dd90c781412181f0844c05aae0820f23d96/dist/index.mjs#L50) | Unresolved argument of jose#CompactEncrypt |
| 3 | `JOSE-004` | [dist/lib/crypto.js:226](https://github.com/AfroAg02/zas-sso-client/blob/ba464dd90c781412181f0844c05aae0820f23d96/dist/lib/crypto.js#L226) | Unresolved argument of jose#CompactEncrypt |
| 4 | `JOSE-004` | [playground/bench-crypto.mjs:60](https://github.com/AfroAg02/zas-sso-client/blob/ba464dd90c781412181f0844c05aae0820f23d96/playground/bench-crypto.mjs#L60) | Unresolved argument of jose#CompactEncrypt |
| 5 | `JOSE-004` | [src/\_\_tests\_\_/crypto.test.ts:51](https://github.com/AfroAg02/zas-sso-client/blob/ba464dd90c781412181f0844c05aae0820f23d96/src/__tests__/crypto.test.ts#L51) | Unresolved argument of jose#CompactEncrypt |
| 6 | `JOSE-004` | [src/lib/crypto.ts:280](https://github.com/AfroAg02/zas-sso-client/blob/ba464dd90c781412181f0844c05aae0820f23d96/src/lib/crypto.ts#L280) | Unresolved argument of jose#CompactEncrypt |
| 7 | `TQ-QUERY-012` | [dist/index.mjs:691](https://github.com/AfroAg02/zas-sso-client/blob/ba464dd90c781412181f0844c05aae0820f23d96/dist/index.mjs#L691) | Cannot verify @tanstack/react-query#useQuery enabled |
| 8 | `TQ-QUERY-012` | [dist/index.mjs:700](https://github.com/AfroAg02/zas-sso-client/blob/ba464dd90c781412181f0844c05aae0820f23d96/dist/index.mjs#L700) | Cannot verify @tanstack/react-query#useQuery enabled |
| 9 | `TQ-QUERY-012` | [dist/permissions-control/hooks.js:10](https://github.com/AfroAg02/zas-sso-client/blob/ba464dd90c781412181f0844c05aae0820f23d96/dist/permissions-control/hooks.js#L10) | Cannot verify @tanstack/react-query#useQuery enabled |
| 10 | `TQ-QUERY-012` | [dist/permissions-control/hooks.js:23](https://github.com/AfroAg02/zas-sso-client/blob/ba464dd90c781412181f0844c05aae0820f23d96/dist/permissions-control/hooks.js#L23) | Cannot verify @tanstack/react-query#useQuery enabled |
| 11 | `TQ-QUERY-012` | [src/permissions-control/hooks.ts:20](https://github.com/AfroAg02/zas-sso-client/blob/ba464dd90c781412181f0844c05aae0820f23d96/src/permissions-control/hooks.ts#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 12 | `TQ-QUERY-012` | [src/permissions-control/hooks.ts:41](https://github.com/AfroAg02/zas-sso-client/blob/ba464dd90c781412181f0844c05aae0820f23d96/src/permissions-control/hooks.ts#L41) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.0.8 | 0 | 0 | 0 | 434 |
| `@tanstack/react-query` | 5.90.12 | 0 | 42 | 6 | 0 |
| `react` | 19.2.1 | 0 | 33 | 0 | 0 |
| `jose` | 6.1.3 | 0 | 6 | 6 | 0 |
| `vitest` | 4.0.18 | 0 | 0 | 0 | 10 |
| `@vitejs/plugin-react` | 5.1.3 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **81** | **12** | **444** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-004`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44) | 0 | 0 | 6 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 6 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 217 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 217 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 20 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 7 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.1.3 (rules cover 6.x), `vitest` 4.0.18 (rules cover 5.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 5 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `@types/react`, `jsdom`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AfroAg02/zas-sso-client.git
cd zas-sso-client
git checkout ba464dd90c781412181f0844c05aae0820f23d96
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
