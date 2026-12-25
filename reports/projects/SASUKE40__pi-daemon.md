# SASUKE40/pi-daemon

The scan reported no problems. 13 of the 367 checks stayed open.

| | |
|---|---|
| Project | [SASUKE40/pi-daemon](https://github.com/SASUKE40/pi-daemon), "Long-running Pi coding agent with a mobile web UI secured by Tailscale Serve or Cloudflare Access" |
| Commit | [`f03370e`](https://github.com/SASUKE40/pi-daemon/tree/f03370e230fa75b8bcdf681cdeab99d1542fdc20) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 52 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 367 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 307 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 47 | The rule does not concern this place or the installed version |
| **Total** | **367** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [SASUKE40__pi-daemon.csv](SASUKE40__pi-daemon.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **13** | |

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [src/web.ts:64](https://github.com/SASUKE40/pi-daemon/blob/f03370e230fa75b8bcdf681cdeab99d1542fdc20/src/web.ts#L64) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [src/web.ts:65](https://github.com/SASUKE40/pi-daemon/blob/f03370e230fa75b8bcdf681cdeab99d1542fdc20/src/web.ts#L65) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [src/web.ts:95](https://github.com/SASUKE40/pi-daemon/blob/f03370e230fa75b8bcdf681cdeab99d1542fdc20/src/web.ts#L95) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-016` | [src/web.ts:64](https://github.com/SASUKE40/pi-daemon/blob/f03370e230fa75b8bcdf681cdeab99d1542fdc20/src/web.ts#L64) | Cannot verify fastify#default bodyLimit |
| 5 | `FASTIFY-016` | [src/web.ts:65](https://github.com/SASUKE40/pi-daemon/blob/f03370e230fa75b8bcdf681cdeab99d1542fdc20/src/web.ts#L65) | Cannot verify fastify#default bodyLimit |
| 6 | `FASTIFY-016` | [src/web.ts:74](https://github.com/SASUKE40/pi-daemon/blob/f03370e230fa75b8bcdf681cdeab99d1542fdc20/src/web.ts#L74) | Cannot verify fastify#default bodyLimit |
| 7 | `FASTIFY-016` | [src/web.ts:84](https://github.com/SASUKE40/pi-daemon/blob/f03370e230fa75b8bcdf681cdeab99d1542fdc20/src/web.ts#L84) | Cannot verify fastify#default bodyLimit |
| 8 | `FASTIFY-016` | [src/web.ts:95](https://github.com/SASUKE40/pi-daemon/blob/f03370e230fa75b8bcdf681cdeab99d1542fdc20/src/web.ts#L95) | Cannot verify fastify#default bodyLimit |
| 9 | `FASTIFY-021` | [src/web.ts:64](https://github.com/SASUKE40/pi-daemon/blob/f03370e230fa75b8bcdf681cdeab99d1542fdc20/src/web.ts#L64) | Cannot verify fastify#default schema.body |
| 10 | `FASTIFY-021` | [src/web.ts:65](https://github.com/SASUKE40/pi-daemon/blob/f03370e230fa75b8bcdf681cdeab99d1542fdc20/src/web.ts#L65) | Cannot verify fastify#default schema.body |
| 11 | `JOSE-007` | [src/auth.ts:53](https://github.com/SASUKE40/pi-daemon/blob/f03370e230fa75b8bcdf681cdeab99d1542fdc20/src/auth.ts#L53) | A condition decides whether jose#createRemoteJWKSet runs |
| 12 | `JOSE-009` | [src/auth.ts:53](https://github.com/SASUKE40/pi-daemon/blob/f03370e230fa75b8bcdf681cdeab99d1542fdc20/src/auth.ts#L53) | A condition decides whether jose#createRemoteJWKSet runs |
| 13 | `REACT-DOM-001` | [web/app.tsx:1818](https://github.com/SASUKE40/pi-daemon/blob/f03370e230fa75b8bcdf681cdeab99d1542fdc20/web/app.tsx#L1818) | A condition decides whether react-dom/client#createRoot runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.1 | 0 | 163 | 0 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 95 | 0 | 15 |
| `fastify` | 5.11.2 | 0 | 10 | 10 | 12 |
| `react` | 19.2.8 | 0 | 28 | 0 | 0 |
| `vitest` | 3.2.7 | 0 | 0 | 0 | 19 |
| `jose` | 6.1.0 | 0 | 11 | 2 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 1 | 0 |
| `vite` | 7.3.6 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **307** | **13** | **47** |

<details>
<summary>Results by rule (43 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 2 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 2 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 6 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 3 | 3 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 6 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 1 | 5 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 2 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 2 | 0 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 2 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 5 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 2 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 8 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 15 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 15 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 15 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 15 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 17 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 32 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 15 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 45 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 27 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 13 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 3 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 2 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 13 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 8 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 8 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 13 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 30 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 14 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 3 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 7.3.6 (rules cover 8.x), `vitest` 3.2.7 (rules cover 5.x).
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@earendil-works/pi-ai`, `@earendil-works/pi-coding-agent`, `@fastify/multipart`, `@fastify/static`, `@fastify/websocket`, `@lobehub/icons-static-svg`, `@testing-library/dom`, `@types/node`, `@types/qrcode-terminal`, `@types/react`, `@types/react-dom`, `@types/web-push`, `@types/ws`, `@vitest/coverage-v8`, `jsdom`, `marked`, `qrcode-terminal`, `streamdown`, `tsx`, `typebox`, `typescript`, `web-push`, `wrangler`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/SASUKE40/pi-daemon.git
cd pi-daemon
git checkout f03370e230fa75b8bcdf681cdeab99d1542fdc20
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
