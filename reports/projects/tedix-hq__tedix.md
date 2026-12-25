# tedix-hq/tedix

The scan reported 27 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [tedix-hq/tedix](https://github.com/tedix-hq/tedix) |
| Commit | [`bd0d512`](https://github.com/tedix-hq/tedix/tree/bd0d512f25e474574cdf9bd6a9541832ec0c82b9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 14,464 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 43,686 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 27 | Code Assist found that the code breaks the rule |
| Passed | 34,860 | The code follows the rule |
| Open | 7,532 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,267 | The rule does not concern this place or the installed version |
| **Total** | **43,686** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [tedix-hq__tedix.csv.gz](tedix-hq__tedix.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-FORM-014`, 27 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.33.6 |
| Review | Confirmed by a script: 26, Confirmed by reading the code: 1 |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>All 27 places</summary>

- [apps/os/src/account/organization-onboarding-form-view.tsx:103](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/account/organization-onboarding-form-view.tsx#L103)
- [apps/os/src/components/admin-api-keys-create-dialog.tsx:83](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/admin-api-keys-create-dialog.tsx#L83)
- [apps/os/src/components/app-mcp-assignment-policy-section.tsx:41](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/app-mcp-assignment-policy-section.tsx#L41)
- [apps/os/src/components/app-mcp-oauth-settings.tsx:58](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/app-mcp-oauth-settings.tsx#L58)
- [apps/os/src/components/app-mcp-oauth-settings.tsx:59](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/app-mcp-oauth-settings.tsx#L59)
- [apps/os/src/components/app-mcp-scope-descriptions-section.tsx:22](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/app-mcp-scope-descriptions-section.tsx#L22)
- [apps/os/src/components/app-mcp-scope-descriptions-section.tsx:26](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/app-mcp-scope-descriptions-section.tsx#L26)
- [apps/os/src/components/app-mcp-scope-descriptions-section.tsx:27](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/app-mcp-scope-descriptions-section.tsx#L27)
- [apps/os/src/components/app-mcp-scope-descriptions-section.tsx:31](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/app-mcp-scope-descriptions-section.tsx#L31)
- [apps/os/src/components/app-mcp-tool-auth-section.tsx:32](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/app-mcp-tool-auth-section.tsx#L32)
- [apps/os/src/components/app-mcp-tool-auth-section.tsx:36](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/app-mcp-tool-auth-section.tsx#L36)
- [apps/os/src/components/app-mcp-tool-auth-section.tsx:37](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/app-mcp-tool-auth-section.tsx#L37)
- [apps/os/src/components/blueprint-definition-editor.tsx:64](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/blueprint-definition-editor.tsx#L64)
- [apps/os/src/components/blueprint-import-form.tsx:69](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/blueprint-import-form.tsx#L69)
- [apps/os/src/components/blueprint-instantiate-form.tsx:100](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/blueprint-instantiate-form.tsx#L100)
- [apps/os/src/components/connections-api-key-dialog.tsx:61](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/connections-api-key-dialog.tsx#L61)
- [apps/os/src/components/connections-rename-account-dialog.tsx:40](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/connections-rename-account-dialog.tsx#L40)
- [apps/os/src/components/create-tedi-page.tsx:73](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/create-tedi-page.tsx#L73)
- [apps/os/src/components/site-create-panel.tsx:85](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/site-create-panel.tsx#L85)
- [apps/os/src/components/typed-confirm-dialog.tsx:42](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/typed-confirm-dialog.tsx#L42)
- [apps/os/src/components/usage-budgets.tsx:122](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/usage-budgets.tsx#L122)
- [apps/os/src/components/usage-budgets.tsx:123](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/usage-budgets.tsx#L123)
- [apps/os/src/components/work-interaction-request-form.tsx:95](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/work-interaction-request-form.tsx#L95)
- [apps/os/src/components/work-interaction-request-form.tsx:96](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/work-interaction-request-form.tsx#L96)
- [apps/os/src/components/work-interaction-request-form.tsx:97](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/work-interaction-request-form.tsx#L97)
- [apps/os/src/components/work-start-approval-request-form.tsx:116](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/work-start-approval-request-form.tsx#L116)
- [apps/os/src/components/work-start-approval-request-form.tsx:130](https://github.com/tedix-hq/tedix/blob/bd0d512f25e474574cdf9bd6a9541832ec0c82b9/apps/os/src/components/work-start-approval-request-form.tsx#L130)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 7,468 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 64 | It is added in a way that the source does not show completely. |
| **Total** | **7,532** | |

To see all 7,532 open checks, filter [tedix-hq__tedix.csv.gz](tedix-hq__tedix.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 29,762 | 29 | 0 |
| `@tanstack/react-query` | 5.108.7 | 0 | 2,314 | 7,394 | 0 |
| `react` | 19.3.1 | 0 | 1,974 | 45 | 0 |
| `drizzle-orm` | 1.0.0-rc.6 | 0 | 0 | 0 | 1,261 |
| `react-dom` | 19.3.1 | 0 | 314 | 9 | 0 |
| `ai` | 7.1.4 | 0 | 181 | 6 | 0 |
| `@tanstack/react-router` | 1.171.0 | 0 | 109 | 16 | 0 |
| `jose` | 6.3.1 | 0 | 89 | 20 | 1 |
| `@tanstack/react-form` | 1.33.6 | 27 | 39 | 11 | 0 |
| `playwright` | 1.65.2 | 0 | 51 | 0 | 2 |
| `stripe` | 23.3.0 | 0 | 10 | 2 | 2 |
| `astro` | 7.5.0 | 0 | 12 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `hono` | 5.0.1 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **27** | **34,860** | **7,532** | **1,267** |

<details>
<summary>Results by rule (105 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 32 | 0 | 0 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 117 | 3 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 32 | 3 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 7 | 0 | 0 |
| [`ASTRO-009`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/middleware/defineMiddleware.ts#L3-L5) | 0 | 5 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 363 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 427 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 0 | 51 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 0 | 342 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 45 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 30 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 2 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 5 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 3 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 0 |
| [`JOSE-008`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwk/thumbprint.ts#L70-L74) | 0 | 2 | 3 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 1 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 1 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 17 | 4 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 49 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 21 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 5 | 0 | 2 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 10 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 10 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 26 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 28 | 6 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 4 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 104 | 14 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 102 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 18 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 3 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 14 | 8 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 16 | 6 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 507 | 2 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 250 | 1 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 920 | 1 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 2 | 2 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 6 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 312 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 8 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 2 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 2 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 2 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 2 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 2 | 0 | 0 |
| [`STRIPE-014`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/autoPagination.ts#L490-L500) | 0 | 1 | 0 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 3 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 8 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 8 | 0 | 0 |
| [`TQ-FORM-010`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L46-L61) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-011`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L53-L60) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 27 | 0 | 0 | 0 |
| [`TQ-FORM-016`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/types.ts#L162-L175) | 0 | 22 | 10 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 1,045 | 441 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 217 | 43 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 964 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 5 | 46 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 54 | 0 |
| [`TQ-QUERY-010`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L23-L26) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 51 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 4 | 959 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 251 | 17 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 962 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 466 | 1,021 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 962 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 962 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 260 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 961 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 5 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 5 | 0 |
| [`TQ-ROUTER-006`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/getRouteApiFunction.md#L8-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 3 | 5 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 9 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 35 | 1 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 22 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 517 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 8 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 123 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 8 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 116 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 116 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 4,980 | 13 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2,035 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2,688 | 6 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 19,169 | 9 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.6 (rules cover 0.x).
- **No matching code.** The rules for `hono`, `pg`, `tailwindcss`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 161 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/amazon-bedrock`, `@ai-sdk/anthropic`, `@ai-sdk/azure`, `@ai-sdk/google`, `@ai-sdk/openai`, `@ai-sdk/openai-compatible`, `@ai-sdk/provider`, `@astrojs/check`, `@astrojs/cloudflare`, `@astrojs/react`, `@babel/parser`, `@base-ui/react`, `@block65/webcrypto-web-push`, `@changesets/cli`, `@chat-adapter/telegram`, `@cloudflare/ai-chat`, `@cloudflare/codemode`, `@cloudflare/computer`, `@cloudflare/config`, `@cloudflare/dynamic-workflows`, `@cloudflare/kumo`, `@cloudflare/puppeteer`, `@cloudflare/sandbox`, `@cloudflare/vite-plugin`, `@cloudflare/vitest-plugin`, `@cloudflare/workers-types`, `@codemirror/commands`, `@codemirror/lang-javascript`, `@codemirror/lang-json`, `@codemirror/lang-markdown`, `@codemirror/language`, `@codemirror/search`, `@codemirror/state`, `@codemirror/view`, `@descope/node-sdk`, `@descope/react-sdk`, `@earendil-works/chord`, `@earendil-works/pi-ai`, `@earendil-works/pi-durable`, `@earendil-works/pi-schema`, `@electric-sql/pglite`, `@emdash-cms/auth`, `@emdash-cms/cloudflare`, `@emdash-cms/plugin-embeds`, `@emdash-cms/plugin-forms`, `@emdash-cms/plugin-types`, `@fontsource-variable/comfortaa`, `@fontsource-variable/raleway`, `@iconify-json/ph`, `@json-render/core`, `@json-render/devtools-react`, `@json-render/directives`, `@json-render/react`, `@json-render/shadcn`, `@json-render/yaml`, `@lezer/highlight`, `@lingui/core`, `@lingui/react`, `@modelcontextprotocol/client`, `@modelcontextprotocol/core`, `@modelcontextprotocol/ext-apps`, `@modelcontextprotocol/server`, `@modelcontextprotocol/server-memory`, `@noble/hashes`, `@orpc/client`, `@orpc/contract`, `@orpc/openapi`, `@orpc/server`, `@orpc/tanstack-query`, `@orpc/zod`, `@phosphor-icons/react`, `@platformatic/vfs`, `@tailwindcss/vite`, `@tanstack/router-plugin`, `@tiptap/core`, `@tiptap/extension-color`, `@tiptap/extension-details`, `@tiptap/extension-highlight`, `@tiptap/extension-image`, `@tiptap/extension-list`, `@tiptap/extension-table`, `@tiptap/extension-text-align`, `@tiptap/extension-text-style`, `@tiptap/pm`, `@tiptap/starter-kit`, `@types/d3-color`, `@types/mustache`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@x402/core`, `@x402/evm`, `acorn`, `agents`, `astro-iconset`, `aws4fetch`, `bun-types`, `capnweb`, `cf`, `chalk`, `chat`, `class-variance-authority`, `clsx`, `croner`, `d3-color`, `diff`, `dompurify`, `dotenv`, `drizzle-kit`, `echarts`, `electron`, `electron-builder`, `embla-carousel-autoplay`, `embla-carousel-react`, `embla-carousel-wheel-gestures`, `emdash`, `emprivacy`, `es-module-lexer`, `esbuild`, `fast-check`, `fast-diff`, `fast-xml-parser`, `fflate`, `happy-dom`, `hot-formula-parser`, `ink`, `isomorphic-git`, `jiti`, `jsonc-parser`, `just-bash`, `knip`, `lightningcss`, `lucide-react`, `magic-string`, `mdast-util-from-markdown`, `mdast-util-gfm`, `micromark-extension-gfm`, `motion`, `mustache`, `npm-check-updates`, `oxc-parser`, `pdf-lib`, `postal-mime`, `postgres`, `react-devtools-core`, `react-markdown`, `recharts`, `remark-gfm`, `shadcn`, `sherif`, `sucrase`, `tailwind-merge`, `tslib`, `tw-animate-css`, `typescript`, `vite-plus`, `webmcp-evals`, `webmcp-types`, `wrangler`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/tedix-hq/tedix.git
cd tedix
git checkout bd0d512f25e474574cdf9bd6a9541832ec0c82b9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
