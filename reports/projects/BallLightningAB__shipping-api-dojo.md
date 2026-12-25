# BallLightningAB/shipping-api-dojo

The scan reported no problems. 17 of the 210 checks stayed open.

| | |
|---|---|
| Project | [BallLightningAB/shipping-api-dojo](https://github.com/BallLightningAB/shipping-api-dojo), "Shipping API Dojo open-core shipping API training app for REST and SOAP carrier integrations" |
| Commit | [`23b5bba`](https://github.com/BallLightningAB/shipping-api-dojo/tree/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 166 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 210 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 178 | The code follows the rule |
| Open | 17 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 15 | The rule does not concern this place or the installed version |
| **Total** | **210** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BallLightningAB__shipping-api-dojo.csv](BallLightningAB__shipping-api-dojo.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **17** | |

<details>
<summary>All 17 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/lib/auth/index.ts:19](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/lib/auth/index.ts#L19) | Cannot verify better-auth#betterAuth secret |
| 2 | `DATEFNS-009` | [src/components/kibo-ui/contribution-graph/index.tsx:130](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/components/kibo-ui/contribution-graph/index.tsx#L130) | Unresolved argument of date-fns#parseISO |
| 3 | `DATEFNS-009` | [src/components/kibo-ui/contribution-graph/index.tsx:131](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/components/kibo-ui/contribution-graph/index.tsx#L131) | Unresolved argument of date-fns#parseISO |
| 4 | `DATEFNS-009` | [src/components/kibo-ui/contribution-graph/index.tsx:157](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/components/kibo-ui/contribution-graph/index.tsx#L157) | Unresolved argument of date-fns#parseISO |
| 5 | `DATEFNS-009` | [src/components/kibo-ui/contribution-graph/index.tsx:193](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/components/kibo-ui/contribution-graph/index.tsx#L193) | Unresolved argument of date-fns#parseISO |
| 6 | `DATEFNS-009` | [src/components/kibo-ui/contribution-graph/index.tsx:265](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/components/kibo-ui/contribution-graph/index.tsx#L265) | A condition decides whether date-fns#parseISO runs |
| 7 | `DATEFNS-012` | [src/components/kibo-ui/contribution-graph/index.tsx:129](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/components/kibo-ui/contribution-graph/index.tsx#L129) | Cannot verify date-fns#eachDayOfInterval start, end |
| 8 | `REACT-002` | [src/components/kibo-ui/code-block/index.tsx:510](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/components/kibo-ui/code-block/index.tsx#L510) | A condition decides whether react#cloneElement runs |
| 9 | `REACT-002` | [src/components/kibo-ui/snippet/index.tsx:75](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/components/kibo-ui/snippet/index.tsx#L75) | A condition decides whether react#cloneElement runs |
| 10 | `REACT-002` | [src/components/motion-primitives/animated-group.tsx:58](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/components/motion-primitives/animated-group.tsx#L58) | A condition decides whether react#cloneElement runs |
| 11 | `REACT-020` | [src/components/motion-primitives/animated-group.tsx:54](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/components/motion-primitives/animated-group.tsx#L54) | Unresolved argument of react#Children.map |
| 12 | `RESEND-004` | [src/lib/auth/email.ts:26](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/lib/auth/email.ts#L26) | Unresolved argument of resend#Resend |
| 13 | `RESEND-004` | [src/lib/email/lifecycle.ts:85](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/lib/email/lifecycle.ts#L85) | Unresolved argument of resend#Resend |
| 14 | `RESEND-006` | [src/lib/email/resend-events.ts:64](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/lib/email/resend-events.ts#L64) | Cannot verify resend#Resend payload, webhookSecret, headers, headers.id, headers.timestamp, headers.signature |
| 15 | `RHF-001` | [src/components/ui/form.tsx:38](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller render |
| 16 | `RHF-010` | [src/components/ui/form.tsx:38](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller name |
| 17 | `TQ-ROUTER-004` | [src/router.tsx:9](https://github.com/BallLightningAB/shipping-api-dojo/blob/23b5bba3724cdf24be89e2780d8bd0f6e38b10e4/src/router.tsx#L9) | Cannot verify @tanstack/react-router#createRouter routeTree |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-router` | 1.170.42 | 0 | 56 | 1 | 0 |
| `zod` | 4.6.7 | 0 | 49 | 0 | 0 |
| `react` | 19.2.3 | 0 | 40 | 4 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 13 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 12 |
| `resend` | 6.12.2 | 0 | 6 | 3 | 0 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 6 | 0 | 1 |
| `better-auth` | 1.7.31 | 0 | 3 | 1 | 2 |
| `date-fns` | 4.1.0 | 0 | 0 | 6 | 0 |
| `react-hook-form` | 7.72.0 | 0 | 1 | 2 | 0 |
| `@testing-library/react` | 16.3.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.20.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **178** | **17** | **15** |

<details>
<summary>Results by rule (48 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 2 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 2 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 5 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 12 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 3 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 10 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 15 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 2 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 1 | 2 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 2 | 0 | 0 |
| [`RESEND-006`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.ts#L130-L137) | 0 | 0 | 1 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 53 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 6 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 3 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 14 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 30 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 52 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@hookform/resolvers`, `@playwright/test`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-label`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-use-controllable-state`, `@react-email/components`, `@sentry/tanstackstart-react`, `@shikijs/transformers`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/devtools-vite`, `@tanstack/react-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-router-ssr-query`, `@tanstack/react-start`, `@tanstack/react-store`, `@tanstack/router-plugin`, `@tanstack/start-static-server-functions`, `@tanstack/store`, `@testing-library/dom`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `baseline-browser-mapping`, `class-variance-authority`, `clsx`, `drizzle-kit`, `jsdom`, `lucide-react`, `marked`, `motion`, `nitro`, `react-icons`, `shiki`, `superjson`, `tailwind-merge`, `tsx`, `typescript`, `ultracite`, `vite-tsconfig-paths`, `web-vitals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BallLightningAB/shipping-api-dojo.git
cd shipping-api-dojo
git checkout 23b5bba3724cdf24be89e2780d8bd0f6e38b10e4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
