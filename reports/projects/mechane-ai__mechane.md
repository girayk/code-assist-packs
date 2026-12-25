# mechane-ai/mechane

The scan reported no problems. 16 of the 295 checks stayed open.

| | |
|---|---|
| Project | [mechane-ai/mechane](https://github.com/mechane-ai/mechane) |
| Commit | [`d61cd77`](https://github.com/mechane-ai/mechane/tree/d61cd77dc30a84ea7430331eb69759e1bc4972f0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,250 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 295 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 277 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **295** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mechane-ai__mechane.csv](mechane-ai__mechane.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ANTHROPIC-008` | [workspaces/core/packages/node/guest/src/managed-work/installed-bash.ts:137](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/node/guest/src/managed-work/installed-bash.ts#L137) | Cannot verify @anthropic-ai/sdk/tools/agent-toolset/node#betaBashTool unrestrictedPaths |
| 2 | `ANTHROPIC-008` | [workspaces/core/packages/node/guest/src/managed-work/session-tools.ts:62](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/node/guest/src/managed-work/session-tools.ts#L62) | Cannot verify @anthropic-ai/sdk/tools/agent-toolset/node#betaAgentToolset20260401 unrestrictedPaths |
| 3 | `ANTHROPIC-008` | [workspaces/core/packages/node/smoke/src/managed-agents/recover-worker-effect.ts:96](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/node/smoke/src/managed-agents/recover-worker-effect.ts#L96) | Cannot verify @anthropic-ai/sdk/tools/agent-toolset/node#betaAgentToolset20260401 unrestrictedPaths |
| 4 | `ANTHROPIC-008` | [workspaces/core/packages/node/smoke/src/managed-agents/scoped-worker-delivers-tool-result.ts:126](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/node/smoke/src/managed-agents/scoped-worker-delivers-tool-result.ts#L126) | Cannot verify @anthropic-ai/sdk/tools/agent-toolset/node#betaAgentToolset20260401 unrestrictedPaths |
| 5 | `JOSE-005` | [workspaces/core/packages/worker/server/src/oidc/verification.ts:88](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/worker/server/src/oidc/verification.ts#L88) | Unresolved argument of jose#decodeJwt |
| 6 | `JOSE-006` | [workspaces/core/packages/worker/server/src/oidc/verification.ts:71](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/worker/server/src/oidc/verification.ts#L71) | A condition decides whether jose#createLocalJWKSet runs |
| 7 | `JOSE-006` | [workspaces/core/packages/worker/server/src/oidc/verification.ts:80](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/worker/server/src/oidc/verification.ts#L80) | Cannot verify jose#createLocalJWKSet keys |
| 8 | `REACT-013` | [workspaces/core/packages/browser/console/src/reads.ts:68](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/browser/console/src/reads.ts#L68) | Unresolved argument of react#useSyncExternalStore |
| 9 | `REACT-013` | [workspaces/core/packages/browser/console/src/reads.ts:74](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/browser/console/src/reads.ts#L74) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-013` | [workspaces/core/packages/browser/console/src/screens/data-status.tsx:8](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/browser/console/src/screens/data-status.tsx#L8) | Unresolved argument of react#useSyncExternalStore |
| 11 | `REACT-013` | [workspaces/core/packages/browser/console/src/screens/data-status.tsx:11](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/browser/console/src/screens/data-status.tsx#L11) | Unresolved argument of react#useSyncExternalStore |
| 12 | `REACT-013` | [workspaces/core/packages/browser/console/src/workspace.tsx:364](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/browser/console/src/workspace.tsx#L364) | Unresolved argument of react#useSyncExternalStore |
| 13 | `REACT-014` | [workspaces/core/packages/browser/console/src/screens/data-status.tsx:8](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/browser/console/src/screens/data-status.tsx#L8) | Unresolved argument of react#useSyncExternalStore |
| 14 | `REACT-014` | [workspaces/core/packages/browser/console/src/screens/data-status.tsx:11](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/browser/console/src/screens/data-status.tsx#L11) | Unresolved argument of react#useSyncExternalStore |
| 15 | `REACT-014` | [workspaces/core/packages/browser/console/src/workspace.tsx:364](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/browser/console/src/workspace.tsx#L364) | Unresolved argument of react#useSyncExternalStore |
| 16 | `TQ-ROUTER-004` | [workspaces/core/packages/browser/console/src/router.tsx:6](https://github.com/mechane-ai/mechane/blob/d61cd77dc30a84ea7430331eb69759e1bc4972f0/workspaces/core/packages/browser/console/src/router.tsx#L6) | Cannot verify @tanstack/react-router#createRouter routeTree |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 135 | 8 | 0 |
| `@anthropic-ai/sdk` | 1.10.0 | 0 | 83 | 4 | 0 |
| `zod` | 4.5.4 | 0 | 24 | 0 | 0 |
| `jose` | 6.2.17 | 0 | 13 | 3 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 5 | 1 | 0 |
| `@vitejs/plugin-react` | 6.2.1 | 0 | 5 | 0 | 1 |
| `pg` | 8.23.1 | 0 | 6 | 0 | 0 |
| `playwright` | 1.64.1 | 0 | 5 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **277** | **16** | **2** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 41 | 0 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 41 | 0 | 0 |
| [`ANTHROPIC-008`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/tools/agent-toolset/node.ts#L124-L132) | 0 | 1 | 4 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 1 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 2 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 3 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 7 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 3 | 0 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 1 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 1 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 5 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 3 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 22 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 33 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 70 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 4 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 9 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 9 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/mcp`, `@ast-grep/cli`, `@cloudflare/workers-types`, `@earendil-works/chord`, `@earendil-works/pi-ai`, `@earendil-works/pi-durable`, `@journeyapps/wa-sqlite`, `@json-render/chat`, `@json-render/core`, `@mechane-ai/elements`, `@noble/hashes`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-themes`, `@storybook/react-vite`, `@swc/core`, `@tanstack/browser-db-sqlite-persistence`, `@tanstack/db`, `@tanstack/db-sqlite-persistence-core`, `@tanstack/query-core`, `@tanstack/react-db`, `@tanstack/react-start`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/semver`, `dependency-cruiser`, `effect`, `esbuild`, `fflate`, `ip-address`, `jscpd`, `jsonc-parser`, `knip`, `lucide-react`, `miniflare`, `oxc-parser`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `rollup-plugin-license`, `semver`, `smol-toml`, `storybook`, `tldts`, `typescript`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mechane-ai/mechane.git
cd mechane
git checkout d61cd77dc30a84ea7430331eb69759e1bc4972f0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
